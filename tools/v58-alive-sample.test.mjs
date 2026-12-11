#!/usr/bin/env node
// v58 — SYNTHETIC only (no network/keys/paid). GALV audit 3 blocking: forced target cramming,
// per-sentence cadence + 5-turn skeleton, overloaded checklist. The real writer packet is
// EXECUTED (extracted sys+user prompt code), real guards/detector run, real scaffold picker runs.
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const html = read("index.html");
const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
let n = 0; const ok = (c, m) => { n++; if (!c) throw new Error(`FAIL: ${m}`); console.log(`  ✓ ${m}`); };
const fn = (name) => { const at = inline.search(new RegExp(`(?:async )?function ${name}\\(`)); if (at < 0) return "";
  let d = 0, st = false; for (let i = at; i < inline.length; i++) { if (inline[i] === "{") { d++; st = true; }
    else if (inline[i] === "}" && st && --d === 0) return inline.slice(at, i + 1); } return ""; };
console.log("v58 alive sample — synthetic\n");

// --- execute the real packet code (sysPrompt through userPrompt) ---
const callAt = inline.indexOf("async function callLiveChapterLlm");
const call = inline.slice(callAt, inline.indexOf("let aiGeneratingManual", callAt));
const a = call.indexOf("const sysPrompt = ["), b = call.indexOf('].filter(Boolean).join("\\n");', a);
ok(a > 0 && b > a, "real packet code located");
const packetCode = call.slice(a, b + '].filter(Boolean).join("\\n");'.length);
const box = { console, Math, Date, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON,
  baseLabel: "English", langLabel: "Argentinian Spanish", forLang: "es-AR", forBridge: "none",
  baseTag: "en", isThreeLang: false, bLabel: "", bMix: 0, chunk2SpecText: "",
  chunkSpecText: '"el paraguas" (the umbrella), "la esquina" (the corner)',
  lastThought: "", beatNum: 0, continueThread: true, momentTopic: "",
  livePlace: "a corner", liveWant: "coffee", narratorCity: "Buenos Aires",
  liveSituationLines: () => ["Your situation: I am standing under an awning.", "What you want: something warm."],
  knownToOpenWith: ["estoy caminando", "quiero", "ahora"],
  liveRecord: { wide: true, familiar: ['"mojado" (wet)'] } };
box.window = box; box.globalThis = box; vm.createContext(box);
vm.runInContext(packetCode + "\nthis.__sys = sysPrompt; this.__user = userPrompt;", box);
const sys = box.__sys, user = box.__user;
console.log(`  packet: system ${sys.length} chars, user ${user.length} chars`);
ok(sys.length < 1900, `short brief executed: system ${sys.length} chars (v57 brief source 4462 chars, v58 2115)`);
ok(!/next sentence picks the mix|This holds from the first thought|complete, grammatical|a sentence starts, unfinished|two or three turns|only when the record honestly leaves/.test(sys + user),
  "no per-sentence cadence, no turn skeleton, no grammatical-completeness rule");
ok((sys.match(/"say":/g) || []).length === 1, "JSON schema shows one turn shape, not a 5-turn alternating template");
ok(/Fillers, small repetitions, hesitations and self-corrections are welcome/.test(sys)
  && /a sentence can be all in one language when that is honest/.test(sys)
  && /never the person doing things/.test(sys) && /one concrete place, one simple want/.test(sys),
  "alive core in the executed brief: one mind, fillers welcome, honest monolingual sentence, listener never actor");
ok(/Quiet opportunities, only if the moment naturally needs one — skip any that do not fit/.test(user)
  && !/let each come up/.test(user), "targets are skippable quiet opportunities, not 'each'");
ok(!/\b\d+\s*(%|percent)\b|share|floor|curve/.test(sys), "no percent/share/floor/curve steering in brief");
ok(!/bookshop|muchos libros|qué hay de ficción/.test(sys + user), "CEO specimen not embedded");

// --- no target regeneration in the real call ---
ok((call.match(/runBeatCall\(/g) || []).length === 3, // definition + initial + fault-correction loop
  "exactly initial + fault-correction calls; target-word retry call gone");
ok(!/never came up out loud|targetMissing|TARGET-WORD GUARANTEE/.test(call)
  && /finalChunks1 = said;/.test(call) && /saidBridge/.test(call),
  "unspoken words pruned (primary + bridge), beat not failed, accounting only aired words");
ok(!/compileCompanionBeat|compileScaffoldForBand/.test(call) && /new Error\("live-ai-skip"\)/.test(call),
  "stored prose still cannot air as Live; clean skip/Retry");
ok(/took turns with whole/.test(call) && !/never sort a thought into one language because it is easy or hard/.test(call),
  "alternation correction is one short nudge");

// --- real guards ---
const block = (html.match(/(function normVocabKey[\s\S]*?function liveAirFaults[\s\S]*?\n      \})/) || [])[1];
vm.runInContext(block, box);
const en = (t, i) => (i ? ["en", t, { inline: true }] : ["en", t]);
const es = (t, i) => (i ? ["es-AR", t, { inline: true }] : ["es-AR", t]);
const MIXED = [en("I keep turning the little card over in my hand,",1), es("sin mirar el reloj otra vez,",1),
  en("because I already know what it will say.",1), es("Me siento cerca de la ventana",1),
  en("and I watch the buses slide past",1), es("mientras espero mi turno tranquilo.",1)];
const noTarget = box.liveAirFaults(MIXED, { baseTag: "en", targetLang: "es-AR", chunks: [{ p: "el paraguas", m: "" }], alive: true });
ok(noTarget.ok, `valid beat that never says its upcoming word airs (faults: ${JSON.stringify(noTarget.faults)})`);
ok(box.liveAirFaults(MIXED, { baseTag: "en", targetLang: "es-AR", chunks: [], alive: true }).ok,
  "beat with zero chunks airs too");
const RYAN = [es("A veces me gustaría volver a ser chico, sin preocupaciones."),
  en("I'm trying to stay calm while I wait."),
  es("Pienso en lo que me dirá el dentista, espero que no necesite hacerme nada muy difícil.")];
ok(box.hasSustainedSentenceAlternation([...RYAN, ...MIXED], "en"),
  "Ryan's v54 finished-sentence triad still faults (regression bar kept)");
ok(!box.hasSustainedSentenceAlternation([
  en("Okay so I'm just… hmm, wait, I think I left it",1), es("en la otra campera… no, acá,",1),
  en("got it, okay, that's a relief honestly.",1), es("Sigo caminando un poco más tranquilo ahora.",1)], "en"),
  "hesitations with ellipses inside a thought do not fault as alternating sentences");

// --- real scaffold guard (v57) ---
for (const f of ["lexicon-db.js","themes-db.js","phrase-moments.js","narrator-world.js","meander-scenes.js","skeleton-key.js","scaffold-engine.js"])
  vm.runInContext(read(f), box, { filename: f });
Object.assign(box, { excludePhrases: [], heardConcepts: {}, nextNum: 1, sessionSeed: 11, recentThemesByLang: {} });
vm.runInContext(["sceneTermHit","isBannedPhrase","selectThemePackFor","pickFreshForCompanion"].map(fn).join("\n"), box);
const real = box.pickFreshForCompanion("es-AR", new Set(), 2, 3, null);
ok(real.chunks.length > 0 && !/LS_SCAFF_ENGINE/.test(inline), `v57 scaffold guard still executes (${real.chunks.length} chunks), typo absent`);

const APP = Number((inline.match(/const APP_VERSION = (\d+);/) || [])[1]);
const vj = JSON.parse(read("version.json"));
ok(APP === 58 && vj.v === 58 && (html.match(/\?v=58/g) || []).length >= 11 && !/\?v=57/.test(html),
  "version 58: APP_VERSION = version.json = cache busters, no v57 refs in index");
console.log(`\n${n}/${n} synthetic v58 tests passed`);
