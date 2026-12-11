#!/usr/bin/env node
// v55 — SYNTHETIC only (no network, no keys, no paid calls, no app boot). Ryan's real v54 verdict
// (Dec 10 2026): "just alternating sentences - bad and a regression". His observed sentence shape
// is a TEST FIXTURE ONLY here, never runtime prose. The real detector, draft fault, air faults and
// speak-step guard are extracted from index.html and run; the writer packet is asserted statically.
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

console.log("v55 no ping-pong — synthetic\n");

const block = (html.match(/(function normVocabKey[\s\S]*?function liveAirFaults[\s\S]*?\n      \})/) || [])[1];
const box = { Set, Map, WeakMap, Array, Object, String, Number, Boolean, RegExp, Math, console };
vm.createContext(box);
vm.runInContext(block, box);
const alt = box.hasSustainedSentenceAlternation;
ok(typeof alt === "function" && typeof box.liveAirFaults === "function" && typeof box.liveAiDraftFault === "function",
  "real detector + draft fault + air faults extracted");

const en = (t, i) => (i ? ["en", t, { inline: true }] : ["en", t]);
const es = (t, i) => (i ? ["es-AR", t, { inline: true }] : ["es-AR", t]);
const zh = (t, i) => (i ? ["zh-CN", t, { inline: true }] : ["zh-CN", t]);
const sv = (t, i) => (i ? ["sv-SE", t, { inline: true }] : ["sv-SE", t]);

// Ryan's observed v54 shape (fixture only) and good intra-sentence material around it.
const RYAN = [
  es("A veces me gustaría volver a ser chico, sin preocupaciones."),
  en("I'm trying to stay calm while I wait."),
  es("Pienso en lo que me dirá el dentista, espero que no necesite hacerme nada muy difícil."),
];
const MIXED = [
  en("I keep turning the little card over in my hand,", 1), es("sin mirar el reloj otra vez,", 1),
  en("because I already know what it will say.", 1),
  es("Me siento cerca de la ventana", 1), en("and I watch the buses slide past", 1),
  es("mientras espero mi turno tranquilo.", 1),
  en("I think about getting a coffee after this,", 1), es("algo caliente y simple,", 1),
  en("if I still feel like walking that way.", 1),
];
const BAD_BEAT = [...RYAN, ...MIXED]; // normal length: the triad, then mixed sentences

// The v54 detector, verbatim in shape (six consecutive non-inline full-sentence spans), for before/after.
const v54 = (spans, baseTag = "en") => {
  let run = 0, prevBase = null;
  for (const sp of spans) {
    const txt = String(sp?.[1] || "").trim();
    const full = Boolean(txt) && !(sp?.[2] && sp[2].inline)
      && /[.?!。？！।？…]["'”’»)\]]*$/.test(txt) && box.spokenWordUnits(txt) >= 4;
    if (!full) { run = 0; prevBase = null; continue; }
    const isBase = box.lgIsBaseLoc(sp[0], baseTag);
    run = prevBase === null || isBase !== prevBase ? run + 1 : 1;
    prevBase = isBase;
    if (run >= 6) return true;
  }
  return false;
};
ok(!v54(RYAN) && !v54(BAD_BEAT) && alt(RYAN, "en") && alt(BAD_BEAT, "en"),
  "before/after: Ryan's triad (10/8/16 units) and the normal beat carrying it aired in v54, fault in v55");
ok(box.liveAiDraftFault(BAD_BEAT, [], { baseTag: "en", liveSpeech: true, targetLang: "es-AR" }) === "alternation",
  "the normal-length bad beat is the alternation draft fault (correction loop, not short/pingpong)");
ok(alt([en("I keep checking the door and the clock again."), es("La sala está tranquila y nadie habla mucho."),
  en("I wonder how much longer this will take me."), ...MIXED], "en"),
  "the reverse triad (base / target / base) faults too");
const ALT6 = [...RYAN, en("I keep checking the door and the clock."),
  es("La sala está tranquila y nadie habla mucho."), en("I wonder how much longer this will take.")];
ok(alt(ALT6.slice(0, 5), "en") && alt(ALT6.map((s) => (s[0] === "es-AR" ? [s[0], s[1], { inline: true }] : s)), "en"),
  "five in a row, and target sentences the writer tagged inline, fault (both aired in v54 and lab F-L3)");
ok(alt([...ALT6.slice(0, 3), es("Dale."), ...ALT6.slice(3)], "en"),
  "a short reaction no longer resets the run");
ok(alt([es("Miro la puerta y respiro un poco más. La sala está tranquila y nadie habla mucho."),
  en("I wonder how much longer this will take me."), es("Pienso en el café que quiero después."),
  en("I turn the little card over again slowly.")], "en"),
  "sentences are rebuilt across spans (two finished sentences in one span still count)");
ok(alt([es("Miro la puerta y respiro un poco más."), en("I keep checking the door and the clock."), ...MIXED.slice(0, 3),
  es("La sala está tranquila y nadie habla mucho."), en("I wonder how much longer this will take."), ...MIXED.slice(3, 6),
  es("Pienso en el café que quiero después."), en("I turn the little card over again.")], "en"),
  "three finished-sentence flips split by mixed sentences fault (repeated pairs, no triad)");

ok(alt([es("Miro la puerta y respiro un poco más."), en("I wait here now."),
  es("La sala está tranquila y nadie habla mucho."), en("I check the clock."),
  es("Pienso en el café que quiero después."), en("I breathe out slowly.")], "en"),
  "sustained taking-turns with a short side faults too");

// Legitimate cases.
ok(!alt(MIXED, "en") && box.liveAiDraftFault([...MIXED, ...MIXED.slice(0, 3).map((s) => [s[0], s[1].replace("card", "ticket").replace("reloj", "techo").replace("know", "guess"), s[2]])],
  [], { baseTag: "en", liveSpeech: true, targetLang: "es-AR" }) !== "alternation",
  "phrase/clause switching inside sentences airs");
const T = (i) => es(`Sigo caminando por la cuadra ${i} y pienso en lo que me falta hacer.`);
ok(!alt([T(1), T(2), T(3), en("I still cannot remember where I left that receipt."), T(4), T(5), T(6)], "en")
  && !alt([T(1), T(2), T(3), T(4), T(5), T(6), T(7), T(8)], "en"),
  "advanced: mostly target with one base bridge sentence, and all target, air");
ok(!alt([en("I am walking past the corner with my hands in my pockets."),
  en("I keep looking at", 1), es("la vereda mojada", 1), en("and I slow down a little.", 1),
  en("I think I want something warm when I get there."),
  en("I check my pocket for", 1), es("las llaves de casa", 1), en("before I cross the street.", 1)], "en"),
  "beginner: mostly base with target phrases inside sentences airs");
ok(!alt([...MIXED.slice(0, 3), es("¡Qué bueno!"), ...MIXED.slice(3)], "en")
  && !alt([en("Focus, I signed up for this lesson two weeks ago and my shoes are already on."),
    sv("Okej, nu kör jag."), en("I chalk up and look at the first hold.")], "en"),
  "a single short target exclamation / reaction sentence airs");
ok(!alt([en("I hear the woman at the desk say", 1), es("¿querés esperar acá un momento?", 1),
  en("and I nod and sit back down with my card."),
  es("“Ya casi estamos, no te preocupes por nada.”"), ...MIXED.slice(0, 6)], "en"),
  "dialogue (embedded and a standalone quoted line) airs");
ok(!alt([en("I am walking past the corner,"), es("la vereda mojada", true), en("and I keep thinking about coffee."),
  es("Dale."), en("I check the time and hurry a little."), es("Ya casi llego a la esquina."),
  es("Busco las llaves en el bolsillo."), en("There they are, finally, in the other pocket.")], "en"),
  "the v50 alive fixture (mixed, reaction, same-language pair) still airs");

// Shared code: Mandarin, Swedish, non-English base.
ok(alt([zh("我慢慢走过街角看着前面的路。"), en("I decide to keep walking toward the stop."),
  zh("雨停了我想去买一杯热茶。")], "en")
  && !alt([en("I slow down by the corner,", 1), zh("看着前面的路", 1), en("and I think about tea.", 1),
    zh("我想去买一杯热茶", 1), en("if the little shop is still open.", 1)], "en"),
  "Mandarin: Han finished-sentence triad faults, intra-sentence switching airs");
ok(alt([sv("Jag går långsamt förbi hörnet och tittar framåt."), en("I decide to keep walking toward the stop."),
  sv("Regnet har slutat och jag vill ha kaffe.")], "en")
  && !alt([en("I slow down by the corner,", 1), sv("och tittar framåt", 1), en("while I think about coffee.", 1)], "en"),
  "Swedish: same shared detector, triad faults and mixed airs");
ok(alt([sv("Jag går långsamt förbi hörnet och tittar framåt."), es("Pienso en el café que quiero tomar después."),
  sv("Regnet har slutat och jag vill ha kaffe.")], "es-AR")
  && !alt([es("Camino despacio por la esquina,", 1), sv("och tittar framåt", 1), es("mientras pienso en el café.", 1)], "es-AR"),
  "non-English base (es-AR): triad faults, mixed airs");

// Air guard: the fault is enforced as it airs, and a failed regeneration blocks, never airs the draft.
ok(box.liveAirFaults(BAD_BEAT, { baseTag: "en", targetLang: "es-AR", chunks: [{ p: "sin preocupaciones", lang: "es-AR" }] })
  .faults.some((f) => f.cls === "alternation"), "liveAirFaults carries alternation (v54 air guard had no such check)");
{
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
  box.LIVE_SKIP_RETRY_TEXT = "Couldn't continue yet — tap Retry";
  vm.runInContext(["aiReasonSafe", "aiReasonFromStatus", "aiReasonOf", "aiReasonText", "aiReasonStopsRetry", "aiReasonFromFaults"].map(fn).join("\n"), box);
  vm.runInContext(fn("guardLiveAiBeatBeforeSpeak"), box);
  const beat = (id, spans) => ({ id, isAi: true, num: 1, beatNum: 0, spans, tracks: [{ levels: [spans] }] });
  const bad = beat("bad-ai-b0-x", BAD_BEAT);
  box.list = [bad];
  candidate = () => beat(`still-bad-${calls}`, BAD_BEAT);
  const blocked = await box.guardLiveAiBeatBeforeSpeak(0);
  ok(blocked.blocked === true && !blocked.cleared && calls === 2 && box.list[0] === bad,
    "correction failure: two bounded regenerations still alternating -> blocked, bad draft never cleared or installed");
  box.liveAirCleared = new WeakMap(); box.list = [bad]; calls = 0;
  candidate = () => beat("good-ai-b0-y", MIXED);
  const fixed = await box.guardLiveAiBeatBeforeSpeak(0);
  ok(fixed.cleared === true && fixed.replaced === true && box.list[0].id === "good-ai-b0-y",
    "a corrected intra-sentence beat is installed instead");
}

// Draft correction loop wiring (real function, static): bounded, named note, skip on failure.
const call = fn("callLiveChapterLlm");
ok(/for \(let attempt = 0; fault && attempt < 2; attempt\+\+\)/.test(call)
  && /fault === "alternation"/.test(call) && /took turns with whole/.test(call)
  && /if \(!isValidAiPartSpans\(finalSpans/.test(call) && !/targetMissing/.test(call)
  && /new Error\("live-ai-skip"\)/.test(call) && !/compileCompanionBeat|compileScaffoldForBand/.test(call),
  "draft loop: two corrections with the alternation note, then live-ai-skip (no stored prose, no bad draft)");
ok(/episodeDeadline/.test(call) && /const deadline = Number\(episodeDeadline\)/.test(call),
  "corrections still draw on the one v53 Play-episode deadline");

// Cause: the packet / span contract no longer sorts thoughts by language.
// v58: packet keeps no-pingpong without cadence/skeleton
for (const phrase of ["do not take turns with whole alternating", "usually at a phrase or clause inside a sentence",
  "a sentence can be all in one language when that is honest",
  "a turn that is not a whole sentence by itself gets",
  "bridges what is not known yet",
  "may also drift into ${bLabel}"]) {
  ok(call.includes(phrase), `packet: "${phrase.slice(0, 54)}…"`);
}
ok(!/<a sentence starts|two or three turns|next sentence picks the mix/.test(call),
  "v58: 5-turn skeleton and per-sentence cadence gone");
ok(!/whole familiar thoughts|A whole sentence comes out|a short \$\{langLabel\} phrase sitting inside/.test(call),
  "the v54 sentence-sorting lines (whole thoughts / whole sentence / short-inline-only) are gone");
ok(!/\b\d+\s*(%|percent)\b/.test(call.match(/const sysPrompt = \[[\s\S]*?\]\.filter/)[0])
  && !/share|ratio|floor/.test(fn("hasSustainedSentenceAlternation").replace(/\/\/[^\n]*/g, "")),
  "no percent, share, ratio or floor in the brief or the detector code");
ok(/\$\{playing \? "" : "Press Play to start listening\."\}/.test(inline),
  "transient: Pause never sits over \"Press Play to start listening.\"");

const APP = Number((inline.match(/const APP_VERSION = (\d+);/) || [])[1]);
const vj = JSON.parse(fs.readFileSync(path.join(root, "version.json"), "utf8"));
ok(APP >= 55 && vj.v === APP && (html.match(new RegExp(`\\?v=${APP}`, "g")) || []).length >= 11 && !/\?v=54/.test(html),
  "APP_VERSION = version.json = cache busters (v55 or later)");

console.log(`\n${n}/${n} synthetic v55 tests passed`);
