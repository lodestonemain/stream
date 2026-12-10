#!/usr/bin/env node
// v57 — SYNTHETIC only (no network, no keys). GV56 audit (Dec 10 2026): v56's widen-once edit
// typo'd the picker guard to window.LS_SCAFF_ENGINE, so with the real scaffold engine loaded
// every Live AI generation threw TypeError before any AI call and collapsed to generic Retry.
// v56's suite stayed green because it only regex-checked the widen loop, never executed the
// guard. Here the REAL lexicon/themes/skeleton/scaffold scripts load and the REAL nested
// pickFreshForCompanion runs against them.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const html = read("index.html");
const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
let n = 0;
const ok = (cond, msg) => { n++; if (!cond) throw new Error(`FAIL: ${msg}`); console.log(`  ✓ ${msg}`); };
// Extract one function (any nesting depth) by brace matching from its declaration.
const fn = (name) => {
  const at = inline.search(new RegExp(`(?:async )?function ${name}\\(`));
  if (at < 0) return "";
  let depth = 0, started = false;
  for (let i = at; i < inline.length; i++) {
    if (inline[i] === "{") { depth++; started = true; }
    else if (inline[i] === "}" && started && --depth === 0) return inline.slice(at, i + 1);
  }
  return "";
};

console.log("v57 scaffold hotfix — synthetic\n");

const box = { console, Math, Date, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON,
  excludePhrases: [], heardConcepts: {}, beatNum: 0, nextNum: 1, sessionSeed: 11, recentThemesByLang: {} };
box.window = box; box.globalThis = box;
vm.createContext(box);
for (const f of ["lexicon-db.js", "themes-db.js", "phrase-moments.js", "narrator-world.js",
  "meander-scenes.js", "skeleton-key.js", "scaffold-engine.js"])
  vm.runInContext(read(f), box, { filename: f });
ok(typeof box.LS_SCAFFOLD_ENGINE?.pickChunksForUser === "function" && box.LS_SCAFF_ENGINE === undefined,
  "real scaffold engine loaded under LS_SCAFFOLD_ENGINE only (no LS_SCAFF_ENGINE alias exists)");

vm.runInContext(["normVocabKey", "sceneTermHit", "isBannedPhrase", "selectThemePackFor", "pickFreshForCompanion"]
  .map(fn).join("\n"), box);
ok(typeof box.pickFreshForCompanion === "function", "real nested pickFreshForCompanion extracted");

// The v56 crash: this call threw TypeError on the typo'd guard before any AI request.
const real = box.pickFreshForCompanion("es-AR", new Set(), 2, 3, null);
ok(real.chunks.length > 0 && real.chunks.every((c) => c.p && c.lang === "es-AR"),
  `Live target picker runs against the real engine and returns ${real.chunks.length} es-AR chunk(s), no throw`);

// Widen-once, executed: first page empty, wider page delegates to the real picker.
{
  const orig = box.LS_SCAFFOLD_ENGINE.pickChunksForUser;
  const pages = [];
  box.LS_SCAFFOLD_ENGINE.pickChunksForUser = (a) => { pages.push(a.maxChunks); return pages.length === 1 ? { picked: [] } : orig(a); };
  const widened = box.pickFreshForCompanion("es-AR", new Set(), 2, 3, null);
  ok(pages.length === 2 && pages[1] > pages[0] && widened.chunks.length > 0,
    `empty first page widens exactly once (${pages.join(" -> ")}) and still finds targets`);
  pages.length = 0;
  box.LS_SCAFFOLD_ENGINE.pickChunksForUser = (a) => { pages.push(a.maxChunks); return { picked: [] }; };
  const empty = box.pickFreshForCompanion("es-AR", new Set(), 2, 3, null);
  ok(pages.length === 2 && empty.chunks.length === 0,
    "truly empty pool: two bounded pages, no chunks (caller stops no-target before a paid call)");
  box.LS_SCAFFOLD_ENGINE.pickChunksForUser = orig;
}
ok(!/LS_SCAFF_ENGINE/.test(inline), "typo'd global appears nowhere in the app");

// ensureNextChapterExists truthy {aiReason} (v56): neither caller treats it as success.
{
  const pre = fn("prefetchAhead"), adv = fn("advanceNextTrackStep");
  ok(/await ensureNextChapterExists\(lang, curBand\);\s*\n\s*if \(myEpoch !== genEpoch\) return;\s*\n\s*s1 = nextQueueStep/.test(pre),
    "prefetchAhead ignores the return and re-checks the queue");
  ok(/nextReason = aiReasonSafe\(made\?\.aiReason\);\s*\n\s*nxt = nextQueueStep/.test(adv),
    "advanceNextTrackStep reads aiReason and re-checks the queue");
  ok((inline.match(/ensureNextChapterExists\(/g) || []).length === 3,
    "exactly two callers plus the definition (no unexamined caller)");
}

const APP = Number((inline.match(/const APP_VERSION = (\d+);/) || [])[1]);
const vj = JSON.parse(read("version.json"));
const refs = ["index.html", "story-anchor-a1.js", "story-anchor-app.js", "story-anchor-narrator.js"]
  .flatMap((f) => [...read(f).matchAll(/\?v=(\d+)/g)].map((m) => Number(m[1])));
ok(APP >= 57 && vj.v === APP && refs.length >= 17 && refs.every((v) => v === APP)
  && inline.includes("return `v" + APP + "|"),
  `v${APP} = APP_VERSION = version.json = cache prefix = all ${refs.length} ?v refs`);

console.log(`\n${n}/${n} synthetic v57 tests passed`);
