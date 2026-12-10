#!/usr/bin/env node
// v56 — SYNTHETIC only (no network, no keys, no paid calls, no app boot). Ryan's desktop v55
// screenshot (Dec 10 2026): v55, "AI Error", "Couldn't continue yet — tap Retry", no beat. The
// generation knew why and every caller discarded it. The real reason helpers, LLM POST, beat-0 /
// next / upgrade callers, silent-retry state, detector and speak-step guard run here in VMs.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
let n = 0;
const ok = (cond, msg) => { n++; if (!cond) throw new Error(`FAIL: ${msg}`); console.log(`  ✓ ${msg}`); };
const fn = (name) => (inline.match(new RegExp(`\\n      (?:async )?function ${name}\\([\\s\\S]*?\\n      \\}\\n`)) || [])[0] || "";
const HELPERS = ["aiReasonSafe", "aiReasonFromStatus", "aiReasonOf", "aiReasonText",
  "aiReasonStopsRetry", "aiReasonFromFaults", "rejectedDraftForCorrection"];
const errWith = (reason) => Object.assign(new Error("live-ai-skip"), { aiReason: reason });

console.log("v56 AI error reason — synthetic\n");

// ── 1. Reason mapping: every cause, plain words + code, nothing unsafe can travel ──
const r = { console };
vm.createContext(r);
vm.runInContext(`const LIVE_SKIP_RETRY_TEXT = "Couldn't continue yet — tap Retry";\n${HELPERS.map(fn).join("\n")}`, r);
ok(HELPERS.every((h) => typeof r[h] === "function"), "real reason helpers extracted");
const cases = [
  [401, "auth:401", "AI key refused (401) — check Setup"],
  [403, "auth:403", "AI key refused (403) — check Setup"],
  [402, "credits:402", "AI credits used up (402) — check your AI account"],
  [429, "rate:429", "AI rate limited (429) — wait a few minutes, then tap Retry"],
  [400, "request:400", "AI model or request refused (400) — check the model in Setup"],
  [404, "request:404", "AI model or request refused (404) — check the model in Setup"],
  [503, "provider:503", "AI provider unavailable (503) — tap Retry"],
];
for (const [status, reason, text] of cases) {
  ok(r.aiReasonFromStatus(status) === reason && r.aiReasonText(reason) === text, `${status}: ${text}`);
}
for (const [reason, text] of [
  ["network", "Couldn't reach the AI provider — check connection, then tap Retry"],
  ["timeout", "AI timed out — tap Retry"],
  ["unusable", "AI sent an unusable or truncated reply — tap Retry"],
  ["draft:alternation", "AI drafts kept alternating sentences — tap Retry"],
  ["draft:quiz", "AI drafts kept quizzing instead of thinking — tap Retry"],
  ["draft:pov", "AI drafts kept leaving first person — tap Retry"],
  ["draft:short", "AI drafts were too short or repetitive — tap Retry"],
  ["target-missing", "AI drafts missed the target word — tap Retry"],
  ["no-target", "No new target word available — check the level in Setup"],
]) ok(r.aiReasonText(reason) === text, `${reason}: ${text}`);
ok(r.aiReasonOf({ aiFailure: { status: 401 } }) === "auth:401"
  && r.aiReasonOf({ aiFailure: { timeout: true } }) === "timeout"
  && r.aiReasonOf({ aiFallbackReason: "live-ai-draft-alternation" }) === "draft:alternation"
  && r.aiReasonOf({ aiFallbackReason: "live-ai-unavailable (live-ai-http-503)" }) === "provider:503",
  "aiFailure and the old aiFallbackReason strings both map (nothing already computed is lost)");
ok(r.aiReasonSafe("auth:401 provider body sk-or-secret") === ""
  && r.aiReasonText("sk-or-secret <b>body</b>") === "Couldn't continue yet — tap Retry"
  && r.aiReasonOf(new Error("provider body with a key sk-or-secret")) === "",
  "a key, provider body or raw message can never become the banner (allowlist only)");
ok(r.aiReasonStopsRetry("auth:401") && r.aiReasonStopsRetry("request:404") && r.aiReasonStopsRetry("no-target")
  && !r.aiReasonStopsRetry("provider:503") && !r.aiReasonStopsRetry("draft:alternation") && !r.aiReasonStopsRetry("unusable"),
  "refused key/model and empty targets stop; transient and draft failures keep silent retries");
ok(r.aiReasonFromFaults([{ cls: "quiz" }, { cls: "alternation" }]) === "draft:alternation"
  && r.aiReasonFromFaults([{ cls: "target", detail: "no-target-word" }]) === "no-target"
  && r.aiReasonFromFaults([{ cls: "target", detail: "lead-unspoken:x" }]) === "target-missing",
  "air-guard faults name alternation / no target / missed target");

// Correction draft: bounded, labelled as data, in memory only
{
  const draft = r.rejectedDraftForCorrection(Array.from({ length: 60 }, (_, i) => ["es-AR", `thought ${i} ${"x".repeat(400)}`]));
  ok(draft.includes("[es-AR] thought 0") && draft.includes("as data to rewrite") && draft.length < 2050,
    `rejected draft rides bounded (${draft.length} chars), as data not instructions`);
  const call = fn("callLiveChapterLlm");
  ok(/rejectedDraftForCorrection\(spans\)/.test(call) && /rejectedDraftForCorrection\(finalSpans\)/.test(call)
    && !/saveJson|localStorage/.test(fn("rejectedDraftForCorrection")),
    "draft and target corrections both see the rejected draft; it is never persisted");
  ok(call.indexOf('e.aiReason = "no-target"') > 0
    && call.indexOf('e.aiReason = "no-target"') < call.indexOf("result = await runBeatCall()")
    && /for \(const page of \[count \+ 10, count \+ 70\]\)/.test(call),
    "empty targets: same picker widened once, then precise no-target before any paid call");
}

// ── 2. The real LLM POST: refusals, network, timeout, unusable JSON, cooldown ──
const postAiJson = (inline.match(/\n        async function postAiJson\([\s\S]*?\n        \}\n/) || [])[0];
const p = { console: { warn() {}, log() {} }, AbortController, setTimeout, clearTimeout };
vm.createContext(p);
vm.runInContext(`
  const LIVE_SKIP_RETRY_TEXT = "Couldn't continue yet — tap Retry";
  const LIVE_TIMEOUTS = { healthMs: 30, verifyMs: 30, llmCallMs: 5000, episodeMs: 80000 };
  const LIVE_AI_MAX_OUTPUT_TOKENS = 1800, LIVE_AI_MIN_OUTPUT_TOKENS = 700;
  const LIVE_AI_PER_REQUEST_USD_CAP = 0.01, LIVE_AI_COOLDOWN_MS = 300000;
  const MODEL_RATES_PER_M = { "openai/gpt-4o-mini": { in: 0.15, out: 0.6 } };
  let liveAiCooldownUntil = 0, liveAiCooldownReason = "", deadline = 0, plan = [], bodies = [], fetchCount = 0;
  const model = "openai/gpt-4o-mini", srv = "", tok = "", forLang = "es-AR", userId = "primary";
  const llmKey = "sk-or-synthetic-not-a-key";
  const window = { location: { origin: "https://example.invalid" } };
  const recordSpend = () => {}, applyServerCostSnapshot = () => {};
  const fetch = async (url, opts) => {
    fetchCount++; bodies.push(JSON.parse(opts.body));
    const step = plan.length ? plan.shift() : {};
    if (step.throw) throw new TypeError("Failed to fetch (CORS detail that must not travel)");
    const status = step.status || 200;
    return { ok: status < 300, status,
      text: async () => step.text || "provider body that must not travel",
      json: async () => { if (step.badJson) throw new SyntaxError("truncated"); return step.data; } };
  };
  ${[...HELPERS, "boundedFetch", "extractFirstJsonObject", "liveAiRequestBudget", "classifyAiFailure"].map(fn).join("\n")}
  ${postAiJson}
  this.reset = (steps, dl) => { plan = steps; bodies = []; fetchCount = 0;
    liveAiCooldownUntil = 0; liveAiCooldownReason = ""; deadline = dl || Date.now() + 80000; };
  this.post = () => postAiJson([{ role: "system", content: "s" }, { role: "user", content: "u" }]);
  this.state = () => ({ fetchCount, bodies, cooldown: liveAiCooldownUntil > Date.now(), cooldownReason: liveAiCooldownReason });
`, p);
const good = { data: { choices: [{ finish_reason: "stop", message: { content: '{"turns":[{"lang":"en","say":"synthetic"}]}' } }], usage: {} } };
const reply = (content, finish = "stop") => ({ data: { choices: [{ finish_reason: finish, message: { content } }], usage: {} } });
const failed = async (promise) => promise.then(() => null, (e) => e);

for (const status of [401, 403, 400, 404, 503]) {
  p.reset([{ status }]);
  const e = await failed(p.post());
  ok(r.aiReasonOf(e) === r.aiReasonFromStatus(status) && p.state().fetchCount === 1
    && !/provider body/.test(String(e.message) + r.aiReasonText(r.aiReasonOf(e))),
    `POST ${status}: one call, safe reason, no body`);
}
for (const [status, reason] of [[402, "credits:402"], [429, "rate:429"]]) {
  p.reset([{ status }]);
  const e = await failed(p.post());
  const again = await failed(p.post()); // Retry during the cooldown
  ok(r.aiReasonOf(e) === reason && r.aiReasonOf(again) === reason && p.state().fetchCount === 1 && p.state().cooldown,
    `POST ${status}: cooldown, and Retry during it still says ${reason} (no new call, never generic)`);
}
p.reset([{ throw: true }]);
ok(r.aiReasonOf(await failed(p.post())) === "network", "POST network/CORS: network reason, raw browser text dropped");
p.reset([], Date.now() - 1);
ok(r.aiReasonOf(await failed(p.post())) === "timeout" && p.state().fetchCount === 0,
  "POST past the episode deadline: timeout, no call made");
for (const [label, step] of [
  ["finish_reason length", reply('{"turns":[{"lang":"en","say":"cut', "length")],
  ["empty content", reply("")],
  ["non-JSON content", reply("sure, here is a beat")],
  ["no turns", reply('{"turns":[]}')],
  ["error inside a 200", { data: { error: { message: "provider text" } } }],
  ["truncated HTTP body", { badJson: true }],
]) {
  p.reset([step, good]);
  const out = await p.post();
  const second = p.state().bodies[1];
  ok(out.turns.length === 1 && p.state().fetchCount === 2
    && /shorter valid JSON only/.test(second.messages.at(-1).content),
    `unusable (${label}): one immediate shorter-JSON retry inside the deadline, then success`);
}
p.reset([reply("", "length"), reply("still not json")]);
ok(r.aiReasonOf(await failed(p.post())) === "unusable" && p.state().fetchCount === 2,
  "unusable twice: classified unusable, bounded at one JSON retry");
p.reset([{ data: { error: { code: 429, message: "provider text" } } }]);
ok(r.aiReasonOf(await failed(p.post())) === "rate:429" && p.state().fetchCount === 1 && p.state().cooldown,
  "429 carried inside a 200: rate limited + cooldown, no JSON retry, no provider text");

// ── 3. Real callers + retry state: beat 0, next, upgrade, air-guard eviction ──
const w = { console: { warn() {}, log() {} } };
vm.createContext(w);
vm.runInContext(`
  const LIVE_SKIP_RETRY_TEXT = "Couldn't continue yet — tap Retry";
  const LIVE_SKIP_RETRY_DELAYS_MS = [2000, 6000, 18000];
  const LIVE_TIMEOUTS = { healthMs: 6000, verifyMs: 8000, llmCallMs: 40000, episodeMs: 80000 };
  let lang = "es-AR", bridgeLang = "none", baseLang = "en-US", genEpoch = 1, chIdx = 0, trIdx = 0, level = 0;
  let profIdx = 2, bridgeMix = 0, playing = false, lastPlayError = "", waitingOnSilent = false;
  let liveSkip = null, liveEpisodeAt = 0, liveEpisodeEpoch = -1, liveAiCooldownUntil = 0, liveAiCooldownReason = "";
  let aiGeneratingManual = false, aiGeneratingManualEpoch = -1, genInFlight = null, genInFlightEpoch = -1;
  let simplerDepth = 0, simplerSourceBeat = null, simplerRateOverride = null, activePlayToken = 0, rafId = null;
  let statusToastUntil = 0, activeEntryKey = "", activeEntryUrl = "", activeEntry = null, activeSpans = null, calls = 0, callPlan = null, audioPlan = null;
  let list = [], timers = [];
  const profByLang = {}, chaptersByBand = {}, savedCustomChapters = {}, liveHeardBeats = new WeakSet();
  const blobCache = new Map(), CUSTOM_CH_KEY = "k";
  const player = { loop: false, paused: true, src: "", currentTime: 0, ended: false, pause() { this.paused = true; } };
  const setTimeout = (f, ms) => { timers.push({ f, ms }); return timers.length; };
  const clearTimeout = () => {}, cancelAnimationFrame = () => {};
  const $ = () => ({ textContent: "", scrollIntoView() {}, classList: { remove() {} } });
  const curChapters = () => list, chaptersForBand = () => list, bandKey = () => "B";
  const hasLiveAiConfigured = () => true, requiresLiveAiForCurrentMode = () => true;
  const activateAiGate = () => {}, compileFreshScaffoldChapterNow = () => false;
  const effectiveStartIdx = () => 2, profTier = () => ({ code: "B1" }), isSecondTargetActive = () => false;
  const isNonEnglishBase = () => false, isLiveAiOriginBeat = (c) => Boolean(c && c.isAi);
  const collectRollingMemory = () => ({ beatNum: 0, lastThought: "", prevBeat: null, prevSpans: [], excludePhrases: [], recentTopics: [] });
  const renderDeck = () => {}, renderAiPill = () => {}, triggerHaptic = () => {}, primeSilentAudio = () => {};
  const persistCustomChapter = () => {}, applyBeatNarratorToUserFile = () => {}, saveJson = () => {};
  const liveAirNote = () => {}, resetSimplerState = () => {}, consumeQueueIfMatched = () => {};
  const nextQueueStep = () => null, cacheKeyFor = () => "k", startEntrySync = () => {};
  const activeCardEl = () => ({ querySelector: () => ({ textContent: "", classList: { remove() {} } }) });
  const buildLiveAiGateChapter = () => ({ id: "gate", isLiveAiGate: true, tracks: [{ levels: { 0: [] } }] });
  const buildThreeLangGateChapter = buildLiveAiGateChapter, buildNonEnBaseGateChapter = buildLiveAiGateChapter;
  function bumpGenEpoch() { genEpoch += 1; }
  function setPlaying(on) { playing = on; }
  async function callLiveChapterLlm() { calls++; return callPlan(); }
  async function fetchTrackAudio() { return audioPlan(); }
  ${[...HELPERS, "startLiveEpisode", "liveEpisodeDeadline", "endLiveEpisode", "generateLiveAiChapterNow",
     "ensureNextChapterExists", "liveSkipClear", "liveSkipCurrent", "liveSkipScheduleOrStop", "liveSkipStop",
     "liveSkipStalledHere", "liveSkipEvictBlockedSlot", "playCurrent", "advanceNextTrackStep"].map(fn).join("\n")}
  this.reset = (o = {}) => { genEpoch = 1; chIdx = o.chIdx || 0; playing = Boolean(o.playing);
    waitingOnSilent = Boolean(o.waiting); player.paused = o.paused !== false; player.loop = false;
    lastPlayError = o.err || ""; liveSkip = null; liveEpisodeAt = 0; liveEpisodeEpoch = -1;
    liveAiCooldownUntil = o.cooldown ? Date.now() + 60000 : 0; liveAiCooldownReason = o.cooldown || "";
    aiGeneratingManual = false; aiGeneratingManualEpoch = -1; genInFlight = null; genInFlightEpoch = -1;
    calls = 0; timers = []; list = o.list || [buildLiveAiGateChapter()]; };
  this.setCall = (f) => { callPlan = f; }; this.setAudio = (f) => { audioPlan = f; };
  this.state = () => ({ err: lastPlayError, calls, timers: timers.length, playing, list: list.map((c) => c.id),
    reason: liveSkip && liveSkip.reason, stalled: Boolean(liveSkip && liveSkip.stalled),
    attempt: liveSkip && liveSkip.attempt, here: liveSkipStalledHere() });
  this.gen = () => generateLiveAiChapterNow(false);
  this.advance = () => advanceNextTrackStep();
  this.play = () => { playing = true; return playCurrent("smooth"); };
  this.fireTimer = () => { const t = timers.shift(); if (t) t.f(); };
  this.schedule = (kind, reason) => liveSkipScheduleOrStop(kind, 0, reason);
`, w);
const tick = async () => { for (let i = 0; i < 30; i++) await null; };

// beat 0: stale error cleared the moment Retry starts; auth stops promptly with its reason
{
  let release;
  w.reset({ err: "AI drafts kept alternating sentences — tap Retry" });
  w.setCall(() => new Promise((_, rej) => { release = () => rej(errWith("auth:401")); }));
  const pending = w.gen();
  ok(w.state().err === "", "beat 0 Retry: stale failure cleared as generation starts (Connecting, not old error)");
  release(); await pending;
  const s = w.state();
  ok(s.err === "AI key refused (401) — check Setup" && s.stalled && s.here && s.timers === 0 && s.calls === 1,
    "beat 0 auth: precise banner, Retry state, no silent retries burned");
}
// beat 0 transient: bounded silent retries, then the latest reason
{
  w.reset({});
  w.setCall(() => { throw errWith("draft:alternation"); });
  await w.gen();
  ok(w.state().reason === "draft:alternation" && w.state().err === "" && w.state().timers === 1,
    "beat 0 alternation: silent retry scheduled, reason kept, no stale banner");
  for (let i = 0; i < 3; i++) { w.fireTimer(); await tick(); }
  const s = w.state();
  ok(s.calls === 4 && s.stalled && s.err === "AI drafts kept alternating sentences — tap Retry" && s.here,
    "beat 0 alternation exhausted: 1 + 3 bounded attempts, then the true cause");
}
// next slot
{
  w.reset({ playing: true, waiting: true, list: [{ id: "aired", isAi: true, tracks: [{ levels: { 0: [] } }] }] });
  w.setCall(() => { throw errWith("provider:503"); });
  await w.advance();
  ok(w.state().reason === "provider:503" && w.state().timers === 1,
    "next beat: ensureNextChapterExists no longer swallows the reason; silent retry keeps it");
  w.reset({ playing: true, waiting: true, list: [{ id: "aired", isAi: true, tracks: [{ levels: { 0: [] } }] }] });
  w.setCall(() => { throw errWith("request:404"); });
  await w.advance();
  const s = w.state();
  ok(s.stalled && s.err === "AI model or request refused (404) — check the model in Setup" && s.timers === 0 && !s.playing,
    "next beat model refused: prompt clean stop with the reason");
}
// upgrade of a queued non-AI beat, and an air-guard-blocked slot
{
  w.reset({ cooldown: "credits:402", list: [{ id: "queued", tracks: [{ levels: { 0: [["en", "x"]] } }] }] });
  w.setCall(() => { throw errWith("credits:402"); });
  await w.play();
  let s = w.state();
  ok(s.err === "AI credits used up (402) — check your AI account" && s.list[0] === "gate",
    "upgrade failure: slot evicted, credits reason reaches the banner, stored beat never airs");
  w.reset({ list: [{ id: "ai", isAi: true, tracks: [{ levels: { 0: [["en", "x"]] } }] }] });
  w.setAudio(() => { throw Object.assign(new Error("live-ai-air-guard-blocked"), { aiReason: "draft:alternation" }); });
  await w.play();
  s = w.state();
  ok(s.reason === "draft:alternation" && s.timers === 1 && s.list[0] === "gate",
    "air-guard blocked slot: evicted into the bounded retry with alternation kept");
}
// cooldown state itself
{
  w.reset({ cooldown: "rate:429", playing: true });
  w.schedule("next", "rate:429");
  ok(w.state().stalled && w.state().err === "AI rate limited (429) — wait a few minutes, then tap Retry",
    "cooldown stop: rate-limit reason, not generic");
}

// ── 4. Detector untouched: Ryan's triad blocked at air, good mixed airs, guard reason ──
{
  const block = (html.match(/(function normVocabKey[\s\S]*?function liveAirFaults[\s\S]*?\n      \})/) || [])[1];
  const box = { Set, Map, WeakMap, Array, Object, String, Number, Boolean, RegExp, Math, console,
    LIVE_SKIP_RETRY_TEXT: "Couldn't continue yet — tap Retry" };
  vm.createContext(box);
  vm.runInContext(block, box);
  vm.runInContext(HELPERS.map(fn).join("\n"), box);
  const en = (t, i) => (i ? ["en", t, { inline: true }] : ["en", t]);
  const es = (t, i) => (i ? ["es-AR", t, { inline: true }] : ["es-AR", t]);
  const RYAN = [es("A veces me gustaría volver a ser chico, sin preocupaciones."),
    en("I'm trying to stay calm while I wait."),
    es("Pienso en lo que me dirá el dentista, espero que no necesite hacerme nada muy difícil.")];
  const MIXED = [en("I keep turning the little card over in my hand,", 1), es("sin mirar el reloj otra vez,", 1),
    en("because I already know what it will say.", 1), es("Me siento cerca de la ventana", 1),
    en("and I watch the buses slide past", 1), es("mientras espero mi turno tranquilo.", 1)];
  let calls = 0, candidate = null;
  Object.assign(box, {
    genEpoch: 1, lang: "es-AR", bridgeLang: "none", bridgeMix: 0, profByLang: {}, profIdx: 2,
    liveAirCleared: new WeakMap(), liveAirInflight: new WeakMap(), LIVE_AIR_MAX_REGENS: 2,
    list: [], curChapters: () => box.list, liveAirGuarded: () => true,
    isLiveAiOriginBeat: (ch) => Boolean(ch && ch.isAi), liveAirNote: () => {}, liveAirReplaceSaved: () => {},
    effectiveStartIdx: () => 2, isSecondTargetActive: () => false, hasLiveAiConfigured: () => true,
    collectRollingMemory: () => ({}), liveEpisodeDeadline: () => Date.now() + 80000,
    liveAirCheckBeat: (ch) => ({ ...box.liveAirFaults(ch.spans, { baseTag: "en", targetLang: "es-AR", chunks: [{ p: "sin preocupaciones", lang: "es-AR" }] }), levelRef: ch.tracks[0].levels[0] }),
    callLiveChapterLlm: async () => { calls++; return candidate(); },
  });
  vm.runInContext(fn("guardLiveAiBeatBeforeSpeak"), box);
  const beat = (id, spans) => ({ id, isAi: true, num: 1, beatNum: 0, spans, tracks: [{ levels: [spans] }] });
  const bad = beat("bad", [...RYAN, ...MIXED]);
  box.list = [bad]; candidate = () => beat(`still-bad-${calls}`, [...RYAN, ...MIXED]);
  const blocked = await box.guardLiveAiBeatBeforeSpeak(0);
  ok(blocked.blocked && blocked.aiReason === "draft:alternation" && box.list[0] === bad,
    "Ryan's triad still blocked (detector not loosened), now with draft:alternation");
  box.liveAirCleared = new WeakMap(); box.list = [bad]; calls = 0;
  candidate = () => { throw errWith("auth:403"); };
  const refused = await box.guardLiveAiBeatBeforeSpeak(0);
  ok(refused.blocked && refused.aiReason === "auth:403" && calls === 1,
    "guard regeneration refused: the call reason wins over the old fault");
  box.liveAirCleared = new WeakMap(); box.list = [bad];
  candidate = () => beat("good", MIXED);
  const fixed = await box.guardLiveAiBeatBeforeSpeak(0);
  ok(fixed.cleared && box.list[0].id === "good", "good intra-sentence mixed beat still airs");
}

// ── 5. Wiring + version ──
ok(!/catch \{\}\s*\n\s*\}\s*\n\s*if \(myEpoch/.test(fn("ensureNextChapterExists"))
  && /aiReasonOf\(err\)/.test(fn("generateLiveAiChapterNow"))
  && /nextReason/.test(fn("advanceNextTrackStep"))
  && /guardReason/.test(fn("fetchTrackAudio")),
  "every caller passes the reason (beat 0 / next / upgrade / air guard)");
ok(!/\b\d+\s*(%|percent)\b/.test(HELPERS.map(fn).join("\n")), "no percent gate in the reason code");
const APP = Number((inline.match(/const APP_VERSION = (\d+);/) || [])[1]);
const vj = JSON.parse(fs.readFileSync(path.join(root, "version.json"), "utf8"));
const refs = ["index.html", "story-anchor-a1.js", "story-anchor-app.js", "story-anchor-narrator.js"]
  .flatMap((f) => [...fs.readFileSync(path.join(root, f), "utf8").matchAll(/\?v=(\d+)/g)].map((m) => Number(m[1])));
ok(APP >= 56 && vj.v === APP && refs.length >= 17 && refs.every((v) => v === APP) && inline.includes("return `v" + APP + "|"),
  `APP_VERSION = version.json = cache prefix = all ${refs.length} ?v refs (v56 or later)`);

console.log(`\n${n}/${n} synthetic v56 tests passed`);
