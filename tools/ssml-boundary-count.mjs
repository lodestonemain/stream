#!/usr/bin/env node
// rubric #1 / #10 — SSML boundary census over real compiled beats ($0, offline, deterministic).
//
// Runs the app's REAL SSML pipeline (splitSpanBatches + buildSingleVoiceSsml + speak-feed-es-ar.js,
// extracted from index.html exactly the way verify.mjs extracts them) over beats composed by
// LS_SKELETON_KEY.composeEyesFreeTurn, and counts boundary / payload-hygiene defects in the SSML.
//
// Usage: node tools/ssml-boundary-count.mjs [appDir] [--json out.json] [--seeds N]
//   appDir defaults to the directory above this script (the app). Pass a base snapshot dir to
//   count the base with the same detectors.
//
// This counts TEXT/SSML structure only. It says nothing about how Azure renders the audio.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const positional = args.filter((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1].startsWith("--")));
const appDir = path.resolve(positional[0] || path.join(here, ".."));
const jsonOut = flag("--json", "");
const SEEDS = Number(flag("--seeds", "12"));

const read = (f) => fs.readFileSync(path.join(appDir, f), "utf8");
const html = read("index.html");
const feedSrc = read("speak-feed-es-ar.js");

const eng = { console, Math, Date, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON };
eng.window = eng; eng.globalThis = eng;
vm.createContext(eng);
for (const f of ["lexicon-db.js", "themes-db.js", "phrase-moments.js", "narrator-world.js", "meander-scenes.js", "skeleton-key.js", "scaffold-engine.js", "curriculum.js"]) {
  vm.runInContext(read(f), eng, { filename: f });
}

const voiceConsts = html.match(/(const COMPANION_OMNI_VOICES[\s\S]*?const COMPANION_SAFE_FALLBACK_VOICES[\s\S]*?;)/);
const ssmlBlock = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
const splitBlock = html.match(/(function splitSpanBatches[\s\S]*?\n      \})/);
const buildBlock = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
if (!voiceConsts || !ssmlBlock || !splitBlock || !buildBlock) throw new Error("could not extract SSML pipeline from index.html");

// Same voiceSpecFor stub as verify.mjs Check 38 (native non-multilingual voices per locale).
const NATIVE = {
  "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural" },
  "zh-CN": { f: "zh-CN-XiaoxiaoNeural", m: "zh-CN-YunxiNeural" },
  "sv-SE": { f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural" },
  "fr-FR": { f: "fr-FR-DeniseNeural", m: "fr-FR-HenriNeural" },
  "en-US": { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" },
};
function makeBox(targetLang, baseLang = "en-US", withFeed = true, voicePair = "pair-f") {
  const box = {
    lang: targetLang, baseLang, voicePair, bridgeLang: "none",
    voiceSpecFor: (loc) => NATIVE[loc] || { f: `${loc}-FallbackF`, m: `${loc}-FallbackM` },
    xmlEsc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"),
    Set, Map, Array, Object, String, Number, Boolean, Math, RegExp, JSON,
  };
  box.window = box; box.globalThis = box;
  vm.createContext(box);
  if (withFeed) vm.runInContext(feedSrc, box, { filename: "speak-feed-es-ar.js" });
  vm.runInContext(voiceConsts[1] + "\n" + ssmlBlock[1] + "\n" + splitBlock[1] + "\n" + buildBlock[1], box);
  return box;
}

// ── detectors ────────────────────────────────────────────────────────────────
const LEAD_CLOSER = /<lang[^>]*>(?:<prosody[^>]*>)?[,.;:!?…)\]”’»。？！，、；：]/g;
function langRuns(ssml) {
  // ordered <lang> elements per <voice>, with the text between consecutive ones
  const out = [];
  for (const vm_ of ssml.matchAll(/<voice\s+name="[^"]+">([\s\S]*?)<\/voice>/g)) {
    const body = vm_[1];
    const els = [...body.matchAll(/<lang xml:lang="([^"]+)">([\s\S]*?)<\/lang>/g)];
    for (let i = 0; i < els.length; i++) {
      const gap = i ? body.slice(els[i - 1].index + els[i - 1][0].length, els[i].index) : null;
      out.push({ lang: els[i][1], text: els[i][2].replace(/<[^>]+>/g, ""), prevLang: i ? els[i - 1][1] : null, gap });
    }
  }
  return out;
}
function audit(ssml) {
  const runs = langRuns(ssml);
  const textOnly = ssml.replace(/<[^>]+>/g, "\u0000");
  return {
    voiceTags: (ssml.match(/<voice\b/g) || []).length,
    speakers: new Set([...ssml.matchAll(/<voice\s+name="([^"]+)"/g)].map((m) => m[1])).size,
    msttsSilence: (ssml.match(/<mstts:silence\b/g) || []).length,
    breakOrPitch: (ssml.match(/<break\b|pitch="/g) || []).length,
    langElems: runs.length,
    adjSameLang: runs.filter((r) => r.prevLang && r.prevLang === r.lang && /^[\s,.;:!?…)\]”’»。？！，、；：—–-]*$/.test(r.gap)).length,
    leadPunctInLang: (ssml.match(LEAD_CLOSER) || []).length,
    spaceBeforeCloser: (textOnly.match(/ [,;:!?](?=[\s\u0000]|$)| \.(?=[\s\u0000]|$)/g) || []).length,
    leakedMarkers: (ssml.match(/[⟦⟧⟪⟫]/g) || []).length,
    rawEsAR: (ssml.match(/xml:lang="es-AR"/g) || []).length,
    hanziInEnLang: runs.filter((r) => /^en-/.test(r.lang) && /[㐀-鿿]/.test(r.text)).length,
    latinWordInZhLang: runs.filter((r) => /^zh-/.test(r.lang) && /[A-Za-z]{2,}/.test(r.text)).length,
    badXmlChars: (ssml.match(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u200B-\u200D\uFEFF\u00AD]/g) || []).length,
    doubleSpace: (ssml.match(/ {2}/g) || []).length,
    // sentence already ended, then another period ("tom.. En", "等你。</lang>.") — ellipses excluded
    doubledTerminal: (textOnly.match(/(?<!\.)[.!?。！？](?:\u0000|\s)*[.。](?![.。])/g) || []).length,
    chars: ssml.length,
  };
}
const add = (acc, a) => { for (const [k, v] of Object.entries(a)) acc[k] = (acc[k] || 0) + v; return acc; };

// ── 1. real compiled beats, en-US base ──────────────────────────────────────
const world = { dayName: "Tuesday", timeOfDay: "morning", clockStr: "9:30 AM", activity: "coffee", customNote: "" };
const LANGS = ["es-AR", "zh-CN", "sv-SE"];
const res = { appDir, seeds: SEEDS, perLang: {}, byteDiffFeedOnOff: {}, nonEnBase: {} };
for (const L of LANGS) {
  const box = makeBox(L, "en-US", true);
  const boxOff = makeBox(L, "en-US", false);
  const acc = { beats: 0, batches: 0, multiBatchBeats: 0, beatsWithSilence: 0 };
  let diff = 0;
  for (let sIdx = 0; sIdx <= 6; sIdx++) {
    for (let s = 0; s < SEEDS; s++) {
      for (let b = 0; b < 3; b++) {
        const beat = eng.LS_SKELETON_KEY.composeEyesFreeTurn({ lang: L, startIdx: sIdx, beatNum: b, sessionSeed: 41 + 97 * s, worldContext: world });
        const batches = box.splitSpanBatches(beat.spans, 2400);
        acc.beats++; acc.batches += batches.length;
        if (batches.length > 1) acc.multiBatchBeats++;
        let sil = 0;
        for (const bt of batches) {
          const ssml = box.buildSingleVoiceSsml(bt, true, false);
          const a = audit(ssml);
          sil += a.msttsSilence;
          add(acc, a);
          if (L !== "es-AR" && ssml !== boxOff.buildSingleVoiceSsml(bt, true, false)) diff++;
        }
        if (sil) acc.beatsWithSilence++;
      }
    }
  }
  res.perLang[L] = acc;
  if (L !== "es-AR") res.byteDiffFeedOnOff[L] = diff;
}

// ── 2. non-English default language (Item #10 "any default language") ──────
const PAIRS = [["es-AR", "en-US"], ["zh-CN", "en-US"], ["sv-SE", "en-US"], ["es-AR", "zh-CN"], ["zh-CN", "es-AR"], ["sv-SE", "es-AR"], ["fr-FR", "en-US"]];
const SAMPLE = { "es-AR": "Hoy hay sol en la calle", "zh-CN": "今天天气很好", "sv-SE": "Det är soligt ute idag", "fr-FR": "Il fait beau aujourd'hui", "en-US": "a cup of coffee" };
for (const [base, target] of PAIRS) {
  const box = makeBox(target, base, true);
  const spans = [[base, SAMPLE[base] + ","], [target, SAMPLE[target], { inline: true }], [base, SAMPLE[base] + "."], [target, SAMPLE[target], { inline: true }], [base, SAMPLE[base] + "."]];
  const batches = box.splitSpanBatches(spans, 2400);
  const ssml = batches.map((bt) => box.buildSingleVoiceSsml(bt, true, false)).join("");
  const a = audit(ssml);
  res.nonEnBase[`${base}->${target}`] = { batches: batches.length, voiceTags: a.voiceTags, speakers: a.speakers, msttsSilence: a.msttsSilence, rawEsAR: a.rawEsAR, voices: [...new Set([...ssml.matchAll(/<voice\s+name="([^"]+)"/g)].map((m) => m[1]))].join(" | ") };
}

// ── report ──────────────────────────────────────────────────────────────────
const KEYS = ["beats", "batches", "multiBatchBeats", "voiceTags", "speakers", "beatsWithSilence", "msttsSilence", "breakOrPitch", "langElems", "adjSameLang", "leadPunctInLang", "spaceBeforeCloser", "leakedMarkers", "rawEsAR", "hanziInEnLang", "latinWordInZhLang", "badXmlChars", "doubleSpace", "doubledTerminal", "chars"];
console.log(`app: ${appDir}`);
console.log(`sweep: ${LANGS.join(", ")} × sIdx 0..6 × ${SEEDS} seeds × beats 0..2 (en-US base, pair-f, primary voice)`);
console.log(["metric", ...LANGS, "total"].join("\t"));
for (const k of KEYS) {
  const vals = LANGS.map((L) => res.perLang[L][k] || 0);
  console.log([k, ...vals, vals.reduce((x, y) => x + y, 0)].join("\t"));
}
console.log(`zh-CN/sv-SE SSML byte diffs, feed on vs off: ${JSON.stringify(res.byteDiffFeedOnOff)}`);
console.log("non-English default language (5-span alternating utterance):");
for (const [k, v] of Object.entries(res.nonEnBase)) console.log(`  ${k}\tbatches=${v.batches}\tvoiceTags=${v.voiceTags}\tspeakers=${v.speakers}\tsilence=${v.msttsSilence}\trawEsAR=${v.rawEsAR}\t${v.voices}`);
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(res, null, 2) + "\n");
