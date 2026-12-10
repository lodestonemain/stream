#!/usr/bin/env node
// v54 — SYNTHETIC only (no network, no real keys). The v53 caveat: TTS synthesis was unbounded,
// so "Synthesizing voice…" could hang forever. The real bounded fetch, track synthesis (Worker,
// direct Azure, OpenAI, voice fallbacks, prefetch), vocab phrase, Play/Pause and deck/banner
// render run in a VM with short injected timeouts.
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
const RAW = /HTTP|401|500|provider body|tts-http|request-timeout|AbortError/;

console.log("v54 TTS timeout — synthetic\n");
ok(fn("fetchTrackAudio") && fn("speakVocabPhrase") && fn("playCurrent") && fn("ttsFetch"),
  "real functions extracted");

const box = { console: { warn() {}, log() {} }, AbortController, setTimeout, clearTimeout, setInterval, clearInterval, Blob };
vm.createContext(box);
vm.runInContext(`
  const APP_VERSION = ${APP};
  let lang = "es-AR", bridgeLang = "none", baseLang = "en-US", genEpoch = 1, chIdx = 0, trIdx = 0, level = 0;
  let playing = false, lastPlayError = "", waitingOnSilent = false, activePlayToken = 0, rafId = null;
  let statusToastUntil = 0, statusToastText = "", statusToastTimer = null, liveSkip = null;
  let aiGeneratingManual = false, aiGeneratingManualEpoch = -1, ttsMode = "azure", voicePair = "pair-f";
  let activeEntry = null, activeEntryKey = "", activeEntryUrl = "", activeSpans = null;
  let lastRenderedThoughtIdx, lastRenderedSpanIdx, lastRenderedSec, lastRenderedDur, lastRenderedPct10;
  let plan = [], fetchCount = 0, urls = [], started = 0, batches = 1, vocabPlays = 0;
  const TTS_TIMEOUTS = { callMs: 80, jobMs: 140, vocabMs: 50 };
  const BLOB_CACHE_MAX = 8, AZURE_USD_PER_CHAR = 16 / 1e6, AZURE_HD_USD_PER_CHAR = 30 / 1e6;
  const blobCache = new Map(), inflight = new Map(), vocabAudioCache = new Map();
  const userId = "primary", LIVE_SKIP_RETRY_TEXT = "Couldn't continue yet — tap Retry";
  const VOICE_PAIRS = { "es-AR": { label: "Argentinian Spanish" } };
  const el = () => ({ value: "", textContent: "", className: "", innerHTML: "", title: "", style: {},
    classList: { add() {}, remove() {}, toggle() {} }, querySelectorAll: () => [] });
  const els = {}; for (const id of ["az-key","llm-key","az-region","mix-badge","app-ver-main","ai-mode-btn","ai-state-banner"]) els[id] = el();
  const $ = (id) => els[id] || null;
  const deck = { innerHTML: "" }, statusEl = el();
  const player = { duration: 0, currentTime: 0, loop: false, paused: true, src: "", pause() {} };
  const vocabAudioPlayer = { src: "", playsInline: false, play: async () => { vocabPlays++; } };
  const htmlEsc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let list = [];
  const curChapters = () => list;
  const liveAirGuarded = () => false; // the speak-step guard itself is v53's suite
  const activeBackendUrl = () => "https://worker.invalid", activeSessionToken = () => "synthetic-token";
  const buildTrackSpans = (c) => [["en", "synthetic beat " + c]];
  const cacheKeyFor = (c) => "k" + c;
  const splitSpanBatches = (spans) => Array.from({ length: batches }, () => spans);
  const buildSingleVoiceSsml = (spans, hd, safe) => "<speak>" + (hd ? "Voice:DragonHD" : safe ? "safe" : "plain") + "</speak>";
  const stripMp3MetaFrames = (u8) => u8, countMp3Frames = () => ({ durationSec: 2, frames: 10 });
  const concatMp3Buffers = () => new Blob(["mp3"], { type: "audio/mpeg" });
  const recordSpend = () => {}, openAiTtsInstructions = () => "";
  const hasLiveAiConfigured = () => true, hasLiveAiCredentials = () => true;
  const isSecondTargetActive = () => false, effectiveStartIdx = () => 2;
  const liveSkipCurrent = () => null, liveSkipStalledHere = () => false;
  const liveSkipEvictBlockedSlot = () => false, checkpointActiveStream = () => {};
  const renderVocabPanel = () => {}, renderWhatsNewLine = () => {}, renderSecondAiNotice = () => {};
  const primeSilentAudio = () => {}, cancelAnimationFrame = () => {};
  const activeCardEl = () => ({ querySelector: () => statusEl });
  const startEntrySync = () => { started++; };
  const nextQueueStep = (c) => (c + 1 < list.length ? { cIdx: c + 1 } : null);
  const ensureNextChapterExists = async () => {};
  const URL = { createObjectURL: () => "blob:synthetic-" + fetchCount, revokeObjectURL: () => {} };
  const fetch = (url, opts = {}) => {
    fetchCount++; urls.push(String(url));
    const step = plan.length ? plan.shift() : {};
    if (step.throw) return Promise.reject(new Error("network down"));
    return new Promise((resolve, reject) => {
      const keep = setInterval(() => {}, 1000);
      let timer = null;
      const abortErr = () => Object.assign(new Error("aborted"), { name: "AbortError" });
      opts.signal.addEventListener("abort", () => { clearInterval(keep); if (timer) clearTimeout(timer); reject(abortErr()); });
      if (step.hang) return;
      timer = setTimeout(() => {
        clearInterval(keep);
        const status = step.status || 200;
        resolve({ ok: status < 300, status, headers: { get: () => null },
          text: async () => "provider body that must not render",
          blob: async () => new Blob(["mp3"]),
          arrayBuffer: () => step.bodyHang
            ? new Promise((_, rej) => { const k2 = setInterval(() => {}, 1000);
                opts.signal.addEventListener("abort", () => { clearInterval(k2); rej(abortErr()); }); })
            : Promise.resolve(new ArrayBuffer(4)) });
      }, step.delay || 0);
    });
  };
  ${["aiReasonSafe", "aiReasonFromStatus", "aiReasonOf", "aiReasonText", "aiReasonStopsRetry", "aiReasonFromFaults", "boundedFetch", "voiceError", "cleanVoiceFailure", "ttsFetch", "showTransientStatus", "liveConnecting",
     "aiUiState", "renderAiBanner", "renderAiPill", "cacheBlobEntry", "fetchTrackAudio", "prefetchAhead",
     "renderOuterHeader", "renderDeck", "speakVocabPhrase", "playCurrent", "setPlaying"].map(fn).join("\n")}
  this.reset = (o = {}) => {
    genEpoch = 1; chIdx = 0; playing = false; lastPlayError = ""; waitingOnSilent = false;
    activePlayToken = 0; statusToastUntil = 0; statusToastText = ""; liveSkip = null;
    ttsMode = o.mode || "azure"; batches = o.batches || 1;
    plan = o.plan || []; fetchCount = 0; urls = []; started = 0; vocabPlays = 0;
    blobCache.clear(); inflight.clear(); vocabAudioCache.clear();
    activeEntryKey = ""; activeEntryUrl = ""; activeSpans = null; statusEl.textContent = "";
    els["az-key"].value = o.azKey || ""; els["llm-key"].value = o.llmKey || ""; els["az-region"].value = "";
    Object.assign(TTS_TIMEOUTS, { callMs: 80, jobMs: 140, vocabMs: 50 }, o.timeouts || {});
    const beat = (i) => ({ id: "b" + i, isAi: true, tracks: [{ chunks: [], levels: { 0: [["en", "x"]] } }] });
    list = [beat(0), beat(1)];
    renderDeck();
  };
  this.state = () => ({ playing, err: lastPlayError, deck: deck.innerHTML, fetchCount, urls: [...urls],
    banner: els["ai-state-banner"].innerHTML, ver: els["app-ver-main"].textContent, started, vocabPlays,
    inflight: inflight.size, cached: blobCache.size, toast: statusEl.textContent });
  this.audio = fetchTrackAudio; this.prefetch = prefetchAhead; this.vocab = speakVocabPhrase;
  this.play = () => { playing = true; return playCurrent("smooth"); };
  this.pause = () => setPlaying(false);
  this.setPlan = (p) => { plan = p; };
`, box);
const errOf = async (p) => p.then(() => null, (e) => e);

// 1. Success, slow-but-within-bound, cache, dedupe, every route
{
  box.reset();
  const entry = await box.audio(0, 0, 0);
  ok(entry && entry.url && box.state().fetchCount === 1 && box.state().urls[0].endsWith("/v1/tts")
    && box.state().cached === 1 && box.state().inflight === 0, "Worker TTS success: audio cached, inflight cleared");
  await box.audio(0, 0, 0);
  ok(box.state().fetchCount === 1, "cached audio: no fetch at all");

  box.reset({ plan: [{ delay: 50 }] });
  ok(Boolean(await box.audio(0, 0, 0)), "slow synthesis inside the call bound still lands");

  box.reset({ plan: [{ delay: 40 }] });
  const [a, b] = await Promise.all([box.audio(0, 0, 0), box.audio(0, 0, 0)]);
  ok(a === b && box.state().fetchCount === 1, "inflight dedupe: one synthesis for two callers");

  box.reset({ azKey: "SYNTHETIC", plan: [{ delay: 10 }] });
  await box.audio(0, 0, 0);
  ok(box.state().urls[0].includes("tts.speech.microsoft.com"), "direct Azure route synthesizes");
  box.reset({ azKey: "SYNTHETIC", plan: [{ hang: true }] });
  let t = Date.now();
  let e = await errOf(box.audio(0, 0, 0));
  ok(Date.now() - t < 600 && /Voice timed out/.test(e.message), "direct Azure hang is bounded too");

  box.reset({ mode: "openai-tts", llmKey: "sk-SYNTHETIC", plan: [{ hang: true }] });
  t = Date.now(); e = await errOf(box.audio(0, 0, 0));
  ok(Date.now() - t < 600 && /Voice timed out/.test(e.message) && box.state().urls[0].includes("api.openai.com"),
    "OpenAI whole-beat hang is bounded");
}

// 2. HTTP error / network / body hang: clean words, inflight cleared, Retry really retries
{
  box.reset({ plan: [{ status: 401 }] });
  let e = await errOf(box.audio(0, 0, 0));
  ok(e.message === "Couldn't make the voice — tap Play to retry" && !RAW.test(e.message)
    && box.state().inflight === 0 && box.state().cached === 0,
    "HTTP error: clean message, no raw status or body, nothing poisoned");
  box.setPlan([]);
  ok(Boolean(await box.audio(0, 0, 0)) && box.state().fetchCount === 2, "the next Play actually retries and lands");

  box.reset({ plan: [{ throw: true }] });
  e = await errOf(box.audio(0, 0, 0));
  ok(!RAW.test(e.message) && /tap Play to retry/.test(e.message), "network failure: same clean words");

  box.reset({ plan: [{ bodyHang: true }] });
  const t = Date.now(); e = await errOf(box.audio(0, 0, 0));
  ok(Date.now() - t < 600 && e.message === "Voice timed out — tap Play to retry",
    "headers land but the audio body hangs: still bounded, still clean");
}

// 3. Voice fallbacks: they work, and the sequence shares ONE job deadline
{
  box.reset({ plan: [{ status: 500 }, { status: 500 }, {}] });
  ok(Boolean(await box.audio(0, 0, 0)) && box.state().fetchCount === 3,
    "HD -> plain -> safe voice fallback still lands");

  // each attempt would take 360 ms, the call bound is 600: unbounded sequencing is 1080 ms of
  // attempts (1800 by call bounds alone); the 840 ms job deadline caps the third attempt.
  // (v56: same ratios at 3x, so timer jitter on a loaded VM cannot eat the third attempt.)
  box.reset({ timeouts: { callMs: 600, jobMs: 840 },
    plan: [{ delay: 360, status: 500 }, { delay: 360, status: 500 }, { delay: 360, status: 500 }] });
  let t = Date.now();
  let e = await errOf(box.audio(0, 0, 0));
  const took = Date.now() - t;
  ok(box.state().fetchCount === 3 && took < 1020 && /Voice timed out/.test(e.message) && box.state().inflight === 0,
    `3 slow fallback attempts settle inside the one job deadline (${took} ms synthetic, not 3 call bounds)`);

  box.reset({ batches: 3, plan: [{ hang: true }, { hang: true }, { hang: true }] });
  t = Date.now(); e = await errOf(box.audio(0, 0, 0));
  ok(Date.now() - t < 600 && /Voice timed out/.test(e.message), "parallel batches all hanging: one bound, clean failure");
}

// 4. Play: hang settles to a usable Retry; Pause during synthesis wins
{
  box.reset({ plan: [{ hang: true }] });
  const t = Date.now();
  await box.play();
  let s = box.state();
  ok(Date.now() - t < 700 && !s.playing && s.err === "Voice timed out — tap Play to retry"
    && !/Synthesizing/.test(s.deck) && />Play</.test(s.deck) && /Voice timed out/.test(s.banner)
    && />Retry</.test(s.banner) && !RAW.test(s.deck + s.banner) && s.inflight === 0 && s.started === 0,
    "hung voice: bounded, no indefinite Synthesizing, Play + Retry usable, no raw detail, no stored prose aired");
  box.setPlan([]);
  await box.play();
  s = box.state();
  ok(s.started === 1 && s.err === "", "Retry after a voice timeout synthesizes and plays");

  box.reset({ plan: [{ delay: 50 }] });
  let p = box.play();
  box.pause();
  await p; s = box.state();
  ok(!s.playing && s.started === 0 && s.err === "" && />Play</.test(s.deck),
    "Pause during synthesis: the late audio is ignored, no stuck state");

  box.reset({ plan: [{ delay: 50, status: 401 }] });
  p = box.play();
  box.pause();
  await p; s = box.state();
  ok(!s.playing && s.err === "" && !/Voice|Error/.test(s.banner),
    "Pause during synthesis: a late voice failure raises no error over the pause");
}

// 5. Background prefetch failure is silent and poisons nothing
{
  box.reset({ plan: [{ hang: true }] });
  const deckBefore = box.state().deck;
  await box.prefetch();
  ok(await waitFor(() => box.state().inflight === 0 && box.state().fetchCount === 1),
    "next-beat prefetch hang settles on the job bound");
  let s = box.state();
  ok(s.err === "" && s.deck === deckBefore && s.cached === 0 && s.banner === "",
    "prefetch failure: silent, no banner, cache and inflight clean");
  box.setPlan([]);
  ok(Boolean(await box.audio(1, 0, 0)) && box.state().fetchCount === 2,
    "advancing to that beat retries synthesis for real");
}

// 6. Vocab phrase: success, cache, hang and error in plain words
{
  box.reset();
  await box.vocab("che");
  ok(box.state().vocabPlays === 1 && box.state().fetchCount === 1, "vocab phrase synthesizes and plays");
  await box.vocab("che");
  ok(box.state().vocabPlays === 2 && box.state().fetchCount === 1, "cached vocab phrase: no fetch");

  box.reset({ plan: [{ hang: true }] });
  const t = Date.now();
  await box.vocab("che");
  ok(Date.now() - t < 600 && box.state().toast === "Voice timed out — try again" && box.state().vocabPlays === 0,
    "vocab hang: bounded, clean toast");
  box.reset({ plan: [{ status: 500 }] });
  await box.vocab("che");
  ok(box.state().toast === "Couldn't make the voice — try again" && !RAW.test(box.state().toast),
    "vocab HTTP error: no raw status or body");
}

// 7. Wiring, production bounds, version
{
  ok(!/(?<![A-Za-z])fetch\(/.test(fn("fetchTrackAudio")) && !/(?<![A-Za-z])fetch\(/.test(fn("speakVocabPhrase"))
    && (fn("fetchTrackAudio").match(/ttsFetch\(/g) || []).length === 3
    && (fn("speakVocabPhrase").match(/ttsFetch\(/g) || []).length === 3,
    "no unbounded fetch left in synthesis: Worker, direct Azure and OpenAI, main and vocab");
  ok(/isSimplerReplay = true;[\s\S]{0,1600}?void playCurrent\("instant"\)/.test(inline),
    "Simpler replays through playCurrent, so its voice is the same bounded fetchTrackAudio");
  ok(/player\.addEventListener\("ended"[\s\S]{0,1200}?primeSilentAudio\(\);\s*void playCurrent/.test(inline)
    && /if \(playing\) void playCurrent\("smooth"\)/.test(fn("advanceNextTrackStep")),
    "lock-screen continuation untouched: silent loop and ended-advance still land in playCurrent");
  const t = Object.fromEntries([...(inline.match(/const TTS_TIMEOUTS = \{([^}]*)\}/) || [])[1]
    .matchAll(/(\w+): (\d+)/g)].map((m) => [m[1], Number(m[2])]));
  const l = Object.fromEntries([...(inline.match(/const LIVE_TIMEOUTS = \{([^}]*)\}/) || [])[1]
    .matchAll(/(\w+): (\d+)/g)].map((m) => [m[1], Number(m[2])]));
  ok(t.callMs === 45000 && t.jobMs === 60000 && t.vocabMs === 15000 && t.jobMs < 3 * t.callMs
    && l.healthMs === 6000 && l.verifyMs === 8000 && l.llmCallMs === 40000 && l.episodeMs === 80000,
    `prod bounds: TTS call ${t.callMs}, one beat job ${t.jobMs} (worst case, fallbacks included), vocab ${t.vocabMs}; v53 Connecting bounds unchanged`);
  box.reset();
  const vj = JSON.parse(fs.readFileSync(path.join(root, "version.json"), "utf8"));
  ok(box.state().ver === `v${APP}` && vj.v === APP,
    `main-screen label rendered as v${APP} = APP_VERSION = version.json`);
  const refs = ["index.html", "story-anchor-a1.js", "story-anchor-app.js", "story-anchor-narrator.js"]
    .flatMap((f) => [...fs.readFileSync(path.join(root, f), "utf8").matchAll(/\?v=(\d+)/g)].map((m) => Number(m[1])));
  ok(refs.length >= 17 && refs.every((v) => v === APP), `all ${refs.length} cache refs are ?v=${APP}`);
}

console.log(`\n${n}/${n} synthetic v54 tests passed`);
