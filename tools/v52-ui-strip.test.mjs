#!/usr/bin/env node
// v52 — SYNTHETIC UI strip (Neon ruling; v51 gate policy wins). No network, no keys: the real
// renderDeck / renderVocabPanel / aiUiState run in a VM, plus DOM/CSS surface assertions.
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

console.log("v52 UI strip — synthetic\n");

// 1. Static surface: main is only the strip; Setup holds everything moved, nothing deleted
{
  const setup = html.slice(html.indexOf('id="setup-top"'), html.indexOf('id="player-anchor"'));
  const main = html.slice(html.indexOf('id="player-anchor"'), html.indexOf('id="ai-quick-modal"'));
  const ids = [...main.matchAll(/id="([\w-]+)"/g)].map((m) => m[1]);
  ok(JSON.stringify(ids) === JSON.stringify(["player-anchor", "mix-badge", "ai-mode-btn", "update-pill",
    "rate", "app-ver-main", "scroll-up-cue", "ai-state-banner", "vocab-panel", "deck", "player"]),
    `main ids are exactly the strip: ${ids.join(", ")}`);
  ok(!/ch-outer|ch-title|ch-sub|live-dot|fluency|cost-|history|clock|reload-app|sync|world|topic|feed-tabs|Companion</.test(main),
    "no day/time header, levels, costs, history, topic, tabs, clock or reload on main");
  for (const id of ["world-note-input", "world-chips", "queue-form", "custom-topic", "history-list",
    "fluency-card", "cost-strip", "clock", "sync-pill", "sync-now", "reload-app", "user-file-card",
    "vocab-tools", "base-lang", "lang-select", "bridge-select", "llm-key", "auth-user", "apply-regen-btn"])
    ok(setup.includes(`id="${id}"`), `Setup keeps #${id}`);
  ok((html.match(/id="world-note-input"/g) || []).length === 1 && !inline.includes('id="world-note-input"'),
    "topic input is static Setup DOM (never re-rendered, no focus loss); queue-a-topic stays distinct");
  ok(/#setup-top \{ display: none; \}/.test(html) && /#setup-top\.is-open \{[^}]*position: fixed; inset: 0/.test(html),
    "Setup is a hidden full-screen overlay");
  ok(/\.controls \{\s*position: sticky; bottom: 0/.test(html) && /env\(safe-area-inset-bottom\)/.test(html),
    "transport sticky at the bottom with safe area");
  ok(/\.spoken \{[^}]*max-height: 92px; overflow-y: auto/.test(html) && /\.bar-track \{ height: 4px/.test(html),
    "transcript capped at 92px, 4px hairline");
  ok(!/hideSetupAboveFold|didInitialScroll/.test(inline), "scroll-up hack gone; app loads at the top");
}

// 2. Real deck + vocab + AI state in a VM
const box = { console };
vm.createContext(box);
vm.runInContext(`
  let lang = "es-AR", bridgeLang = "none", chIdx = 0, playing = false, live = false, creds = false;
  let lastPlayError = "", statusToastUntil = 0, statusToastText = "", chapter = null, chunks = [];
  let vocabExpanded = false, vocabFlashMode = false, vocabSyncOpen = false, vocabSyncMsg = "", fcIdx = 0, fcRevealed = false;
  let activeEntryKey = "", activeSpans = null, waitingOnSilent = false;
  let lastRenderedThoughtIdx, lastRenderedSpanIdx, lastRenderedSec, lastRenderedDur, lastRenderedPct10;
  const heardConcepts = { "es-AR|conocida": { status: "known" } };
  const lastLiveHeardKeys = new Set();
  const VOICE_PAIRS = { "es-AR": { label: "Argentinian Spanish", tag: "es-AR" } };
  const deck = { innerHTML: "" }, panel = { innerHTML: "" }, tools = { innerHTML: "" }, banner = { className: "", innerHTML: "" };
  const $ = (id) => ({ "vocab-panel": panel, "vocab-tools": tools, "ai-state-banner": banner }[id] || null);
  const document = { activeElement: null };
  const player = { duration: 0, currentTime: 0 };
  const htmlEsc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const curChapters = () => [chapter];
  const hasLiveAiConfigured = () => live, hasLiveAiCredentials = () => creds;
  const liveSkipStalledHere = () => false, cacheKeyFor = () => "k", liveConnecting = () => false;
  const renderOuterHeader = () => {}, renderWhatsNewLine = () => {};
  const currentFocusChunks = () => chunks;
  const lookupChunkMeaning = () => "";
  const items = Array.from({ length: 10 }, (_, i) => ({ key: "es-AR|w" + i, phrase: "w" + i, meaning: "m" + i, lang: "es-AR", status: "learning", count: 1 }));
  items.push({ key: "es-AR|conocida", phrase: "conocida", meaning: "known one", lang: "es-AR", status: "known", count: 5 });
  const vocabItemsForLang = () => items;
  ${["normVocabKey", "canonicalConceptKey", "aiGateCopy", "aiUiState", "renderAiBanner",
     "vocabMainItems", "renderVocabPanel", "renderDeck"].map(fn).join("\n")}
  const currentAiGateCopy = (l) => aiGateCopy(creds ? "off" : "missing", l);
  this.set = (o) => { live = Boolean(o.live); creds = Boolean(o.creds); playing = Boolean(o.playing);
    lastPlayError = o.err || ""; chapter = o.chapter; chunks = o.chunks || []; vocabExpanded = Boolean(o.expanded); };
  this.deck = () => { renderDeck(); return deck.innerHTML; };
  this.vocab = () => { renderVocabPanel(); return { panel: panel.innerHTML, tools: tools.innerHTML }; };
  this.banner = () => { renderAiBanner(); return { cls: banner.className, html: banner.innerHTML }; };
  this.state = aiUiState;
`, box);

const forbidden = /world-|why-line|class="meta"|focus-chip|focus-line|Live Companion|Thursday|early morning|00:00|B1|tiny stool|Saved scripts|saved scripts/;
{
  box.set({ chapter: { isLiveAiGate: true } });
  const d = box.deck();
  ok(!forbidden.test(d) && /Connect AI/.test(d) && /data-action="connect-ai"/.test(d) && /Simpler/.test(d) && /disabled/.test(d),
    "no-key gate deck: honest Connect AI + disabled Simpler, zero clutter");
  ok(/No AI is connected in this browser/.test(d), "gate explains the per-browser key (v51 copy kept)");
  box.set({ creds: true, chapter: { isLiveAiGate: true } });
  ok(/Turn on AI/.test(box.deck()) && !forbidden.test(box.deck()), "AI off: Turn on AI gate, nothing plays");
  box.set({ live: true, creds: true, chapter: { isLiveAiGate: true } });
  ok(/Press Play to start listening\./.test(box.deck()) && />Play</.test(box.deck()), "live gate: plain Press Play");
  box.set({ live: true, creds: true, chapter: { isAi: true, title: "Scene Title", why: "a description", tracks: [{ chunks: [] }] } });
  const nd = box.deck();
  ok(!forbidden.test(nd) && !/Scene Title|a description/.test(nd) && /data-action="play"/.test(nd)
    && /data-action="simpler"/.test(nd) && /id="whats-new-line" class="sr-only"/.test(nd),
    "playing deck: transcript + hairline + Play/Simpler only; scene title/description/meta gone, whats-new sr-only");
}
{
  const chunks = [{ p: "recién", m: "just now" }, { p: "w3", m: "m3" }, { p: "conocida", m: "known one" }];
  box.set({ live: true, creds: true, chapter: { isAi: true, tracks: [{ chunks }] }, chunks });
  const { panel, tools } = box.vocab();
  const rows = [...panel.matchAll(/class="vocab-row/g)].length;
  ok(rows === 6 && /11 in play/.test(panel) && /Show all 11 in play/.test(panel),
    `vocab capped at 6 of 11 in play with a quiet show-all (known excluded, current deduped)`);
  ok(panel.indexOf("recién") < panel.indexOf("w3") && panel.indexOf("w3") < panel.indexOf("w0")
    && /is-just-heard/.test(panel) && !/conocida/.test(panel), "just-heard first, in segment order");
  ok(/chip-hear-btn/.test(panel) && />Known</.test(panel) && /Import \/ Sync/.test(tools) && /Flashcards/.test(tools),
    "rows tap-to-hear + Known; import/flashcards live in Setup tools");
  box.set({ live: true, creds: true, chapter: { isAi: true, tracks: [{ chunks }] }, chunks, expanded: true });
  const ex = box.vocab().panel;
  ok([...ex.matchAll(/class="vocab-row/g)].length === 11 && /Show top 6/.test(ex), "show-all expands in place, flips to Show top 6");
}
{
  ok(box.state(true, true, "").kind === "on" && box.state(true, true, "").pill === "✦ AI", "live: ✦ AI, no banner");
  ok(box.state(false, true, "").pill === "AI Off" && /no stream to play/.test(box.state(false, true, "").text), "off: honest, no stored playback");
  ok(box.state(false, false, "").pill === "No Key" && box.state(false, false, "").action === "Connect AI", "missing: No Key + Connect AI");
  ok(box.state(true, true, "Couldn't continue yet — tap Retry").pill === "AI Error", "error: AI Error + Retry");
  box.set({ chapter: { isLiveAiGate: true } });
  const b = box.banner();
  ok(b.cls === "show missing" && /AI not connected/.test(b.html) && /data-banner-action="gate"/.test(b.html), "banner visible and one-tap when not connected");
  box.set({ live: true, creds: true, chapter: { isLiveAiGate: true } });
  ok(box.banner().cls === "" && box.banner().html === "", "banner hidden when live and healthy");
}

// 3. Wiring
{
  ok(/\$\("ai-state-banner"\)\.addEventListener/.test(inline) && /else activateAiGate\(\);/.test(inline)
    && /kind === "connect-ai"\) activateAiGate\(\)/.test(inline), "banner and primary button both reach the v51 one-tap gate");
  ok(/function setSetupOpen/.test(inline) && /e\.key === "Escape"/.test(inline)
    && /\$\("jump-player"\)\.addEventListener\("click", \(\) => setSetupOpen\(false\)\)/.test(inline)
    && /apply-regen-btn"\)\.addEventListener\("click", \(\) => \{ setSetupOpen\(false\)/.test(inline),
    "Setup opens/closes (Done, Escape, Apply & Restart)");
  ok(/\$\("world-bar"\)\.addEventListener\("submit"/.test(inline) && /enqueueCustomTopic/.test(inline)
    && /data-vocab-expand/.test(inline) && /handleVocabChipClick/.test(inline),
    "topic steer, queue, vocab expand and chip handlers wired");
  ok(!/Live · \$\{fmtMmSs/.test(inline) && !/\$\("ch-sub"\)/.test(inline), "no clock or companion subtitle is ever written");
}

console.log(`\n${n}/${n} synthetic v52 tests passed`);
