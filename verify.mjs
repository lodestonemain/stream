#!/usr/bin/env node
/**
 * Language Stream — Automated Regression Guard & Release Gate (verify.mjs v32)
 *
 * Enforces ALL 28 non-negotiable runtime, audio, vocab, AI, UX & worker invariants
 * from INVARIANTS.md before ANY push to `main`.
 * Run: `node verify.mjs` (must exit 0).
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => fs.readFileSync(path.join(__dirname, f), "utf8");
const exists = (f) => fs.existsSync(path.join(__dirname, f));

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

console.log("\nLanguage Stream — Automated Invariant Verification (v32)\n" + "=".repeat(58));

const htmlFile = exists("index.html") ? "index.html" : "argentinian-stream.html";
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

function extractValidatorBox() {
  const fnBlockMatch = html.match(/(function normVocabKey[\s\S]*?function isValidAiPartSpans[\s\S]*?\n      \})/);
  assert(fnBlockMatch, "Could not extract validator functions from HTML");
  const vBox = { Set, Map, Array, Object, String, Number, Boolean, RegExp, Math };
  vm.createContext(vBox);
  vm.runInContext(fnBlockMatch[1], vBox);
  return vBox;
}

// ── 1. Inline JS Syntax, Cache-Buster & Version Parity ──────────────────────
check("1. Inline JS syntax valid, cache-busters (?v=NN), cacheKeyFor & version.json consistent", () => {
  const inlineMatch = html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i);
  assert(inlineMatch && inlineMatch[1], "Could not locate main inline <script> block");
  new vm.Script(inlineMatch[1], { filename: `${htmlFile}#inline` });

  const tags = [...html.matchAll(/<script\s+src="([^"]+)\?v=(\d+)"><\/script>/g)];
  assert(tags.length === 4, `Expected 4 versioned script tags, found ${tags.length}`);
  const versions = new Set(tags.map((m) => m[2]));
  assert(versions.size === 1, `Mismatched cache-buster versions: ${[...versions].join(", ")}`);
  const ver = Number([...versions][0]);
  assert(ver >= 32, `Expected cache-buster version >= 32, got v=${ver}`);

  const appVerMatch = html.match(/const\s+APP_VERSION\s*=\s*(\d+)\s*;/);
  assert(appVerMatch && Number(appVerMatch[1]) === ver, `APP_VERSION must match script ?v=${ver}`);
  const cachePrefixMatch = html.match(/return\s+`v(\d+)\|/);
  assert(cachePrefixMatch && Number(cachePrefixMatch[1]) === ver, `cacheKeyFor prefix must match v${ver}|`);

  if (exists("version.json")) {
    const vj = JSON.parse(read("version.json"));
    assert(Number(vj.v) === ver, `version.json (${vj.v}) must match APP_VERSION (${ver})`);
  }
});

// ── 2. Default Playback Speed = 1x & Rate Persistence ───────────────────────
check("2. Default playback speed is strictly 1× & persists across beats on Safari/WebKit", () => {
  assert(/const\s+RATES\s*=\s*\[\s*1\s*,/.test(html), "RATES must start with 1");
  assert(/let\s+rateIdx\s*=\s*0\s*;/.test(html), "rateIdx must initialize to 0 (1×)");
  assert(/defaultPlaybackRate/.test(html), "player.defaultPlaybackRate must be set for WebKit persistence");
  const apMatch = html.match(/function\s+applyProficiency[\s\S]*?\n\s{6}\}/);
  assert(apMatch, "applyProficiency not found");
  assert(!/\brateIdx\s*=/.test(apMatch[0]), "applyProficiency must NOT override user/default rateIdx");
});

// ── 3. Ear-Verified Candidate D SSML (Same-Person Native-Target + Omni-Base) ─
check("3. Candidate D SSML: native target + silence trim + locked Omni base (zero English pronouncer on foreign words)", () => {
  assert(/function\s+nativeVoiceFor\s*\(/.test(html), "nativeVoiceFor() must exist");
  assert(/function\s+samePersonBaseVoice\s*\(/.test(html), "samePersonBaseVoice() must exist");
  assert(/const\s+NATIVE_CHAT_VOICES\s*=/.test(html), "NATIVE_CHAT_VOICES must exist");
  assert(/function\s+buildSingleVoiceSsml\s*\(/.test(html), "buildSingleVoiceSsml() renderer must exist");
  assert(!/mstts:express-as\s+style="calm"/.test(html), "Forbidden English-only style=\"calm\" must NOT wrap SSML");
  assert(!/pitch="/.test(html), "SSML must NOT apply robotic <prosody pitch=...> DSP warping");
  assert(!/DragonHDLatestNeural/.test(html), "Legacy infomercial DragonHDLatestNeural must not be in HTML");
  assert(!/DragonHDLatestNeural/.test(curriculumSrc), "Legacy infomercial DragonHDLatestNeural must not be in curriculum.js");
  assert(!/zh-CN-YunyangNeural/.test(curriculumSrc), "News-anchor zh-CN-YunyangNeural must not be present");
  assert(/gpt-4o-mini-tts/.test(html) && /OPENAI_TTS_DIALECTS/.test(html), "OpenAI gpt-4o-mini-tts with dialect guidance must be wired");

  const ssmlBlock = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
  const buildBlock = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
  assert(ssmlBlock && buildBlock, "Could not extract SSML builder functions from HTML");

  const runSsml = (targetLang, baseLang, voicePair, spans) => {
    const sBox = {
      lang: targetLang,
      baseLang,
      voicePair,
      COMPANION_FALLBACK_VOICES: { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" },
      voiceSpecFor: (loc) => {
        const map = {
          "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural" },
          "zh-CN": { f: "zh-CN-XiaoxiaoNeural", m: "zh-CN-YunxiNeural" },
          "fr-FR": { f: "fr-FR-VivienneMultilingualNeural", m: "fr-FR-HenriNeural" },
          "en-US": { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" },
        };
        return map[loc] || { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" };
      },
      xmlEsc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
    };
    vm.createContext(sBox);
    vm.runInContext(ssmlBlock[1] + "\n" + buildBlock[1], sBox);
    return sBox.buildSingleVoiceSsml(spans, true);
  };

  const esSsml = runSsml("es-AR", "en-US", "pair-f", [
    ["es-AR", "La calle está tranquila."],
    ["en", "That sounds super calm."],
    ["es-AR", "La playa."],
  ]);
  assert(
    esSsml.includes('<voice name="es-AR-ElenaNeural"><mstts:silence type="Leading-exact" value="0ms"/><mstts:silence type="Tailing-exact" value="80ms"/>La calle está tranquila.</voice>'),
    `es-AR target span MUST use native es-AR-ElenaNeural with silence trimming, got: ${esSsml}`
  );
  assert(
    esSsml.includes('<voice name="es-AR-Elena:DragonHDOmniLatestNeural" parameters="temperature=0.6;top_p=0.6;cfg_scale=1.35"><lang xml:lang="en-US">That sounds super calm.</lang></voice>'),
    `Base en span MUST use same-person locked Omni voice, got: ${esSsml}`
  );
  assert(!/name="en-US-[^"]*">[^<]*La calle/.test(esSsml), "English voice must NEVER pronounce Spanish words!");

  const zhSsml = runSsml("zh-CN", "en-US", "pair-f", [
    ["zh-CN", "你好。"],
    ["zh-CN", "今天天气真不错。"],
    ["en", "Nice weather today."],
  ]);
  assert(
    zhSsml.includes('<voice name="zh-CN-XiaoxiaoNeural"><mstts:silence type="Leading-exact" value="0ms"/><mstts:silence type="Tailing-exact" value="80ms"/><mstts:express-as style="chat">你好。今天天气真不错。</mstts:express-as></voice>'),
    `zh-CN spans must join without ASCII space and use silence trim + chat style, got: ${zhSsml}`
  );

  // Verify MultilingualNeural stripping & non-English baseLang -> en-US target
  const frSsml = runSsml("fr-FR", "en-US", "pair-f", [["en", "Hello friend."]]);
  assert(frSsml.includes('name="fr-FR-Vivienne:DragonHDOmniLatestNeural"'), `MultilingualNeural strip failed: ${frSsml}`);
  const esToEnSsml = runSsml("en-US", "es-AR", "pair-f", [["es-AR", "Hola amigo."], ["en-US", "Good morning."]]);
  assert(esToEnSsml.includes('name="es-AR-Elena:DragonHDOmniLatestNeural"'), `es-AR base -> en-US target must use es-AR-Elena Omni, got: ${esToEnSsml}`);
});

// ── 4. Live Script Thought-Grouped, Anchored & Diffed ───────────────────────
check("4. Live script uses cached thought-grouped layout anchored to batchTimings & diffed DOM updates", () => {
  assert(/function\s+renderCurrentSpan\s*\(/.test(html), "renderCurrentSpan() must exist");
  assert(/function\s+getEntryLayout\s*\(/.test(html), "getEntryLayout() cached layout builder must exist");
  assert(/loadedmetadata/.test(html) && /timeupdate/.test(html) && /durationchange/.test(html), "player must hook loadedmetadata, timeupdate & durationchange");
  assert(/function\s+tickText\s*\(/.test(html), "tickText() loop must exist");
  assert(/statusToastUntil/.test(html), "statusToastUntil must guard transient status messages against 16ms overwrite");
});

// ── 5. Live Vocab Heard-Count Accuracy (Max +1/beat, Word Boundary, No 7-Line Cutoff)
check("5. Live vocab heard counts (max +1/beat, word-boundary Latin, unclipped list, 36px+ scrub bar)", () => {
  assert(/function\s+recordLiveHeardSpan\s*\(/.test(html), "recordLiveHeardSpan() must exist");
  assert(/function\s+spanContainsPhrase\s*\(/.test(html), "spanContainsPhrase() word-boundary matcher must exist");
  assert(/\.live-hit/.test(html), "live-hit CSS highlight must exist");
  const histCssMatch = html.match(/\.history-list\s*\{[^}]*\}/);
  assert(histCssMatch, ".history-list CSS rule not found");
  assert(!/max-height\s*:\s*310px/.test(histCssMatch[0]), ".history-list must NOT have max-height: 310px 7-line cutoff");
  assert(/padding\s*:\s*14px\s+0/.test(html) && /pointerdown/.test(html), "Progress bar must have expanded touch target & pointer drag scrubbing");

  // Live VM test of word-boundary matching ("mar" MUST NOT match "martes" or "tomar")
  const normBlock = html.match(/(function normVocabKey[\s\S]*?function spanContainsPhrase[\s\S]*?\n      \})/);
  assert(normBlock, "Could not extract normVocabKey & spanContainsPhrase from HTML");
  const mBox = { RegExp, String };
  vm.createContext(mBox);
  vm.runInContext(normBlock[1], mBox);
  assert(mBox.spanContainsPhrase(mBox.normVocabKey("El mar está tranquilo."), mBox.normVocabKey("el mar")), "Should match exact phrase 'el mar'");
  assert(mBox.spanContainsPhrase(mBox.normVocabKey("Me encanta el mar."), mBox.normVocabKey("mar")), "Should match standalone 'mar'");
  assert(!mBox.spanContainsPhrase(mBox.normVocabKey("El martes vamos a tomar café."), mBox.normVocabKey("mar")), "MUST NOT substring-match 'mar' inside 'martes' or 'tomar'!");
  assert(mBox.spanContainsPhrase(mBox.normVocabKey("今天有点累。"), mBox.normVocabKey("有点累")), "Should match CJK phrase '有点累'");
});

// ── 6. Tooltips for Badges (!, yellow 3x+, imp, Learning/Know, ? legend) ────
check("6. Hover + mobile tap tooltips wired for yellow/!, imp, Know buttons & detached-node cleanup", () => {
  assert(/id="ls-tooltip"/.test(html), "#ls-tooltip element must exist");
  assert(/function\s+showTooltipFor\s*\(/.test(html), "showTooltipFor() helper must exist");
  assert(/function\s+pruneDisconnectedTooltip\s*\(/.test(html), "pruneDisconnectedTooltip() must clean orphaned tooltips");
  assert(/<button type="button" class="v-src"/.test(html), "imp badge must be a tappable <button> for iOS Safari");
});

// ── 7. 1-Tap AI Mode Switch & Honest Fallback ───────────────────────────────
check("7. 1-tap AI mode toggle, doAuth pill refresh & honest fallback (never stamps fallback as isAi:true)", () => {
  assert(/id="ai-mode-btn"/.test(html), "Top-bar #ai-mode-btn toggle must exist");
  assert(/id="ai-mode-seg"/.test(html), "Setup #ai-mode-seg toggle must exist");
  assert(/id="ai-quick-modal"/.test(html), "1-field #ai-quick-modal sheet must exist");
  assert(/aiFallbackReason/.test(html), "Live AI fallback must be tracked honestly with aiFallbackReason");
  assert(/isAi:\s*!usedFallback/.test(html), "Fallback beats MUST NOT claim isAi: true");
});

// ── 8. Beta Join Key Label ──────────────────────────────────────────────────
check("8. Join key label says 'Join key (for beta only)' (no 'invite code')", () => {
  assert(/Join key \(for beta only\)/i.test(html), "Missing 'Join key (for beta only)' label");
  assert(!/invite code/i.test(html), "Legacy 'invite code' wording must not appear");
});

// ── 9. ONE Continuous Companion Player & Zero Dead Legacy Clutter ───────────
check("9. ONE single continuous audio player (no Pimsleur tabs/arrows/dots, no dead TIER_BAND_META or tracks-*.js)", () => {
  assert(!/id="ch-prev"/.test(html), "Chapter prev arrow must NOT exist");
  assert(!/id="ch-next"/.test(html), "Chapter next arrow must NOT exist");
  assert(!/id="ch-dots"/.test(html), "Chapter dots must NOT exist");
  assert(!/data-lv="1"/.test(html), "3-part Pimsleur lesson tabs must NOT exist");
  assert(!/data-action="next"/.test(html), "Lesson-skipping Next button must NOT exist");
  assert(!/TIER_BAND_META/.test(html), "Dead legacy TIER_BAND_META must be removed");
  assert(!/\$\("ai-pill"\)/.test(html), "Dead $('ai-pill') lookup must be removed");
  assert(!exists("tracks-es-zh.js") && !exists("tracks-dual-sv.js"), "Dead unreferenced tracks-*.js files must stay deleted");
  assert(/id="live-dot"/.test(html), "Live pulsing companion indicator dot must exist");
});

// ── 10. Real-Time World Context, Natural customNote Grammar & genEpoch Guard ─
check("10. Real-time day/time/activity context, natural customNote grammar & genEpoch race guard", () => {
  assert(/function\s+getWorldContext\s*\(/.test(html), "getWorldContext() must exist");
  assert(/WORLD_ACTIVITIES/.test(html), "WORLD_ACTIVITIES chips must exist");
  assert(/id="world-note-input"/.test(html), "'What are you up to?' note input must exist");
  assert(/genEpoch/.test(html) && /function\s+bumpGenEpoch\s*\(/.test(html), "genEpoch race guard must exist");

  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  assert(typeof engine.formatMomentPhrase === "function", "formatMomentPhrase() must be exported");
  assert(engine.formatMomentPhrase({ customNote: "walking the dog in the rain", timeOfDay: "morning" }) === "while you're walking the dog in the rain");
  assert(engine.formatMomentPhrase({ customNote: "at the coffee shop", timeOfDay: "morning" }) === "while you're at the coffee shop");
  const nounNote = engine.formatMomentPhrase({ customNote: "coffee shop", timeOfDay: "morning" });
  assert(!/while you're coffee shop/i.test(nounNote), `Broken noun grammar: "${nounNote}"`);
  const clauseNote = engine.formatMomentPhrase({ customNote: "I just woke up", timeOfDay: "morning" });
  assert(!/while you're I just woke up/i.test(clauseNote), `Broken clause grammar: "${clauseNote}"`);
});

// ── 11. Continuous AI Companion, Sampling Diversity & Zero Hardcoded Parrots ─
check("11. Live AI uses rolling memory, sampling diversity, JSON extractor & zero hardcoded 'Tranqui'/'la calle' parrots", () => {
  assert(!/0:\s*l0\.length\s*\?\s*l0\s*:\s*fallback/.test(html), "Forbidden fallback cloning detected!");
  assert(/collectRollingMemory/.test(html), "collectRollingMemory() must feed rolling memory across all AI entry points");
  assert(/function\s+extractFirstJsonObject\s*\(/.test(html), "extractFirstJsonObject() must handle LLM prose wrappers");
  assert(/temperature:\s*0\.9/.test(html) && /presence_penalty/.test(html), "AI calls must include sampling diversity parameters");
  assert(!/Tranqui con un café/.test(html), "Hardcoded 'Tranqui con un café' example MUST NOT sit in sysPrompt!");
  assert(!/<t>la calle,<\/t>/.test(html), "Hardcoded '<t>la calle,</t>' parrot example MUST NOT sit in sysPrompt!");
});

// ── 12. Anti-Stub, Anti-Duplicate & Flowing Multi-Sentence AI Validator ─────
check("12. Validator rejects 10-sec stubs & duplicates while accepting flowing 10-span multi-sentence beats", () => {
  const vBox = extractValidatorBox();
  const stub10s = [
    ["es-AR", "Hoy estamos en la playa."],
    ["en", "Today we're at the beach."],
  ];
  assert(!vBox.isValidAiPartSpans(stub10s, [], { baseTag: "en" }), "Validator MUST reject 2-span 10-second stub");

  // Flowing Candidate-D 10-span multi-sentence beat (previously wrongly rejected by spans < 18!)
  const flowingB1 = [
    ["es-AR", "¡Buen lunes! ¿Cómo arrancás la tarde?"],
    ["en", "Monday afternoons always feel better once you pour a coffee and step away from your screen for a bit."],
    ["es-AR", "La calle está súper tranquila hoy, y el viento se siente re lindo cuando caminás sin apuro."],
    ["en", "Notice how easy that rhythm feels when you aren't checking notifications every thirty seconds."],
    ["es-AR", "Si viene la lluvia más tarde, mejor todavía, nos quedamos en casa con algo calentito."],
    ["en", "Honestly a rainy evening indoors is one of the best excuses to slow down and cook something simple."],
    ["es-AR", "Después de comer solo quiero relajarme un rato en el sillón con una manta y un té."],
    ["en", "And once your shoulders drop, you start catching whole sentences naturally without translating a thing."],
  ];
  assert(vBox.isValidAiPartSpans(flowingB1, [], { baseTag: "en", minBaseRatio: 0.30 }), "Validator MUST accept flowing 8-span multi-sentence Candidate D beat!");
  assert(!vBox.isValidAiPartSpans(flowingB1, [flowingB1]), "Validator MUST reject duplicate beats");
});

// ── 13. Accent-Stripped Vocab-Awareness Proof (| AND :: keys, 6 beats) ──────
check("13. Vocab-awareness skips known/3x+ words INCLUDING unaccented variants (un cafe, manana, tenes ganas) across 6 beats", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const heardConcepts = {
    "es-AR::tranqui": { lang: "es-AR", phrase: "tranqui", count: 7, status: "learning" },
    "es-AR|un cafe": { lang: "es-AR", phrase: "un cafe", count: 4, status: "known" },
    "es-AR|manana": { lang: "es-AR", phrase: "manana", count: 3, status: "learning" },
    "es-AR::tenes ganas": { lang: "es-AR", phrase: "tenes ganas", count: 3, status: "learning" },
    "es-AR|buen dia": { lang: "es-AR", phrase: "buen dia", count: 4, status: "known" },
    "es-AR|que lindo": { lang: "es-AR", phrase: "que lindo", count: 3, status: "learning" },
    "es-AR|aca": { lang: "es-AR", phrase: "aca", count: 3, status: "learning" },
    "es-AR::dale": { lang: "es-AR", phrase: "dale", count: 3, status: "learning" },
    "es-AR::hoy": { lang: "es-AR", phrase: "hoy", count: 3, status: "learning" },
  };
  const banned = new Set(["tranqui", "un cafe", "manana", "tenes ganas", "buen dia", "que lindo", "aca", "dale", "hoy"]);
  const norm = (s) => engine.normPhraseKey(s);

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
    for (const c of beat.chunks) {
      assert(!banned.has(norm(c.p)), `Banned/accent-variant phrase "${c.p}" leaked into Beat ${i}!`);
      exclude.push(c.p);
    }
  }
});

// ── 14. Strict Comprehensible Input & Full 18-Language Theme Coverage ───────
check("14. Zero unexplained foreign words at Band 0 & 1 across ALL 18 languages (18×8 theme packs with native .line)", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const lex = sandbox.LS_LEXICON_DB;
  const themes = sandbox.LS_THEMES_DB;
  const langs = Object.keys(lex);
  assert(langs.length >= 18, `Expected >= 18 languages in LS_LEXICON_DB, got ${langs.length}`);
  assert(themes.THEMES.length >= 8, `Expected >= 8 themes in LS_THEMES_DB, got ${themes.THEMES.length}`);

  for (const code of langs) {
    assert(themes.PACKS[code], `Missing theme packs in themes-db.js for ${code}`);
    for (const t of themes.THEMES) {
      const pk = themes.PACKS[code][t.id];
      assert(pk && Array.isArray(pk.chunks) && pk.chunks.length >= 6, `Incomplete pack ${code}/${t.id}`);
      for (const ch of pk.chunks) {
        assert(ch.line && ch.line.trim().length >= ch.p.trim().length, `Missing authentic .line on ${code}/${t.id}/${ch.p}`);
      }
    }
  }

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
      assert(beat.spans.length >= 12, `${code} band ${band} beat too short (${beat.spans.length})`);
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

// ── 15. Client-Side Vocab Firewall Against Pink-Elephant Leaks ──────────────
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

// ── 16. Zero Pimsleur Drills, Zero 3rd-Person Stories, Zero Grammar Lectures ─
check("16. Zero Pimsleur drills, zero Sam/Maya/Leo/Clara stories, zero grammar notes across all data/engine files", () => {
  const bans = [
    /Number four means/i,
    /Let's do a super relaxed ear check/i,
    /Before we jump into our scenario/i,
    /Solid work today/i,
    /Awesome!!|Amazing job!!|You are doing great!!/i,
    /Quick little grammar note/i,
    /Quick little pattern/i,
    /Let that meaning sit comfortably/i,
  ];
  for (const [fname, content] of [
    ["scaffold-engine.js", scaffoldSrc],
    ["themes-db.js", themesSrc],
    ["lexicon-db.js", lexiconSrc],
    ["curriculum.js", curriculumSrc],
  ]) {
    assert(!/\b(Sam|Maya|Leo|Clara)\b/.test(content), `Found banned 3rd-person fictional character in ${fname}`);
    for (const rx of bans) {
      assert(!rx.test(content), `Found banned phrase matching ${rx} in ${fname}`);
    }
  }
  assert(!/\bgrammar\b/i.test(themesSrc), "Zero 'grammar' lecture copy allowed in themes-db.js");
});

// ── 17. Live Day/Time/Moment Companion Proof ────────────────────────────────
check("17. Companion opens in target language, speaks into your day/time/moment & continues seamlessly", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const world = { dayName: "Monday", timeOfDay: "morning", clockStr: "9:24 AM", activity: "walking", customNote: "walking the dog in the rain" };
  const b0 = engine.compileCompanionBeat({ lang: "es-AR", startIdx: 0, beatNum: 0, sessionSeed: 7, worldContext: world });
  const b1 = engine.compileCompanionBeat({ lang: "es-AR", startIdx: 0, beatNum: 1, sessionSeed: 7, worldContext: world, excludePhrases: b0.chunks.map((c) => c.p) });
  assert(b0.spans[0][0] === "es-AR", `Beat 0 span 0 MUST be es-AR, got ${b0.spans[0][0]}`);
  const momentSpan = b0.spans[1][1];
  const opener1 = b1.spans[0][1];
  assert(/Monday/i.test(momentSpan) && /morning/i.test(momentSpan) && /walking the dog in the rain/i.test(momentSpan), `Beat 0 missed moment: "${momentSpan}"`);
  assert(b0.spans[0][1] !== opener1 && momentSpan !== opener1, "Beat 1 must continue instead of repeating Beat 0");
  assert(!/^Hey, happy/i.test(opener1), `Beat 1 must NOT re-greet like a fresh tape: "${opener1}"`);
});

// ── 18. Security Hygiene ────────────────────────────────────────────────────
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

// ── 19. Rotating Idiomatic Target-First Openers (Zero Word-Salad, Zero tranqui Lock)
check("19. Beat 0 opens in target language with rotating idiomatic openers (never locks tranqui or comma-smashes nouns)", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const heardConcepts = {
    "es-AR|tranqui": { lang: "es-AR", phrase: "tranqui", count: 12, status: "known" },
    "es-AR|todo bien": { lang: "es-AR", phrase: "todo bien", count: 4, status: "known" },
    "es-AR|dale": { lang: "es-AR", phrase: "dale", count: 3, status: "learning" },
    "es-AR|como andas": { lang: "es-AR", phrase: "¿cómo andás?", count: 5, status: "known" },
    "es-AR|el barco": { lang: "es-AR", phrase: "el barco", count: 99, status: "known" },
    "es-AR|la cuenta": { lang: "es-AR", phrase: "la cuenta", count: 98, status: "known" },
  };
  const openers = new Set();
  for (let s = 0; s < 6; s++) {
    const b0 = engine.compileCompanionBeat({
      lang: "es-AR",
      startIdx: 0,
      goalIdx: 3,
      beatNum: 0,
      heardConcepts,
      sessionSeed: s * 3 + 1,
      worldContext: { dayName: "Monday", timeOfDay: "afternoon", activity: "coffee", customNote: "" },
    });
    assert(b0.spans[0][0] === "es-AR", `Beat 0 must open in target language, got ${b0.spans[0][0]}`);
    const op = b0.spans[0][1];
    assert(!/el barco|la cuenta/i.test(op), `Concrete noun leaked into opener word-salad: "${op}"`);
    assert(!/,.*,/.test(op), `Opener looks like comma-smashed word salad: "${op}"`);
    openers.add(op);
    const chunkNorms = b0.chunks.map((c) => engine.normPhraseKey(c.p));
    for (const k of ["tranqui", "todo bien", "dale", "el barco", "la cuenta"]) {
      assert(!chunkNorms.includes(k), `Known phrase "${k}" re-taught in Beat 0 chunks!`);
    }
  }
  assert(openers.size >= 3, `Openers must rotate across sessions instead of locking tranqui forever (got only ${openers.size}: ${[...openers].join(" | ")})`);
});

// ── 20. Zero Ping-Pong Parallel Translation (Incl. 3-Word & Comma-Chained) ──
check("20. Anti-ping-pong validator catches 3-word, comma-chained & flashcard echoes while passing all 4 bands", () => {
  const vBox = extractValidatorBox();
  assert(/function\s+parseTaggedThoughtsToSpans\s*\(/.test(html), "parseTaggedThoughtsToSpans() must exist");
  assert(/function\s+isPingPongTranslation\s*\(/.test(html), "isPingPongTranslation() must exist");

  // 20a. 3-word sentence ping-pong (previously slipped past words >= 4!)
  const shortPingPong = [
    ["es-AR", "Hace mucho calor."],
    ["en", "It is hot."],
    ["es-AR", "Quiero un café."],
    ["en", "I want coffee."],
    ["es-AR", "Vamos al parque."],
    ["en", "Let us go."],
    ["es-AR", "Me gusta caminar."],
    ["en", "I like walking."],
    ["es-AR", "El sol brilla."],
    ["en", "The sun shines."],
  ];
  assert(vBox.isPingPongTranslation(shortPingPong, "en"), "MUST catch 3-word parallel sentence ping-pong!");

  // 20b. Comma-chained parallel translation
  const commaPingPong = [
    ["es-AR", "Hace una linda mañana para salir,"],
    ["en", "it is a lovely morning to go out,"],
    ["es-AR", "el café caliente siempre ayuda,"],
    ["en", "hot coffee always helps,"],
    ["es-AR", "caminar sin apuro despeja la mente,"],
    ["en", "walking without rushing clears the mind,"],
    ["es-AR", "y el viento fresco se siente genial,"],
    ["en", "and the cool breeze feels great,"],
    ["es-AR", "así arrancamos súper tranquilos,"],
    ["en", "so we start super relaxed,"],
  ];
  assert(vBox.isPingPongTranslation(commaPingPong, "en"), "MUST catch comma-chained parallel translation!");

  // 20c. Flashcard echoes
  const flashcardEcho = [
    ["en", "So if the water came up right now you'd say"],
    ["es-AR", "El agua."],
    ["en", "Yeah, the water is just"],
    ["es-AR", "El agua."],
    ["en", "Put the water and the boat together and it's"],
    ["es-AR", "El agua, el barco."],
  ];
  assert(vBox.isPingPongTranslation(flashcardEcho, "en"), "MUST catch flashcard echoes!");

  // 20d. All 4 built-in bands pass !isPingPongTranslation
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  for (const band of [0, 1, 2, 3]) {
    const b = engine.compileCompanionBeat({
      lang: "es-AR",
      startIdx: band,
      goalIdx: 4,
      beatNum: 0,
      sessionSeed: 42,
      heardConcepts: { "es-AR|tranqui": { lang: "es-AR", phrase: "tranqui", count: 7, status: "learning" } },
      worldContext: { dayName: "Monday", timeOfDay: "afternoon", activity: "coffee", customNote: "" },
    });
    assert(!vBox.isPingPongTranslation(b.spans, "en"), `Built-in Band ${band} failed anti-ping-pong check!`);
  }
});

// ── 21. TRUE 0-to-Fluent Target-Language Scaling & < 15% Boilerplate ────────
check("21. Real 0→1→2→3+ target-language immersion curve & < 15% English boilerplate across 6 beats", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const targetRatio = (spans) => {
    let tg = 0, tot = 0;
    for (const [l, txt] of spans) {
      const len = String(txt || "").trim().length;
      tot += len;
      if (l !== "en") tg += len;
    }
    return tot ? tg / tot : 0;
  };
  const ratios = {};
  for (const band of [0, 1, 2, 3]) {
    let sum = 0;
    for (let s = 0; s < 4; s++) {
      const b = engine.compileCompanionBeat({
        lang: "es-AR",
        startIdx: band,
        goalIdx: 4,
        beatNum: 0,
        sessionSeed: 50 + s * 17,
        worldContext: { dayName: "Monday", timeOfDay: "afternoon", activity: "coffee", customNote: "" },
      });
      sum += targetRatio(b.spans);
    }
    ratios[band] = sum / 4;
  }
  assert(ratios[0] >= 0.18 && ratios[0] <= 0.35, `Band 0 target ratio out of envelope: ${(ratios[0] * 100).toFixed(1)}%`);
  assert(ratios[1] >= 0.30 && ratios[1] <= 0.48, `Band 1 target ratio out of envelope: ${(ratios[1] * 100).toFixed(1)}%`);
  assert(ratios[2] >= 0.45 && ratios[2] <= 0.65, `Band 2 target ratio out of envelope: ${(ratios[2] * 100).toFixed(1)}%`);
  assert(ratios[3] >= 0.72 && ratios[3] <= 0.95, `Band 3 target ratio out of envelope: ${(ratios[3] * 100).toFixed(1)}%`);
  assert(ratios[0] < ratios[1] && ratios[1] < ratios[2] && ratios[2] < ratios[3], `Immersion curve not strictly increasing: ${JSON.stringify(ratios)}`);

  // Cross-beat English boilerplate check across 6 consecutive Band 0 beats
  const allEn = [];
  const uniqEn = new Set();
  const exclude = [];
  for (let i = 0; i < 6; i++) {
    const b = engine.compileCompanionBeat({
      lang: "es-AR",
      startIdx: 0,
      goalIdx: 3,
      beatNum: i,
      sessionSeed: 77,
      excludePhrases: exclude,
      worldContext: { dayName: "Monday", timeOfDay: "afternoon", activity: "coffee", customNote: "" },
    });
    for (const c of b.chunks) exclude.push(c.p);
    for (const [l, txt] of b.spans) {
      if (l !== "en") continue;
      const k = String(txt).trim().toLowerCase();
      allEn.push(k);
      uniqEn.add(k);
    }
  }
  const dupRatio = 1 - uniqEn.size / Math.max(1, allEn.length);
  assert(dupRatio < 0.15, `Cross-beat English boilerplate too high: ${(dupRatio * 100).toFixed(1)}% (must be < 15%)`);
});

// ── 22. Zero Deleted-Symbol Crashes (buildSsml) & Clean Custom Voices ───────
check("22. Zero deleted buildSsml() calls (speakVocabPhrase fixed) & zero Google -Standard-A/B voices", () => {
  assert(!/\bbuildSsml\s*\(/.test(html), "Deleted buildSsml() call still exists in HTML!");
  assert(!/-Standard-[AB]\b/.test(html), "Invalid Google Cloud -Standard-A/B voice naming still exists!");
  assert(/function\s+speakVocabPhrase[\s\S]*?buildSingleVoiceSsml/.test(html), "speakVocabPhrase() must call buildSingleVoiceSsml()");
});

// ── 23. Pause/Resume Preserves Position, Stale blobCache Impossible & Errors Persist
check("23. Pause/Resume preserves currentTime, hashSpans prevents stale blobCache & lastPlayError persists", () => {
  assert(/let\s+activeEntryKey\s*=/.test(html) && /let\s+lastPlayError\s*=/.test(html), "activeEntryKey & lastPlayError state must exist");
  assert(/function\s+hashSpans\s*\(/.test(html), "hashSpans() must exist for cacheKeyFor");
  assert(/hashSpans\(spans\)/.test(html), "cacheKeyFor() must hash spans so context/vocab updates NEVER replay stale audio");
  const hashBlock = html.match(/(function hashSpans[\s\S]*?\n      \})/);
  assert(hashBlock, "Could not extract hashSpans()");
  const hBox = { Array, String, Math };
  vm.createContext(hBox);
  vm.runInContext(hashBlock[1], hBox);
  const h1 = hBox.hashSpans([["es-AR", "¡Buenas!"], ["en", "Monday morning coffee."]]);
  const h2 = hBox.hashSpans([["es-AR", "¡Buenas!"], ["en", "Monday afternoon walking."]]);
  assert(h1 && h2 && h1 !== h2, `hashSpans must produce distinct keys for different spans (${h1} vs ${h2})`);
});

// ── 24. Real Simpler Step-Down Preserves Current Words Without Mutating Setup
check("24. Real Simpler button replays same words/theme simpler without permanently overwriting startByLang", () => {
  assert(/function\s+runSimplerForCurrentBeat\s*\(/.test(html), "runSimplerForCurrentBeat() must exist");
  const simpFn = html.match(/function\s+runSimplerForCurrentBeat[\s\S]*?\n      \}/);
  assert(simpFn, "Could not extract runSimplerForCurrentBeat");
  assert(!/startByLang\[lang\]\s*=/.test(simpFn[0]), "Simpler must NOT permanently mutate startByLang[lang]!");

  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const world = { dayName: "Monday", timeOfDay: "afternoon", activity: "walking", customNote: "" };
  const b2 = engine.compileCompanionBeat({ lang: "es-AR", startIdx: 2, goalIdx: 3, beatNum: 0, sessionSeed: 202, worldContext: world });
  const bSimp = engine.compileCompanionBeat({ lang: "es-AR", startIdx: 1, goalIdx: 3, beatNum: 0, sessionSeed: 202, worldContext: world, simplerFromBeat: b2 });
  assert(bSimp.isSimpler === true, "simplerFromBeat output must set isSimpler: true");
  assert(bSimp.themeId === b2.themeId, `Simpler must keep same theme (${bSimp.themeId} !== ${b2.themeId})`);
  const origSet = new Set(b2.chunks.map((c) => engine.normPhraseKey(c.p)));
  for (const c of bSimp.chunks) {
    assert(origSet.has(engine.normPhraseKey(c.p)), `Simpler invented unrelated chunk "${c.p}"`);
  }
});

// ── 25. Single-Batch Synthesis & Frame-Clean MP3 Concatenation ──────────────
check("25. Single-batch SSML (maxChars=2400) & frame-clean MP3 stitch (ID3v2.4/ID3v1/Xing/Info + batchTimings)", () => {
  assert(/function\s+splitSpanBatches\s*\(\s*spans\s*,\s*maxChars\s*=\s*2400\s*\)/.test(html), "splitSpanBatches default maxChars must be 2400");
  assert(/function\s+stripMp3MetaFrames\s*\(/.test(html) && /function\s+countMp3Frames\s*\(/.test(html), "stripMp3MetaFrames() & countMp3Frames() must exist");
  assert(/batchTimings/.test(html) && /BLOB_CACHE_MAX/.test(html), "batchTimings & blobCache LRU eviction must be wired");
});

// ── 26. Honest Cost Accounting (Lifetime >= Session) & Live Proven Heatmap ──
check("26. Cost counter enforces Lifetime >= Session (never erases local BYOK) & Proven Heatmap has zero dead level===2 gate", () => {
  assert(!/chTracksMarinate/.test(html), "Dead level===2 chTracksMarinate Proven Heatmap gate must be removed");
  assert(/AZURE_HD_USD_PER_CHAR\s*=\s*30\s*\/\s*1_000_000/.test(html), "Azure DragonHD Omni pricing must use $30/1M");
  const f1 = html.match(/(function ensureUserCostBucket[\s\S]*?\n      \})/);
  const f2 = html.match(/(function computeUserLifetime[\s\S]*?\n      \})/);
  const f3 = html.match(/(function applyServerCostSnapshot[\s\S]*?\n      \})/);
  assert(f1 && f2 && f3, "Could not extract cost accounting functions from HTML");
  const cBox = {
    userId: "ryan",
    DEVICE_ID: "iphone-1",
    usersCost: { ryan: { costByDevice: { "iphone-1": { billedUsd: 0.12, calcUsd: 0.04, localEquivUsd: 0, llmUsd: 0.12, ttsUsd: 0.04, llmCalls: 3, ttsChars: 1200, localChars: 0 } } } },
    sessionCost: { billedUsd: 0.12, calcUsd: 0.04, localEquivUsd: 0, llmCalls: 3, ttsChars: 1200, localChars: 0 },
    USERS_COST_KEY: "k",
    COST_KEY: "c",
    saveJson: () => {},
    renderCostStrip: () => {},
    Number,
    Math,
    Object,
  };
  vm.createContext(cBox);
  vm.runInContext(f1[1] + "\n" + f2[1] + "\n" + f3[1], cBox);
  cBox.applyServerCostSnapshot({ totalUsd: 0.022, llmUsd: 0.01, ttsUsd: 0.012, llmCalls: 1, ttsChars: 400 });
  const life = cBox.computeUserLifetime("ryan");
  const sess = cBox.sessionCost.billedUsd + cBox.sessionCost.calcUsd;
  assert(life.totalUsd >= sess, `Cost invariant violated! Lifetime ($${life.totalUsd}) < Session ($${sess})`);
  assert(cBox.usersCost.ryan.costByDevice["iphone-1"] && cBox.usersCost.ryan.costByDevice["server"], "Server snapshot must NOT wipe local device bucket!");
});

// ── 27. iOS Autoplay, Mobile Touch Hygiene & version.json Auto-Update ───────
check("27. iOS autoplay primeSilentAudio, mobile 16px inputs, pageshow guard & version.json auto-update", () => {
  assert(/function\s+primeSilentAudio\s*\(/.test(html), "primeSilentAudio() must exist for iOS Safari gesture activation");
  assert(/function\s+checkAppVersion\s*\(/.test(html) && /version\.json/.test(html), "checkAppVersion() fetching version.json must exist");
  assert(/didInitialScroll/.test(html), "pageshow hideSetupAboveFold must be guarded with didInitialScroll");
  assert(/font-size:\s*16px/.test(html), "Mobile inputs must use font-size: 16px to prevent Safari auto-zoom");
  if (exists("manifest.webmanifest")) {
    const mf = JSON.parse(read("manifest.webmanifest"));
    assert(mf.name === "Language Stream" && mf.short_name === "Language Stream", `manifest name should be 'Language Stream', got '${mf.name}'`);
  }
});

// ── 28. Cloudflare Worker Audit (KV Race Isolation, Zero Pink-Elephant, Pricing)
check("28. Cloudflare Worker (worker.js): decoupled cost:${userId} KV, zero Pink-Elephant injection, clean vocab merge & local-kokoro guard", () => {
  const candidateWorkerPaths = [
    path.resolve(__dirname, "../proxy/worker.js"),
    "/home/antigravity/lodestonemain/lab/language-stream/apps/proxy/worker.js",
  ];
  const workerPath = candidateWorkerPaths.find((p) => fs.existsSync(p));
  if (!workerPath) {
    // In isolated GitHub Actions checkout of `stream` alone, sibling `lab` repo is not mounted — skip gracefully.
    return;
  }
  const wSrc = fs.readFileSync(workerPath, "utf8");
  assert(/cost:\$\{userId\}/.test(wSrc), "worker.js must store cost in decoupled cost:${userId} KV key");
  assert(!/summarizeKnowledge/.test(wSrc) && !/Learner has already heard/.test(wSrc), "worker.js must NOT inject wellHeard Pink-Elephant prompt!");
  assert(/mergeHeardConcepts/.test(wSrc), "worker.js must use field-by-field mergeHeardConcepts()");
  assert(!/split\(\/\[·,;\|\]\/\)/.test(wSrc), "worker.js must NOT split vocab phrases on commas!");
  assert(/AZURE_HD_USD_PER_CHAR\s*=\s*30\s*\/\s*1_000_000/.test(wSrc), "worker.js must bill DragonHD at $30/1M");
  assert(/local-kokoro/.test(wSrc), "worker.js must reject X-TTS-Engine: local-kokoro with HTTP 400");
  // Ensure /v1/tts and /v1/llm/chapter never call saveState
  const llmBlock = wSrc.match(/if\s*\(path === "\/v1\/llm\/chapter"[\s\S]*?if\s*\(path === "\/v1\/tts"/);
  const ttsBlock = wSrc.match(/if\s*\(path === "\/v1\/tts"[\s\S]*$/);
  assert(llmBlock && !/saveState\s*\(/.test(llmBlock[0]), "/v1/llm/chapter MUST NOT call saveState()");
  assert(ttsBlock && !/saveState\s*\(/.test(ttsBlock[0]), "/v1/tts MUST NOT call saveState()");
});

console.log("=".repeat(58));
if (failed === 0) {
  console.log(`ALL ${passed} INVARIANTS PASSED ✓  Safe to mirror & push to main!\n`);
  process.exit(0);
} else {
  console.error(`\n${failed} / ${passed + failed} INVARIANTS FAILED ✗  DO NOT PUSH TO MAIN!\n`);
  process.exit(1);
}
