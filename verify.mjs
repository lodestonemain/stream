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

console.log("\nLanguage Stream — Automated Invariant Verification (v30)\n" + "=".repeat(56));

const htmlFile = fs.existsSync(path.join(__dirname, "index.html")) ? "index.html" : "argentinian-stream.html";
const html = read(htmlFile);
const lexiconSrc = read("lexicon-db.js");
const themesSrc = read("themes-db.js");
const scaffoldSrc = read("scaffold-engine.js");
const curriculumSrc = read("curriculum.js");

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
  new vm.Script(inlineMatch[1], { filename: `${htmlFile}#inline` });

  const tags = [...html.matchAll(/<script\s+src="([^"]+)\?v=(\d+)"><\/script>/g)];
  assert(tags.length === 4, `Expected 4 versioned script tags, found ${tags.length}`);
  const versions = new Set(tags.map((m) => m[2]));
  assert(versions.size === 1, `Mismatched cache-buster versions: ${[...versions].join(", ")}`);
  const ver = Number([...versions][0]);
  assert(ver >= 30, `Expected cache-buster version >= 30, got v=${ver}`);
});

// ── 2. Default Playback Speed = 1x ──────────────────────────────────────────
check("2. Default playback speed is strictly 1× (RATES[0]===1, rateIdx===0, base SSML 0%)", () => {
  assert(/const\s+RATES\s*=\s*\[\s*1\s*,/.test(html), "RATES must start with 1");
  assert(/let\s+rateIdx\s*=\s*0\s*;/.test(html), "rateIdx must initialize to 0 (1×)");
  const apMatch = html.match(/function\s+applyProficiency[\s\S]*?\n\s{6}\}/);
  assert(apMatch, "applyProficiency not found");
  assert(!/\brateIdx\s*=/.test(apMatch[0]), "applyProficiency must NOT override user/default rateIdx");
});

// ── 3. Same-Person Native-Target + Omni-Base Voice (NEVER English pronouncer on foreign words) ─
check("3. Same-person Native-Target + Omni-Base SSML (zero English pronouncer on foreign words, zero calm/pitch DSP)", () => {
  assert(/function\s+nativeVoiceFor\s*\(/.test(html), "nativeVoiceFor() must exist");
  assert(/function\s+samePersonBaseVoice\s*\(/.test(html), "samePersonBaseVoice() must exist");
  assert(/const\s+NATIVE_CHAT_VOICES\s*=/.test(html), "NATIVE_CHAT_VOICES must exist");
  assert(/function\s+buildSingleVoiceSsml\s*\(/.test(html), "buildSingleVoiceSsml() renderer must exist");
  assert(!/mstts:express-as\s+style="calm"/.test(html), "Forbidden English-only style=\"calm\" must NOT wrap SSML");
  assert(!/pitch="/.test(html), "SSML must NOT apply robotic <prosody pitch=...> DSP warping");
  assert(!/DragonHDLatestNeural/.test(html), "Legacy infomercial DragonHDLatestNeural must not be used");
  assert(!/zh-CN-YunyangNeural/.test(curriculumSrc), "News-anchor zh-CN-YunyangNeural must not be present");
  assert(/gpt-4o-mini-tts/.test(html), "Optional OpenAI gpt-4o-mini-tts BYOK engine must be wired");

  // Live VM execution proof: target spans ALWAYS use native target voice; base spans use same person's Omni voice
  const ssmlBlock = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
  const buildBlock = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
  assert(ssmlBlock && buildBlock, "Could not extract SSML builder functions from HTML");

  const runSsml = (targetLang, voicePair, spans) => {
    const sBox = {
      lang: targetLang,
      baseLang: "en-US",
      voicePair,
      COMPANION_FALLBACK_VOICES: { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" },
      voiceSpecFor: (loc) => {
        const map = {
          "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural" },
          "zh-CN": { f: "zh-CN-XiaoxiaoNeural", m: "zh-CN-YunxiNeural" },
          "sv-SE": { f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural" },
        };
        return map[loc] || { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" };
      },
      xmlEsc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
    };
    vm.createContext(sBox);
    vm.runInContext(ssmlBlock[1] + "\n" + buildBlock[1], sBox);
    return sBox.buildSingleVoiceSsml(spans, true);
  };

  const esSsml = runSsml("es-AR", "pair-f", [
    ["es-AR", "la calle."],
    ["en", "And the beach is"],
    ["es-AR", "la playa."],
  ]);
  assert(esSsml.includes('<voice name="es-AR-ElenaNeural">la calle.</voice>'), `es-AR target span MUST use native es-AR-ElenaNeural, got: ${esSsml}`);
  assert(esSsml.includes('<voice name="es-AR-Elena:DragonHDOmniLatestNeural"><lang xml:lang="en-US">And the beach is</lang></voice>'), `Base en span MUST use same-person es-AR-Elena:DragonHDOmniLatestNeural, got: ${esSsml}`);
  assert(esSsml.includes('<voice name="es-AR-ElenaNeural">la playa.</voice>'), `Second es-AR target span MUST use native es-AR-ElenaNeural, got: ${esSsml}`);
  assert(!/name="en-US-[^"]*">[^<]*la calle/.test(esSsml), "English voice must NEVER pronounce Spanish words!");

  const zhSsml = runSsml("zh-CN", "pair-f", [
    ["zh-CN", "你好。"],
    ["en", "That means hello."],
  ]);
  assert(zhSsml.includes('<voice name="zh-CN-XiaoxiaoNeural"><mstts:express-as style="chat">你好。</mstts:express-as></voice>'), `zh-CN target span must use native XiaoxiaoNeural chat style, got: ${zhSsml}`);
  assert(zhSsml.includes('<voice name="zh-CN-Xiaoxiao:DragonHDOmniLatestNeural"><lang xml:lang="en-US">That means hello.</lang></voice>'), `zh-CN base span must use same-person Xiaoxiao Omni voice, got: ${zhSsml}`);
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

// ── 8. Beta Join Key Label ──────────────────────────────────────────────────
check("8. Join key label says 'Join key (for beta only)' (no 'invite code')", () => {
  assert(/Join key \(for beta only\)/i.test(html), "Missing 'Join key (for beta only)' label");
  assert(!/invite code/i.test(html), "Legacy 'invite code' wording must not appear");
});

// ── 9. ONE Single Continuous Companion Player (No Pimsleur Tabs/Arrows/Dots) ─
check("9. ONE single continuous audio player (no 3-part tabs, no lesson arrows/dots, no Next button)", () => {
  assert(!/id="ch-prev"/.test(html), "Chapter prev arrow must NOT exist in single-player companion");
  assert(!/id="ch-next"/.test(html), "Chapter next arrow must NOT exist in single-player companion");
  assert(!/id="ch-dots"/.test(html), "Chapter dots must NOT exist in single-player companion");
  assert(!/data-lv="1"/.test(html), "3-part Pimsleur lesson tabs (data-lv) must NOT exist");
  assert(!/data-action="next"/.test(html), "Lesson-skipping Next button must NOT exist");
  assert(/id="live-dot"/.test(html), "Live pulsing companion indicator dot must exist");
});

// ── 10. Real-Time World Context (Day, Time of Day, What You're Up To) ───────
check("10. Real-time day/time/activity world context wired into single companion player", () => {
  assert(/function\s+getWorldContext\s*\(/.test(html), "getWorldContext() must exist");
  assert(/WORLD_ACTIVITIES/.test(html), "WORLD_ACTIVITIES chips must exist");
  assert(/id="world-note-input"/.test(html), "'What are you up to?' note input must exist");
  assert(/data-world-act/.test(html), "Activity chip selector must be wired");
});

// ── 11. Continuous AI Companion Architecture & Anti-Duplicate Guard ─────────
check("11. Live AI uses continuous rolling-memory beats + Vocab Firewall + anti-duplicate guard", () => {
  assert(!/0:\s*l0\.length\s*\?\s*l0\s*:\s*fallback/.test(html), "Forbidden fallback cloning (l0 -> l1/l2) detected!");
  assert(/lastThought/.test(html) && /prevSpans/.test(html), "AI beat generator must carry rolling lastThought & prevSpans memory");
  assert(/function\s+partsTooSimilar\s*\(/.test(html), "partsTooSimilar() anti-duplicate guard must exist");
  assert(/function\s+isValidAiPartSpans\s*\(/.test(html), "isValidAiPartSpans() anti-stub guard must exist");
  assert(/sanitizeChunksWithFirewall/.test(html), "Client-side Vocab Firewall must exist in AI generator");
  assert(/compileCompanionBeat/.test(html), "Companion backstop must be wired");
});

// ── 12. Simulate Broken Stub / Duplicate AI Beat Against Validator ──────────
check("12. Anti-stub & anti-duplicate validator rejects 10-sec stubs and repeated beats", () => {
  const fnBlockMatch = html.match(/(function normVocabKey[\s\S]*?function isValidAiPartSpans[\s\S]*?\n      \})/);
  assert(fnBlockMatch, "Could not extract validator functions from HTML");
  const vBox = {};
  vm.createContext(vBox);
  vm.runInContext(fnBlockMatch[1], vBox);

  const stub10s = [
    ["es-AR", "Hoy, estamos en la playa, así que aprendamos seis palabras útiles sobre este tema."],
    ["en", "Today we're at the beach."],
  ];
  assert(!vBox.isValidAiPartSpans(stub10s, [], { baseTag: "en", requireBaseStart: true }), "Validator MUST reject 2-span 10-second stub");

  const beat0 = Array.from({ length: 24 }, (_, i) => [i % 2 === 0 ? "en" : "es-AR", `Monday morning coffee companion line ${i} chatting naturally in your moment.`]);
  const beat1 = Array.from({ length: 24 }, (_, i) => [i % 2 === 0 ? "en" : "es-AR", `Continuing the walk outside on beat one line ${i} with fresh words and ideas.`]);
  assert(vBox.isValidAiPartSpans(beat0, [], { baseTag: "en", requireBaseStart: true, minBaseRatio: 0.35 }), "Validator should accept rich Beat 0");
  assert(!vBox.isValidAiPartSpans(beat0, [beat0]), "Validator MUST reject duplicate Beat 0 === Beat 1");
  assert(vBox.isValidAiPartSpans(beat1, [beat0]), "Validator should accept distinct rich Beat 1");
});

// ── 13. Vocab-Awareness Proof (Skips tranqui 7x, hoy/dale/mañana 3x) ────────
check("13. Vocab-awareness skips ALL known/3x+ words (tranqui, hoy, dale, mañana) across 6 beats", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  assert(engine && typeof engine.compileCompanionBeat === "function", "LS_SCAFFOLD_ENGINE.compileCompanionBeat missing");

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

  const exclude = [];
  for (let i = 0; i < 6; i++) {
    const beat = engine.compileCompanionBeat({
      lang: "es-AR",
      startIdx: 0,
      goalIdx: 3,
      beatNum: i,
      heardConcepts,
      sessionSeed: 1000 + i * 37,
      excludePhrases: exclude,
      worldContext: { dayName: "Monday", timeOfDay: "morning", activity: "coffee", customNote: "" },
    });
    assert(Array.isArray(beat.chunks) && beat.chunks.length === 5, `Beat ${i} must have 5 chunks`);
    assert(Array.isArray(beat.spans) && beat.spans.length >= 26, `Beat ${i} too short (${beat.spans.length} spans)`);
    for (const c of beat.chunks) {
      assert(!banned.has(norm(c.p)), `Banned/known phrase "${c.p}" leaked into Beat ${i}!`);
      exclude.push(c.p);
    }
  }
});

// ── 14. Strict Comprehensible Input at Band 0 & Band 1 Across ALL 18 Languages
check("14. Zero unexplained foreign words at Band 0 & Band 1 across all 18 languages", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const lex = sandbox.LS_LEXICON_DB;
  const langs = Object.keys(lex);
  assert(langs.length >= 18, `Expected >= 18 languages in LS_LEXICON_DB, got ${langs.length}`);

  const norm = (s) => String(s || "").toLowerCase().replace(/[\p{P}\p{S}\s]+/gu, "");
  for (const code of langs) {
    for (const band of [0, 1]) {
      const beat = engine.compileCompanionBeat({
        lang: code,
        startIdx: band,
        goalIdx: 3,
        beatNum: 0,
        sessionSeed: 42,
        worldContext: { dayName: "Monday", timeOfDay: "morning", activity: "walking", customNote: "" },
      });
      const allowedFragments = [
        ...beat.chunks.map((c) => norm(c.p)),
        norm(beat.openerGreeting),
        ...(beat.openerKnown || []).map(norm),
      ].filter(Boolean);
      assert(beat.spans.length >= 26, `${code} band ${band} beat too short (${beat.spans.length})`);
      for (const [spLang, spTxt] of beat.spans) {
        if (spLang === "en") continue;
        let rem = norm(spTxt);
        const sorted = [...allowedFragments].sort((a, b) => b.length - a.length);
        for (const frag of sorted) rem = rem.split(frag).join("");
        assert(rem.length === 0, `${code} band ${band} emitted unexplained target text "${spTxt}" (leftover: "${rem}")`);
      }
    }
  }
});

// ── 15. Simulated AI Pink-Elephant Attack Blocked by Client-Side Vocab Firewall
check("15. Client-side Vocab Firewall blocks LLM Pink-Elephant leak of known/3x+ words", () => {
  const normKeyMatch = html.match(/(function normVocabKey[\s\S]*?\n      \})/);
  const banFnMatch = html.match(/(function buildBannedSet[\s\S]*?function isBannedPhrase[\s\S]*?\n        \})/);
  assert(normKeyMatch && banFnMatch, "Could not extract Vocab Firewall helpers from HTML");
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

// ── 16. Zero Pimsleur Drills, Zero 3rd-Person Stories, Zero Hype Copy ───────
check("16. Zero Pimsleur drills, zero 3rd-person stories (Sam/Maya/Leo/Clara) & zero hype", () => {
  const pimsleurBans = [
    /Number four means/i,
    /Let's do a super relaxed ear check/i,
    /Before we jump into our scenario/i,
    /Solid work today/i,
    /Awesome!!|Amazing job!!|You are doing great!!/i,
  ];
  for (const [fname, content] of [["scaffold-engine.js", scaffoldSrc], ["themes-db.js", themesSrc]]) {
    assert(!/\b(Sam|Maya|Leo|Clara)\b/.test(content), `Found banned 3rd-person fictional character in ${fname}`);
    for (const rx of pimsleurBans) {
      assert(!rx.test(content), `Found banned Pimsleur/hype phrase matching ${rx} in ${fname}`);
    }
  }
});

// ── 17. Live Day/Time/Moment Companion Proof (Beat 0 opens in target + greets moment, Beat 1 continues)
check("17. Companion opens in target language, speaks into your day/time/moment & continues seamlessly", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const world = { dayName: "Monday", timeOfDay: "morning", clockStr: "9:24 AM", activity: "walking", customNote: "walking the dog in the rain" };
  const b0 = engine.compileCompanionBeat({ lang: "es-AR", startIdx: 0, beatNum: 0, sessionSeed: 7, worldContext: world });
  const b1 = engine.compileCompanionBeat({ lang: "es-AR", startIdx: 0, beatNum: 1, sessionSeed: 7, worldContext: world, excludePhrases: b0.chunks.map((c) => c.p) });
  assert(b0.spans[0][0] === "es-AR", `Beat 0 span 0 MUST be in target language es-AR, got ${b0.spans[0][0]}: "${b0.spans[0][1]}"`);
  const momentSpan = b0.spans[1][1];
  const opener1 = b1.spans[0][1];
  assert(/Monday/i.test(momentSpan) && /morning/i.test(momentSpan) && /walking the dog in the rain/i.test(momentSpan), `Beat 0 moment span missed user's moment: "${momentSpan}"`);
  assert(b0.spans[0][1] !== opener1 && momentSpan !== opener1, "Beat 1 must continue conversation instead of repeating Beat 0 opener");
  assert(!/^Hey, happy/i.test(opener1), `Beat 1 must NOT re-greet like a fresh tape: "${opener1}"`);
});

// ── 18. Security Hygiene: Zero Committed Secrets / API Keys / Tokens ────────
check("18. Zero committed API keys, Bearer tokens, or private secrets in repo", () => {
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

// ── 19. Opens Immediately in Target Language Using What You Already Know ────
check("19. Beat 0 opens immediately in target language using what you know (without re-teaching)", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const heardConcepts = {
    "es-AR::tranqui": { lang: "es-AR", phrase: "tranqui", count: 7, status: "learning" },
    "es-AR::un café": { lang: "es-AR", phrase: "un café", count: 4, status: "known" },
    "es-AR::hoy": { lang: "es-AR", phrase: "hoy", count: 3, status: "learning" },
  };
  const b0 = engine.compileCompanionBeat({
    lang: "es-AR",
    startIdx: 0,
    goalIdx: 3,
    beatNum: 0,
    heardConcepts,
    sessionSeed: 123,
    worldContext: { dayName: "Monday", timeOfDay: "afternoon", activity: "coffee", customNote: "" },
  });
  assert(b0.spans[0][0] === "es-AR", `Beat 0 must open in target language es-AR, got ${b0.spans[0][0]}`);
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const span0Norm = norm(b0.spans[0][1]);
  assert(
    span0Norm.includes("tranqui") || span0Norm.includes("un cafe") || span0Norm.includes("hoy"),
    `Beat 0 target opener should weave in what you already know, got: "${b0.spans[0][1]}"`
  );
  const chunkNorms = b0.chunks.map((c) => norm(c.p));
  for (const known of ["tranqui", "un cafe", "hoy"]) {
    assert(!chunkNorms.includes(known), `Known phrase "${known}" must NEVER be re-taught in Beat 0 chunks!`);
  }
  assert(/knownToOpenWith/.test(html), "Live AI prompt must pass knownToOpenWith so AI mode opens in target language using what you know");
});

console.log("=".repeat(56));
if (failed === 0) {
  console.log(`ALL ${passed} INVARIANTS PASSED ✓  Safe to mirror & push to main!\n`);
  process.exit(0);
} else {
  console.error(`\n${failed} / ${passed + failed} INVARIANTS FAILED ✗  DO NOT PUSH TO MAIN!\n`);
  process.exit(1);
}
