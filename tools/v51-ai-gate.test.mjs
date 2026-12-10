#!/usr/bin/env node
// v51 — SYNTHETIC boot states only (no network, no keys). The real gate, deck, cloud-health,
// gate-tap and packet-situation functions are extracted from index.html and run in a VM.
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

console.log("v51 AI gate + packet — synthetic\n");

const box = { console, AbortController, setTimeout, clearTimeout };
vm.createContext(box);
vm.runInContext(`
  let lang = "es-AR", bridgeLang = "none", baseLang = "en-US";
  let aiModeEnabled = true, aiExplicitOff = false, cloudHasLlm = false;
  let byok = false, signed = false, health = {}, drawers = 0, toggles = 0, renders = 0;
  const chaptersByBand = {};
  const VOICE_PAIRS = { "es-AR": { label: "Spanish" }, "zh-CN": { label: "Mandarin" } };
  const profTier = () => ({ code: "B1" });
  const voiceSpecFor = (c) => ({ label: c === "zh-CN" ? "Mandarin" : "English" });
  const isSecondTargetActive = (b = bridgeLang) => Boolean(b && b !== "none");
  const isNonEnglishBase = (b = baseLang) => b !== "en-US";
  const bandKey = (l, p, b, bb = baseLang) => bb + ">" + l + "|" + b + "|" + p;
  const effectiveStartIdx = () => 2;
  const hasLiveAiCredentials = () => Boolean(byok || (signed && cloudHasLlm));
  const hasLiveAiConfigured = () => Boolean(aiModeEnabled && hasLiveAiCredentials());
  const renderDeck = () => { renders++; }, renderSecondAiNotice = () => {}, renderAiPill = () => {};
  const openAiKeyDrawer = () => { drawers++; };
  const toggleAiMode = async () => { toggles++; aiModeEnabled = true; aiExplicitOff = false; };
  const activeBackendUrl = () => "https://worker.invalid";
  const isSignedInCloud = () => signed;
  const $ = () => ({ value: "", textContent: "", classList: { remove() {} } });
  const fetch = async () => ({ ok: true, json: async () => health });
  const LIVE_TIMEOUTS = { healthMs: 6000, verifyMs: 8000, llmCallMs: 40000, episodeMs: 80000 };
  ${["coherentLiveSituation", "liveSituationLines", "requiresLiveAiForCurrentMode", "aiAccessState",
     "aiGateCopy", "maybeAutoEnableLiveAi", "currentAiGateCopy", "buildThreeLangGateChapter",
     "buildNonEnBaseGateChapter", "buildLiveAiGateChapter", "chaptersForBand", "checkCloudHealth",
     "refreshThreeLangGateIfLive", "activateAiGate", "boundedFetch"].map(fn).join("\n")}
  this.reset = (o = {}) => {
    lang = "es-AR"; bridgeLang = o.bridge || "none"; baseLang = o.base || "en-US";
    aiModeEnabled = o.enabled !== false; aiExplicitOff = Boolean(o.explicitOff);
    cloudHasLlm = false; byok = Boolean(o.byok); signed = Boolean(o.signed); health = o.health || {};
    drawers = toggles = renders = 0;
    for (const k of Object.keys(chaptersByBand)) delete chaptersByBand[k];
  };
  this.deck = () => chaptersForBand(lang, 2, bridgeLang);
  this.state = () => ({ aiModeEnabled, aiExplicitOff, cloudHasLlm, drawers, toggles, renders, live: hasLiveAiConfigured() });
  this.health = checkCloudHealth; this.auto = maybeAutoEnableLiveAi; this.tap = activateAiGate;
  this.copy = () => currentAiGateCopy("Spanish");
  this.lines = liveSituationLines; this.coherent = coherentLiveSituation;
  this.requires = requiresLiveAiForCurrentMode;
`, box);

const visible = (c) => [c.title, c.why, c.subtitle, c.tracks[0].title, c.tracks[0].focus].join(" | ");

// 1. No credentials (Ryan's in-app browser: signed in, Worker has no LLM, no BYOK)
{
  box.reset({ signed: true, health: { hasOpenRouter: false, hasAzure: true } });
  box.auto();
  const deck = box.deck();
  ok(deck.length === 1 && deck[0].isLiveAiGate && !deck[0].tracks[0].levels[0].length,
    "no credentials: one empty gate, no stored beat");
  ok(!/Live|tiny stool|Buen día|Thursday/.test(visible(deck[0])), `no Live labels or cliché: ${visible(deck[0])}`);
  ok(box.copy().button === "Connect AI" && /per browser/.test(box.copy().spoken), "obvious Connect AI, per-browser key explained");
  await box.health();
  ok(!box.state().live && box.deck() === deck && !/Live/.test(visible(deck[0])),
    "Worker hasOpenRouter:false late health keeps the honest gate in the same deck");
  box.tap();
  ok(box.state().drawers === 1 && box.state().toggles === 0, "gate tap with no key opens the key drawer immediately");
}

// 2. Late cloud health with an LLM: pre-health gate rebuilt, AI auto-on
{
  box.reset({ signed: true, enabled: false, health: { hasOpenRouter: true, hasAzure: true } });
  const deck = box.deck();
  ok(!box.state().live && !/Live/.test(visible(deck[0])), "pre-health: honest gate");
  await box.health();
  ok(box.state().live && box.deck() === deck && /Live companion ready/.test(deck[0].why) && box.state().renders > 0,
    "late health auto-enables and rebuilds the plain gate in place");
}

// 3. BYOK at boot / explicit off
{
  box.reset({ byok: true, enabled: false });
  ok(box.auto() && /Live companion ready/.test(box.deck()[0].why), "saved BYOK: AI auto-on at boot");
  box.reset({ byok: true, enabled: false, explicitOff: true, signed: true, health: { hasOpenRouter: true } });
  box.auto(); await box.health();
  const deck = box.deck();
  ok(!box.state().live && box.copy().button === "Turn on AI" && !/Live/.test(visible(deck[0])),
    "explicit off is respected through boot and late health; Turn on AI gate, no stored prose");
  box.tap();
  ok(box.state().toggles === 1 && box.state().drawers === 0 && box.state().live, "gate tap with credentials turns AI on");
}

// 4. Every mode gates
for (const [name, o] of [["plain", {}], ["3-language", { bridge: "zh-CN" }], ["non-English base", { base: "zh-CN" }]]) {
  box.reset(o);
  const deck = box.deck();
  ok(box.requires() && deck.length === 1 && deck[0].isLiveAiGate && !/Live/.test(visible(deck[0])),
    `${name}: gate only, no Live label`);
}

// 5. Packet situation: every catalog setting coherent; fragments/labels omitted; no day/time stamp
{
  const settings = [...inline.matchAll(/setting: "([^"]+)"/g)].map((m) => m[1]);
  ok(settings.length >= 40 && settings.every((s) => box.coherent(s)), `all ${settings.length} catalog situations are coherent`);
  for (const s of settings) {
    const lines = box.lines(s, "a simple want", "Buenos Aires").join(" ");
    if (/Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|early morning|late night|\d+:\d+/.test(lines))
      throw new Error(`day/time stamp in packet lines: ${lines}`);
  }
  ok(true, "no weekday, clock or time-of-day stamp in any catalog packet");
  ok(/^Your situation: I am buying peaches/.test(box.lines(settings[0], "fruit", "X")[0]),
    "situation sent as a first-person situation, not a label");
  for (const frag of ["tiny stool by the glass at the little cafe", "the kitchen table at home",
                      "the corner barbershop", "the small park by my building", "", null]) {
    const lines = box.lines(frag, "coffee", "Buenos Aires");
    ok(lines.join(" ") === "You are in Buenos Aires.", `fragment omitted: ${JSON.stringify(frag)}`);
  }
}

// 6. Wiring on the real functions
{
  const call = fn("callLiveChapterLlm");
  const prompt = (call.match(/const userPrompt = \[[\s\S]*?\]\.filter\(Boolean\)\.join/) || [])[0] || "";
  ok(prompt && !/world\.(dayName|timeOfDay|clockStr|summary|hour)/.test(prompt), "outgoing packet carries no world day/time");
  ok(/momentTopic \? \[\] : liveSituationLines/.test(prompt), "typed topic is the one situation (no competing scene)");
  ok(!/compileScaffoldForBand|compileCompanionBeat/.test(fn("chaptersForBand") + fn("ensureNextChapterExists")),
    "deck and next-beat compose no stored prose in any state");
  ok(/activateAiGate\(\); \/\/ v51: Play on the gate/.test(fn("playCurrent"))
    && /kind === "connect-ai"\) activateAiGate\(\)/.test(inline), "Play and the gate button both act, never dead");
  ok(/maybeAutoEnableLiveAi\(\); \/\/ v51: health lands/.test(fn("checkCloudHealth"))
    && /maybeAutoEnableLiveAi\(\); \/\/ v51: a saved key/.test(inline), "auto-on at boot and on late health");
  for (const phrase of ["Stay physically inside one coherent place", "what your hands are doing must agree",
    "Never announce the day or the time", "never open with a greeting or a stock phrase",
    "already right inside this moment", "simple want or curiosity",
    "Default to ${langLabel} for everything the listener's record supports"]) {
    ok(call.includes(phrase), `brief: "${phrase.slice(0, 56)}…"`);
  }
  ok(!/\b\d+\s*(%|percent)\b/.test((call.match(/const sysPrompt = \[[\s\S]*?\]\.filter/) || [""])[0]),
    "no percent number in the writer brief");
}

console.log(`\n${n}/${n} synthetic v51 tests passed`);
