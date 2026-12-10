#!/usr/bin/env node
// v53 — SYNTHETIC only (no network, no real keys). Ryan Dec 10: v52 sat on "Connecting…" with a
// live Play button. The real bounded fetch, health, key verify, manual generation, silent-retry,
// deck/banner render, LLM POST and speak-step guard run in VMs with short injected timeouts.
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
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const waitFor = async (pred, ms = 3000) => { const t = Date.now(); while (!pred() && Date.now() - t < ms) await sleep(5); return pred(); };
const APP = Number((inline.match(/const APP_VERSION = (\d+);/) || [])[1]);
const postAiJson = (inline.match(/\n        async function postAiJson\([\s\S]*?\n        \}\n/) || [])[0];

console.log("v53 connecting fix — synthetic\n");
ok(postAiJson && fn("generateLiveAiChapterNow") && fn("checkCloudHealth"), "real functions extracted");

const box = { console: { warn() {}, log() {} }, AbortController, setTimeout, clearTimeout, setInterval, clearInterval };
vm.createContext(box);
vm.runInContext(`
  const APP_VERSION = ${APP};
  let lang = "es-AR", bridgeLang = "none", baseLang = "en-US", genEpoch = 1, chIdx = 0, trIdx = 0, level = 0;
  let profIdx = 2, bridgeMix = 0, playing = false, lastPlayError = "", waitingOnSilent = false;
  let aiModeEnabled = true, aiExplicitOff = false, cloudHasLlm = false, signed = false;
  let statusToastUntil = 0, statusToastText = "", statusToastTimer = null;
  let liveSkip = null, liveEpisodeAt = 0, liveEpisodeEpoch = -1;
  let aiGeneratingManual = false, aiGeneratingManualEpoch = -1;
  let simplerDepth = 0, simplerSourceBeat = null, simplerRateOverride = null;
  let activeEntryKey = "", activeSpans = null, liveAiCooldownUntil = 0, liveAiCooldownReason = "", deadline = 0;
  let lastRenderedThoughtIdx, lastRenderedSpanIdx, lastRenderedSec, lastRenderedDur, lastRenderedPct10;
  let fetchMode = "ok", healthBody = {}, fetchCount = 0, llmCount = 0, drawers = 0, toggles = 0, scaffolds = 0;
  const LIVE_TIMEOUTS = { healthMs: 30, verifyMs: 30, llmCallMs: 40, episodeMs: 140 };
  const LIVE_SKIP_RETRY_DELAYS_MS = [10, 20, 30];
  const LIVE_SKIP_RETRY_TEXT = "Couldn't continue yet — tap Retry";
  const LIVE_AI_MAX_OUTPUT_TOKENS = 1800, LIVE_AI_MIN_OUTPUT_TOKENS = 700;
  const LIVE_AI_PER_REQUEST_USD_CAP = 0.01, LIVE_AI_COOLDOWN_MS = 300000;
  const MODEL_RATES_PER_M = { "openai/gpt-4o-mini": { in: 0.15, out: 0.6 } };
  const profByLang = {}, chaptersByBand = {}, liveHeardBeats = new Set();
  const VOICE_PAIRS = { "es-AR": { label: "Argentinian Spanish" } };
  const el = () => ({ value: "", textContent: "", className: "", innerHTML: "", title: "", style: {},
    classList: { add() {}, remove() {}, toggle() {} }, scrollIntoView() {}, querySelectorAll: () => [] });
  const els = {}; for (const id of ["llm-key","llm-status","llm-model","mix-badge","app-ver-main","ai-mode-btn","ai-state-banner","player-anchor"]) els[id] = el();
  els["llm-model"].value = "openai/gpt-4o-mini";
  const $ = (id) => els[id] || null;
  const deck = { innerHTML: "" }, statusEl = el();
  const player = { duration: 0, currentTime: 0, loop: false, pause() {} };
  const htmlEsc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const profTier = () => ({ code: "B1" }), effectiveStartIdx = () => 2, bandKey = () => "B";
  const voiceSpecFor = () => ({ label: "English" });
  const isSecondTargetActive = () => false, isNonEnglishBase = () => false;
  const activeBackendUrl = () => "https://worker.invalid", isSignedInCloud = () => signed;
  const chaptersForBand = () => chaptersByBand.B, curChapters = () => chaptersByBand.B;
  const collectRollingMemory = () => ({ beatNum: 0, lastThought: "", prevBeat: null, prevSpans: [], excludePhrases: [], recentTopics: [] });
  const renderVocabPanel = () => {}, renderWhatsNewLine = () => {}, renderSecondAiNotice = () => {};
  const triggerHaptic = () => {}, persistCustomChapter = () => {}, retryPendingQueue = () => {};
  const cacheKeyFor = () => "k", isLiveAiOriginBeat = (c) => Boolean(c && c.isAi);
  const activeCardEl = () => ({ querySelector: () => statusEl });
  const openAiKeyDrawer = () => { drawers++; };
  const toggleAiMode = async () => { toggles++; aiModeEnabled = true; aiExplicitOff = false; };
  const compileFreshScaffoldChapterNow = () => { scaffolds++; return false; };
  const recordSpend = () => {}, applyServerCostSnapshot = () => {};
  function setPlaying(on) { playing = on; }
  const window = { location: { origin: "https://example.invalid" } };
  const model = "openai/gpt-4o-mini", srv = "https://worker.invalid", tok = "", forLang = "es-AR", userId = "primary";
  let llmKey = "";
  const fetch = (url, opts = {}) => {
    fetchCount++;
    const u = String(url), isLlm = u.includes("chat/completions");
    if (isLlm) llmCount++;
    if (fetchMode === "hang") return new Promise((_, rej) => { const keep = setInterval(() => {}, 1000);
      opts.signal.addEventListener("abort", () => { clearInterval(keep);
        rej(Object.assign(new Error("aborted"), { name: "AbortError" })); }); });
    if (fetchMode === "throw") return Promise.reject(new Error("network down"));
    if (fetchMode === "http401") return Promise.resolve({ ok: false, status: 401,
      text: async () => "provider body that must not render", json: async () => ({}) });
    if (fetchMode === "nonok") return Promise.resolve({ ok: false, status: 503, text: async () => "", json: async () => ({}) });
    const body = isLlm ? { choices: [{ message: { content: '{"turns":[{"lang":"en","say":"synthetic"}]}' } }], usage: {} }
      : u.includes("/auth/key") ? { data: {} } : healthBody;
    const res = { ok: true, status: 200, text: async () => "", json: async () => body };
    return fetchMode === "slow" && isLlm
      ? new Promise((r) => setTimeout(() => r(res), 30)) : Promise.resolve(res);
  };
  ${["aiReasonSafe", "aiReasonFromStatus", "aiReasonOf", "aiReasonText", "aiReasonStopsRetry", "aiReasonFromFaults", "startLiveEpisode", "liveEpisodeDeadline", "endLiveEpisode", "liveConnecting", "boundedFetch",
     "showTransientStatus", "requiresLiveAiForCurrentMode", "aiAccessState", "aiGateCopy",
     "maybeAutoEnableLiveAi", "currentAiGateCopy", "buildThreeLangGateChapter", "buildNonEnBaseGateChapter",
     "buildLiveAiGateChapter", "checkCloudHealth", "hasLiveAiCredentials", "hasLiveAiConfigured",
     "extractFirstJsonObject", "liveAiRequestBudget", "classifyAiFailure", "refreshThreeLangGateIfLive",
     "aiUiState", "renderAiBanner", "renderAiPill", "activateAiGate", "verifyOpenRouterKey",
     "generateLiveAiChapterNow", "renderOuterHeader", "renderDeck", "liveSkipClear", "liveSkipCurrent",
     "liveSkipScheduleOrStop", "liveSkipStop", "liveSkipStalledHere"].map(fn).join("\n")}
  ${postAiJson}
  // the writer's own draft/validation is not re-run here: the real POST (timeouts, HTTP) is, and a
  // failure becomes live-ai-skip exactly as callLiveChapterLlm does. No stored beat exists to air.
  async function callLiveChapterLlm(args) {
    deadline = args.episodeDeadline;
    try { await postAiJson([{ role: "user", content: "synthetic" }]); }
    catch (e) { const x = new Error("live-ai-skip"); x.aiFallbackReason = String(e && e.message); x.aiReason = aiReasonOf(e); throw x; }
    return { id: "B-ai-b0-1", isAi: true, tracks: [{ chunks: [], levels: { 0: [["en", "synthetic beat"]] } }] };
  }
  this.reset = (o = {}) => {
    genEpoch = 1; chIdx = 0; playing = false; lastPlayError = ""; liveSkip = null;
    liveEpisodeAt = 0; liveEpisodeEpoch = -1; aiGeneratingManual = false; aiGeneratingManualEpoch = -1;
    statusToastUntil = 0; statusToastText = ""; liveAiCooldownUntil = 0;
    aiModeEnabled = o.enabled !== false; aiExplicitOff = Boolean(o.explicitOff);
    cloudHasLlm = false; signed = Boolean(o.signed); healthBody = o.health || {};
    fetchMode = o.mode || "ok"; fetchCount = llmCount = drawers = toggles = scaffolds = 0;
    els["llm-key"].value = llmKey = o.key || ""; els["llm-status"].textContent = "";
    Object.assign(LIVE_TIMEOUTS, { healthMs: 30, verifyMs: 30, llmCallMs: 40, episodeMs: 140 }, o.timeouts || {});
    LIVE_SKIP_RETRY_DELAYS_MS.splice(0, 3, ...(o.delays || [10, 20, 30]));
    chaptersByBand.B = [buildLiveAiGateChapter("es-AR", 2)];
    renderDeck();
  };
  this.state = () => ({ live: hasLiveAiConfigured(), creds: hasLiveAiCredentials(), cloudHasLlm, playing,
    busy: aiGeneratingManual, stalled: Boolean(liveSkip && liveSkip.stalled), timer: Boolean(liveSkip && liveSkip.timer),
    err: lastPlayError, deck: deck.innerHTML, banner: els["ai-state-banner"].innerHTML,
    bannerCls: els["ai-state-banner"].className, pill: els["ai-mode-btn"].textContent,
    ver: els["app-ver-main"].textContent, status: els["llm-status"].textContent,
    fetchCount, llmCount, drawers, toggles, scaffolds, list: chaptersByBand.B, toast: statusEl.textContent });
  this.health = checkCloudHealth; this.tap = activateAiGate; this.play = () => generateLiveAiChapterNow(false);
  this.verify = verifyOpenRouterKey; this.render = renderDeck;
  this.toast = (t, ms) => showTransientStatus(t, ms);
  this.post = (dl) => { deadline = dl; return postAiJson([{ role: "user", content: "x" }]); };
`, box);
const KEY = "sk-or-SYNTHETIC-TEST";

// 1. No key / no-LLM / health hang, failure, non-ok / late health / explicit off
{
  box.reset({ signed: true, health: { hasOpenRouter: false, hasAzure: true } });
  await box.health();
  let s = box.state();
  ok(!s.live && /Connect AI/.test(s.deck) && !/Connecting/.test(s.deck) && s.pill === "No Key" && /AI not connected/.test(s.banner),
    "no key + Worker without LLM: Connect AI gate, banner and pill, never Connecting");
  box.tap();
  ok(box.state().drawers === 1, "gate tap with no key opens Connect AI immediately");

  for (const mode of ["hang", "throw", "nonok"]) {
    box.reset({ signed: true, key: KEY, mode });
    const t = Date.now(); await box.health(); s = box.state();
    ok(Date.now() - t < 1000 && s.live && />Play</.test(s.deck) && !/Connecting/.test(s.deck) && s.pill === "✦ AI",
      `health ${mode}: bounded, rerendered, saved BYOK still Play-ready`);
    box.reset({ signed: true, mode });
    await box.health(); s = box.state();
    ok(!s.live && /Connect AI/.test(s.deck) && s.bannerCls.includes("missing"),
      `health ${mode} with no key: honest Connect AI, not trapped`);
  }

  box.reset({ signed: true, enabled: false, health: { hasOpenRouter: true } });
  ok(/Connect AI/.test(box.state().deck), "pre-health gate is honest");
  await box.health(); s = box.state();
  ok(s.live && />Play</.test(s.deck) && s.banner === "" && s.pill === "✦ AI",
    "late health with LLM: gate, banner and pill all rebuilt live");

  box.reset({ key: KEY, enabled: false, explicitOff: true, signed: true, health: { hasOpenRouter: true } });
  await box.health(); s = box.state();
  ok(!s.live && /Turn on AI/.test(s.deck) && s.pill === "AI Off" && !/Connecting/.test(s.deck),
    "explicit off survives late health: Turn on AI");
  box.tap();
  ok(box.state().toggles === 1 && box.state().live, "gate tap with credentials turns AI on");
}

// 2. Key verify: bounded, no raw HTTP
{
  box.reset({ key: KEY, mode: "http401" });
  await box.verify();
  ok(!/HTTP|401|provider body/.test(box.state().status) && /didn't accept/.test(box.state().status),
    "rejected key: plain words, no raw HTTP status or body");
  box.reset({ key: KEY, mode: "hang" });
  const t = Date.now(); await box.verify();
  ok(Date.now() - t < 1000 && /key saved/.test(box.state().status) && box.state().live,
    "verify hang: bounded, key still usable");
}

// 3. Toast clears itself
{
  box.reset({ key: KEY });
  box.toast("a toast", 20);
  ok(box.state().toast === "a toast", "toast shows");
  ok(await waitFor(() => box.state().toast === ""), "toast clears on its own timer, no rerender needed");
}

// 4. Manual Play: success (incl. slow), in-progress, error, hang
{
  box.reset({ key: KEY, mode: "slow", timeouts: { llmCallMs: 500, episodeMs: 1000 } });
  const p = box.play();
  let s = box.state();
  ok(s.busy && /disabled>Connecting…/.test(s.deck) && !/>Play</.test(s.deck),
    "Play tap starts generation: transport is disabled Connecting, not a dead Play");
  await p; s = box.state();
  ok(s.playing && s.list.length === 1 && s.list[0].isAi && !s.busy && !/Connecting/.test(s.deck) && />Pause</.test(s.deck),
    "slow-but-healthy LLM call lands: AI beat playing, Connecting gone");

  box.reset({ key: KEY, mode: "http401", timeouts: { episodeMs: 5000 } });
  await box.play();
  ok(await waitFor(() => box.state().stalled), "LLM error retries then stops");
  s = box.state();
  ok(s.llmCount === 1 && !s.busy && />Retry</.test(s.deck) && !/Connecting|HTTP|provider body/.test(s.deck + s.banner)
    && s.list[0].isLiveAiGate && s.scaffolds === 0 && /AI key refused \(401\)/.test(s.banner),
    "LLM error: refused key stops at once (v56), plain reason + code, no body, no stored prose");

  box.reset({ key: KEY, mode: "hang", delays: [70, 20, 30], timeouts: { llmCallMs: 30, episodeMs: 180 } });
  const t = Date.now();
  void box.play();
  ok(await waitFor(() => box.state().timer), "hung call times out into the silent-retry wait");
  ok(/disabled>Connecting…/.test(box.state().deck), "retry wait still shows disabled Connecting, never a dead Play");
  ok(await waitFor(() => box.state().stalled, 2000), "hung episode settles");
  s = box.state();
  ok(Date.now() - t < 900 && !s.busy && !s.playing && />Retry</.test(s.deck) && !/Connecting/.test(s.deck)
    && s.list[0].isLiveAiGate && s.scaffolds === 0,
    `LLM hang: settled to Retry inside the episode bound (${Date.now() - t} ms synthetic, ${s.llmCount} calls), busy cleared`);
}

// 5. Real POST bounds: deadline is the cap corrections draw on
{
  box.reset({ key: KEY, mode: "hang", timeouts: { llmCallMs: 10000, episodeMs: 10000 } });
  let t = Date.now();
  await box.post(Date.now() + 30).then(() => { throw new Error("should time out"); }, (e) => e);
  ok(Date.now() - t < 800, "a call starting near the deadline is capped by the deadline, not the per-call cap");
  const before = box.state().fetchCount;
  const err = await box.post(Date.now() - 1).then(() => null, (e) => e);
  ok(err && err.message === "live-ai-timeout" && box.state().fetchCount === before,
    "no episode time left: correction/retry call is never even made");
  const call = fn("callLiveChapterLlm");
  ok((call.match(/runBeatCall\(/g) || []).length >= 3 && /await postAiJson\(\[/.test(call)
    && /episodeDeadline/.test(fn("generateLiveAiChapterNow")),
    "draft + correction + target-word calls all go through the one bounded POST on the Play deadline");
  ok(!/await fetch\(/.test(postAiJson) && /boundedFetch/.test(fn("checkCloudHealth"))
    && /boundedFetch/.test(fn("verifyOpenRouterKey")), "no unbounded fetch left on health, verify or LLM (402 retry included)");
}

// 6. Speak-step guard holes (v52 audit Q1), executed
{
  const g = { console: { warn() {} } };
  vm.createContext(g);
  vm.runInContext(`
    let aiModeEnabled = true, live = true, genEpoch = 1, bridgeLang = "none", lang = "es-AR", bridgeMix = 0, profIdx = 2, calls = 0, checked = 0;
    const profByLang = {}, LIVE_AIR_MAX_REGENS = 2, LIVE_SKIP_RETRY_TEXT = "Couldn't continue yet — tap Retry";
    const liveAirCleared = new WeakMap(), liveAirInflight = new WeakMap();
    let list = [];
    const curChapters = () => list, hasLiveAiConfigured = () => live;
    const liveAirCheckBeat = (ch) => { checked++; return { ok: ch.ok !== false,
      faults: ch.ok === false ? [{ cls: "quiz", detail: "x" }] : [], levelRef: ch.tracks[0].levels[0] }; };
    const liveAirNote = () => {}, liveAirReplaceSaved = () => {}, effectiveStartIdx = () => 2;
    const isSecondTargetActive = () => false, liveEpisodeDeadline = () => 0;
    const collectRollingMemory = () => ({ lastThought: "", prevBeat: null, prevSpans: [], excludePhrases: [], recentTopics: [] });
    async function callLiveChapterLlm() { calls++; throw new Error("live-ai-skip"); }
    ${["aiReasonSafe", "aiReasonFromStatus", "aiReasonOf", "aiReasonText", "aiReasonStopsRetry", "aiReasonFromFaults", "isLiveAiOriginBeat", "isLiveSessionStandardBeat", "liveAirGuarded", "guardLiveAiBeatBeforeSpeak"].map(fn).join("\n")}
    this.run = async (ch, isLive) => { live = isLive; aiModeEnabled = isLive; list = [ch]; calls = 0; checked = 0;
      const r = await guardLiveAiBeatBeforeSpeak(0); return { ...r, beat: undefined, calls, checked }; };
  `, g);
  const beat = (o) => ({ id: o.id || "b", tracks: [{ chunks: [], levels: { 0: [["en", "x"]] } }], ...o });
  let r = await g.run(beat({ isAi: true, isSimplerReplay: true }), true);
  ok(r.cleared && r.checked === 1 && r.calls === 0, "Simpler replay of a legit AI beat still works — after the same bars");
  r = await g.run(beat({ isAi: true, isSimplerReplay: true, ok: false }), true);
  ok(r.blocked && !r.cleared, "Simpler flag no longer clears a failing AI beat");
  r = await g.run(beat({ isSimplerReplay: true }), true);
  ok(r.blocked && !r.cleared, "Simpler flag no longer clears stored prose in a Live session");
  r = await g.run(beat({}), false);
  ok(r.blocked && !r.cleared && r.calls === 0, "AI off / no key: non-AI beat blocked at the speak step, no calls");
  r = await g.run(beat({ isLiveAiGate: true, tracks: [{ levels: { 0: [] } }] }), false);
  ok(r.cleared && r.calls === 0, "empty gate is not a beat and stays unguarded");
}

// 7. Version label + production constants + wiring
{
  box.reset({ key: KEY });
  const vj = JSON.parse(fs.readFileSync(path.join(root, "version.json"), "utf8"));
  ok(box.state().ver === `v${APP}` && vj.v === APP, `main-screen label rendered as v${APP} = APP_VERSION = version.json`);
  const main = html.slice(html.indexOf('id="player-anchor"'), html.indexOf('id="ai-quick-modal"'));
  ok(/<span id="app-ver-main" aria-label="App version"><\/span>/.test(main)
    && !/id="app-ver-tag"[^>]*>v\d+/.test(html) && /#app-ver-main \{[^}]*font-size: 11px/.test(html)
    && /\.top-bar-left \{ flex: 1; \}/.test(html) && /#mix-badge \{[^}]*text-overflow: ellipsis/.test(html),
    "label is empty in markup (single source), quiet in the top bar, badge ellipsizes instead of overflowing");
  const t = Object.fromEntries([...(inline.match(/const LIVE_TIMEOUTS = \{([^}]*)\}/) || [])[1]
    .matchAll(/(\w+): (\d+)/g)].map((m) => [m[1], Number(m[2])]));
  ok(t.healthMs === 6000 && t.verifyMs === 8000 && t.llmCallMs === 40000 && t.episodeMs === 80000 && t.episodeMs <= 90000,
    `prod bounds: health ${t.healthMs}, verify ${t.verifyMs}, LLM call ${t.llmCallMs} (a 10-30 s beat lands), Play episode ${t.episodeMs}`);
  const refs = ["index.html", "story-anchor-a1.js", "story-anchor-app.js", "story-anchor-narrator.js"]
    .flatMap((f) => [...fs.readFileSync(path.join(root, f), "utf8").matchAll(/\?v=(\d+)/g)].map((m) => Number(m[1])));
  ok(refs.length >= 17 && refs.every((v) => v === APP), `all ${refs.length} cache refs are ?v=${APP}`);
  ok(/kind === "gen-3lang"\) \{\s*primeSilentAudio\(\);\s*void generateLiveAiChapterNow\(false\);/.test(inline)
    && /kind === "connect-ai"\) activateAiGate\(\)/.test(inline),
    "transport taps wired: Play generates, gate connects/turns on");
}

console.log(`\n${n}/${n} synthetic v53 tests passed`);
