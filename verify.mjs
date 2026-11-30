#!/usr/bin/env node
/**
 * Language Stream — Automated Regression Guard & Release Gate (verify.mjs)
 *
 * Enforces ALL non-negotiable invariants from INVARIANTS.md before ANY push to `main`.
 * Run: `node verify.mjs` (must exit 0).
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => fs.readFileSync(path.join(__dirname, f), "utf8");

let passed = 0;
let failed = 0;
const failures = [];

function check(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (err) {
    failed++;
    const msg = err && err.message ? err.message : String(err);
    failures.push({ name, msg });
    console.error(`  ✗ ${name}\n      -> ${msg}`);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || "Assertion failed");
}

console.log("\nLanguage Stream — Automated Invariant Verification\n" + "=".repeat(52));

const htmlFile = fs.existsSync(path.join(__dirname, "index.html")) ? "index.html" : "argentinian-stream.html";
const html = read(htmlFile);
const lexiconSrc = read("lexicon-db.js");
const themesSrc = read("themes-db.js");
const scaffoldSrc = read("scaffold-engine.js");
const curriculumSrc = read("curriculum.js");

// Load browser globals into isolated VM sandbox to execute real module logic
const sandbox = {
  window: {},
  globalThis: {},
  console,
  Math,
  Date,
  Set,
  Map,
  Array,
  Object,
  String,
  Number,
  Boolean,
  RegExp,
  JSON,
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(lexiconSrc, sandbox, { filename: "lexicon-db.js" });
vm.runInContext(themesSrc, sandbox, { filename: "themes-db.js" });
vm.runInContext(scaffoldSrc, sandbox, { filename: "scaffold-engine.js" });
vm.runInContext(curriculumSrc, sandbox, { filename: "curriculum.js" });

// ── 1. Inline JS Syntax & Cache-Buster Consistency ──────────────────────────
check("1. Inline JS syntax valid & cache-busters (?v=NN) consistent", () => {
  const inlineMatch = html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i);
  assert(inlineMatch && inlineMatch[1], "Could not locate main inline <script> block");
  // Throws SyntaxError if any syntax mistake exists in index.html
  new vm.Script(inlineMatch[1], { filename: "index.html#inline" });

  const tags = [...html.matchAll(/<script\s+src="([^"]+)\?v=(\d+)"><\/script>/g)];
  assert(tags.length === 4, `Expected 4 versioned script tags, found ${tags.length}`);
  const versions = new Set(tags.map((m) => m[2]));
  assert(versions.size === 1, `Mismatched cache-buster versions: ${[...versions].join(", ")}`);
  const ver = Number([...versions][0]);
  assert(ver >= 27, `Expected cache-buster version >= 27, got v=${ver}`);
});

// ── 2. Default Playback Speed = 1x ──────────────────────────────────────────
check("2. Default playback speed is strictly 1× (RATES[0]===1, rateIdx===0, base SSML 0%)", () => {
  assert(/const\s+RATES\s*=\s*\[\s*1\s*,/.test(html), "RATES must start with 1");
  assert(/let\s+rateIdx\s*=\s*0\s*;/.test(html), "rateIdx must initialize to 0 (1×)");
  assert(!/rateIdx\s*=\s*[12]\s*;[\s\S]{0,120}applyProficiency/.test(html), "applyProficiency must not force non-1x rate");
  // Ensure applyProficiency doesn't overwrite rateIdx
  const apMatch = html.match(/function\s+applyProficiency[\s\S]*?\n\s{6}\}/);
  assert(apMatch, "applyProficiency not found");
  assert(!/\brateIdx\s*=/.test(apMatch[0]), "applyProficiency must NOT override user/default rateIdx");
});

// ── 3. Chill Normal-Person Voices (No Infomercial DragonHD / News Anchor) ───
check("3. Normal-person voices (Emma/Brian Multilingual EN + Xiaoxiao/Yunxi chat ZH)", () => {
  assert(/en-US-EmmaMultilingualNeural/.test(html), "EN female voice must be en-US-EmmaMultilingualNeural");
  assert(/en-US-BrianMultilingualNeural/.test(html), "EN male voice must be en-US-BrianMultilingualNeural");
  assert(!/DragonHDLatestNeural/.test(html), "Legacy infomercial DragonHD EN voices must not be present");
  assert(/zh-CN-XiaoxiaoNeural/.test(curriculumSrc), "ZH female voice must be zh-CN-XiaoxiaoNeural");
  assert(/zh-CN-YunxiNeural/.test(curriculumSrc), "ZH male voice must be zh-CN-YunxiNeural");
  assert(!/zh-CN-YunyangNeural/.test(curriculumSrc), "News-anchor zh-CN-YunyangNeural must not be present");
  assert(/mstts:express-as\s+style="chat"/.test(html), "Mandarin SSML must wrap in conversational style='chat'");
});

// ── 4. Live Script Always Visible & Synced ──────────────────────────────────
check("4. Live script renderer wired to loadedmetadata/playing/timeupdate & preserved", () => {
  assert(/function\s+renderCurrentSpan\s*\(/.test(html), "renderCurrentSpan() must exist");
  assert(/loadedmetadata/.test(html) && /timeupdate/.test(html), "player must hook loadedmetadata & timeupdate for script sync");
  assert(/function\s+tickText\s*\(/.test(html), "tickText() loop must exist");
});

// ── 5. Real-Time Vocab Count Updates & No 7-Line Cutoff ─────────────────────
check("5. Live vocab heard-count updates, unclipped list height, scrubbable progress bar", () => {
  assert(/function\s+recordLiveHeardSpan\s*\(/.test(html), "recordLiveHeardSpan() must exist for live heard counts");
  assert(/\.live-hit/.test(html), "live-hit CSS highlight must exist");
  const histCssMatch = html.match(/\.history-list\s*\{[^}]*\}/);
  assert(histCssMatch, ".history-list CSS rule not found");
  assert(!/max-height\s*:\s*310px/.test(histCssMatch[0]), ".history-list must NOT have max-height: 310px 7-line cutoff");
});

// ── 6. Tooltips for Badges (!, yellow 3x+, imp, ? legend) ───────────────────
check("6. Hover + mobile tap tooltips wired for yellow/! badges and legend", () => {
  assert(/id="ls-tooltip"/.test(html), "#ls-tooltip element must exist");
  assert(/function\s+showTooltipFor\s*\(/.test(html), "showTooltipFor() helper must exist");
  assert(/data-tip=/.test(html), "Badge elements must carry data-tip attributes");
});

// ── 7. 1-Tap AI Mode Switch & Quick-Connect Modal ───────────────────────────
check("7. 1-tap AI mode toggle (#ai-mode-btn, #ai-mode-seg, #ai-quick-modal)", () => {
  assert(/id="ai-mode-btn"/.test(html), "Top-bar #ai-mode-btn toggle must exist");
  assert(/id="ai-mode-seg"/.test(html), "Setup #ai-mode-seg toggle must exist");
  assert(/id="ai-quick-modal"/.test(html), "1-field #ai-quick-modal sheet must exist");
});

// ── 8. Beta Join Key Label ("Join key (for beta only)") ─────────────────────
check("8. Join key label says 'Join key (for beta only)' (no 'invite code')", () => {
  assert(/Join key \(for beta only\)/i.test(html), "Missing 'Join key (for beta only)' label");
  assert(!/invite code/i.test(html), "Legacy 'invite code' wording must not appear");
});

// ── 9. AI Mode Anti-Duplicate & Anti-Stub Architecture ──────────────────────
check("9. AI Mode uses 4-call parallel Plan+3-Parts & NEVER clones l0 into l1/l2", () => {
  assert(!/0:\s*l0\.length\s*\?\s*l0\s*:\s*fallback/.test(html), "Forbidden fallback cloning (l0 -> l1/l2) detected!");
  assert(/Promise\.all\(\[generatePart\(0\),\s*generatePart\(1\),\s*generatePart\(2\)\]\)/.test(html), "AI must run 3 parallel distinct part calls");
  assert(/function\s+partsTooSimilar\s*\(/.test(html), "partsTooSimilar() anti-duplicate guard must exist");
  assert(/function\s+isValidAiPartSpans\s*\(/.test(html), "isValidAiPartSpans() anti-stub guard must exist");
  assert(/sanitizeChunksWithFirewall/.test(html), "Client-side Vocab Firewall must exist in AI generator");
  assert(/compileLessonPart/.test(html), "Deterministic per-part backstop must be wired");
});

// ── 10. Simulate Broken Stub / Cloned AI Parts Against Validator ──────────────
check("10. Anti-stub & anti-duplicate validator rejects 10-sec stubs and cloned parts", () => {
  // Extract validator functions directly from index.html and test them live!
  const fnBlockMatch = html.match(/(function normVocabKey[\s\S]*?function isValidAiPartSpans[\s\S]*?\n      \})/);
  assert(fnBlockMatch, "Could not extract validator functions from index.html");
  const vBox = {};
  vm.createContext(vBox);
  vm.runInContext(fnBlockMatch[1], vBox);

  const stub10s = [
    ["es-AR", "Hoy, estamos en la playa, así que aprendamos seis palabras útiles sobre este tema."],
    ["en", "Today we're at the beach."],
  ];
  assert(!vBox.isValidAiPartSpans(stub10s, [], { baseTag: "en", requireBaseStart: true }), "Validator MUST reject 2-span 10-second stub");

  const richPart0 = Array.from({ length: 24 }, (_, i) => [i % 2 === 0 ? "en" : "es-AR", `Distinct part zero sentence number ${i} with plenty of natural words to reach audio length.`]);
  const richPart1 = Array.from({ length: 24 }, (_, i) => [i % 2 === 0 ? "en" : "es-AR", `Scenario walkthrough beat number ${i} walking you through a real moment step by step.`]);
  assert(vBox.isValidAiPartSpans(richPart0, [], { baseTag: "en", requireBaseStart: true, minBaseRatio: 0.35 }), "Validator should accept valid rich Part 0");
  assert(!vBox.isValidAiPartSpans(richPart0, [richPart0]), "Validator MUST reject cloned Part 0 === Part 1");
  assert(vBox.isValidAiPartSpans(richPart1, [richPart0]), "Validator should accept distinct rich Part 1");
});

// ── 11. Vocab-Awareness Proof (Skips tranqui 7x, hoy/dale/mañana 3x) ────────
check("11. Vocab-awareness skips ALL known/3x+ words (tranqui, hoy, dale, mañana) across 6 lessons", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  assert(engine && typeof engine.compileChapter === "function", "LS_SCAFFOLD_ENGINE missing");
  assert(typeof engine.compileLessonPart === "function", "LS_SCAFFOLD_ENGINE.compileLessonPart must be exported");

  const heardConcepts = {
    "es-AR::tranqui": { lang: "es-AR", phrase: "tranqui", count: 7, status: "learning" },
    "es-AR::hoy": { lang: "es-AR", phrase: "hoy", count: 3, status: "learning" },
    "es-AR::mañana": { lang: "es-AR", phrase: "mañana", count: 3, status: "learning" },
    "es-AR::un rato": { lang: "es-AR", phrase: "un rato", count: 3, status: "learning" },
    "es-AR::tenés ganas": { lang: "es-AR", phrase: "tenés ganas", count: 3, status: "learning" },
    "es-AR::dale": { lang: "es-AR", phrase: "dale", count: 3, status: "learning" },
    "es-AR::un café": { lang: "es-AR", phrase: "un café", count: 4, status: "known" },
  };
  const banned = new Set(["tranqui", "hoy", "manana", "un rato", "tenes ganas", "dale", "un cafe"]);
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

  const seenThemes = new Set();
  for (let i = 0; i < 6; i++) {
    const ch = engine.compileChapter({
      lang: "es-AR",
      startIdx: 0,
      goalIdx: 3,
      chapterNum: i + 1,
      heardConcepts,
      sessionSeed: 1000 + i * 37,
      recentThemeIds: [...seenThemes],
    });
    seenThemes.add(ch.themeId);
    const track = ch.tracks[0];
    assert(track && Array.isArray(track.chunks) && track.chunks.length === 6, `Lesson ${i + 1} must have 6 chunks`);
    for (const c of track.chunks) {
      assert(!banned.has(norm(c.p)), `Banned/known phrase "${c.p}" leaked into Lesson ${i + 1}!`);
    }
    // Verify all 3 parts are rich (~3 min each) and distinct!
    for (const lv of [0, 1, 2]) {
      const spans = track.levels[lv];
      assert(spans.length >= 30, `Lesson ${i + 1} part ${lv} too short (${spans.length} spans)`);
    }
    assert(track.levels[0][0][1] !== track.levels[1][0][1], "Part 0 and Part 1 openings must differ");
    assert(track.levels[1][0][1] !== track.levels[2][0][1], "Part 1 and Part 2 openings must differ");
  }
  assert(seenThemes.size >= 4, `Expected fresh theme rotation across 6 opens, got only ${seenThemes.size} themes`);
});

// ── 12. Strict Comprehensible Input at Band 0 & Band 1 Across ALL 18 Languages
check("12. Zero unexplained foreign words at Band 0 & Band 1 across all 18 languages", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const lex = sandbox.LS_LEXICON_DB;
  const langs = Object.keys(lex);
  assert(langs.length >= 18, `Expected >= 18 languages in LS_LEXICON_DB, got ${langs.length}`);

  const norm = (s) => String(s || "").toLowerCase().replace(/[\p{P}\p{S}\s]+/gu, "");
  for (const code of langs) {
    for (const band of [0, 1]) {
      const ch = engine.compileChapter({ lang: code, startIdx: band, goalIdx: 3, chapterNum: 1, sessionSeed: 42 });
      const tr = ch.tracks[0];
      const allowedFragments = tr.chunks.map((c) => norm(c.p)).filter(Boolean);
      for (const lv of [0, 1, 2]) {
        const spans = tr.levels[lv];
        assert(spans.length >= 30, `${code} band ${band} part ${lv} too short (${spans.length})`);
        for (const [spLang, spTxt] of spans) {
          if (spLang === "en") continue;
          // Every target span at Band 0/1 must be composed ONLY of today's 6 taught chunks!
          let rem = norm(spTxt);
          const sorted = [...allowedFragments].sort((a, b) => b.length - a.length);
          for (const frag of sorted) {
            rem = rem.split(frag).join("");
          }
          assert(rem.length === 0, `${code} band ${band} part ${lv} emitted unexplained target text "${spTxt}" (leftover: "${rem}")`);
        }
      }
    }
  }
});

// ── 13. Simulated AI Pink-Elephant Attack Blocked by Client-Side Vocab Firewall
check("13. Client-side Vocab Firewall blocks LLM Pink-Elephant leak of known/3x+ words", () => {
  const normKeyMatch = html.match(/(function normVocabKey[\s\S]*?\n      \})/);
  const banFnMatch = html.match(/(function buildBannedSet[\s\S]*?function isBannedPhrase[\s\S]*?\n        \})/);
  assert(normKeyMatch && banFnMatch, "Could not extract Vocab Firewall helpers from index.html");
  const fwBox = {
    heardConcepts: {
      "es-AR::tranqui": { lang: "es-AR", phrase: "tranqui", count: 7, status: "learning" },
      "es-AR::hoy": { lang: "es-AR", phrase: "hoy", count: 3, status: "learning" },
      "es-AR::mañana": { lang: "es-AR", phrase: "mañana", count: 3, status: "learning" },
      "es-AR::un rato": { lang: "es-AR", phrase: "un rato", count: 3, status: "learning" },
      "es-AR::tenés ganas": { lang: "es-AR", phrase: "tenés ganas", count: 3, status: "learning" },
      "es-AR::dale": { lang: "es-AR", phrase: "dale", count: 3, status: "learning" },
    },
  };
  vm.createContext(fwBox);
  vm.runInContext(normKeyMatch[1] + "\n" + banFnMatch[1], fwBox);

  const banned = fwBox.buildBannedSet("es-AR");
  for (const leaked of ["¡Tranqui!", "tranqui", "hoy", "Mañana", "un rato", "tenés ganas", "dale", "che tranqui"]) {
    assert(fwBox.isBannedPhrase(leaked, banned), `Vocab Firewall failed to block "${leaked}"`);
  }
  for (const fresh of ["el mar", "la playa", "el barco", "la arena", "el viento"]) {
    assert(!fwBox.isBannedPhrase(fresh, banned), `Vocab Firewall falsely blocked fresh word "${fresh}"`);
  }
});

// ── 14. Zero 3rd-Person Fictional Stories or Infomercial Hype Copy ──────────
check("14. Zero 3rd-person stories (Sam/Maya/Leo/Clara) & zero cheerleading hype", () => {
  for (const [fname, content] of [["scaffold-engine.js", scaffoldSrc], ["themes-db.js", themesSrc]]) {
    assert(!/\b(Sam|Maya|Leo|Clara)\b/.test(content), `Found banned 3rd-person fictional character in ${fname}`);
    assert(!/(Awesome!!|Amazing job!!|You are doing great!!)/i.test(content), `Found banned infomercial hype in ${fname}`);
  }
});

// ── 15. Security Hygiene: Zero Committed Secrets / API Keys / Tokens ────────
check("15. Zero committed API keys, Bearer tokens, or private secrets in repo", () => {
  const files = fs.readdirSync(__dirname).filter((f) => /\.(html|js|mjs|json|md)$/.test(f));
  const secretPatterns = [
    /sk-or-v1-[a-zA-Z0-9]{20,}/,
    /sk-proj-[a-zA-Z0-9]{20,}/,
    /ghp_[a-zA-Z0-9]{20,}/,
    /github_pat_[a-zA-Z0-9_]{20,}/,
    /AIzaSy[a-zA-Z0-9_-]{30,}/,
  ];
  for (const f of files) {
    if (f === "verify.mjs") continue;
    const txt = read(f);
    for (const rx of secretPatterns) {
      assert(!rx.test(txt), `Potential secret matching ${rx} found in ${f}`);
    }
  }
});

console.log("=".repeat(52));
if (failed === 0) {
  console.log(`ALL ${passed} INVARIANTS PASSED ✓  Safe to mirror & push to main!\n`);
  process.exit(0);
} else {
  console.error(`\n${failed} / ${passed + failed} INVARIANTS FAILED ✗  DO NOT PUSH TO MAIN!\n`);
  process.exit(1);
}
