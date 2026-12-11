#!/usr/bin/env node
/**
 * Language Stream — Automated Regression Guard & Release Gate (verify.mjs v45)
 *
 * Enforces ALL 44 non-negotiable checks (1, 1b, 1c, 1d, 2–41): runtime, Zero-Mad-Lib Phrase Moments,
 * 18 Per-Language Cultural Worlds, Skeleton Key v2 User-File + lifeLog,
 * eyes-free pacing, native-host audio, vocab, AI, UX & dual-LLM worker invariants
 * before ANY push to `main`.
 * Run: `node verify.mjs` (must exit 0).
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";
import { hasSecondPerson } from "./story-anchor-narrator.js"; // v47 T1-S6 / Check 42: one P2 definition (spec r3 H-4)

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => fs.readFileSync(path.join(__dirname, f), "utf8");
const exists = (f) => fs.existsSync(path.join(__dirname, f));

let passed = 0;
let failed = 0;
const failures = [];

function check(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (err) {
    failed++;
    const msg = err && err.message ? err.message : String(err);
    failures.push({ name, msg });
    console.error(`  ✗ ${name}\n      -> ${msg}`);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || "Assertion failed");
}

console.log("\nLanguage Stream — Automated Invariant Verification (v45)\n" + "=".repeat(58));

const htmlFile = exists("index.html") ? "index.html" : "argentinian-stream.html";
const html = read(htmlFile);
const lexiconSrc = read("lexicon-db.js");
const themesSrc = read("themes-db.js");
const phraseMomentsSrc = read("phrase-moments.js");
const narratorWorldSrc = read("narrator-world.js");
const meanderScenesSrc = read("meander-scenes.js");
const skeletonSrc = read("skeleton-key.js");
const scaffoldSrc = read("scaffold-engine.js");
const curriculumSrc = read("curriculum.js");

const sandbox = {
  window: {},
  globalThis: {},
  console,
  Math,
  Date,
  Set,
  Map,
  Array,
  Object,
  String,
  Number,
  Boolean,
  RegExp,
  JSON,
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(lexiconSrc, sandbox, { filename: "lexicon-db.js" });
vm.runInContext(themesSrc, sandbox, { filename: "themes-db.js" });
vm.runInContext(phraseMomentsSrc, sandbox, { filename: "phrase-moments.js" });
vm.runInContext(narratorWorldSrc, sandbox, { filename: "narrator-world.js" });
vm.runInContext(meanderScenesSrc, sandbox, { filename: "meander-scenes.js" });
vm.runInContext(skeletonSrc, sandbox, { filename: "skeleton-key.js" });
vm.runInContext(scaffoldSrc, sandbox, { filename: "scaffold-engine.js" });
vm.runInContext(curriculumSrc, sandbox, { filename: "curriculum.js" });

function extractValidatorBox() {
  const fnBlockMatch = html.match(/(function normVocabKey[\s\S]*?function isValidAiPartSpans[\s\S]*?\n      \})/);
  assert(fnBlockMatch, "Could not extract validator functions from HTML");
  const vBox = { Set, Map, Array, Object, String, Number, Boolean, RegExp, Math };
  vm.createContext(vBox);
  vm.runInContext(fnBlockMatch[1], vBox);
  return vBox;
}

// ── 1. Inline JS Syntax, Cache-Buster & Version Parity ──────────────────────
// v45 (SCRUTINY-19 F2-1, as merged into lab integration @4a309db4): an explicit, ORDERED allowlist of
// the classic scripts replaces the tag count. Exact set, exact order, no duplicates, all versioned.
const REQUIRED_SCRIPTS = [
  "lexicon-db.js",
  "themes-db.js",
  "phrase-moments.js",
  "narrator-world.js",
  "meander-scenes.js",
  "skeleton-key.js",
  "scaffold-engine.js",
  "curriculum.js",
  "speak-feed-es-ar.js", // es-AR SPEAK feed: TTS input only, never display (behavior gated in checks 1b/1c/41f)
];

// TTS call sites that do NOT pass through LS_SPEAK_FEED_ES_AR (SCRUTINY-19 §2(b) #4–#7), ported from
// lab integration @4a309db4 (G24 P1-1). Named here so the exemption lives in the gate, not only in
// STREAM-COORDINATION. Check 1b asserts the player-side ones (#4, #5) still exist and still bypass the
// feed, so wiring them later must also update this list and INVARIANTS.md §5 in the same commit.
// #6/#7 live in the lab server (language-stream/apps/server), which is not part of this mirror.
const SPEAK_FEED_BYPASS_SITES = [
  { id: 4, where: 'index.html synthBatch, ttsMode "openai-tts"', sink: "api.openai.com/v1/audio/speech (plain text from raw spans)", status: "exempt by design: Rioplatense `instructions` prompt" },
  { id: 5, where: "index.html speakVocabPhrase, OpenAI TTS branch", sink: "api.openai.com/v1/audio/speech (cleanPhrase)", status: "exempt by design: Rioplatense `instructions` prompt" },
  { id: 6, where: "lab apps/server/src/render/azure-renderer.ts AzureRenderer.ssml()", sink: "Azure Speech; es spans default to es-AR (AZURE_SPEECH_ES_LOCALE ?? 'es-AR')", status: "UNWIRED: open (F2-5)" },
  { id: 7, where: "lab apps/server/src/render/{kokoro,piper,worker}-renderer.ts via TtsWorkerRenderer", sink: "local Kokoro (ef_dora) / Piper worker", status: "UNWIRED: open (F2-5)" },
];

check(`1. Inline JS syntax valid, exactly the ${REQUIRED_SCRIPTS.length} allowlisted versioned scripts in order, cacheKeyFor & version.json consistent`, () => {
  const inlineMatch = html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i);
  assert(inlineMatch && inlineMatch[1], "Could not locate main inline <script> block");
  new vm.Script(inlineMatch[1], { filename: `${htmlFile}#inline` });

  // Any quoting style / spacing counts (G24 P1-1: a single-quoted src used to escape the allowlist).
  const allSrc = [...html.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi)].map((m) => m[1]);
  const tags = [...html.matchAll(/<script\s+src="([^"]+)\?v=(\d+)"><\/script>/g)];
  assert(allSrc.length === tags.length, `Every classic <script src> must be versioned "file?v=N": ${allSrc.filter((s) => !/\?v=\d+$/.test(s)).join(", ")}`);
  const files = tags.map((m) => m[1]);
  const unknown = files.filter((f) => !REQUIRED_SCRIPTS.includes(f));
  assert(unknown.length === 0, `Unexpected script tag(s) not in REQUIRED_SCRIPTS: ${unknown.join(", ")}`);
  assert(new Set(files).size === files.length, `Duplicate script tag(s): ${files.join(", ")}`);
  assert(
    files.length === REQUIRED_SCRIPTS.length && files.every((f, i) => f === REQUIRED_SCRIPTS[i]),
    `Script tags must be exactly, in order: ${REQUIRED_SCRIPTS.join(" > ")}; found ${files.join(" > ")}`
  );
  const feedTagAt = html.indexOf('<script src="speak-feed-es-ar.js?v=');
  const builderAt = html.indexOf("function buildSingleVoiceSsml");
  assert(builderAt !== -1 && feedTagAt !== -1 && feedTagAt < builderAt, "speak-feed-es-ar.js must load before buildSingleVoiceSsml is defined");
  const versions = new Set(tags.map((m) => m[2]));
  assert(versions.size === 1, `Mismatched cache-buster versions: ${[...versions].join(", ")}`);
  const ver = Number([...versions][0]);
  assert(ver >= 38, `Expected cache-buster version >= 38, got v=${ver}`);

  const appVerMatch = html.match(/const\s+APP_VERSION\s*=\s*(\d+)\s*;/);
  assert(appVerMatch && Number(appVerMatch[1]) === ver, `APP_VERSION must match script ?v=${ver}`);
  const cachePrefixMatch = html.match(/return\s+`v(\d+)\|/);
  assert(cachePrefixMatch && Number(cachePrefixMatch[1]) === ver, `cacheKeyFor prefix must match v${ver}|`);

  if (exists("version.json")) {
    const vj = JSON.parse(read("version.json"));
    assert(Number(vj.v) === ver, `version.json (${vj.v}) must match APP_VERSION (${ver})`);
  }
});

// ── 1b. es-AR TTS input passes through the SPEAK feed (SCRUTINY-19 F2-2) ────
// Ported verbatim from lab integration @4a309db4 apps/web/verify.mjs (G24 P1-1); only the
// directory name in one message differs. Check 41(f) is kept as-is on top of this.
// Check 1 only proves the <script> tag exists. This proves the module registers its
// global and that the TTS boundary really calls it: exactly once per SSML build, on the
// caller's spans, without mutating them (core of speak-feed-wire-test.mjs, in the gate).
check("1b. es-AR TTS input passes through LS_SPEAK_FEED_ES_AR.speakFeedSpans exactly once in buildSingleVoiceSsml; display spans untouched", () => {
  assert(exists("speak-feed-es-ar.js"), "speak-feed-es-ar.js missing from stream-v45");
  const feedBox = { Set, Map, Array, Object, String, Number, Boolean, RegExp, Math, JSON };
  feedBox.window = feedBox;
  feedBox.globalThis = feedBox;
  vm.createContext(feedBox);
  vm.runInContext(read("speak-feed-es-ar.js"), feedBox, { filename: "speak-feed-es-ar.js" });
  const api = feedBox.LS_SPEAK_FEED_ES_AR;
  assert(api && typeof api === "object", "speak-feed-es-ar.js must register globalThis.LS_SPEAK_FEED_ES_AR");
  assert(typeof api.speakFeedSpans === "function", "LS_SPEAK_FEED_ES_AR.speakFeedSpans must be a function");

  // Static: exactly one speakFeedSpans( call inside the builder, and no speakFeed* call
  // anywhere else on the page (one TTS boundary, never on display text).
  const voiceConsts = html.match(/(const COMPANION_OMNI_VOICES[\s\S]*?const COMPANION_SAFE_FALLBACK_VOICES[\s\S]*?;)/);
  const ssmlBlock = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
  const buildBlock = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
  assert(voiceConsts && ssmlBlock && buildBlock, "Could not extract buildSingleVoiceSsml + voice tables from HTML");
  const builderCode = buildBlock[1].replace(/^\s*\/\/.*$/gm, ""); // count calls, not comments
  const inBuilder = (builderCode.match(/\bspeakFeedSpans\s*\(/g) || []).length;
  assert(inBuilder === 1, `buildSingleVoiceSsml must contain exactly one speakFeedSpans( call, found ${inBuilder}`);
  const pageCode = html.replace(/^\s*\/\/.*$/gm, "");
  const onPage = (pageCode.match(/\bspeakFeed(?:Spans|Text)\s*\(/g) || []).length;
  assert(onPage === 1, `speakFeed* must be called exactly once on the page (the SSML boundary), found ${onPage}`);
  // No alias / destructure / bracket access outside the builder (CODE-REVIEW S-b: a
  // `const { speakFeedSpans } = …; speakFeedSpans(display)` escaped the member-call count).
  // The only reference allowed outside the builder is the startup load guard's typeof test.
  assert(html.split(buildBlock[1]).length === 2, "buildSingleVoiceSsml block must appear exactly once in the HTML");
  const outsideBuilder = html.replace(buildBlock[1], "").replace(/^\s*\/\/.*$/gm, "");
  const refsOutside = outsideBuilder.match(/[^\n]*\bspeakFeed(?:Spans|Text)\b[^\n]*/g) || [];
  assert(
    refsOutside.length === 1 && /typeof globalThis\.LS_SPEAK_FEED_ES_AR\.speakFeedSpans === "function"/.test(refsOutside[0]),
    `speakFeed* may be referenced outside buildSingleVoiceSsml only by the startup typeof guard; found ${refsOutside.length}: ${refsOutside.map((l) => l.trim()).join(" | ")}`
  );

  // Behavior: run the real builder with a spy on the real module; count calls per build.
  const realFeed = api.speakFeedSpans;
  let calls = 0;
  let lastArg = null;
  feedBox.LS_SPEAK_FEED_ES_AR = Object.assign({}, api, {
    speakFeedSpans: (s) => { calls++; lastArg = s; return realFeed(s); },
  });
  Object.assign(feedBox, {
    lang: "es-AR",
    baseLang: "en-US",
    voicePair: "pair-f",
    voiceSpecFor: (loc) => (loc === "es-AR"
      ? { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural" }
      : { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" }),
    xmlEsc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
  });
  vm.runInContext(voiceConsts[1] + "\n" + ssmlBlock[1] + "\n" + buildBlock[1], feedBox);

  const display = [["en", "Then you see it:"], ["es-AR", "Ella está ahí, hay una calle.", { pauseAfter: 420 }]];
  const before = JSON.stringify(display);
  for (const [usePrimary, safe] of [[true, false], [false, false], [false, true]]) {
    calls = 0;
    lastArg = null;
    const ssml = feedBox.buildSingleVoiceSsml(display, usePrimary, safe);
    assert(calls === 1, `buildSingleVoiceSsml(primary=${usePrimary}, safe=${safe}) called speakFeedSpans ${calls}×, expected exactly 1`);
    assert(lastArg === display, "speakFeedSpans must receive the caller's spans array");
    assert(/Esha está aí, ai una cashe\./.test(ssml), `es-AR respelling did not reach the SSML: ${ssml.slice(0, 240)}`);
    assert(JSON.stringify(display) === before, "display spans were mutated by the TTS path");
  }

  // Named bypass sites #4/#5 (player OpenAI TTS) must still be the documented shape:
  // raw text + Rioplatense instructions, no feed. If someone wires them, update
  // SPEAK_FEED_BYPASS_SITES and INVARIANTS.md together with this assertion.
  assert(SPEAK_FEED_BYPASS_SITES.map((s) => s.id).join(",") === "4,5,6,7", "SPEAK_FEED_BYPASS_SITES must name sites #4–#7");
  const oaiCalls = (html.match(/ttsFetch\("https:\/\/api\.openai\.com\/v1\/audio\/speech"/g) || []).length; // v54: the named sites, now bounded
  assert(oaiCalls === 2, `Expected 2 named OpenAI TTS bypass sites (#4 synthBatch, #5 speakVocabPhrase), found ${oaiCalls}; update SPEAK_FEED_BYPASS_SITES`);
  // Any other mention of the endpoint (a URL constant, a template, a comment) is a 3rd
  // un-fed TTS sink until proven otherwise (CODE-REVIEW S-a: `const URL3 = "…/audio/speech"`
  // escaped the literal-fetch count).
  const oaiMentions = (html.match(/audio\/speech/g) || []).length;
  assert(oaiMentions === 2, `"audio/speech" must appear only in the 2 named bypass fetches, found ${oaiMentions}; a new OpenAI TTS sink must be fed or added to SPEAK_FEED_BYPASS_SITES`);
  const oaiInstr = (html.match(/instructions:\s*openAiTtsInstructions\(/g) || []).length;
  assert(oaiInstr === 2, `Both OpenAI TTS bypass sites must carry openAiTtsInstructions(...) (their Rioplatense exemption), found ${oaiInstr}`);
});

// ── 1c. Module load failure is LOUD, not silent (SCRUTINY-19 F2-3) ──────────
// Ported verbatim from lab integration @4a309db4 (G24 P1-1). Replaces 41(f)'s static-only
// noteSpeakFeedMissing regex with a real run of the guard + builder with the module absent.
// If speak-feed-es-ar.js 404s / throws / is CSP-blocked, the builder keeps the soft
// fallback (spans as-is) but the app must warn: console.warn once, LS_SPEAK_FEED_STATUS
// = "missing", and a red status toast when es-AR audio is built un-respelled.
// Runs the real guard block + the real builder from the HTML with the module ABSENT.
check("1c. speak-feed module missing → visible warning (red toast + console.warn + LS_SPEAK_FEED_STATUS='missing'); display spans untouched", () => {
  const guardBlock = html.match(/(const SPEAK_FEED_TOAST_TEXT[\s\S]*?)\n\n      function isManualStart/);
  const voiceConsts = html.match(/(const COMPANION_OMNI_VOICES[\s\S]*?const COMPANION_SAFE_FALLBACK_VOICES[\s\S]*?;)/);
  const ssmlBlock = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
  const buildBlock = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
  assert(guardBlock && voiceConsts && ssmlBlock && buildBlock, "Could not extract the speak-feed load guard + SSML builder from HTML");
  assert(/function noteSpeakFeedMissing\(/.test(guardBlock[1]), "load guard must define noteSpeakFeedMissing()");
  assert(
    /if \(!speakFeedOk && typeof noteSpeakFeedMissing === "function"\) noteSpeakFeedMissing\(spans\);/.test(buildBlock[1]),
    "buildSingleVoiceSsml's fallback branch must call noteSpeakFeedMissing(spans) when the feed is absent"
  );

  function makeBox(withModule) {
    const box = {
      Set, Map, Array, Object, String, Number, Boolean, RegExp, Math, JSON, Date,
      lang: "es-AR",
      baseLang: "en-US",
      voicePair: "pair-f",
      voiceSpecFor: (loc) => (loc === "es-AR"
        ? { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural" }
        : { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" }),
      xmlEsc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
      warns: [],
      toasts: [],
    };
    box.window = box;
    box.globalThis = box;
    box.console = { warn: (...a) => box.warns.push(a.join(" ")), log() {}, error() {} };
    box.showTransientStatus = (text, ms, isErr) => box.toasts.push({ text, ms, isErr });
    vm.createContext(box);
    if (withModule) vm.runInContext(read("speak-feed-es-ar.js"), box, { filename: "speak-feed-es-ar.js" });
    vm.runInContext(guardBlock[1] + "\n" + voiceConsts[1] + "\n" + ssmlBlock[1] + "\n" + buildBlock[1], box);
    return box;
  }

  const esDisplay = [["en", "Then you see it:"], ["es-AR", "Ella está ahí, hay una calle.", { pauseAfter: 420 }]];
  const before = JSON.stringify(esDisplay);

  // Module ABSENT: startup warns, first es-AR build shows a red toast, audio is the raw text.
  const off = makeBox(false);
  assert(off.LS_SPEAK_FEED_STATUS === "missing", `startup must set LS_SPEAK_FEED_STATUS="missing" when the module is absent, got ${off.LS_SPEAK_FEED_STATUS}`);
  assert(off.warns.length === 1 && /speak-feed/.test(off.warns[0]), `startup must console.warn exactly once when the module is absent, got ${off.warns.length}`);
  const ssmlOff = off.buildSingleVoiceSsml(esDisplay, true, false);
  assert(/Ella está ahí, hay una calle\./.test(ssmlOff), "fallback must stay soft: un-respelled spans still reach TTS");
  assert(off.toasts.length === 1 && off.toasts[0].isErr === true && /pronunciation/i.test(off.toasts[0].text), `es-AR build without the feed must show one red status toast, got ${JSON.stringify(off.toasts)}`);
  off.buildSingleVoiceSsml(esDisplay, false, false);
  off.buildSingleVoiceSsml(esDisplay, false, true);
  assert(off.toasts.length === 1, `toast must be throttled (≤1/min), got ${off.toasts.length} in one burst`);
  assert(off.warns.length === 1, `console.warn must fire once per page load, got ${off.warns.length}`);
  assert(JSON.stringify(esDisplay) === before, "display spans were mutated on the fallback path");

  // Module ABSENT but no es-AR span (zh-CN stream): nothing to warn about at build time.
  const offZh = makeBox(false);
  offZh.buildSingleVoiceSsml([["en", "Look:"], ["zh-CN", "你好。"]], true, false);
  assert(offZh.toasts.length === 0, "non-es-AR build must not raise the speak-feed toast");

  // Module PRESENT: status ok, no warning, no toast, respelling applied.
  const on = makeBox(true);
  assert(on.LS_SPEAK_FEED_STATUS === "ok", `LS_SPEAK_FEED_STATUS must be "ok" when the module loads, got ${on.LS_SPEAK_FEED_STATUS}`);
  const ssmlOn = on.buildSingleVoiceSsml(esDisplay, true, false);
  assert(on.warns.length === 0 && on.toasts.length === 0, "no warning may fire when the module is loaded");
  assert(/Esha está aí, ai una cashe\./.test(ssmlOn), "feed must apply when the module is loaded");
  assert(JSON.stringify(esDisplay) === before, "display spans were mutated");
});

// ── 1d. rubric #1 / #10 SSML boundary isolation & payload hygiene (rubric1-10) ──
// Deterministic engine fixtures (rubric1-10g spec §4 F1–F6, F9, F10) + a real-beat sweep through the REAL
// builder + speak-feed module. Text/SSML structure only — says nothing about rendered Azure audio.
check("1d. rubric #1/#10 SSML boundaries: 0 same-<lang> seams, 0 <lang> opening on punctuation, names/asides in their own language, Conflict 24 feed, non-EN default language ONE <voice>, payload hygiene", () => {
  const voiceConsts = html.match(/(const COMPANION_OMNI_VOICES[\s\S]*?const COMPANION_SAFE_FALLBACK_VOICES[\s\S]*?;)/);
  const ssmlBlock = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
  const splitBlock = html.match(/(function splitSpanBatches[\s\S]*?\n      \})/);
  const buildBlock = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
  assert(voiceConsts && ssmlBlock && splitBlock && buildBlock, "Could not extract the SSML pipeline from HTML");
  const feedSrc = read("speak-feed-es-ar.js");
  const mk = (target, base = "en-US", withFeed = true) => {
    const box = {
      lang: target, baseLang: base, voicePair: "pair-f", bridgeLang: "none",
      voiceSpecFor: (loc) => ({ "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural" }, "zh-CN": { f: "zh-CN-XiaoxiaoNeural", m: "zh-CN-YunxiNeural" }, "sv-SE": { f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural" }, "fr-FR": { f: "fr-FR-DeniseNeural", m: "fr-FR-HenriNeural" } })[loc] || { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" },
      xmlEsc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"),
      Set, Map, Array, Object, String, Number, Boolean, Math, RegExp, JSON,
    };
    box.window = box; box.globalThis = box;
    vm.createContext(box);
    if (withFeed) vm.runInContext(feedSrc, box, { filename: "speak-feed-es-ar.js" });
    vm.runInContext(voiceConsts[1] + "\n" + ssmlBlock[1] + "\n" + splitBlock[1] + "\n" + buildBlock[1], box);
    return box;
  };
  const voices = (s) => (s.match(/<voice\b/g) || []).length;
  const adjSame = (s) => {
    let n = 0;
    for (const v of s.matchAll(/<voice\s+name="[^"]+">([\s\S]*?)<\/voice>/g)) {
      const els = [...v[1].matchAll(/<lang xml:lang="([^"]+)">([\s\S]*?)<\/lang>/g)];
      for (let i = 1; i < els.length; i++) {
        const gap = v[1].slice(els[i - 1].index + els[i - 1][0].length, els[i].index);
        if (els[i][1] === els[i - 1][1] && /^[\s,.;:!?…)\]”’»。？！，、；：—–-]*$/.test(gap)) n++;
      }
    }
    return n;
  };
  const LEAD = /<lang[^>]*>(?:<prosody[^>]*>)?[,.;:!?…)\]”’»。？！，、；：]/;
  const hygiene = (s, ctx) => {
    assert(voices(s) === 1, `${ctx}: expected ONE <voice>, got ${voices(s)}: ${s}`);
    assert(!/mstts:silence|<break\b|pitch="/.test(s), `${ctx}: forced silence / break / pitch emitted: ${s}`);
    assert(adjSame(s) === 0, `${ctx}: adjacent same-language <lang> seam: ${s}`);
    assert(!LEAD.test(s), `${ctx}: a <lang> element opens on closing punctuation: ${s}`);
    assert(!/[⟦⟧⟪⟫]/.test(s), `${ctx}: bracket marker leaked into SSML: ${s}`);
    assert(!/xml:lang="es-AR"/.test(s), `${ctx}: raw xml:lang="es-AR": ${s}`);
    assert(!/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u200B-\u200D\u2060\uFEFF\u00AD]/.test(s), `${ctx}: XML-illegal / zero-width char in SSML`);
    assert(!/ {2}/.test(s), `${ctx}: double space: ${s}`);
  };
  const build = (box, spans, ctx) => {
    const before = JSON.stringify(spans);
    const batches = box.splitSpanBatches(spans, 2400);
    assert(batches.length === 1, `${ctx}: expected 1 TTS batch, got ${batches.length}`);
    const s = box.buildSingleVoiceSsml(batches[0], true, false);
    assert(JSON.stringify(spans) === before, `${ctx}: display spans were mutated`);
    hygiene(s, ctx);
    return s;
  };
  const has = (s, frag, ctx) => assert(s.includes(frag), `${ctx}: missing ${frag}\n      in: ${s}`);
  const NFD = (s) => s.normalize("NFD");

  // F1 — es-AR names (marked inline spans AND ⟪⟫ inside English), letter-name H, Spanish ⟦pocket⟧ (Conflict 24).
  const f1 = build(mk("es-AR"), [["en", "Standing in"], ["es-AR", "⟪Villa Crespo⟫", { inline: true, isName: true }], ["en", "near ⟪Caballito⟫ by"], ["es-AR", "subte línea H", { inline: true }], ["en", ", where"], ["es-AR", "⟪Horacio⟫", { inline: true }], ["en", "and"], ["es-AR", "⟪Yrigoyen⟫", { inline: true }], ["en", "say"], ["es-AR", "⟦allí hay hielo y ella habla ahora⟧", { inline: true }], ["en", "."]], "F1");
  for (const frag of ['<lang xml:lang="es-MX">Visha Crespo</lang>', '<lang xml:lang="en-US">near</lang> <lang xml:lang="es-MX">Cabashito</lang> <lang xml:lang="en-US">by</lang>', '<lang xml:lang="es-MX">subte línea H</lang>, <lang xml:lang="en-US">where</lang>', '>Orasio<', '>Yrigoshen<', '<lang xml:lang="es-MX">ashí ai ielo y esha abla aora</lang>.']) has(f1, frag, "F1");
  // F2 — NFD accents, sc+e/i, loanwords; two pauseAfter:420 sentences share ONE <lang>.
  const f2 = build(mk("es-AR"), [["es-AR", NFD("Ahí allí hacés acción."), { pauseAfter: 420 }], ["es-AR", "En la escena del ascensor junto a la piscina, full ballet y jazz, hello.", { pauseAfter: 420 }]], "F2");
  has(f2, '<lang xml:lang="es-MX">Aí ashí asés acsión. En la esena del asensor junto a la pisina, full ballet y jazz, hello.</lang>', "F2");
  // F3 — English ⟦asides⟧ inside es-AR speech are spoken under en-US, never respelled.
  const f3 = build(mk("es-AR"), [["es-AR", "Yo ⟦I⟧ me voy a la calle.", { pauseAfter: 420 }], ["es-AR", "Ella ⟦yellow hay, hello⟧ está allí.", { pauseAfter: 420 }]], "F3");
  has(f3, '<lang xml:lang="es-MX">Sho</lang> <lang xml:lang="en-US">I</lang> <lang xml:lang="es-MX">me voi a la cashe. Esha</lang> <lang xml:lang="en-US">yellow hay, hello</lang> <lang xml:lang="es-MX">está ashí.</lang>', "F3");
  // F4 — same-language coalescing across pauseAfter / inline / a bare "." span (all 3 languages); no doubled stop.
  for (const [L, a, b, c, d] of [["es-AR", "Estoy acá.", "La taza está vacía.", "Otra", "por favor."], ["zh-CN", "我在这儿。", "杯子空了。", "再来", "一杯。"], ["sv-SE", "Jag sitter här.", "Koppen är tom.", "En påtår", "tack."]]) {
    const s = build(mk(L), [[L, a, { pauseAfter: 420 }], [L, b, { pauseAfter: 380 }], ["en", "."], [L, c, { inline: true }], [L, d, { pauseAfter: 420 }]], `F4/${L}`);
    assert((s.match(/<lang\b/g) || []).length === 1, `F4/${L}: expected exactly 1 <lang> element, got ${s}`);
    assert(!/[.。]\s*[.。]/.test(s.replace(/<[^>]+>/g, "")), `F4/${L}: doubled sentence stop: ${s}`);
  }
  // F5 — leading closing punctuation peeled across every code-switch seam (es / zh / sv).
  for (const [L, w1, w2] of [["es-AR", "mi taza", "otra vez"], ["zh-CN", "我的杯子", "再一次"], ["sv-SE", "min kopp", "en gång till"]]) {
    const s = build(mk(L), [["en", "I lift"], [L, w1, { inline: true }], ["en", ", my cup,"], [L, w2, { inline: true }], ["en", ". Then she smiles."]], `F5/${L}`);
    has(s, '</lang>, <lang xml:lang="en-US">my cup,</lang>', `F5/${L}`);
    has(s, '</lang>. <lang xml:lang="en-US">Then she smiles.</lang>', `F5/${L}`);
  }
  // F6 — non-English default language: native-family roster bases → ONE <voice>, 0 forced silence; proxy bases keep native voice.
  const SAMPLE = { "es-AR": "Hoy hay sol en la calle", "zh-CN": "今天天气很好", "sv-SE": "Det är soligt ute idag", "fr-FR": "Il fait beau aujourd'hui", "en-US": "a cup of coffee" };
  const alt = (base, target) => [[base, SAMPLE[base] + ","], [target, SAMPLE[target], { inline: true }], [base, SAMPLE[base] + "."], [target, SAMPLE[target], { inline: true }], [base, SAMPLE[base] + "."]];
  for (const [base, target, voice] of [["es-AR", "en-US", "es-MX-DaliaMultilingualNeural"], ["zh-CN", "en-US", "zh-CN-XiaoxiaoMultilingualNeural"], ["es-AR", "zh-CN", "es-MX-DaliaMultilingualNeural"], ["zh-CN", "es-AR", "zh-CN-XiaoxiaoMultilingualNeural"], ["fr-FR", "en-US", "fr-FR-VivienneMultilingualNeural"]]) {
    const s = build(mk(target, base), alt(base, target), `F6/${base}->${target}`);
    has(s, `name="${voice}"`, `F6/${base}->${target}`);
    assert(new RegExp(`^<speak [^>]*xml:lang="${base === "es-AR" ? "es-MX" : base}"`).test(s), `F6/${base}->${target}: <speak> must carry the base multilingual locale: ${s.slice(0, 200)}`);
  }
  const esBase = build(mk("en-US", "es-AR"), [["es-AR", "Hoy hay sol en la calle,"], ["en-US", "a cup of coffee", { inline: true }]], "F6/feed");
  has(esBase, "Oi ai sol en la cashe", "F6/feed (es-AR default-language spans still get the Rioplatense feed)");
  for (const base of ["sv-SE"]) {
    const s = mk("en-US", base).buildSingleVoiceSsml(alt(base, "en-US"), true, false);
    assert(s.includes("sv-SE-SofieNeural") && !s.includes("de-DE-"), `F6/${base}: proxy-roster base must keep its native voice (ear gate), got ${s.slice(0, 300)}`);
  }
  // F9 — zh-CN: ⟪成都⟫ inside English → zh-CN; English ⟦aside⟧ inside Mandarin → en-US; Latin text never inside zh-CN.
  const f9 = build(mk("zh-CN"), [["en", "The kettle boils while we pour"], ["zh-CN", "一杯热茶", { inline: true }], ["en", ", near ⟪成都⟫ before"], ["zh-CN", "你好，不对，一个。", { pauseAfter: 420 }], ["zh-CN", "我在 ⟦the station⟧ 等你。", { pauseAfter: 420 }], ["en", "."]], "F9");
  has(f9, '<lang xml:lang="en-US">near</lang> <lang xml:lang="zh-CN">成都</lang>', "F9");
  has(f9, '<lang xml:lang="en-US">the station</lang>', "F9");
  assert(![...f9.matchAll(/<lang xml:lang="zh-CN">([^<]*)<\/lang>/g)].some((m) => /[A-Za-z]{2,}/.test(m[1])), `F9: Latin word inside zh-CN <lang>: ${f9}`);
  // F10 — sv-SE: NFD ⟪Södermalm⟫ inside English → NFC sv-SE <lang>; English ⟦aside⟧ inside Swedish → en-US.
  const f10 = build(mk("sv-SE"), [["en", `Walking across ⟪${NFD("Södermalm")}⟫ for`], ["sv-SE", "en fika", { inline: true }], ["en", "and"], ["sv-SE", "kanelbullar", { inline: true }], ["en", ", before the"], ["sv-SE", "tunnelbana", { inline: true }], ["en", "arrives."], ["sv-SE", "Jag tar ⟦the train⟧ hem.", { pauseAfter: 420 }], ["sv-SE", "Det är lugnt.", { pauseAfter: 380 }]], "F10");
  has(f10, '<lang xml:lang="sv-SE">Södermalm</lang>', "F10");
  has(f10, '<lang xml:lang="sv-SE">kanelbullar</lang>, <lang xml:lang="en-US">before the</lang>', "F10");
  has(f10, '<lang xml:lang="sv-SE">Jag tar</lang> <lang xml:lang="en-US">the train</lang> <lang xml:lang="sv-SE">hem. Det är lugnt.</lang>', "F10");
  // Payload hygiene — XML-illegal control chars and zero-width chars stripped; & < > escaped.
  const hy = build(mk("es-AR"), [["en", "Tom\u200B & Jerry <3\u0007 said\u00AD"], ["es-AR", "¡Hola\uFEFF!", { inline: true }]], "HYG");
  has(hy, '<lang xml:lang="en-US">Tom &amp; Jerry &lt;3 said</lang> <lang xml:lang="es-MX">¡Ola!</lang>', "HYG");
  // Isolation is untouched: slow / thinkBefore spans still get their own <voice> + explicit silence (legacy scaffold).
  const iso = mk("es-AR").buildSingleVoiceSsml([["en", "I say,"], ["es-AR", "Descansar ⟦rest⟧.", { slow: true, pauseAfter: 750 }]], true, false);
  assert(/Tailing-exact" value="750ms"\/><lang xml:lang="es-MX"><prosody rate="-5%">Descansar rest\.<\/prosody><\/lang>/.test(iso), `isolated slow span must keep its legacy shape (never split), got ${iso}`);

  // Real-beat sweep: 3 langs × sIdx 0..6 × 4 seeds × 3 beats (en-US base) — 0 seams, 0 punctuation-opened
  // <lang>, ONE <voice>, 0 forced silence, and zh-CN / sv-SE SSML byte-identical with the feed on/off (Item #8).
  const sk = sandbox.LS_SKELETON_KEY;
  const world = { dayName: "Tuesday", timeOfDay: "morning", clockStr: "9:30 AM", activity: "coffee", customNote: "" };
  let beats = 0;
  for (const L of ["es-AR", "zh-CN", "sv-SE"]) {
    const on = mk(L);
    const off = mk(L, "en-US", false);
    for (let sIdx = 0; sIdx <= 6; sIdx++) for (let s = 0; s < 4; s++) for (let b = 0; b < 3; b++) {
      const beat = sk.composeEyesFreeTurn({ lang: L, startIdx: sIdx, beatNum: b, sessionSeed: 41 + 97 * s, worldContext: world });
      const ssml = build(on, beat.spans, `${L} sIdx${sIdx} seed${s} beat${b}`);
      if (L !== "es-AR") assert(ssml === off.buildSingleVoiceSsml(beat.spans, true, false), `${L} sIdx${sIdx}: SSML differs with the speak feed on vs off`);
      beats++;
    }
  }
  assert(beats === 252, `swept ${beats} real beats, want 252`);
});

// ── 2. Default Playback Speed = 1x & Rate Persistence ───────────────────────
check("2. Default playback speed is strictly 1× & persists across beats on Safari/WebKit", () => {
  assert(/const\s+RATES\s*=\s*\[\s*1\s*,/.test(html), "RATES must start with 1");
  assert(/let\s+rateIdx\s*=\s*0\s*;/.test(html), "rateIdx must initialize to 0 (1×)");
  assert(/defaultPlaybackRate/.test(html), "player.defaultPlaybackRate must be set for WebKit persistence");
  const apMatch = html.match(/function\s+applyProficiency[\s\S]*?\n\s{6}\}/);
  assert(apMatch, "applyProficiency not found");
  assert(!/\brateIdx\s*=/.test(apMatch[0]), "applyProficiency must NOT override user/default rateIdx");
});

// ── 3. True ONE-<voice> Native-Target Multilingual Prosody (ZERO Voice-Switch, ZERO American Accent!)
check("3. Native-target multilingual voices (Dalia/Jorge, Vivienne/Remy, Xiaoxiao/Yunyi, etc.) + TRUE ONE-<voice> unbroken meandering SSML", () => {
  assert(/function\s+nativeVoiceFor\s*\(/.test(html), "nativeVoiceFor() must exist");
  assert(/function\s+baseHostVoice\s*\(/.test(html), "baseHostVoice() must exist");
  assert(/function\s+multilingualLangFor\s*\(/.test(html), "multilingualLangFor() must exist");
  assert(/const\s+TARGET_MULTILINGUAL_VOICES\s*=/.test(html), "TARGET_MULTILINGUAL_VOICES native roster must exist");
  assert(/function\s+buildSingleVoiceSsml\s*\(/.test(html), "buildSingleVoiceSsml() renderer must exist");
  assert(!/mstts:express-as\s+style="calm"/.test(html), "Forbidden English-only style=\"calm\" must NOT wrap SSML");
  assert(!/pitch="/.test(html), "SSML must NOT apply robotic <prosody pitch=...> DSP warping");
  assert(!/<break\b/.test(html), "SSML must NOT inject <break> tags");
  assert(!/DragonHDLatestNeural/.test(html), "Hallucinating DragonHDLatestNeural must not be in HTML");
  assert(!/DragonHDLatestNeural/.test(curriculumSrc), "Hallucinating DragonHDLatestNeural must not be in curriculum.js");
  assert(!/zh-CN-YunyangNeural/.test(curriculumSrc), "News-anchor zh-CN-YunyangNeural must not be present");
  assert(/gpt-4o-mini-tts/.test(html) && /OPENAI_TTS_DIALECTS/.test(html), "OpenAI gpt-4o-mini-tts with dialect guidance must be wired");

  const voiceConsts = html.match(/(const COMPANION_OMNI_VOICES[\s\S]*?const COMPANION_SAFE_FALLBACK_VOICES[\s\S]*?;)/);
  const ssmlBlock = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
  const buildBlock = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
  assert(voiceConsts && ssmlBlock && buildBlock, "Could not extract SSML builder functions from HTML");

  const runSsml = (targetLang, baseLang, voicePair, spans, usePrimary = true) => {
    const sBox = {
      lang: targetLang,
      baseLang,
      voicePair,
      voiceSpecFor: (loc) => {
        const map = {
          "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural" },
          "zh-CN": { f: "zh-CN-XiaoxiaoNeural", m: "zh-CN-YunxiNeural" },
          "sv-SE": { f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural" },
          "en-US": { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" },
        };
        return map[loc] || { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" };
      },
      xmlEsc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
      Set, Map, Array, Object, String, Number, Math, RegExp,
    };
    vm.createContext(sBox);
    vm.runInContext(voiceConsts[1] + "\n" + ssmlBlock[1] + "\n" + buildBlock[1], sBox);
    return sBox.buildSingleVoiceSsml(spans, usePrimary);
  };

  // Continuous meandering paragraph MUST compile into strictly ONE <voice> tag with native-target multilingual voice!
  const esMeanderF = runSsml("es-AR", "en-US", "pair-f", [
    ["es-AR", "¡Buenas!", { pauseAfter: 420 }],
    ["en", "I pushed open the door of"],
    ["es-AR", "el kiosco", { inline: true }],
    ["en", ", the little corner shop down the block, because of"],
    ["es-AR", "un antojo", { inline: true }],
    ["en", "."],
  ]);
  const voiceTagMatches = [...esMeanderF.matchAll(/<voice\s+name="([^"]+)"/g)];
  assert(voiceTagMatches.length === 1, `Continuous meandering beat MUST emit strictly 1 unbroken <voice> element (NOT chopped per word!), got ${voiceTagMatches.length}: ${esMeanderF}`);
  assert(voiceTagMatches[0][1] === "es-MX-DaliaMultilingualNeural", `es-AR Female MUST use native es-MX-DaliaMultilingualNeural, got: ${voiceTagMatches[0][1]}`);
  // rubric1-10 B-2: the comma that opens ", the little corner shop" closes the Spanish clause, so it sits
  // right after </lang> (like the trailing period) and the English <lang> opens on a word, not on ",".
  assert(esMeanderF.includes('<lang xml:lang="en-US">I pushed open the door of</lang> <lang xml:lang="es-MX">el kiosco</lang>, <lang xml:lang="en-US">the little corner shop down the block, because of</lang> <lang xml:lang="es-MX">un antojo</lang>.'), `Inline <lang> spacing, peeled clause comma & trailing period must join cleanly with zero bare punctuation <lang> tags, got: ${esMeanderF}`);
  assert(!/<lang[^>]*>[,.;:!?]/.test(esMeanderF), `No <lang> element may open on a closing punctuation mark, got: ${esMeanderF}`);
  assert(!esMeanderF.includes('xml:lang="es-AR"'), `Must NOT emit raw xml:lang="es-AR" into MultilingualNeural, got: ${esMeanderF}`);
  assert(!/<lang[^>]*>\s*[.,!?]+\s*<\/lang>/.test(esMeanderF), `Must NEVER emit bare punctuation-only <lang> tag: ${esMeanderF}`);

  // Explicit slow solo focus & thinkBefore pauses still isolate cleanly with <mstts:silence>
  const esIsolated = runSsml("es-AR", "en-US", "pair-f", [
    ["en", "I lift"],
    ["es-AR", "mi taza", { inline: true }],
    ["en", "and say,"],
    ["es-AR", "Descansar.", { slow: true, pauseAfter: 750 }],
    ["es-AR", "Descansar un poco.", { thinkBefore: 1350, pauseAfter: 700 }],
  ]);
  assert(esIsolated.includes('<mstts:silence type="Leading-exact" value="180ms"/><mstts:silence type="Tailing-exact" value="750ms"/><lang xml:lang="es-MX"><prosody rate="-5%">Descansar.</prosody></lang>'), `Slow solo span must emit -5% clarity + 750ms tail, got: ${esIsolated}`);
  assert(esIsolated.includes('<mstts:silence type="Leading-exact" value="1350ms"/><mstts:silence type="Tailing-exact" value="700ms"/><lang xml:lang="es-MX">Descansar un poco.</lang>'), `thinkBefore span must emit 1350ms Leading-exact silence, got: ${esIsolated}`);

  // Ear-verified native-target multilingual roster spot-checks across language families
  const esMale = runSsml("es-AR", "en-US", "pair-m", [["en", "Nice and easy."], ["es-AR", "Listo.", { inline: true }]]);
  assert(esMale.includes('name="es-MX-JorgeMultilingualNeural"'), `es-AR Male MUST use es-MX-JorgeMultilingualNeural, got: ${esMale}`);
  const frF = runSsml("fr-FR", "en-US", "pair-f", [["en", "By the cafe,"], ["fr-FR", "un café", { inline: true }]]);
  assert(frF.includes('name="fr-FR-VivienneMultilingualNeural"'), `fr-FR Female MUST use fr-FR-VivienneMultilingualNeural, got: ${frF}`);
  const hiF = runSsml("hi-IN", "en-US", "pair-f", [["en", "Craving,"], ["hi-IN", "चाय", { inline: true }]]);
  assert(hiF.includes('name="en-IN-AartiIndicNeural"') && (hiF.match(/<voice\b/g) || []).length === 1, `hi-IN Female MUST use 1-voice en-IN-AartiIndicNeural, got: ${hiF}`);

  const fallbackF = runSsml("es-AR", "en-US", "pair-f", [["en", "Easy pace."]], false);
  assert(fallbackF.includes('name="en-US-AvaMultilingualNeural"'), `Tier-2 female fallback must use AvaMultilingual, got: ${fallbackF}`);
  // rubric1-10 (#10 "any default language", #2/#3): a non-English default language with a native-family
  // roster voice gets the same ONE-<voice> multilingual path as English (was: es-AR-ElenaNeural + a second
  // en-US speaker with forced <mstts:silence>). Its own spans map to the multilingual locale (es-MX, never raw es-AR).
  const nonEnBase = runSsml("en-US", "es-AR", "pair-f", [["es-AR", "Hola amigo."], ["en-US", "Good morning."]]);
  assert(
    (nonEnBase.match(/<voice\b/g) || []).length === 1 && nonEnBase.includes('name="es-MX-DaliaMultilingualNeural"') &&
      nonEnBase.includes('<lang xml:lang="es-MX">Hola amigo.</lang> <lang xml:lang="en-US">Good morning.</lang>') &&
      !/mstts:silence|xml:lang="es-AR"/.test(nonEnBase),
    `Non-English (native-family) baseLang must use ONE native-family multilingual <voice>, 0 forced silence, es-MX locale, got: ${nonEnBase}`
  );
  // A proxy-roster base (sv-SE → de-DE proxy) is NOT handed to a foreign speaker: it keeps its native voice (ear gate).
  const svBase = runSsml("en-US", "sv-SE", "pair-f", [["sv-SE", "Hej på dig."], ["en-US", "Good morning."]]);
  assert(svBase.includes('name="sv-SE-SofieNeural"') && !svBase.includes("de-DE-"), `Proxy-roster baseLang must keep its native voice, got: ${svBase}`);

  const zhSsml = runSsml("zh-CN", "en-US", "pair-f", [["zh-CN", "你好。"], ["zh-CN", "有点累。"], ["en", "A bit tired."]]);
  assert(zhSsml.includes('name="zh-CN-XiaoxiaoMultilingualNeural"') && zhSsml.includes('<lang xml:lang="zh-CN">你好。有点累。</lang>'), `zh-CN must use XiaoxiaoMultilingual & join without ASCII space, got: ${zhSsml}`);
});

// ── 4. Live Script Thought-Grouped, Anchored & Diffed ───────────────────────
check("4. Live script uses cached thought-grouped layout anchored to batchTimings & pause-weighted sync", () => {
  assert(/function\s+renderCurrentSpan\s*\(/.test(html), "renderCurrentSpan() must exist");
  assert(/function\s+getEntryLayout\s*\(/.test(html), "getEntryLayout() cached layout builder must exist");
  assert(/opts\.thinkBefore/.test(html) && /opts\.pauseAfter/.test(html), "estimateSpanWeight must account for thinkBefore & pauseAfter silences");
  assert(/loadedmetadata/.test(html) && /timeupdate/.test(html) && /durationchange/.test(html), "player must hook loadedmetadata, timeupdate & durationchange");
  assert(/statusToastUntil/.test(html), "statusToastUntil must guard transient status messages");
});

// ── 5. Live Vocab Heard-Count Accuracy (Max +1/beat, Word Boundary, No 7-Line Cutoff)
check("5. Live vocab heard counts (max +1/beat, word-boundary Latin, unclipped list, 36px+ scrub bar)", () => {
  assert(/function\s+recordLiveHeardSpan\s*\(/.test(html), "recordLiveHeardSpan() must exist");
  assert(/function\s+spanContainsPhrase\s*\(/.test(html), "spanContainsPhrase() word-boundary matcher must exist");
  assert(/\.live-hit/.test(html), "live-hit CSS highlight must exist");
  const histCssMatch = html.match(/\.history-list\s*\{[^}]*\}/);
  assert(histCssMatch, ".history-list CSS rule not found");
  assert(!/max-height\s*:\s*310px/.test(histCssMatch[0]), ".history-list must NOT have max-height: 310px 7-line cutoff");
  assert(/padding\s*:\s*14px\s+0/.test(html) && /pointerdown/.test(html), "Progress bar must have expanded touch target & pointer drag scrubbing");

  const normBlock = html.match(/(function normVocabKey[\s\S]*?function spanContainsPhrase[\s\S]*?\n      \})/);
  assert(normBlock, "Could not extract normVocabKey & spanContainsPhrase from HTML");
  const mBox = { RegExp, String };
  vm.createContext(mBox);
  vm.runInContext(normBlock[1], mBox);
  assert(mBox.spanContainsPhrase(mBox.normVocabKey("El mar está tranquilo."), mBox.normVocabKey("el mar")), "Should match exact phrase 'el mar'");
  assert(mBox.spanContainsPhrase(mBox.normVocabKey("Me encanta el mar."), mBox.normVocabKey("mar")), "Should match standalone 'mar'");
  assert(!mBox.spanContainsPhrase(mBox.normVocabKey("El martes vamos a tomar café."), mBox.normVocabKey("mar")), "MUST NOT substring-match 'mar' inside 'martes' or 'tomar'!");
  assert(mBox.spanContainsPhrase(mBox.normVocabKey("今天有点累。"), mBox.normVocabKey("有点累")), "Should match CJK phrase '有点累'");
});

// ── 6. Tooltips for Badges (!, yellow 3x+, imp, Learning/Know, ? legend) ────
check("6. Hover + mobile tap tooltips & detached-node cleanup (v52: badge clutter stripped from vocab rows)", () => {
  assert(/id="ls-tooltip"/.test(html), "#ls-tooltip element must exist");
  assert(/function\s+showTooltipFor\s*\(/.test(html), "showTooltipFor() helper must exist");
  assert(/function\s+pruneDisconnectedTooltip\s*\(/.test(html), "pruneDisconnectedTooltip() must clean orphaned tooltips");
  assert(!/class="v-src"|class="v-cnt/.test(html.split("<script>")[1] || ""), "v52: no imp/count badges on vocab rows");
});

// ── 7. 1-Tap AI Mode Switch & Honest Fallback ───────────────────────────────
check("7. 1-tap AI mode toggle, doAuth pill refresh & honest fallback (never stamps fallback as isAi:true)", () => {
  assert(/id="ai-mode-btn"/.test(html), "Top-bar #ai-mode-btn toggle must exist");
  assert(/id="ai-mode-seg"/.test(html), "Setup #ai-mode-seg toggle must exist");
  assert(/id="ai-quick-modal"/.test(html), "1-field #ai-quick-modal sheet must exist");
  assert(/aiFallbackReason/.test(html), "Live AI fallback must be tracked honestly with aiFallbackReason");
  assert(/isAi:\s*!usedFallback/.test(html), "Fallback beats MUST NOT claim isAi: true");
});

// ── 8. Beta Join Key Label ──────────────────────────────────────────────────
check("8. Join key label says 'Join key (for beta only)' (no 'invite code')", () => {
  assert(/Join key \(for beta only\)/i.test(html), "Missing 'Join key (for beta only)' label");
  assert(!/invite code/i.test(html), "Legacy 'invite code' wording must not appear");
});

// ── 9. ONE Continuous Companion Player & Zero Dead Legacy Clutter ───────────
check("9. ONE single continuous audio player (no Pimsleur tabs/arrows/dots, no dead TIER_BAND_META or tracks-*.js)", () => {
  assert(!/id="ch-prev"/.test(html), "Chapter prev arrow must NOT exist");
  assert(!/id="ch-next"/.test(html), "Chapter next arrow must NOT exist");
  assert(!/id="ch-dots"/.test(html), "Chapter dots must NOT exist");
  assert(!/data-lv="1"/.test(html), "3-part Pimsleur lesson tabs must NOT exist");
  assert(!/data-action="next"/.test(html), "Lesson-skipping Next button must NOT exist");
  assert(!/TIER_BAND_META/.test(html), "Dead legacy TIER_BAND_META must be removed");
  assert(!/\$\("ai-pill"\)/.test(html), "Dead $('ai-pill') lookup must be removed");
  assert(!exists("tracks-es-zh.js") && !exists("tracks-dual-sv.js"), "Dead unreferenced tracks-*.js files must stay deleted");
  assert(!/id="live-dot"|id="ch-title"|id="ch-sub"/.test(html), "v52: no Live Companion header or pulsing dot (honest AI pill + banner instead)");
});

// ── 10. Real-Time World Context, Natural customNote Grammar & genEpoch Guard ─
check("10. Real-time day/time/activity context, natural customNote grammar & genEpoch race guard", () => {
  assert(/function\s+getWorldContext\s*\(/.test(html), "getWorldContext() must exist");
  assert(/WORLD_ACTIVITIES/.test(html), "WORLD_ACTIVITIES chips must exist");
  assert(/id="world-note-input"/.test(html), "'What are you up to?' note input must exist");
  assert(/genEpoch/.test(html) && /function\s+bumpGenEpoch\s*\(/.test(html), "genEpoch race guard must exist");

  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  assert(typeof engine.formatMomentPhrase === "function", "formatMomentPhrase() must be exported");
  // v47 T1-S6: the two literals updated to the T1-S1 listener-neutral outputs (+ 0 P2, customNote content kept).
  const gerundNote = engine.formatMomentPhrase({ customNote: "walking the dog in the rain", timeOfDay: "morning" });
  assert(gerundNote === "with walking the dog in the rain underway" && !hasSecondPerson(gerundNote) && gerundNote.includes("walking the dog in the rain"), `T1-S1 gerund note: "${gerundNote}"`);
  const prepNote = engine.formatMomentPhrase({ customNote: "at the coffee shop", timeOfDay: "morning" });
  assert(prepNote === "with a nod to everyone at the coffee shop" && !hasSecondPerson(prepNote) && prepNote.includes("at the coffee shop"), `T1-S1 prepositional note: "${prepNote}"`);
  const nounNote = engine.formatMomentPhrase({ customNote: "coffee shop", timeOfDay: "morning" });
  assert(!/while you're coffee shop/i.test(nounNote), `Broken noun grammar: "${nounNote}"`);
  const clauseNote = engine.formatMomentPhrase({ customNote: "I just woke up", timeOfDay: "morning" });
  assert(!/while you're I just woke up/i.test(clauseNote), `Broken clause grammar: "${clauseNote}"`);
  assert(!hasSecondPerson(nounNote) && !hasSecondPerson(clauseNote), `T1-S6: noun/clause notes must carry 0 P2: "${nounNote}" / "${clauseNote}"`);
});

// ── 11. Continuous AI Companion, Skeleton Key Prompt Slice & Zero Parrots ───
check("11. Live AI uses Skeleton Key Turn JSON, compact User-File slice, sampling diversity & zero hardcoded parrots", () => {
  assert(!/0:\s*l0\.length\s*\?\s*l0\s*:\s*fallback/.test(html), "Forbidden fallback cloning detected!");
  assert(/collectRollingMemory/.test(html), "collectRollingMemory() must feed rolling memory across all AI entry points");
  assert(/buildSkeletonPromptSlice/.test(html), "Live AI must build compact Skeleton Key User-File prompt slice");
  assert(/function\s+normTurnsToSpans\s*\(/.test(html), "normTurnsToSpans() must convert Skeleton Key turns[] with opts");
  assert(/function\s+extractFirstJsonObject\s*\(/.test(html), "extractFirstJsonObject() must handle LLM prose wrappers");
  assert(/temperature:\s*0\.9/.test(html) && /presence_penalty/.test(html), "AI calls must include sampling diversity parameters");
  assert(!/Tranqui con un café/.test(html), "Hardcoded 'Tranqui con un café' example MUST NOT sit in sysPrompt!");
  assert(!/<t>la calle,<\/t>/.test(html), "Hardcoded '<t>la calle,</t>' parrot example MUST NOT sit in sysPrompt!");
});

// ── 12. Anti-Stub, Anti-Duplicate & Flowing Multi-Sentence AI Validator ─────
check("12. Validator rejects 10-sec stubs & duplicates while accepting flowing multi-sentence & [think] beats", () => {
  const vBox = extractValidatorBox();
  const stub10s = [
    ["es-AR", "Hoy estamos en la playa."],
    ["en", "Today we're at the beach."],
  ];
  assert(!vBox.isValidAiPartSpans(stub10s, [], { baseTag: "en" }), "Validator MUST reject 2-span 10-second stub");

  const flowingB1 = [
    ["es-AR", "¡Buen lunes! ¿Cómo arrancás la tarde?"],
    ["en", "Monday afternoons always feel better once you pour a coffee and step away from your screen for a bit."],
    ["es-AR", "La calle está súper tranquila hoy, y el viento se siente re lindo cuando caminás sin apuro."],
    ["en", "Notice how easy that rhythm feels when you aren't checking notifications every thirty seconds."],
    ["es-AR", "Si viene la lluvia más tarde, mejor todavía, nos quedamos en casa con algo calentito."],
    ["en", "Honestly a rainy evening indoors is one of the best excuses to slow down and cook something simple."],
    ["es-AR", "Después de comer solo quiero relajarme un rato en el sillón con una manta y un té."],
    ["en", "And once your shoulders drop, you start catching whole sentences naturally without translating a thing."],
  ];
  assert(vBox.isValidAiPartSpans(flowingB1, [], { baseTag: "en" }), "Validator MUST accept flowing Candidate D beat!");
  assert(!vBox.isValidAiPartSpans(flowingB1, [flowingB1]), "Validator MUST reject duplicate beats");

  // Verify [think] stripping & attachment in parseTaggedThoughtsToSpans
  const parsedThink = vBox.parseTaggedThoughtsToSpans(
    ["Before I say it, try putting those two together in your head. [think] <t>Descansar un poco.</t>"],
    "en", "es-AR"
  );
  assert(parsedThink.length === 2, `Expected 2 spans from [think] thought, got ${parsedThink.length}`);
  assert(!/\[think\]/i.test(parsedThink[0][1]), "[think] marker must be stripped from spoken text!");
  assert(parsedThink[1][2] && parsedThink[1][2].thinkBefore >= 1200, "Following target span must carry thinkBefore >= 1200ms");
});

// ── 13. Accent-Stripped Vocab-Awareness Proof (| AND :: keys, 6 beats) ──────
check("13. Vocab-awareness skips known/3x+ words INCLUDING unaccented variants (un cafe, manana, tenes ganas) across 6 beats", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const heardConcepts = {
    "es-AR::tranqui": { lang: "es-AR", phrase: "tranqui", count: 7, status: "learning" },
    "es-AR|un cafe": { lang: "es-AR", phrase: "un cafe", count: 4, status: "known" },
    "es-AR|manana": { lang: "es-AR", phrase: "manana", count: 3, status: "learning" },
    "es-AR::tenes ganas": { lang: "es-AR", phrase: "tenes ganas", count: 3, status: "learning" },
    "es-AR|buen dia": { lang: "es-AR", phrase: "buen dia", count: 4, status: "known" },
    "es-AR|que lindo": { lang: "es-AR", phrase: "que lindo", count: 3, status: "learning" },
    "es-AR|aca": { lang: "es-AR", phrase: "aca", count: 3, status: "learning" },
    "es-AR::dale": { lang: "es-AR", phrase: "dale", count: 3, status: "learning" },
    "es-AR::hoy": { lang: "es-AR", phrase: "hoy", count: 3, status: "learning" },
  };
  const banned = new Set(["tranqui", "un cafe", "manana", "tenes ganas", "buen dia", "que lindo", "aca", "dale", "hoy"]);
  const norm = (s) => engine.normPhraseKey(s);

  const exclude = [];
  for (let i = 0; i < 6; i++) {
    const beat = engine.compileCompanionBeat({
      lang: "es-AR",
      startIdx: 0,
      goalIdx: 3,
      beatNum: i,
      heardConcepts,
      sessionSeed: 1000 + i * 37,
      excludePhrases: exclude,
      worldContext: { dayName: "Monday", timeOfDay: "morning", activity: "coffee", customNote: "" },
    });
    assert(Array.isArray(beat.chunks) && beat.chunks.length >= 2 && beat.chunks.length <= 8, `Band 0 Beat ${i} must have 2-8 focused scene chunks, got ${beat.chunks.length}`);
    for (const c of beat.chunks) {
      assert(!banned.has(norm(c.p)), `Banned/accent-variant phrase "${c.p}" leaked into Beat ${i}!`);
      exclude.push(c.p);
    }
  }
});

// ── 14. Strict Comprehensible Input & Full 18-Language Theme + Hook Coverage ─
check("14. Zero unexplained foreign words at Band 0 & 1 across ALL 18 languages (18×8 packs + hooks + combos)", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const lex = sandbox.LS_LEXICON_DB;
  const themes = sandbox.LS_THEMES_DB;
  const langs = Object.keys(lex);
  assert(langs.length >= 18, `Expected >= 18 languages in LS_LEXICON_DB, got ${langs.length}`);
  assert(themes.THEMES.length >= 8, `Expected >= 8 themes in LS_THEMES_DB, got ${themes.THEMES.length}`);

  let hookCount = 0;
  let comboCount = 0;
  for (const code of langs) {
    assert(themes.PACKS[code], `Missing theme packs in themes-db.js for ${code}`);
    for (const t of themes.THEMES) {
      const pk = themes.PACKS[code][t.id];
      assert(pk && Array.isArray(pk.chunks) && pk.chunks.length >= 6, `Incomplete pack ${code}/${t.id}`);
      if (Array.isArray(pk.combos)) comboCount += pk.combos.length;
      for (const ch of pk.chunks) {
        assert(ch.line && ch.line.trim().length >= ch.p.trim().length, `Missing authentic .line on ${code}/${t.id}/${ch.p}`);
        if (ch.hook && /^[\x20-\x7E]+$/.test(ch.hook)) hookCount++;
      }
    }
  }
  assert(hookCount >= 1000, `Expected >= 1000 pure-ASCII ear-hooks in themes-db.js, got ${hookCount}`);
  assert(comboCount >= 300, `Expected >= 300 verified natural combos in themes-db.js, got ${comboCount}`);

  const meander = sandbox.LS_MEANDER_SCENES;
  const norm = (s) => String(s || "").toLowerCase().replace(/[\p{P}\p{S}\s]+/gu, "");
  for (const code of langs) {
    // Collect valid native .line sentences & meandering scene phrases for this language
    const validLinesByPhrase = new Map();
    for (const pk of Object.values(themes.PACKS[code] || {})) {
      for (const ch of (pk.chunks || [])) {
        if (ch && ch.p && ch.line) validLinesByPhrase.set(norm(ch.p), norm(ch.line));
      }
    }
    const lexEntry = lex[code];
    if (lexEntry && Array.isArray(lexEntry.chunks)) {
      for (const ch of lexEntry.chunks) {
        if (ch && ch.p && ch.line && !validLinesByPhrase.has(norm(ch.p))) {
          validLinesByPhrase.set(norm(ch.p), norm(ch.line));
        }
      }
    }
    const meanderPackMap = (meander && meander.PACKS && meander.PACKS[code]) || {};
    for (const band of [0, 1]) {
      const beat = engine.compileCompanionBeat({
        lang: code,
        startIdx: band,
        goalIdx: 3,
        beatNum: 0,
        sessionSeed: 42,
        worldContext: { dayName: "Monday", timeOfDay: "morning", activity: "walking", customNote: "" },
      });
      const mPack = beat.meanderSceneId ? meanderPackMap[beat.meanderSceneId] : null;
      const allowedFragments = [
        ...beat.chunks.map((c) => norm(c.p)),
        ...(mPack && mPack.w ? Object.values(mPack.w).map(norm) : []),
        norm(beat.openerGreeting),
        ...(beat.openerKnown || []).map(norm),
      ].filter(Boolean);
      const allowedChunkLines = new Set([
        ...beat.chunks.map((c) => validLinesByPhrase.get(norm(c.p))).filter(Boolean),
        ...(band === 1 && mPack && Array.isArray(mPack.quotes) ? mPack.quotes.map(norm) : []),
        ...(band === 1 && mPack && Array.isArray(mPack.flow) ? mPack.flow.map(norm) : []),
      ]);
      const sceneQuoteNorms = new Set(mPack && Array.isArray(mPack.quotes) ? mPack.quotes.map(norm) : []);
      assert(beat.spans.length >= 10, `${code} band ${band} beat too short (${beat.spans.length})`);
      // Rubric #26 (rubric26-slotfill-fix): a raw re-mention is spoken in the engine's definite form
      // ("un libro" -> "el libro", "en bok" -> "boken"). That form is allowed ONLY after the same pack.w surface
      // was already spoken (and explained) earlier in this beat; a definite form with no prior mention still fails.
      const skDef = sandbox.LS_SKELETON_KEY.definiteReMention;
      const mSpec = (meander && meander.BY_ID && meander.BY_ID[beat.meanderSceneId] && meander.BY_ID[beat.meanderSceneId].vocabSpec) || {};
      const defOf = new Map((mPack && mPack.w ? Object.entries(mPack.w) : []).map(([k, w]) => [norm(w), norm(skDef(code, w, (mSpec[k] && mSpec[k].en) || "") || "")]).filter(([, d]) => d));
      const spokenSoFar = new Set();
      for (let si = 0; si < beat.spans.length; si++) {
        const [spLang, spTxt] = beat.spans[si];
        if (spLang === "en") continue;
        const nTxt = norm(spTxt);
        const reMentionDefs = [...spokenSoFar].map((n) => defOf.get(n)).filter(Boolean);
        spokenSoFar.add(nTxt);
        if (band === 1 && allowedChunkLines.has(nTxt)) continue;
        if (band === 0 && sceneQuoteNorms.has(nTxt) && beat.spans[si + 1] && beat.spans[si + 1][0] === "en") continue;
        let rem = nTxt;
        const sorted = [...allowedFragments, ...reMentionDefs].sort((a, b) => b.length - a.length);
        for (const frag of sorted) rem = rem.split(frag).join("");
        assert(rem.length === 0, `${code} band ${band} emitted unexplained target text "${spTxt}" (leftover: "${rem}")`);
      }
    }
  }
});

// ── 15. Client-Side Vocab Firewall Against Pink-Elephant Leaks ──────────────
check("15. Client-side Vocab Firewall blocks LLM Pink-Elephant leak of known/3x+ words", () => {
  const normKeyMatch = html.match(/(function normVocabKey[\s\S]*?\n      \})/);
  const banFnMatch = html.match(/(function buildBannedSet[\s\S]*?function isBannedPhrase[\s\S]*?\n        \})/);
  assert(normKeyMatch && banFnMatch, "Could not extract Vocab Firewall helpers from HTML");
  const fwBox = {
    heardConcepts: {
      "es-AR::tranqui": { lang: "es-AR", phrase: "tranqui", count: 7, status: "learning" },
      "es-AR::hoy": { lang: "es-AR", phrase: "hoy", count: 3, status: "learning" },
      "es-AR::mañana": { lang: "es-AR", phrase: "mañana", count: 3, status: "learning" },
      "es-AR::un rato": { lang: "es-AR", phrase: "un rato", count: 3, status: "learning" },
      "es-AR::tenés ganas": { lang: "es-AR", phrase: "tenés ganas", count: 3, status: "learning" },
      "es-AR::dale": { lang: "es-AR", phrase: "dale", count: 3, status: "learning" },
    },
  };
  vm.createContext(fwBox);
  vm.runInContext(normKeyMatch[1] + "\n" + banFnMatch[1], fwBox);

  const banned = fwBox.buildBannedSet("es-AR");
  for (const leaked of ["¡Tranqui!", "tranqui", "hoy", "Mañana", "un rato", "tenés ganas", "dale", "che tranqui"]) {
    assert(fwBox.isBannedPhrase(leaked, banned), `Vocab Firewall failed to block "${leaked}"`);
  }
  for (const fresh of ["el mar", "la playa", "el barco", "la arena", "el viento"]) {
    assert(!fwBox.isBannedPhrase(fresh, banned), `Vocab Firewall falsely blocked fresh word "${fresh}"`);
  }
});

// ── 16. Zero Pimsleur Drills, Zero Lesson/Mad-Lib/Meditation Clichés ────────
check("16. Zero Pimsleur drills, zero Sam/Maya/Leo/Clara, zero lesson/mad-lib/weird-ending clichés across all modules", () => {
  const bans = [
    /Number four means/i,
    /Let's do a super relaxed ear check/i,
    /Before we jump into our scenario/i,
    /Solid work today/i,
    /Awesome!!|Amazing job!!|You are doing great!!/i,
    /Quick little grammar note/i,
    /Quick little pattern/i,
    /Let that meaning sit comfortably/i,
    /keep\s+.{1,40}\s+close\s+for\s+casual\s+chat/i,
    /\b(i['’]?m|i\s+am)\s+right\s+here(\s+with\s+you)?\b/i,
    /\bstaying\s+right\s+(with|beside)\s+you\b/i,
    /\bjust\s+two\s+relaxed\s+phrases\b/i,
    /\beasy\s+pace\s+around\b/i,
    /\bno\s+rush\s+at\s+all\b/i,
    /\blistening\s+groove\b/i,
    /\beveryday\s+staple\b/i,
    /\bpull\s+back\s+\{gloss\}/i,
    /\bAlmost\s+forgot\s+about\s+\{gloss\}/i,
    /\bcomes\s+up\s+nonstop:/i,
    /\bStreet-speed\s+pass:/i,
    /\bOh\s+hey,\s+good\s+timing\b/i,
  ];
  for (const [fname, content] of [
    ["phrase-moments.js", phraseMomentsSrc],
    ["narrator-world.js", narratorWorldSrc],
    ["skeleton-key.js", skeletonSrc],
    ["scaffold-engine.js", scaffoldSrc],
    ["themes-db.js", themesSrc],
    ["lexicon-db.js", lexiconSrc],
    ["curriculum.js", curriculumSrc],
  ]) {
    assert(!/\b(Sam|Maya|Leo|Clara)\b/.test(content), `Found banned 3rd-person fictional character in ${fname}`);
    for (const rx of bans) {
      assert(!rx.test(content), `Found banned phrase matching ${rx} in ${fname}`);
    }
  }
  assert(!/\bgrammar\b/i.test(themesSrc), "Zero 'grammar' lecture copy allowed in themes-db.js");
});

// ── 17. Live Day/Time/Moment Companion Proof ────────────────────────────────
check("17. Companion opens in target language, speaks into your day/time/moment & continues seamlessly", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const world = { dayName: "Monday", timeOfDay: "morning", clockStr: "9:24 AM", activity: "walking", customNote: "walking the dog in the rain" };
  const b0 = engine.compileCompanionBeat({ lang: "es-AR", startIdx: 0, beatNum: 0, sessionSeed: 7, worldContext: world });
  const b1 = engine.compileCompanionBeat({ lang: "es-AR", startIdx: 0, beatNum: 1, sessionSeed: 7, worldContext: world, excludePhrases: b0.chunks.map((c) => c.p) });
  assert(b0.spans[0][0] === "es-AR", `Beat 0 span 0 MUST be es-AR, got ${b0.spans[0][0]}`);
  const momentSpan = b0.spans[1][1];
  const opener1 = b1.spans[0][1];
  assert(/Monday/i.test(momentSpan) && /morning/i.test(momentSpan) && /walking the dog in the rain/i.test(momentSpan), `Beat 0 missed moment: "${momentSpan}"`);
  assert(b0.spans[0][1] !== opener1 && momentSpan !== opener1, "Beat 1 must continue instead of repeating Beat 0");
  assert(!/^Hey, happy/i.test(opener1), `Beat 1 must NOT re-greet like a fresh tape: "${opener1}"`);
});

// ── 18. Security Hygiene ────────────────────────────────────────────────────
check("18. Zero committed API keys, Bearer tokens, or private secrets in repo", () => {
  const files = fs.readdirSync(__dirname).filter((f) => /\.(html|js|mjs|json|md)$/.test(f));
  const secretPatterns = [
    /sk-or-v1-[a-zA-Z0-9]{20,}/,
    /sk-proj-[a-zA-Z0-9]{20,}/,
    /ghp_[a-zA-Z0-9]{20,}/,
    /github_pat_[a-zA-Z0-9_]{20,}/,
    /AIzaSy[a-zA-Z0-9_-]{30,}/,
  ];
  for (const f of files) {
    if (f === "verify.mjs") continue;
    const txt = read(f);
    for (const rx of secretPatterns) {
      assert(!rx.test(txt), `Potential secret matching ${rx} found in ${f}`);
    }
  }
});

// ── 19. Rotating Idiomatic Target-First Openers (Zero Word-Salad, Zero tranqui Lock)
check("19. Beat 0 opens in target language with rotating idiomatic openers (never locks tranqui or comma-smashes nouns)", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const heardConcepts = {
    "es-AR|tranqui": { lang: "es-AR", phrase: "tranqui", count: 12, status: "known" },
    "es-AR|todo bien": { lang: "es-AR", phrase: "todo bien", count: 4, status: "known" },
    "es-AR|dale": { lang: "es-AR", phrase: "dale", count: 3, status: "learning" },
    "es-AR|como andas": { lang: "es-AR", phrase: "¿cómo andás?", count: 5, status: "known" },
    "es-AR|el barco": { lang: "es-AR", phrase: "el barco", count: 99, status: "known" },
    "es-AR|la cuenta": { lang: "es-AR", phrase: "la cuenta", count: 98, status: "known" },
  };
  const openers = new Set();
  for (let s = 0; s < 6; s++) {
    const b0 = engine.compileCompanionBeat({
      lang: "es-AR",
      startIdx: 0,
      goalIdx: 3,
      beatNum: 0,
      heardConcepts,
      sessionSeed: s * 3 + 1,
      worldContext: { dayName: "Monday", timeOfDay: "afternoon", activity: "coffee", customNote: "" },
    });
    assert(b0.spans[0][0] === "es-AR", `Beat 0 must open in target language, got ${b0.spans[0][0]}`);
    const op = b0.spans[0][1];
    assert(!/el barco|la cuenta/i.test(op), `Concrete noun leaked into opener word-salad: "${op}"`);
    assert(!/,.*,/.test(op), `Opener looks like comma-smashed word salad: "${op}"`);
    openers.add(op);
    const chunkNorms = b0.chunks.map((c) => engine.normPhraseKey(c.p));
    for (const k of ["tranqui", "todo bien", "dale", "el barco", "la cuenta"]) {
      assert(!chunkNorms.includes(k), `Known phrase "${k}" re-taught in Beat 0 chunks!`);
    }
  }
  assert(openers.size >= 3, `Openers must rotate across sessions instead of locking tranqui forever (got only ${openers.size})`);
});

// ── 20. Zero Ping-Pong Parallel Translation (Incl. 3-Word & Comma-Chained) ──
check("20. Anti-ping-pong validator catches 3-word, comma-chained & flashcard echoes while passing all 4 bands", () => {
  const vBox = extractValidatorBox();
  assert(/function\s+parseTaggedThoughtsToSpans\s*\(/.test(html), "parseTaggedThoughtsToSpans() must exist");
  assert(/function\s+isPingPongTranslation\s*\(/.test(html), "isPingPongTranslation() must exist");

  const shortPingPong = [
    ["es-AR", "Hace mucho calor."],
    ["en", "It is hot."],
    ["es-AR", "Quiero un café."],
    ["en", "I want coffee."],
    ["es-AR", "Vamos al parque."],
    ["en", "Let us go."],
    ["es-AR", "Me gusta caminar."],
    ["en", "I like walking."],
    ["es-AR", "El sol brilla."],
    ["en", "The sun shines."],
  ];
  assert(vBox.isPingPongTranslation(shortPingPong, "en"), "MUST catch 3-word parallel sentence ping-pong!");

  const commaPingPong = [
    ["es-AR", "Hace una linda mañana para salir,"],
    ["en", "it is a lovely morning to go out,"],
    ["es-AR", "el café caliente siempre ayuda,"],
    ["en", "hot coffee always helps,"],
    ["es-AR", "caminar sin apuro despeja la mente,"],
    ["en", "walking without rushing clears the mind,"],
    ["es-AR", "y el viento fresco se siente genial,"],
    ["en", "and the cool breeze feels great,"],
    ["es-AR", "así arrancamos súper tranquilos,"],
    ["en", "so we start super relaxed,"],
  ];
  assert(vBox.isPingPongTranslation(commaPingPong, "en"), "MUST catch comma-chained parallel translation!");

  const flashcardEcho = [
    ["en", "So if the water came up right now you'd say"],
    ["es-AR", "El agua."],
    ["en", "Yeah, the water is just"],
    ["es-AR", "El agua."],
    ["en", "Put the water and the boat together and it's"],
    ["es-AR", "El agua, el barco."],
  ];
  assert(vBox.isPingPongTranslation(flashcardEcho, "en"), "MUST catch flashcard echoes!");

  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  for (const band of [0, 1, 2, 3]) {
    const b = engine.compileCompanionBeat({
      lang: "es-AR",
      startIdx: band,
      goalIdx: 4,
      beatNum: 0,
      sessionSeed: 42,
      heardConcepts: { "es-AR|tranqui": { lang: "es-AR", phrase: "tranqui", count: 7, status: "learning" } },
      worldContext: { dayName: "Monday", timeOfDay: "afternoon", activity: "coffee", customNote: "" },
    });
    assert(!vBox.isPingPongTranslation(b.spans, "en"), `Built-in Band ${band} failed anti-ping-pong check!`);
  }
});

// ── 21. No percent steps (Ryan, Dec 9 10:27 PM) & < 15% English boilerplate ──
// v49: the old band envelopes (10–34 / 20–48 / 42–66 / 70–95 %) and the strictly increasing curve are retired.
// The learner record governs the mix; the share is a passive diagnostic. This check pins that no percent
// table, floor or share gate is active anywhere on the writer / validator / air guard / fallback paths.
check("21. No percent steps: learner record governs the language mix, share is passive & < 15% English boilerplate across 6 beats", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  // (a) Every band still speaks target language (non-vacuity only; no envelope, no curve).
  for (const band of [0, 1, 2, 3]) {
    const b = engine.compileCompanionBeat({
      lang: "es-AR",
      startIdx: band,
      goalIdx: 4,
      beatNum: 0,
      sessionSeed: 50,
      worldContext: { dayName: "Monday", timeOfDay: "afternoon", activity: "coffee", customNote: "" },
    });
    assert(b.spans.some(([l, t]) => l !== "en" && String(t || "").trim()), `Band ${band} beat has no target-language speech`);
  }
  // (b) No percent table / floor / share gate survives in active code.
  for (const [rx, what] of [
    [/LIVE_SHARE_FLOOR_TABLE|shareFloorFor\s*\(/, "Live AI share floor table"],
    [/minTargetShare|minBaseRatio/, "validator language-share gate"],
    [/cls:\s*"floor"/, "air-guard floor fault"],
    [/live-ai-draft-under-floor/, "under-floor fallback reason"],
    [/% of your spoken words|\bat least \$\{floorPct\}/, "percentage instruction in the writer brief"],
    [/About half \$\{langLabel\}|Mostly \$\{baseLabel\}, with short/, "band mix instruction in the writer brief"],
  ]) assert(!rx.test(html), `index.html still carries a ${what}`);
  assert(!/B3_FLOOR/.test(skeletonSrc), "skeleton-key.js still picks the Band-3+ handoff by a share floor");
  // (c) The air guard never faults a beat for its mix; share is returned as a diagnostic only.
  const lafm = html.match(/function liveAirFaults\([\s\S]*?\n      \}/);
  assert(lafm && /share:\s*Number\(share\.toFixed\(3\)\)/.test(lafm[0]) && !/share\s*[<>]|floor/.test(lafm[0]), "liveAirFaults must keep share passive (no comparison, no floor)");
  // (d) The validator accepts an English-heavy and a target-heavy flowing beat alike (no share gate either way).
  const vBox = extractValidatorBox();
  const enHeavy = [];
  const tgHeavy = [];
  for (let i = 0; i < 8; i++) {
    enHeavy.push(i % 4 === 1 ? ["es-AR", `la plaza ${i}`] : ["en", `Okay so I keep walking past the corner and thinking about the next thing I want, number ${i}.`]);
    tgHeavy.push(i % 4 === 1 ? ["en", `the corner, ${i}`] : ["es-AR", `Bueno, sigo caminando por la esquina y pienso en lo que quiero hacer ahora, la parte ${i}.`]);
  }
  assert(vBox.isValidAiPartSpans(enHeavy, [], { baseTag: "en" }), "Validator must not reject an English-heavy beat for its mix");
  assert(vBox.isValidAiPartSpans(tgHeavy, [], { baseTag: "en" }), "Validator must not reject a target-heavy beat for its mix");
  // (e) The writer is steered by the learner record: known material stays in the target language, English bridges.
  assert(/const liveRecord = \(\(\) => \{/.test(html) && /ensureUserLangProfile\(userFile, forLang\)\?\.vocab/.test(html), "Live AI writer must read the learner record (known / met vocab)");
  assert(/the listener already knows; whenever one fits, say it in \$\{langLabel\}/.test(html), "writer brief must hand over the known list to stay in the target language");
  assert(/\$\{baseLabel\} bridges what is not known yet/.test(html), "writer brief must make English the bridge for the unknown");

  const allEn = [];
  const uniqEn = new Set();
  const exclude = [];
  for (let i = 0; i < 6; i++) {
    const b = engine.compileCompanionBeat({
      lang: "es-AR",
      startIdx: 0,
      goalIdx: 3,
      beatNum: i,
      sessionSeed: 77,
      excludePhrases: exclude,
      worldContext: { dayName: "Monday", timeOfDay: "afternoon", activity: "coffee", customNote: "" },
    });
    for (const c of b.chunks) exclude.push(c.p);
    for (const [l, txt] of b.spans) {
      if (l !== "en") continue;
      const k = String(txt).trim().toLowerCase();
      allEn.push(k);
      uniqEn.add(k);
    }
  }
  const dupRatio = 1 - uniqEn.size / Math.max(1, allEn.length);
  assert(dupRatio < 0.15, `Cross-beat English boilerplate too high: ${(dupRatio * 100).toFixed(1)}% (must be < 15%)`);
});

// ── 22. Zero Deleted-Symbol Crashes (buildSsml) & Clean Custom Voices ───────
check("22. Zero deleted buildSsml() calls (speakVocabPhrase fixed) & zero Google -Standard-A/B voices", () => {
  assert(!/\bbuildSsml\s*\(/.test(html), "Deleted buildSsml() call still exists in HTML!");
  assert(!/-Standard-[AB]\b/.test(html), "Invalid Google Cloud -Standard-A/B voice naming still exists!");
  assert(/function\s+speakVocabPhrase[\s\S]*?buildSingleVoiceSsml/.test(html), "speakVocabPhrase() must call buildSingleVoiceSsml()");
});

// ── 23. Pause/Resume Preserves Position, Stale blobCache Impossible & Errors Persist
check("23. Pause/Resume preserves currentTime, hashSpans prevents stale blobCache & lastPlayError persists", () => {
  assert(/let\s+activeEntryKey\s*=/.test(html) && /let\s+lastPlayError\s*=/.test(html), "activeEntryKey & lastPlayError state must exist");
  assert(/function\s+hashSpans\s*\(/.test(html), "hashSpans() must exist for cacheKeyFor");
  assert(/hashSpans\(spans\)/.test(html), "cacheKeyFor() must hash spans so context/vocab updates NEVER replay stale audio");
  const hashBlock = html.match(/(function hashSpans[\s\S]*?\n      \})/);
  assert(hashBlock, "Could not extract hashSpans()");
  const hBox = { Array, String, Math, JSON };
  vm.createContext(hBox);
  vm.runInContext(hashBlock[1], hBox);
  const h1 = hBox.hashSpans([["es-AR", "¡Buenas!"], ["en", "Monday morning coffee."]]);
  const h2 = hBox.hashSpans([["es-AR", "¡Buenas!", { thinkBefore: 1250 }], ["en", "Monday morning coffee."]]);
  assert(h1 && h2 && h1 !== h2, `hashSpans must distinguish pacing opts (${h1} vs ${h2})`);
});

// ── 24. Real Simpler Step-Down Preserves Current Words Without Mutating Setup
check("24. Real Simpler button replays same words/theme simpler without permanently overwriting startByLang", () => {
  assert(/function\s+runSimplerForCurrentBeat\s*\(/.test(html), "runSimplerForCurrentBeat() must exist");
  const simpFn = html.match(/function\s+runSimplerForCurrentBeat[\s\S]*?\n      \}/);
  assert(simpFn, "Could not extract runSimplerForCurrentBeat");
  assert(!/startByLang\[lang\]\s*=/.test(simpFn[0]), "Simpler must NOT permanently mutate startByLang[lang]!");

  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const world = { dayName: "Monday", timeOfDay: "afternoon", activity: "walking", customNote: "" };
  const b2 = engine.compileCompanionBeat({ lang: "es-AR", startIdx: 2, goalIdx: 3, beatNum: 0, sessionSeed: 202, worldContext: world });
  const bSimp = engine.compileCompanionBeat({ lang: "es-AR", startIdx: 1, goalIdx: 3, beatNum: 0, sessionSeed: 202, worldContext: world, simplerFromBeat: b2 });
  assert(bSimp.isSimpler === true, "simplerFromBeat output must set isSimpler: true");
  assert(bSimp.themeId === b2.themeId, `Simpler must keep same theme (${bSimp.themeId} !== ${b2.themeId})`);
  const origSet = new Set(b2.chunks.map((c) => engine.normPhraseKey(c.p)));
  for (const c of bSimp.chunks) {
    assert(origSet.has(engine.normPhraseKey(c.p)), `Simpler invented unrelated chunk "${c.p}"`);
  }
});

// ── 25. Single-Batch Synthesis & Frame-Clean MP3 Concatenation ──────────────
check("25. Single-batch SSML (maxChars=2400) & frame-clean MP3 stitch (ID3v2.4/ID3v1/Xing/Info + batchTimings)", () => {
  assert(/function\s+splitSpanBatches\s*\(\s*spans\s*,\s*maxChars\s*=\s*2400\s*\)/.test(html), "splitSpanBatches default maxChars must be 2400");
  assert(/function\s+stripMp3MetaFrames\s*\(/.test(html) && /function\s+countMp3Frames\s*\(/.test(html), "stripMp3MetaFrames() & countMp3Frames() must exist");
  assert(/batchTimings/.test(html) && /BLOB_CACHE_MAX/.test(html), "batchTimings & blobCache LRU eviction must be wired");
});

// ── 26. Honest Cost Accounting (Lifetime >= Session) & Live Proven Heatmap ──
check("26. Cost counter enforces Lifetime >= Session (never erases local BYOK) & Proven Heatmap has zero dead level===2 gate", () => {
  assert(!/chTracksMarinate/.test(html), "Dead level===2 chTracksMarinate Proven Heatmap gate must be removed");
  assert(/AZURE_HD_USD_PER_CHAR\s*=\s*30\s*\/\s*1_000_000/.test(html), "Azure DragonHD Omni pricing must use $30/1M");
  const f1 = html.match(/(function ensureUserCostBucket[\s\S]*?\n      \})/);
  const f2 = html.match(/(function computeUserLifetime[\s\S]*?\n      \})/);
  const f3 = html.match(/(function applyServerCostSnapshot[\s\S]*?\n      \})/);
  assert(f1 && f2 && f3, "Could not extract cost accounting functions from HTML");
  const cBox = {
    userId: "ryan",
    DEVICE_ID: "iphone-1",
    usersCost: { ryan: { costByDevice: { "iphone-1": { billedUsd: 0.12, calcUsd: 0.04, localEquivUsd: 0, llmUsd: 0.12, ttsUsd: 0.04, llmCalls: 3, ttsChars: 1200, localChars: 0 } } } },
    sessionCost: { billedUsd: 0.12, calcUsd: 0.04, localEquivUsd: 0, llmCalls: 3, ttsChars: 1200, localChars: 0 },
    USERS_COST_KEY: "k",
    COST_KEY: "c",
    saveJson: () => {},
    renderCostStrip: () => {},
    Number,
    Math,
    Object,
  };
  vm.createContext(cBox);
  vm.runInContext(f1[1] + "\n" + f2[1] + "\n" + f3[1], cBox);
  cBox.applyServerCostSnapshot({ totalUsd: 0.022, llmUsd: 0.01, ttsUsd: 0.012, llmCalls: 1, ttsChars: 400 });
  const life = cBox.computeUserLifetime("ryan");
  const sess = cBox.sessionCost.billedUsd + cBox.sessionCost.calcUsd;
  assert(life.totalUsd >= sess, `Cost invariant violated! Lifetime ($${life.totalUsd}) < Session ($${sess})`);
  assert(cBox.usersCost.ryan.costByDevice["iphone-1"] && cBox.usersCost.ryan.costByDevice["server"], "Server snapshot must NOT wipe local device bucket!");
});

// ── 27. iOS Autoplay, Mobile Touch Hygiene & version.json Auto-Update ───────
check("27. iOS autoplay primeSilentAudio, mobile 16px inputs, Setup overlay (no scroll hack) & version.json auto-update", () => {
  assert(/function\s+primeSilentAudio\s*\(/.test(html), "primeSilentAudio() must exist for iOS Safari gesture activation");
  assert(/function\s+checkAppVersion\s*\(/.test(html) && /version\.json/.test(html), "checkAppVersion() fetching version.json must exist");
  assert(!/didInitialScroll|hideSetupAboveFold/.test(html) && /function setSetupOpen/.test(html), "v52: Setup is an overlay; the scroll-up hack must stay gone");
  assert(/font-size:\s*16px/.test(html), "Mobile inputs must use font-size: 16px to prevent Safari auto-zoom");
  if (exists("manifest.webmanifest")) {
    const mf = JSON.parse(read("manifest.webmanifest"));
    assert(mf.name === "Language Stream" && mf.short_name === "Language Stream", `manifest name should be 'Language Stream', got '${mf.name}'`);
  }
});

// ── 28. Cloudflare Worker Audit (KV Race Isolation, Zero Pink-Elephant, Pricing)
check("28. Cloudflare Worker (worker.js): decoupled cost:${userId} KV, zero Pink-Elephant injection, clean vocab merge & local-kokoro guard", () => {
  const candidateWorkerPaths = [
    path.resolve(__dirname, "../proxy/worker.js"),
    "/home/antigravity/lodestonemain/lab/language-stream/apps/proxy/worker.js",
  ];
  const workerPath = candidateWorkerPaths.find((p) => fs.existsSync(p));
  if (!workerPath) return;
  const wSrc = fs.readFileSync(workerPath, "utf8");
  assert(/cost:\$\{userId\}/.test(wSrc), "worker.js must store cost in decoupled cost:${userId} KV key");
  assert(!/summarizeKnowledge/.test(wSrc) && !/Learner has already heard/.test(wSrc), "worker.js must NOT inject wellHeard Pink-Elephant prompt!");
  assert(/mergeHeardConcepts/.test(wSrc), "worker.js must use field-by-field mergeHeardConcepts()");
  assert(!/split\(\/\[·,;\|\]\/\)/.test(wSrc), "worker.js must NOT split vocab phrases on commas!");
  assert(/AZURE_HD_USD_PER_CHAR\s*=\s*30\s*\/\s*1_000_000/.test(wSrc), "worker.js must bill DragonHD at $30/1M");
  assert(/local-kokoro/.test(wSrc), "worker.js must reject X-TTS-Engine: local-kokoro with HTTP 400");
  const llmBlock = wSrc.match(/if\s*\(path === "\/v1\/llm\/chapter"[\s\S]*?if\s*\(path === "\/v1\/tts"/);
  const ttsBlock = wSrc.match(/if\s*\(path === "\/v1\/tts"[\s\S]*$/);
  assert(llmBlock && !/saveState\s*\(/.test(llmBlock[0]), "/v1/llm/chapter MUST NOT call saveState()");
  assert(ttsBlock && !/saveState\s*\(/.test(ttsBlock[0]), "/v1/tts MUST NOT call saveState()");
});

// ── 29. Skeleton Key User File (v2) & Interruption / Resume Continuity ──────
check("29. Skeleton Key User File (skeleton-key/v2): narrator state, v1 upgrade, adaptive level & 2h resume", () => {
  const sk = sandbox.LS_SKELETON_KEY;
  assert(sk && sk.SCHEMA_VERSION === "skeleton-key/v2", `LS_SKELETON_KEY.SCHEMA_VERSION must be skeleton-key/v2, got ${sk && sk.SCHEMA_VERSION}`);
  assert(/USER_FILE_KEY\s*=\s*"ls_skeleton_key_v1"/.test(html), "index.html must persist ls_skeleton_key_v1");
  assert(/id="user-file-card"/.test(html), "Setup must include portable User File JSON inspector card");
  assert(/checkpointActiveStream/.test(html), "index.html must checkpoint stream on pause/background/end");

  // Backwards-compatible v1 -> v2 upgrade
  const legacyV1 = { schema: "skeleton-key/v1", userId: "ryan", languages: { "es-AR": { level: 0.4, vocab: {} } } };
  const upgraded = sk.ensureLangProfile(legacyV1, "es-AR");
  assert(legacyV1.schema === "skeleton-key/v2", "ensureLangProfile must seamlessly upgrade v1 -> v2");
  assert(upgraded.narrator && upgraded.narrator.city === "Buenos Aires", "Upgraded v1 profile must hydrate narrator.city");

  const uf = sk.createEmptyUserFile("ryan");
  const world = { dayName: "Tuesday", timeOfDay: "afternoon", clockStr: "5:20 PM", activity: "coffee", customNote: "" };
  const b0 = sk.composeEyesFreeTurn({ lang: "es-AR", startIdx: 0, goalIdx: 3, beatNum: 0, sessionSeed: 101, userFile: uf, worldContext: world });
  sk.applyTurnResult(uf, "es-AR", b0);
  assert(uf.languages["es-AR"].narrator.currentScene === b0.narratorUpdate.currentScene, "applyTurnResult must persist narrator.currentScene");
  assert(uf.languages["es-AR"].narrator.nextSceneId === b0.narratorUpdate.nextSceneId, "applyTurnResult must persist narrator.nextSceneId");
  assert(uf.languages["es-AR"].narrator.openThread === b0.narratorUpdate.openThread, "applyTurnResult must persist narrator.openThread");

  sk.advanceLevel(uf, "es-AR", 0.08);
  assert(uf.languages["es-AR"].level > 0, "advanceLevel must nudge continuous level float upward");
  sk.checkpointStream(uf, "es-AR", {
    activeFocus: b0.chunks.map((c) => c.p),
    threadSummary: b0.threadSummary,
    lastSpokenSnippet: b0.spans[2][1],
    stepInArc: b0.stepInArc,
    elapsedSec: 45,
    interruptedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  });
  const slice = sk.buildAiPromptSlice(uf, "es-AR", { worldContext: world, baseLabel: "English", langLabel: "Argentinian Spanish", freshCandidates: [{ p: "listo", m: "all set" }], isResuming: true });
  assert(slice.resumeContext && slice.resumeContext.isResuming === true, "buildAiPromptSlice must carry resumeContext when interrupted");
  assert(slice.narrator && slice.narrator.currentScene, "buildAiPromptSlice must carry narrator world context");

  const bRes = sk.composeEyesFreeTurn({ lang: "es-AR", startIdx: 0, goalIdx: 3, beatNum: 0, sessionSeed: 202, userFile: uf, worldContext: { ...world, timeOfDay: "evening" } });
  const carryKey = sk.normKey(b0.chunks[0].p);
  assert(bRes.chunks.some((c) => sk.normKey(c.p) === carryKey), `Resumed beat must carry over activeFocus "${b0.chunks[0].p}" after interruption!`);
});

// ── 30. Eyes-Free Meandering Pacing, Inline Code-Switching & Zero Word-Soup ─
check("30. Eyes-free meandering pacing: silky inline weaves, zero colon-flashcards, zero word-soup or 'for to' slips", () => {
  const sk = sandbox.LS_SKELETON_KEY;
  const world = { dayName: "Tuesday", timeOfDay: "afternoon", clockStr: "5:20 PM", activity: "coffee", customNote: "" };
  // v47 spec r4 §2 (G72e P1-3, Neon R13): widened in place from the single seed 101 + band at beat 0 to seeds 0-39
  // (plus the original seed) x beats 0-2 (chained via nextSceneId); same language, bands and assertions.
  const fails = [];
  for (const band of [0, 1]) for (const seed of [...Array.from({ length: 40 }, (_, i) => i), 101 + band]) {
    let prevNext = "";
    for (let beat = 0; beat < 3; beat++) {
      const b = sk.composeEyesFreeTurn({ lang: "es-AR", startIdx: band, goalIdx: 3, beatNum: beat, sessionSeed: seed, worldContext: world, prevNextSceneId: beat > 0 ? prevNext : "" });
      const at = `Band ${band} seed ${seed} beat ${beat}`;
      prevNext = (b.narratorUpdate && b.narratorUpdate.nextSceneId) || "";
      if (!(b.isMeandering === true && b.meanderSceneId)) fails.push(`${at} must compose via meandering scene engine`);
      if (!(b.chunks.length >= 2 && b.chunks.length <= 8)) fails.push(`${at} must focus on 2-8 natural scene concepts, got ${b.chunks.length}`);
      const inlineCount = b.spans.filter((sp) => sp[0] !== "en" && sp[2] && sp[2].inline === true).length;
      if (!(inlineCount >= 6)) fails.push(`${at} must weave >= 6 silky inline target phrases, got ${inlineCount}`);
      for (const [l, txt] of b.spans) {
        if (l === "en") {
          if (/\b(for|onto)\s+to\s+[a-z]/i.test(txt)) fails.push(`${at} awkward preposition+infinitive slip: "${txt}"`);
          if (/:\s*$/.test(String(txt).trim())) fails.push(`${at} rigid colon-flashcard setup detected in English span: "${txt}"`);
        } else if (/^[^,]+,\s*[^,]+,\s*[^,]+$/.test(txt)) fails.push(`${at} word-soup chaining detected in target span: "${txt}"`);
      }
    }
  }
  assert(fails.length === 0, `${fails.length} failure(s), e.g. ${fails.slice(0, 3).join(" | ")}`);
});

// ── 31. Cloudflare Worker User-File Sync Endpoints & Two-Device Merge ───────
check("31. Cloudflare Worker persists skeleton-key userFile (GET/PUT /v1/me/user-file + mergeUserFile)", () => {
  const candidateWorkerPaths = [
    path.resolve(__dirname, "../proxy/worker.js"),
    "/home/antigravity/lodestonemain/lab/language-stream/apps/proxy/worker.js",
  ];
  const workerPath = candidateWorkerPaths.find((p) => fs.existsSync(p));
  if (!workerPath) return;
  const wSrc = fs.readFileSync(workerPath, "utf8");
  assert(/skeleton-key\/v2/.test(wSrc), "worker.js must declare skeleton-key/v2 schema");
  assert(/function\s+mergeUserFile\s*\(/.test(wSrc), "worker.js must implement mergeUserFile()");
  assert(/\/v1\/me\/user-file/.test(wSrc), "worker.js must expose GET/PUT /v1/me/user-file");
});

// ── 32. Interrupted Narrator Life Stream & Continuous Beat 0 → Beat 1 → Beat 2
check("32. Interrupted Narrator Life Stream: 18 cities, valid scene graph, continuous Beat 0→1→2 open handoff & zero re-greeting", () => {
  const nw = sandbox.LS_NARRATOR_WORLD;
  const sk = sandbox.LS_SKELETON_KEY;
  const vBox = extractValidatorBox();
  assert(nw && nw.CITY_PROFILES && Object.keys(nw.CITY_PROFILES).length >= 18, "LS_NARRATOR_WORLD must define >=18 CITY_PROFILES");
  assert(Array.isArray(nw.LIFE_SCENES) && nw.LIFE_SCENES.length >= 20, "LS_NARRATOR_WORLD must define >=20 LIFE_SCENES");
  assert(!/[^\x09\x0A\x0D\x20-\x7E]/.test(narratorWorldSrc), "narrator-world.js must be 100% pure ASCII");

  for (const sc of nw.LIFE_SCENES) {
    assert(sc.id && Array.isArray(sc.openHandoffs) && sc.openHandoffs.length >= 2, `Scene ${sc.id} must have >=2 openHandoffs`);
    for (const h of sc.openHandoffs) {
      assert(h.next && h.next !== sc.id && nw.LIFE_SCENES_BY_ID[h.next], `Scene ${sc.id} handoff points to invalid/self scene "${h.next}"`);
    }
  }

  for (const lang of ["es-AR", "sv-SE", "zh-CN"]) {
    const uf = sk.createEmptyUserFile("stream-chain-test");
    const world = { dayName: "Tuesday", timeOfDay: "evening", clockStr: "8:15 PM", activity: "winding_down", customNote: "" };
    const b0 = sk.composeEyesFreeTurn({ userFile: uf, lang, startIdx: 0, beatNum: 0, sessionSeed: 42, worldContext: world });
    sk.applyTurnResult(uf, lang, b0);
    const b1 = sk.composeEyesFreeTurn({ userFile: uf, lang, startIdx: 0, beatNum: 1, sessionSeed: 42, worldContext: world });
    sk.applyTurnResult(uf, lang, b1);
    const b2 = sk.composeEyesFreeTurn({ userFile: uf, lang, startIdx: 0, beatNum: 2, sessionSeed: 42, worldContext: world });
    sk.applyTurnResult(uf, lang, b2);

    assert(b0.spans[0][0] === lang, `${lang} Beat 0 must open in target language`);
    assert(b0.narratorUpdate && b0.narratorUpdate.currentScene && b0.narratorUpdate.nextSceneId && b0.narratorUpdate.openThread, `${lang} Beat 0 missing narratorUpdate fields`);
    assert(b1.narratorUpdate.currentScene === b0.narratorUpdate.nextSceneId, `${lang} Beat 1 scene (${b1.narratorUpdate.currentScene}) must chain from Beat 0 nextSceneId (${b0.narratorUpdate.nextSceneId})`);
    assert(b2.narratorUpdate.currentScene === b1.narratorUpdate.nextSceneId, `${lang} Beat 2 scene (${b2.narratorUpdate.currentScene}) must chain from Beat 1 nextSceneId (${b1.narratorUpdate.nextSceneId})`);
    assert(b1.spans[0][0] === "en" && !b1.openerGreeting, `${lang} Beat 1 must NOT re-greet!`);
    assert(b2.spans[0][0] === "en" && !b2.openerGreeting, `${lang} Beat 2 must NOT re-greet!`);

    // Beat 1 must NOT repeat any chunk from Beat 0 immediately
    const b0Keys = new Set(b0.chunks.map((c) => sk.normKey(c.p)));
    for (const c of b1.chunks) {
      assert(!b0Keys.has(sk.normKey(c.p)), `${lang} Beat 1 repeated Beat 0 chunk "${c.p}" immediately!`);
    }

    // Every beat ends with open life handoff & passes hasLessonCliche() === false
    for (const [idx, beat] of [b0, b1, b2].entries()) {
      assert(!vBox.hasLessonCliche(beat.spans, "en"), `${lang} Beat ${idx} triggered hasLessonCliche()!`);
      const lastTxt = beat.spans[beat.spans.length - 1][1];
      assert(lastTxt === beat.narratorUpdate.openThread, `${lang} Beat ${idx} must end with narratorUpdate.openThread`);
      assert(!/\b(i['’]?m right here|no rush|goodbye|see you next time)\b/i.test(lastTxt), `${lang} Beat ${idx} ended with fake/weird closing: "${lastTxt}"`);
    }
  }
});

// ── 33. Runtime hasLessonCliche() Guard & Live AI Narrator Prompt ───────────
check("33. Runtime hasLessonCliche() rejects lesson/weird-ending copy while passing real v34 narrator beats", () => {
  const vBox = extractValidatorBox();
  assert(typeof vBox.hasLessonCliche === "function", "hasLessonCliche() must be defined in index.html");
  const badSamples = [
    [["en", "Keep all good close for casual chat:"], ["es-AR", "Todo bien."]],
    [["en", "Nice and steady, I'm right here with you."]],
    [["en", "I am right here whenever you want to keep going."]],
    [["en", "Easy pace around daily rhythm, no rush at all."]],
    [["en", "Just two relaxed phrases for your morning commute."]],
    [["en", "Staying right with you as we ease in."]],
  ];
  for (const spans of badSamples) {
    assert(vBox.hasLessonCliche(spans, "en") === true, `hasLessonCliche() failed to reject: "${spans[0][1]}"`);
  }

  const sk = sandbox.LS_SKELETON_KEY;
  const world = { dayName: "Wednesday", timeOfDay: "morning", clockStr: "9:00 AM", activity: "coffee", customNote: "" };
  for (const band of [0, 1, 2, 3]) {
    const beat = sk.composeEyesFreeTurn({ lang: "es-AR", startIdx: band, beatNum: 0, sessionSeed: 55 + band, worldContext: world });
    assert(vBox.hasLessonCliche(beat.spans, "en") === false, `hasLessonCliche() falsely rejected real Band ${band} beat!`);
  }
  assert(/narratorUpdate/.test(html) && /openThread/.test(html), "index.html Live AI prompt & parser must wire narratorUpdate.openThread");
});

// ── 34. Cloudflare Worker skeleton-key/v2 Narrator Sync & Dual-LLM Support ──
check("34. Cloudflare Worker supports skeleton-key/v2 narrator+lifeLog sync & dual-LLM (OpenRouter OR OpenAI)", () => {
  const candidateWorkerPaths = [
    path.resolve(__dirname, "../proxy/worker.js"),
    "/home/antigravity/lodestonemain/lab/language-stream/apps/proxy/worker.js",
  ];
  const workerPath = candidateWorkerPaths.find((p) => fs.existsSync(p));
  if (!workerPath) return;
  const wSrc = fs.readFileSync(workerPath, "utf8");
  assert(/USER_FILE_SCHEMA\s*=\s*"skeleton-key\/v2"/.test(wSrc), "worker.js USER_FILE_SCHEMA must be skeleton-key/v2");
  assert(/function\s+normalizeNarrator\s*\(/.test(wSrc), "worker.js must implement normalizeNarrator()");
  assert(/function\s+mergeNarratorState\s*\(/.test(wSrc), "worker.js must implement mergeNarratorState()");
  assert(/skeleton-key\/v1/.test(wSrc), "worker.js must remain backwards-compatible with skeleton-key/v1 clients");
  assert(/OPENAI_API_KEY/.test(wSrc) && /hasLlm/.test(wSrc), "worker.js must support OPENAI_API_KEY fallback and expose hasLlm in /health");
  assert(/lifeLog/.test(wSrc) && /personaName/.test(wSrc), "worker.js must persist & merge narrator.lifeLog and personaName");
});

// ── 35. Zero-Mad-Lib Bespoke Human Phrase Moments (100% Coverage Across All 18 Languages)
check("35. Zero-Mad-Lib Phrase Moments: 100% coverage of all 1,723 chunks across 18 langs & zero broken Band 0/1 mad-libs", () => {
  const pm = sandbox.LS_PHRASE_MOMENTS;
  const tdb = sandbox.LS_THEMES_DB;
  const ldb = sandbox.LS_LEXICON_DB;
  const sk = sandbox.LS_SKELETON_KEY;
  assert(pm && pm.MOMENTS && Object.keys(pm.MOMENTS).length >= 480, `Expected >=480 bespoke phrase moments, got ${pm && pm.MOMENTS ? Object.keys(pm.MOMENTS).length : 0}`);
  assert(!/[^\x09\x0A\x0D\x20-\x7E]/.test(phraseMomentsSrc), "phrase-moments.js must be 100% pure ASCII");

  let missing = [];
  for (const [lang, packs] of Object.entries(tdb.PACKS)) {
    for (const pk of Object.values(packs)) {
      for (const ch of (pk.chunks || [])) {
        if (!pm.getMoment(ch.m)) missing.push(`${lang}:${ch.m}`);
      }
    }
  }
  for (const [lang, entry] of Object.entries(ldb)) {
    const tiers = entry.tiers || entry;
    for (const arr of Object.values(tiers)) {
      if (!Array.isArray(arr)) continue;
      for (const ch of arr) {
        if (!pm.getMoment(ch.m)) missing.push(`lex:${lang}:${ch.m}`);
      }
    }
  }
  assert(missing.length === 0, `Missing bespoke phrase moments for ${missing.length} chunks (first: ${missing.slice(0, 5).join(", ")})`);

  const madLibRxs = [/\bPull back\b/i, /\bAlmost forgot about\b/i, /\bcomes up nonstop\b/i, /\bStreet-speed pass\b/i, /\bOh hey,\s+good timing\b/i];
  const world = { dayName: "Tuesday", timeOfDay: "evening", clockStr: "8:00 PM", activity: "winding_down", customNote: "" };
  for (const lang of ["es-AR", "sv-SE", "ja-JP", "zh-CN", "fr-FR"]) {
    for (const band of [0, 1]) {
      const b = sk.composeEyesFreeTurn({ lang, startIdx: band, beatNum: 0, sessionSeed: 42, worldContext: world });
      for (const [spLang, txt] of b.spans) {
        if (spLang !== "en") continue;
        for (const rx of madLibRxs) {
          assert(!rx.test(txt), `${lang} Band ${band} emitted mad-lib/flashcard phrase "${txt}" matching ${rx}`);
        }
      }
    }
  }
});

// ── 36. 18 Per-Language Cultural Worlds, Distinct Personas & Persistent lifeLog
check("36. 18 Per-Language Cultural Worlds: distinct personas, 54 local scenes, zero cross-lang clones & persistent lifeLog", () => {
  const nw = sandbox.LS_NARRATOR_WORLD;
  const sk = sandbox.LS_SKELETON_KEY;
  assert(nw.PERSONAS && Object.keys(nw.PERSONAS).length >= 18, "LS_NARRATOR_WORLD must define >=18 distinct PERSONAS");
  assert(nw.LOCAL_SCENES && Object.keys(nw.LOCAL_SCENES).length >= 18, "LS_NARRATOR_WORLD must define LOCAL_SCENES for all 18 languages");

  const world = { dayName: "Wednesday", timeOfDay: "morning", clockStr: "9:15 AM", activity: "coffee", customNote: "" };
  const scenes = new Set();
  const opens = new Set();
  const names = new Set();
  for (const lang of ["es-AR", "sv-SE", "ja-JP", "fr-FR", "zh-CN"]) {
    const uf = sk.createEmptyUserFile("world-test");
    const b0 = sk.composeEyesFreeTurn({ userFile: uf, lang, startIdx: 1, beatNum: 0, sessionSeed: 101, worldContext: world });
    sk.applyTurnResult(uf, lang, b0);
    assert(b0.narratorUpdate.currentScene.startsWith(lang + ":"), `${lang} Beat 0 must open in its own culturally local scene, got "${b0.narratorUpdate.currentScene}"`);
    assert(b0.narratorUpdate.personaName && uf.languages[lang].narrator.personaName === b0.narratorUpdate.personaName, `${lang} must persist personaName`);
    assert(Array.isArray(uf.languages[lang].narrator.lifeLog) && uf.languages[lang].narrator.lifeLog.length >= 1, `${lang} must append to narrator.lifeLog`);
    const slice = sk.buildAiPromptSlice(uf, lang, { worldContext: world });
    assert(slice.narrator.personaName && slice.narrator.lifeLog.length >= 1, `${lang} buildAiPromptSlice must include personaName & lifeLog`);
    scenes.add(b0.narratorUpdate.currentScene);
    opens.add(b0.spans[1][1]);
    names.add(b0.narratorUpdate.personaName);
  }
  assert(scenes.size === 5 && opens.size === 5 && names.size === 5, `5 languages must produce 5 distinct cultural scenes, openings & personas (got scenes=${scenes.size}, opens=${opens.size}, names=${names.size})`);
});

// ── 37. Meandering Code-Switched Stream (17 Scenes × 18 Langs, Zero Rigid Slots)
check("37. Meandering Stream (v38): 16 scenes × 18 langs, relaxed organic drop-ins, ZERO textbook bonus clichés & ONE-<voice> SSML", () => {
  const ms = sandbox.LS_MEANDER_SCENES;
  const sk = sandbox.LS_SKELETON_KEY;
  const lex = sandbox.LS_LEXICON_DB;
  assert(ms && Array.isArray(ms.SCENES) && ms.SCENES.length >= 16, `Expected >=16 meandering scenes, got ${ms && ms.SCENES ? ms.SCENES.length : 0}`);
  const langs = Object.keys(lex);
  const bannedBonusRx = /\b(awesome everyday word|super handy everyday verb|neat little sound word|great sensory word|funny descriptive word|super practical home verb|great for travel stories|you'll use constantly|totally worth knowing)\b/i;
  for (const sc of ms.SCENES) {
    const arcText = JSON.stringify([sc.arcA, sc.arcB]);
    assert(!bannedBonusRx.test(arcText), `Scene ${sc.id} contains robotic textbook bonus cliché!`);
  }
  for (const code of langs) {
    assert(ms.PACKS && ms.PACKS[code], `Missing meandering pack for ${code}`);
    for (const sc of ms.SCENES) {
      const pk = ms.PACKS[code][sc.id];
      assert(pk && pk.w && Array.isArray(pk.quotes) && pk.quotes.length >= 3 && Array.isArray(pk.flow) && pk.flow.length >= 6, `Incomplete meandering pack ${code}/${sc.id}`);
      for (const k of Object.keys(sc.vocabSpec)) {
        assert(pk.w[k] && String(pk.w[k]).trim().length > 0, `Missing vocab key ${code}/${sc.id}/${k}`);
      }
    }
  }
  const world = { dayName: "Thursday", timeOfDay: "morning", clockStr: "9:30 AM", activity: "coffee", customNote: "" };
  // v47 spec r4 §2 (G72e P1-3, Neon R13): widened in place from the single seed 36 at beat 0 to seeds 0-39 (plus
  // the original 36) x beats 0-2 (chained via nextSceneId); same langs, bands and assertions. "by the way" is
  // asserted on beat 0 only (R15 keeps it on beat 0); the colon-flashcard ban holds on every beat.
  const fails = [];
  for (const lang of ["es-AR", "sv-SE", "ja-JP", "fr-FR", "zh-CN"]) {
    for (const band of [0, 1]) for (const seed of Array.from({ length: 40 }, (_, i) => i)) {
      let prevNext = "";
      for (let beat = 0; beat < 3; beat++) {
        const b = sk.composeEyesFreeTurn({ lang, startIdx: band, beatNum: beat, sessionSeed: seed, worldContext: world, prevNextSceneId: beat > 0 ? prevNext : "" });
        const at = `${lang} Band ${band} seed ${seed} beat ${beat}`;
        prevNext = (b.narratorUpdate && b.narratorUpdate.nextSceneId) || "";
        if (b.isMeandering !== true) fails.push(`${at} must use meandering stream`);
        const inlineCount = b.spans.filter((sp) => sp[0] !== "en" && sp[2] && sp[2].inline === true).length;
        if (!(inlineCount >= 6)) fails.push(`${at} needs >=6 inline target weaves, got ${inlineCount}`);
        const enAll = b.spans.filter((sp) => sp[0] === "en").map((sp) => sp[1]).join(" ");
        if (beat === 0 && !/\bby the way\b/i.test(enAll)) fails.push(`${at} should include a playful casual bonus-word tangent`);
        if (/\b(How would you say|Put those two together|Try saying)\b/i.test(enAll)) fails.push(`${at} leaked rigid quiz prompt!`);
        if (bannedBonusRx.test(enAll)) fails.push(`${at} leaked textbook bonus cliché!`);
        for (const [l, txt] of b.spans) {
          if (l === "en" && /:\s*$/.test(String(txt).trim())) fails.push(`${at} leaked colon-flashcard setup: "${txt}"`);
        }
      }
    }
  }
  assert(fails.length === 0, `${fails.length} failure(s), e.g. ${fails.slice(0, 3).join(" | ")}`);
  assert(/joinPieceSep/.test(html) && /TARGET_MULTILINGUAL_VOICES/.test(html), "buildSingleVoiceSsml must implement ONE-<voice> joinPieceSep + TARGET_MULTILINGUAL_VOICES");
});

// ── 38. Continuous ONE-Voice Listening Audit (v39 Seam & "Crazy Pause" Anti-Regression Lock)
check("38. Listening seam & pause guard (v41): 18 langs × 4 bands + high-freq writer stress test stay 1-<voice>, 1-speaker, 1-batch, zero seam chop", () => {
  // 1. Hard static ban on v39's two-speaker es-AR split mode (root cause of v39 voice-seam + untrimmed Azure inter-<voice> pauses)
  assert(!/ES_AR_SSML_MODE/.test(html), "Forbidden v39 ES_AR_SSML_MODE two-voice switch must NOT return");
  assert(!/NATIVE_ES_AR_VOICES/.test(html), "Forbidden v39 NATIVE_ES_AR_VOICES dual-speaker bypass must NOT return");

  const voiceConsts = html.match(/(const COMPANION_OMNI_VOICES[\s\S]*?const COMPANION_SAFE_FALLBACK_VOICES[\s\S]*?;)/);
  const ssmlBlock = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
  const splitBlock = html.match(/(function splitSpanBatches[\s\S]*?\n      \})/);
  const buildBlock = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
  assert(voiceConsts && ssmlBlock && splitBlock && buildBlock, "Could not extract SSML + batching pipeline from HTML");

  const makeAudioBox = (targetLang, baseLang = "en-US", voicePair = "pair-f") => {
    const aBox = {
      lang: targetLang,
      baseLang,
      voicePair,
      bridgeLang: "none",
      voiceSpecFor: (loc) => {
        const map = {
          "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural" },
          "zh-CN": { f: "zh-CN-XiaoxiaoNeural", m: "zh-CN-YunxiNeural" },
          "sv-SE": { f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural" },
          "en-US": { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" },
        };
        return map[loc] || { f: `${loc}-FallbackF`, m: `${loc}-FallbackM` };
      },
      xmlEsc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
      Set, Map, Array, Object, String, Number, Boolean, Math, RegExp,
    };
    vm.createContext(aBox);
    vm.runInContext(voiceConsts[1] + "\n" + ssmlBlock[1] + "\n" + splitBlock[1] + "\n" + buildBlock[1], aBox);
    return aBox;
  };

  // Shared listening-quality validator for any compiled SSML document
  const auditSsmlForListening = (ssml, ctx, { allowIsolatedSameVoice = false } = {}) => {
    const voiceTags = [...ssml.matchAll(/<voice\s+name="([^"]+)"[^>]*>([\s\S]*?)<\/voice>/g)];
    assert(voiceTags.length >= 1, `${ctx}: emitted 0 <voice> elements`);
    const speakerNames = new Set(voiceTags.map((m) => m[1]));
    assert(
      speakerNames.size === 1,
      `${ctx}: VOICE-SEAM REGRESSION — multiple speakers in one batch [${[...speakerNames].join(" <-> ")}] (${voiceTags.length} <voice> tags)`
    );
    const speaker = voiceTags[0][1];
    assert(
      /(?:Multilingual|Indic)Neural$/i.test(speaker),
      `${ctx}: English-base stream must use a Multilingual/Indic voice for seamless mid-breath <lang> switching, got ${speaker}`
    );
    if (!allowIsolatedSameVoice) {
      assert(
        voiceTags.length === 1,
        `${ctx}: CRAZY-PAUSE REGRESSION — continuous meandering passage split into ${voiceTags.length} <voice> elements (each boundary injects ~350-750ms Azure utterance pause!): ${ssml.slice(0, 320)}`
      );
    } else {
      assert(voiceTags.length <= 40, `${ctx}: exceeded safe <voice> limit (${voiceTags.length} > 40)`);
      // If multiple <voice> tags exist for explicit slow/think isolation, ensure isolated blocks explicitly bound silence
      if (voiceTags.length > 1) {
        for (const [, , body] of voiceTags) {
          const leadM = body.match(/type="Leading-exact"\s+value="(\d+)ms"/);
          const tailM = body.match(/type="Tailing-exact"\s+value="(\d+)ms"/);
          if (leadM) assert(Number(leadM[1]) <= 2000, `${ctx}: Leading-exact silence ${leadM[1]}ms > 2000ms cap`);
          if (tailM) assert(Number(tailM[1]) <= 1400, `${ctx}: Tailing-exact silence ${tailM[1]}ms > 1400ms cap`);
        }
      }
    }
    assert(Buffer.byteLength(ssml, "utf8") < 60000, `${ctx}: SSML exceeds safe 60KB payload cap`);
    assert(!/<break\b/i.test(ssml), `${ctx}: forbidden <break> tag emitted`);
    assert(!/style="calm"|pitch="|DragonHDLatestNeural/i.test(ssml), `${ctx}: forbidden SSML voice/style/pitch DSP emitted`);
    assert(!/[⟦⟧⟪⟫]|\[(?:think|pause)\b|--/.test(ssml), `${ctx}: raw writer marker leaked into spoken SSML`);
    assert(!/<lang[^>]*>\s*[,.;:!?—–)\]。？！，、；："'”’]+\s*<\/lang>/.test(ssml), `${ctx}: bare punctuation-only <lang> tag creates audible hiccup`);
    assert(!/<lang\s+xml:lang="es-AR">/i.test(ssml), `${ctx}: raw xml:lang="es-AR" breaks MultilingualNeural (must map to es-MX)`);
    assert(!/[A-Za-zÀ-ÿ0-9]<\/lang><lang[^>]*>[A-Za-zÀ-ÿ0-9]/.test(ssml), `${ctx}: missing space across adjacent Latin </lang><lang> seam`);
    assert(!/  /.test(ssml), `${ctx}: double space in SSML`);
  };

  // 2. Full 18-language × 4-band real compiled beat audit (72 real beats, primary + both genders)
  const sk = sandbox.LS_SKELETON_KEY;
  const allLangs = Object.keys(sandbox.LS_LEXICON_DB);
  assert(allLangs.length >= 18, `Expected >=18 languages in lexicon-db, got ${allLangs.length}`);
  const world = { dayName: "Thursday", timeOfDay: "morning", clockStr: "9:30 AM", activity: "coffee", customNote: "" };

  for (const code of allLangs) {
    // Verify BOTH female & male resolve to Multilingual/Indic voices across primary + fallback tiers
    for (const pair of ["pair-f", "pair-m"]) {
      const aBox = makeAudioBox(code, "en-US", pair);
      for (const [usePrimary, useSafe, tierName] of [[true, false, "primary"], [false, false, "tier2"], [false, true, "safe"]]) {
        const probeSsml = aBox.buildSingleVoiceSsml([
          ["en", "Walking down the street for"],
          [code, code === "zh-CN" ? "一杯咖啡" : "café", { inline: true }],
          ["en", "before work."],
        ], usePrimary, useSafe);
        auditSsmlForListening(probeSsml, `${code}/${pair}/${tierName}`);
      }
    }

    // Audit all 4 bands of real compiled beats from LS_SKELETON_KEY.composeEyesFreeTurn
    const aBoxF = makeAudioBox(code, "en-US", "pair-f");
    for (const band of [0, 1, 2, 3]) {
      const beat = sk.composeEyesFreeTurn({ lang: code, startIdx: band, beatNum: 0, sessionSeed: 41, worldContext: world });
      const totalChars = beat.spans.reduce((acc, s) => acc + String(s?.[1] || "").trim().length, 0);
      const batches = aBoxF.splitSpanBatches(beat.spans, 2400);
      if (totalChars <= 2400) {
        assert(
          batches.length === 1,
          `${code} Band ${band} (${totalChars} chars, ${beat.spans.length} spans) MUST stay 1 single HTTP TTS batch (0 mid-beat MP3 stitch seams!), got ${batches.length} batches`
        );
      }
      for (let bi = 0; bi < batches.length; bi++) {
        const ssml = aBoxF.buildSingleVoiceSsml(batches[bi], true, false);
        auditSsmlForListening(ssml, `${code} Band ${band} batch ${bi}`, { allowIsolatedSameVoice: !beat.isMeandering });
      }
    }
  }

  // 3. Adversarial high-frequency inline writer stress test (exact v39 voice-16 failure fixture!)
  // v39 emitted 12 separate <voice> tags & 11 speaker switches (Ava <-> Elena) on this exact passage!
  const v16StressFixtures = [
    {
      code: "es-AR",
      spans: [
        ["en", "Okay so I am standing inside a tiny corner bakery in", { inline: true }],
        ["es-AR", "⟪Villa Crespo⟫", { inline: true, isName: true }],
        ["en", "watching the baker slide a tray of little curved croissants,", { inline: true }],
        ["es-AR", "⟦medialunas,⟧", { inline: true }],
        ["en", "behind the glass, and those warm", { inline: true }],
        ["es-AR", "medialunas", { inline: true }],
        ["en", "smell unreal right now. I am grabbing a dozen,", { inline: true }],
        ["es-AR", "una docena,", { inline: true }],
        ["en", "because", { inline: true }],
        ["es-AR", "una docena", { inline: true }],
        ["en", "disappears fast once everyone gets home. The line moves quick on", { inline: true }],
        ["es-AR", "Avenida Corrientes", { inline: true, isName: true }],
        ["en", "."],
      ],
    },
    {
      code: "zh-CN",
      spans: [
        ["en", "Standing under the awning near", { inline: true }],
        ["zh-CN", "武侯祠", { inline: true, isName: true }],
        ["en", "waiting for a bowl of spicy noodles,", { inline: true }],
        ["zh-CN", "一碗面", { inline: true }],
        ["en", ", because", { inline: true }],
        ["zh-CN", "一碗面", { inline: true }],
        ["en", "hits the spot on a rainy morning."],
      ],
    },
    {
      code: "sv-SE",
      spans: [
        ["en", "Ducking into a tiny bakery on", { inline: true }],
        ["sv-SE", "Södermalm", { inline: true, isName: true }],
        ["en", "for a warm coffee break,", { inline: true }],
        ["sv-SE", "en fika", { inline: true }],
        ["en", ", since", { inline: true }],
        ["sv-SE", "en fika", { inline: true }],
        ["en", "makes the grey afternoon feel much lighter."],
      ],
    },
    {
      code: "hi-IN",
      spans: [
        ["en", "Stopping at the corner stall for hot tea,", { inline: true }],
        ["hi-IN", "गरम चाय", { inline: true }],
        ["en", ", because", { inline: true }],
        ["hi-IN", "चाय", { inline: true }],
        ["en", "always wakes the street up."],
      ],
    },
  ];
  for (const fx of v16StressFixtures) {
    for (const pair of ["pair-f", "pair-m"]) {
      const aBox = makeAudioBox(fx.code, "en-US", pair);
      const batches = aBox.splitSpanBatches(fx.spans, 2400);
      assert(batches.length === 1, `Stress fixture ${fx.code}/${pair} must stay 1 batch, got ${batches.length}`);
      const ssml = aBox.buildSingleVoiceSsml(batches[0], true, false);
      auditSsmlForListening(ssml, `stress/${fx.code}/${pair}`);
    }
  }

  // 4. Multi-voice fallback batch safety (a legacy multi-voice baseLang must still stay <= 40 <voice> tags per batch).
  // rubric1-10: es-AR base now takes the ONE-<voice> path (asserted right below), so the cap stress test runs on
  // sv-SE base — a proxy-roster base that still takes the legacy native-voice path — with the same 60 spans.
  const nonEnBox = makeAudioBox("en-US", "sv-SE", "pair-f");
  const manyAlternating = [];
  for (let i = 0; i < 60; i++) {
    manyAlternating.push([i % 2 === 0 ? "sv-SE" : "en-US", `Frase ${i}.`]);
  }
  const nonEnBatches = nonEnBox.splitSpanBatches(manyAlternating, 2400);
  assert(nonEnBatches.length >= 2, "Multi-voice fallback with 60 alternating spans must split to stay under Azure 50-<voice> limit");
  for (let i = 0; i < nonEnBatches.length; i++) {
    const ssml = nonEnBox.buildSingleVoiceSsml(nonEnBatches[i], true, false);
    const vCount = (ssml.match(/<voice\b/g) || []).length;
    assert(vCount <= 42, `Multi-voice fallback batch ${i} exceeded safe <voice> cap: ${vCount}`);
  }
  // 4b. rubric1-10: the same 60 alternating spans on an es-AR default language. Batches stay sized for the
  // legacy fallback tiers (<= 42 <voice> even if a synthBatch retry falls back), and every PRIMARY batch is
  // 1 speaker, 1 <voice>, 0 forced silence.
  const esBaseBox = makeAudioBox("en-US", "es-AR", "pair-f");
  const esAlternating = manyAlternating.map(([l, t]) => [l === "sv-SE" ? "es-AR" : l, t]);
  const esBaseBatches = esBaseBox.splitSpanBatches(esAlternating, 2400);
  assert(esBaseBatches.length >= 2 && esBaseBatches.length <= 3, `es-AR default language with 60 alternating spans: expected 2–3 fallback-safe batches, got ${esBaseBatches.length}`);
  for (let i = 0; i < esBaseBatches.length; i++) {
    auditSsmlForListening(esBaseBox.buildSingleVoiceSsml(esBaseBatches[i], true, false), `nonEnBase/es-AR->en-US batch ${i}`);
    for (const safe of [false, true]) {
      const vCount = (esBaseBox.buildSingleVoiceSsml(esBaseBatches[i], false, safe).match(/<voice\b/g) || []).length;
      assert(vCount <= 42, `es-AR base fallback tier (safe=${safe}) batch ${i} exceeded safe <voice> cap: ${vCount}`);
    }
  }
});

// ── 39. Freshness & Forward-Only Progression Guard (v42) ────────────────────
check("39. Freshness & forward-only progression (v42): LRU openers, zero Palermo, monotonic counters, non-destructive merges & What's New line", () => {
  const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  assert(inline.length > 0, "Could not extract inline script");

  // 1. Non-destructive mergeNarratorIntoProfile keeps freshness & future fields and keeps recentScenes newest-first
  const mBlock = inline.match(/function mergeNarratorIntoProfile[\s\S]*?\n      \}/);
  assert(mBlock, "mergeNarratorIntoProfile not found");
  const nBox = {
    window: {},
    activeFreshAreaByLang: { "es-AR": "Almagro" },
    getNarratorWorldPersona: () => ({ city: "Buenos Aires", area: "Palermo" }),
    Set, Array, Object, String, Number, Boolean, Math,
  };
  vm.createContext(nBox);
  vm.runInContext(mBlock[0], nBox);
  const prof = {
    narrator: {
      sceneNumber: 7,
      beatCounter: 12,
      usedOpeners: ["fixture-opener"],
      usedSettings: ["fixture-opener"],
      openerScenes: ["cafe-window"],
      lastChangedSummary: "Almagro → Caballito",
      currentSetting: "picking fruit at a corner stall",
      someFutureField: 42,
      recentScenes: ["old-1"],
    },
  };
  nBox.mergeNarratorIntoProfile(prof, "es-AR", { area: "Palermo", currentScene: "new-scene" });
  const n = prof.narrator;
  assert(
    n.sceneNumber === 7 &&
    n.beatCounter === 12 &&
    n.usedOpeners[0] === "fixture-opener" &&
    n.usedSettings[0] === "fixture-opener" &&
    n.openerScenes[0] === "cafe-window" &&
    n.lastChangedSummary === "Almagro → Caballito" &&
    n.currentSetting === "picking fruit at a corner stall" &&
    n.someFutureField === 42,
    `mergeNarratorIntoProfile wiped freshness state: ${JSON.stringify(n)}`
  );
  assert(n.area !== "Palermo", `mergeNarratorIntoProfile must filter Palermo for es-AR, got ${n.area}`);
  assert(n.recentScenes[0] === "new-scene" && n.recentScenes[1] === "old-1", `recentScenes must stay newest-first: ${JSON.stringify(n.recentScenes)}`);

  // 2. LRU opening setting rotation, zero Palermo for es-AR, monotonic counters, isSimpler non-increment, separate openerScenes
  const fBlock = inline.match(/const OPENING_SETTINGS_BY_LANG = \{[\s\S]*?function buildWhatsNewSummary[\s\S]*?\n      \}/);
  assert(fBlock, "OPENING_SETTINGS_BY_LANG..buildWhatsNewSummary block not found");
  const fBox = { Set, Map, Array, Object, String, Number, Boolean, Math, Date, JSON };
  vm.createContext(fBox);
  vm.runInContext(
    fBlock[0] + "\nthis.__pick = pickFreshOpeningSetting; this.__adv = advanceFreshnessState; this.__whatsNew = buildWhatsNewSummary; this.__pool = OPENING_SETTINGS_BY_LANG;",
    fBox
  );
  const pool = fBox.__pool["es-AR"];
  assert(Array.isArray(pool) && pool.length >= 10, `es-AR opening pool must have >=10 settings, got ${pool?.length}`);
  assert(pool.every((p) => !/palermo/i.test(`${p.id} ${p.area} ${p.setting}`)), "es-AR opening pool must never include Palermo");

  let st = {};
  const picks = [];
  for (let s = 0; s < pool.length + 1; s++) {
    const pk = fBox.__pick("es-AR", st);
    picks.push(pk.id);
    const prevScene = Number(st.sceneNumber || 0);
    const prevBeat = Number(st.beatCounter || 0);
    st = fBox.__adv(st, {
      isSessionStart: true,
      settingId: pk.id,
      openerId: `custom-slug-${s}`,
      area: pk.area,
      setting: pk.setting,
      meanderSceneId: `es-AR:scene-${s}`,
    });
    assert(st.sceneNumber === prevScene + 1 && st.beatCounter === prevBeat + 1, "advanceFreshnessState must increment sceneNumber & beatCounter monotonically");
    assert(st.openerScenes[0] === `scene-${s}`, "openerScenes must track stripped session-start meanderSceneId");
    // Simpler replay must NOT advance monotonic counters
    const simplerSt = fBox.__adv(st, { isSimpler: true, currentScene: `simpler-${s}` });
    assert(simplerSt.sceneNumber === st.sceneNumber && simplerSt.beatCounter === st.beatCounter, "isSimpler replay must not advance sceneNumber or beatCounter");
    // Mid-session beats must NOT pollute usedSettings or openerScenes
    for (let b = 0; b < 2; b++) {
      st = fBox.__adv(st, { currentScene: `beat-${s}-${b}`, meanderSceneId: `es-AR:mid-${s}-${b}` });
    }
    assert(!st.openerScenes.includes(`mid-${s}-0`), "mid-session beats must not overwrite openerScenes");
  }
  assert(new Set(picks.slice(0, pool.length)).size === pool.length, `First ${pool.length} openers must all be distinct: ${picks.join(",")}`);
  assert(picks[pool.length] === picks[0], `After full cycle, LRU opener must return first: ${picks.join(",")}`);

  // 3. What's New summary strictly counts valid firstHeardAt within 7 days (never falls back to lastHeardAt)
  const nowMs = Date.parse("2026-12-06T12:00:00Z");
  const wn = fBox.__whatsNew({
    narratorState: { sceneNumber: 9, lastChangedSummary: "Almagro → Caballito" },
    forLang: "es-AR",
    nowMs,
    heardConcepts: {
      a: { lang: "es-AR", status: "learning", firstHeardAt: "2026-12-05T10:00:00Z", lastHeardAt: "2026-12-05T10:00:00Z" },
      b: { lang: "es-AR", status: "known", firstHeardAt: "2026-11-01T10:00:00Z", lastHeardAt: "2026-12-06T10:00:00Z" },
      c: { lang: "es-AR", status: "learning", lastHeardAt: "2026-12-06T10:00:00Z" }, // missing firstHeardAt must NOT count
      d: { lang: "zh-CN", status: "learning", firstHeardAt: "2026-12-06T10:00:00Z" }, // other lang must NOT count
    },
  });
  assert(wn.newThisWeek === 1, `buildWhatsNewSummary must count only valid 7-day firstHeardAt for active lang, got ${wn.newThisWeek}`);
  assert(wn.text === "New this week: 1 word · Scene #9 · Almagro → Caballito", `Unexpected What's New text: ${wn.text}`);

  // 4. Wiring checks across Beat 0 template, Live AI, play-start, remote merge & UI
  assert(!/beat0\._pickedFreshSetting = pk/.test(inline), "v51: no stored Beat 0 template is composed (gate or Live only, 41q)");
  assert(/const pickedFreshSetting = beatNum === 0 \? pickFreshOpeningSetting\(forLang, narrator\) : null/.test(inline) && /settingId: pickedFreshSetting\.id/.test(inline), "Live AI Beat 0 must anchor on pickedFreshSetting and record settingId");
  assert(/if \(ch && !ch\._freshnessApplied\)/.test(inline) && /prof\.narrator = advanceFreshnessState\(/.test(inline), "Playback start must advance freshness state once per beat");
  assert(/mergedOpeners/.test(inline) && /mergedSettings/.test(inline) && /mergedOpenerScenes/.test(inline) && /maxSceneNum/.test(inline) && /maxBeatCnt/.test(inline), "mergeRemoteUserFile must merge freshness fields monotonically");
  assert(/id="whats-new-line"/.test(html) && /function renderWhatsNewLine\(\)/.test(inline), "Player card must render #whats-new-line via renderWhatsNewLine()");
});

// ── 40. Canned opening pools (v44) — ported from the lab opener check per G17 P1-1
// (lab numbered it #38 on a v38 base; stream #38/#39 are the v41/v42 guards, kept
// verbatim above, so the opener-pool guard lands here as #40). Ryan ear verdict on
// v43, Dec 7 2026: "it's saying like you're walking down the street but it shouldn't
// be doing that." A setting whose words are street/transit words is counted as
// street-transit whatever its tag says, so a mis-tag cannot hide one. The second
// half is the G17 P1-2 unification guard: the inline narrator pool in index.html
// must mirror this module pool exactly (single source of truth, no drift).
const openerMod = await import("./voice16-prompt-v169.js");
const groundTerms = JSON.parse(read("scene-ground-terms-a1.json"));
check("40. Opening pools (v44): no setting category > 1/3 of a language pool, street/transit <= 1/6, every setting has a purpose + ground frame, inline pool mirrors module pool", () => {
  const { OPENING_SETTINGS_BY_LANG: pools, OPENING_CATEGORIES: cats, STREET_TRANSIT_RE: streetRe } = openerMod;
  assert(Array.isArray(cats) && cats.includes("street-transit"), "OPENING_CATEGORIES missing street-transit");
  for (const lang of ["es-AR", "zh-CN", "sv-SE"]) {
    const pool = pools[lang];
    assert(Array.isArray(pool) && pool.length >= 12, `${lang} opening pool has ${pool && pool.length} settings (need >= 12)`);
    const ids = new Set();
    const counts = {};
    for (const e of pool) {
      assert(e && typeof e.id === "string" && !ids.has(e.id), `${lang} duplicate or missing id ${e && e.id}`);
      ids.add(e.id);
      assert(cats.includes(e.category), `${lang}/${e.id} category "${e.category}" not in OPENING_CATEGORIES`);
      assert(String(e.purpose || "").trim().split(/\s+/).length >= 2, `${lang}/${e.id} has no concrete purpose`);
      assert(!/^(walking|strolling|wandering|dodging|cutting across|crossing|standing)\b/i.test(e.setting), `${lang}/${e.id} opens on an aimless action: "${e.setting}"`);
      const cat = streetRe.test(e.setting) ? "street-transit" : e.category;
      assert(cat === e.category, `${lang}/${e.id} reads as street-transit but is tagged ${e.category}: "${e.setting}"`);
      counts[cat] = (counts[cat] || 0) + 1;
      const g = groundTerms.frames[e.id];
      assert(g && g.kind === "canned" && g.lang === lang && !g.retired && g.placeShort && Array.isArray(g.contActions) && g.contActions.length >= 4, `${lang}/${e.id} has no live canned ground frame`);
    }
    for (const [cat, n] of Object.entries(counts)) {
      assert(n * 3 <= pool.length, `${lang}: category ${cat} has ${n} of ${pool.length} settings (> one third)`);
    }
    const st = counts["street-transit"] || 0;
    assert(st * 6 <= pool.length, `${lang}: street-transit has ${st} of ${pool.length} settings (> one sixth)`);
  }
  // G17 P1-2 unification: inline narrator pool (index.html) === module pool.
  const inlineScript = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  const litMatch = inlineScript.match(/const OPENING_SETTINGS_BY_LANG = (\{[\s\S]*?\n      \});/);
  assert(litMatch, "inline OPENING_SETTINGS_BY_LANG literal not found in index.html");
  const poolBox = {};
  vm.createContext(poolBox);
  vm.runInContext(`this.__pool = ${litMatch[1]};`, poolBox);
  const inlinePools = poolBox.__pool;
  for (const lang of ["es-AR", "zh-CN", "sv-SE"]) {
    const a = pools[lang] || [];
    const b = inlinePools[lang] || [];
    assert(b.length === a.length, `${lang}: inline pool has ${b.length} settings, module pool has ${a.length} (pool drift)`);
    for (let i = 0; i < a.length; i++) {
      assert(
        b[i].id === a[i].id && b[i].area === a[i].area && b[i].setting === a[i].setting && b[i].category === a[i].category && b[i].purpose === a[i].purpose,
        `${lang}: inline pool entry #${i} (${b[i] && b[i].id}) differs from module pool (${a[i].id})`
      );
    }
  }
  // G17 P1-2: Regenerate resets the active anchor scene but preserves openingHistory.
  const regenBlock = inlineScript.match(/async function applyAndRegenerateSetup\(\) \{[\s\S]*?\n      \}/);
  assert(regenBlock, "applyAndRegenerateSetup not found");
  assert(/anchorSceneByLang\[lang\] = \{/.test(regenBlock[0]) && /openingHistory:/.test(regenBlock[0]), "applyAndRegenerateSetup must reset anchorSceneByLang[lang] while preserving openingHistory (G17 P1-2)");
  assert(!/delete anchorSceneByLang/.test(regenBlock[0]), "applyAndRegenerateSetup must NOT delete anchorSceneByLang wholesale (would erase openingHistory)");
});

// ── 41. v45 bundle: third-person narrator openings, Arm C seam, G19 P1 residuals, speak-feed, cache-bust ──
const v45App = await import("./story-anchor-app.js");
const v45Narr = await import("./story-anchor-narrator.js");
const v45A1Src = read("story-anchor-a1.js");
const v45GT = JSON.parse(read("scene-ground-terms-a1.json"));
v45App.setGroundTable(v45GT);
check("41. v45 bundle: 0 listener-as-actor engine lines (G20 G1), first-person Live AI prompt seam, C.2/C.3/Beat-0 parity, SPEAK feed at the TTS step only, ?v= module graph", () => {
  const inlineScript = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  // (a) pinned engine + narrator default
  const blob = (src) => { const b = Buffer.from(src, "utf8"); return crypto.createHash("sha1").update(Buffer.concat([Buffer.from(`blob ${b.length}\0`), b])).digest("hex"); };
  // v49 C-1: the pin covers the engine bytes. Its one voice16 import may carry the release ?v= (see (g)); that query alone
  // is normalised out before hashing, so any other byte change still fails here.
  assert((v45A1Src.match(/\?v=/g) || []).length <= 1, "story-anchor-a1.js may differ from its c7cf97a0 pin only by the voice16 import ?v=");
  const a1Pinned = v45A1Src.replace(/(from "\.\/voice16-prompt-v169\.js)\?v=\d+(";)/, "$1$2");
  assert(blob(a1Pinned).startsWith("c7cf97a0"), `story-anchor-a1.js must stay byte-pinned at c7cf97a0 apart from its voice16 ?v= (got ${blob(a1Pinned).slice(0, 8)})`);
  assert(v45App.DEFAULT_LINE_FORM === "narrator", "story-anchor-app.js DEFAULT_LINE_FORM must be \"narrator\"");
  // (b) G20 scoring-sheet §2.1 leak detector over every composable engine line
  const G1 = [
    /\b(you're|you’re|you are|you\s+(?:hang|take|wait|point|hand|sit|pick|open|sharpen|tune|set|slide|dig|pull|carry|hold|untangle|kneel|write|hide|wipe|stack|fill|drag|lean|watch|stop|pedal|roll|crack|measure|crouch|lift|duck|shake|toss|load|feed|press|look|check|shift|buy|order|search|choose|fix|unpack|repot|get|send|meet|help|light|sign|print|cook|wheel|book|assemble|rent))\b/i,
    /\b(your\s+(?:jacket|prescription|sleeve|notebook|guitar|library\s+card|building|puppy|living\s+room|friend|kitchen|knees|desk|grandparents|grandmother|bag|dog|sneakers|bike|fingers|sleeves|hand|spanish|coat|coworkers|friends|apartment|balcony|sister|neighbor|résumé|transit\s+card|roommate|phone|office|parents|basement|flat|first\s+lesson)|yourself)\b/i,
    /^(Right now |Now |Here |At .+, |Then |Next thing, |A bit later |Moments later |Still at .+, )?you('re|’re| are|\b)/i,
  ];
  const T = Date.parse("2026-12-08T13:00:00Z");
  let lines = 0;
  const sweep = (forLang, directive, seed, tod, beats, pivots = []) => {
    let prev = null;
    for (let k = 0; k < beats + pivots.length; k++) {
      const d = k < beats ? directive : pivots[k - beats];
      const r = v45App.composeBeatOpening({ prev, forLang, directive: d, openingSeed: seed, world: tod ? { timeOfDay: tod } : null, nowMs: T + k * 150000 });
      assert(r && r.line, `${forLang} ${d || "canned"} s${seed}: no engine line`);
      const ln = r.line;
      assert(!G1.some((rx) => rx.test(ln)) && !/\byou\b|\byour\b/i.test(ln), `${forLang} ${d || "canned"} s${seed} ${r.mode}: listener-as-actor line: ${ln}`);
      assert(!/^\s*(hola|hi|hello|hey)\b/i.test(ln), `greeting engine line: ${ln}`);
      lines++;
      prev = r.state;
    }
  };
  for (const lang of ["es-AR", "zh-CN", "sv-SE"]) {
    const pool = openerMod.OPENING_SETTINGS_BY_LANG[lang] || [];
    for (let i = 0; i < pool.length; i++) for (const tod of ["morning", "evening", "late night"]) sweep(lang, "", 1000 + i, tod, 4, ["a lost cat"]);
    for (const key of ["pharmacy", "market stall", "barber", "puppy", "fixing a bike chain", "a sudden thunderstorm", "cooking with grandparents"]) sweep(lang, key, 1037, "afternoon", 4);
  }
  const wantLines = ["es-AR", "zh-CN", "sv-SE"].reduce((n, l) => n + (openerMod.OPENING_SETTINGS_BY_LANG[l] || []).length * 3 * 5 + 7 * 4, 0);
  assert(lines === wantLines && lines >= 700, `swept ${lines} engine lines, want ${wantLines}`);
  // (c) lead names: never the narrator persona's name, never a Check #16 banned name
  for (const [lang, pool] of Object.entries(v45Narr.LEADS_BY_LANG)) for (const l of pool) assert(!/^(Sam|Maya|Leo|Clara)$/.test(l.name), `banned lead name ${l.name} (${lang})`);
  for (const m of narratorWorldSrc.matchAll(/"([a-z]{2}(?:-[A-Z][A-Za-z]+)?)":\s*\{\s*name:\s*"([^"]+)"/g)) {
    const pool = v45Narr.LEADS_BY_LANG[m[1]] || v45Narr.LEADS_BY_LANG.default;
    assert(!pool.some((l) => l.name === m[2]), `${m[1]}: lead pool contains the narrator persona name "${m[2]}"`);
  }
  // (d) prompt seam. v49 alive improv (CEO direction Dec 9 2026 overrides the v45 third-person storyteller seam):
  // the Live AI writer is ONE first-person mind; the listener is company, never the actor, never instructed.
  assert(/`You are one person thinking out loud[^`]{0,600}?never the person doing things, and you never instruct or quiz them\./.test(inlineScript), "Live AI writer must be one first-person mind that never instructs or quizzes the listener (v58 short brief)");
  assert(!/ONE POINT OF VIEW \(THIRD PERSON\)|anchorPromptNote\(anchorOpen\)|Skeleton Key v2 Context JSON/.test(inlineScript), "Live AI writer must not carry the third-person frame, the engine-line note, or the syllabus JSON slice");
  for (const rx of [/the listener is the person inside this scene/, /"you" = the listener/, /In that line "you" is the listener/, /3rd-person stories/, /talking the listener through their own moment/]) {
    assert(!rx.test(inlineScript) && !rx.test(read("story-anchor-app.js")), `listener-as-actor instruction must be gone: ${rx}`);
  }
  // (e) G19 P1-A / P1-B / P1-C
  const wc = inlineScript.match(/function applyWorldContextChange\(pivotImmediately = false\) \{[\s\S]*?\n      \}/);
  assert(wc && /if \(!pivotImmediately \|\| !worldNote\) resetAnchorSceneFor\(lang\);/.test(wc[0]), "applyWorldContextChange must reset the anchor scene except on a typed-topic pivot (G19 P1-A, AG-G21 P1-2)");
  assert(/function resetAnchorSceneFor\(forLang\) \{[\s\S]*?lead: null[\s\S]*?\n      \}/.test(inlineScript) && !/function resetAnchorSceneFor[\s\S]{0,400}openingHistory: \[\]/.test(inlineScript), "resetAnchorSceneFor must clear the scene + lead and keep openingHistory");
  assert(/const anchorSpoken = null;\s*\n\s*if \(usedFallback && anchorOpen\) rollbackAnchorOpening\(forLang, anchorOpen\);/.test(inlineScript), "Live AI beats never speak the engine line; a fallback beat still rolls back the anchor commit (G19 P1-B, v49 alive improv)");
  assert(/levels: \{ 0: withAnchorLine\(finalSpans, anchorSpoken, baseTag\) \}/.test(inlineScript) && !/withAnchorLine\(finalSpans, anchorOpen,/.test(inlineScript), "fallback beat must never be prefixed with the engine line (G19 P1-B)");
  assert(/const narratorArea = anchorPlace \?/.test(inlineScript) && /pickedFreshSetting && !anchorPlace\)/.test(inlineScript) && typeof v45App.anchorPlaceOf === "function", "Beat-0 persona/FRESH ANCHOR must follow the engine scene (G19 P1-C)");
  // (f) SPEAK feed: applied once per build at the TTS step, display untouched, zh/sv SSML unchanged, loud when missing
  const feedSrc = read("speak-feed-es-ar.js");
  const vc = html.match(/(const COMPANION_OMNI_VOICES[\s\S]*?const COMPANION_SAFE_FALLBACK_VOICES[\s\S]*?;)/);
  const sb = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
  const bb = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
  assert(vc && sb && bb, "could not extract the SSML builder");
  assert((html.match(/\.speakFeedSpans\(/g) || []).length === 1 && /speakFeedApi\.speakFeedSpans\(spans\)/.test(bb[1]), "speakFeedSpans must be called exactly once, inside buildSingleVoiceSsml");
  assert(/noteSpeakFeedMissing\(spans\)/.test(bb[1]) && /LS_SPEAK_FEED_STATUS = "missing"/.test(inlineScript), "missing SPEAK feed must be loud (SCRUTINY-19 F2-3)");
  const mk = (withFeed) => {
    const box = { lang: "es-AR", baseLang: "en-US", voicePair: "pair-f", Set, Map, Array, Object, String, Number, Math, RegExp,
      voiceSpecFor: (loc) => ({ "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural" }, "zh-CN": { f: "zh-CN-XiaoxiaoNeural", m: "zh-CN-YunxiNeural" }, "sv-SE": { f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural" } })[loc] || { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" },
      xmlEsc: (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") };
    box.window = box; box.globalThis = box;
    vm.createContext(box);
    let calls = 0;
    if (withFeed) {
      vm.runInContext(feedSrc, box, { filename: "speak-feed-es-ar.js" });
      const real = box.LS_SPEAK_FEED_ES_AR.speakFeedSpans;
      box.LS_SPEAK_FEED_ES_AR = { ...box.LS_SPEAK_FEED_ES_AR, speakFeedSpans: (sp) => { calls++; return real(sp); } };
    }
    vm.runInContext(vc[1] + "\n" + sb[1] + "\n" + bb[1], box);
    return { build: (sp, a, b) => box.buildSingleVoiceSsml(sp, a, b), calls: () => calls };
  };
  const es = [["en", "Martina waits at the counter."], ["es-AR", "Hay una revista ahí, y ella la mira."]];
  const esBefore = JSON.stringify(es);
  for (const [up, safe] of [[true, false], [false, false], [false, true]]) {
    const f = mk(true);
    const ssml = f.build(es, up, safe);
    assert(f.calls() === 1, `speakFeedSpans must run exactly once per build (got ${f.calls()})`);
    assert(/Ai una revista aí, y esha la mira\./.test(ssml), `es-AR TTS text must be respelled at the TTS step: ${ssml.slice(0, 300)}`);
    assert(JSON.stringify(es) === esBefore, "display spans must never be mutated by the SPEAK feed");
  }
  for (const [loc, txt] of [["zh-CN", "我在药店买咳嗽药。"], ["sv-SE", "Hon köper äpplen och mjölk."]]) {
    const sp = [["en", "Lin looks up."], [loc, txt]];
    assert(mk(true).build(sp, true, false) === mk(false).build(sp, true, false), `${loc} SSML must be byte-identical with or without the SPEAK feed`);
  }
  // (g) G19 P2-5: changed-bytes ES-module edges carry the release ?v=
  const ver = Number((inlineScript.match(/const\s+APP_VERSION\s*=\s*(\d+)\s*;/) || [])[1]);
  assert(html.includes(`import * as anchorApp from "./story-anchor-app.js?v=${ver}";`), `module entry import must be ./story-anchor-app.js?v=${ver}`);
  assert(html.includes(`"./scene-ground-terms-a1.json?v=${ver}"`), `ground table fetch must carry ?v=${ver}`);
  assert(read("story-anchor-app.js").includes(`from "./story-anchor-narrator.js?v=${ver}"`), `story-anchor-app.js must import story-anchor-narrator.js?v=${ver}`);
  // (g, v49 C-1) EVERY relative ES-module edge of the app graph carries ?v=<APP_VERSION>. The only exception is an edge into
  // the explicit bare allowlist, and each allowlisted file stays blob-pinned, so a bare edge can never serve stale bytes
  // silently. Edges are discovered from source, not listed, so a new bare edge fails too. voice16 changed bytes in v49
  // (I3: mutable runtime JS, not a frozen v0.4.1 list asset), so app/narrator/a1 -> voice16 and app/narrator -> a1 are versioned.
  const BARE_OK = { "closed-class-glue.js": "811ccf90" }; // no bare edge remains after F6 retired the dead percent chain (its only glue user); pin kept if one returns
  const IMPORT_RX = /\b(?:import|export)\s+(?:[\w*{}\s,$]+?\s+from\s+)?["'](\.\/[^"']+)["']|\bimport\s*\(\s*["'](\.\/[^"']+)["']\s*\)/g;
  const modSrc = { "index.html": (html.match(/<script type="module">([\s\S]*?)<\/script>/) || [])[1] || "" };
  for (const f of fs.readdirSync(__dirname).sort()) if (/\.js$/.test(f)) modSrc[f] = read(f);
  const edges = [];
  for (const [from, src] of Object.entries(modSrc)) for (const m of src.matchAll(IMPORT_RX)) {
    const [file, q = ""] = (m[1] || m[2]).slice(2).split("?");
    edges.push({ from, file, q });
  }
  for (const need of ["index.html>story-anchor-app.js", "story-anchor-app.js>story-anchor-a1.js", "story-anchor-app.js>story-anchor-narrator.js", "story-anchor-app.js>voice16-prompt-v169.js", "story-anchor-narrator.js>story-anchor-a1.js", "story-anchor-narrator.js>voice16-prompt-v169.js", "story-anchor-a1.js>voice16-prompt-v169.js"]) {
    assert(edges.some((e) => `${e.from}>${e.file}` === need), `module edge ${need} not found (the 41(g) edge scan would be vacuous)`);
  }
  for (const e of edges) {
    assert(exists(e.file), `module edge ${e.from} -> ./${e.file} points at a missing file`);
    if (e.q === "") {
      assert(BARE_OK[e.file], `bare module edge ${e.from} -> ./${e.file} must carry ?v=${ver} (a warm cache of an older release could serve stale bytes)`);
      assert(blob(read(e.file)).startsWith(BARE_OK[e.file]), `${e.file} is imported bare but its bytes changed (blob ${blob(read(e.file)).slice(0, 8)}, pinned ${BARE_OK[e.file]}): version its edges or re-pin`);
    } else {
      assert(e.q === `v=${ver}`, `module edge ${e.from} -> ./${e.file}?${e.q} must carry ?v=${ver}`);
    }
  }
  for (const f of ["voice16-prompt-v169.js", "story-anchor-a1.js"]) {
    const urls = new Set(edges.filter((e) => e.file === f).map((e) => e.q));
    assert(urls.size === 1, `${f} is imported under ${urls.size} different URLs (two module instances)`);
  }
});

// ── 41b/41c. v49-alive (CEO Dec 9 alive improv): the guard lets one first-person mind through and blocks the
// retired forms; the writer residues around it are gone. Fixtures below are test data only (never runtime text,
// never the CEO specimen). Suffixed after 41 so a later "Check 50" elsewhere cannot collide.
check("41b. v49-alive guard: alive first-person improv airs (fillers, self-corrections, company, code-switching, inflected targets); 3P/2P leads, anchor frames, spoken syllabus, drills, glosses, quiz, essay block", () => {
  const vb = html.match(/(function normVocabKey[\s\S]*?function isValidAiPartSpans[\s\S]*?\n      \})/);
  const gb = html.match(/(const LIVE_AIR_QUIZ_BASE_RX = \[[\s\S]*?function liveAirFaults\([\s\S]*?\n      \})/);
  assert(vb && gb, "could not extract the Live AI guard (validator block + air-guard block)");
  const box = { Set, Map, WeakMap, WeakSet, Array, Object, String, Number, Boolean, RegExp, Math, JSON, Error, console, window: { LS_SCAFFOLD_ENGINE: sandbox.LS_SCAFFOLD_ENGINE } };
  vm.createContext(box);
  vm.runInContext(`${vb[1]}\n${gb[1]}\nthis.__faults = liveAirFaults;`, box);
  const run = (lang, spans, p) => box.__faults(spans, { baseTag: "en", targetLang: lang, chunks: [{ p, m: "" }], alive: true });
  const en = (t) => ["en", t];
  const tl = (l) => (t, inline) => (inline ? [l, t, { inline: true }] : [l, t]);
  const es = tl("es-AR"), zh = tl("zh-CN"), sv = tl("sv-SE");
  const ALIVE = [
    ["es-AR", [en("So I'm in line at the counter and it's barely moving, and honestly that's fine because it smells like warm bread and coffee and the radio is on and somebody is humming along, so I'll wait and look at the glass case and maybe get"), es("una medialuna", true), en("if there's one left.")], "una medialuna"],
    ["zh-CN", [en("Okay, the train is late again"), zh("站台上人很多。我想喝杯茶。那边有个小摊。我们过去吧。")], "喝杯茶"],
    ["es-AR", [en("The rain is really coming down, okay, out comes"), es("el paraguas.", true)], "el paraguas"],
    ["sv-SE", [en("Alright."), en("The kitchen is a mess but dinner is happening anyway."), sv("Jag lagar mat nu.")], "lagar mat"],
    ["zh-CN", [en("I have to ask for the check, and"), zh("怎么说呢，买单吧。")], "买单"],
    ["sv-SE", [en("There's a note taped to the door and I'm squinting at it."), sv("Vad betyder den lappen? Hur säger man… stängt i dag.")], "stängt"],
    ["es-AR", [en("Wait, my keys, oh, that's right! Coat pocket."), es("Acá están.")], "acá están"],
    ["es-AR", [en("I'm going right—no, wait—"), es("a la izquierda"), en("the stop is—"), es("por acá.")], "a la izquierda"],
    ["es-AR", [en("Okay, your turn, what looks good to you?"), es("Yo quiero un helado.")], "un helado"],
    ["sv-SE", [en("Honestly, how do you say no to buns this warm?"), sv("En kanelbulle, tack.")], "en kanelbulle"],
    ["es-AR", [en("The shutters are halfway down, that means"), es("está cerrado.")], "está cerrado"],
    ["zh-CN", [en("We're going to a little noodle place called"), zh("老面馆", true), en("and I know my order already.")], "老面馆"],
    ["es-AR", [en("Okay, right now"), es("estoy preparando la cena"), en("and it smells great.")], "preparar"],
    ["sv-SE", [en("I'm waiting for"), sv("en buss", true), en("and of course it's late.")], "bussen"],
  ];
  const BLOCK = [
    ["es-AR", [en("Marta walks into the bakery and orders two rolls."), es("Dos pancitos.")], "dos pancitos", "pov"],
    ["es-AR", [en("Over at the corner kiosk this afternoon, Marta is buying gum."), es("Un chicle.")], "un chicle", "pov"],
    ["sv-SE", [sv("Hon tittar på klockan och suckar."), en("Ten more minutes.")], "klockan", "pov"],
    ["zh-CN", [zh("她靠在门边，看着外面的雨。"), en("It doesn't stop.")], "外面", "pov"],
    ["zh-CN", [en("You step off the train and feel the warm air on your face."), zh("外面很热。")], "很热", "pov"],
    ["sv-SE", [en("Well, there's something about Stockholm evenings that slows everything down."), sv("Kvällen är lugn.")], "kvällen", "essay"],
    ["es-AR", [en("Today's word is a good one."), es("La panadería.")], "la panadería", "syllabus"],
    ["zh-CN", [en("Since you're at level B1 now, I'll use a bit more Mandarin."), zh("我们走吧。")], "我们走吧", "syllabus"],
    ["es-AR", [en("Notice how the double L sounds like a soft sh around here."), es("La calle.")], "la calle", "syllabus"],
    ["es-AR", [en("Don't worry if you don't catch every word, just let the Spanish wash over you."), es("Tranqui.")], "tranqui", "syllabus"],
    ["es-AR", [en("In Spanish,"), es("la vereda", true), en("means the sidewalk.")], "la vereda", ""],
    ["zh-CN", [zh("今天我们学两个词。跟我读：买单。"), en("Easy.")], "买单", "quiz"],
    ["sv-SE", [sv("Dagens ord är fika. Upprepa efter mig."), en("Good.")], "fika", "quiz"],
    ["es-AR", [en("How would you say that at the counter?"), es("Un cortado.")], "un cortado", "quiz"],
    ["es-AR", [en("And the word for that is"), es("una bolsa."), en("Okay.")], "una bolsa", "quiz"],
    ["es-AR", [en("Now you try it, nice and slow."), es("Dale, pasame el mate.")], "el mate", "quiz"],
  ];
  const fp = ALIVE.map(([l, s, p], i) => ({ i, v: run(l, s, p) })).filter((r) => !r.v.ok);
  assert(fp.length === 0, `alive first-person improv rejected ${fp.length}/${ALIVE.length}: ${fp.map((r) => `#${r.i} ${r.v.faults.map((f) => `${f.cls}:${f.detail}`).join(",")}`).join(" | ")}`);
  const miss = BLOCK.map(([l, s, p, cls], i) => ({ i, cls, v: run(l, s, p) })).filter((r) => r.v.ok || (r.cls && !r.v.faults.some((f) => f.cls === r.cls)));
  assert(miss.length === 0, `retired forms not blocked by the right bar ${miss.length}/${BLOCK.length}: ${miss.map((r) => `#${r.i} want ${r.cls || "any"} got ${r.v.faults.map((f) => f.cls).join(",") || "ok"}`).join(" | ")}`);
  // v58: an unspoken upcoming word is pruned, never an air fault (41x covers full beat + zero chunks)
  const unsaid = run("es-AR", [es("El colectivo viene lleno hoy."), en("The rain picks up.")], "el paraguas");
  assert(!unsaid.faults.some((f) => f.cls === "target"), "v58: unspoken target must not fault at air");
  // plumbing: no best-effort fallback, pre-repair spans reach the guard, share stays passive
  const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  assert(!/fallback-best-effort/.test(inline), "a fallback that fails the bars must never air best-effort");
  assert(!/bestFallback/.test(inline), "v50: the air guard installs no Standard fallback in a Live session");
  assert(/targetPreRepair\.set\(outSpans, spans\);/.test(inline) && /preRepairSpans: Array\.isArray\(pre\) \? pre : undefined/.test(inline), "the air guard must judge a repaired fallback on its pre-repair spans");
  assert(/function hasLessonCliche[\s\S]*?\n      \}/.test(inline) && /if \(hasLessonCliche\(spans, baseTag\)\) return "lesson-cliche";/.test(gb[1]), "hasLessonCliche must be wired into the air guard");
  assert(!/essay-long|spokenWordUnits\(first\) >= 40/.test(gb[1]), "no length-only essay rule on live first-person speech");
});
check("41c. v49-alive writer residues: fresh session continues only from heard beats, 1P target retry, 1P fallback thoughts, no language-learning scenes, no recall-pause TTS, bridge mix without numbers", () => {
  const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  const gen = inline.match(/async function generateLiveAiChapterNow\([\s\S]*?\n      \}/);
  assert(gen && /liveHeardBeats\.has\(c\)/.test(gen[0]) && /collectRollingMemory\(list\.slice\(0, lastHeardIdx \+ 1\), true\)/.test(gen[0]) && !/const mem = collectRollingMemory\(list\);/.test(gen[0]),
    "generateLiveAiChapterNow must build continuity only from beats the listener heard (Beat-0 openThread clash)");
  assert(/function startEntrySync\([^)]*\) \{\s*\n\s*const heardCh = curChapters\(\)\[cIdx\];\s*\n\s*if \(heardCh && typeof heardCh === "object"\) liveHeardBeats\.add\(heardCh\);/.test(inline), "startEntrySync must mark the beat as heard");
  assert(!/gf\.placeShort/.test(inline) && /coherentLiveSituation\(firstPersonPhrase\(entry\.setting\)\)/.test(inline), "v51: no placeShort label reaches the writer; only a coherent first-person situation");
  for (const [rx, what] of [
    [/the same people/, "3P cast framing in the target-word retry"],
    [/exactly as written inside a/, "verbatim target list in the retry"],
    [/Oh hey,\s+good timing/, "host opener in fallback thoughts"],
    [/People around here drop/, "spoken word lecture in fallback thoughts"],
    [/corner shop down the block/, "stock corner-shop walk in fallback thoughts"],
    [/recall a phrase in their head|breathing space after new expressions/, "recall-pause teacher instruction in TTS"],
    [/"50\/50"|"60\/40"|"75\/25"/, "numeric bridge split in the writer prompt"],
    [/speaks directly to your day/, "2P host UI copy"],
    [/drop in on your friend/, "named-friend idle copy"],
  ]) assert(!rx.test(inline), `retired writer residue still present: ${what}`);
  const lit = inline.match(/const OPENING_SETTINGS_BY_LANG = (\{[\s\S]*?\n      \});/);
  assert(lit, "inline OPENING_SETTINGS_BY_LANG literal not found");
  for (const src of [lit[1], read("voice16-prompt-v169.js")]) {
    assert(!/almagro-bookshop|tensta-language-school|dictionary for your Spanish|language class/.test(src), "language-learning scene rows must be gone from both opening pools");
  }
});

// ── 41d. v49-alive G2 real-prose defects (blind PROXY writer, v49-alive-proxy-writer-g1): the draft validator's
// flashcard/parallel heuristics, the retagger and the point-of-view bar must hold on real first-person prose.
// Fixtures are worker-written test data (never runtime text, never the CEO specimen, never copied PROXY prose).
check("41d. v49-alive real-prose fixes: no pingpong on run-on 1P thoughts or sparse asides (drills still caught), English homographs stay English, 3P narration past the opener blocks, own-errand lesson airs", () => {
  const vb = html.match(/(function normVocabKey[\s\S]*?function isValidAiPartSpans[\s\S]*?\n      \})/);
  const gb = html.match(/(const LIVE_AIR_QUIZ_BASE_RX = \[[\s\S]*?function liveAirFaults\([\s\S]*?\n      \})/);
  assert(vb && gb, "could not extract the Live AI validator + air-guard blocks");
  const win = { LS_SCAFFOLD_ENGINE: sandbox.LS_SCAFFOLD_ENGINE, LS_LEXICON_DB: sandbox.LS_LEXICON_DB, LS_THEMES_DB: sandbox.LS_THEMES_DB, LS_MEANDER_SCENES: sandbox.LS_MEANDER_SCENES };
  const box = { Set, Map, WeakMap, WeakSet, Array, Object, String, Number, Boolean, RegExp, Math, JSON, Error, console, window: win };
  vm.createContext(box);
  vm.runInContext(`${vb[1]}\n${gb[1]}\nthis.__pp = isPingPongTranslation; this.__rt = retagLiveAiSpans; this.__faults = liveAirFaults;`, box);
  const en = (t) => ["en", t];
  const tl = (l) => (t, inline) => (inline ? [l, t, { inline: true }] : [l, t]);
  const es = tl("es-AR"), sv = tl("sv-SE"), zh = tl("zh-CN");
  // (1) pingpong: long first-person turns that open "Yeah, / Right now / Just" and say "is" later are not flashcards
  const ALIVE_PP = [
    [es("Uf, qué cola."), en("Yeah, I should have left earlier, because the line out the door is already past the pharmacy and my train is in ten minutes."), es("Bueno, espero."), en("Right now the man in front of me is paying in coins one by one, and my stomach is starting to complain."), es("Dale."), en("Just breathe, the coffee is worth it, it always is when the place is this full."), es("Ya casi.")],
    [zh("说实话，有点饿。"), en("Just wondering if now is a good moment to grab noodles before the stall closes, since the queue is short."), zh("路上小心。"), en("Yeah, my phone is almost dead and the charger is back at the office, great."), zh("好吧。"), en("Right, the bus is coming, it is already at the light."), zh("走吧。")],
  ];
  const C1_LIKE = [es("Uf, el tren viene re lleno hoy."), en("Okay, I squeeze in by the door."), es("Miro por la ventanilla y me río."), es("Dale, me tomo un mate que está calentito."), es("En la vereda hay un perro durmiendo."), es("El kiosco de la esquina ya abrió."), en("A woman with a bag of lemons squeezes past me."), es("Qué lindo está el cielo ahora."), es("Bueno, sigo mirando afuera."), es("Ya está, ahora bajo.")];
  const DRILL_PP = [
    [es("el pan"), en("Yeah, el pan is just bread."), es("la leche"), en("Again, la leche is just milk."), es("el queso"), en("Right, el queso is the word for cheese."), es("Listo.")],
    [es("La plaza está llena de gente hoy."), en("The square is full of people today."), es("El panadero abre la puerta temprano."), en("The baker opens the door early."), es("Hay olor a café en la cuadra."), en("There is a smell of coffee on the block."), es("El semáforo se pone en rojo."), en("The traffic light turns red.")],
  ];
  ALIVE_PP.forEach((s, i) => assert(!box.__pp(s, "en"), `run-on first-person turn #${i} must not be pingpong (G2 flashcardRxs[0] FP)`));
  assert(!box.__pp(C1_LIKE, "en"), "two first-person asides between target sentences must not be pingpong (t08e C1 mode-B FP)");
  DRILL_PP.forEach((s, i) => assert(box.__pp(s, "en"), `real flashcard / 1:1 translation drill #${i} must still be pingpong`));
  // (2) retag: an everyday English word spelled like a bag entry stays in the English voice; real target words carve
  const carved = (lang, s) => box.__rt([["en", s]], { baseTag: "en", targetLang: lang, targetPhrases: [] }).filter((x) => x[0] === lang).map((x) => x[1]);
  for (const [lang, s] of [["es-AR", "I have no idea which way the platform is."], ["es-AR", "Honestly, that was a terrible idea at this hour."], ["sv-SE", "I drop my chalk bag on the climbing mat and stretch."], ["sv-SE", "No problem, the film starts later."]]) {
    const c = carved(lang, s);
    assert(c.length === 0, `English homograph carved into ${lang}: "${s}" -> ${JSON.stringify(c)}`);
  }
  for (const [lang, s, want] of [["es-AR", "Okay, una idea buena is to wait here.", /una idea/], ["sv-SE", "I mutter tack så mycket and head out.", /tack så mycket/], ["sv-SE", "It's god mat, honestly.", /god mat/]]) {
    assert(carved(lang, s).some((x) => want.test(x)), `genuine target words inside an English turn must still be carved: "${s}"`);
  }
  // (3) point of view: a storyteller beat that opens on scenery and then follows a named lead blocks; a first-person
  // beat that mentions other people airs
  const run = (lang, spans, p) => box.__faults(spans, { baseTag: "en", targetLang: lang, chunks: [{ p, m: "" }], alive: true });
  const story = run("es-AR", [en("The clerk pushes one last form across the glass desk and taps the bottom line."), en("Lucas signs fast, his handwriting tired after a long week. She stacks his copies and checks the clock."), es("Ya está."), en("Lucas laughs and says he only wants to get home. He grabs his folder."), es("Hasta mañana."), en("Outside, the bus rumbles past and he hurries to the stop.")], "ya está");
  assert(!story.ok && story.faults.some((f) => f.cls === "pov"), `third-person narration past the opener must block on pov (got ${story.faults.map((f) => f.cls + ":" + f.detail).join(",") || "ok"})`);
  const svStory = run("sv-SE", [sv("Han tar kassen och går ut genom dörren."), sv("Det regnar lite och han drar upp luvan."), en("Classic Thursday, his hands are full again."), sv("Hon ropar hans namn från hörnet."), en("He waves back and crosses the street.")], "regnar");
  assert(!svStory.ok && svStory.faults.some((f) => f.cls === "pov"), "target-heavy third-person narration with no first-person mind must block on pov");
  const alive = run("es-AR", [en("Okay, I'm at the counter and the clerk is stamping my form, she's fast."), es("Ya está."), en("He behind me sighs, I get it, I'd sigh too, my feet hurt and I want to get home."), en("I grab my folder and I head for the door."), es("Hasta mañana.")], "ya está");
  assert(alive.ok, `first-person beat that mentions other people must air (got ${alive.faults.map((f) => f.cls + ":" + f.detail).join(",")})`);
  // (4) silent syllabus: the mind's own errand ("signed up for this lesson", a climbing lesson) airs; host framing blocks
  const errand = run("sv-SE", [en("Focus, I signed up for this lesson two weeks ago and my shoes are already on."), sv("Okej, nu kör jag."), en("I chalk up and look at the first hold.")], "nu kör jag");
  assert(errand.ok, `own-errand lesson mention must air (got ${errand.faults.map((f) => f.cls + ":" + f.detail).join(",")})`);
  // the mind saying something to a clerk is not a drill; telling the listener to say it is
  const toClerk = run("es-AR", [en("The receipt prints and I don't need it. So I just say it out loud,"), es("No hace falta el ticket, gracias.", true), en("and I slide my card back into my pocket and head out.")], "gracias");
  assert(toClerk.ok, `first-person "I just say it out loud" must air (got ${toClerk.faults.map((f) => f.cls + ":" + f.detail).join(",")})`);
  const drill = run("es-AR", [en("Okay, say it out loud with me."), es("Gracias."), en("Good.")], "gracias");
  assert(!drill.ok && drill.faults.some((f) => f.cls === "quiz"), "listener-directed 'say it out loud with me' must still block on quiz");
  const host = run("sv-SE", [en("Hi. For this lesson, we stay in the kitchen."), sv("Nu kör vi."), en("I open the fridge.")], "nu kör vi");
  assert(!host.ok && host.faults.some((f) => f.cls === "syllabus"), "a host-style 'For this lesson' opener must still block on syllabus");
});

// ── 41e. v49-alive learner record steers the writer (G2 7% plateau, G1 needsReview): the whole known record is
// gathered, scene-fitting phrases first, enough of it shown; known+needsReview is MET; a wide record gets a plain
// qualitative line. List sizes and wording only: no share, ratio, floor or gate (Check 21 still pins that).
check("41e. v49-alive learner record: scene-first known list sized for rich records, known+needsReview is MET (index + skeleton-key), qualitative wide-record line, no numbers", () => {
  const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  const mx = inline.match(/const LIVE_KNOWN_MAX = (\d+);/);
  assert(mx && Number(mx[1]) >= 48, "LIVE_KNOWN_MAX must show a rich record (>= 48), not 24 pack-0/1 phrases");
  const rec = inline.match(/const liveRecord = \(\(\) => \{[\s\S]*?\n        \}\)\(\);/);
  assert(rec, "liveRecord block not found");
  assert(/reviewKeys\.has\(nk\)/.test(rec[0]) && /r\.state === "known" && r\.needsReview/.test(rec[0]), "known+needsReview must be excluded from KNOWN and listed as MET");
  assert(/sceneTermHit\(p, sceneTerms\)/.test(rec[0]) && /scenePack\.has\(/.test(rec[0]) && /\.slice\(0, LIVE_KNOWN_MAX\)/.test(rec[0]), "known phrases must be ordered scene-first and capped only after the whole record is gathered");
  assert(!/known\.length >= LIVE_KNOWN_MAX/.test(rec[0]), "the record must not be truncated in arrival order before scene ordering");
  // v58: wide-record prompt line retired with the checklist; the record lists themselves govern
  assert(!/wide stretch of everyday/.test(inline) && /What the record below supports stays in/.test(inline), "v58: no wide-record line; record lists govern");
  const sk = read("skeleton-key.js").match(/const knownAll = \[\];[\s\S]*?knownAll\.sort/);
  assert(sk && /rec\.state !== "known" \|\| rec\.needsReview\) continue;/.test(sk[0]), "skeleton-key knownSample must skip known+needsReview (G1)");
  // dynamic: skeleton-key's own prompt slice never offers a needsReview phrase as known
  const SK = sandbox.LS_SKELETON_KEY;
  assert(SK && typeof SK.createEmptyUserFile === "function" && typeof SK.ensureLangProfile === "function" && typeof SK.buildAiPromptSlice === "function", "skeleton-key API missing");
  {
    const uf = SK.createEmptyUserFile();
    const prof = SK.ensureLangProfile(uf, "es-AR");
    for (const [p, nr] of [["el mate", false], ["la vereda", true], ["el colectivo", false], ["la esquina", true]]) prof.vocab[p] = { p, m: p, state: "known", needsReview: nr, confidence: 0.9, exposures: 6 };
    const slice = SK.buildAiPromptSlice(uf, "es-AR", {});
    const ks = (slice && slice.knownSample) || [];
    assert(!ks.includes("la vereda") && !ks.includes("la esquina"), `knownSample offered a needsReview phrase as known: ${JSON.stringify(ks)}`);
  }
});

// ── 41f. v49-alive Live fallback rule: what airs when a Live AI beat fails is either an engine beat that passes the
// SAME first-person bars, or nothing. No word-then-gloss recital, no English templates voiced in a non-English base.
check("41f. v49-alive/v50 Live fallback: no word recital, a failed Live beat skips in every base (no stored prose), Live-session Standard beats never air at the speak step, thread picked up only from Live AI beats", () => {
  const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  for (const [rx, what] of [
    [/<t>\$\{c\.p\}\.<\/t> \$\{c\.m\}, yeah\./, "word-then-gloss recital line"],
    [/And <t>\$\{c\.p\},<\/t> \$\{c\.m\}\./, "word-then-gloss recital line"],
    [/What I want right now is \$\{liveWant\}/, "English template thought in the non-English-base fallback"],
    [/const fbThoughts = \[/, "stored fallback thought template"],
  ]) assert(!rx.test(inline), `Live fallback residue present: ${what}`);
  const call = inline.match(/async function callLiveChapterLlm\([\s\S]*?\n      \}\n/);
  assert(call && /rollbackAnchorOpening\(forLang, anchorOpen\);[\s\S]{0,120}?new Error\("live-ai-skip"\)/.test(call[0]) && !/compileCompanionBeat/.test(call[0]), "v50: a failed Live beat must be skipped (live-ai-skip) in every base, never composed from stored scaffold prose");
  assert(/function isLiveSessionStandardBeat\(ch\) \{[\s\S]*?Boolean\(aiModeEnabled\) && hasLiveAiConfigured\(\);/.test(inline), "Live-session Standard beats must be recognised (AI mode + configured writer only)");
  assert(/if \(!liveAirGuarded\(chNow\)\) break;/.test(inline) && /if \(!liveAirGuarded\(ch\)\) return \{ cleared: true, beat: ch \};/.test(inline), "the speak-step guard must also run for Live-session Standard beats");
  assert(/isLiveAiOriginBeat\(ch\)\s*\n\s*\? liveAirCheckBeat\(ch, \{ liveSession: true \}\)\s*\n\s*: \{ ok: false, faults: \[\{ cls: "origin"/.test(inline) && /alive: alive \|\| Boolean\(opts\.liveSession\)/.test(inline), "v50: a non-Live-AI beat in a Live session faults on origin; Live beats keep the first-person bars");
  assert((inline.match(/continueThread: !mem\.prevBeat \|\| isLiveAiOriginBeat\(mem\.prevBeat\),/g) || []).length >= 4 && /beatNum > 0 && liveContinue && continueThread/.test(inline), "the writer picks up a thread only from a Live AI beat (gog6 §4.4)");
});

// ── 41g. v49-alive G4 essay-opener regression: "In the <adj> [, adj] [light/glow/hush… noun] of…" leads must hit the
// essay bar again, while first-person openers that start "In the …" without "of", or name a concrete place before
// "of" ("quiet corner of the library"), still air. Fixtures are worker-written test data (never runtime text, never the CEO specimen, never G4's strings).
check("41g. v49-alive essay opener: 'In the <adj> [, adj] [light/glow/hush… noun] of…' literary leads block by the essay bar; first-person 'In the …' thoughts (no 'of', or a concrete place before 'of') air", () => {
  const vb = html.match(/(function normVocabKey[\s\S]*?function isValidAiPartSpans[\s\S]*?\n      \})/);
  const gb = html.match(/(const LIVE_AIR_QUIZ_BASE_RX = \[[\s\S]*?function liveAirFaults\([\s\S]*?\n      \})/);
  assert(vb && gb, "could not extract the Live AI guard (validator block + air-guard block)");
  const box = { Set, Map, WeakMap, WeakSet, Array, Object, String, Number, Boolean, RegExp, Math, JSON, Error, console, window: { LS_SCAFFOLD_ENGINE: sandbox.LS_SCAFFOLD_ENGINE } };
  vm.createContext(box);
  vm.runInContext(`${vb[1]}\n${gb[1]}\nthis.__faults = liveAirFaults;`, box);
  const run = (lang, spans, p) => box.__faults(spans, { baseTag: "en", targetLang: lang, chunks: [{ p, m: "" }], alive: true });
  const en = (t) => ["en", t];
  const tl = (l) => (t, inline) => (inline ? [l, t, { inline: true }] : [l, t]);
  const es = tl("es-AR"), zh = tl("zh-CN"), sv = tl("sv-SE");
  const ESSAY = [
    ["es-AR", [en("In the soft glow of the streetlamps, the whole avenue seems to slow its breath."), es("La avenida duerme.")], "la avenida"],
    ["sv-SE", [en("In the gentle chill of an autumn harbor, the boats rock and wait."), sv("Båtarna väntar.")], "båtarna"],
    ["zh-CN", [en("In the golden haze of late summer, the market stretches on forever."), zh("市场很大。")], "市场"],
    ["es-AR", [en("In the quiet stillness of the reading room, time loosens its grip."), es("El silencio.")], "el silencio"],
    ["sv-SE", [en("In the hush of the sleeping suburb, a single window glows."), sv("Ett fönster lyser.")], "ett fönster"],
    ["es-AR", [en("In the heart of the old quarter, the bells keep the hour."), es("Las campanas.")], "las campanas"],
    ["zh-CN", [en("In the soft, pale hush of the river at dusk, the ferries drift past."), zh("渡船来了。")], "渡船"],
  ];
  const ALIVE = [
    ["sv-SE", [en("In the quiet car I finally get a seat, okay, phone away,"), sv("nu läser jag lite.")], "läser"],
    ["es-AR", [en("In the soft-serve line I'm third, which is fine, and I already know"), es("quiero dulce de leche.")], "dulce de leche"],
    ["zh-CN", [en("In the hush before the bus shows up I'm checking the map again, and"), zh("我们往左走。")], "往左"],
    ["es-AR", [en("In the golden aisle, wait, no, the yellow one, there's the coffee, so"), es("un paquete de café.")], "un paquete"],
    ["sv-SE", [en("In the quiet corner of the library I grab a chair by the radiator, nice,"), sv("här är det varmt.")], "varmt"],
    ["es-AR", [en("In the gentle stretch of the bike lane I'm finally pedaling slower, so"), es("respiro un poco.")], "respiro"],
  ];
  const miss = ESSAY.map(([l, s, p], i) => ({ i, v: run(l, s, p) })).filter((r) => r.v.ok || !r.v.faults.some((f) => f.cls === "essay"));
  assert(miss.length === 0, `literary "In the … of" essay leads not blocked by the essay bar ${miss.length}/${ESSAY.length}: ${miss.map((r) => `#${r.i} got ${r.v.faults.map((f) => f.cls).join(",") || "ok"}`).join(" | ")}`);
  const fp = ALIVE.map(([l, s, p], i) => ({ i, v: run(l, s, p) })).filter((r) => !r.v.ok);
  assert(fp.length === 0, `first-person "In the …" thoughts rejected ${fp.length}/${ALIVE.length}: ${fp.map((r) => `#${r.i} ${r.v.faults.map((f) => `${f.cls}:${f.detail}`).join(",")}`).join(" | ")}`);
});

// ── 41h. v49-alive G8 narration fix: the beat-level point-of-view count (liveNarrationCounts / liveAirPovHit) reads a
// first-person mind in either language, does not take capitalised scenery ("Thunder rolls…", "Wooden boathouses…")
// for a named person, and still blocks past-tense, dialogue-opened and target-language-only third-person stories.
// Fixtures are worker-written test data (never runtime text, never the CEO specimen, never G8's strings).
check("41h. v49-alive narration POV: target-language first-person minds and capitalised scenery air; past-tense, dialogue-opened, 'They…' and target-language-only third-person stories block on pov", () => {
  const vb = html.match(/(function normVocabKey[\s\S]*?function isValidAiPartSpans[\s\S]*?\n      \})/);
  const gb = html.match(/(const LIVE_AIR_QUIZ_BASE_RX = \[[\s\S]*?function liveAirFaults\([\s\S]*?\n      \})/);
  assert(vb && gb, "could not extract the Live AI guard (validator block + air-guard block)");
  const win = { LS_SCAFFOLD_ENGINE: sandbox.LS_SCAFFOLD_ENGINE, LS_LEXICON_DB: sandbox.LS_LEXICON_DB, LS_THEMES_DB: sandbox.LS_THEMES_DB, LS_MEANDER_SCENES: sandbox.LS_MEANDER_SCENES };
  const box = { Set, Map, WeakMap, WeakSet, Array, Object, String, Number, Boolean, RegExp, Math, JSON, Error, console, window: win };
  vm.createContext(box);
  vm.runInContext(`${vb[1]}\n${gb[1]}\nthis.__faults = liveAirFaults;`, box);
  const run = (lang, spans, p) => box.__faults(spans, { baseTag: "en", targetLang: lang, chunks: [{ p, m: "" }], alive: true });
  const en = (t) => ["en", t];
  const tl = (l) => (t) => [l, t];
  const es = tl("es-AR"), sv = tl("sv-SE"), zh = tl("zh-CN");
  const ALIVE = [
    // the mind thinks in the target language; English only notices the room, once mentioning someone
    ["es-AR", [es("Estoy en la fila del banco y quiero pagar la luz antes del mediodía."), en("The number screen chimes. A teller stacks forms beside her keyboard. She tapes a sign to the glass. The air conditioner rattles overhead."), es("Me siento en la silla del rincón y espero mi turno."), es("Creo que faltan como seis números.")], "mi turno"],
    ["zh-CN", [zh("我在超市门口等朋友，想顺便买点水果。"), en("The sliding doors hiss open and shut. A delivery rider props his scooter by the bins. He checks his phone. The fruit stand glows under white lights."), zh("我先拿了一袋橘子。"), zh("我们等会儿一起去吃面吧。")], "橘子"],
    // scenery only: capitalised nouns / adjectives that start English sentences are not people
    ["sv-SE", [en("I'm sitting on the jetty with my shoes off and my feet in the water."), en("Reeds whisper along the shore. Birch trunks shine pale in the dusk. Wooden boathouses lean over the bay. Pine needles carpet the path."), sv("Så skönt."), en("I'm not moving until it gets dark.")], "så skönt"],
    // one casual target-language she / he sentence inside a first-person target-language mind
    ["sv-SE", [sv("Jag köper blommor på torget till min mamma."), en("The buckets are full of tulips. Rain drips off the canvas roof. A dog sleeps under the table. The church bell rings for noon."), sv("Hon slår in buketten i brunt papper."), sv("Jag tackar och går vidare mot bussen.")], "blommor"],
    // one English first-person sentence, three casual English he / she sentences, the mind in the target language
    ["zh-CN", [zh("我在公园的长椅上休息一下。"), en("I walked way too far today. He flies a red kite by the pond. She pushes a stroller along the path. He sells balloons near the gate."), zh("我想喝一杯热奶茶。"), zh("我马上就回家。")], "奶茶"],
    // a target-language mind whose lines are mostly noticing (few "yo / me"), with two casual English he / she lines
    ["es-AR", [es("Uf, qué calor hace hoy en el centro."), es("Hay una cola larguísima en la heladería."), es("Quiero un cucurucho de dulce de leche."), en("He finally waves the next person up."), es("Los chicos de adelante piden de todo."), en("She laughs at something on her phone."), es("Qué rico el olor a waffle."), es("Me siento en el banco de la vereda.")], "dulce de leche"],
  ];
  const STORY = [
    // capitalised She / He with irregular and regular past-tense verbs after a scenery opener
    ["es-AR", [en("The night bus pulled away from the curb in a cloud of exhaust."), en("She stood under the shelter and checked the timetable."), es("La parada estaba vacía."), en("He came around the corner with two coffees."), en("She took one and smiled at the empty street.")], "la parada"],
    // a quotation opener, then a named lead in the past tense
    ["sv-SE", [en("\"Is this seat taken?\" Ines asked the man by the window."), sv("Tåget var nästan fullt."), en("Ines sat down and unwrapped a sandwich."), en("Ines watched the fields roll past for an hour."), en("He fell asleep before the first stop.")], "tåget"],
    // plural They in the past tense
    ["zh-CN", [en("They climbed the hill path just before sunrise."), zh("山上的风很冷。"), en("They waited by the railing until the sky turned orange."), en("They walked back down for breakfast at the noodle shop.")], "山上"],
    // target-language-only stories opening on scenery or a named lead
    ["es-AR", [es("La lluvia golpeaba los toldos del mercado."), es("Martina entró con el paraguas cerrado."), es("Ella compró un kilo de mandarinas y un ramo de perejil."), es("Él le dio el vuelto y le guiñó un ojo.")], "el mercado"],
    ["sv-SE", [sv("Vinden blåste kallt över hamnen på morgonen."), sv("Karin gick längs kajen med en termos."), sv("Hon stannade vid den röda båten och vinkade."), sv("Han på däcket vinkade tillbaka och log.")], "hamnen"],
    ["zh-CN", [zh("早上的菜市场人来人往，非常热闹。"), zh("老王提着篮子走到鱼摊前面。"), zh("他挑了一条大鲤鱼，又买了两块豆腐。"), zh("她把鱼装进袋子里递给他。")], "菜市场"],
    // English follows named leads; the target-language lines are the cast's unquoted dialogue (their "jag" is not the mind)
    ["sv-SE", [sv("Hej, jag trodde att jag var först här."), en("Oskar pulls his bike into the rack outside the café."), en("Lena laughs from a corner table with two cups."), sv("Jag tog en kanelbulle till dig också."), sv("Vi kan sitta här vid fönstret."), en("Oskar sits down and unzips his jacket."), sv("Tack, jag är helt slut efter jobbet."), sv("Jag har jobbat sedan sex i morse.")], "kanelbulle"],
  ];
  const fp = ALIVE.map(([l, s, p], i) => ({ i, v: run(l, s, p) })).filter((r) => !r.v.ok);
  const miss = STORY.map(([l, s, p], i) => ({ i, v: run(l, s, p) })).filter((r) => r.v.ok || !r.v.faults.some((f) => f.cls === "pov"));
  assert(fp.length === 0 && miss.length === 0, `first-person beats rejected ${fp.length}/${ALIVE.length}: ${fp.map((r) => `#${r.i} ${r.v.faults.map((f) => `${f.cls}:${f.detail}`).join(",")}`).join(" | ") || "-"} ; third-person stories not blocked on pov ${miss.length}/${STORY.length}: ${miss.map((r) => `#${r.i} got ${r.v.faults.map((f) => `${f.cls}:${f.detail}`).join(",") || "ok"}`).join(" | ") || "-"}`);
});

// ── 41i. v49-alive skip dead-air (CS-7 P0 §1/1b): a non-English-base Live beat that cannot be made is retried silently
// in the SAME slot (bounded backoff), then playback stops cleanly with an on-screen Retry; nothing is spoken, no old beat
// is re-aired as the next one, and an air-guard-blocked slot is evicted instead of re-guarded forever. Behavioural part:
// the real retry/stop functions run in a VM with stub timers/player (no app boot, no network).
check("41i. v49-alive/v50 skip dead-air: a skipped Live beat (any base) retries the same slot silently (bounded backoff), then stops cleanly with on-screen Retry; no old or stored beat aired, no spoken notice, guard-blocked slot evicted not re-guarded", () => {
  const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  const dm = inline.match(/const LIVE_SKIP_RETRY_DELAYS_MS = \[([^\]]*)\];/);
  assert(dm, "LIVE_SKIP_RETRY_DELAYS_MS missing");
  const delays = dm[1].split(",").map((s) => Number(s.trim()));
  assert(delays.length >= 1 && delays.length <= 5 && delays.every((d, i) => Number.isFinite(d) && d > 0 && (i === 0 || d > delays[i - 1])) && delays.reduce((a, b) => a + b, 0) <= 60000, `retry delays must be a short ascending bounded backoff: ${dm[1]}`);
  // (a) callers: beat 0 (generate catch), next slot (advanceNextTrackStep), ensureNextChapterExists never hands back an old beat
  assert(/else liveSkipScheduleOrStop\("b0", 0, aiReasonOf\(err\)\);/.test(inline), "beat-0 live-ai-skip must enter the bounded silent retry with its reason");
  assert(/return null; \/\/ v51: AI missing\/off makes no next beat/.test(inline), "v51: ensureNextChapterExists must return null (not an old or stored beat) in every base");
  assert(/liveSkipScheduleOrStop\("next", chIdx, nextReason\); \/\/ not playing/.test(inline), "a missing next beat on a non-English base must enter the bounded silent retry");
  // (b) Play on a stalled/aired slot continues FORWARD (advanceNextTrackStep), checked before any replay of the current beat
  const pc = inline.match(/async function playCurrent\([\s\S]*?\n      \}\n/);
  assert(pc && /const skipSt = liveSkipCurrent\("next"\);\s*\n\s*if \(skipSt && skipSt\.afterIdx === chIdx\) \{[\s\S]{0,400}?void advanceNextTrackStep\(\);\s*\n\s*return;/.test(pc[0]) && pc[0].indexOf("liveSkipCurrent(\"next\")") < pc[0].indexOf("cachedBefore"), "Play after a skipped next slot must continue forward, never re-air the aired beat");
  // (c) wedge exit: a guard-blocked slot is evicted (non-English base only), English base keeps its path
  assert(/\/\^live-ai-air-guard-blocked\/\.test\(String\(err\?\.message \|\| ""\)\) && playing && token === activePlayToken && liveSkipEvictBlockedSlot\(chIdx, aiReasonOf\(err\)\)\) return;/.test(inline), "a guard-blocked slot must be evicted with its reason, not re-guarded forever");
  assert(/function liveSkipEvictBlockedSlot\(cIdx, reason = ""\) \{[\s\S]{0,400}?if \(!hasLiveAiConfigured\(\)\) return false;/.test(inline), "v50: slot eviction runs in any base with Live configured, and only then");
  assert(!/bestFallback|considerFallback/.test(inline), "v50: no English-base guard fallback to a Standard beat");
  // (d) nothing spoken: the Retry text is only ever the on-screen lastPlayError
  const uses = inline.match(/LIVE_SKIP_RETRY_TEXT/g) || [];
  assert(/lastPlayError = aiReasonText\(st\.reason\);/.test(inline) && /lastPlayError === aiReasonText\(st\.reason\)/.test(inline) && uses.length <= 6, `Retry text must be on-screen only (uses ${uses.length})`);
  // (e) behaviour: run the real retry/stop functions with stub timers; a permanent failure is bounded, then a clean stop
  const blk = inline.match(/(function liveSkipClear\(\) \{[\s\S]*?function liveSkipStalledHere\(\) \{[\s\S]*?\n      \})/);
  assert(blk, "could not extract the skip retry block");
  const box = { Date, Boolean, console: { warn() {} } };
  vm.createContext(box);
  vm.runInContext(`
    const LIVE_SKIP_RETRY_DELAYS_MS = [${delays.join(",")}]; const LIVE_SKIP_RETRY_TEXT = "R";
    let liveSkip = null, genEpoch = 1, playing = false, liveAiCooldownUntil = 0, lastPlayError = "", waitingOnSilent = true, chIdx = 0;
    const timers = []; const setTimeout = (f, ms) => { timers.push({ f, ms }); return timers.length; }; const clearTimeout = () => {};
    const player = { loop: true, paused: false, pause() { this.paused = true; } };
    let gen = 0, adv = 0, renders = 0, stops = 0;
    const liveEpisodeDeadline = () => 0, endLiveEpisode = () => {};
    function setPlaying(on) { playing = on; stops++; } function renderDeck() { renders++; }
    async function generateLiveAiChapterNow() { gen++; liveSkipScheduleOrStop("b0", 0); }
    async function advanceNextTrackStep() { adv++; liveSkipScheduleOrStop("next", chIdx); }
    ${["aiReasonSafe", "aiReasonFromStatus", "aiReasonOf", "aiReasonText", "aiReasonStopsRetry"].map((nm) => (inline.match(new RegExp(`\\n      function ${nm}\\([\\s\\S]*?\\n      \\}\\n`)) || [])[0] || "").join("\n")}
    ${blk[1]}
    this.run = (kind) => { liveSkip = null; timers.length = 0; gen = adv = renders = stops = 0; playing = kind === "next"; player.loop = true; player.paused = false; lastPlayError = "";
      liveSkipScheduleOrStop(kind, 0); for (let i = 0; i < timers.length && i < 50; i++) timers[i].f();
      return { delays: timers.map((t) => t.ms), attempts: gen + adv, playing, loop: player.loop, paused: player.paused, err: lastPlayError, stalled: Boolean(liveSkip && liveSkip.stalled), here: liveSkipStalledHere() }; };
    this.cool = () => { liveSkip = null; timers.length = 0; liveAiCooldownUntil = Date.now() + 60000; playing = true; liveSkipScheduleOrStop("next", 0); const n = timers.length; liveAiCooldownUntil = 0; return { timers: n, stalled: Boolean(liveSkip && liveSkip.stalled), playing }; };`, box);
  for (const kind of ["b0", "next"]) {
    const r = box.run(kind);
    assert(r.attempts === delays.length && r.delays.join(",") === delays.join(",") && !r.playing && r.loop === false && r.paused && r.err === "R" && r.stalled && r.here,
      `${kind}: permanent failure must retry exactly ${delays.length}x at [${delays}] then stop cleanly; got ${JSON.stringify(r)}`);
  }
  const c = box.cool();
  assert(c.timers === 0 && c.stalled && !c.playing, `provider cooldown must stop cleanly at once, got ${JSON.stringify(c)}`);
});

// ── 41l. v49-alive G9 P0 #1-3 (non-English-base player/generation stalls on HEALTHY sessions). #1 a gate refresh
// (verifyOpenRouterKey) must not orphan an in-flight beat-0 generation; #2 Live AI off mid-play on a non-English base
// stops cleanly when the aired beat ends (0 calls), never playing over the silent loop; #3 a stale in-flight beat-0
// generation must not swallow a new selection's request. Behavioural part: the real functions run in a VM with stubs
// (no app boot, no network, no timers).
// check() is synchronous, so the async VM runs happen first (top-level await) and the check asserts on their results.
const G9P0 = await (async () => {
  const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  const fn = (name) => (inline.match(new RegExp(`\\n      (?:async )?function ${name}\\([\\s\\S]*?\\n      \\}\\n`)) || [])[0] || "";
  const refresh = fn("refreshThreeLangGateIfLive"), gen = fn("generateLiveAiChapterNow"), adv = fn("advanceNextTrackStep");
  const res = { inline, refresh, gen, adv };
  if (!(refresh && gen && adv)) return res;
  // (b) behaviour: run the real refresh + generate with stubs
  const box = { console: { warn() {} } };
  vm.createContext(box);
  vm.runInContext(`
    let lang = "es-AR", bridgeLang = "none", baseLang = "zh-CN", genEpoch = 1, chIdx = 0, trIdx = 0, level = 0, profIdx = 1, bridgeMix = 0;
    let simplerDepth = 0, simplerSourceBeat = null, simplerRateOverride = null, aiModeEnabled = true;
    const profByLang = {}, chaptersByBand = {}, liveHeardBeats = new Set();
    let calls = [], plays = 0, scaffold = 0, skips = 0, gates = 0;
    const el = { textContent: "", scrollIntoView() {} }; const $ = () => el;
    const bandKey = (l = lang, p = 0, b = bridgeLang, bb = baseLang) => bb + ">" + l + "|" + b + "|" + p;
    const effectiveStartIdx = () => 0; const profTier = () => ({ code: "A1" });
    const isSecondTargetActive = () => false; const requiresLiveAiForCurrentMode = () => true;
    const hasLiveAiConfigured = () => aiModeEnabled;
    const buildNonEnBaseGateChapter = () => ({ id: "gate-" + (++gates), isNonEnBaseGate: true, isLiveAiGate: true });
    const buildThreeLangGateChapter = buildNonEnBaseGateChapter;
    const buildLiveAiGateChapter = buildNonEnBaseGateChapter;
    const isNonEnglishBase = () => baseLang !== "en-US"; const activateAiGate = () => {};
    function chaptersForBand(l = lang, p = 0, b = bridgeLang) { const k = bandKey(l, p, b); return chaptersByBand[k] || (chaptersByBand[k] = [buildNonEnBaseGateChapter()]); }
    const curChapters = () => chaptersForBand(lang, 0, bridgeLang);
    function bumpGenEpoch() { genEpoch += 1; }
    const renderSecondAiNotice = () => {}, renderAiPill = () => {}, renderDeck = () => { curChapters(); }, triggerHaptic = () => {};
    const openAiKeyDrawer = () => {}, liveSkipClear = () => {}, persistCustomChapter = () => {}, isLiveAiOriginBeat = () => true, showTransientStatus = () => {};
    const compileFreshScaffoldChapterNow = () => { scaffold++; }; const liveSkipScheduleOrStop = () => { skips++; };
    const startLiveEpisode = () => Date.now() + 80000, liveEpisodeDeadline = () => 0, endLiveEpisode = () => {};
    const collectRollingMemory = () => ({ beatNum: 0, lastThought: "", prevBeat: null, prevSpans: [], excludePhrases: [], recentTopics: [] });
    function callLiveChapterLlm(args) { let res; const p = new Promise((r) => { res = r; }); calls.push({ lang: args.forLang, res }); return p; }
    function setPlaying(on) { if (on) plays++; }
    let aiGeneratingManual = false;
    let aiGeneratingManualEpoch = -1;
    const LIVE_SKIP_RETRY_TEXT = "R";
    ${["aiReasonSafe", "aiReasonFromStatus", "aiReasonOf", "aiReasonText", "aiReasonStopsRetry"].map(fn).join("\n")}
    ${refresh}
    ${gen}
    const tick = async () => { for (let i = 0; i < 20; i++) await null; };
    this.orphan = async () => {
      for (const k of Object.keys(chaptersByBand)) delete chaptersByBand[k];
      calls = []; plays = 0; chIdx = 0; genEpoch = 1; aiGeneratingManual = false; aiGeneratingManualEpoch = -1;
      const before = curChapters();
      const g = generateLiveAiChapterNow(false); await tick();
      refreshThreeLangGateIfLive(); // verifyOpenRouterKey resolves before the healthy beat-0 reply
      calls[0].res({ id: "b0", isAi: true }); await g; await tick();
      const cur = curChapters()[chIdx];
      return { calls: calls.length, sameArray: curChapters() === before, cur: cur && cur.id, plays, busy: aiGeneratingManual };
    };
    this.race = async (order) => {
      for (const k of Object.keys(chaptersByBand)) delete chaptersByBand[k];
      calls = []; plays = 0; chIdx = 0; genEpoch = 1; lang = "es-AR"; aiGeneratingManual = false; aiGeneratingManualEpoch = -1;
      curChapters();
      const g1 = generateLiveAiChapterNow(false); await tick();
      bumpGenEpoch(); lang = "sv-SE"; curChapters(); // new selection while beat 0 of the old one is in flight
      const g2 = generateLiveAiChapterNow(false); await tick();
      const n = calls.length;
      if (n < 2) { calls[0].res({ id: "old", isAi: true }); await g1; await tick(); return { calls: n, cur: curChapters()[chIdx]?.id, plays, busy: aiGeneratingManual }; }
      const [a, b] = order === "old-first" ? [0, 1] : [1, 0];
      calls[a].res({ id: a === 0 ? "old" : "new", isAi: true }); await tick();
      const busyMid = aiGeneratingManual;
      calls[b].res({ id: b === 0 ? "old" : "new", isAi: true }); await Promise.all([g1, g2]); await tick();
      const all = Object.values(chaptersByBand).flat().map((c) => c.id);
      return { calls: n, newLang: calls[1].lang, cur: curChapters()[chIdx]?.id, oldInDeck: all.includes("old"), plays, busyMid, busy: aiGeneratingManual };
    };`, box);
  // (c) NEB2: the real advanceNextTrackStep with stubs (Live AI off, nothing to play next)
  const box2 = {};
  vm.createContext(box2);
  vm.runInContext(`
    let lang = "es-AR", bridgeLang = "none", baseLang = "zh-CN", genEpoch = 3, chIdx = 0, trIdx = 0, level = 0, playing = true, waitingOnSilent = true;
    let activeEntryKey = "k", activeEntryUrl = "u", aiOn = false, calls = 0, played = 0, skips = 0;
    const player = { loop: true, paused: false, pause() { this.paused = true; } };
    const chaptersByBand = {}; const bandKey = () => "B"; const effectiveStartIdx = () => 0;
    const resetSimplerState = () => {}, liveSkipCurrent = () => null, liveSkipClear = () => {}, consumeQueueIfMatched = () => {}, renderDeck = () => {};
    const nextQueueStep = () => null; const isNonEnglishBase = () => baseLang !== "en-US"; const hasLiveAiConfigured = () => aiOn;
    async function ensureNextChapterExists() { if (aiOn) calls++; return null; }
    function liveSkipScheduleOrStop() { skips++; } function bumpGenEpoch() { genEpoch += 1; }
    const startLiveEpisode = () => Date.now() + 80000, liveEpisodeDeadline = () => 0, endLiveEpisode = () => {};
    function playCurrent() { played++; }
    function setPlaying(on) { playing = on; if (!on) { waitingOnSilent = false; player.loop = false; player.pause(); } }
    const LIVE_SKIP_RETRY_TEXT = "R";
    ${["aiReasonSafe", "aiReasonFromStatus", "aiReasonOf", "aiReasonText", "aiReasonStopsRetry"].map(fn).join("\n")}
    ${adv}
    this.off = async (base, sounding) => {
      baseLang = base; playing = true; waitingOnSilent = !sounding; player.loop = !sounding; player.paused = false; chIdx = 0; calls = 0; skips = 0;
      chaptersByBand.B = [{ id: "aired", isAi: true }];
      await advanceNextTrackStep();
      return { playing, silent: waitingOnSilent, loop: player.loop, paused: player.paused, band: Boolean(chaptersByBand.B), calls, skips };
    };`, box2);
  try {
    res.o = await box.orphan();
    res.r = { "old-first": await box.race("old-first"), "new-first": await box.race("new-first") };
    res.s = await box2.off("zh-CN", false);
    res.t = await box2.off("zh-CN", true);
    res.e = await box2.off("en-US", false);
  } catch (err) { res.err = String(err && err.stack || err); }
  return res;
})();
check("41l. v49-alive G9 P0 #1-3: gate refresh never orphans in-flight beat 0; AI off mid-play (non-English base) stops cleanly at beat end with 0 calls; new selection is not swallowed by a stale beat-0 generation; v51 English base AI off also stops to the gate", () => {
  const { inline, refresh, gen, adv } = G9P0;
  assert(refresh && gen && adv, "could not extract refreshThreeLangGateIfLive / generateLiveAiChapterNow / advanceNextTrackStep");
  // (a)+(b) behaviour (real functions, stubbed world)
  assert(!G9P0.err, `VM run threw: ${G9P0.err}`);
  {
    const o = G9P0.o;
    assert(o.calls === 1 && o.sameArray && o.cur === "b0" && o.plays === 1 && !o.busy, `#1 gate refresh during beat 0 must not orphan it (beat 0 must air from the deck): ${JSON.stringify(o)}`);
    for (const order of ["old-first", "new-first"]) {
      const r = G9P0.r[order];
      assert(r.calls === 2 && r.newLang === "sv-SE" && r.cur === "new" && !r.oldInDeck && r.plays === 1 && !r.busy && (order === "new-first" || r.busyMid),
        `#3 (${order}) new selection must make exactly 1 call and air; stale beat discarded; flag owned by the newest: ${JSON.stringify(r)}`);
    }
    const s = G9P0.s;
    assert(!s.playing && !s.silent && !s.loop && s.paused && !s.band && s.calls === 0 && s.skips === 0, `#2 AI off mid-play (non-English base) must stop cleanly at beat end and show the gate, 0 calls: ${JSON.stringify(s)}`);
    const t = G9P0.t;
    assert(t.playing && t.band && t.paused === false, `#2 the aired beat still sounding must not be cut: ${JSON.stringify(t)}`);
    const e = G9P0.e;
    assert(!e.playing && !e.band && e.calls === 0 && e.skips === 0, `v51: English base AI off must also stop cleanly to the gate, 0 calls, no stored beat: ${JSON.stringify(e)}`);
  }
  // (c) static (after behaviour, so a behavioural failure is reported first): the refresh never replaces the band array; the dedupe is epoch-scoped
  assert(!/delete chaptersByBand/.test(refresh), "refreshThreeLangGateIfLive must rebuild the gate in place, not delete the band array");
  assert(/let aiGeneratingManualEpoch = -1;/.test(inline) && /aiGeneratingManual && aiGeneratingManualEpoch === genEpoch/.test(gen), "beat-0 generation dedupe must be scoped to the current epoch");
});

check("41j. v49-alive guard FP polish: literal 'I'm right here in/by…', a 'no rush at all' gloss after the target line, '阿姨跟我说…' and English 'résumé'/'ticket' air or stay English; host sign-offs, '跟我说：…' drills and light/colour essay leads ('In the soft amber of…') still block", () => {
  const vb = html.match(/(function normVocabKey[\s\S]*?function isValidAiPartSpans[\s\S]*?\n      \})/);
  const gb = html.match(/(const LIVE_AIR_QUIZ_BASE_RX = \[[\s\S]*?function liveAirFaults\([\s\S]*?\n      \})/);
  assert(vb && gb, "could not extract the Live AI guard (validator block + air-guard block)");
  const win = { LS_SCAFFOLD_ENGINE: sandbox.LS_SCAFFOLD_ENGINE, LS_LEXICON_DB: sandbox.LS_LEXICON_DB, LS_THEMES_DB: sandbox.LS_THEMES_DB, LS_MEANDER_SCENES: sandbox.LS_MEANDER_SCENES };
  const box = { Set, Map, WeakMap, WeakSet, Array, Object, String, Number, Boolean, RegExp, Math, JSON, Error, console, window: win };
  vm.createContext(box);
  vm.runInContext(`${vb[1]}\n${gb[1]}\nthis.__lc = hasLessonCliche; this.__quiz = liveAirQuizHit; this.__essay = hasEssayOpening; this.__retag = retagLiveAiSpans;`, box);
  const en = (t) => ["en", t];
  const tl = (l) => (t) => [l, t];
  const es = tl("es-AR"), sv = tl("sv-SE"), zh = tl("zh-CN");
  const bad = [];
  // lesson-cliche
  const lcAir = [
    [sv("Nu står jag vid kassan."), en("I'm right here by the till with a basket of apples.")],
    [es("Llueve un montón."), en("I am right here inside the doorway, waiting it out.")],
    [en("Lucky I'm right here in"), sv("hallen"), en("when the parcel finally shows up at the door.")],
    [es("Desayuno sin apuro."), en("No rush at all, the toast is still in the pan.")],
  ];
  const lcBlock = [
    [en("Just breathe, I'm right here with you.")],
    [en("Don't worry. I'm right here.")],
    [en("I'm right here at your side, every step.")],
    [en("I'm right here in case you get stuck.")],
    [en("Slow down, no rush at all, just enjoy it.")],
    [es("Tranqui."), en("No rush at all, you can pause whenever.")],
    [sv("Lugnt."), en("Alright. Let's keep it easy, no rush at all.")],
  ];
  lcAir.forEach((s, i) => { if (box.__lc(s, "en")) bad.push(`lesson air #${i} rejected`); });
  lcBlock.forEach((s, i) => { if (!box.__lc(s, "en")) bad.push(`lesson block #${i} aired`); });
  // zh quiz
  const zq = (t) => box.__quiz([en("The stall is packed this morning."), zh(t), en("I pick up a bag.")], "en") === "fill-in";
  ["卖菜的大叔跟我说这些豆角是早上刚摘的。", "她笑着点点头，跟我说明天还有新鲜的。", "我同事跟我说：“这家店的面很好吃。”"]
    .forEach((t, i) => { if (zq(t)) bad.push(`zh-quiz air #${i} rejected`); });
  ["跟我说：苹果。", "来，跟我说：多少钱。", "请跟我说一遍：再见。", "跟我说橘子。", "跟我读：橘子。"]
    .forEach((t, i) => { if (!zq(t)) bad.push(`zh-quiz block #${i} aired`); });
  // essay leads
  const essay = (t) => box.__essay([en(t), es("A ver."), en("I keep walking.")], "en");
  ["In the soft amber of the evening, the plaza slowly empties.", "In the dim glow of the shop signs, the street hums.", "In the pale silver of the morning, the lake is still.", "In the warm light of the late sun, the walls turn gold."]
    .forEach((t, i) => { if (!essay(t)) bad.push(`essay block #${i} aired`); });
  ["In the dim stairwell I count the steps to the third floor.", "In the warm bakery of the corner I point at the biggest croissant.", "In the quiet corner of the library I open my laptop."]
    .forEach((t, i) => { if (essay(t)) bad.push(`essay air #${i} rejected`); });
  // retag
  const carved = (lang, t, p = []) => box.__retag([en(t)], { baseTag: "en", targetLang: lang, targetPhrases: p }).filter((s) => !/^en/i.test(s[0])).map((s) => s[1]);
  [["es-AR", "I email my résumé to the shop and hit send twice."], ["es-AR", "The parking ticket is stuck under the wiper again."]]
    .forEach(([l, t], i) => { const c = carved(l, t); if (c.length) bad.push(`retag stay-English #${i} carved ${JSON.stringify(c)}`); });
  [["es-AR", "I just say un ticket, por favor, and wait.", "ticket"], ["es-AR", "Okay, también some bread.", "también"]]
    .forEach(([l, t, w], i) => { const c = carved(l, t); if (!c.some((x) => x.toLowerCase().includes(w))) bad.push(`retag carve #${i} missed ${w}`); });
  assert(bad.length === 0, bad.join(" | "));
});

// ── 41m. v49-alive F2 (G9 red-team): CJK-base length and non-English-base / target-heavy point of view. A normal
// CJK-base beat is long enough (CJK weighed by the same spoken weight as isPingPongTranslation) while a short one is
// still short; a zh / sv / es-base mind, a target-language mind beside two named English asides, a Spanish pro-drop /
// Swedish subject-drop mind and Mandarin discourse openers (老实说，我…) air; non-English-base stories, es -> en-US
// stories, a three-sentence English cast narration and Mandarin character lines still block; an English target is
// heard in its contracted form and a different target is still missing. Fixtures are worker-written test data.
check("41m. v49-alive F2: CJK-base beats are not short by raw length; non-English-base, pro-drop, named-aside and 老实说 first-person minds air; non-English-base, es->en-US, cast-narration and 她说 stories block; English targets match contractions", () => {
  const vb = html.match(/(function normVocabKey[\s\S]*?function isValidAiPartSpans[\s\S]*?\n      \})/);
  const gb = html.match(/(const LIVE_AIR_QUIZ_BASE_RX = \[[\s\S]*?function liveAirFaults\([\s\S]*?\n      \})/);
  assert(vb && gb, "could not extract the Live AI guard (validator block + air-guard block)");
  const win = { LS_SCAFFOLD_ENGINE: sandbox.LS_SCAFFOLD_ENGINE, LS_LEXICON_DB: sandbox.LS_LEXICON_DB, LS_THEMES_DB: sandbox.LS_THEMES_DB, LS_MEANDER_SCENES: sandbox.LS_MEANDER_SCENES };
  const box = { Set, Map, WeakMap, WeakSet, Array, Object, String, Number, Boolean, RegExp, Math, JSON, Error, console, window: win };
  vm.createContext(box);
  vm.runInContext(`${vb[1]}\n${gb[1]}\nthis.__valid = isValidAiPartSpans; this.__pov = liveAirPovHit; this.__said = liveAirTargetSpoken;`, box);
  const tl = (l) => (t) => [l, t];
  const en = tl("en"), us = tl("en-US"), es = tl("es-AR"), sv = tl("sv-SE"), zh = tl("zh-CN"), ja = tl("ja-JP");
  const bad = [];
  // length: a normal CJK-base beat (well under 480 raw characters) is valid; a short one is not
  const longZh = [zh("下班以后我先去菜市场转了一圈，想买点新鲜的青菜和豆腐回家做晚饭。"), es("qué rico"), zh("卖菜的阿姨今天特别热情，还多送了我两根葱和一小把香菜。"), es("gracias"),
    zh("走到小区门口的时候天已经黑了，路灯一盏一盏亮起来，风也凉快了不少。"), es("tranqui"), zh("我打算先把米饭煮上，再慢慢切菜，今天不着急，可以做得精致一点。"), es("bueno"),
    zh("吃完饭以后想下楼散散步，顺便去便利店买瓶酸奶，明天早上当早饭。"), es("dale"),
    zh("回来的路上碰到楼下的邻居，聊了几句天气，邻居说周末可能要下雨。"), es("ojalá que no")];
  const longJa = [ja("仕事帰りに駅前の本屋に寄って、前から気になっていた料理の本をゆっくり探してみた。"), sv("hej"), ja("棚の奥に思っていたよりずっと分厚い本があって、写真がとてもきれいだった。"), sv("tack"),
    ja("少し高いけど、週末に何か新しいものを作ってみたいから、思い切って買うことにした。"), sv("bra"), ja("帰りの電車の中で何ページか読んでいたら、もうお腹が空いてきてしまった。"), sv("nu"),
    ja("家に着いたら、まず本を開いて、今夜作れそうな簡単な料理を一つ選んでみよう。"), sv("okej")];
  const shortZh = [zh("我到家了。"), es("hola"), zh("有点累。"), es("bueno"), zh("先吃饭。"), es("chau")];
  const raw = (s) => s.reduce((a, x) => a + x[1].length, 0);
  if (raw(longZh) >= 480 || !box.__valid(longZh, [], { baseTag: "zh-CN" })) bad.push(`normal zh-base beat (${raw(longZh)} raw chars) not valid`);
  if (raw(longJa) >= 480 || !box.__valid(longJa, [], { baseTag: "ja-JP" })) bad.push(`normal ja-base beat (${raw(longJa)} raw chars) not valid`);
  if (box.__valid(shortZh, [], { baseTag: "zh-CN" })) bad.push("short zh-base beat valid");
  // point of view: [baseTag, targetLang, spans]
  // F2b: air #0 / #1 (G5 / NEB4), #3 / #4 (G3 pro-drop / subject-drop) and #5 (G4 / C3 zh openers) are minds the
  // pre-F2 guard blocked (four target-language lines with two casual she / he; one impersonal English "They…" beside
  // four English lines; three 老实说-style openers), so each one fails if its fix is reverted. #6 is the G6 air control.
  const AIR = [
    ["zh-CN", "sv-SE", [zh("我在车站等朋友，顺便看看旁边的小书店。"), sv("Hon säljer tidningar vid dörren."), zh("我想找一本轻松一点的小说路上看。"), sv("Han bär in en låda med böcker."), zh("我觉得今天的风有点大。"), sv("Det luktar kaffe härinne."), sv("Bussen är sen igen.")]],
    ["es-AR", "zh-CN", [es("Estoy buscando un regalo para mi hermana en la feria del domingo."), zh("她在摊位后面包东西。"), es("Quiero algo chiquito que entre en la mochila."), zh("他在旁边吆喝着卖糖葫芦。"), zh("人越来越多了。"), es("Creo que me llevo los aros de plata."), zh("天气真好。")]],
    ["en", "es-AR", [es("Quiero cortarme el pelo antes del viernes."), en("Lucía is sweeping by the mirror."), es("Estoy sentado esperando mi turno con una revista."), en("Lucía hummed along to the radio."), es("Me encanta este olor a champú."), es("Tengo ganas de algo bien corto."), es("Voy a pedir que no me toque el flequillo.")]],
    ["en", "es-AR", [es("Cruzo la plaza con las bolsas pesadas."), en("Morning air is crisp on the corner."), es("Encuentro la parada enseguida."), en("They repaved this whole street last month."), es("Dejo las bolsas en el banco un segundo."), en("Nice shade under the trees."), es("Saco la tarjeta y espero tranquilo."), en("Should be here any minute.")]],
    ["en", "sv-SE", [sv("Tar en omväg förbi parken på vägen hem."), en("Leaves are piling up on the path."), sv("Undrar om kiosken fortfarande är öppen."), en("They painted the benches green."), sv("Hittar en ledig bänk i solen."), en("Quiet evening so far."), en("Getting dark already.")]],
    ["en", "zh-CN", [zh("老实说，我今天一页都没看。"), zh("换句话说，我又在发呆了。"), zh("话说，我的茶早就凉了。"), en("Rain on the window all afternoon."), zh("我还是先泡杯新茶吧。")]],
    ["zh-CN", "en-US", [zh("我在机场排队安检，前面的人好多。"), us("So many people today."), zh("我把电脑和水杯都拿出来放好。"), us("She is checking boarding passes."), zh("希望不要错过登机。")]],
  ];
  const BLOCK = [
    ["sv-SE", "es-AR", [sv("Kvällen var mild och torget fullt av folk."), es("La música sonaba fuerte."), sv("Hon dansade med sin bror nära fontänen."), sv("Han snurrade henne två gånger och skrattade."), es("Ella aplaudió al final."), sv("Sedan gick de hem längs ån.")]],
    ["es-AR", "en-US", [es("El andén estaba casi vacío a esa hora."), us("She sat on the bench with a paper cup."), es("El tren se demoraba otra vez."), us("He paced up and down the platform."), es("Las luces del túnel parpadeaban."), us("She finally stood up and walked away.")]],
    ["zh-CN", "en-US", [zh("小镇的集市一大早就热闹起来了。"), us("They set up the fruit stall by six."), zh("街上飘着炸油条的香味。"), us("They sold out of peaches before noon."), zh("中午太阳很大。"), us("They packed up and drove home.")]],
    ["en", "sv-SE", [sv("Jag har glömt nyckeln igen."), en("Hugo leans on the doorbell twice."), en("Maja opens the door in her socks."), sv("Jag trodde du hade den."), en("Hugo shrugs and steps inside."), sv("Jag sätter på kaffe.")]],
    ["en", "zh-CN", [en("The tea house was almost empty that afternoon."), zh("老板娘笑着说，今天的龙井刚到。"), zh("她说：我要一壶，再来一碟瓜子。"), zh("他问，你们还有包间吗？"), en("The kettle kept whistling.")]],
    ["en", "es-AR", [es("El kiosco de la esquina abría a las siete."), es("Gonzalo entró con el perro y el diario."), es("Él compró cigarrillos y un alfajor."), es("Dijo algo del partido y se fue."), es("Ella cerró la caja y suspiró.")]],
    // F2b precision locks: third-person stories whose subject-dropped sentences are third person (sv sig, sv "-r"
    // names, es 3sg preterites, es "-o del" nouns) are not read as a dropped-subject mind
    ["en", "sv-SE", [sv("Hon klev in från regnet med en blöt kasse."), sv("Vände sig om vid dörren."), sv("Satte sig närmast fönstret."), sv("Han ställde två koppar på bordet."), sv("Lutade sig mot disken och väntade."), en("The cafe was quiet that evening.")]],
    ["en", "sv-SE", [sv("Det blåste hårt över torget."), sv("Gunnar en bit bort vid bryggan."), sv("Han bar en låda mot bilen."), sv("Walter inte långt efter."), sv("Hon vinkade från bron."), sv("Viktor om hörnet med cykeln.")]],
    ["en", "es-AR", [es("El andén estaba casi vacío."), es("Hubo un silencio largo antes del tren."), es("Detuvo el paso frente al cartel."), es("Mantuvo la mirada en el reloj."), es("Obtuvo un boleto en la ventanilla."), es("Él la miró desde el banco."), es("Ella guardó el boleto y subió.")]],
    ["en", "es-AR", [es("Viento del sur toda la tarde."), es("Ruido del tráfico detrás del vidrio."), es("Humo del puerto sobre los techos."), es("Ella cerró la persiana del negocio."), es("Él contó la plata de la caja."), en("Nobody else came in.")]],
  ];
  AIR.forEach(([b, t, s], i) => { const p = box.__pov(s, b, t); if (p) bad.push(`air #${i} (${b}->${t}) got ${p}`); });
  BLOCK.forEach(([b, t, s], i) => { if (!box.__pov(s, b, t)) bad.push(`block #${i} (${b}->${t}) aired`); });
  // English target heard in natural form; a different or missing target is not
  const said = (p, t) => box.__said([es("Estoy en la fila."), us(t)], p, "en-US", null);
  [["I will be there soon", "I'll be there soon."], ["they are closed today", "They're closed today."], ["a window seat", "The window seat, please."], ["I do not mind", "I don't mind at all."]]
    .forEach(([p, t], i) => { if (!said(p, t)) bad.push(`en target hit #${i} missed`); });
  [["I do not mind", "I mind the noise."], ["two tickets", "One ticket, please."], ["a window seat", "Can I sit here?"]]
    .forEach(([p, t], i) => { if (said(p, t)) bad.push(`en target miss #${i} counted as said`); });
  // F2b: the spokenCharUnits CJK class is written in printable-ASCII escapes, so an editor or sanitizer cannot drop
  // its two unassigned endpoints (U+3040, U+D7AF); the ranges stay hiragana..katakana, CJK Ext-A..Unified, hangul
  const scu = html.match(/function spokenCharUnits\(txt\) \{\n([\s\S]*?)\n      \}/);
  const cjkLine = scu ? scu[1].split("\n").find((l) => l.includes("const cjk")) : null;
  const cps = cjkLine ? [...cjkLine.matchAll(/\\u([0-9a-fA-F]{4})/g)].map((m) => m[1].toLowerCase()).join(" ") : "";
  if (!cjkLine || !/^[\x20-\x7e]+$/.test(cjkLine) || cps !== "3040 30ff 3400 9fff ac00 d7af") bad.push(`spokenCharUnits CJK line not printable-ASCII escapes (${cjkLine ? "got " + cps : "not found"})`);
  assert(bad.length === 0, bad.join(" | "));
});

// ── 41k. v49-alive cs7 R1/R2: the stored bookshop meander scene is retired, and every ground frame that no
// opening pool and no SCENE_FRAMES key can reach is marked retired (CEO Dec 9: no bookshop scene in runtime
// code or stored prose). Static only. Positive controls (an injected bookstore scene / an unmarked orphan
// frame) must be detected, so neither half can pass vacuously.
const v41kA1 = await import("./story-anchor-a1.js");
check("41k. Stored bookshop meander scene retired (no book(store|shop) scene id, pack key, next[], drift target or skeleton-key map key); every unreachable ground frame is marked retired", () => {
  const BOOK = /book(?:store|shop)/i;
  const sceneHits = (scenes, packs, byId, skSrc) => {
    const out = [];
    for (const sc of scenes) {
      if (BOOK.test(sc.id)) out.push(`SCENES id ${sc.id}`);
      for (const n of sc.next || []) if (BOOK.test(n)) out.push(`${sc.id}.next ${n}`);
      (sc.exitDrifts || []).forEach((d, i) => { if (d && BOOK.test(String(d.next || ""))) out.push(`${sc.id}.exitDrifts[${i}].next ${d.next}`); });
      if (sc.lingerDrift && BOOK.test(String(sc.lingerDrift.next || ""))) out.push(`${sc.id}.lingerDrift.next`);
    }
    for (const lang of Object.keys(packs)) for (const k of Object.keys(packs[lang])) if (BOOK.test(k)) out.push(`PACKS.${lang} key ${k}`);
    if (byId["rainy-bookstore"] !== undefined) out.push("BY_ID[rainy-bookstore] defined");
    // skeleton-key.js maps are module-private: any whole kebab-case string literal naming a bookstore/bookshop
    // (a scene-id key or Set/array member) counts. Prose strings carry spaces and are not scene ids.
    for (const m of skSrc.matchAll(/["']([a-z0-9]+(?:-[a-z0-9]+)+)["']/g)) if (BOOK.test(m[1])) out.push(`skeleton-key.js literal ${m[1]}`);
    return out;
  };
  const ms = sandbox.LS_MEANDER_SCENES;
  const ctlScene = { id: "rainy-bookstore", next: [], exitDrifts: [] };
  assert(sceneHits([...ms.SCENES, ctlScene], { ...ms.PACKS, xx: { "rainy-bookstore": {} } }, { ...ms.BY_ID, "rainy-bookstore": ctlScene }, '{ "rainy-bookstore": 1 }').length >= 4, "vacuous 41k scene detector: injected bookstore scene not detected");
  const hits = sceneHits(ms.SCENES, ms.PACKS, ms.BY_ID, skeletonSrc);
  assert(hits.length === 0, `stored bookshop scene still wired: ${hits.slice(0, 8).join(" | ")}`);
  // R2: reachable = an opening-pool id (module pool; Check 40 pins the inline mirror to it) or a SCENE_FRAMES key
  // (frameForDirective maps spaces to "-"). Every other ground frame must carry `retired`.
  const reach = new Set([
    ...Object.values(openerMod.OPENING_SETTINGS_BY_LANG).flat().map((o) => o.id),
    ...Object.keys(v41kA1.SCENE_FRAMES).map((k) => k.replace(/\s+/g, "-")),
  ]);
  const unmarked = (frames) => Object.keys(frames).filter((id) => !reach.has(id) && !frames[id].retired);
  assert(unmarked({ ...groundTerms.frames, "fixture-orphan-ctl": { kind: "canned" } }).includes("fixture-orphan-ctl"), "vacuous 41k frame detector: injected unmarked orphan not detected");
  const um = unmarked(groundTerms.frames);
  assert(um.length === 0, `unreachable ground frame(s) not marked retired: ${um.join(", ")}`);
  const missing = [...reach].filter((id) => !groundTerms.frames[id]);
  assert(missing.length === 0, `reachable frame id(s) with no ground frame: ${missing.slice(0, 8).join(", ")}`);
});

// ── 41n. v49-alive (CEO Dec 9 "no percent steps"): no percent, share-table, share-gate, floor, band->share or curve
// literal in any runtime-loaded JS (every index.html <script> + the ES-module graph it reaches). Comments are not
// literals: only comments that START a line are blanked, so code is never hidden. Replaces 41c's single pattern.
const v41nPatterns = [
  ["percent-of-mix", /~?\d+(?:\.\d+)?(?:\s?[–-]\s?\d+(?:\.\d+)?)?\s?%\s*(?:of\s+(?:the\s+)?(?:passage|stretch|beat|words?)\b|\(?\$\{L[12]\}|\bL[12]\b|target|English|share|floor)/],
  ["mix-percent", /(?:\$\{L[12]\}|\bL[12]\b|\bshare|\bfloor|\btarget)\W{0,3}(?:of|at|above|below|>=?|<=?)?\s*~?\d+(?:\.\d+)?\s?%/i],
  ["percent-math", /\b(?:\w*[Ss]hare|percent\w*|\w*[Pp]ercent)\s*\*\s*100\b|keeping at least \$\{Math\.round/],
  ["share-table", /\b(?:want|target|min|max)?[Ss]hare\s*:\s*(?:[^,;}\n]*\?\s*)?0?\.\d+/],
  ["share-gate", /\b(?:want|target|min|max)?[Ss]hare\s*(?:[<>]=?|===?)\s*0?\.\d+|\b0?\.\d+\s*[<>]=?\s*(?:want|target|min|max)?[Ss]hare\b/],
  ["floor", /\b(?:share|percent\w*|pct|L2|target[- ]language)\s+floor\b|\bfloor\s+(?:of|at)\s+~?\d+\s?%|\d+\s?%\s+floor\b/i],
  ["band-share", /\bv38BandToVoice16Mode\b|\bwantShare\b|\bband\w*To\w*(?:Share|Pct|Percent)\b/],
  ["curve", /\b0?\.0?4\s*,\s*0?\.12\s*,\s*0?\.32\b|\b4\s*[,/]\s*12\s*[,/]\s*32\s*[,/]\s*48\b|\b0?\.08\b[^\n]{0,40}\b0?\.22\b[\s\S]{0,120}?\b0?\.42\b[^\n]{0,40}\b0?\.58\b/],
];
const v41nCode = (src) => src.replace(/^[ \t]*\/\*[\s\S]*?\*\//gm, (m) => m.replace(/[^\n]/g, " ")).replace(/^[ \t]*\/\/.*$/gm, "");
const v41nHits = (name, src) => { const code = v41nCode(src); const out = [];
  for (const [id, rx] of v41nPatterns) { const g = new RegExp(rx.source, rx.flags + "g"); let m;
    while ((m = g.exec(code))) out.push(`${name}:${code.slice(0, m.index).split("\n").length} ${id} «${m[0].slice(0, 40)}»`); }
  return out; };
check("41n. No percent, share-table, share-gate, floor, band->share or curve literal in any runtime-loaded JS (index.html scripts + the ES-module graph they import)", () => {
  const seen = [], q = [], imp = /(?:\bfrom|\bimport)\s*\(?\s*["']\.\/([^"'?]+\.m?js)/g;
  for (const m of html.matchAll(/<script\b[^>]*\bsrc=["'](?:\.\/)?([^"'?]+\.m?js)/g)) q.push(m[1]);
  const inline = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)].filter((m) => !/\bsrc=/.test(m[1])).map((m, i) => [`${htmlFile}#inline${i + 1}`, m[2]]);
  for (const [, s] of inline) for (const i of s.matchAll(imp)) q.push(i[1]);
  while (q.length) { const f = q.shift(); if (seen.includes(f)) continue; seen.push(f); for (const i of read(f).matchAll(imp)) q.push(i[1]); }
  for (const f of [...REQUIRED_SCRIPTS.map((s) => s.split("?")[0]), "story-anchor-app.js", "story-anchor-a1.js", "story-anchor-narrator.js", "voice16-prompt-v169.js"])
    assert(seen.includes(f), `vacuous 41n: runtime file ${f} not reached from ${htmlFile}`);
  assert(inline.length >= 2, `vacuous 41n: expected the inline module + inline app script, got ${inline.length}`);
  console.log(`    41n covered ${inline.length} inline scripts + ${seen.length} JS files: ${seen.join(", ")}; patterns: ${v41nPatterns.map((p) => p[0]).join(", ")}`);
  for (const [id, fx] of [["percent-of-mix", "`write ~40% of the stretch`"], ["mix-percent", "`keep L2 at 30%`"], ["percent-math", "Math.round(wantShare * 100)"],
    ["share-table", "({ share: n ? 0.3 : 0.5 })"], ["share-gate", "if (share >= 0.25) x();"], ["floor", "`the share floor`"], ["band-share", "o.wantShare"], ["curve", "[0.04, 0.12, 0.32]"]])
    assert(v41nHits("fx", fx).some((h) => h.includes(` ${id} `)), `vacuous 41n pattern ${id}: fixture not caught`);
  assert(v41nHits("fx", "// share >= 0.25 is gone\n  /* 40% of the stretch */").length === 0, "41n must not read line-start comments as literals");
  assert(v41nHits("fx", 'bar.style.width = `${(pct * 100).toFixed(1)}%`; `<prosody rate="-5%">`').length === 0, "41n must not flag playback-progress or prosody percents");
  const hits = [...inline.flatMap(([n, s]) => v41nHits(n, s)), ...seen.flatMap((f) => v41nHits(f, read(f)))];
  assert(hits.length === 0, `${hits.length} percent/share/floor/band/curve literal(s) in runtime JS: ${hits.slice(0, 8).join("; ")}`);
});

// ── 41o. v49 G9 P2 #12-13 non-English-base runtime fixes (audit NEB6 / NEB7 on d7798b3a). Runs the real extracted
// code: normLoc keeps a regional base's own turns; the boot prune judges each saved bucket against its own base;
// an English ⟦aside⟧ is spoken under English, never under a non-English base; a queued topic records its base and
// restores only under it. Fixtures are worker-written test data (never runtime text, never the CEO specimen).
check("41o. v49 non-English base: regional base spans survive normLoc, boot prune uses each bucket's base, English asides speak English, queue items keep their base", () => {
  // (a) normLoc — extracted from callLiveChapterLlm, closed over a test VOICE_PAIRS and the beat's tags
  const nl = html.match(/\n(        function normLoc\(raw\) \{[\s\S]*?\n        \})\n/);
  assert(nl, "could not extract normLoc");
  const nlBox = { String, Object };
  vm.createContext(nlBox);
  vm.runInContext(`this.__mk = (VOICE_PAIRS, baseTag, forLang, isThreeLang, forBridge) => { ${nl[1]}\n return normLoc; };`, nlBox);
  const VP = { "es-AR": 1, "es-MX": 1, "es-ES": 1, "en-US": 1, "sv-SE": 1, "zh-CN": 1 };
  const NL = [
    // [baseTag, forLang, raw, expected]
    ["es-MX", "en-US", "es", "es-MX"], ["es-MX", "en-US", "es-MX", "es-MX"], ["es-MX", "en-US", "es-ES", "es-MX"], ["es-MX", "en-US", "en", "en-US"],
    ["es-MX", "es-AR", "es-MX", "es-MX"], ["es-MX", "es-AR", "es-AR", "es-AR"], ["es-MX", "es-AR", "es", "es-AR"],
    ["es-AR", "zh-CN", "es", "es-AR"], ["es-AR", "zh-CN", "zh", "zh-CN"],
    ["en", "es-AR", "es", "es-AR"], ["en", "es-AR", "en-GB", "en"], ["en", "zh-CN", "sv", "sv-SE"],
  ];
  const nlBad = NL.filter(([b, t, r, x]) => nlBox.__mk(VP, b, t, false, "none")(r) !== x)
    .map(([b, t, r, x]) => `${b}->${t} "${r}" gave ${nlBox.__mk(VP, b, t, false, "none")(r)} (want ${x})`);

  // (b) pruneTinySavedChapters — the real boot IIFE over two buckets; records the base each check is given
  const pr = html.match(/(\(function pruneTinySavedChapters\(\) \{[\s\S]*?\n      \}\)\(\);)/);
  assert(pr, "could not extract pruneTinySavedChapters");
  const seen = {};
  const track = (lv, b) => { seen[lv.__bk] = seen[lv.__bk] || new Set(); seen[lv.__bk].add(b); return false; };
  const mkCh = (bk) => { const lv0 = Array.from({ length: 6 }, () => ["x", "y"]); lv0.__bk = bk; return { tracks: [{ levels: { 0: lv0 } }] }; };
  const prBox = {
    Object, Array, Set,
    savedCustomChapters: { "es-AR>en-US|0": [mkCh("es-AR>en-US|0")], "zh-CN>es-AR+sv-SE|2": [mkCh("zh-CN>es-AR+sv-SE|2")], "es-AR|1": [mkCh("es-AR|1")] },
    totalSpanChars: () => 999, isPingPongTranslation: track, hasLessonCliche: track, partsTooSimilar: () => false,
    saveJson: () => {}, CUSTOM_CH_KEY: "k",
  };
  vm.createContext(prBox);
  vm.runInContext(pr[1], prBox);
  const want = { "es-AR>en-US|0": "es-AR", "zh-CN>es-AR+sv-SE|2": "zh-CN", "es-AR|1": "en" };
  const prBad = Object.entries(want).filter(([bk, b]) => !seen[bk] || seen[bk].size !== 1 || !seen[bk].has(b))
    .map(([bk, b]) => `${bk} judged with ${seen[bk] ? [...seen[bk]].join("/") : "nothing"} (want ${b})`);
  const keptAll = Object.values(prBox.savedCustomChapters).every((a) => a.length === 1);

  // (c) buildSingleVoiceSsml — where an English ⟦aside⟧ inside a target span is spoken
  const voiceConsts = html.match(/(const COMPANION_OMNI_VOICES[\s\S]*?const COMPANION_SAFE_FALLBACK_VOICES[\s\S]*?;)/);
  const ssmlBlock = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
  const buildBlock = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
  assert(voiceConsts && ssmlBlock && buildBlock, "could not extract buildSingleVoiceSsml + voice tables");
  const sBox = { Set, Map, Array, Object, String, Number, Boolean, RegExp, Math, JSON };
  sBox.window = sBox; sBox.globalThis = sBox;
  vm.createContext(sBox);
  vm.runInContext(read("speak-feed-es-ar.js"), sBox, { filename: "speak-feed-es-ar.js" });
  Object.assign(sBox, {
    voicePair: "pair-f",
    voiceSpecFor: () => ({ f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" }),
    xmlEsc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
  });
  vm.runInContext(voiceConsts[1] + "\n" + ssmlBlock[1] + "\n" + buildBlock[1], sBox);
  const asideLang = (base, tgt, spans) => {
    sBox.baseLang = base; sBox.lang = tgt;
    const ssml = sBox.buildSingleVoiceSsml(spans, true, false);
    const m = ssml.match(/<lang xml:lang="([^"]+)">[^<]*\bthat suits me\b/);
    return m ? m[1] : `none:${ssml.slice(0, 160)}`;
  };
  const SS = [
    // [base, target, spans, expected xml:lang of the aside]
    ["es-AR", "en-US", [["es-AR", "Pido algo para tomar."], ["en-US", "A tea ⟦that suits me⟧ please."]], "en-US"],
    ["es-AR", "zh-CN", [["es-AR", "Pido algo para tomar."], ["zh-CN", "一杯茶 ⟦that suits me⟧ 谢谢。"]], "en-US"],
    ["en-US", "es-AR", [["en", "I order something."], ["es-AR", "Un té ⟦that suits me⟧ por favor."]], "en-US"],
  ];
  const ssBad = SS.map(([b, t, s, x]) => [b, t, asideLang(b, t, s), x]).filter((r) => r[2] !== r[3])
    .map(([b, t, got, x]) => `${b}->${t} aside under ${got} (want ${x})`);

  // (d) queue — enqueueCustomTopic records the base; processQueueItem stamps the base it generated under;
  //     the ready-item restore is keyed and guarded by that base
  const eq = html.match(/(function enqueueCustomTopic\(topicText\) \{[\s\S]*?\n      \})/);
  assert(eq, "could not extract enqueueCustomTopic");
  const qBox = {
    Math, Date, String, Number, upcomingQueue: [], baseLang: "es-AR", lang: "en-US", bridgeLang: "none", profIdx: 1, bridgeMix: 0, profByLang: {},
    effectiveStartIdx: () => 1, profTier: () => ({ code: "A2" }), isSecondTargetActive: () => false,
    saveQueue: () => {}, renderHistory: () => {}, processQueueItem: () => {}, $: () => ({ value: "" }),
  };
  vm.createContext(qBox);
  vm.runInContext(eq[1] + "\nenqueueCustomTopic('a walk');", qBox);
  const qi = qBox.upcomingQueue[0];
  const pq = html.match(/(async function processQueueItem\(qId\) \{[\s\S]*?\n      \})/);
  const qStamp = Boolean(pq && /const genBase = baseLang;/.test(pq[1]) && /item\.baseLang = genBase;/.test(pq[1]));
  const qGuard = /const qBaseOk = !q\.baseLang \|\| q\.baseLang === baseLang;\s*\n\s*if \(idx < 0 && qBaseOk\) \{\s*\n\s*const targetBk = bandKey\(q\.lang, [^\n]*, q\.baseLang \|\| baseLang\);/.test(html);
  const qBad = [
    !(qi && qi.baseLang === "es-AR") && `queue item baseLang=${qi && qi.baseLang}`,
    !qStamp && "processQueueItem does not stamp the generated base",
    !qGuard && "ready-item restore is not keyed/guarded by q.baseLang",
  ].filter(Boolean);

  assert(nlBad.length === 0 && prBad.length === 0 && keptAll && ssBad.length === 0 && qBad.length === 0,
    `normLoc ${nlBad.length}/${NL.length}: ${nlBad.join(" | ") || "-"} ; prune ${prBad.length}/3: ${prBad.join(" | ") || "-"}${keptAll ? "" : " (a stubbed-valid chapter was purged)"} ; SSML aside ${ssBad.length}/${SS.length}: ${ssBad.join(" | ") || "-"} ; queue ${qBad.length}/3: ${qBad.join(" | ") || "-"}`);
});

// ── 41p. v50 ear fixes (Ryan v49 verdict): Live never airs stored scaffold/Standard prose, a new version
// purges generated text, a new session opens a fresh scene with no persisted thread in the packet, the
// learner record packet is whole, and sustained full-sentence alternation is a draft fault (structure only).
check("41p. v50 ear fixes: no stored prose in Live (gate, skip, guard origin, cached audio), version purge keeps topics, fresh session scene + no resume prose, whole record packet, sentence-alternation draft fault", () => {
  const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  const fn = (name) => (inline.match(new RegExp(`\\n      (?:async )?function ${name}\\([\\s\\S]*?\\n      \\}\\n`)) || [])[0] || "";
  // (a) pure: version purge + active-anchor clear, extracted and run
  const box = { Object, Array, Number, String };
  vm.createContext(box);
  vm.runInContext(`${fn("purgeGeneratedOnVersionChange")}\n${fn("clearActiveAnchorScenes")}`, box);
  const q = [
    { id: "a", topic: "the market", status: "ready", chapterId: "old", chapterNum: 3, generatedTitle: "Old" },
    { id: "b", topic: "rain", status: "generating", chapterId: "old2" },
    { id: "c", topic: "buses", status: "queued" },
  ];
  const same = box.purgeGeneratedOnVersionChange(50, 50, q);
  const changed = box.purgeGeneratedOnVersionChange(null, 50, q);
  assert(!same.changed && same.queue === q, "same version must purge nothing");
  assert(changed.changed && changed.queue[0].topic === "the market" && changed.queue[0].chapterId === null
    && changed.queue[0].generatedTitle === null && changed.queue[0].status === "error"
    && changed.queue[1].chapterId === null && changed.queue[2].status === "queued",
    `version change must drop generated chapters and keep topics: ${JSON.stringify(changed.queue)}`);
  const cleared = box.clearActiveAnchorScenes({ "es-AR": { v: 1, lang: "es-AR", frameId: "x", sceneState: { a: 1 }, updatedAt: "t", beatCount: 4, directive: "d", lead: { name: "n" }, lastLine: "old", openingHistory: ["x"] } });
  assert(cleared["es-AR"].sceneState === null && cleared["es-AR"].frameId === null && cleared["es-AR"].lastLine === ""
    && cleared["es-AR"].openingHistory.join() === "x", "a new session must clear the active scene and keep openingHistory");
  assert(/savedCustomChapters = \{\};/.test(inline) && /saveJson\(APP_VERSION_KEY, APP_VERSION\)/.test(inline), "version change must drop saved custom chapters and stamp the version");
  // (b) no stored prose in Live, every path; v51: none when AI is missing/off either (41q)
  const call = fn("callLiveChapterLlm"), guard = fn("guardLiveAiBeatBeforeSpeak"), deckFn = fn("chaptersForBand");
  const ensure = fn("ensureNextChapterExists"), adv = fn("advanceNextTrackStep"), pc = fn("playCurrent");
  assert(call && guard && deckFn && ensure && adv && pc, "could not extract the v50 Live paths");
  assert(!/compileCompanionBeat|compileScaffoldForBand/.test(call) && /new Error\("live-ai-skip"\)/.test(call), "callLiveChapterLlm must skip, never compose scaffold");
  assert(!/compileScaffoldForBand/.test(guard) && /cls: "origin"/.test(guard), "the air guard must fault non-Live origin and install no scaffold");
  assert(/buildLiveAiGateChapter\(l, pIdx\)/.test(deckFn) && !/compileScaffoldForBand/.test(deckFn),
    "v51: the deck starts on a gate in every state; no stored beat 0");
  assert(/if \(hasLiveAiConfigured\(\)\) return \{ aiReason: failureReason \};/.test(ensure) && !/compileScaffoldForBand/.test(ensure),
    "v51: ensureNext makes a Live beat or none; stored prose is never next");
  assert(/chIdx === fromIdx && hasLiveAiConfigured\(\)\) \{/.test(adv) && /liveSkipScheduleOrStop\("next", chIdx, nextReason\)/.test(adv), "a missing next Live beat retries the slot in any base");
  assert(/liveSkipEvictBlockedSlot\(chIdx, reason\)\) liveSkipStop/.test(pc) && !/aiFallbackReason = "live-ai-unavailable"/.test(pc), "a failed upgrade must evict/stop, never air the queued beat");
  assert(/\(!hasLiveAiConfigured\(\) \|\| nextCh\?\.isAi\) \? blobCache\.get\(ckNext\) : null/.test(inline), "cached audio must not bypass the Live origin rule");
  assert(/!hasLiveAiConfigured\(\) && !requiresLiveAiForCurrentMode\(\) && window\.LS_SCAFFOLD_ENGINE/.test(inline), "Simpler must not compile scaffold in a Live session");
  // (c) packet: no persisted thread/scene, heard-only continuity, whole record, complete-thought steering
  assert(!/hasResume|narratorOpenThread|You were here before/.test(inline), "no persisted resume thread may reach the Live packet");
  assert(/const liveContinue = String\(lastThought \|\| ""\)/.test(call) && /const livePlace = liveScene\.place \|\| ""/.test(call), "continuation is the heard thought only; place is this session's scene only");
  assert((inline.match(/collectRollingMemory\(.*?, true\)/g) || []).length >= 5, "every Live caller must build continuity from beats heard this session");
  const km = Number((inline.match(/const LIVE_KNOWN_MAX = (\d+);/) || [])[1]);
  const fm = Number((inline.match(/const LIVE_FAMILIAR_MAX = (\d+);/) || [])[1]);
  assert(km >= 128 && fm >= 24, `record packet too small: known ${km}, met ${fm}`);
  // v58: short brief (checklist/cadence/skeleton retired; 41x executes the packet)
  for (const phrase of ["one concrete place, one simple want", "hesitations and self-corrections are welcome",
    "with the ordinary words around it", "do not take turns with whole alternating",
    "A turn is one language span, not a sentence"]) {
    assert(call.includes(phrase), `writer brief missing: ${phrase}`);
  }
  assert(!/complete, grammatical|next sentence picks the mix|let each come up|targetMissing/.test(call),
    "v58: completeness/cadence/forced-target must stay gone");
  // (d) alternation detector: sustained full sentences trip it; phrase switching, reactions and same-language runs do not
  const vBox = extractValidatorBox();
  const en = (t) => ["en", t], es = (t, i) => (i ? ["es-AR", t, { inline: true }] : ["es-AR", t]);
  const alt = [en("I walk past the corner and check the time again."), es("El colectivo viene lleno y no para acá."), en("I decide to keep walking toward the next stop."), es("La vereda está mojada y camino con cuidado."), en("I think about the coffee I wanted this morning."), es("Ya casi llego y busco las llaves.")];
  assert(vBox.hasSustainedSentenceAlternation(alt, "en"), "six alternating full sentences must trip the alternation fault");
  assert(vBox.hasSustainedSentenceAlternation(alt.slice(0, 5), "en"), "v55: five finished sentences taking turns must trip it (the six-span bar aired Ryan\u2019s v54 triad)");
  const alive = [en("I am walking past the corner,"), es("la vereda mojada", true), en("and I keep thinking about coffee."), es("Dale."), en("I check the time and hurry a little."), es("Ya casi llego a la esquina."), es("Busco las llaves en el bolsillo."), en("There they are, finally, in the other pocket.")];
  assert(!vBox.hasSustainedSentenceAlternation(alive, "en"), "phrase-level switching must not trip the alternation fault");
  assert(/fault === "alternation"/.test(call) && /hasSustainedSentenceAlternation\(spans, bt\)\) return "alternation"/.test(inline), "the alternation fault must reach the correction loop");
});

// ── 41q. v51 (Ryan v50 screenshot: AI Off, stored cliché under Live labels): the synthetic boot-state
// suite runs the real gate/deck/cloud-health/gate-tap/packet functions — no credentials, Worker without
// an LLM, late health, BYOK, explicit off, every mode, catalog situations and fragments.
const V51 = await (async () => {
  try { await import("./tools/v51-ai-gate.test.mjs"); return null; }
  catch (err) { return String(err && err.stack || err); }
})();
check("41q. v51 AI gate + packet: stored prose never the stream, credentials auto-on (boot + late health), explicit off respected, one-tap Connect/Turn on, no Live labels, coherent situation only, no day/time stamp", () => {
  assert(!V51, `v51 synthetic suite failed: ${V51}`);
});

// ── 41r. v52 UI strip (Neon ruling; v51 gate policy wins): main is language/AI/speed/Setup, honest
// banner, vocab at top (6, just-heard first), transcript + hairline, sticky Play/Simpler; everything
// else in the Setup overlay, nothing deleted. Real render functions in a VM + DOM/CSS assertions.
const V52 = await (async () => {
  try { await import("./tools/v52-ui-strip.test.mjs"); return null; }
  catch (err) { return String(err && err.stack || err); }
})();
check("41r. v52 UI strip: one phone screen, honest AI banner (off/missing plays nothing), vocab top capped 6 just-heard first, Setup overlay keeps topic/queue/history/costs/account", () => {
  assert(!V52, `v52 synthetic suite failed: ${V52}`);
});

// ── 41s. v53 Connecting fix (Ryan Dec 10 screenshot: v52 sat on "Connecting…" over a live Play
// button): every network wait bounded (health, key verify, LLM call, one 80 s Play episode incl.
// corrections and silent retries), in-progress derived at render, clean Retry, main-screen version
// label, speak-step guard holes closed. Real functions in VMs with short injected timeouts.
const V53 = await (async () => {
  try { await import("./tools/v53-connecting.test.mjs"); return null; }
  catch (err) { return String(err && err.stack || err); }
})();
check("41s. v53 Connecting fix: no indefinite Connecting (bounded health/verify/LLM/Play episode, disabled in-progress, clean Retry, no raw HTTP or stored prose), main-screen version label from APP_VERSION, Simpler/AI-off speak-step guard holes closed", () => {
  assert(!V53, `v53 synthetic suite failed: ${V53}`);
});

// ── 41t. v54 TTS timeout (the v53 caveat): voice synthesis bounded — one call 45 s, one beat
// (all batches + voice fallbacks) 60 s, a vocab phrase 15 s — clean Retry in plain words, silent
// prefetch failure, Pause wins. Real functions in a VM with short injected timeouts.
const V54 = await (async () => {
  try { await import("./tools/v54-tts-timeout.test.mjs"); return null; }
  catch (err) { return String(err && err.stack || err); }
})();
check("41t. v54 TTS timeout: no indefinite Synthesizing (45 s call inside one 60 s beat job incl. fallbacks, 15 s vocab; Worker/Azure/OpenAI, body hang included), clean Retry with no raw HTTP or stored prose, cache/dedupe/prefetch/Pause intact, version label parity", () => {
  assert(!V54, `v54 synthetic suite failed: ${V54}`);
});

// ── 41u. v55 no ping-pong (Ryan's real v54 verdict, Dec 10 2026: "just alternating sentences"):
// the packet/span contract no longer sorts thoughts by language, finished sentences are rebuilt
// across spans (inline flag ignored) and a triad either way round faults on the draft AND at the
// speak step, legitimate mixed/advanced/beginner/dialogue/zh/sv/non-English-base beats air, and a
// failed correction blocks instead of airing the bad draft. Synthetic only, fixture shape only.
const V55 = await (async () => {
  try { await import("./tools/v55-no-pingpong.test.mjs"); return null; }
  catch (err) { return String(err && err.stack || err); }
})();
check("41u. v55 no ping-pong: intra-sentence packet + span contract, sentence-shape triad fault on draft and air (inline/short-reset/multi-sentence included), mixed/advanced/beginner/dialogue/zh/sv/non-English-base air, failed correction blocks, no percent, label v55", () => {
  assert(!V55, `v55 synthetic suite failed: ${V55}`);
});

// ── 41v. v56 AI error reason (Ryan's desktop v55 screenshot: generic "AI Error", no beat): the
// safe cause computed at generation travels through beat 0 / next / upgrade / air guard into the
// retry banner (plain words + numeric code only, never a key/body/stack); stale errors clear,
// refused key/model stops promptly, 402/429 cooldown keeps its reason, unusable/truncated JSON
// gets one shorter retry, corrections see the bounded rejected draft in memory only, empty
// targets widen once then stop before a paid call, detector unchanged. Synthetic only.
const V56 = await (async () => {
  try { await import("./tools/v56-ai-error.test.mjs"); return null; }
  catch (err) { return String(err && err.stack || err); }
})();
check("41v. v56 AI error reason: precise safe banner on every path (key/credits/rate/model/provider/network/timeout/unusable/draft/target), stale clear, prompt non-retryable stop, cooldown reason, one shorter-JSON retry, draft-aware correction, no-target preflight, triad still blocked", () => {
  assert(!V56, `v56 synthetic suite failed: ${V56}`);
});

// ── 41w. v57 scaffold hotfix (GV56 audit, Dec 10 2026): v56's widen-once edit typo'd the
// picker guard to window.LS_SCAFF_ENGINE, throwing TypeError on every Live generation before
// any AI call. The real scaffold scripts load and the real pickFreshForCompanion executes
// (red on v56), widen-once runs, and neither ensureNextChapterExists caller treats the
// truthy {aiReason} failure as success. Synthetic only.
const V57 = await (async () => {
  try { await import("./tools/v57-scaffold-hotfix.test.mjs"); return null; }
  catch (err) { return String(err && err.stack || err); }
})();
check("41w. v57 scaffold hotfix: real engine + real picker execute without throw, widen-once bounded, no typo'd global, {aiReason} callers re-check queue, version parity", () => {
  assert(!V57, `v57 synthetic suite failed: ${V57}`);
});

// ── 41x. v58 alive sample (GALV 3 blocking, Ryan "Sample?" Dec 10): short writer brief executed,
// no target regeneration/air bar (unspoken pruned), no cadence/skeleton, ellipsis hesitation airs,
// v54 triad still faults, scaffold guard executes. Synthetic only.
const V58 = await (async () => {
  try { await import("./tools/v58-alive-sample.test.mjs"); return null; }
  catch (err) { return String(err && err.stack || err); }
})();
check("41x. v58 alive sample: short brief, quiet skippable targets, no target regen/air fault, no cadence/skeleton/percent, triad kept, stored prose never Live", () => {
  assert(!V58, `v58 synthetic suite failed: ${V58}`);
});

// ── 43. v46 T2a slot-fill agreement lint gate (spec r2 §4, T2a-C1..C4) ─────────────────────
// Numbered 43 per spec r2 H-1 (42/44/45 land with T1/T3a). Static only: zero app behaviour change.
const SFL = await import("./tools/slot-fill-lint.mjs");
check("43. Slot-fill agreement lint: classes A/B/C/D at or under baseline, no new hits (T2a/T2b)", () => {
  const bl = JSON.parse(read("tools/slot-fill-baseline.json"));
  assert(bl.lintVersion === SFL.LINT_VERSION, `baseline lintVersion ${bl.lintVersion} != lint ${SFL.LINT_VERSION}`);
  const lint = SFL.lintSlotFill(sandbox.LS_MEANDER_SCENES.SCENES, sandbox.LS_MEANDER_SCENES.PACKS, { cScope: bl.cScope });
  // Positive controls (H-5 / T2a-A2): one synthetic hit per class must be detected.
  const ctl = SFL.syntheticControls();
  const cl = SFL.lintSlotFill(ctl.scenes, ctl.packs, { cScope: bl.cScope });
  for (const c of SFL.CALIBRATED_CLASSES) assert(cl[c].length > 0, `vacuous class ${c} detector: synthetic control not detected`);
  const known = new Map((bl.hits || []).map((h) => [`${h.id}#${h.class}`, h]));
  const now = new Set();
  for (const c of [...SFL.CALIBRATED_CLASSES, ...SFL.REPORT_CLASSES]) for (const h of lint[c]) now.add(`${h.id}#${c}`);
  const fresh = [...now].filter((k) => !known.has(k));
  assert(fresh.length === 0, `new slot-fill hit(s) not in baseline: ${fresh.slice(0, 8).join(", ")}${fresh.length > 8 ? " …" : ""}`);
  const back = [...known.values()].filter((h) => h.fixed === true && now.has(`${h.id}#${h.class}`)).map((h) => `${h.id}#${h.class}`);
  assert(back.length === 0, `baseline hit(s) marked fixed reappeared: ${back.join(", ")}`);
});

// ── 42. v47 T1 second-person sweep of the offline body (spec r3 §3, T1-S1..S6, T1-A1/A3/A4) ─────
// Appended after 43 (append-only; label numbering per spec H-1). Render sweep on the H-3 reduced matrix +
// T1-S2 parity in a standalone scaffold-engine-only sandbox + static T1-S3/T1-S4 + H-5 positive control.
const FA = await import("./tools/fallback-acceptance.mjs");
check("42. Fallback body: 0 listener-as-actor 2P in companion beat-opening sentences (T1)", () => {
  const files = Object.fromEntries(["lexicon-db.js", "themes-db.js", "phrase-moments.js", "narrator-world.js", "meander-scenes.js", "skeleton-key.js", "scaffold-engine.js", "curriculum.js"].map((f) => [f, fs.readFileSync(path.join(__dirname, f))]));
  const g = { GuardedMath: Math, GuardedDate: Date };
  const stripT = (s) => String(s || "").replace(/<t>[\s\S]*?<\/t>/g, " ");
  const openingOf = (fb) => { const en = (fb.spans || []).filter((s) => s[0] === "en").map((s) => stripT(s[1])); return en.length ? FA.firstSentence(en[0]) : ""; };
  const beat = (E, lang, tod, seed, b, act, note) => E.compileCompanionBeat({ lang, startIdx: 0, goalIdx: 0, heardConcepts: {}, userFile: null, beatNum: b, sessionSeed: seed + b + 11, verifiedChunks: [], worldContext: FA.worldFor(tod, act, note) });
  // H-5 positive control: an injected "You're {userMoment}." opener on COPIED scenes must be detected.
  const ctl = FA.makeSandbox(files, g, { mutate: (MS) => MS.SCENES.forEach((sc, i) => { const c = { ...sc, beat0Opens: ["You're {userMoment}."] }; MS.SCENES[i] = c; MS.BY_ID[sc.id] = c; }) });
  assert(hasSecondPerson(openingOf(beat(ctl.LS_SCAFFOLD_ENGINE, "es-AR", "morning", 0, 0, "auto", ""))), "vacuous T1 detector: injected 2P opener not detected");
  // T1-A1 + T1-A4 on the H-3 reduced matrix (stateless).
  const E = sandbox.LS_SCAFFOLD_ENGINE;
  const p2 = [], gram = [];
  for (const lang of ["es-AR", "sv-SE", "zh-CN", "fr-FR"]) for (const tod of ["morning", "evening", "late night"]) for (let seed = 0; seed < 5; seed++) for (let b = 0; b < 3; b++) {
    for (const [act, note] of b === 0 ? [["auto", ""], ["working", ""], ["auto", "I'm folding laundry"], ["working", "I'm folding laundry"]] : [["auto", ""]]) {
      const op = openingOf(beat(E, lang, tod, seed, b, act, note));
      if (hasSecondPerson(op)) p2.push(`${lang}/${tod}/s${seed}/b${b}/${act}/${note || "-"}: ${op.slice(0, 90)}`);
      if (b === 0 && (FA.GRAMMAR_DOUBLED.test(op) || / ,/.test(op) || FA.GRAMMAR_PREP_END.test(op.trim()))) gram.push(`${lang}/${tod}/s${seed}/${act}: ${op.slice(-60)}`);
    }
  }
  assert(p2.length === 0, `T1-A1: ${p2.length} beat-opening sentence(s) carry 2P, e.g. ${p2.slice(0, 3).join(" | ")}`);
  assert(gram.length === 0, `T1-A4: ${gram.length} beat-0 grammar smoke hit(s), e.g. ${gram.slice(0, 3).join(" | ")}`);
  // T1-A3 parity: skeleton-key (main sandbox) === scaffold-engine fallback (standalone sandbox, no LS_SKELETON_KEY).
  const solo = FA.makeSandbox(files, g, { only: ["scaffold-engine.js"] });
  assert(!solo.LS_SKELETON_KEY, "standalone scaffold sandbox must not see LS_SKELETON_KEY");
  const skF = sandbox.LS_SKELETON_KEY.formatMomentPhrase, fbF = solo.LS_SCAFFOLD_ENGINE.formatMomentPhrase;
  const notes = ["", ...FA.CUSTOM_NOTES, "coffee shop", "walking the dog in the rain", "at the coffee shop", "café", "going to to the gym", "at the park ,", "I'm home", "walk · run", 'I said "hi"', "i woke up", "I'm tired", "meeting friends", "Gym"];
  const bad = [];
  for (const tod of ["early morning", "morning", "midday", "afternoon", "evening", "night", "late night", "earlymorning", "latenight", "day"]) {
    for (const act of ["auto", ...FA.ACTIVITIES]) for (const note of act === "auto" ? notes : [""]) {
      const w = FA.worldFor(tod, act, note); w.timeOfDay = tod;
      const a = skF(w), f = fbF(w);
      if (a !== f || hasSecondPerson(a) || hasSecondPerson(f)) bad.push(`${tod}/${act}/${note || "-"}: "${a}" vs "${f}"`);
    }
  }
  assert(bad.length === 0, `T1-A3 parity / P2: ${bad.length} input(s), e.g. ${bad.slice(0, 3).join(" | ")}`);
  // T1-S4 static: every beat-opening template line (beat0Opens/continueOpens/resumeOpens), whole line, 0 P2.
  const op2 = [];
  for (const sc of sandbox.LS_MEANDER_SCENES.SCENES) for (const k of ["beat0Opens", "continueOpens", "resumeOpens"]) (sc[k] || []).forEach((t, i) => { if (hasSecondPerson(t)) op2.push(`${sc.id}/${k}[${i}]`); });
  assert(op2.length === 0, `T1-S4: opener template line(s) with 2P: ${op2.join(", ")}`);
  // T1-S3 static (R1: unconditional, no allow marker): fbThoughts template literals carry 0 P2.
  // v49-alive: the non-English-base Live fallback composes NO template thoughts any more (the beat is skipped), so
  // either the block is absent and the skip path is present, or (on an older tree) its literals carry 0 2P.
  const fbt = FA.staticFbThoughtsP2(html, hasSecondPerson);
  if (fbt.found) assert(fbt.hits.length === 0, `T1-S3: fbThoughts ${fbt.hits.length} 2P literal(s) at line(s) ${fbt.hits.map((h) => h.line).join(",")}`);
  else assert(/new Error\("live-ai-skip"\)/.test(html), "T1-S3: fbThoughts block not found and no live-ai-skip path");
});

// ── 44. v47 T3a-C2 / T3a-A2 static tod lint (spec r3 §6, R7) ────────────────────────────────────
// Every English group (openers, arc.en, arc bonus intro/outro, exitDrifts, lingerDrift, quoteSpecs, flowSpecs):
// scene.tods ⊆ allowedTods(w) for every H-4 time word w. v45/T1 had 37 offenders; all 37 are enforced.
check("44. scene.tods ⊆ allowedTods(timeWord) for every English time word (T3a lint)", () => {
  // H-5 positive control (T3a): an "afternoon" arc line in a morning-only scene must be flagged.
  const ctl = FA.lintSceneTods([{ id: "__control__", tods: ["morning"], arcA: [[{ en: "the afternoon sun hits the bench" }]] }]);
  assert(ctl.hits.length > 0, "vacuous T3a lint: afternoon-in-morning control not detected");
  const qf = FA.lintSceneTods([{ id: "__qf__", tods: ["afternoon"], quoteSpecs: ["Have a good night."], flowSpecs: ["cooking tonight"] }]);
  assert(qf.inventory.quoteSpecs.pairs === 1 && qf.inventory.flowSpecs.pairs === 1, "R7: quoteSpecs/flowSpecs not in the check-44 inventory");
  // v47 spec r4 §8.10 Step 4(e) (Neon R17, G72e §4.3), mandated adaptation: (1) 0 UNGATED offenders; (2) the set of
  // runtime-gated flowSpecs keys (T3a-C6 option c) EXACTLY equals these 4; any extra or missing key fails.
  const R17_KEYS = ["balcony-night/flowSpecs[0]", "late-night-tea/flowSpecs[5]", "neighborhood-market/flowSpecs[5]", "seaside-daydream/flowSpecs[4]"];
  const gateMap = sandbox.LS_SKELETON_KEY.T3A_RUNTIME_GATED_FLOWSPECS;
  assert(gateMap && typeof gateMap === "object", "T3a-C6: T3A_RUNTIME_GATED_FLOWSPECS not exported");
  // Positive controls: a gate on the wrong index leaves the real offender ungated and is itself reported unused.
  const gctl = FA.lintSceneTods([{ id: "__g__", tods: ["afternoon"], flowSpecs: ["calm", "cooking tonight"] }], { "__g__/flowSpecs[0]": ["evening"] });
  assert(gctl.hits.length === 1 && gctl.gated.length === 0 && gctl.unusedGateKeys.length === 1, "vacuous T3a-C6 gate classification control");
  const r = FA.lintSceneTods(sandbox.LS_MEANDER_SCENES.SCENES, gateMap);
  assert(r.hits.length === 0, `T3a-A2: ${r.hits.length} ungated tod offender(s), e.g. ${r.hits.slice(0, 4).map((h) => `${h.id}∌{${h.badTods.join(",")}}`).join(" | ")}`);
  assert(JSON.stringify(Object.keys(gateMap).sort()) === JSON.stringify(R17_KEYS), `T3a-C6: runtime-gate map keys ${JSON.stringify(Object.keys(gateMap).sort())} != R17 4`);
  assert(JSON.stringify(r.gatedKeys) === JSON.stringify(R17_KEYS) && r.unusedGateKeys.length === 0, `T3a-C6: gated offender keys ${JSON.stringify(r.gatedKeys)} (unused ${JSON.stringify(r.unusedGateKeys)}) != R17 4`);
  // Each gate's allowed tods equal the H-4 allowedTods of its line's time word(s) (no looser, no stricter).
  for (const k of R17_KEYS) {
    const [sid, src] = k.split("/");
    const i = Number(src.match(/\[(\d+)\]/)[1]);
    const words = [...new Set(FA.timeWords(sandbox.LS_MEANDER_SCENES.BY_ID[sid].flowSpecs[i]))];
    const want = ["early morning", "morning", "midday", "afternoon", "evening", "night", "late night"].filter((t) => words.every((w) => FA.allowedTods(w).includes(t)));
    assert(words.length && JSON.stringify([...gateMap[k]]) === JSON.stringify(want), `T3a-C6: ${k} gate ${JSON.stringify(gateMap[k])} != H-4 ${JSON.stringify(want)} for ${JSON.stringify(words)}`);
  }
  // T3a-C4: the tod normalizer is total over the alias table and every value matches >= 1 scene.
  const norm = sandbox.LS_SKELETON_KEY.normalizeSceneTod;
  assert(typeof norm === "function", "normalizeSceneTod not exported");
  for (const raw of ["early morning", "morning", "midday", "afternoon", "evening", "night", "late night", "early", "earlymorning", "late", "latenight", "day", "Late Night", "late_night"]) {
    const t = norm(raw);
    assert(sandbox.LS_MEANDER_SCENES.SCENES.some((sc) => (sc.tods || []).includes(t)), `T3a-C4: "${raw}" -> "${t}" matches 0 scenes`);
  }
});

// ── 45. v47 T3a-C1 / T3a-A3 tod hard filter, render sweep on the H-3 reduced matrix ─────────────────
check("45. Scene pick: tod is a hard filter when ≥1 candidate matches (T3a)", () => {
  const E = sandbox.LS_SCAFFOLD_ENGINE, MS = sandbox.LS_MEANDER_SCENES;
  const bad = [], contra = [];
  for (const lang of ["es-AR", "sv-SE", "zh-CN", "fr-FR"]) for (const tod of ["morning", "evening", "late night"]) {
    const ok = new Set(MS.SCENES.filter((sc) => MS.PACKS[lang][sc.id] && (sc.tods || []).includes(tod)).map((sc) => sc.id));
    if (!ok.size) continue;
    for (let seed = 0; seed < 5; seed++) for (let b = 0; b < 3; b++) {
      const fb = E.compileCompanionBeat({ lang, startIdx: 0, goalIdx: 0, heardConcepts: {}, userFile: null, beatNum: b, sessionSeed: seed + b + 11, verifiedChunks: [], worldContext: FA.worldFor(tod) });
      if (!ok.has(fb.meanderSceneId)) bad.push(`${lang}/${tod}/s${seed}/b${b}: ${fb.meanderSceneId}`);
      for (const s of fb.spans || []) if (s[0] === "en") for (const w of FA.todContradictions(String(s[1]).replace(/<t>[\s\S]*?<\/t>/g, " "), tod)) contra.push(`${lang}/${tod}/s${seed}/b${b}: ${w}`);
    }
  }
  assert(bad.length === 0, `T3a-A3: ${bad.length} !scene-branch pick(s) outside the tod set, e.g. ${bad.slice(0, 4).join(" | ")}`);
  assert(contra.length === 0, `T3a-A1 (reduced, stateless): ${contra.length} tod contradiction(s), e.g. ${contra.slice(0, 4).join(" | ")}`);
  // v47 spec r4 §8.10 Step 4(e): 0 runtime-gated flow spans rendered at an incompatible tod. Flows render on Bands 1-3
  // (Band 0 has none), so each gated scene is forced via the beat-1 handoff, all 18 langs x 7 tods x Bands 1-3.
  // Non-vacuity: every gated line must still render at >= 1 compatible tod.
  const sk = sandbox.LS_SKELETON_KEY, gateMap = sk.T3A_RUNTIME_GATED_FLOWSPECS;
  const leak = [], seen = Object.fromEntries(Object.keys(gateMap).map((k) => [k, 0]));
  let forcedMiss = 0, rerouteMiss = 0;
  for (const k of Object.keys(gateMap)) {
    const [sid, src] = k.split("/");
    const i = Number(src.match(/\[(\d+)\]/)[1]);
    for (const lang of Object.keys(MS.PACKS)) {
      const pk = MS.PACKS[lang][sid];
      const flowTxt = pk && Array.isArray(pk.flow) && pk.flow[i] ? String(pk.flow[i]).trim() : "";
      if (!flowTxt) continue;
      for (const tod of ["early morning", "morning", "midday", "afternoon", "evening", "night", "late night"]) for (const band of [1, 2, 3]) for (const seed of [0, 1]) {
        const b = sk.composeEyesFreeTurn({ lang, startIdx: band, goalIdx: 3, beatNum: 1, sessionSeed: seed, prevNextSceneId: `${lang}:${sid}`, worldContext: FA.worldFor(tod) });
        // INVARIANT CHANGE (rubric1314-continuity-fix, rubric #13/#14): a promised scene is honoured only at a tod it
        // fits; a promise into another time of day is rerouted with a spoken bridge (sceneTimeAudit.reroutedFrom).
        // So forcing is required at compatible tods, and an incompatible forcing must reroute instead.
        const fits = (MS.BY_ID[sid].tods || []).includes(tod);
        if (String(b.meanderSceneId).replace(/^[^:]+:/, "") !== sid) {
          if (fits) forcedMiss++;
          else if (!(b.sceneTimeAudit && b.sceneTimeAudit.reroutedFrom === sid)) rerouteMiss++;
          continue;
        }
        if (!fits) { forcedMiss++; continue; }
        const rendered = (b.spans || []).some((s) => s[0] !== "en" && String(s[1]).includes(flowTxt));
        if (!rendered) continue;
        if (gateMap[k].includes(tod)) seen[k]++;
        else leak.push(`${k} ${lang}/${tod}/B${band}/s${seed}`);
      }
    }
  }
  assert(forcedMiss === 0, `T3a-C6 sweep: ${forcedMiss} forced-scene handoff(s) not honoured at a compatible tod (or honoured at an incompatible one)`);
  assert(rerouteMiss === 0, `rubric #13: ${rerouteMiss} incompatible-tod promise(s) dropped without a recorded reroute`);
  assert(leak.length === 0, `T3a-C6: ${leak.length} gated flow span(s) rendered at an incompatible tod, e.g. ${leak.slice(0, 4).join(" | ")}`);
  // rubric1314: a gate whose tods never meet its own scene's tods (late-night-tea/flowSpecs[5]: gate morning, scene
  // evening..late night) is unreachable once promises cannot force a scene into another time of day. Non-vacuity is
  // required for every reachable gate; unreachable ones are reported in the rubric13-14 report for a CTO ruling.
  const reachable = Object.keys(seen).filter((k) => gateMap[k].some((t) => (MS.BY_ID[k.split("/")[0]].tods || []).includes(t)));
  assert(reachable.every((k) => seen[k] > 0), `T3a-C6 non-vacuity: gated line(s) never rendered at a compatible tod: ${JSON.stringify(seen)}`);
});

// ── 46/47. v47 T4a/T4b (spec r4 d97b872d §2, frozen H-4) on the H-3 reduced-diag sweep ──────────────────
// es-AR/zh-CN/sv-SE x morning/evening x seeds 0-39 x stateless/chained, beats 0-2 (sessionSeed seed+b+11, chained via
// nextSceneId), main variant. One sweep feeds both checks. Full-matrix coverage is the harness's T4a-A1 / T4b-A1.
let t4SweepCache = null;
const t4Sweep = () => {
  if (t4SweepCache) return t4SweepCache;
  const E = sandbox.LS_SCAFFOLD_ENGINE;
  const sessions = [], beats = [], frameScenes = new Map();
  for (const mode of ["stateless", "chained"]) for (const lang of ["es-AR", "zh-CN", "sv-SE"]) for (const tod of ["morning", "evening"]) for (let seed = 0; seed < 40; seed++) {
    let prevNext = "";
    const sess = [];
    for (let b = 0; b < 3; b++) {
      const cfg = { lang, startIdx: 0, goalIdx: 0, heardConcepts: {}, userFile: null, beatNum: b, sessionSeed: seed + b + 11, verifiedChunks: [], worldContext: FA.worldFor(tod) };
      if (mode === "chained" && b > 0 && prevNext) cfg.prevNextSceneId = prevNext;
      const fb = E.compileCompanionBeat(cfg);
      prevNext = (fb.narratorUpdate && fb.narratorUpdate.nextSceneId) || "";
      sess.push({ beat: b, sceneId: fb.meanderSceneId, frames: FA.enFrames(fb.spans) });
      beats.push({ key: `${mode}/${lang}/${tod}/s${seed}/b${b}`, sceneId: fb.meanderSceneId, spans: fb.spans });
    }
    sessions.push({ key: `${mode}/${lang}/${tod}/s${seed}`, sess });
    for (const x of sess) for (const f of x.frames) (frameScenes.get(f) || frameScenes.set(f, new Set()).get(f)).add(x.sceneId);
  }
  const templateFrames = new Set([...frameScenes].filter(([, s]) => s.size >= 2).map(([f]) => f));
  return (t4SweepCache = { sessions, beats, templateFrames });
};

check("46. No repeated >=4-word English frame across beats 0-2 of a session (T4a-A1 frame repeat)", () => {
  const { sessions, templateFrames } = t4Sweep();
  // Non-vacuity (H-5): a frame shared across different scenes hits; a same-scene pair hits only on a template frame.
  const fr = (sceneId, beat) => ({ beat, sceneId, frames: FA.enFrames([["en", "Halfway through I catch myself thinking,"]]) });
  assert(FA.repeatedFrames([fr("a", 0), fr("b", 2)], new Set()).length === 1 && FA.repeatedFrames([fr("a", 0), fr("a", 2)], new Set()).length === 0
    && FA.repeatedFrames([fr("a", 0), fr("a", 2)], new Set(["halfway through i catch myself thinking"])).length === 1, "Check 46 detector control failed");
  assert(sessions.length === 480 && templateFrames.size > 0, `Check 46 sweep vacuous: ${sessions.length} sessions, ${templateFrames.size} template frames`);
  const bad = [];
  for (const { key, sess } of sessions) {
    const rep = FA.repeatedFrames(sess, templateFrames);
    if (rep.length) bad.push(`${key} ${sess.map((x) => x.sceneId).join(">")}: b${rep[0].beats.join("+b")}${rep[0].sameScene ? "(same scene)" : ""} "${rep[0].frame}"`);
  }
  assert(bad.length === 0, `T4a-A1: ${bad.length}/${sessions.length} sessions repeat a frame, e.g. ${bad.slice(0, 3).join(" | ")}`);
});

check("47. At most one closing move per beat, counted per English span (T4b-A1, frozen CLOSE)", () => {
  const { beats } = t4Sweep();
  // §2 P2-2 counting rule: one span with two branch matches counts 1; two closing spans count 2.
  assert(FA.closeSpans([["en", "Okay, snapping back — alright, back to reality"]]).length === 1
    && FA.closeSpans([["en", "Okay, snapping back here."], ["en", "Alright, back to the living room."]]).length === 2, "Check 47 per-span counting control failed");
  assert(beats.length === 1440, `Check 47 sweep vacuous: ${beats.length} beats`);
  const bad = beats.filter((x) => FA.closeSpans(x.spans).length >= 2).map((x) => `${x.key} ${x.sceneId}: ${FA.closeSpans(x.spans).join(" | ")}`);
  assert(bad.length === 0, `T4b-A1: ${bad.length}/${beats.length} beats with >=2 closing spans, e.g. ${bad.slice(0, 3).join(" | ")}`);
});

const T1BS = await import("./tools/t1b-static-2p.mjs");
check("48. T1b static 0-2P: fallback opens/mids, quoted fallbacks, phrase-moments intros+recalls (R19b exact 6) + recall/resume rotation caps (S-1..S-8)", () => {
  // Non-vacuity: the shared detector must fire on a 2P line and stay quiet on a first-person one.
  assert(hasSecondPerson("tiny corners you completely miss") && !hasSecondPerson("tiny corners I'd completely miss"), "Check 48 detector control failed");
  const r = T1BS.runT1bStatic(hasSecondPerson, __dirname);
  assert(r.checks.length === 8 && r.checks.every((c) => c.scanned > 0), `Check 48 vacuous: ${r.checks.map((c) => `${c.id.split(" ")[0]}=${c.scanned}`).join(" ")}`);
  const bad = r.checks.filter((c) => !c.pass);
  assert(bad.length === 0, `T1b static: ${bad.map((c) => `${c.id} ${c.hits}/${c.scanned} e.g. ${(c.sample || []).slice(0, 2).map((x) => x.where).join(",")}`).join(" | ")}`);
});

// ── 49. Fixture F2 (rubric46g §4, RC-3 driftTiers anti-cycle) ────────────────────────────────────────────
// r46-measure Part 2 method: FIXED Tuesday 9:30 AM morning world, Bands 0-2 x seeds 1-40 = 120 chains per language,
// 6 stateful beats each (one userFile per chain, SK.applyTurnResult after every beat, sessionSeed seed+b+11).
// Counted per language: chains that revisit a scene, and chains that repeat an exact English sentence (masked L2,
// names/day/tod normalised as in r46-measure). Baseline at 63dd1f88: 120/99/114 of 120 (es-AR/zh-CN/sv-SE).
const F2_LANGS = ["es-AR", "zh-CN", "sv-SE"];
const F2_WORLD = { dayName: "Tuesday", isWeekend: false, hour: 9, clockStr: "9:30 AM", timeOfDay: "morning", activity: "auto", customNote: "" };
const f2Mask = (spans) => spans.map((s) => (s[0] === "en" ? String(s[1]) : "⟨L2⟩")).join(" ").replace(/\s+/g, " ").replace(/(⟨L2⟩\s*)+/g, "⟨L2⟩ ").trim();
const f2Norm = (t, nu) => {
  let x = t;
  for (const n of [nu && nu.area, nu && nu.city, nu && nu.personaName].filter(Boolean).sort((a, b) => b.length - a.length)) x = x.split(n).join("<NAME>");
  return x.replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g, "<DAY>")
    .replace(/\b(early morning|late night|morning|midday|afternoon|evening|night|tonight)\b/gi, "<TOD>").replace(/\s+/g, " ").trim();
};
const f2Sents = (t) => t.split(/(?<=[.!?。！？])\s+/).map((s) => s.trim()).filter((s) => s && s !== "⟨L2⟩");
const f2Repeats = (chain) => {
  const scenes = chain.map((b) => b.scene), seen = new Set();
  let sentRep = 0;
  for (const b of chain) for (const s of b.sents) { if (seen.has(s)) sentRep++; seen.add(s); }
  return { sceneRep: new Set(scenes).size < scenes.length, sentRep };
};
// v47 F2 fix (R46_B1_FRAMES port): every Band-1 quote frame string, read from the engine source, so a chain that
// says one frame twice is counted even where the sentence split cannot see it (Latin frames end in a comma).
const f2B1Frames = (() => {
  const src = read("skeleton-key.js");
  const m = src.match(/const R46_B1_FRAMES = Object\.freeze\(\{([\s\S]*?)\n  \}\);/);
  return m ? [...m[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((x) => x[1]) : [];
})();
const f2FrameReps = (enSpansPerBeat) => {
  const seen = new Set(); let rep = 0;
  for (const spans of enSpansPerBeat) for (const t of spans) for (const f of f2B1Frames) if (t.includes(f)) { if (seen.has(f)) rep++; seen.add(f); }
  return rep;
};
check("49. Fixture F2: 6-beat morning chains, 0/120 per language revisit a scene, repeat an English sentence or repeat a Band-1 quote frame; sceneTimeAudit ok 720/720 (RC-3 anti-cycle + Band-1 frame rotation)", () => {
  // Band-1 frame table: 48 distinct frames (latin/cjk x thought/speech x q1/q2 x 6), q1 and q2 lists disjoint.
  assert(f2B1Frames.length === 48 && new Set(f2B1Frames).size === 48, `Check 49 frame table: ${f2B1Frames.length} frames, ${new Set(f2B1Frames).size} distinct`);
  assert(f2FrameReps([[f2B1Frames[0]], [f2B1Frames[0]]]) === 1 && f2FrameReps([[f2B1Frames[0]], [f2B1Frames[1]]]) === 0, "Check 49 frame detector control failed");
  // Detector control: a 3-scene cycle and a repeated sentence must both register; a clean chain must not.
  const c1 = f2Repeats([{ scene: "a", sents: ["x."] }, { scene: "b", sents: ["y."] }, { scene: "a", sents: ["x."] }]);
  const c0 = f2Repeats([{ scene: "a", sents: ["x."] }, { scene: "b", sents: ["y."] }, { scene: "c", sents: ["z."] }]);
  assert(c1.sceneRep && c1.sentRep === 1 && !c0.sceneRep && c0.sentRep === 0, "Check 49 detector control failed");
  const E = sandbox.LS_SCAFFOLD_ENGINE, SK = sandbox.LS_SKELETON_KEY;
  const out = [];
  for (const lang of F2_LANGS) {
    let chains = 0, beatsN = 0, sceneRepChains = 0, sentRepChains = 0, sentRepInst = 0, auditOk = 0, frameRepChains = 0, b1Frames = 0;
    const eg = [];
    for (let band = 0; band <= 2; band++) for (let seed = 1; seed <= 40; seed++) {
      const uf = SK.createEmptyUserFile();
      SK.ensureLangProfile(uf, lang);
      const chain = [], enPerBeat = [];
      for (let b = 0; b < 6; b++) {
        const fb = E.compileCompanionBeat({ lang, startIdx: band, goalIdx: band, heardConcepts: {}, userFile: uf, beatNum: b, sessionSeed: seed + b + 11, verifiedChunks: [], worldContext: F2_WORLD });
        SK.applyTurnResult(uf, lang, { openerUsed: b === 0 ? fb.openerUsed : "", narratorUpdate: fb.narratorUpdate });
        beatsN++;
        if (fb.sceneTimeAudit && fb.sceneTimeAudit.ok) auditOk++;
        const nu = fb.narratorUpdate || {};
        enPerBeat.push(fb.spans.filter((s) => String(s[0]) === "en").map((s) => String(s[1])));
        chain.push({ scene: String(fb.meanderSceneId).replace(/^[a-z]{2}-[A-Z]{2}:/, ""), sents: f2Sents(f2Norm(f2Mask(fb.spans.map((s) => [String(s[0]), String(s[1])])), nu)) });
      }
      chains++;
      const r = f2Repeats(chain);
      if (band === 1) b1Frames += enPerBeat.flat().filter((t) => f2B1Frames.some((f) => t.includes(f))).length;
      const fr = f2FrameReps(enPerBeat);
      if (fr) { frameRepChains++; if (eg.length < 2) eg.push(`B${band}/s${seed} frame x${fr}`); }
      if (r.sceneRep) sceneRepChains++;
      if (r.sentRep) { sentRepChains++; sentRepInst += r.sentRep; }
      if ((r.sceneRep || r.sentRep) && eg.length < 2) eg.push(`B${band}/s${seed} ${chain.map((x) => x.scene).join(">")}`);
    }
    out.push({ lang, chains, beatsN, sceneRepChains, sentRepChains, sentRepInst, auditOk, frameRepChains, b1Frames, eg });
  }
  console.log(`    F2 ${out.map((o) => `${o.lang} scene ${o.sceneRepChains}/${o.chains} sentence ${o.sentRepChains}/${o.chains} (${o.sentRepInst} inst) b1-frame ${o.frameRepChains}/${o.chains} (${o.b1Frames} B1 frames seen) audit ${o.auditOk}/${o.beatsN}`).join(" | ")}`);
  for (const o of out) assert(o.chains === 120 && o.beatsN === 720 && o.b1Frames > 0, `Check 49 vacuous: ${o.lang} ${o.chains} chains / ${o.beatsN} beats / ${o.b1Frames} Band-1 frames`);
  const bad = out.filter((o) => o.sceneRepChains || o.sentRepChains || o.frameRepChains || o.auditOk !== o.beatsN);
  assert(bad.length === 0, `F2: ${bad.map((o) => `${o.lang} scene ${o.sceneRepChains}/120, sentence ${o.sentRepChains}/120 (${o.sentRepInst} inst), b1-frame ${o.frameRepChains}/120, audit ${o.auditOk}/720 e.g. ${o.eg.join(" | ")}`).join(" ; ")}`);
});

console.log("=".repeat(58));
if (failed === 0) {
  console.log(`ALL ${passed} INVARIANTS PASSED ✓  Safe to mirror & push to main!\n`);
  process.exit(0);
} else {
  console.error(`\n${failed} / ${passed + failed} INVARIANTS FAILED ✗  DO NOT PUSH TO MAIN!\n`);
  process.exit(1);
}
