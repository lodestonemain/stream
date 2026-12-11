#!/usr/bin/env node
// v50 ear fixes — SYNTHETIC tests only (no network, no keys, no paid calls, no app boot).
// Pure helpers and the draft detector are extracted from index.html and run for real; scene
// novelty runs the real story-anchor-app engine; player-path wiring is asserted statically
// (the behavioural retry/stop and gate-race runs live in verify.mjs Checks 41i/41l).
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

console.log("v50 ear fixes — synthetic\n");

// 1. Version purge (real extracted helper)
{
  const box = { Object, Array, Number, String };
  vm.createContext(box);
  vm.runInContext(`${fn("purgeGeneratedOnVersionChange")}\n${fn("clearActiveAnchorScenes")}`, box);
  const q = [
    { id: "a", topic: "the market", status: "ready", chapterId: "old", chapterNum: 3, generatedTitle: "Old" },
    { id: "b", topic: "rain", status: "generating", chapterId: "old2" },
    { id: "c", topic: "buses", status: "queued" },
    { id: "d", topic: "keys", status: "needs_key" },
  ];
  ok(!box.purgeGeneratedOnVersionChange(50, 50, q).changed, "same version purges nothing");
  const c = box.purgeGeneratedOnVersionChange(null, 50, q); // Ryan's v49 device has no version stamp
  ok(c.changed && c.queue[0].chapterId === null && c.queue[0].generatedTitle === null
    && c.queue[0].topic === "the market" && c.queue[0].status === "error", "ready chapter dropped, topic kept as tap-Retry");
  ok(c.queue[1].chapterId === null && c.queue[2].status === "queued" && c.queue[3].status === "needs_key",
    "generating cleared; queued/needs_key untouched (nothing regenerated unasked)");
  ok(box.purgeGeneratedOnVersionChange(49, 50, []).changed, "49 -> 50 purges");
  const cleared = box.clearActiveAnchorScenes({
    "es-AR": { v: 1, lang: "es-AR", frameId: "x", sceneState: { a: 1 }, updatedAt: "t", beatCount: 4, directive: "d", lead: { name: "n" }, lastLine: "old prose", openingHistory: ["x", "y"] },
    "zh-CN": null,
  });
  ok(cleared["es-AR"].sceneState === null && cleared["es-AR"].frameId === null && cleared["es-AR"].lastLine === ""
    && cleared["es-AR"].openingHistory.join() === "x,y" && !("zh-CN" in cleared),
    "session boot clears the active scene, keeps openingHistory");
  globalThis.__clear = box.clearActiveAnchorScenes;
}

// 2. Scene novelty (real anchor engine, silent scene record only)
{
  const A = await import(path.join(root, "story-anchor-app.js"));
  A.setGroundTable(JSON.parse(fs.readFileSync(path.join(root, "scene-ground-terms-a1.json"), "utf8")));
  const t = Date.now();
  const open = (prev, seed, nowMs) => A.composeBeatOpening({
    prev, forLang: "es-AR", baseTag: "en", directive: "", openingSeed: seed,
    world: { timeOfDay: "morning" }, nowMs, silent: true,
  });
  const s1 = open(null, 12345, t);
  const within = open(s1.state, 999, t + 60000);
  ok(within.mode === "continue_thread" && within.state.frameId === s1.state.frameId,
    "within a session the scene still continues");
  const booted = globalThis.__clear({ "es-AR": within.state })["es-AR"];
  const s2 = open(booted, 12345, t + 120000); // same seed, minutes later: v49 continued this frame
  ok(s2.mode === "fresh_open" && s2.state.frameId !== s1.state.frameId,
    `new session opens a different scene (${s1.state.frameId} -> ${s2.state.frameId}), even at the same seed`);
}

// 3. Alternation detector (real extracted validator block)
{
  const block = (html.match(/(function normVocabKey[\s\S]*?function isValidAiPartSpans[\s\S]*?\n      \})/) || [])[1];
  const box = { Set, Map, Array, Object, String, Number, Boolean, RegExp, Math };
  vm.createContext(box);
  vm.runInContext(block, box);
  const en = (t) => ["en", t];
  const es = (t, i) => (i ? ["es-AR", t, { inline: true }] : ["es-AR", t]);
  const zh = (t) => ["zh-CN", t];
  const alt = [
    en("I walk past the corner and check the time again."), es("El colectivo viene lleno y no para acá."),
    en("I decide to keep walking toward the next stop."), es("La vereda está mojada y camino con cuidado."),
    en("I think about the coffee I wanted this morning."), es("Ya casi llego y busco las llaves."),
  ];
  ok(box.hasSustainedSentenceAlternation(alt, "en"), "6 alternating full sentences trip the fault");
  ok(box.hasSustainedSentenceAlternation(alt.slice(0, 5), "en"), "5 do too (v55: Ryan\u2019s v54 triad aired under the six-span bar)");
  ok(box.hasSustainedSentenceAlternation([
    en("Good start,"), es("dale, vamos", true), en("I am out the door."), ...alt,
  ], "en"), "alternation that starts mid-beat still trips it (Ryan's v49 shape)");
  ok(!box.hasSustainedSentenceAlternation([
    en("I am walking past the corner,"), es("la vereda mojada", true), en("and I keep thinking about coffee."),
    es("Dale."), en("I check the time and hurry a little."), es("Ya casi llego a la esquina."),
    es("Busco las llaves en el bolsillo."), en("There they are, finally, in the other pocket."),
  ], "en"), "phrase-level switching, a reaction and a same-language pair do not");
  ok(!box.hasSustainedSentenceAlternation(Array.from({ length: 8 }, (_, i) => es(`Sigo caminando por la esquina número ${i} y pienso.`)), "en"),
    "a target-heavy beat does not (no mix gate)");
  ok(box.hasSustainedSentenceAlternation([
    en("I walk past the corner and check the time."), zh("我慢慢走过街角看着前面的路。"),
    en("I decide to keep walking toward the stop."), zh("雨停了我想去买一杯热茶。"),
    en("I think about the tea I wanted earlier."), zh("快到了我找找我的钥匙。"),
  ], "en"), "CJK full sentences count by spoken units, not spaces");
}

// 4. Packet + player wiring (static, on the real functions)
{
  const call = fn("callLiveChapterLlm"), guard = fn("guardLiveAiBeatBeforeSpeak");
  const deckFn = fn("chaptersForBand"), ensure = fn("ensureNextChapterExists");
  const adv = fn("advanceNextTrackStep"), pc = fn("playCurrent"), gen = fn("generateLiveAiChapterNow");
  ok(!/hasResume|narratorOpenThread|You were here before|resumeContext\?\.threadSummary/.test(inline),
    "beat-0 packet carries no persisted threadSummary/openThread/resume prose");
  ok(/const liveContinue = String\(lastThought \|\| ""\)/.test(call)
    && /beatNum > 0 && liveContinue && continueThread/.test(call),
    "continuation only from a thought heard this session, only after beat 0");
  ok((inline.match(/collectRollingMemory\(.*?, true\)/g) || []).length >= 5
    && /heardOnly \|\| liveHeardBeats\.has\(c\)|!heardOnly \|\| liveHeardBeats\.has\(c\)/.test(inline),
    "all Live callers (beat 0, queue, next, guard regen, upgrade) use heard-only memory");
  const km = Number((inline.match(/const LIVE_KNOWN_MAX = (\d+);/) || [])[1]);
  const fm = Number((inline.match(/const LIVE_FAMILIAR_MAX = (\d+);/) || [])[1]);
  ok(km === 128 && fm === 24, `known/met packet caps are ${km}/${fm} (was 64/8), scene-first ordering unchanged`);
  ok(!/compileCompanionBeat|compileScaffoldForBand/.test(call) && /new Error\("live-ai-skip"\)/.test(call),
    "callLiveChapterLlm composes no scaffold on any failure");
  ok(/buildLiveAiGateChapter/.test(deckFn) && !/compileScaffoldForBand/.test(deckFn),
    "deck starts on a gate, no precomposed scaffold beat 0 (v51: every state)");
  ok(!/compileScaffoldForBand/.test(ensure),
    "v51: AI missing/off composes no next beat either (supersedes Standard-with-Live-off)");
  ok(/if \(hasLiveAiConfigured\(\)\) return \{ aiReason: failureReason \};/.test(ensure)
    && /hasLiveAiConfigured\(\)\) \{[\s\S]*?liveSkipScheduleOrStop\("next", chIdx, nextReason\)/.test(adv),
    "next-beat Live failure: none, then bounded slot retry in any base");
  ok(/else liveSkipScheduleOrStop\("b0", 0, aiReasonOf\(err\)\);/.test(gen)
    && /!hasLiveAiConfigured\(\) && !requiresLiveAiForCurrentMode/.test(gen),
    "beat-0 Live failure retries/stops; scaffold branch unreachable (Live always required, v51)");
  ok(/cls: "origin"/.test(guard) && !/compileScaffoldForBand|bestFallback/.test(guard),
    "air guard: non-Live origin faults, no Standard fallback installed");
  ok(/liveSkipEvictBlockedSlot\(chIdx, reason\)\) liveSkipStop/.test(pc)
    && /\(!hasLiveAiConfigured\(\) \|\| nextCh\?\.isAi\) \? blobCache\.get\(ckNext\) : null/.test(inline),
    "failed upgrade evicts/stops; cached audio cannot bypass origin");
  ok(/for \(let attempt = 0; fault && attempt < 2; attempt\+\+\)/.test(call)
    && /fault === "alternation"/.test(call)
    && /Date\.now\(\) < liveAiCooldownUntil/.test(call),
    "two correction drafts for any fault; cooldown still refuses calls (no hammering a 402/429 key)");
  // v58: short brief replaces the v50/v55 checklist pins (cadence/skeleton/completeness retired)
  for (const phrase of ["one concrete place, one simple want",
    "hesitations and self-corrections are welcome",
    "with the ordinary words around it",
    "do not take turns with whole alternating",
    "a sentence can be all in one language when that is honest",
    "A turn is one language span, not a sentence", "Quiet opportunities"]) {
    ok(call.includes(phrase), `brief: "${phrase.slice(0, 52)}…"`);
  }
  ok(!/complete, grammatical|next sentence picks the mix|let each come up/.test(call),
    "v58: completeness rule, per-sentence cadence and forced each-target gone");
  ok(!/\b\d+\s*(%|percent)\b/.test(call.match(/const sysPrompt = \[[\s\S]*?\]\.filter/)[0]),
    "no percent number in the writer brief");
}

console.log(`\n${n}/${n} synthetic v50 tests passed`);
