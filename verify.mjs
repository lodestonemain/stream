#!/usr/bin/env node
/**
 * Language Stream — Automated Regression Guard & Release Gate (verify.mjs v35)
 *
 * Enforces ALL 36 non-negotiable runtime, Zero-Mad-Lib Phrase Moments,
 * 18 Per-Language Cultural Worlds, Skeleton Key v2 User-File + lifeLog,
 * eyes-free pacing, native-host audio, vocab, AI, UX & dual-LLM worker invariants
 * before ANY push to `main`.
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

console.log("\nLanguage Stream — Automated Invariant Verification (v42)\n" + "=".repeat(58));

const htmlFile = exists("index.html") ? "index.html" : "argentinian-stream.html";
const html = read(htmlFile);
const lexiconSrc = read("lexicon-db.js");
const themesSrc = read("themes-db.js");
const phraseMomentsSrc = read("phrase-moments.js");
const narratorWorldSrc = read("narrator-world.js");
const meanderScenesSrc = read("meander-scenes.js");
const skeletonSrc = read("skeleton-key.js");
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
vm.runInContext(phraseMomentsSrc, sandbox, { filename: "phrase-moments.js" });
vm.runInContext(narratorWorldSrc, sandbox, { filename: "narrator-world.js" });
vm.runInContext(meanderScenesSrc, sandbox, { filename: "meander-scenes.js" });
vm.runInContext(skeletonSrc, sandbox, { filename: "skeleton-key.js" });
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
check("1. Inline JS syntax valid, 8 versioned scripts (?v=42), cacheKeyFor & version.json consistent", () => {
  const inlineMatch = html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i);
  assert(inlineMatch && inlineMatch[1], "Could not locate main inline <script> block");
  new vm.Script(inlineMatch[1], { filename: `${htmlFile}#inline` });

  const tags = [...html.matchAll(/<script\s+src="([^"]+)\?v=(\d+)"><\/script>/g)];
  assert(tags.length === 8, `Expected 8 versioned script tags (incl. meander-scenes.js, phrase-moments.js, narrator-world.js & skeleton-key.js), found ${tags.length}`);
  const files = tags.map((m) => m[1]);
  assert(
    files.indexOf("phrase-moments.js") !== -1 &&
    files.indexOf("narrator-world.js") !== -1 &&
    files.indexOf("meander-scenes.js") !== -1 &&
    files.indexOf("skeleton-key.js") !== -1 &&
    files.indexOf("phrase-moments.js") < files.indexOf("skeleton-key.js") &&
    files.indexOf("narrator-world.js") < files.indexOf("skeleton-key.js") &&
    files.indexOf("meander-scenes.js") < files.indexOf("skeleton-key.js") &&
    files.indexOf("skeleton-key.js") < files.indexOf("scaffold-engine.js"),
    "phrase-moments.js, narrator-world.js & meander-scenes.js must load before skeleton-key.js, and skeleton-key.js before scaffold-engine.js"
  );
  const versions = new Set(tags.map((m) => m[2]));
  assert(versions.size === 1, `Mismatched cache-buster versions: ${[...versions].join(", ")}`);
  const ver = Number([...versions][0]);
  assert(ver >= 38, `Expected cache-buster version >= 38, got v=${ver}`);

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

// ── 3. True ONE-<voice> Native-Target Multilingual Prosody (ZERO Voice-Switch, ZERO American Accent!)
check("3. Native-target multilingual voices (Dalia/Jorge, Vivienne/Remy, Xiaoxiao/Yunyi, etc.) + TRUE ONE-<voice> unbroken meandering SSML", () => {
  assert(/function\s+nativeVoiceFor\s*\(/.test(html), "nativeVoiceFor() must exist");
  assert(/function\s+baseHostVoice\s*\(/.test(html), "baseHostVoice() must exist");
  assert(/function\s+multilingualLangFor\s*\(/.test(html), "multilingualLangFor() must exist");
  assert(/const\s+TARGET_MULTILINGUAL_VOICES\s*=/.test(html), "TARGET_MULTILINGUAL_VOICES native roster must exist");
  assert(/function\s+buildSingleVoiceSsml\s*\(/.test(html), "buildSingleVoiceSsml() renderer must exist");
  assert(!/mstts:express-as\s+style="calm"/.test(html), "Forbidden English-only style=\"calm\" must NOT wrap SSML");
  assert(!/pitch="/.test(html), "SSML must NOT apply robotic <prosody pitch=...> DSP warping");
  assert(!/<break\b/.test(html), "SSML must NOT inject <break> tags");
  assert(!/DragonHDLatestNeural/.test(html), "Hallucinating DragonHDLatestNeural must not be in HTML");
  assert(!/DragonHDLatestNeural/.test(curriculumSrc), "Hallucinating DragonHDLatestNeural must not be in curriculum.js");
  assert(!/zh-CN-YunyangNeural/.test(curriculumSrc), "News-anchor zh-CN-YunyangNeural must not be present");
  assert(/gpt-4o-mini-tts/.test(html) && /OPENAI_TTS_DIALECTS/.test(html), "OpenAI gpt-4o-mini-tts with dialect guidance must be wired");

  const voiceConsts = html.match(/(const COMPANION_OMNI_VOICES[\s\S]*?const COMPANION_SAFE_FALLBACK_VOICES[\s\S]*?;)/);
  const ssmlBlock = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
  const buildBlock = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
  assert(voiceConsts && ssmlBlock && buildBlock, "Could not extract SSML builder functions from HTML");

  const runSsml = (targetLang, baseLang, voicePair, spans, usePrimary = true) => {
    const sBox = {
      lang: targetLang,
      baseLang,
      voicePair,
      voiceSpecFor: (loc) => {
        const map = {
          "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural" },
          "zh-CN": { f: "zh-CN-XiaoxiaoNeural", m: "zh-CN-YunxiNeural" },
          "sv-SE": { f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural" },
          "en-US": { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" },
        };
        return map[loc] || { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" };
      },
      xmlEsc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
      Set, Map, Array, Object, String, Number, Math, RegExp,
    };
    vm.createContext(sBox);
    vm.runInContext(voiceConsts[1] + "\n" + ssmlBlock[1] + "\n" + buildBlock[1], sBox);
    return sBox.buildSingleVoiceSsml(spans, usePrimary);
  };

  // Continuous meandering paragraph MUST compile into strictly ONE <voice> tag with native-target multilingual voice!
  const esMeanderF = runSsml("es-AR", "en-US", "pair-f", [
    ["es-AR", "¡Buenas!", { pauseAfter: 420 }],
    ["en", "I pushed open the door of"],
    ["es-AR", "el kiosco", { inline: true }],
    ["en", ", the little corner shop down the block, because of"],
    ["es-AR", "un antojo", { inline: true }],
    ["en", "."],
  ]);
  const voiceTagMatches = [...esMeanderF.matchAll(/<voice\s+name="([^"]+)"/g)];
  assert(voiceTagMatches.length === 1, `Continuous meandering beat MUST emit strictly 1 unbroken <voice> element (NOT chopped per word!), got ${voiceTagMatches.length}: ${esMeanderF}`);
  assert(voiceTagMatches[0][1] === "es-MX-DaliaMultilingualNeural", `es-AR Female MUST use native es-MX-DaliaMultilingualNeural, got: ${voiceTagMatches[0][1]}`);
  assert(esMeanderF.includes('<lang xml:lang="en-US">I pushed open the door of</lang> <lang xml:lang="es-MX">el kiosco</lang><lang xml:lang="en-US">, the little corner shop down the block, because of</lang> <lang xml:lang="es-MX">un antojo</lang>.'), `Inline <lang> spacing & trailing period must join cleanly with zero bare punctuation <lang> tags, got: ${esMeanderF}`);
  assert(!esMeanderF.includes('xml:lang="es-AR"'), `Must NOT emit raw xml:lang="es-AR" into MultilingualNeural, got: ${esMeanderF}`);
  assert(!/<lang[^>]*>\s*[.,!?]+\s*<\/lang>/.test(esMeanderF), `Must NEVER emit bare punctuation-only <lang> tag: ${esMeanderF}`);

  // Explicit slow solo focus & thinkBefore pauses still isolate cleanly with <mstts:silence>
  const esIsolated = runSsml("es-AR", "en-US", "pair-f", [
    ["en", "I lift"],
    ["es-AR", "mi taza", { inline: true }],
    ["en", "and say,"],
    ["es-AR", "Descansar.", { slow: true, pauseAfter: 750 }],
    ["es-AR", "Descansar un poco.", { thinkBefore: 1350, pauseAfter: 700 }],
  ]);
  assert(esIsolated.includes('<mstts:silence type="Leading-exact" value="180ms"/><mstts:silence type="Tailing-exact" value="750ms"/><lang xml:lang="es-MX"><prosody rate="-5%">Descansar.</prosody></lang>'), `Slow solo span must emit -5% clarity + 750ms tail, got: ${esIsolated}`);
  assert(esIsolated.includes('<mstts:silence type="Leading-exact" value="1350ms"/><mstts:silence type="Tailing-exact" value="700ms"/><lang xml:lang="es-MX">Descansar un poco.</lang>'), `thinkBefore span must emit 1350ms Leading-exact silence, got: ${esIsolated}`);

  // Ear-verified native-target multilingual roster spot-checks across language families
  const esMale = runSsml("es-AR", "en-US", "pair-m", [["en", "Nice and easy."], ["es-AR", "Listo.", { inline: true }]]);
  assert(esMale.includes('name="es-MX-JorgeMultilingualNeural"'), `es-AR Male MUST use es-MX-JorgeMultilingualNeural, got: ${esMale}`);
  const frF = runSsml("fr-FR", "en-US", "pair-f", [["en", "By the cafe,"], ["fr-FR", "un café", { inline: true }]]);
  assert(frF.includes('name="fr-FR-VivienneMultilingualNeural"'), `fr-FR Female MUST use fr-FR-VivienneMultilingualNeural, got: ${frF}`);
  const hiF = runSsml("hi-IN", "en-US", "pair-f", [["en", "Craving,"], ["hi-IN", "चाय", { inline: true }]]);
  assert(hiF.includes('name="en-IN-AartiIndicNeural"') && (hiF.match(/<voice\b/g) || []).length === 1, `hi-IN Female MUST use 1-voice en-IN-AartiIndicNeural, got: ${hiF}`);

  const fallbackF = runSsml("es-AR", "en-US", "pair-f", [["en", "Easy pace."]], false);
  assert(fallbackF.includes('name="en-US-AvaMultilingualNeural"'), `Tier-2 female fallback must use AvaMultilingual, got: ${fallbackF}`);
  const nonEnBase = runSsml("en-US", "es-AR", "pair-f", [["es-AR", "Hola amigo."], ["en-US", "Good morning."]]);
  assert(nonEnBase.includes('name="es-AR-ElenaNeural"'), `Non-English baseLang must use native voice, got: ${nonEnBase}`);

  const zhSsml = runSsml("zh-CN", "en-US", "pair-f", [["zh-CN", "你好。"], ["zh-CN", "有点累。"], ["en", "A bit tired."]]);
  assert(zhSsml.includes('name="zh-CN-XiaoxiaoMultilingualNeural"') && zhSsml.includes('<lang xml:lang="zh-CN">你好。有点累。</lang>'), `zh-CN must use XiaoxiaoMultilingual & join without ASCII space, got: ${zhSsml}`);
});

// ── 4. Live Script Thought-Grouped, Anchored & Diffed ───────────────────────
check("4. Live script uses cached thought-grouped layout anchored to batchTimings & pause-weighted sync", () => {
  assert(/function\s+renderCurrentSpan\s*\(/.test(html), "renderCurrentSpan() must exist");
  assert(/function\s+getEntryLayout\s*\(/.test(html), "getEntryLayout() cached layout builder must exist");
  assert(/opts\.thinkBefore/.test(html) && /opts\.pauseAfter/.test(html), "estimateSpanWeight must account for thinkBefore & pauseAfter silences");
  assert(/loadedmetadata/.test(html) && /timeupdate/.test(html) && /durationchange/.test(html), "player must hook loadedmetadata, timeupdate & durationchange");
  assert(/statusToastUntil/.test(html), "statusToastUntil must guard transient status messages");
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

// ── 11. Continuous AI Companion, Skeleton Key Prompt Slice & Zero Parrots ───
check("11. Live AI uses Skeleton Key Turn JSON, compact User-File slice, sampling diversity & zero hardcoded parrots", () => {
  assert(!/0:\s*l0\.length\s*\?\s*l0\s*:\s*fallback/.test(html), "Forbidden fallback cloning detected!");
  assert(/collectRollingMemory/.test(html), "collectRollingMemory() must feed rolling memory across all AI entry points");
  assert(/buildSkeletonPromptSlice/.test(html), "Live AI must build compact Skeleton Key User-File prompt slice");
  assert(/function\s+normTurnsToSpans\s*\(/.test(html), "normTurnsToSpans() must convert Skeleton Key turns[] with opts");
  assert(/function\s+extractFirstJsonObject\s*\(/.test(html), "extractFirstJsonObject() must handle LLM prose wrappers");
  assert(/temperature:\s*0\.9/.test(html) && /presence_penalty/.test(html), "AI calls must include sampling diversity parameters");
  assert(!/Tranqui con un café/.test(html), "Hardcoded 'Tranqui con un café' example MUST NOT sit in sysPrompt!");
  assert(!/<t>la calle,<\/t>/.test(html), "Hardcoded '<t>la calle,</t>' parrot example MUST NOT sit in sysPrompt!");
});

// ── 12. Anti-Stub, Anti-Duplicate & Flowing Multi-Sentence AI Validator ─────
check("12. Validator rejects 10-sec stubs & duplicates while accepting flowing multi-sentence & [think] beats", () => {
  const vBox = extractValidatorBox();
  const stub10s = [
    ["es-AR", "Hoy estamos en la playa."],
    ["en", "Today we're at the beach."],
  ];
  assert(!vBox.isValidAiPartSpans(stub10s, [], { baseTag: "en" }), "Validator MUST reject 2-span 10-second stub");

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
  assert(vBox.isValidAiPartSpans(flowingB1, [], { baseTag: "en", minBaseRatio: 0.30 }), "Validator MUST accept flowing Candidate D beat!");
  assert(!vBox.isValidAiPartSpans(flowingB1, [flowingB1]), "Validator MUST reject duplicate beats");

  // Verify [think] stripping & attachment in parseTaggedThoughtsToSpans
  const parsedThink = vBox.parseTaggedThoughtsToSpans(
    ["Before I say it, try putting those two together in your head. [think] <t>Descansar un poco.</t>"],
    "en", "es-AR"
  );
  assert(parsedThink.length === 2, `Expected 2 spans from [think] thought, got ${parsedThink.length}`);
  assert(!/\[think\]/i.test(parsedThink[0][1]), "[think] marker must be stripped from spoken text!");
  assert(parsedThink[1][2] && parsedThink[1][2].thinkBefore >= 1200, "Following target span must carry thinkBefore >= 1200ms");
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
    assert(Array.isArray(beat.chunks) && beat.chunks.length >= 2 && beat.chunks.length <= 8, `Band 0 Beat ${i} must have 2-8 focused scene chunks, got ${beat.chunks.length}`);
    for (const c of beat.chunks) {
      assert(!banned.has(norm(c.p)), `Banned/accent-variant phrase "${c.p}" leaked into Beat ${i}!`);
      exclude.push(c.p);
    }
  }
});

// ── 14. Strict Comprehensible Input & Full 18-Language Theme + Hook Coverage ─
check("14. Zero unexplained foreign words at Band 0 & 1 across ALL 18 languages (18×8 packs + hooks + combos)", () => {
  const engine = sandbox.LS_SCAFFOLD_ENGINE;
  const lex = sandbox.LS_LEXICON_DB;
  const themes = sandbox.LS_THEMES_DB;
  const langs = Object.keys(lex);
  assert(langs.length >= 18, `Expected >= 18 languages in LS_LEXICON_DB, got ${langs.length}`);
  assert(themes.THEMES.length >= 8, `Expected >= 8 themes in LS_THEMES_DB, got ${themes.THEMES.length}`);

  let hookCount = 0;
  let comboCount = 0;
  for (const code of langs) {
    assert(themes.PACKS[code], `Missing theme packs in themes-db.js for ${code}`);
    for (const t of themes.THEMES) {
      const pk = themes.PACKS[code][t.id];
      assert(pk && Array.isArray(pk.chunks) && pk.chunks.length >= 6, `Incomplete pack ${code}/${t.id}`);
      if (Array.isArray(pk.combos)) comboCount += pk.combos.length;
      for (const ch of pk.chunks) {
        assert(ch.line && ch.line.trim().length >= ch.p.trim().length, `Missing authentic .line on ${code}/${t.id}/${ch.p}`);
        if (ch.hook && /^[\x20-\x7E]+$/.test(ch.hook)) hookCount++;
      }
    }
  }
  assert(hookCount >= 1000, `Expected >= 1000 pure-ASCII ear-hooks in themes-db.js, got ${hookCount}`);
  assert(comboCount >= 300, `Expected >= 300 verified natural combos in themes-db.js, got ${comboCount}`);

  const meander = sandbox.LS_MEANDER_SCENES;
  const norm = (s) => String(s || "").toLowerCase().replace(/[\p{P}\p{S}\s]+/gu, "");
  for (const code of langs) {
    // Collect valid native .line sentences & meandering scene phrases for this language
    const validLinesByPhrase = new Map();
    for (const pk of Object.values(themes.PACKS[code] || {})) {
      for (const ch of (pk.chunks || [])) {
        if (ch && ch.p && ch.line) validLinesByPhrase.set(norm(ch.p), norm(ch.line));
      }
    }
    const lexEntry = lex[code];
    if (lexEntry && Array.isArray(lexEntry.chunks)) {
      for (const ch of lexEntry.chunks) {
        if (ch && ch.p && ch.line && !validLinesByPhrase.has(norm(ch.p))) {
          validLinesByPhrase.set(norm(ch.p), norm(ch.line));
        }
      }
    }
    const meanderPackMap = (meander && meander.PACKS && meander.PACKS[code]) || {};
    for (const band of [0, 1]) {
      const beat = engine.compileCompanionBeat({
        lang: code,
        startIdx: band,
        goalIdx: 3,
        beatNum: 0,
        sessionSeed: 42,
        worldContext: { dayName: "Monday", timeOfDay: "morning", activity: "walking", customNote: "" },
      });
      const mPack = beat.meanderSceneId ? meanderPackMap[beat.meanderSceneId] : null;
      const allowedFragments = [
        ...beat.chunks.map((c) => norm(c.p)),
        ...(mPack && mPack.w ? Object.values(mPack.w).map(norm) : []),
        norm(beat.openerGreeting),
        ...(beat.openerKnown || []).map(norm),
      ].filter(Boolean);
      const allowedChunkLines = new Set([
        ...beat.chunks.map((c) => validLinesByPhrase.get(norm(c.p))).filter(Boolean),
        ...(band === 1 && mPack && Array.isArray(mPack.quotes) ? mPack.quotes.map(norm) : []),
        ...(band === 1 && mPack && Array.isArray(mPack.flow) ? mPack.flow.map(norm) : []),
      ]);
      const sceneQuoteNorms = new Set(mPack && Array.isArray(mPack.quotes) ? mPack.quotes.map(norm) : []);
      assert(beat.spans.length >= 10, `${code} band ${band} beat too short (${beat.spans.length})`);
      for (let si = 0; si < beat.spans.length; si++) {
        const [spLang, spTxt] = beat.spans[si];
        if (spLang === "en") continue;
        const nTxt = norm(spTxt);
        if (band === 1 && allowedChunkLines.has(nTxt)) continue;
        if (band === 0 && sceneQuoteNorms.has(nTxt) && beat.spans[si + 1] && beat.spans[si + 1][0] === "en") continue;
        let rem = nTxt;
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

// ── 16. Zero Pimsleur Drills, Zero Lesson/Mad-Lib/Meditation Clichés ────────
check("16. Zero Pimsleur drills, zero Sam/Maya/Leo/Clara, zero lesson/mad-lib/weird-ending clichés across all modules", () => {
  const bans = [
    /Number four means/i,
    /Let's do a super relaxed ear check/i,
    /Before we jump into our scenario/i,
    /Solid work today/i,
    /Awesome!!|Amazing job!!|You are doing great!!/i,
    /Quick little grammar note/i,
    /Quick little pattern/i,
    /Let that meaning sit comfortably/i,
    /keep\s+.{1,40}\s+close\s+for\s+casual\s+chat/i,
    /\b(i['’]?m|i\s+am)\s+right\s+here(\s+with\s+you)?\b/i,
    /\bstaying\s+right\s+(with|beside)\s+you\b/i,
    /\bjust\s+two\s+relaxed\s+phrases\b/i,
    /\beasy\s+pace\s+around\b/i,
    /\bno\s+rush\s+at\s+all\b/i,
    /\blistening\s+groove\b/i,
    /\beveryday\s+staple\b/i,
    /\bpull\s+back\s+\{gloss\}/i,
    /\bAlmost\s+forgot\s+about\s+\{gloss\}/i,
    /\bcomes\s+up\s+nonstop:/i,
    /\bStreet-speed\s+pass:/i,
    /\bOh\s+hey,\s+good\s+timing\b/i,
  ];
  for (const [fname, content] of [
    ["phrase-moments.js", phraseMomentsSrc],
    ["narrator-world.js", narratorWorldSrc],
    ["skeleton-key.js", skeletonSrc],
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
  assert(openers.size >= 3, `Openers must rotate across sessions instead of locking tranqui forever (got only ${openers.size})`);
});

// ── 20. Zero Ping-Pong Parallel Translation (Incl. 3-Word & Comma-Chained) ──
check("20. Anti-ping-pong validator catches 3-word, comma-chained & flashcard echoes while passing all 4 bands", () => {
  const vBox = extractValidatorBox();
  assert(/function\s+parseTaggedThoughtsToSpans\s*\(/.test(html), "parseTaggedThoughtsToSpans() must exist");
  assert(/function\s+isPingPongTranslation\s*\(/.test(html), "isPingPongTranslation() must exist");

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

  const flashcardEcho = [
    ["en", "So if the water came up right now you'd say"],
    ["es-AR", "El agua."],
    ["en", "Yeah, the water is just"],
    ["es-AR", "El agua."],
    ["en", "Put the water and the boat together and it's"],
    ["es-AR", "El agua, el barco."],
  ];
  assert(vBox.isPingPongTranslation(flashcardEcho, "en"), "MUST catch flashcard echoes!");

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
  assert(ratios[0] >= 0.10 && ratios[0] <= 0.34, `Band 0 target ratio out of envelope: ${(ratios[0] * 100).toFixed(1)}%`);
  assert(ratios[1] >= 0.20 && ratios[1] <= 0.48, `Band 1 target ratio out of envelope: ${(ratios[1] * 100).toFixed(1)}%`);
  assert(ratios[2] >= 0.42 && ratios[2] <= 0.66, `Band 2 target ratio out of envelope: ${(ratios[2] * 100).toFixed(1)}%`);
  assert(ratios[3] >= 0.70 && ratios[3] <= 0.95, `Band 3 target ratio out of envelope: ${(ratios[3] * 100).toFixed(1)}%`);
  assert(ratios[0] < ratios[1] && ratios[1] < ratios[2] && ratios[2] < ratios[3], `Immersion curve not strictly increasing: ${JSON.stringify(ratios)}`);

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
  const hBox = { Array, String, Math, JSON };
  vm.createContext(hBox);
  vm.runInContext(hashBlock[1], hBox);
  const h1 = hBox.hashSpans([["es-AR", "¡Buenas!"], ["en", "Monday morning coffee."]]);
  const h2 = hBox.hashSpans([["es-AR", "¡Buenas!", { thinkBefore: 1250 }], ["en", "Monday morning coffee."]]);
  assert(h1 && h2 && h1 !== h2, `hashSpans must distinguish pacing opts (${h1} vs ${h2})`);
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
  if (!workerPath) return;
  const wSrc = fs.readFileSync(workerPath, "utf8");
  assert(/cost:\$\{userId\}/.test(wSrc), "worker.js must store cost in decoupled cost:${userId} KV key");
  assert(!/summarizeKnowledge/.test(wSrc) && !/Learner has already heard/.test(wSrc), "worker.js must NOT inject wellHeard Pink-Elephant prompt!");
  assert(/mergeHeardConcepts/.test(wSrc), "worker.js must use field-by-field mergeHeardConcepts()");
  assert(!/split\(\/\[·,;\|\]\/\)/.test(wSrc), "worker.js must NOT split vocab phrases on commas!");
  assert(/AZURE_HD_USD_PER_CHAR\s*=\s*30\s*\/\s*1_000_000/.test(wSrc), "worker.js must bill DragonHD at $30/1M");
  assert(/local-kokoro/.test(wSrc), "worker.js must reject X-TTS-Engine: local-kokoro with HTTP 400");
  const llmBlock = wSrc.match(/if\s*\(path === "\/v1\/llm\/chapter"[\s\S]*?if\s*\(path === "\/v1\/tts"/);
  const ttsBlock = wSrc.match(/if\s*\(path === "\/v1\/tts"[\s\S]*$/);
  assert(llmBlock && !/saveState\s*\(/.test(llmBlock[0]), "/v1/llm/chapter MUST NOT call saveState()");
  assert(ttsBlock && !/saveState\s*\(/.test(ttsBlock[0]), "/v1/tts MUST NOT call saveState()");
});

// ── 29. Skeleton Key User File (v2) & Interruption / Resume Continuity ──────
check("29. Skeleton Key User File (skeleton-key/v2): narrator state, v1 upgrade, adaptive level & 2h resume", () => {
  const sk = sandbox.LS_SKELETON_KEY;
  assert(sk && sk.SCHEMA_VERSION === "skeleton-key/v2", `LS_SKELETON_KEY.SCHEMA_VERSION must be skeleton-key/v2, got ${sk && sk.SCHEMA_VERSION}`);
  assert(/USER_FILE_KEY\s*=\s*"ls_skeleton_key_v1"/.test(html), "index.html must persist ls_skeleton_key_v1");
  assert(/id="user-file-card"/.test(html), "Setup must include portable User File JSON inspector card");
  assert(/checkpointActiveStream/.test(html), "index.html must checkpoint stream on pause/background/end");

  // Backwards-compatible v1 -> v2 upgrade
  const legacyV1 = { schema: "skeleton-key/v1", userId: "ryan", languages: { "es-AR": { level: 0.4, vocab: {} } } };
  const upgraded = sk.ensureLangProfile(legacyV1, "es-AR");
  assert(legacyV1.schema === "skeleton-key/v2", "ensureLangProfile must seamlessly upgrade v1 -> v2");
  assert(upgraded.narrator && upgraded.narrator.city === "Buenos Aires", "Upgraded v1 profile must hydrate narrator.city");

  const uf = sk.createEmptyUserFile("ryan");
  const world = { dayName: "Tuesday", timeOfDay: "afternoon", clockStr: "5:20 PM", activity: "coffee", customNote: "" };
  const b0 = sk.composeEyesFreeTurn({ lang: "es-AR", startIdx: 0, goalIdx: 3, beatNum: 0, sessionSeed: 101, userFile: uf, worldContext: world });
  sk.applyTurnResult(uf, "es-AR", b0);
  assert(uf.languages["es-AR"].narrator.currentScene === b0.narratorUpdate.currentScene, "applyTurnResult must persist narrator.currentScene");
  assert(uf.languages["es-AR"].narrator.nextSceneId === b0.narratorUpdate.nextSceneId, "applyTurnResult must persist narrator.nextSceneId");
  assert(uf.languages["es-AR"].narrator.openThread === b0.narratorUpdate.openThread, "applyTurnResult must persist narrator.openThread");

  sk.advanceLevel(uf, "es-AR", 0.08);
  assert(uf.languages["es-AR"].level > 0, "advanceLevel must nudge continuous level float upward");
  sk.checkpointStream(uf, "es-AR", {
    activeFocus: b0.chunks.map((c) => c.p),
    threadSummary: b0.threadSummary,
    lastSpokenSnippet: b0.spans[2][1],
    stepInArc: b0.stepInArc,
    elapsedSec: 45,
    interruptedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  });
  const slice = sk.buildAiPromptSlice(uf, "es-AR", { worldContext: world, baseLabel: "English", langLabel: "Argentinian Spanish", freshCandidates: [{ p: "listo", m: "all set" }], isResuming: true });
  assert(slice.resumeContext && slice.resumeContext.isResuming === true, "buildAiPromptSlice must carry resumeContext when interrupted");
  assert(slice.narrator && slice.narrator.currentScene, "buildAiPromptSlice must carry narrator world context");

  const bRes = sk.composeEyesFreeTurn({ lang: "es-AR", startIdx: 0, goalIdx: 3, beatNum: 0, sessionSeed: 202, userFile: uf, worldContext: { ...world, timeOfDay: "evening" } });
  const carryKey = sk.normKey(b0.chunks[0].p);
  assert(bRes.chunks.some((c) => sk.normKey(c.p) === carryKey), `Resumed beat must carry over activeFocus "${b0.chunks[0].p}" after interruption!`);
});

// ── 30. Eyes-Free Meandering Pacing, Inline Code-Switching & Zero Word-Soup ─
check("30. Eyes-free meandering pacing: silky inline weaves, zero colon-flashcards, zero word-soup or 'for to' slips", () => {
  const sk = sandbox.LS_SKELETON_KEY;
  const world = { dayName: "Tuesday", timeOfDay: "afternoon", clockStr: "5:20 PM", activity: "coffee", customNote: "" };
  for (const band of [0, 1]) {
    const b = sk.composeEyesFreeTurn({ lang: "es-AR", startIdx: band, goalIdx: 3, beatNum: 0, sessionSeed: 101 + band, worldContext: world });
    assert(b.isMeandering === true && b.meanderSceneId, `Band ${band} must compose via meandering scene engine`);
    assert(b.chunks.length >= 2 && b.chunks.length <= 8, `Band ${band} must focus on 2-8 natural scene concepts, got ${b.chunks.length}`);
    const inlineCount = b.spans.filter((sp) => sp[0] !== "en" && sp[2] && sp[2].inline === true).length;
    assert(inlineCount >= 6, `Band ${band} must weave >= 6 silky inline target phrases, got ${inlineCount}`);
    for (const [l, txt] of b.spans) {
      if (l === "en") {
        assert(!/\b(for|onto)\s+to\s+[a-z]/i.test(txt), `Awkward preposition+infinitive slip: "${txt}"`);
        assert(!/:\s*$/.test(String(txt).trim()), `Rigid colon-flashcard setup detected in English span: "${txt}"`);
      } else {
        assert(!/^[^,]+,\s*[^,]+,\s*[^,]+$/.test(txt), `Word-soup chaining detected in target span: "${txt}"`);
      }
    }
  }
});

// ── 31. Cloudflare Worker User-File Sync Endpoints & Two-Device Merge ───────
check("31. Cloudflare Worker persists skeleton-key userFile (GET/PUT /v1/me/user-file + mergeUserFile)", () => {
  const candidateWorkerPaths = [
    path.resolve(__dirname, "../proxy/worker.js"),
    "/home/antigravity/lodestonemain/lab/language-stream/apps/proxy/worker.js",
  ];
  const workerPath = candidateWorkerPaths.find((p) => fs.existsSync(p));
  if (!workerPath) return;
  const wSrc = fs.readFileSync(workerPath, "utf8");
  assert(/skeleton-key\/v2/.test(wSrc), "worker.js must declare skeleton-key/v2 schema");
  assert(/function\s+mergeUserFile\s*\(/.test(wSrc), "worker.js must implement mergeUserFile()");
  assert(/\/v1\/me\/user-file/.test(wSrc), "worker.js must expose GET/PUT /v1/me/user-file");
});

// ── 32. Interrupted Narrator Life Stream & Continuous Beat 0 → Beat 1 → Beat 2
check("32. Interrupted Narrator Life Stream: 18 cities, valid scene graph, continuous Beat 0→1→2 open handoff & zero re-greeting", () => {
  const nw = sandbox.LS_NARRATOR_WORLD;
  const sk = sandbox.LS_SKELETON_KEY;
  const vBox = extractValidatorBox();
  assert(nw && nw.CITY_PROFILES && Object.keys(nw.CITY_PROFILES).length >= 18, "LS_NARRATOR_WORLD must define >=18 CITY_PROFILES");
  assert(Array.isArray(nw.LIFE_SCENES) && nw.LIFE_SCENES.length >= 20, "LS_NARRATOR_WORLD must define >=20 LIFE_SCENES");
  assert(!/[^\x09\x0A\x0D\x20-\x7E]/.test(narratorWorldSrc), "narrator-world.js must be 100% pure ASCII");

  for (const sc of nw.LIFE_SCENES) {
    assert(sc.id && Array.isArray(sc.openHandoffs) && sc.openHandoffs.length >= 2, `Scene ${sc.id} must have >=2 openHandoffs`);
    for (const h of sc.openHandoffs) {
      assert(h.next && h.next !== sc.id && nw.LIFE_SCENES_BY_ID[h.next], `Scene ${sc.id} handoff points to invalid/self scene "${h.next}"`);
    }
  }

  for (const lang of ["es-AR", "sv-SE", "zh-CN"]) {
    const uf = sk.createEmptyUserFile("stream-chain-test");
    const world = { dayName: "Tuesday", timeOfDay: "evening", clockStr: "8:15 PM", activity: "winding_down", customNote: "" };
    const b0 = sk.composeEyesFreeTurn({ userFile: uf, lang, startIdx: 0, beatNum: 0, sessionSeed: 42, worldContext: world });
    sk.applyTurnResult(uf, lang, b0);
    const b1 = sk.composeEyesFreeTurn({ userFile: uf, lang, startIdx: 0, beatNum: 1, sessionSeed: 42, worldContext: world });
    sk.applyTurnResult(uf, lang, b1);
    const b2 = sk.composeEyesFreeTurn({ userFile: uf, lang, startIdx: 0, beatNum: 2, sessionSeed: 42, worldContext: world });
    sk.applyTurnResult(uf, lang, b2);

    assert(b0.spans[0][0] === lang, `${lang} Beat 0 must open in target language`);
    assert(b0.narratorUpdate && b0.narratorUpdate.currentScene && b0.narratorUpdate.nextSceneId && b0.narratorUpdate.openThread, `${lang} Beat 0 missing narratorUpdate fields`);
    assert(b1.narratorUpdate.currentScene === b0.narratorUpdate.nextSceneId, `${lang} Beat 1 scene (${b1.narratorUpdate.currentScene}) must chain from Beat 0 nextSceneId (${b0.narratorUpdate.nextSceneId})`);
    assert(b2.narratorUpdate.currentScene === b1.narratorUpdate.nextSceneId, `${lang} Beat 2 scene (${b2.narratorUpdate.currentScene}) must chain from Beat 1 nextSceneId (${b1.narratorUpdate.nextSceneId})`);
    assert(b1.spans[0][0] === "en" && !b1.openerGreeting, `${lang} Beat 1 must NOT re-greet!`);
    assert(b2.spans[0][0] === "en" && !b2.openerGreeting, `${lang} Beat 2 must NOT re-greet!`);

    // Beat 1 must NOT repeat any chunk from Beat 0 immediately
    const b0Keys = new Set(b0.chunks.map((c) => sk.normKey(c.p)));
    for (const c of b1.chunks) {
      assert(!b0Keys.has(sk.normKey(c.p)), `${lang} Beat 1 repeated Beat 0 chunk "${c.p}" immediately!`);
    }

    // Every beat ends with open life handoff & passes hasLessonCliche() === false
    for (const [idx, beat] of [b0, b1, b2].entries()) {
      assert(!vBox.hasLessonCliche(beat.spans, "en"), `${lang} Beat ${idx} triggered hasLessonCliche()!`);
      const lastTxt = beat.spans[beat.spans.length - 1][1];
      assert(lastTxt === beat.narratorUpdate.openThread, `${lang} Beat ${idx} must end with narratorUpdate.openThread`);
      assert(!/\b(i['’]?m right here|no rush|goodbye|see you next time)\b/i.test(lastTxt), `${lang} Beat ${idx} ended with fake/weird closing: "${lastTxt}"`);
    }
  }
});

// ── 33. Runtime hasLessonCliche() Guard & Live AI Narrator Prompt ───────────
check("33. Runtime hasLessonCliche() rejects lesson/weird-ending copy while passing real v34 narrator beats", () => {
  const vBox = extractValidatorBox();
  assert(typeof vBox.hasLessonCliche === "function", "hasLessonCliche() must be defined in index.html");
  const badSamples = [
    [["en", "Keep all good close for casual chat:"], ["es-AR", "Todo bien."]],
    [["en", "Nice and steady, I'm right here with you."]],
    [["en", "I am right here whenever you want to keep going."]],
    [["en", "Easy pace around daily rhythm, no rush at all."]],
    [["en", "Just two relaxed phrases for your morning commute."]],
    [["en", "Staying right with you as we ease in."]],
  ];
  for (const spans of badSamples) {
    assert(vBox.hasLessonCliche(spans, "en") === true, `hasLessonCliche() failed to reject: "${spans[0][1]}"`);
  }

  const sk = sandbox.LS_SKELETON_KEY;
  const world = { dayName: "Wednesday", timeOfDay: "morning", clockStr: "9:00 AM", activity: "coffee", customNote: "" };
  for (const band of [0, 1, 2, 3]) {
    const beat = sk.composeEyesFreeTurn({ lang: "es-AR", startIdx: band, beatNum: 0, sessionSeed: 55 + band, worldContext: world });
    assert(vBox.hasLessonCliche(beat.spans, "en") === false, `hasLessonCliche() falsely rejected real Band ${band} beat!`);
  }
  assert(/narratorUpdate/.test(html) && /openThread/.test(html), "index.html Live AI prompt & parser must wire narratorUpdate.openThread");
});

// ── 34. Cloudflare Worker skeleton-key/v2 Narrator Sync & Dual-LLM Support ──
check("34. Cloudflare Worker supports skeleton-key/v2 narrator+lifeLog sync & dual-LLM (OpenRouter OR OpenAI)", () => {
  const candidateWorkerPaths = [
    path.resolve(__dirname, "../proxy/worker.js"),
    "/home/antigravity/lodestonemain/lab/language-stream/apps/proxy/worker.js",
  ];
  const workerPath = candidateWorkerPaths.find((p) => fs.existsSync(p));
  if (!workerPath) return;
  const wSrc = fs.readFileSync(workerPath, "utf8");
  assert(/USER_FILE_SCHEMA\s*=\s*"skeleton-key\/v2"/.test(wSrc), "worker.js USER_FILE_SCHEMA must be skeleton-key/v2");
  assert(/function\s+normalizeNarrator\s*\(/.test(wSrc), "worker.js must implement normalizeNarrator()");
  assert(/function\s+mergeNarratorState\s*\(/.test(wSrc), "worker.js must implement mergeNarratorState()");
  assert(/skeleton-key\/v1/.test(wSrc), "worker.js must remain backwards-compatible with skeleton-key/v1 clients");
  assert(/OPENAI_API_KEY/.test(wSrc) && /hasLlm/.test(wSrc), "worker.js must support OPENAI_API_KEY fallback and expose hasLlm in /health");
  assert(/lifeLog/.test(wSrc) && /personaName/.test(wSrc), "worker.js must persist & merge narrator.lifeLog and personaName");
});

// ── 35. Zero-Mad-Lib Bespoke Human Phrase Moments (100% Coverage Across All 18 Languages)
check("35. Zero-Mad-Lib Phrase Moments: 100% coverage of all 1,723 chunks across 18 langs & zero broken Band 0/1 mad-libs", () => {
  const pm = sandbox.LS_PHRASE_MOMENTS;
  const tdb = sandbox.LS_THEMES_DB;
  const ldb = sandbox.LS_LEXICON_DB;
  const sk = sandbox.LS_SKELETON_KEY;
  assert(pm && pm.MOMENTS && Object.keys(pm.MOMENTS).length >= 480, `Expected >=480 bespoke phrase moments, got ${pm && pm.MOMENTS ? Object.keys(pm.MOMENTS).length : 0}`);
  assert(!/[^\x09\x0A\x0D\x20-\x7E]/.test(phraseMomentsSrc), "phrase-moments.js must be 100% pure ASCII");

  let missing = [];
  for (const [lang, packs] of Object.entries(tdb.PACKS)) {
    for (const pk of Object.values(packs)) {
      for (const ch of (pk.chunks || [])) {
        if (!pm.getMoment(ch.m)) missing.push(`${lang}:${ch.m}`);
      }
    }
  }
  for (const [lang, entry] of Object.entries(ldb)) {
    const tiers = entry.tiers || entry;
    for (const arr of Object.values(tiers)) {
      if (!Array.isArray(arr)) continue;
      for (const ch of arr) {
        if (!pm.getMoment(ch.m)) missing.push(`lex:${lang}:${ch.m}`);
      }
    }
  }
  assert(missing.length === 0, `Missing bespoke phrase moments for ${missing.length} chunks (first: ${missing.slice(0, 5).join(", ")})`);

  const madLibRxs = [/\bPull back\b/i, /\bAlmost forgot about\b/i, /\bcomes up nonstop\b/i, /\bStreet-speed pass\b/i, /\bOh hey,\s+good timing\b/i];
  const world = { dayName: "Tuesday", timeOfDay: "evening", clockStr: "8:00 PM", activity: "winding_down", customNote: "" };
  for (const lang of ["es-AR", "sv-SE", "ja-JP", "zh-CN", "fr-FR"]) {
    for (const band of [0, 1]) {
      const b = sk.composeEyesFreeTurn({ lang, startIdx: band, beatNum: 0, sessionSeed: 42, worldContext: world });
      for (const [spLang, txt] of b.spans) {
        if (spLang !== "en") continue;
        for (const rx of madLibRxs) {
          assert(!rx.test(txt), `${lang} Band ${band} emitted mad-lib/flashcard phrase "${txt}" matching ${rx}`);
        }
      }
    }
  }
});

// ── 36. 18 Per-Language Cultural Worlds, Distinct Personas & Persistent lifeLog
check("36. 18 Per-Language Cultural Worlds: distinct personas, 54 local scenes, zero cross-lang clones & persistent lifeLog", () => {
  const nw = sandbox.LS_NARRATOR_WORLD;
  const sk = sandbox.LS_SKELETON_KEY;
  assert(nw.PERSONAS && Object.keys(nw.PERSONAS).length >= 18, "LS_NARRATOR_WORLD must define >=18 distinct PERSONAS");
  assert(nw.LOCAL_SCENES && Object.keys(nw.LOCAL_SCENES).length >= 18, "LS_NARRATOR_WORLD must define LOCAL_SCENES for all 18 languages");

  const world = { dayName: "Wednesday", timeOfDay: "morning", clockStr: "9:15 AM", activity: "coffee", customNote: "" };
  const scenes = new Set();
  const opens = new Set();
  const names = new Set();
  for (const lang of ["es-AR", "sv-SE", "ja-JP", "fr-FR", "zh-CN"]) {
    const uf = sk.createEmptyUserFile("world-test");
    const b0 = sk.composeEyesFreeTurn({ userFile: uf, lang, startIdx: 1, beatNum: 0, sessionSeed: 101, worldContext: world });
    sk.applyTurnResult(uf, lang, b0);
    assert(b0.narratorUpdate.currentScene.startsWith(lang + ":"), `${lang} Beat 0 must open in its own culturally local scene, got "${b0.narratorUpdate.currentScene}"`);
    assert(b0.narratorUpdate.personaName && uf.languages[lang].narrator.personaName === b0.narratorUpdate.personaName, `${lang} must persist personaName`);
    assert(Array.isArray(uf.languages[lang].narrator.lifeLog) && uf.languages[lang].narrator.lifeLog.length >= 1, `${lang} must append to narrator.lifeLog`);
    const slice = sk.buildAiPromptSlice(uf, lang, { worldContext: world });
    assert(slice.narrator.personaName && slice.narrator.lifeLog.length >= 1, `${lang} buildAiPromptSlice must include personaName & lifeLog`);
    scenes.add(b0.narratorUpdate.currentScene);
    opens.add(b0.spans[1][1]);
    names.add(b0.narratorUpdate.personaName);
  }
  assert(scenes.size === 5 && opens.size === 5 && names.size === 5, `5 languages must produce 5 distinct cultural scenes, openings & personas (got scenes=${scenes.size}, opens=${opens.size}, names=${names.size})`);
});

// ── 37. Meandering Code-Switched Stream (17 Scenes × 18 Langs, Zero Rigid Slots)
check("37. Meandering Stream (v38): 17 scenes × 18 langs, relaxed organic drop-ins, ZERO textbook bonus clichés & ONE-<voice> SSML", () => {
  const ms = sandbox.LS_MEANDER_SCENES;
  const sk = sandbox.LS_SKELETON_KEY;
  const lex = sandbox.LS_LEXICON_DB;
  assert(ms && Array.isArray(ms.SCENES) && ms.SCENES.length >= 17, `Expected >=17 meandering scenes, got ${ms && ms.SCENES ? ms.SCENES.length : 0}`);
  const langs = Object.keys(lex);
  const bannedBonusRx = /\b(awesome everyday word|super handy everyday verb|neat little sound word|great sensory word|funny descriptive word|super practical home verb|great for travel stories|you'll use constantly|totally worth knowing)\b/i;
  for (const sc of ms.SCENES) {
    const arcText = JSON.stringify([sc.arcA, sc.arcB]);
    assert(!bannedBonusRx.test(arcText), `Scene ${sc.id} contains robotic textbook bonus cliché!`);
  }
  for (const code of langs) {
    assert(ms.PACKS && ms.PACKS[code], `Missing meandering pack for ${code}`);
    for (const sc of ms.SCENES) {
      const pk = ms.PACKS[code][sc.id];
      assert(pk && pk.w && Array.isArray(pk.quotes) && pk.quotes.length >= 3 && Array.isArray(pk.flow) && pk.flow.length >= 6, `Incomplete meandering pack ${code}/${sc.id}`);
      for (const k of Object.keys(sc.vocabSpec)) {
        assert(pk.w[k] && String(pk.w[k]).trim().length > 0, `Missing vocab key ${code}/${sc.id}/${k}`);
      }
    }
  }
  const world = { dayName: "Thursday", timeOfDay: "morning", clockStr: "9:30 AM", activity: "coffee", customNote: "" };
  for (const lang of ["es-AR", "sv-SE", "ja-JP", "fr-FR", "zh-CN"]) {
    for (const band of [0, 1]) {
      const b = sk.composeEyesFreeTurn({ lang, startIdx: band, beatNum: 0, sessionSeed: 36, worldContext: world });
      assert(b.isMeandering === true, `${lang} Band ${band} must use meandering stream`);
      const inlineCount = b.spans.filter((sp) => sp[0] !== "en" && sp[2] && sp[2].inline === true).length;
      assert(inlineCount >= 6, `${lang} Band ${band} needs >=6 inline target weaves, got ${inlineCount}`);
      const enAll = b.spans.filter((sp) => sp[0] === "en").map((sp) => sp[1]).join(" ");
      assert(/\bby the way\b/i.test(enAll), `${lang} Band ${band} should include a playful casual bonus-word tangent`);
      assert(!/\b(How would you say|Put those two together|Try saying)\b/i.test(enAll), `${lang} Band ${band} leaked rigid quiz prompt!`);
      assert(!bannedBonusRx.test(enAll), `${lang} Band ${band} leaked textbook bonus cliché!`);
      for (const [l, txt] of b.spans) {
        if (l === "en") assert(!/:\s*$/.test(String(txt).trim()), `${lang} Band ${band} leaked colon-flashcard setup: "${txt}"`);
      }
    }
  }
  assert(/joinPieceSep/.test(html) && /TARGET_MULTILINGUAL_VOICES/.test(html), "buildSingleVoiceSsml must implement ONE-<voice> joinPieceSep + TARGET_MULTILINGUAL_VOICES");
});

// ── 38. Continuous ONE-Voice Listening Audit (v39 Seam & "Crazy Pause" Anti-Regression Lock)
check("38. Listening seam & pause guard (v41): 18 langs × 4 bands + high-freq writer stress test stay 1-<voice>, 1-speaker, 1-batch, zero seam chop", () => {
  // 1. Hard static ban on v39's two-speaker es-AR split mode (root cause of v39 voice-seam + untrimmed Azure inter-<voice> pauses)
  assert(!/ES_AR_SSML_MODE/.test(html), "Forbidden v39 ES_AR_SSML_MODE two-voice switch must NOT return");
  assert(!/NATIVE_ES_AR_VOICES/.test(html), "Forbidden v39 NATIVE_ES_AR_VOICES dual-speaker bypass must NOT return");

  const voiceConsts = html.match(/(const COMPANION_OMNI_VOICES[\s\S]*?const COMPANION_SAFE_FALLBACK_VOICES[\s\S]*?;)/);
  const ssmlBlock = html.match(/(const NATIVE_CHAT_VOICES[\s\S]*?function samePersonBaseVoice[\s\S]*?\n      \})/);
  const splitBlock = html.match(/(function splitSpanBatches[\s\S]*?\n      \})/);
  const buildBlock = html.match(/(function buildSingleVoiceSsml[\s\S]*?\n      \})/);
  assert(voiceConsts && ssmlBlock && splitBlock && buildBlock, "Could not extract SSML + batching pipeline from HTML");

  const makeAudioBox = (targetLang, baseLang = "en-US", voicePair = "pair-f") => {
    const aBox = {
      lang: targetLang,
      baseLang,
      voicePair,
      bridgeLang: "none",
      voiceSpecFor: (loc) => {
        const map = {
          "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural" },
          "zh-CN": { f: "zh-CN-XiaoxiaoNeural", m: "zh-CN-YunxiNeural" },
          "sv-SE": { f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural" },
          "en-US": { f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural" },
        };
        return map[loc] || { f: `${loc}-FallbackF`, m: `${loc}-FallbackM` };
      },
      xmlEsc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
      Set, Map, Array, Object, String, Number, Boolean, Math, RegExp,
    };
    vm.createContext(aBox);
    vm.runInContext(voiceConsts[1] + "\n" + ssmlBlock[1] + "\n" + splitBlock[1] + "\n" + buildBlock[1], aBox);
    return aBox;
  };

  // Shared listening-quality validator for any compiled SSML document
  const auditSsmlForListening = (ssml, ctx, { allowIsolatedSameVoice = false } = {}) => {
    const voiceTags = [...ssml.matchAll(/<voice\s+name="([^"]+)"[^>]*>([\s\S]*?)<\/voice>/g)];
    assert(voiceTags.length >= 1, `${ctx}: emitted 0 <voice> elements`);
    const speakerNames = new Set(voiceTags.map((m) => m[1]));
    assert(
      speakerNames.size === 1,
      `${ctx}: VOICE-SEAM REGRESSION — multiple speakers in one batch [${[...speakerNames].join(" <-> ")}] (${voiceTags.length} <voice> tags)`
    );
    const speaker = voiceTags[0][1];
    assert(
      /(?:Multilingual|Indic)Neural$/i.test(speaker),
      `${ctx}: English-base stream must use a Multilingual/Indic voice for seamless mid-breath <lang> switching, got ${speaker}`
    );
    if (!allowIsolatedSameVoice) {
      assert(
        voiceTags.length === 1,
        `${ctx}: CRAZY-PAUSE REGRESSION — continuous meandering passage split into ${voiceTags.length} <voice> elements (each boundary injects ~350-750ms Azure utterance pause!): ${ssml.slice(0, 320)}`
      );
    } else {
      assert(voiceTags.length <= 40, `${ctx}: exceeded safe <voice> limit (${voiceTags.length} > 40)`);
      // If multiple <voice> tags exist for explicit slow/think isolation, ensure isolated blocks explicitly bound silence
      if (voiceTags.length > 1) {
        for (const [, , body] of voiceTags) {
          const leadM = body.match(/type="Leading-exact"\s+value="(\d+)ms"/);
          const tailM = body.match(/type="Tailing-exact"\s+value="(\d+)ms"/);
          if (leadM) assert(Number(leadM[1]) <= 2000, `${ctx}: Leading-exact silence ${leadM[1]}ms > 2000ms cap`);
          if (tailM) assert(Number(tailM[1]) <= 1400, `${ctx}: Tailing-exact silence ${tailM[1]}ms > 1400ms cap`);
        }
      }
    }
    assert(Buffer.byteLength(ssml, "utf8") < 60000, `${ctx}: SSML exceeds safe 60KB payload cap`);
    assert(!/<break\b/i.test(ssml), `${ctx}: forbidden <break> tag emitted`);
    assert(!/style="calm"|pitch="|DragonHDLatestNeural/i.test(ssml), `${ctx}: forbidden SSML voice/style/pitch DSP emitted`);
    assert(!/[⟦⟧⟪⟫]|\[(?:think|pause)\b|--/.test(ssml), `${ctx}: raw writer marker leaked into spoken SSML`);
    assert(!/<lang[^>]*>\s*[,.;:!?—–)\]。？！，、；："'”’]+\s*<\/lang>/.test(ssml), `${ctx}: bare punctuation-only <lang> tag creates audible hiccup`);
    assert(!/<lang\s+xml:lang="es-AR">/i.test(ssml), `${ctx}: raw xml:lang="es-AR" breaks MultilingualNeural (must map to es-MX)`);
    assert(!/[A-Za-zÀ-ÿ0-9]<\/lang><lang[^>]*>[A-Za-zÀ-ÿ0-9]/.test(ssml), `${ctx}: missing space across adjacent Latin </lang><lang> seam`);
    assert(!/  /.test(ssml), `${ctx}: double space in SSML`);
  };

  // 2. Full 18-language × 4-band real compiled beat audit (72 real beats, primary + both genders)
  const sk = sandbox.LS_SKELETON_KEY;
  const allLangs = Object.keys(sandbox.LS_LEXICON_DB);
  assert(allLangs.length >= 18, `Expected >=18 languages in lexicon-db, got ${allLangs.length}`);
  const world = { dayName: "Thursday", timeOfDay: "morning", clockStr: "9:30 AM", activity: "coffee", customNote: "" };

  for (const code of allLangs) {
    // Verify BOTH female & male resolve to Multilingual/Indic voices across primary + fallback tiers
    for (const pair of ["pair-f", "pair-m"]) {
      const aBox = makeAudioBox(code, "en-US", pair);
      for (const [usePrimary, useSafe, tierName] of [[true, false, "primary"], [false, false, "tier2"], [false, true, "safe"]]) {
        const probeSsml = aBox.buildSingleVoiceSsml([
          ["en", "Walking down the street for"],
          [code, code === "zh-CN" ? "一杯咖啡" : "café", { inline: true }],
          ["en", "before work."],
        ], usePrimary, useSafe);
        auditSsmlForListening(probeSsml, `${code}/${pair}/${tierName}`);
      }
    }

    // Audit all 4 bands of real compiled beats from LS_SKELETON_KEY.composeEyesFreeTurn
    const aBoxF = makeAudioBox(code, "en-US", "pair-f");
    for (const band of [0, 1, 2, 3]) {
      const beat = sk.composeEyesFreeTurn({ lang: code, startIdx: band, beatNum: 0, sessionSeed: 41, worldContext: world });
      const totalChars = beat.spans.reduce((acc, s) => acc + String(s?.[1] || "").trim().length, 0);
      const batches = aBoxF.splitSpanBatches(beat.spans, 2400);
      if (totalChars <= 2400) {
        assert(
          batches.length === 1,
          `${code} Band ${band} (${totalChars} chars, ${beat.spans.length} spans) MUST stay 1 single HTTP TTS batch (0 mid-beat MP3 stitch seams!), got ${batches.length} batches`
        );
      }
      for (let bi = 0; bi < batches.length; bi++) {
        const ssml = aBoxF.buildSingleVoiceSsml(batches[bi], true, false);
        auditSsmlForListening(ssml, `${code} Band ${band} batch ${bi}`, { allowIsolatedSameVoice: !beat.isMeandering });
      }
    }
  }

  // 3. Adversarial high-frequency inline writer stress test (exact v39 voice-16 failure fixture!)
  // v39 emitted 12 separate <voice> tags & 11 speaker switches (Ava <-> Elena) on this exact passage!
  const v16StressFixtures = [
    {
      code: "es-AR",
      spans: [
        ["en", "Okay so I am standing inside a tiny corner bakery in", { inline: true }],
        ["es-AR", "⟪Villa Crespo⟫", { inline: true, isName: true }],
        ["en", "watching the baker slide a tray of little curved croissants,", { inline: true }],
        ["es-AR", "⟦medialunas,⟧", { inline: true }],
        ["en", "behind the glass, and those warm", { inline: true }],
        ["es-AR", "medialunas", { inline: true }],
        ["en", "smell unreal right now. I am grabbing a dozen,", { inline: true }],
        ["es-AR", "una docena,", { inline: true }],
        ["en", "because", { inline: true }],
        ["es-AR", "una docena", { inline: true }],
        ["en", "disappears fast once everyone gets home. The line moves quick on", { inline: true }],
        ["es-AR", "Avenida Corrientes", { inline: true, isName: true }],
        ["en", "."],
      ],
    },
    {
      code: "zh-CN",
      spans: [
        ["en", "Standing under the awning near", { inline: true }],
        ["zh-CN", "武侯祠", { inline: true, isName: true }],
        ["en", "waiting for a bowl of spicy noodles,", { inline: true }],
        ["zh-CN", "一碗面", { inline: true }],
        ["en", ", because", { inline: true }],
        ["zh-CN", "一碗面", { inline: true }],
        ["en", "hits the spot on a rainy morning."],
      ],
    },
    {
      code: "sv-SE",
      spans: [
        ["en", "Ducking into a tiny bakery on", { inline: true }],
        ["sv-SE", "Södermalm", { inline: true, isName: true }],
        ["en", "for a warm coffee break,", { inline: true }],
        ["sv-SE", "en fika", { inline: true }],
        ["en", ", since", { inline: true }],
        ["sv-SE", "en fika", { inline: true }],
        ["en", "makes the grey afternoon feel much lighter."],
      ],
    },
    {
      code: "hi-IN",
      spans: [
        ["en", "Stopping at the corner stall for hot tea,", { inline: true }],
        ["hi-IN", "गरम चाय", { inline: true }],
        ["en", ", because", { inline: true }],
        ["hi-IN", "चाय", { inline: true }],
        ["en", "always wakes the street up."],
      ],
    },
  ];
  for (const fx of v16StressFixtures) {
    for (const pair of ["pair-f", "pair-m"]) {
      const aBox = makeAudioBox(fx.code, "en-US", pair);
      const batches = aBox.splitSpanBatches(fx.spans, 2400);
      assert(batches.length === 1, `Stress fixture ${fx.code}/${pair} must stay 1 batch, got ${batches.length}`);
      const ssml = aBox.buildSingleVoiceSsml(batches[0], true, false);
      auditSsmlForListening(ssml, `stress/${fx.code}/${pair}`);
    }
  }

  // 4. Multi-voice fallback batch safety (non-English baseLang must still stay <= 40 <voice> tags per batch)
  const nonEnBox = makeAudioBox("en-US", "es-AR", "pair-f");
  const manyAlternating = [];
  for (let i = 0; i < 60; i++) {
    manyAlternating.push([i % 2 === 0 ? "es-AR" : "en-US", `Frase ${i}.`]);
  }
  const nonEnBatches = nonEnBox.splitSpanBatches(manyAlternating, 2400);
  assert(nonEnBatches.length >= 2, "Multi-voice fallback with 60 alternating spans must split to stay under Azure 50-<voice> limit");
  for (let i = 0; i < nonEnBatches.length; i++) {
    const ssml = nonEnBox.buildSingleVoiceSsml(nonEnBatches[i], true, false);
    const vCount = (ssml.match(/<voice\b/g) || []).length;
    assert(vCount <= 42, `Multi-voice fallback batch ${i} exceeded safe <voice> cap: ${vCount}`);
  }
});

// ── 39. Freshness & Forward-Only Progression Guard (v42) ────────────────────
check("39. Freshness & forward-only progression (v42): LRU openers, zero Palermo, monotonic counters, non-destructive merges & What's New line", () => {
  const inline = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  assert(inline.length > 0, "Could not extract inline script");

  // 1. Non-destructive mergeNarratorIntoProfile keeps freshness & future fields and keeps recentScenes newest-first
  const mBlock = inline.match(/function mergeNarratorIntoProfile[\s\S]*?\n      \}/);
  assert(mBlock, "mergeNarratorIntoProfile not found");
  const nBox = {
    window: {},
    activeFreshAreaByLang: { "es-AR": "Almagro" },
    getNarratorWorldPersona: () => ({ city: "Buenos Aires", area: "Palermo" }),
    Set, Array, Object, String, Number, Boolean, Math,
  };
  vm.createContext(nBox);
  vm.runInContext(mBlock[0], nBox);
  const prof = {
    narrator: {
      sceneNumber: 7,
      beatCounter: 12,
      usedOpeners: ["almagro-bookshop"],
      usedSettings: ["almagro-bookshop"],
      openerScenes: ["cafe-window"],
      lastChangedSummary: "Almagro → Caballito",
      currentSetting: "picking fruit at a corner stall",
      someFutureField: 42,
      recentScenes: ["old-1"],
    },
  };
  nBox.mergeNarratorIntoProfile(prof, "es-AR", { area: "Palermo", currentScene: "new-scene" });
  const n = prof.narrator;
  assert(
    n.sceneNumber === 7 &&
    n.beatCounter === 12 &&
    n.usedOpeners[0] === "almagro-bookshop" &&
    n.usedSettings[0] === "almagro-bookshop" &&
    n.openerScenes[0] === "cafe-window" &&
    n.lastChangedSummary === "Almagro → Caballito" &&
    n.currentSetting === "picking fruit at a corner stall" &&
    n.someFutureField === 42,
    `mergeNarratorIntoProfile wiped freshness state: ${JSON.stringify(n)}`
  );
  assert(n.area !== "Palermo", `mergeNarratorIntoProfile must filter Palermo for es-AR, got ${n.area}`);
  assert(n.recentScenes[0] === "new-scene" && n.recentScenes[1] === "old-1", `recentScenes must stay newest-first: ${JSON.stringify(n.recentScenes)}`);

  // 2. LRU opening setting rotation, zero Palermo for es-AR, monotonic counters, isSimpler non-increment, separate openerScenes
  const fBlock = inline.match(/const OPENING_SETTINGS_BY_LANG = \{[\s\S]*?function buildWhatsNewSummary[\s\S]*?\n      \}/);
  assert(fBlock, "OPENING_SETTINGS_BY_LANG..buildWhatsNewSummary block not found");
  const fBox = { Set, Map, Array, Object, String, Number, Boolean, Math, Date, JSON };
  vm.createContext(fBox);
  vm.runInContext(
    fBlock[0] + "\nthis.__pick = pickFreshOpeningSetting; this.__adv = advanceFreshnessState; this.__whatsNew = buildWhatsNewSummary; this.__pool = OPENING_SETTINGS_BY_LANG;",
    fBox
  );
  const pool = fBox.__pool["es-AR"];
  assert(Array.isArray(pool) && pool.length >= 10, `es-AR opening pool must have >=10 settings, got ${pool?.length}`);
  assert(pool.every((p) => !/palermo/i.test(`${p.id} ${p.area} ${p.setting}`)), "es-AR opening pool must never include Palermo");

  let st = {};
  const picks = [];
  for (let s = 0; s < pool.length + 1; s++) {
    const pk = fBox.__pick("es-AR", st);
    picks.push(pk.id);
    const prevScene = Number(st.sceneNumber || 0);
    const prevBeat = Number(st.beatCounter || 0);
    st = fBox.__adv(st, {
      isSessionStart: true,
      settingId: pk.id,
      openerId: `custom-slug-${s}`,
      area: pk.area,
      setting: pk.setting,
      meanderSceneId: `es-AR:scene-${s}`,
    });
    assert(st.sceneNumber === prevScene + 1 && st.beatCounter === prevBeat + 1, "advanceFreshnessState must increment sceneNumber & beatCounter monotonically");
    assert(st.openerScenes[0] === `scene-${s}`, "openerScenes must track stripped session-start meanderSceneId");
    // Simpler replay must NOT advance monotonic counters
    const simplerSt = fBox.__adv(st, { isSimpler: true, currentScene: `simpler-${s}` });
    assert(simplerSt.sceneNumber === st.sceneNumber && simplerSt.beatCounter === st.beatCounter, "isSimpler replay must not advance sceneNumber or beatCounter");
    // Mid-session beats must NOT pollute usedSettings or openerScenes
    for (let b = 0; b < 2; b++) {
      st = fBox.__adv(st, { currentScene: `beat-${s}-${b}`, meanderSceneId: `es-AR:mid-${s}-${b}` });
    }
    assert(!st.openerScenes.includes(`mid-${s}-0`), "mid-session beats must not overwrite openerScenes");
  }
  assert(new Set(picks.slice(0, pool.length)).size === pool.length, `First ${pool.length} openers must all be distinct: ${picks.join(",")}`);
  assert(picks[pool.length] === picks[0], `After full cycle, LRU opener must return first: ${picks.join(",")}`);

  // 3. What's New summary strictly counts valid firstHeardAt within 7 days (never falls back to lastHeardAt)
  const nowMs = Date.parse("2026-12-06T12:00:00Z");
  const wn = fBox.__whatsNew({
    narratorState: { sceneNumber: 9, lastChangedSummary: "Almagro → Caballito" },
    forLang: "es-AR",
    nowMs,
    heardConcepts: {
      a: { lang: "es-AR", status: "learning", firstHeardAt: "2026-12-05T10:00:00Z", lastHeardAt: "2026-12-05T10:00:00Z" },
      b: { lang: "es-AR", status: "known", firstHeardAt: "2026-11-01T10:00:00Z", lastHeardAt: "2026-12-06T10:00:00Z" },
      c: { lang: "es-AR", status: "learning", lastHeardAt: "2026-12-06T10:00:00Z" }, // missing firstHeardAt must NOT count
      d: { lang: "zh-CN", status: "learning", firstHeardAt: "2026-12-06T10:00:00Z" }, // other lang must NOT count
    },
  });
  assert(wn.newThisWeek === 1, `buildWhatsNewSummary must count only valid 7-day firstHeardAt for active lang, got ${wn.newThisWeek}`);
  assert(wn.text === "New this week: 1 word · Scene #9 · Almagro → Caballito", `Unexpected What's New text: ${wn.text}`);

  // 4. Wiring checks across Beat 0 template, Live AI, play-start, remote merge & UI
  assert(/const pk = pickFreshOpeningSetting\(l, getNarratorStateFor\(l\)\)/.test(inline) && /beat0\._pickedFreshSetting = pk/.test(inline), "Beat 0 template must use pickFreshOpeningSetting");
  assert(/const pickedFreshSetting = beatNum === 0 \? pickFreshOpeningSetting\(forLang, narrator\) : null/.test(inline) && /settingId: pickedFreshSetting\.id/.test(inline), "Live AI Beat 0 must anchor on pickedFreshSetting and record settingId");
  assert(/if \(ch && !ch\._freshnessApplied\)/.test(inline) && /prof\.narrator = advanceFreshnessState\(/.test(inline), "Playback start must advance freshness state once per beat");
  assert(/mergedOpeners/.test(inline) && /mergedSettings/.test(inline) && /mergedOpenerScenes/.test(inline) && /maxSceneNum/.test(inline) && /maxBeatCnt/.test(inline), "mergeRemoteUserFile must merge freshness fields monotonically");
  assert(/id="whats-new-line"/.test(html) && /function renderWhatsNewLine\(\)/.test(inline), "Player card must render #whats-new-line via renderWhatsNewLine()");
});

// ── 40. Canned opening pools (v44) — ported from the lab opener check per G17 P1-1
// (lab numbered it #38 on a v38 base; stream #38/#39 are the v41/v42 guards, kept
// verbatim above, so the opener-pool guard lands here as #40). Ryan ear verdict on
// v43, Dec 7 2026: "it's saying like you're walking down the street but it shouldn't
// be doing that." A setting whose words are street/transit words is counted as
// street-transit whatever its tag says, so a mis-tag cannot hide one. The second
// half is the G17 P1-2 unification guard: the inline narrator pool in index.html
// must mirror this module pool exactly (single source of truth, no drift).
const openerMod = await import("./voice16-prompt-v169.js");
const groundTerms = JSON.parse(read("scene-ground-terms-a1.json"));
check("40. Opening pools (v44): no setting category > 1/3 of a language pool, street/transit <= 1/6, every setting has a purpose + ground frame, inline pool mirrors module pool", () => {
  const { OPENING_SETTINGS_BY_LANG: pools, OPENING_CATEGORIES: cats, STREET_TRANSIT_RE: streetRe } = openerMod;
  assert(Array.isArray(cats) && cats.includes("street-transit"), "OPENING_CATEGORIES missing street-transit");
  for (const lang of ["es-AR", "zh-CN", "sv-SE"]) {
    const pool = pools[lang];
    assert(Array.isArray(pool) && pool.length >= 12, `${lang} opening pool has ${pool && pool.length} settings (need >= 12)`);
    const ids = new Set();
    const counts = {};
    for (const e of pool) {
      assert(e && typeof e.id === "string" && !ids.has(e.id), `${lang} duplicate or missing id ${e && e.id}`);
      ids.add(e.id);
      assert(cats.includes(e.category), `${lang}/${e.id} category "${e.category}" not in OPENING_CATEGORIES`);
      assert(String(e.purpose || "").trim().split(/\s+/).length >= 2, `${lang}/${e.id} has no concrete purpose`);
      assert(!/^(walking|strolling|wandering|dodging|cutting across|crossing|standing)\b/i.test(e.setting), `${lang}/${e.id} opens on an aimless action: "${e.setting}"`);
      const cat = streetRe.test(e.setting) ? "street-transit" : e.category;
      assert(cat === e.category, `${lang}/${e.id} reads as street-transit but is tagged ${e.category}: "${e.setting}"`);
      counts[cat] = (counts[cat] || 0) + 1;
      const g = groundTerms.frames[e.id];
      assert(g && g.kind === "canned" && g.lang === lang && !g.retired && g.placeShort && Array.isArray(g.contActions) && g.contActions.length >= 4, `${lang}/${e.id} has no live canned ground frame`);
    }
    for (const [cat, n] of Object.entries(counts)) {
      assert(n * 3 <= pool.length, `${lang}: category ${cat} has ${n} of ${pool.length} settings (> one third)`);
    }
    const st = counts["street-transit"] || 0;
    assert(st * 6 <= pool.length, `${lang}: street-transit has ${st} of ${pool.length} settings (> one sixth)`);
  }
  // G17 P1-2 unification: inline narrator pool (index.html) === module pool.
  const inlineScript = (html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i) || [])[1] || "";
  const litMatch = inlineScript.match(/const OPENING_SETTINGS_BY_LANG = (\{[\s\S]*?\n      \});/);
  assert(litMatch, "inline OPENING_SETTINGS_BY_LANG literal not found in index.html");
  const poolBox = {};
  vm.createContext(poolBox);
  vm.runInContext(`this.__pool = ${litMatch[1]};`, poolBox);
  const inlinePools = poolBox.__pool;
  for (const lang of ["es-AR", "zh-CN", "sv-SE"]) {
    const a = pools[lang] || [];
    const b = inlinePools[lang] || [];
    assert(b.length === a.length, `${lang}: inline pool has ${b.length} settings, module pool has ${a.length} (pool drift)`);
    for (let i = 0; i < a.length; i++) {
      assert(
        b[i].id === a[i].id && b[i].area === a[i].area && b[i].setting === a[i].setting && b[i].category === a[i].category && b[i].purpose === a[i].purpose,
        `${lang}: inline pool entry #${i} (${b[i] && b[i].id}) differs from module pool (${a[i].id})`
      );
    }
  }
  // G17 P1-2: Regenerate resets the active anchor scene but preserves openingHistory.
  const regenBlock = inlineScript.match(/async function applyAndRegenerateSetup\(\) \{[\s\S]*?\n      \}/);
  assert(regenBlock, "applyAndRegenerateSetup not found");
  assert(/anchorSceneByLang\[lang\] = \{/.test(regenBlock[0]) && /openingHistory:/.test(regenBlock[0]), "applyAndRegenerateSetup must reset anchorSceneByLang[lang] while preserving openingHistory (G17 P1-2)");
  assert(!/delete anchorSceneByLang/.test(regenBlock[0]), "applyAndRegenerateSetup must NOT delete anchorSceneByLang wholesale (would erase openingHistory)");
});

console.log("=".repeat(58));
if (failed === 0) {
  console.log(`ALL ${passed} INVARIANTS PASSED ✓  Safe to mirror & push to main!\n`);
  process.exit(0);
} else {
  console.error(`\n${failed} / ${passed + failed} INVARIANTS FAILED ✗  DO NOT PUSH TO MAIN!\n`);
  process.exit(1);
}
