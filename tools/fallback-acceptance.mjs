#!/usr/bin/env node
// v46 fallback acceptance harness (spec r2 §2: H-2 sweep, H-3 matrix, H-4 detectors, H-5 non-vacuity,
// determinism and baseline calibration).
//
//   node tools/fallback-acceptance.mjs [--app <dir>] [--matrix full|reduced|reduced-diag]
//        [--out <path>] [--tickets T1,T2a,T2b,T3a,T4a,T4b] [--ref-app <dir>] [--baseline <slot-fill-baseline.json>]
//        [--a2-baseline <n>|<stateless>,<chained>] [--c-scope gloss|key] [--determinism] [--langs l1,l2,...]
//
// T1b opening-span acceptance (-8, spec r4 §3b; F0-F4, F4 = F0 with narrator-world.js stubbed):
//   node tools/fallback-acceptance.mjs --t1b-part fixture|empty --app <dir> --fixture F0..F4 [--seeds 10] [--beats 3] [--langs ..] --out <part.json>
//   node tools/fallback-acceptance.mjs --t1b-combine <appFx>,<appEmpty>,<refFx>,<refEmpty> --app <dir> --out <json>
// Run the 4 parts (app and --ref tree, fixture and [] axis) as separate processes; the [] part depends only on
// world vs no-world, so F0-F3 share one [] part per tree and F4 has its own.
//
// --langs restricts the sweep's language axis (shard a full matrix into runs < 10 min, CTO §0.5). Every gate is a
// for-all over (lang, tod) cells or beats, so the merged result is the AND of the shard gates and the sum of counts.
//
// Exit codes: 0 = all enforced metrics pass; 1 = acceptance failure; 2 = harness / setup error
// (missing file, vm throw, vacuous detector, Date/Math.random reached during a sweep, bad --out).
//
// Posture: no network, no model, no Math.random, no Date. Reads --app (and --ref-app) only. Writes ONLY
// --out, which must resolve under ~/workspace and never under /tmp. Output is byte-deterministic.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  LINT_VERSION, lintSlotFill, countBy, syntheticControls, isRenderB, isRenderD, C_SCOPE_DEFAULT,
  CJK_VERB_MARKER, CALIBRATED_CLASSES, REPORT_CLASSES,
} from "./slot-fill-lint.mjs";

// -8: v47 #8f (G73g checklist item 4, Claude CTO F-P1): T1b opening-span F0-F4 ported from the #8e scratch harness
//     (--t1b-part / --t1b-combine, T1b positive controls folded into positiveControls); G74a P3-2: T4b-A1/T4b-L1 gates
//     emitted when T4b OR T4a is ticketed (were nested under T4a only), T4b listed in the usage header. Classic-sweep
//     metrics, detectors and gate logic otherwise unchanged from -7.
// -7: v47 #8d (spec r4 d97b872d §8.10 Steps 3-5): merges T3a (8d-pre -6) with T4a/T4b (R15 head 465ed433 at -5) and
//     T4a-A3 live userFile, T2b-A9 (R13) and T3a-A5 [r4-P]; T4b Check 47 CLOSE regex + per-span counter. Step 4(a)
//     rule "one value above the highest version on either side": max(-6, -5) + 1 = -7.
// -6: v47 8d-pre (spec r4 §8.10 Steps 2b + T3a, T4a NOT merged): T2b-A9 colon-ending English gate (R13), --langs shard
//     option (CTO §0.5 pre-split), T3a-A5 [r4-P] tod-compatible v45 floor, T3a-C6 runtime-gated flowSpecs in Check 44,
//     Gap 9 report-only late-day cue lint (T3a lab 1fd1ec87). -3/-4/-5 are taken by the T4a lab line; #8d resolves the
//     merge to one value above the highest on either side (§8.10 Step 4(a)). -2: v47 #8b spec r3 (R6, R7, G69a P3-1..P3-4)
//     -5 (T4a lab): v47 T4a R15: A2/A3 count English "by the way" (not the L2 bonus span); T4a-A4 L2 bonus kept on every beat; -4: v47 T4a remediation: T4a-A3 live userFile sessionC invariance (G72c P1-1); -3: v47 T4a: T4a-A1/A2 + T4b-L1 (report-only); -2: spec r3 (R6, R7, G69a P3-1..P3-4)
export const HARNESS_VERSION = "fallback-acceptance-8";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const CLASSIC_FILES = ["lexicon-db.js", "themes-db.js", "phrase-moments.js", "narrator-world.js", "meander-scenes.js", "skeleton-key.js", "scaffold-engine.js", "curriculum.js"];
const HASHED_FILES = [...CLASSIC_FILES, "story-anchor-narrator.js", "index.html"];
const MAX_HITS = 50;

class HarnessError extends Error { constructor(msg) { super(msg); this.code = 2; } }

// ── H-3 matrix ───────────────────────────────────────────────────────────────────────────────
export const ACTIVITIES = ["coffee", "walking", "commuting", "cooking", "working", "winding", "winding_down"];
export const CUSTOM_NOTES = ["folding laundry", "at the gym", "I'm folding laundry", "I just woke up", "cafe"];
const TOD_CLOCK = {
  "early morning": [6, "6:30 AM"], morning: [9, "9:30 AM"], midday: [12, "12:30 PM"], afternoon: [15, "3:30 PM"],
  evening: [19, "7:30 PM"], night: [21, "9:30 PM"], "late night": [1, "1:30 AM"],
};
export function worldFor(tod, activity = "auto", customNote = "") {
  const [hour, clockStr] = TOD_CLOCK[tod] || [9, "9:30 AM"];
  return { dayName: "Tuesday", isWeekend: false, hour, clockStr, timeOfDay: tod, activity, customNote };
}

// ── H-4 detectors ────────────────────────────────────────────────────────────────────────────
export const TIME_WORD = /\b(breakfast|morning|midday|noon|lunch|afternoon|evening|dinner|sunset|tonight|night|midnight)\b/gi;
export const ALLOWED_TODS = Object.freeze({
  breakfast: ["early morning", "morning"], morning: ["early morning", "morning"],
  midday: ["midday"], noon: ["midday"], lunch: ["midday"],
  afternoon: ["midday", "afternoon"],
  evening: ["evening"], sunset: ["evening"], dinner: ["evening"],
  tonight: ["evening", "night", "late night"], night: ["evening", "night", "late night"], midnight: ["evening", "night", "late night"],
});
export function allowedTods(word) { return ALLOWED_TODS[String(word).toLowerCase()] || null; }
export function timeWords(text) { return [...String(text || "").matchAll(TIME_WORD)].map((m) => m[1].toLowerCase()); }
export function todContradictions(text, tod) { return timeWords(text).filter((w) => !allowedTods(w).includes(tod)); }

/** First sentence: split on [.!?] followed by whitespace (or end), never inside quotes. */
export function firstSentence(text) {
  const s = String(text || "");
  let inQ = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "“") inQ = true;
    else if (ch === "”") inQ = false;
    else if (ch === '"') inQ = !inQ;
    else if (!inQ && /[.!?]/.test(ch) && (i + 1 >= s.length || /\s/.test(s[i + 1]))) return s.slice(0, i + 1);
  }
  return s;
}
const stripTarget = (s) => String(s || "").replace(/<t>[\s\S]*?<\/t>/g, " ");
export const GRAMMAR_DOUBLED = /\b(the|a|with|as|while)\s+\1\b/i;
export const GRAMMAR_PREP_END = /\b(in|on|at|of|for|with|to|from|by|into|about|onto|through)\.$/i;
export const COLON_END = /:\s*$/;

// ── T4a / T4b detectors (v47 T4a: intra-session template non-repetition, trace gaps 1, 3, 4) ──────
export const T4A_MIN_WORDS = 4;
const normFrame = (s) => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim();
/** English frames of one beat: every rendered en span, split at sentence ends, normalised, >= 4 words. */
export function enFrames(spans) {
  const out = new Set();
  for (const s of spans || []) {
    if (!s || s[0] !== "en") continue;
    for (const part of stripTarget(s[1]).split(/(?<=[.!?])\s+/)) {
      const f = normFrame(part);
      if (f && f.split(" ").length >= T4A_MIN_WORDS) out.add(f);
    }
  }
  return out;
}
/**
 * T4a-A1: frames shared by two beats of one session. beats = [{ beat, sceneId, frames:Set }].
 * Scenes differ -> any shared frame hits. Same scene twice -> the scene's own authored lines may legitimately
 * recur, so only engine TEMPLATE frames hit: frames seen under >= 2 distinct scenes anywhere in the sweep
 * (templateFrames). Without templateFrames, same-scene pairs are skipped.
 */
export function repeatedFrames(beats, templateFrames = null) {
  const hits = [];
  for (let i = 0; i < beats.length; i++) for (let j = i + 1; j < beats.length; j++) {
    const same = beats[i].sceneId === beats[j].sceneId;
    if (same && !templateFrames) continue;
    for (const f of beats[i].frames) if (beats[j].frames.has(f) && (!same || templateFrames.has(f))) hits.push({ beats: [beats[i].beat, beats[j].beat], frame: f, sameScene: same });
  }
  return hits;
}
/** T4a-A2/A3 (R15): the beat's English says "by the way" (the capped phrase; English spans only). */
export const BY_THE_WAY = /\bby the way\b/i;
export function hasByTheWay(spans) {
  return (spans || []).some((s) => s && s[0] === "en" && BY_THE_WAY.test(String(s[1])));
}
/** T4a-A4 (R15): the beat rendered the scene's L2 bonus-slot word (must stay on every beat: allowBonus preserved). */
export function hasBonusAside(spans, lang, bonusSurfaces) {
  return Boolean(bonusSurfaces) && (spans || []).some((s) => s && s[0] === lang && bonusSurfaces.has(String(s[1]).trim()));
}
/** T4b-L1 (report-only): closing moves ("snapping back", "back to the living room", "can't teleport") per beat. */
export const CLOSING_MOVE = /\b(snapping back|snap back|can'?t teleport|(?:okay|ok|alright|anyway),? back to)\b/i;
export function closingMoves(spans) {
  return (spans || []).filter((s) => s && s[0] === "en" && CLOSING_MOVE.test(stripTarget(s[1]))).map((s) => stripTarget(s[1]).trim().slice(0, 80));
}
/**
 * T4b-A1 / verify Check 47 (spec r4 §2, frozen H-4): CLOSE regex, counted PER ENGLISH SPAN (<t> stripped); a span
 * counts at most once however many branches it matches. A hit is a beat with closes >= 2. Never a global match total.
 */
export const CLOSE = /\b(snapping back|snap back|back to reality|can't teleport|okay, back to|alright, back to|back to the (living room|real world))\b/i;
export function closeSpans(spans) {
  return (spans || []).filter((s) => s && s[0] === "en" && CLOSE.test(stripTarget(s[1]))).map((s) => stripTarget(s[1]).trim().slice(0, 80));
}

// ── Sandbox with Date / Math.random guards ──────────────────────────────────────────────────
function makeGuards() {
  const counter = { dateNow: 0, dateNoArg: 0, random: 0 };
  const RealDate = Date;
  function GuardedDate(...args) {
    if (!new.target) { counter.dateNoArg++; return RealDate(); }
    if (args.length === 0) counter.dateNoArg++;
    return new RealDate(...args);
  }
  GuardedDate.now = () => { counter.dateNow++; return RealDate.now(); };
  GuardedDate.parse = RealDate.parse;
  GuardedDate.UTC = RealDate.UTC;
  GuardedDate.prototype = RealDate.prototype;
  const GuardedMath = Object.create(Math);
  GuardedMath.random = () => { counter.random++; return 0; };
  return { counter, GuardedDate, GuardedMath };
}

function readApp(appDir) {
  const files = {};
  for (const f of HASHED_FILES) {
    const p = path.join(appDir, f);
    if (!fs.existsSync(p)) throw new HarnessError(`missing app file: ${p}`);
    files[f] = fs.readFileSync(p);
  }
  return files;
}
const gitBlobSha = (buf) => crypto.createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
const sha256 = (s) => crypto.createHash("sha256").update(s).digest("hex");

export function makeSandbox(files, guards, { only = CLASSIC_FILES, mutate = null } = {}) {
  const quiet = { log() {}, warn() {}, error() {}, info() {}, debug() {} };
  const sb = { console: quiet, Math: guards.GuardedMath, Date: guards.GuardedDate, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON };
  sb.window = sb; sb.globalThis = sb;
  vm.createContext(sb);
  for (const f of only) {
    try { vm.runInContext(files[f].toString("utf8"), sb, { filename: f }); }
    catch (e) { throw new HarnessError(`vm load ${f}: ${e.message}`); }
    if (f === "meander-scenes.js" && mutate) mutate(sb.LS_MEANDER_SCENES);
  }
  return sb;
}

// ── Static analyses ─────────────────────────────────────────────────────────────────────────
function sceneEnglishLines(sc) {
  const L = [];
  for (const k of ["beat0Opens", "continueOpens", "resumeOpens"]) (sc[k] || []).forEach((t, i) => L.push({ src: `${k}[${i}]`, text: t, group: "opener" }));
  for (const arc of ["arcA", "arcB"]) (sc[arc] || []).forEach((mv, mi) => (mv || []).forEach((seg, si) => {
    if (seg && seg.en) L.push({ src: `${arc}[${mi}][${si}]`, text: seg.en, group: "arc" });
    if (seg && seg.intro) L.push({ src: `${arc}[${mi}][${si}].intro`, text: seg.intro, group: "arc-bonus" });
    if (seg && seg.outro) L.push({ src: `${arc}[${mi}][${si}].outro`, text: seg.outro, group: "arc-bonus" });
  }));
  (sc.exitDrifts || []).forEach((d, i) => d && d.line && L.push({ src: `exitDrifts[${i}]`, text: d.line, group: "drift" }));
  if (sc.lingerDrift && sc.lingerDrift.line) L.push({ src: "lingerDrift", text: sc.lingerDrift.line, group: "drift" });
  (sc.quoteSpecs || []).forEach((t, i) => L.push({ src: `quoteSpecs[${i}]`, text: t, group: "quoteSpecs" }));
  (sc.flowSpecs || []).forEach((t, i) => L.push({ src: `flowSpecs[${i}]`, text: t, group: "flowSpecs" }));
  return L;
}

/** Spec r4 §6 [r4-Q] P1-4 / §8.10 Step 4(e) (Neon R17): the exact runtime-gated flowSpecs key set (T3a-C6 option c). */
export const T3A_C6_GATED_KEYS = Object.freeze(["balcony-night/flowSpecs[0]", "late-night-tea/flowSpecs[5]", "neighborhood-market/flowSpecs[5]", "seaside-daydream/flowSpecs[4]"]);

/**
 * Check 44 lint (T3a-C2): scene.tods ⊆ allowedTods(w) for every time word w in every English line.
 * runtimeGated (optional, the app's T3A_RUNTIME_GATED_FLOWSPECS: "<scene>/<src>" -> allowed tods): an offending
 * line is classed as runtime-gated (not an offender) only when its key is in the map AND the map's allowed tods are
 * a subset of allowedTods(w) for every offending word w. Everything else stays an (ungated) offender in `hits`.
 */
export function lintSceneTods(scenes, runtimeGated = null) {
  const hits = [], gated = [];
  for (const sc of scenes) {
    const tods = Array.isArray(sc.tods) ? sc.tods : [];
    for (const line of sceneEnglishLines(sc)) {
      for (const w of [...new Set(timeWords(line.text))]) {
        const bad = tods.filter((t) => !allowedTods(w).includes(t));
        if (!bad.length) continue;
        const h = { id: `${sc.id}/${line.src}/${w}`, sceneId: sc.id, src: line.src, group: line.group, word: w, badTods: bad, text: line.text.slice(0, 120) };
        const g = runtimeGated && runtimeGated[`${sc.id}/${line.src}`];
        if (g && g.length && [...g].every((t) => allowedTods(w).includes(t))) gated.push({ ...h, gateTods: [...g] });
        else hits.push(h);
      }
    }
  }
  const gatedKeys = [...new Set(gated.map((h) => `${h.sceneId}/${h.src}`))].sort();
  const mapKeys = runtimeGated ? Object.keys(runtimeGated).sort() : [];
  const lines = new Set(hits.map((h) => `${h.sceneId}/${h.src}`));
  const by = (pred) => ({ pairs: hits.filter(pred).length, lines: new Set(hits.filter(pred).map((h) => `${h.sceneId}/${h.src}`)).size });
  return {
    hits,
    gated,
    gatedKeys,
    // A map key that gates no offending line (e.g. a vacuous or mis-addressed gate) is reported, and fails T3a-A2.
    unusedGateKeys: mapKeys.filter((k) => !gatedKeys.includes(k)),
    inventory: {
      "openers+arc.en+exitDrifts": by((h) => ["opener", "drift"].includes(h.group) && h.src !== "lingerDrift" || h.group === "arc"),
      "+arc bonus intro/outro": by((h) => ["opener", "drift", "arc", "arc-bonus"].includes(h.group) && h.src !== "lingerDrift"),
      "+lingerDrift": by((h) => ["opener", "drift", "arc", "arc-bonus"].includes(h.group)),
      "+quoteSpecs/flowSpecs (all)": by(() => true),
      quoteSpecs: by((h) => h.group === "quoteSpecs"),
      flowSpecs: by((h) => h.group === "flowSpecs"),
      totalLines: lines.size,
    },
  };
}

/**
 * Gap 9 (S14 trace, spec r3 §8 item 6), REPORT-ONLY: implicit late-day cues with no H-4 time word
 * ("light starting to slant low"). Flags a line when its scene can be picked for an early-day tod.
 * Never gated; the frozen H-4 TIME_WORD detector is unchanged.
 */
export const LATE_DAY_CUES = /\b(slant(?:s|ing)? low|golden hour|streetlights?|street ?lamps?|dusk|twilight|after dark|moon(?:light)?|stars? (?:are |come )?out|sun (?:is )?(?:going|goes|sinking|dipping) (?:down|low))\b/i;
const EARLY_DAY_TODS = ["early morning", "morning", "midday"];
export function lintLateDayCues(scenes) {
  const hits = [];
  for (const sc of scenes) {
    const early = (Array.isArray(sc.tods) ? sc.tods : []).filter((t) => EARLY_DAY_TODS.includes(t));
    if (!early.length) continue;
    for (const line of sceneEnglishLines(sc)) {
      const m = String(line.text).match(LATE_DAY_CUES);
      if (m) hits.push({ id: `${sc.id}/${line.src}`, group: line.group, cue: m[1].toLowerCase(), earlyTods: early, text: line.text.slice(0, 120) });
    }
  }
  return hits;
}

/** T1-S4: beat-opening template lines must carry 0 P2. */
function staticOpenerP2(scenes, hasSecondPerson) {
  const hits = [];
  for (const sc of scenes) for (const k of ["beat0Opens", "continueOpens", "resumeOpens"]) (sc[k] || []).forEach((t, i) => {
    if (hasSecondPerson(firstSentence(t))) hits.push({ id: `${sc.id}/${k}[${i}]`, text: t.slice(0, 120) });
  });
  return hits;
}

/** T1-S3: fbThoughts template literals in index.html (R1: banned unconditionally, no allow marker honoured). */
export function staticFbThoughtsP2(indexHtml, hasSecondPerson) {
  const start = indexHtml.indexOf("const fbThoughts = [");
  if (start < 0) return { found: false, hits: [] };
  const end = indexHtml.indexOf("];", start);
  const block = indexHtml.slice(start, end + 2);
  const lineNo0 = indexHtml.slice(0, start).split("\n").length;
  const hits = [];
  block.split("\n").forEach((ln, i) => {
    const lits = [...ln.matchAll(/`([^`]*)`/g)].map((m) => m[1].replace(/\$\{[^}]*\}/g, "X"));
    for (const lit of lits) if (hasSecondPerson(stripTarget(lit))) hits.push({ line: lineNo0 + i, text: lit.slice(0, 120) });
  });
  return { found: true, startLine: lineNo0, endLine: lineNo0 + block.split("\n").length - 1, hits };
}

function l2Hash(packs) {
  const canon = (v) => (Array.isArray(v) ? v.map(canon) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v);
  const ws = {};
  for (const lang of Object.keys(packs).sort()) for (const sid of Object.keys(packs[lang]).sort()) ws[`${lang}/${sid}`] = (packs[lang][sid] || {}).w || {};
  return sha256(JSON.stringify(canon(ws)));
}

// ── Beat analysis ───────────────────────────────────────────────────────────────────────────
function analyseBeat(fb, lang, tod, hasSecondPerson, bonusSurfaces = null) {
  const spans = (fb && fb.spans) || [];
  const en = spans.filter((s) => s[0] === "en").map((s) => stripTarget(s[1]));
  const opening = en.length ? firstSentence(en[0]) : "";
  const anyP2 = en.filter((t) => hasSecondPerson(t));
  const B = [], D = [], Dcjk = [], DcjkBonus = [], bonusPairs = [];
  for (let i = 0; i + 1 < spans.length; i++) {
    if (spans[i][0] !== "en" || spans[i + 1][0] !== lang) continue;
    const pair = { tail: spans[i][1].slice(-30), surface: spans[i + 1][1] };
    const isBonus = Boolean(bonusSurfaces && bonusSurfaces.has(String(spans[i + 1][1]).trim()));
    if (isRenderB(lang, spans[i][1], spans[i + 1][1])) (isBonus ? bonusPairs : B).push({ ...pair, cls: "B" });
    if (isRenderD(lang, spans[i][1], spans[i + 1][1])) (isBonus ? bonusPairs : D).push({ ...pair, cls: "D" });
    // R6 / G69a P3-1: bonus-slot metalinguistic glosses (e.g. ko-KR infinitive -다) are excluded from the
    // T2b-gated render Dcjk exactly as the static lint excludes them; they are kept as report-only DcjkBonus.
    if (CJK_VERB_MARKER[lang] && isRenderD(lang, spans[i][1], spans[i + 1][1], CJK_VERB_MARKER)) (isBonus ? DcjkBonus : Dcjk).push(pair);
  }
  const todHits = [];
  for (const t of en) for (const w of todContradictions(t, tod)) todHits.push(w);
  const grammar = [];
  if (GRAMMAR_DOUBLED.test(opening)) grammar.push("doubled");
  if (/ ,/.test(opening)) grammar.push("space-comma");
  if (GRAMMAR_PREP_END.test(opening.trim())) grammar.push("prep-end");
  // T2b-A9 (spec r4 §2, R13): rendered English span ending in ":" (raw span or with <t> stripped).
  const colonEnd = spans.filter((s) => s[0] === "en" && (COLON_END.test(String(s[1]).trim()) || COLON_END.test(stripTarget(s[1]).trim()))).map((s) => String(s[1]).trim());
  return { opening, openingP2: hasSecondPerson(opening), anyP2: anyP2.length > 0, B, D, Dcjk, DcjkBonus, bonusPairs, todHits, grammar, colonEnd, morningWord: en.some((t) => /\bmorning\b/i.test(t)) };
}

// ── Sweep ───────────────────────────────────────────────────────────────────────────────────
function metric() { return { count: 0, denom: 0, hits: [] }; }
function bump(m, hit, isHit) {
  m.denom++;
  if (isHit) { m.count++; if (m.hits.length < MAX_HITS) m.hits.push(hit); }
}

function planFor(matrix, packs) {
  const allLangs = Object.keys(packs);
  if (matrix === "full") return { langs: allLangs, tods: Object.keys(TOD_CLOCK), seeds: range(40), modes: ["stateless", "chained"], beat0Variants: beat0Variants(true) };
  if (matrix === "reduced") return { langs: ["es-AR", "sv-SE", "zh-CN", "fr-FR"], tods: ["morning", "evening", "late night"], seeds: range(5), modes: ["stateless"], beat0Variants: [["auto", ""], ["working", ""], ["auto", "I'm folding laundry"], ["working", "I'm folding laundry"]] };
  if (matrix === "reduced-diag") return { langs: ["es-AR", "zh-CN", "sv-SE"], tods: ["morning", "evening"], seeds: range(40), modes: ["stateless", "chained"], beat0Variants: [["auto", ""]] };
  throw new HarnessError(`unknown --matrix ${matrix}`);
}
function range(n) { return Array.from({ length: n }, (_, i) => i); }
function beat0Variants() {
  return [["auto", ""], ...ACTIVITIES.map((a) => [a, ""]), ...CUSTOM_NOTES.map((n) => ["auto", n])];
}

function sweep({ files, matrix, hasSecondPerson, guards, staticIds, todsOverride = null, langsOverride = null }) {
  const sb = makeSandbox(files, guards);
  const E = sb.LS_SCAFFOLD_ENGINE;
  const MS = sb.LS_MEANDER_SCENES;
  if (!E || typeof E.compileCompanionBeat !== "function") throw new HarnessError("LS_SCAFFOLD_ENGINE.compileCompanionBeat missing");
  const plan = planFor(matrix, MS.PACKS);
  if (todsOverride) plan.tods = todsOverride;
  if (langsOverride) {
    const bad = langsOverride.filter((l) => !plan.langs.includes(l));
    if (bad.length || !langsOverride.length) throw new HarnessError(`--langs not in the ${matrix} plan: ${bad.join(",") || "(empty)"}`);
    plan.langs = plan.langs.filter((l) => langsOverride.includes(l));
  }
  const colonSources = new Map(); // T2b-A9: rendered colon-ending English text -> beat count (all modes)
  const M = {};
  const get = (id) => (M[id] = M[id] || metric());
  const variety = {}; // `${lang}|${tod}` -> Set(sceneId) over seeds, stateless beat 0, auto variant
  const untracedB = [], untracedD = [];
  const t4aSessions = [], frameScenes = new Map(); // T4a-A1
  const callBeat = (cfg) => {
    try { return E.compileCompanionBeat(cfg); } catch (e) { throw new HarnessError(`compileCompanionBeat threw (${cfg.lang} ${cfg.worldContext.timeOfDay} seed ${cfg.sessionSeed} beat ${cfg.beatNum}): ${e.message}`); }
  };
  for (const mode of plan.modes) for (const lang of plan.langs) for (const tod of plan.tods) {
    const bonusCache = new Map();
    var bonusSurfacesFor = (sid, lg) => {
      const k = `${sid}|${lg}`;
      if (!bonusCache.has(k)) {
        const sc = MS.BY_ID[sid]; const pk = MS.PACKS[lg][sid] || {}; const set = new Set();
        for (const arc of ["arcA", "arcB"]) for (const mv of (sc && sc[arc]) || []) for (const seg of mv || []) if (seg && seg.bonus && pk.w && pk.w[seg.bonus]) set.add(String(pk.w[seg.bonus]).trim());
        bonusCache.set(k, set);
      }
      return bonusCache.get(k);
    };
    const todSet = new Set(MS.SCENES.filter((sc) => MS.PACKS[lang][sc.id] && Array.isArray(sc.tods) && sc.tods.includes(tod)).map((sc) => sc.id));
    for (const seed of plan.seeds) {
      let prevNext = "";
      const sess = []; // T4a: main-variant beats of this session
      for (let beat = 0; beat < 3; beat++) {
        const variants = beat === 0 ? plan.beat0Variants : [["auto", ""]];
        for (const [activity, note] of variants) {
          const world = worldFor(tod, activity, note);
          const cfg = { lang, startIdx: 0, goalIdx: 0, heardConcepts: {}, userFile: null, beatNum: beat, sessionSeed: seed + beat + 11, verifiedChunks: [], worldContext: world };
          if (mode === "chained" && beat > 0 && prevNext) cfg.prevNextSceneId = prevNext;
          const fb = callBeat(cfg);
          if (!fb || !Array.isArray(fb.spans) || !fb.spans.length) throw new HarnessError(`${lang} ${tod} seed ${seed} beat ${beat}: no spans`);
          const a = analyseBeat(fb, lang, tod, hasSecondPerson, bonusSurfacesFor(fb.meanderSceneId, lang));
          const sceneId = fb.meanderSceneId;
          const hit = (span) => ({ lang, tod, seed, beat, mode, activity, note, sceneId, span });
          const isMain = activity === "auto" && note === "";
          bump(get(`T1-A1.openingP2.${mode}`), hit(a.opening), a.openingP2);
          bump(get(`T1-A2.anyP2.${mode}`), hit(a.opening), a.anyP2);
          if (beat === 0) bump(get(`T1-A4.grammar.${mode}`), hit(`${a.grammar.join(",")}: ${a.opening}`), a.grammar.length > 0);
          bump(get(`T3a-A1.todContradiction.${mode}`), hit(a.todHits.join(",")), a.todHits.length > 0);
          bump(get(`T2b-A9.colonEnd.${mode}`), hit(a.colonEnd.join(" | ")), a.colonEnd.length > 0);
          for (const t of new Set(a.colonEnd)) colonSources.set(t, (colonSources.get(t) || 0) + 1);
          const closeHits = closeSpans(fb.spans); // T4b-A1 (Check 47 per-span rule), every beat incl. beat-0 variants
          bump(get(`T4b-A1.close.${mode}`), hit(closeHits.join(" | ")), closeHits.length >= 2);
          const fmt = (xs) => xs.map((x) => `${x.tail} [${x.surface}]`).join(" | ");
          bump(get(`render.B.${mode}`), hit(fmt(a.B)), a.B.length > 0);
          bump(get(`render.D.${mode}`), hit(fmt(a.D)), a.D.length > 0);
          bump(get(`render.Dcjk.${mode}`), hit(fmt(a.Dcjk)), a.Dcjk.length > 0);
          bump(get(`report.render.DcjkBonus.${mode}`), hit(fmt(a.DcjkBonus)), a.DcjkBonus.length > 0);
          bump(get(`report.render.bonusBD.${mode}`), hit(fmt(a.bonusPairs)), a.bonusPairs.length > 0);
          if (staticIds) for (const x of a.bonusPairs) if (!staticIds[x.cls === "B" ? "bonusB" : "bonusD"].has(`${sceneId}|${lang}|${x.surface}`)) (x.cls === "B" ? untracedB : untracedD).push(hit(`${x.tail} [${x.surface}]`));
          // T2a-A3 traceability: every render B/D hit maps to a static hit in the same scene + lang.
          if (staticIds) {
            // Trace by (scene, lang, surface) against the static w-slot hits plus the bonus-slot inventory.
            const ok = (classes, x) => classes.some((cls) => staticIds[cls].has(`${sceneId}|${lang}|${x.surface}`));
            for (const x of a.B) if (!ok(["B", "bonusB"], x)) untracedB.push(hit(`${x.tail} [${x.surface}]`));
            for (const x of a.D) if (!ok(["D", "bonusD"], x)) untracedD.push(hit(`${x.tail} [${x.surface}]`));
          }
          // T3a-A3: tod hard filter, for beats chosen by the !scene scoring branch.
          const scoringBranch = mode === "stateless" || beat === 0;
          if (scoringBranch && todSet.size) bump(get(`T3a-A3.todFilter.${mode}`), hit(`${sceneId} ∉ {${[...todSet].join(",")}}`), !todSet.has(sceneId));
          if (isMain) {
            if (mode === "chained" && beat > 0) {
              const want = String(prevNext).replace(/^[^:]+:/, "");
              const relaxed = Boolean(fb.narratorUpdate && fb.narratorUpdate.todRelaxed);
              bump(get("T3a-A6.handoffBroken.chained"), hit(`${sceneId} != ${want}`), !relaxed && sceneId !== want);
            }
            if (mode === "stateless" && beat > 0) bump(get("diag.handoffIgnored.stateless"), hit(sceneId), false);
            if (mode === "stateless" && beat === 0) (variety[`${lang}|${tod}`] = variety[`${lang}|${tod}`] || { scenes: new Set(), compatible: todSet.size }).scenes.add(sceneId);
            if (tod === "evening") bump(get(`diag.eveningMorningWord.${mode}`), hit(a.morningWord ? "morning" : ""), a.morningWord);
            if (tod === "morning") {
              const diagWords = a.todHits.filter((w) => ["afternoon", "evening", "tonight", "night", "sunset", "dinner"].includes(w));
              bump(get(`diag.morningLateWord.${mode}`), hit(diagWords.join(",")), diagWords.length > 0);
            }
            prevNext = (fb.narratorUpdate && fb.narratorUpdate.nextSceneId) || "";
            const closes = closingMoves(fb.spans);
            bump(get(`T4b-L1.closingMoves.${mode}`), hit(closes.join(" | ")), closes.length > 1);
            sess.push({ beat, sceneId, frames: enFrames(fb.spans), aside: hasByTheWay(fb.spans), bonus: hasBonusAside(fb.spans, lang, bonusSurfacesFor(sceneId, lang)) });
          }
        }
      }
      // T4a session-level metrics (one unit per session = lang x tod x seed x mode); A1 is scored after the
      // sweep so the template-frame set (frames seen under >= 2 scenes) is complete.
      t4aSessions.push({ lang, tod, seed, mode, sess });
      for (const b of sess) for (const f of b.frames) (frameScenes.get(f) || frameScenes.set(f, new Set()).get(f)).add(b.sceneId);
    }
  }
  const templateFrames = new Set([...frameScenes].filter(([, s]) => s.size >= 2).map(([f]) => f));
  for (const { lang, tod, seed, mode, sess } of t4aSessions) {
    const sHit = (span) => ({ lang, tod, seed, mode, scenes: sess.map((b) => b.sceneId).join(">"), span });
    const rep = repeatedFrames(sess, templateFrames);
    bump(get(`T4a-A1.frameRepeat.${mode}`), sHit(rep.map((r) => `b${r.beats.join("+b")}${r.sameScene ? "(same scene)" : ""}: ${r.frame}`).join(" | ")), rep.length > 0);
    const asides = sess.filter((b) => b.aside).map((b) => b.beat);
    bump(get(`T4a-A2.asideAllBeats.${mode}`), sHit(`"by the way" on beats ${asides.join(",")}`), asides.length > 2);
    const noBonus = sess.filter((b) => !b.bonus).map((b) => b.beat);
    bump(get(`T4a-A4.bonusMissing.${mode}`), sHit(`L2 bonus missing on beats ${noBonus.join(",")}`), noBonus.length > 0);
  }
  // stateless "handoff ignored": recompute properly from chained expectations
  delete M["diag.handoffIgnored.stateless"];
  const varietyOut = Object.fromEntries(Object.entries(variety).sort().map(([k, v]) => [k, { distinct: v.scenes.size, compatible: v.compatible, need: Math.min(3, v.compatible) }]));
  const colonOut = Object.fromEntries([...colonSources.entries()].sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0)));
  return { plan, metrics: Object.fromEntries(Object.entries(M).sort()), variety: varietyOut, colonSources: colonOut, untracedB: untracedB.slice(0, MAX_HITS), untracedD: untracedD.slice(0, MAX_HITS), untracedCount: { B: untracedB.length, D: untracedD.length } };
}

/** Stateless handoff-ignored count (diagnosis §5): beat b>0 scene != beat b-1 nextSceneId. */
function statelessHandoff({ files, guards, plan }) {
  const sb = makeSandbox(files, guards);
  const E = sb.LS_SCAFFOLD_ENGINE;
  const m = metric();
  for (const lang of plan.langs) for (const tod of plan.tods) for (const seed of plan.seeds) {
    let prev = "";
    for (let beat = 0; beat < 3; beat++) {
      const fb = E.compileCompanionBeat({ lang, startIdx: 0, goalIdx: 0, heardConcepts: {}, userFile: null, beatNum: beat, sessionSeed: seed + beat + 11, verifiedChunks: [], worldContext: worldFor(tod) });
      if (beat > 0) { const want = prev.replace(/^[^:]+:/, ""); bump(m, { lang, tod, seed, beat, sceneId: fb.meanderSceneId, span: `want ${want}` }, fb.meanderSceneId !== want); }
      prev = (fb.narratorUpdate && fb.narratorUpdate.nextSceneId) || "";
    }
  }
  return m;
}

/** T1-A3: skeleton-key formatMomentPhrase (main sandbox) === scaffold-engine fallback (standalone sandbox). */
function parityCheck(files, guards, hasSecondPerson) {
  const main = makeSandbox(files, guards);
  const solo = makeSandbox(files, guards, { only: ["scaffold-engine.js"] });
  const skF = main.LS_SKELETON_KEY && main.LS_SKELETON_KEY.formatMomentPhrase;
  const soloF = solo.LS_SCAFFOLD_ENGINE && solo.LS_SCAFFOLD_ENGINE.formatMomentPhrase;
  if (typeof skF !== "function" || typeof soloF !== "function") throw new HarnessError("formatMomentPhrase not reachable for T1-A3 parity");
  if (solo.LS_SKELETON_KEY) throw new HarnessError("standalone scaffold sandbox unexpectedly has LS_SKELETON_KEY");
  const m = metric();
  const p2 = metric();
  const inputs = [];
  for (const tod of Object.keys(TOD_CLOCK)) {
    for (const act of ["auto", ...ACTIVITIES]) inputs.push(worldFor(tod, act, ""));
    for (const n of [...CUSTOM_NOTES, "coffee shop", "I just woke up", "walking the dog in the rain", "at the coffee shop"]) inputs.push(worldFor(tod, "auto", n));
  }
  for (const w of inputs) {
    const a = skF(w), b = soloF(w);
    bump(m, { tod: w.timeOfDay, activity: w.activity, note: w.customNote, span: `${a} !== ${b}` }, a !== b);
    bump(p2, { tod: w.timeOfDay, activity: w.activity, note: w.customNote, span: `${a} || ${b}` }, hasSecondPerson(a) || hasSecondPerson(b));
  }
  return { parity: m, p2 };
}

// ── H-5 positive controls ───────────────────────────────────────────────────────────────────
function positiveControls(files, guards, hasSecondPerson) {
  const out = {};
  // T1: inject a beat-0 opener "You're {userMoment}." into COPIED scene objects (fresh sandbox only).
  const sb = makeSandbox(files, guards, {
    mutate: (MS) => {
      MS.SCENES.forEach((sc, i) => { const copy = { ...sc, beat0Opens: ["You're {userMoment}."] }; MS.SCENES[i] = copy; MS.BY_ID[sc.id] = copy; });
    },
  });
  const fb = sb.LS_SCAFFOLD_ENGINE.compileCompanionBeat({ lang: "es-AR", startIdx: 0, goalIdx: 0, heardConcepts: {}, userFile: null, beatNum: 0, sessionSeed: 11, verifiedChunks: [], worldContext: worldFor("morning") });
  out.T1 = analyseBeat(fb, "es-AR", "morning", hasSecondPerson).openingP2;
  // T2a: one synthetic class-A, B, C and D slot.
  const ctl = syntheticControls();
  const L = lintSlotFill(ctl.scenes, ctl.packs);
  out["T2a.A"] = L.A.length > 0; out["T2a.B"] = L.B.length > 0; out["T2a.C"] = L.C.length > 0; out["T2a.D"] = L.D.length > 0;
  // render-time B/D detectors
  out["render.B"] = isRenderB("sv-SE", "gives one last", "ett leende");
  out["render.D"] = isRenderD("sv-SE", "and it's", "det klarnar upp");
  // T3a: one arc line saying "afternoon" in a morning-only scene (static lint) + render detector.
  const t3 = lintSceneTods([{ id: "__control__", tods: ["morning"], arcA: [[{ en: "the afternoon sun hits the bench" }]] }]);
  out["T3a.static"] = t3.hits.length > 0;
  out["T3a.render"] = todContradictions("the afternoon sun", "morning").length > 0;
  out["evening.morningWord"] = todContradictions("this morning", "evening").length > 0;
  // T2b-A9 (R13): the pre-R13 #18 carrier must be detected; its R13 dash form must not.
  out["T2b-A9"] = analyseBeat({ spans: [["en", "Alright, the chime just dinged — that's it:"], ["es-AR", "listo"]] }, "es-AR", "morning", hasSecondPerson).colonEnd.length === 1
    && analyseBeat({ spans: [["en", "Alright, the chime just dinged — that's it —"], ["es-AR", "listo"]] }, "es-AR", "morning", hasSecondPerson).colonEnd.length === 0;
  // T4a-A1: one >=4-word frame shared by two beats with different scenes must hit; same scene must not.
  const fr = (sceneId, beat) => ({ beat, sceneId, frames: enFrames([["en", "Halfway through I catch myself thinking,"], ["es-AR", "che"]]) });
  const tpl = new Set(["halfway through i catch myself thinking"]);
  out["T4a.A1"] = repeatedFrames([fr("a", 0), fr("b", 2)]).length > 0 && repeatedFrames([fr("a", 0), fr("a", 2)]).length === 0
    && repeatedFrames([fr("a", 0), fr("a", 2)], tpl).length > 0 && repeatedFrames([fr("a", 0), fr("a", 2)], new Set()).length === 0;
  out["T4a.A2"] = hasByTheWay([["en", "Oh, by the way, to nod is"], ["es-AR", "asentir"]]) && !hasByTheWay([["en", "Oh, to nod is"], ["es-AR", "by the way"]]);
  out["T4a.A4"] = hasBonusAside([["en", "Oh, to nod is"], ["es-AR", "asentir"]], "es-AR", new Set(["asentir"])) && !hasBonusAside([["en", "Oh, to nod is"]], "es-AR", new Set(["asentir"]));
  // T4a-A3: G72c shape (sessionC = C0 + beat). Even C0: asides 3/3 in window 0; qIntros stride 2 collide at beat 3.
  const drift = t4a3Verdict([0, 1, 2, 3, 4, 5].map((b) => ({ aside: true, qi: (2 * b) % 6 })));
  const good = t4a3Verdict([0, 1, 2, 3, 4, 5].map((b) => ({ aside: b % 3 !== 1, qi: (3 + b) % 6 })));
  out["T4a.A3"] = drift.over && !drift.exact && !drift.allQ && !good.over && good.exact && good.allQ
    && qIntroIndex([["en", "Under my breath I basically murmur,"], ["es-AR", "che"]], ["Halfway through I catch myself thinking,", "Under my breath I basically murmur,"]) === 1;
  out["T4b.L1"] = closingMoves([["en", "Okay, snapping back to reality here."], ["en", "Alright, back to the plaza."]]).length === 2;
  // T4b-A1 (Check 47 per-span rule, §2 P2-2): two branch matches in ONE span count 1; two closing spans count 2.
  out["T4b.A1"] = closeSpans([["en", "Okay, snapping back — alright, back to reality"]]).length === 1
    && closeSpans([["en", "Okay, snapping back to reality here in <t>Lima</t>."], ["en", "Alright, back to the living room."]]).length === 2
    && closeSpans([["en", "Still half on that beach in my head here in Lima — and seriously, the daydream stands —"]]).length === 0;
  Object.assign(out, t1bControls(hasSecondPerson)); // -8: T1b detector/opening-span controls
  return out;
}

// ── T4a-A3: live userFile + applyTurnResult multi-beat sessions (G72c P1-1 regression) ─────────
// The sweep passes userFile: null, so seqOffset (= userFile stream.sessionSeq) is always 0 there. The live
// browser passes a stateful userFile and applyTurnResult bumps sessionSeq after every beat; G72c showed a
// sessionC that read seqOffset drifted +1 per beat (aside 3/3 or 1/3, qIntros stride 2). This drives 6-beat
// sessions exactly like index.html applyBeatNarratorToUserFile, for both caller seed shapes, and asserts
// sessionC is beat-invariant: aside on exactly 2 of every 3-beat window, 6 distinct qIntros over beats 0..5.
export const T4A3_CALLERS = Object.freeze({ fallback: 11, standard: 0 }); // sessionSeed = base + beat + k
export const T4A3_BEATS = 6;
/** qIntros list read from the app source (non-vacuity: missing list -> HarnessError). */
export function qIntrosOf(skSrc) {
  const m = /const qIntros = \[([\s\S]*?)\];/.exec(skSrc);
  const list = m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
  if (list.length < 2) throw new HarnessError("T4a-A3: qIntros list not found in skeleton-key.js");
  return list;
}
/** Index of the qIntro rendered in this beat's English, or -1. */
export function qIntroIndex(spans, qIntros) {
  const en = (spans || []).filter((s) => s && s[0] === "en").map((s) => normFrame(stripTarget(s[1]))).join(" | ");
  return qIntros.findIndex((q) => en.includes(normFrame(q)));
}
/** Session verdict from per-beat { aside, qi }: windows of 3 must hold exactly 2 asides; qIntros all distinct. */
export function t4a3Verdict(beats) {
  const win = [];
  for (let w = 0; w + 3 <= beats.length; w += 3) win.push(beats.slice(w, w + 3).filter((b) => b.aside).length);
  const qis = beats.map((b) => b.qi);
  const distinct = new Set(qis.filter((q) => q >= 0)).size;
  return { win, over: win.some((n) => n > 2), exact: win.every((n) => n === 2), qis, distinct, allQ: qis.every((q) => q >= 0) && distinct === beats.length };
}
function liveUserFileSessions({ files, guards, langs, tods, seeds }) {
  const FIXED = Date.UTC(2026, 0, 1, 12, 0, 0); // fixed clock: applyTurnResult stamps updatedAt; keep output deterministic
  const RealDate = Date, clock = { calls: 0 };
  function FixedDate(...a) { clock.calls++; if (!new.target) return new RealDate(FIXED).toString(); return a.length ? new RealDate(...a) : new RealDate(FIXED); }
  FixedDate.now = () => { clock.calls++; return FIXED; };
  FixedDate.parse = RealDate.parse; FixedDate.UTC = RealDate.UTC; FixedDate.prototype = RealDate.prototype;
  const sb = makeSandbox(files, { GuardedMath: guards.GuardedMath, GuardedDate: FixedDate });
  const E = sb.LS_SCAFFOLD_ENGINE, MS = sb.LS_MEANDER_SCENES, SK = sb.LS_SKELETON_KEY;
  if (!SK || typeof SK.applyTurnResult !== "function" || typeof SK.createEmptyUserFile !== "function") throw new HarnessError("T4a-A3: LS_SKELETON_KEY.applyTurnResult/createEmptyUserFile missing");
  const qIntros = qIntrosOf(files["skeleton-key.js"].toString("utf8"));
  const bonus = (sid, lg) => {
    const sc = MS.BY_ID[sid]; const pk = (MS.PACKS[lg] || {})[sid] || {}; const set = new Set();
    for (const arc of ["arcA", "arcB"]) for (const mv of (sc && sc[arc]) || []) for (const seg of mv || []) if (seg && seg.bonus && pk.w && pk.w[seg.bonus]) set.add(String(pk.w[seg.bonus]).trim());
    return set;
  };
  const out = {};
  for (const [caller, k] of Object.entries(T4A3_CALLERS)) {
    const c = { sessions: 0, over: 0, exact: 0, sixDistinct: 0, seqDrift: 0, bonusAll: 0, hits: [] };
    for (const lang of langs) for (const tod of tods) for (const seed of seeds) {
      const uf = SK.createEmptyUserFile("t4a3");
      SK.ensureLangProfile(uf, lang).stream.sessionSeq = seed % 5; // returning users: Q = 0..4 prior sessions
      const q0 = seed % 5;
      const beats = [];
      for (let beat = 0; beat < T4A3_BEATS; beat++) {
        const fb = E.compileCompanionBeat({ lang, startIdx: 0, goalIdx: 0, heardConcepts: {}, userFile: uf, beatNum: beat, sessionSeed: seed + beat + k, verifiedChunks: [], worldContext: worldFor(tod) });
        if (!fb || !Array.isArray(fb.spans) || !fb.spans.length) throw new HarnessError(`T4a-A3 ${caller} ${lang} ${tod} seed ${seed} beat ${beat}: no spans`);
        beats.push({ aside: hasByTheWay(fb.spans), bonus: hasBonusAside(fb.spans, lang, bonus(fb.meanderSceneId, lang)), qi: qIntroIndex(fb.spans, qIntros), scene: fb.meanderSceneId });
        // mirror index.html applyBeatNarratorToUserFile (skips when narratorUpdate is absent)
        const nu = fb.narratorUpdate && typeof fb.narratorUpdate === "object" ? fb.narratorUpdate : null;
        if (nu) SK.applyTurnResult(uf, lang, { narratorUpdate: nu, threadSummary: fb.threadSummary || fb.why || fb.themeWhy || "", stepInArc: fb.stepInArc || "anchor", focus: Array.isArray(fb.chunks) ? fb.chunks : [], themeId: fb.themeId || "", themeLabel: fb.themeLabel || "", lastThought: fb.lastThought || "", openerUsed: fb.openerUsed || fb.openerGreeting || "" });
      }
      const seqEnd = SK.ensureLangProfile(uf, lang).stream.sessionSeq;
      const v = t4a3Verdict(beats);
      c.sessions++; if (v.over) c.over++; if (v.exact) c.exact++; if (v.allQ) c.sixDistinct++; if (seqEnd - q0 === T4A3_BEATS) c.seqDrift++; if (beats.every((b) => b.bonus)) c.bonusAll++;
      if ((v.over || !v.exact || !v.allQ || !beats.every((b) => b.bonus)) && c.hits.length < MAX_HITS) c.hits.push({ lang, tod, seed, q0, byTheWayPerWindow: v.win, bonusBeats: beats.map((b) => (b.bonus ? 1 : 0)).join(""), qIntroIdx: v.qis, scenes: beats.map((b) => b.scene).join(">") });
    }
    out[caller] = c;
  }
  return { qIntros: qIntros.length, beats: T4A3_BEATS, clockCalls: clock.calls, callers: out };
}

// ── Calibration (H-5 baseline reproduction against a v45 copy) ──────────────────────────────
export const CALIBRATION = Object.freeze({
  "D1 first-sentence 2P (stateless, morning)": ["T1-A1.openingP2.stateless", "morning", 120],
  "D1 first-sentence 2P (chained, morning)": ["T1-A1.openingP2.chained", "morning", 120],
  "D2 B render (stateless, morning)": ["render.B.stateless", "morning", 19],
  "D2 B render (chained, morning)": ["render.B.chained", "morning", 23],
  "D2 D render (stateless, morning)": ["render.D.stateless", "morning", 19],
  "D2 D render (chained, morning)": ["render.D.chained", "morning", 9],
  "D3 tod morning (stateless)": ["diag.morningLateWord.stateless", "morning", 116],
  "D3 tod morning (chained)": ["diag.morningLateWord.chained", "morning", 190],
  "evening companion-body 'morning' (stateless)": ["diag.eveningMorningWord.stateless", "evening", 57],
});

// ── T1b opening-span acceptance (-8; spec r4 §3b T1b-H / T1b-A1 / T1b-A2; G73g checklist item 4) ──────────
// Ported 1:1 from the #8e scratch harness (v47-8e-scratch/scripts/t1b-acceptance.mjs, F0-F4 at full 10x3).
// Axis verifiedChunks ∈ { [] (docket shape), FIXTURE }. Modes: stateless, chained (prevNextSceneId carry).
// Entry kinds: fresh, resume (beat 0: streamState.interruptedAt + activeFocus -> resumeOpens).
// Opening span = the English before the first taught target span: leading target spans (the untaught
// fb.openerGreeting) are skipped, then "en" spans are concatenated up to the first non-"en" span, cut at the first
// inline <t> marker. Detector = hasSecondPerson (frozen, story-anchor-narrator.js).
// Fixtures: F0 = original H-3 fixture; F1-F3 widen per Neon R19d / G73e §2.2(4) (F1 2P/gloss-borne "you" intros,
// F2 first chunk with a 2P recall, F3 custom glosses absent from LS_PHRASE_MOMENTS); F4 = F0 with narrator-world.js
// stubbed (--no-world), so FALLBACK_LIFE_SCENES (opens + midStreamEntries) is the live opener source on beats 0-2.
// One process per part: --t1b-part fixture|empty (one app, one axis), then --t1b-combine appFx,appEmpty,refFx,refEmpty.
// The [] axis never reads the fixture, so one empty part per (app, world|no-world) serves every fixture.
export const T1B_FIXTURES = Object.freeze({
  F0: { rows: [{ p: "Buen día", m: "good morning" }, { p: "un café", m: "a coffee" }, { p: "tranqui", m: "relaxed" }], noWorld: false },
  F1: { rows: [{ p: "Nos vemos pronto", m: "see you soon" }, { p: "Tomate tu tiempo", m: "take your time" }, { p: "un poco cansado", m: "a bit tired" }], noWorld: false },
  F2: { rows: [{ p: "un poco lejos", m: "a bit far" }, { p: "un rollo de canela", m: "a cinnamon bun" }, { p: "otro café", m: "another coffee" }], noWorld: false },
  F3: { rows: [{ p: "susurrar", m: "to whisper softly" }, { p: "la lámpara", m: "the reading lamp" }, { p: "la cometa", m: "a paper kite" }], noWorld: false },
  F4: { rows: [{ p: "Buen día", m: "good morning" }, { p: "un café", m: "a coffee" }, { p: "tranqui", m: "relaxed" }], noWorld: true },
});
export const T1B_TODS = Object.freeze(["early morning", "morning", "midday", "afternoon", "evening", "night", "late night"]);
const NO_WORLD_STUB = Buffer.from("/* stubbed: --no-world (T1b F4) */\n");

export function t1bOpeningSpan(spans) {
  let out = ""; let started = false;
  for (const s of spans || []) {
    if (s[0] !== "en" && !started) continue;
    if (s[0] !== "en") break;
    started = true;
    const t = String(s[1] || ""); const k = t.indexOf("<t>");
    if (k >= 0) { out += " " + t.slice(0, k); break; }
    out += " " + t;
  }
  return out.trim();
}

const canonJson = (v) => (Array.isArray(v) ? v.map(canonJson) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canonJson(v[k])])) : v);
const guardTotal = (c) => c.dateNow + c.dateNoArg + c.random;

/** One (app, axis) T1b sweep. axis "fixture" uses T1B_FIXTURES[fixtureId]; axis "empty" uses verifiedChunks []. */
export async function t1bPart({ app, axis, fixtureId = "F0", seeds = 10, beats = 3, langs: langsOnly = null }) {
  const fx = T1B_FIXTURES[fixtureId];
  if (!fx) throw new HarnessError(`unknown --fixture ${fixtureId} (F0..F4)`);
  if (axis !== "fixture" && axis !== "empty") throw new HarnessError(`--t1b-part must be fixture|empty (got ${axis})`);
  const files = readApp(app);
  if (fx.noWorld) files["narrator-world.js"] = NO_WORLD_STUB;
  const { hasSecondPerson } = await import(pathToFileURL(path.join(app, "story-anchor-narrator.js")).href);
  if (typeof hasSecondPerson !== "function") throw new HarnessError("story-anchor-narrator.js does not export hasSecondPerson");
  const guards = makeGuards();
  const sb = makeSandbox(files, guards);
  const E = sb.LS_SCAFFOLD_ENGINE;
  const allLangs = Object.keys(sb.LS_MEANDER_SCENES.PACKS).sort();
  const unknown = (langsOnly || []).filter((l) => !allLangs.includes(l));
  if (unknown.length) throw new HarnessError(`--langs: unknown language(s) ${unknown.join(",")}`);
  const langs = langsOnly ? allLangs.filter((l) => langsOnly.includes(l)) : allLangs; // shard / mutant subset; full = all 18
  const M = {}; const nd = { fresh: 0, resume: 0 }; const digest = crypto.createHash("sha256"); const hits = new Map(); const openers = new Set();
  const bumpT = (k, on, ex) => { const m = (M[k] = M[k] || { count: 0, denom: 0 }); m.denom++; if (on) { m.count++; if (ex != null) hits.set(`${k} :: ${ex}`, (hits.get(`${k} :: ${ex}`) || 0) + 1); } };
  for (const mode of ["stateless", "chained"]) for (const entry of ["fresh", "resume"]) for (const lang of langs) for (const tod of T1B_TODS) for (let seed = 0; seed < seeds; seed++) {
    let prevNext = "";
    for (let beat = 0; beat < beats; beat++) {
      const cfg = { lang, startIdx: 0, goalIdx: 0, heardConcepts: {}, userFile: null, beatNum: beat, sessionSeed: seed + beat + 11, verifiedChunks: axis === "fixture" ? fx.rows : [], worldContext: worldFor(tod) };
      if (entry === "resume") cfg.userFile = { languages: { [lang]: { stream: { interruptedAt: beat === 0 ? 1 : 0, activeFocus: ["Buen día"], lastBeatChunks: [] } } } };
      if (mode === "chained" && beat > 0 && prevNext) cfg.prevNextSceneId = prevNext;
      let fb; const n0 = guardTotal(guards.counter);
      try { fb = E.compileCompanionBeat(cfg); nd[entry] += guardTotal(guards.counter) - n0; } catch (e) { bumpT(`THROW.${axis}`, true, e.message); continue; }
      digest.update(JSON.stringify([mode, entry, lang, tod, seed, beat, fb && fb.spans]));
      const op = t1bOpeningSpan(fb && fb.spans);
      const p2 = hasSecondPerson(op);
      bumpT(`A1.${axis}.${mode}.${entry}.all`, p2, op.replace(/Tuesday/g, "{day}").slice(0, 160));
      if (beat === 0) { bumpT(`A1.${axis}.${mode}.${entry}.beat0`, p2, null); openers.add(op); bumpT(`reach.${axis}.${mode}.${entry}.beat0.isResuming`, !!(fb && fb.isResuming), null); }
      prevNext = (fb && fb.narratorUpdate && fb.narratorUpdate.nextSceneId) || "";
    }
  }
  return {
    harnessVersion: HARNESS_VERSION, t1bPart: axis, app, appBlobShas: Object.fromEntries(HASHED_FILES.map((f) => [f, gitBlobSha(files[f])])),
    seeds, beats, langs, fixtureId: axis === "fixture" ? fixtureId : null, noWorld: fx.noWorld, fixture: axis === "fixture" ? fx.rows : [],
    momentHits: fx.rows.map((c) => !!sb.LS_PHRASE_MOMENTS.getMoment(c.m)),
    packHash: sha256(JSON.stringify(canonJson(sb.LS_MEANDER_SCENES.PACKS))),
    M, nd, guards: { ...guards.counter }, digest: digest.digest("hex"),
    top: [...hits].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, 40), distinctBeat0Openers: openers.size,
  };
}

/** T1b positive controls (H-5 non-vacuity; also folded into positiveControls() at -8). */
export function t1bControls(hasSecondPerson) {
  return {
    "T1b.detector.howIsYour": hasSecondPerson("Nice. How is your Tuesday going with the morning underway?") === true,
    "T1b.detector.resume": hasSecondPerson("Oh hey, you're back, I was in the kitchen.") === true,
    "T1b.detector.firstPerson": hasSecondPerson("tiny corners I'd completely miss otherwise.") === false,
    "T1b.span": t1bOpeningSpan([["es-AR", "¡Hola!"], ["en", "A. How is your day?"], ["es-AR", "x"], ["en", "you"]]) === "A. How is your day?"
      && t1bOpeningSpan([["en", "One <t>dos</t> you"]]) === "One",
  };
}

/** Combine 4 parts (app fixture, app [], ref fixture, ref []) into the T1b gates. */
export function t1bCombine([af, ae, rf, re], hasSecondPerson) {
  const shape = [af, ae, rf, re].map((p) => p.t1bPart).join(",");
  if (shape !== "fixture,empty,fixture,empty") throw new HarnessError(`--t1b-combine needs appFixture,appEmpty,refFixture,refEmpty (got ${shape})`);
  if (af.fixtureId !== rf.fixtureId) throw new HarnessError(`fixture mismatch app ${af.fixtureId} vs ref ${rf.fixtureId}`);
  if (![ae, rf, re].every((p) => p.noWorld === af.noWorld && p.seeds === af.seeds && p.beats === af.beats && JSON.stringify(p.langs) === JSON.stringify(af.langs))) throw new HarnessError("T1b parts disagree on noWorld/seeds/beats/langs");
  if (af.app !== ae.app || rf.app !== re.app) throw new HarnessError("T1b parts: app/ref dirs do not pair up");
  if (![af, ae, rf, re].every((p) => p.harnessVersion === HARNESS_VERSION)) throw new HarnessError("T1b parts from a different HARNESS_VERSION");
  const sum = (M, pfx) => Object.entries(M).filter(([k]) => k.startsWith(pfx)).reduce((a, [, v]) => a + v.count, 0);
  const den = (M, pfx) => Object.entries(M).filter(([k]) => k.startsWith(pfx)).reduce((a, [, v]) => a + v.denom, 0);
  const control = { ...t1bControls(hasSecondPerson), "T1b.refFiresOnBase": sum(rf.M, "A1.fixture.") > 0 };
  const reachResume = (M) => ["stateless", "chained"].every((m) => (M[`reach.fixture.${m}.resume.beat0.isResuming`] || {}).count > 0);
  const pick = (M) => Object.fromEntries(Object.entries(M).filter(([k]) => k.startsWith("A1.") || k.startsWith("reach.")).map(([k, v]) => [k, `${v.count}/${v.denom}`]));
  const out = {
    harnessVersion: HARNESS_VERSION, t1b: { fixtureId: af.fixtureId, noWorld: af.noWorld, seeds: af.seeds, beats: af.beats, langs: af.langs, fullLangAxis: af.langs.length === 18, fixture: af.fixture, momentHits: af.momentHits },
    parts: { app: af.app, ref: rf.app }, appBlobShas: af.appBlobShas, refBlobShas: rf.appBlobShas, controls: control,
    A1: { app: pick(af.M), ref: pick(rf.M), appTotal: `${sum(af.M, "A1.fixture.")}/${den(af.M, "A1.fixture.")}` },
    A1empty: { app: sum(ae.M, "A1.empty."), ref: sum(re.M, "A1.empty."), denom: den(ae.M, "A1.empty."), reportOnly: true },
    packHash: { app: af.packHash, ref: rf.packHash, appEmpty: ae.packHash },
    emptyDigest: { app: ae.digest, ref: re.digest }, fixtureDigest: { app: af.digest, ref: rf.digest },
    nondeterministic: Object.fromEntries(["fresh", "resume"].map((e) => [e, [af, ae, rf, re].reduce((a, p) => a + p.nd[e], 0)])),
    distinctBeat0Openers: { app: af.distinctBeat0Openers, ref: rf.distinctBeat0Openers },
    topApp: af.top, topRef: rf.top.slice(0, 15),
  };
  out.gates = {
    "T1b-A1 opening-span P2 = 0/N (fixture axis, both modes, every beat, fresh+resume)": sum(af.M, "A1.fixture.") === 0 && den(af.M, "A1.fixture.") > 0 && !af.M["THROW.fixture"],
    "T1b-A2 pack.* canonical sha256 equal to ref": af.packHash === rf.packHash && ae.packHash === rf.packHash,
    "T1b-A2 [] axis render digest byte-equal to ref (meander path untouched)": ae.digest === re.digest,
    "T1b-H5 non-vacuity: detector/span controls hold and the detector fires on the ref tree": Object.values(control).every(Boolean),
    "T1b resume entry reached (isResuming at beat 0, both modes, app and ref)": reachResume(af.M) && reachResume(rf.M),
    "T1b no THROW on any axis": !af.M["THROW.fixture"] && !ae.M["THROW.empty"] && !rf.M["THROW.fixture"] && !re.M["THROW.empty"],
    "T1b Date/Math.random never reached on userFile:null (fresh) entries (resume clock reads reported)": out.nondeterministic.fresh === 0,
  };
  out.pass = Object.values(out.gates).every(Boolean);
  return out;
}

async function t1bMain(args) {
  const outPath = guardOutPath(args.out || (() => { throw new HarnessError("T1b modes need --out"); })());
  if (args.t1bPart) {
    const res = await t1bPart({ app: args.app, axis: args.t1bPart, fixtureId: args.fixture, seeds: args.seeds, beats: args.beats, langs: args.langs || null });
    fs.writeFileSync(outPath, JSON.stringify(res, null, 1) + "\n");
    console.log(`${HARNESS_VERSION} t1b part=${res.t1bPart} fixture=${args.fixture} noWorld=${res.noWorld} digest=${res.digest.slice(0, 16)} pack=${res.packHash.slice(0, 16)} openers=${res.distinctBeat0Openers} fresh-nondet=${res.nd.fresh}`);
    for (const [k, v] of Object.entries(res.M)) console.log(k, `${v.count}/${v.denom}`);
    process.exitCode = 0; return;
  }
  const parts = args.t1bCombine.map((p) => JSON.parse(fs.readFileSync(p, "utf8")));
  const { hasSecondPerson } = await import(pathToFileURL(path.join(args.app, "story-anchor-narrator.js")).href);
  const out = t1bCombine(parts, hasSecondPerson);
  fs.writeFileSync(outPath, JSON.stringify(out, null, 1) + "\n");
  for (const [k, v] of Object.entries(out.A1.app)) console.log(k, v, "| ref", out.A1.ref[k] || "-");
  console.log("A1 [] axis (report-only)", JSON.stringify(out.A1empty));
  console.log("pack", out.packHash.app.slice(0, 16), out.packHash.ref.slice(0, 16), "| [] digest", out.emptyDigest.app.slice(0, 16), out.emptyDigest.ref.slice(0, 16));
  for (const [k, v] of Object.entries(out.gates)) console.log(v ? "PASS" : "FAIL", k);
  for (const [k, v] of out.topApp.slice(0, 15)) console.log("HIT", v, k);
  process.exitCode = out.pass ? 0 : 1;
}

// ── Main ────────────────────────────────────────────────────────────────────────────────────
function parseArgs(argv) {
  const a = { app: path.resolve(HERE, ".."), matrix: "reduced", out: null, tickets: ["T1", "T2a", "T2b", "T3a"], refApp: null, baseline: null, a2Baseline: null, cScope: C_SCOPE_DEFAULT, determinism: false };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i], v = () => { if (i + 1 >= argv.length) throw new HarnessError(`${k} needs a value`); return argv[++i]; };
    if (k === "--app") a.app = path.resolve(v());
    else if (k === "--matrix") a.matrix = v();
    else if (k === "--out") a.out = v();
    else if (k === "--tickets") a.tickets = v().split(",").map((s) => s.trim()).filter(Boolean);
    else if (k === "--ref-app") a.refApp = path.resolve(v());
    else if (k === "--baseline") a.baseline = path.resolve(v());
    else if (k === "--a2-baseline") a.a2Baseline = parseA2Baseline(v()); // G69a P3-2: "n" or "stateless,chained"
    else if (k === "--c-scope") a.cScope = v();
    else if (k === "--determinism") a.determinism = true;
    else if (k === "--langs") a.langs = v().split(",").map((s) => s.trim()).filter(Boolean);
    else if (k === "--t1b-part") a.t1bPart = v();
    else if (k === "--t1b-combine") a.t1bCombine = v().split(",").map((s) => path.resolve(s.trim()));
    else if (k === "--fixture") a.fixture = v();
    else if (k === "--seeds") a.seeds = posInt(k, v());
    else if (k === "--beats") a.beats = posInt(k, v());
    else throw new HarnessError(`unknown argument ${k}`);
  }
  if (a.t1bPart && a.t1bCombine) throw new HarnessError("--t1b-part and --t1b-combine are exclusive");
  if (a.t1bCombine && a.t1bCombine.length !== 4) throw new HarnessError("--t1b-combine needs 4 paths: appFixture,appEmpty,refFixture,refEmpty");
  if (!a.t1bPart && !a.t1bCombine && (a.fixture || a.seeds || a.beats)) throw new HarnessError("--fixture/--seeds/--beats apply to T1b modes only");
  if (a.fixture && !T1B_FIXTURES[a.fixture]) throw new HarnessError(`unknown --fixture ${a.fixture} (F0..F4)`);
  a.fixture = a.fixture || "F0"; a.seeds = a.seeds || 10; a.beats = a.beats || 3;
  return a;
}

function posInt(k, s) { if (!/^[1-9]\d*$/.test(s)) throw new HarnessError(`${k} must be a positive integer (got "${s}")`); return Number(s); }

/** --a2-baseline: a single integer for both modes, or "stateless,chained" (e.g. 68993,69718). */
export function parseA2Baseline(s) {
  const parts = String(s).split(",").map((x) => x.trim());
  const ok = (x) => /^\d+$/.test(x);
  if (parts.length === 1 && ok(parts[0])) return { stateless: Number(parts[0]), chained: Number(parts[0]) };
  if (parts.length === 2 && parts.every(ok)) return { stateless: Number(parts[0]), chained: Number(parts[1]) };
  throw new HarnessError(`--a2-baseline must be <n> or <stateless>,<chained> (got "${s}")`);
}

/** R7 / G69a P3-4: per-(lang, tod) distinct beat-0 scenes over seeds 0-39 (stateless, auto variant). Returns sorted id lists. */
function varietyOf(files, guards, langs, tods, seeds) {
  const sb = makeSandbox(files, guards);
  const E = sb.LS_SCAFFOLD_ENGINE;
  const out = {};
  for (const lang of langs) for (const tod of tods) {
    const s = new Set();
    for (const seed of seeds) s.add(E.compileCompanionBeat({ lang, startIdx: 0, goalIdx: 0, heardConcepts: {}, userFile: null, beatNum: 0, sessionSeed: seed + 11, verifiedChunks: [], worldContext: worldFor(tod) }).meanderSceneId);
    out[`${lang}|${tod}`] = [...s].sort();
  }
  return out;
}

export function guardOutPath(p) {
  const abs = path.resolve(p);
  const ws = path.join(os.homedir(), "workspace") + path.sep;
  let parent = path.dirname(abs);
  try { parent = fs.realpathSync(parent); } catch { throw new HarnessError(`--out parent does not exist: ${path.dirname(abs)}`); }
  const real = path.join(parent, path.basename(abs));
  if (real === "/tmp" || real.startsWith("/tmp/") || real.startsWith("/var/tmp/") || abs.startsWith("/tmp/")) throw new HarnessError(`--out refused: under /tmp (${real})`);
  if (!real.startsWith(ws)) throw new HarnessError(`--out refused: outside ~/workspace (${real})`);
  return real;
}

export async function run(args) {
  const files = readApp(args.app);
  const appBlobShas = Object.fromEntries(HASHED_FILES.map((f) => [f, gitBlobSha(files[f])]));
  const narrator = await import(pathToFileURL(path.join(args.app, "story-anchor-narrator.js")).href);
  const hasSecondPerson = narrator.hasSecondPerson;
  if (typeof hasSecondPerson !== "function") throw new HarnessError("story-anchor-narrator.js does not export hasSecondPerson");
  const guards = makeGuards();

  // H-5 positive controls first: a passing control means a vacuous detector -> exit 2.
  const controls = positiveControls(files, guards, hasSecondPerson);
  const vacuous = Object.entries(controls).filter(([, detected]) => !detected).map(([k]) => k);

  // Static layer.
  const base = makeSandbox(files, guards);
  const MS = base.LS_MEANDER_SCENES;
  const lint = lintSlotFill(MS.SCENES, MS.PACKS, { cScope: args.cScope });
  const lintKeyScope = lintSlotFill(MS.SCENES, MS.PACKS, { cScope: "key" });
  const staticIds = Object.fromEntries(Object.entries(lint).map(([k, v]) => [k, new Set(v.map((h) => `${h.sceneId}|${h.lang}|${h.surface}`))]));
  const runtimeGated = (base.LS_SKELETON_KEY && base.LS_SKELETON_KEY.T3A_RUNTIME_GATED_FLOWSPECS) || null;
  const todLint = lintSceneTods(MS.SCENES, runtimeGated);
  const lateCues = lintLateDayCues(MS.SCENES);
  const openerP2 = staticOpenerP2(MS.SCENES, hasSecondPerson);
  const fbThoughts = staticFbThoughtsP2(files["index.html"].toString("utf8"), hasSecondPerson);
  const coverage = {};
  for (const lang of Object.keys(MS.PACKS)) for (const tod of Object.keys(TOD_CLOCK)) coverage[`${lang}|${tod}`] = MS.SCENES.filter((sc) => MS.PACKS[lang][sc.id] && (sc.tods || []).includes(tod)).length;
  const coverageLow = Object.entries(coverage).filter(([, n]) => n < 2);
  const l2 = l2Hash(MS.PACKS);
  let l2Ref = null;
  if (args.refApp) {
    const rf = readApp(args.refApp);
    const rsb = makeSandbox(rf, makeGuards());
    l2Ref = l2Hash(rsb.LS_MEANDER_SCENES.PACKS);
  }
  const parity = parityCheck(files, guards, hasSecondPerson);

  // Baseline gate (T2a-C3).
  let baselineGate = null;
  if (args.baseline) {
    const bl = JSON.parse(fs.readFileSync(args.baseline, "utf8"));
    const known = new Map((bl.hits || []).map((h) => [h.id + "#" + h.class, h]));
    const now = [];
    for (const cls of [...CALIBRATED_CLASSES, ...REPORT_CLASSES]) for (const h of lint[cls]) now.push(h.id + "#" + cls);
    const nowSet = new Set(now);
    const newHits = now.filter((id) => !known.has(id));
    const reappeared = [...known.values()].filter((h) => h.fixed === true && nowSet.has(h.id + "#" + h.class)).map((h) => h.id + "#" + h.class);
    baselineGate = { baselineFile: path.basename(args.baseline), newHits, reappeared, pass: newHits.length === 0 && reappeared.length === 0 };
  }

  // Sweep.
  const sw = sweep({ files, matrix: args.matrix, hasSecondPerson, guards, staticIds, langsOverride: args.langs || null });
  if (args.matrix === "reduced-diag" || args.matrix === "full") sw.metrics["diag.handoffIgnored.stateless"] = statelessHandoff({ files, guards, plan: { ...sw.plan, tods: ["morning"] } });

  // Calibration (reduced-diag only): split morning / evening counts.
  let calibration = null;
  if (args.matrix === "reduced-diag") {
    const byTod = {};
    for (const tod of ["morning", "evening"]) {
      const s = sweep({ files, matrix: "reduced-diag", hasSecondPerson, guards, staticIds, todsOverride: [tod] });
      byTod[tod] = s.metrics;
    }
    calibration = {};
    for (const [label, [mid, tod, want]] of Object.entries(CALIBRATION)) {
      const got = byTod[tod][mid] ? byTod[tod][mid].count : null;
      const denom = byTod[tod][mid] ? byTod[tod][mid].denom : null;
      calibration[label] = { metric: mid, tod, expected: want, got, denom, match: got === want };
    }
    calibration.__evening = Object.fromEntries(Object.entries(byTod.evening).map(([k, v]) => [k, `${v.count}/${v.denom}`]));
    calibration.__morning = Object.fromEntries(Object.entries(byTod.morning).map(([k, v]) => [k, `${v.count}/${v.denom}`]));
  }

  // R7: per-cell v45 variety from --ref-app, only when T3a is gated (keeps T1/T2a-only runs unchanged).
  // Spec r4 §6 [r4-P] T3a-A5: distinct_v45_tod_compatible counts only the ref's scenes s with tod ∈ tods_T3a(s), where
  // tods_T3a is the CANDIDATE's (post-T3a, R3-narrowed) scene.tods; compatible_pool = sw.variety[k].compatible.
  let refVariety = null, refVarietyCompat = null, a5 = null;
  if (args.refApp && args.tickets.includes("T3a")) {
    const refSets = varietyOf(readApp(args.refApp), makeGuards(), sw.plan.langs, sw.plan.tods, sw.plan.seeds);
    const todsT3a = Object.fromEntries(MS.SCENES.map((sc) => [sc.id, Array.isArray(sc.tods) ? sc.tods : []]));
    refVariety = Object.fromEntries(Object.entries(refSets).map(([k, ids]) => [k, ids.length]));
    refVarietyCompat = Object.fromEntries(Object.entries(refSets).map(([k, ids]) => { const tod = k.split("|")[1]; return [k, ids.filter((id) => (todsT3a[id] || []).includes(tod)).length]; }));
    a5 = {};
    for (const [k, v] of Object.entries(sw.variety)) {
      const floor = Math.min(refVarietyCompat[k] ?? 0, v.compatible);
      a5[k] = { distinctPost: v.distinct, v45TodCompatible: refVarietyCompat[k] ?? 0, compatiblePool: v.compatible, floor, pass: v.distinct >= floor, r3Raw: { v45: refVariety[k] ?? 0, pass: v.distinct >= (refVariety[k] ?? 0) }, r3Min3: { need: v.need, pass: v.distinct >= v.need } };
    }
  }

  const dateCalls = { ...guards.counter };
  const nondeterministic = dateCalls.dateNow + dateCalls.dateNoArg + dateCalls.random;

  // Gates.
  const T = new Set(args.tickets);
  const gates = {};
  const mCount = (id) => (sw.metrics[id] ? sw.metrics[id].count : 0);
  const modes = sw.plan.modes;
  if (T.has("T1")) {
    gates["T1-A1 opening P2 = 0 (both modes)"] = modes.every((m) => mCount(`T1-A1.openingP2.${m}`) === 0);
    gates["T1-A2 any P2 <= v45 baseline (R1: report-only)"] = args.a2Baseline == null ? "report-only" : modes.every((m) => mCount(`T1-A2.anyP2.${m}`) <= args.a2Baseline[m]);
    gates["T1-A3 formatMomentPhrase parity 100%"] = parity.parity.count === 0;
    gates["T1-A3 parity outputs carry 0 P2"] = parity.p2.count === 0;
    gates["T1-A4 beat-0 grammar smoke = 0"] = modes.every((m) => mCount(`T1-A4.grammar.${m}`) === 0);
    gates["T1-S3 fbThoughts 0 P2 (R1: unconditional)"] = fbThoughts.found && fbThoughts.hits.length === 0;
    gates["T1-S4 beat-opening template lines 0 P2"] = openerP2.length === 0;
    if (l2Ref) gates["T1-A5 L2 pack.w hash equal to --ref-app"] = l2 === l2Ref;
  }
  if (T.has("T2a")) {
    gates["T2a-C3 no new slot-fill hits vs baseline"] = baselineGate ? baselineGate.pass : "no --baseline given";
    gates["T2a-A3 render B/D traced to static IDs"] = sw.untracedCount.B === 0 && sw.untracedCount.D === 0;
  }
  if (T.has("T2b")) {
    const zero = (cls) => ["es-AR", "sv-SE", "zh-CN"].every((l) => !lint[cls].some((h) => h.lang === l));
    gates["T2b-A1 static B=C=D=0 (es-AR, sv-SE, zh-CN)"] = zero("B") && zero("C") && zero("D");
    gates["T2b-A3 render B=0 and D=0 (both modes)"] = modes.every((m) => mCount(`render.B.${m}`) === 0 && mCount(`render.D.${m}`) === 0);
    // R6 (spec r3): Dcjk stays OUT of calibrated class D (H-5 19/9 exact) but Dcjk = 0 is a mandatory T2b gate.
    gates["T2b-A8 static Dcjk = 0 (R6)"] = lint.Dcjk.length === 0;
    gates["T2b-A8 render Dcjk = 0, non-bonus (both modes, R6)"] = modes.every((m) => mCount(`render.Dcjk.${m}`) === 0);
    // Spec r4 §2 (G72e P1-3, Neon R13): 0 rendered English spans ending in ":" (full matrix, both modes).
    gates["T2b-A9 colon-ending English = 0 (both modes, R13)"] = modes.every((m) => mCount(`T2b-A9.colonEnd.${m}`) === 0);
  }
  if (T.has("T3a")) {
    gates["T3a-A1 tod contradiction = 0 (both modes)"] = modes.every((m) => mCount(`T3a-A1.todContradiction.${m}`) === 0);
    // Spec r4 §8.10 Step 4(e): 0 UNGATED offenders, and the runtime-gated key set equals exactly the 4 R17 keys.
    gates["T3a-A2 check-44 static lint = 0 ungated; runtime-gated keys == R17 4 exactly"] = todLint.hits.length === 0
      && todLint.unusedGateKeys.length === 0 && JSON.stringify(todLint.gatedKeys) === JSON.stringify(T3A_C6_GATED_KEYS);
    gates["T3a-A3 tod hard filter 100%"] = modes.every((m) => mCount(`T3a-A3.todFilter.${m}`) === 0);
    gates["T3a-A4 coverage >= 2 per (lang, tod)"] = coverageLow.length === 0;
    // Spec r4 §6 [r4-P] (P1-2): A5 = distinct_post >= min(distinct_v45_tod_compatible, compatible_pool) per cell.
    // r3's raw >= v45 and min(3, compatible) are A5r, report-only (expected to fail in ~48-56 cells).
    gates["T3a-A5 [r4-P] distinct_post >= min(v45 tod-compatible, compatible_pool) per (lang, tod) cell"] = a5 ? Object.values(a5).every((c) => c.pass) : "needs --ref-app";
    gates["T3a-A5r r3 raw >= v45 / >= min(3, compatible) (report-only)"] = a5
      ? `report-only: raw ${Object.values(a5).filter((c) => !c.r3Raw.pass).length} cell(s) below v45; min3 ${Object.values(a5).filter((c) => !c.r3Min3.pass).length} cell(s) below`
      : `report-only: min3 ${Object.values(sw.variety).filter((v) => v.distinct < v.need).length} cell(s) below`;
    if (modes.includes("chained")) gates["T3a-A6 handoff broken = 0 (chained)"] = mCount("T3a-A6.handoffBroken.chained") === 0;
  }
  const live = T.has("T4a") ? liveUserFileSessions({ files, guards, langs: sw.plan.langs, tods: sw.plan.tods.slice(0, 2), seeds: sw.plan.seeds.length >= 40 ? sw.plan.seeds : range(40) }) : null;
  if (T.has("T4a")) {
    const lc = live.callers, callers = Object.keys(lc);
    gates["T4a-A3 live userFile+applyTurnResult: 0 sessions with \"by the way\" on >2/3 beats (fallback seed+b+11, standard seed+b)"] = callers.every((c) => lc[c].sessions > 0 && lc[c].over === 0);
    gates["T4a-A3 live userFile+applyTurnResult: 100% exact 2/3 \"by the way\" cadence (both callers)"] = callers.every((c) => lc[c].exact === lc[c].sessions);
    gates["T4a-A3 live userFile+applyTurnResult: 6 distinct qIntros over beats 0..5 (both callers)"] = callers.every((c) => lc[c].sixDistinct === lc[c].sessions);
    gates["T4a-A3 non-vacuous: applyTurnResult advanced sessionSeq every beat (both callers)"] = callers.every((c) => lc[c].seqDrift === lc[c].sessions);
    gates["T4a-A1 0 repeated >=4-word English frames across beats (scenes differ; same scene: template frames) (both modes)"] = modes.every((m) => mCount(`T4a-A1.frameRepeat.${m}`) === 0);
    gates["T4a-A2 English \"by the way\" on <=2 of 3 beats (both modes)"] = modes.every((m) => mCount(`T4a-A2.asideAllBeats.${m}`) === 0);
    gates["T4a-A4 L2 bonus span kept on every beat (R15 allowBonus preserved) (both modes)"] = modes.every((m) => mCount(`T4a-A4.bonusMissing.${m}`) === 0);
    gates["T4a-A4 live userFile: L2 bonus span on all 6 beats (both callers)"] = callers.every((c) => lc[c].bonusAll === lc[c].sessions);
  }
  // G74a P3-2 (-8): T4b gates no longer nest under T4a; --tickets T4b alone (or T4a, as at -7) emits them.
  if (T.has("T4b") || T.has("T4a")) {
    gates["T4b-A1 Check 47 CLOSE: 0 beats with >=2 closing spans (per-span rule, all beats, both modes)"] = modes.every((m) => mCount(`T4b-A1.close.${m}`) === 0);
    gates["T4b-L1 <=1 closing move per beat (report-only)"] = `report-only: ${modes.map((m) => `${m} ${mCount(`T4b-L1.closingMoves.${m}`)}/${sw.metrics[`T4b-L1.closingMoves.${m}`] ? sw.metrics[`T4b-L1.closingMoves.${m}`].denom : 0}`).join(", ")}`;
  }
  const enforced = Object.values(gates).filter((v) => typeof v === "boolean");
  let pass = enforced.every(Boolean);
  if (calibration) pass = Object.entries(calibration).filter(([k]) => !k.startsWith("__")).every(([, v]) => v.match);

  const report = {
    harnessVersion: HARNESS_VERSION,
    lintVersion: LINT_VERSION,
    appBlobShas,
    matrix: { name: args.matrix, langs: sw.plan.langs, tods: sw.plan.tods, seeds: `${sw.plan.seeds[0]}-${sw.plan.seeds[sw.plan.seeds.length - 1]}`, modes: sw.plan.modes, beat0Variants: sw.plan.beat0Variants.length },
    tickets: [...T],
    controls: { detected: controls, vacuous },
    guards: dateCalls,
    static: {
      slotFill: { cScope: args.cScope, counts: Object.fromEntries(Object.entries(lint).map(([k, v]) => [k, { total: v.length, byLang: countBy(v) }])), cKeyScopeLiteral: { total: lintKeyScope.C.length, byLang: countBy(lintKeyScope.C) } },
      baselineGate,
      check44: { offenders: todLint.hits.length, runtimeGated: todLint.gated.length, gatedKeys: todLint.gatedKeys, unusedGateKeys: todLint.unusedGateKeys, inventory: todLint.inventory, hits: todLint.hits.slice(0, MAX_HITS), gated: todLint.gated },
      gap9LateDayCues: { reportOnly: true, count: lateCues.length, hits: lateCues.slice(0, MAX_HITS) },
      openerP2: { count: openerP2.length, hits: openerP2.slice(0, MAX_HITS) },
      fbThoughts,
      coverageLow,
      l2Hash: l2, l2RefHash: l2Ref,
    },
    parity: { mismatches: parity.parity.count, denom: parity.parity.denom, p2: parity.p2.count, hits: parity.parity.hits.slice(0, 10), p2hits: parity.p2.hits.slice(0, 10) },
    metrics: sw.metrics,
    variety: sw.variety,
    varietyRef: refVariety,
    varietyRefTodCompatible: refVarietyCompat,
    t3aA5: a5,
    colonSources: sw.colonSources,
    untraced: { counts: sw.untracedCount, B: sw.untracedB, D: sw.untracedD },
    t4aLive: live,
    calibration,
    gates,
    pass,
  };
  return { report, vacuous, nondeterministic };
}

async function main() {
  let args;
  try { args = parseArgs(process.argv.slice(2)); } catch (e) { console.error(`fallback-acceptance: ${e.message}`); process.exit(2); }
  if (args.t1bPart || args.t1bCombine) {
    try { await t1bMain(args); } catch (e) { console.error(`fallback-acceptance: ${e && e.code === 2 ? e.message : `harness error: ${e && e.stack ? e.stack : e}`}`); process.exit(2); }
    return;
  }
  let outPath = null;
  try { if (args.out) outPath = guardOutPath(args.out); } catch (e) { console.error(`fallback-acceptance: ${e.message}`); process.exit(2); }
  try {
    const r1 = await run(args);
    let text = JSON.stringify(r1.report, null, 2) + "\n";
    if (args.determinism) {
      const r2 = await run(args);
      const t2 = JSON.stringify(r2.report, null, 2) + "\n";
      if (sha256(text) !== sha256(t2)) { console.error("fallback-acceptance: non-deterministic output across two in-process runs"); process.exit(2); }
      r1.report.determinism = { runs: 2, sha256: sha256(t2) };
      text = JSON.stringify(r1.report, null, 2) + "\n";
    }
    // G69a P3-3: never process.exit() right after a piped stdout write (truncates at ~64 KB). Set exitCode
    // and return so Node drains stdout before exiting.
    if (outPath) fs.writeFileSync(outPath, text); else process.stdout.write(text);
    if (r1.vacuous.length) { console.error(`fallback-acceptance: vacuous detector(s): ${r1.vacuous.join(", ")}`); process.exitCode = 2; return; }
    if (r1.nondeterministic) { console.error(`fallback-acceptance: Date/Math.random reached during sweep: ${JSON.stringify(r1.report.guards)}`); process.exitCode = 2; return; }
    process.exitCode = r1.report.pass ? 0 : 1;
  } catch (e) {
    console.error(`fallback-acceptance: ${e && e.code === 2 ? "" : "harness error: "}${e && e.stack ? e.stack : e}`);
    process.exit(2);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
