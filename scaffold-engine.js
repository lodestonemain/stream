// Language Stream — ~10-Minute Chill Thematic Lesson Compiler (v22)
// Zero-dependency browser/Node module exporting:
//   window.LS_SCAFFOLD_ENGINE = { compileChapter, compileLesson, pickChunksForUser, SCENES }
//
// Core Design (v22):
//   1. FRESH EVERY TIME YOU OPEN: Rotates across 6 distinct real-world themes
//      (LS_THEMES_DB) avoiding recently played themes, plus personalizes chunk
//      selection to heardConcepts (skipping known, reinforcing learning).
//   2. ONE COHESIVE ~10-MINUTE LESSON (3 seamless auto-playing parts:
//      Part 1 Intro + Vocab + Mini-Pattern -> Part 2 Walkthrough Scenario -> Part 3 Flow & Lock-In)
//      ~42-46 spans per part (~3-3.5 min/part = ~10 minutes total!).
//   3. CHILL, NORMAL-PERSON VOICE: Zero infomercial hype, zero cheerleading
//      exclamation marks, zero 3rd-person fictional stories. Speaks directly to
//      you like a calm, grounded friend walking through today's focus.
//   4. STRICT COMPREHENSIBLE INPUT AT STARTING LEVELS (Band 0 & Band 1):
//      Every single target word spoken is explicitly translated ("that means ...")
//      before it is ever combined or used in the scenario. ZERO mystery words!
//   5. 3-Language (Second Target) requires Live AI -> cleanly returns { requiresLiveAi: true }.

(function (root) {
  "use strict";

  const ROLE_ORDER = ["greet", "order", "polite", "react", "flow", "bye"];

  const ROLE_ALIASES = {
    greet: "greet", greeting: "greet", hello: "greet", opener: "greet",
    order: "order", food: "order", drink: "order", request: "order",
    polite: "polite", thanks: "polite", courtesy: "polite",
    react: "react", reaction: "react", agree: "react",
    flow: "flow", time: "flow", story: "flow", chat: "flow", filler: "flow",
    bye: "bye", farewell: "bye", closing: "bye",
  };

  const DEFAULT_TIER_CODES = ["0", "A1", "A2", "B1", "B2", "C1", "C2"];

  // ════════════════════════════════════════════════════════════════════════
  // PURE ASCII & TARGET FORMATTING UTILITIES
  // ════════════════════════════════════════════════════════════════════════

  function toPureAscii(str) {
    if (!str) return "";
    return String(str)
      .replace(/[\u2014\u2013\u2212]/g, " -- ")
      .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
      .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
      .replace(/\u2026/g, "...")
      .replace(/\u00B7/g, " - ")
      .replace(/\u00A0/g, " ")
      .replace(/[^\x20-\x7E]/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function sanitizeEnglish(str) {
    return toPureAscii(str).replace(/\s+([,.;!?])/g, "$1").replace(/\s{2,}/g, " ").trim();
  }

  function enGloss(chunk, useAlt) {
    const raw = sanitizeEnglish(chunk && chunk.m ? chunk.m : "");
    if (!raw) return "that phrase";
    const parts = raw.split(/[\/;|]/).map((s) => s.trim()).filter(Boolean);
    const chosen = (useAlt && parts.length > 1 ? parts[1] : parts[0]) || raw;
    const clean = chosen.replace(/[.!?]+$/, "").trim();
    if (/^I(\b|')/.test(clean)) return clean;
    return clean.charAt(0).toLowerCase() + clean.slice(1);
  }

  function isCjk(lang) { return /^(zh|ja)/i.test(String(lang || "")); }
  function isArabic(lang) { return /^ar/i.test(String(lang || "")); }
  function isHindi(lang) { return /^hi/i.test(String(lang || "")); }

  function stripEndPunct(str) {
    return String(str || "").trim().replace(/[.。!！?？,，、;；،।]+$/u, "").trim();
  }

  function endsWithStrongPunct(str) {
    return /[.。!！?？।]$/u.test(String(str || "").trim());
  }

  function ensureSentencePunct(lang, text) {
    const s = String(text || "").trim();
    if (!s) return "";
    if (endsWithStrongPunct(s)) return s;
    if (isCjk(lang)) return s + "。";
    if (isHindi(lang)) return s + "।";
    return s + ".";
  }

  function capFirstTarget(lang, text) {
    const s = String(text || "").trim();
    if (!s || isCjk(lang) || isArabic(lang) || isHindi(lang)) return s;
    if (/^[¡¿]/.test(s)) return s;
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function soloTarget(lang, chunk) {
    return ensureSentencePunct(lang, capFirstTarget(lang, chunk.p));
  }

  function joinTargetPair(lang, a, b) {
    const left = capFirstTarget(lang, String(a || "").trim());
    const right = String(b || "").trim();
    if (!left) return ensureSentencePunct(lang, right);
    if (!right) return ensureSentencePunct(lang, left);
    if (left.toLowerCase() === right.toLowerCase()) return ensureSentencePunct(lang, left);
    if (/[!?！？]$/u.test(left)) {
      return ensureSentencePunct(lang, isCjk(lang) ? `${left}${right}` : `${left} ${capFirstTarget(lang, right)}`);
    }
    const cleanLeft = stripEndPunct(left);
    if (isCjk(lang)) return ensureSentencePunct(lang, `${cleanLeft}，${right}`);
    if (isArabic(lang)) return ensureSentencePunct(lang, `${cleanLeft}، ${right}`);
    return ensureSentencePunct(lang, `${cleanLeft}, ${right}`);
  }

  function joinTargetSentences(lang, a, b) {
    const left = String(a || "").trim();
    const right = String(b || "").trim();
    if (!left) return ensureSentencePunct(lang, right);
    if (!right) return ensureSentencePunct(lang, left);
    if (left.toLowerCase() === right.toLowerCase()) return ensureSentencePunct(lang, left);
    const pLeft = ensureSentencePunct(lang, left);
    const pRight = ensureSentencePunct(lang, right);
    return isCjk(lang) ? `${pLeft}${pRight}` : `${pLeft} ${pRight}`;
  }

  // ════════════════════════════════════════════════════════════════════════
  // LEXICON & THEMES ACCESS
  // ════════════════════════════════════════════════════════════════════════

  function getThemesDb() {
    return (root && root.LS_THEMES_DB) || (typeof globalThis !== "undefined" && globalThis.LS_THEMES_DB) || null;
  }

  function getLexiconForLang(lang) {
    const db = (root && root.LS_LEXICON_DB) || (typeof globalThis !== "undefined" && globalThis.LS_LEXICON_DB) || null;
    if (!db || typeof db !== "object") return null;
    const entry = db[lang];
    if (!entry) return null;
    return entry.tiers || entry;
  }

  function extractTierList(langDb, tierIdx) {
    if (!langDb) return [];
    const arr = langDb[tierIdx] || langDb[String(tierIdx)] || langDb["t" + tierIdx];
    return Array.isArray(arr) ? arr : [];
  }

  function tierSearchOrder(bucket) {
    if (bucket <= 0) return [0, 1, 2, 3];
    if (bucket === 1) return [1, 0, 2, 3];
    if (bucket === 2) return [2, 1, 3, 0];
    return [3, 2, 1, 0];
  }

  function normPhraseKey(str) {
    return String(str || "").toLowerCase().replace(/[.。!！?？,，、;；،।¡¿]+/gu, "").replace(/\s+/g, " ").trim();
  }

  function indexHeardConceptsForLang(heardConcepts, lang) {
    const map = new Map();
    const knownKeys = new Set();
    const learningList = [];
    if (!heardConcepts || typeof heardConcepts !== "object") {
      return { map, knownKeys, learningList };
    }
    for (const [rawKey, val] of Object.entries(heardConcepts)) {
      if (!val || typeof val !== "object") continue;
      const keyPrefix = rawKey.includes("|") ? rawKey.split("|")[0] : "";
      const cLang = val.lang || keyPrefix;
      if (cLang !== lang) continue;
      const phrase = String(val.phrase || (rawKey.includes("|") ? rawKey.slice(rawKey.indexOf("|") + 1) : rawKey)).trim();
      if (!phrase) continue;
      const normKey = normPhraseKey(phrase);
      if (!normKey) continue;
      const count = Number(val.count || 0);
      // Skip re-teaching any word the user already knows OR has already heard 3+ times!
      const isKnown = val.status === "known" || count >= 3;
      const isLearning = !isKnown && count >= 1 && count <= 2;
      const record = { phrase, meaning: sanitizeEnglish(val.meaning || ""), count, isKnown, isLearning };
      map.set(normKey, record);
      if (isKnown) knownKeys.add(normKey);
      else if (isLearning) learningList.push(record);
    }
    return { map, knownKeys, learningList };
  }

  function rotateArray(arr, offset) {
    if (!arr.length) return [];
    const shift = ((offset % arr.length) + arr.length) % arr.length;
    if (shift === 0) return arr.slice();
    return arr.slice(shift).concat(arr.slice(0, shift));
  }

  const FALLBACK_THEMES = [
    {
      id: "sea-travel",
      title: "By the Sea & Travel",
      shortDesc: "sea, travel & everyday words + simple sentence flow",
      introLead: "words around travel, places, and everyday moments",
      scenarioPivot: "you are out on a trip, taking in the view, and chatting easily with someone local",
      scenarioPlace: "out on a trip",
    },
    {
      id: "food-market",
      title: "Food & Local Spots",
      shortDesc: "ordering food, drinks & casual reactions",
      introLead: "everyday food, coffee, and ordering words you will actually use",
      scenarioPivot: "you walk into a casual neighborhood spot, grab a table, and order something warm",
      scenarioPlace: "at a neighborhood cafe",
    },
    {
      id: "around-town",
      title: "Getting Around Town",
      shortDesc: "streets, directions & finding your way",
      introLead: "getting around a city and moving smoothly from place to place",
      scenarioPivot: "you are walking through a new part of town and chatting with a friendly local",
      scenarioPlace: "walking around town",
    },
    {
      id: "friends-plans",
      title: "Friends & Easy Plans",
      shortDesc: "making plans, timing & relaxed replies",
      introLead: "hanging out with friends, setting up simple plans, and reacting naturally",
      scenarioPivot: "a friend texts you about meeting up later today and you are sorting out the plan",
      scenarioPlace: "catching up with a friend",
    },
  ];

  function pickThemeForSession(lang, sessionSeed, recentThemeIds, heardConcepts) {
    const tdb = getThemesDb();
    const allThemes = (tdb && Array.isArray(tdb.THEMES) && tdb.THEMES.length) ? tdb.THEMES : FALLBACK_THEMES;
    const langPacks = tdb && tdb.PACKS && tdb.PACKS[lang];
    const recent = Array.isArray(recentThemeIds) ? recentThemeIds : [];
    const recentSet = new Set(recent.slice(0, Math.max(0, allThemes.length - 1)));
    const { map: conceptMap } = indexHeardConceptsForLang(heardConcepts, lang);

    // Count how many genuinely UNCOVERED / FRESH words remain in each theme pack
    function freshCountForTheme(t) {
      const pk = langPacks && langPacks[t.id];
      if (!pk || !Array.isArray(pk.chunks)) return 4;
      let fresh = 0;
      for (const c of pk.chunks) {
        const rec = conceptMap.get(normPhraseKey(c.p));
        if (!rec || !rec.isKnown) fresh += 1;
      }
      return fresh;
    }

    const notRecent = allThemes.filter((t) => !recentSet.has(t.id));
    const basePool = notRecent.length ? notRecent : allThemes;
    // Prefer themes that still have plenty of fresh words (>= 4) over ones you've mostly covered!
    const highFresh = basePool.filter((t) => freshCountForTheme(t) >= 4);
    const pool = highFresh.length ? highFresh : basePool.slice().sort((a, b) => freshCountForTheme(b) - freshCountForTheme(a)).slice(0, 3);
    const idx = Math.abs(Number(sessionSeed) || 0) % pool.length;
    const theme = pool[idx];
    const pack = langPacks && langPacks[theme.id] ? langPacks[theme.id] : null;
    return { theme, pack };
  }

  function synthesizeFallbackChunks(lang, seedSpec, heardConcepts) {
    const out = [];
    const seen = new Set();
    function push(p, m, role, line) {
      const phrase = String(p || "").trim();
      if (!phrase) return;
      const k = normPhraseKey(phrase);
      if (seen.has(k)) return;
      seen.add(k);
      out.push({ p: phrase, m: sanitizeEnglish(m) || "everyday phrase", role: role || "flow", line: String(line || phrase).trim(), lang, tier: 0, source: "seed" });
    }
    if (seedSpec && Array.isArray(seedSpec.sampleLines)) {
      const lines = seedSpec.sampleLines;
      for (let i = 0; i < lines.length; i++) {
        const pair = lines[i];
        if (!Array.isArray(pair) || pair[0] !== lang) continue;
        let enHint = "";
        if (i + 1 < lines.length && Array.isArray(lines[i + 1]) && lines[i + 1][0] === "en") enHint = lines[i + 1][1];
        else if (i > 0 && Array.isArray(lines[i - 1]) && lines[i - 1][0] === "en") enHint = lines[i - 1][1];
        const shortM = sanitizeEnglish(enHint).split(/--| - |\.|!|\?|;/)[0].trim().split(/\s+/).slice(0, 5).join(" ").toLowerCase();
        push(pair[1], shortM || "everyday phrase", ROLE_ORDER[out.length % ROLE_ORDER.length], pair[1]);
      }
    }
    if (out.length < 6 && heardConcepts && typeof heardConcepts === "object") {
      for (const [k, v] of Object.entries(heardConcepts)) {
        if (out.length >= 6) break;
        if (!v || typeof v !== "object") continue;
        const cLang = v.lang || (k.includes("|") ? k.split("|")[0] : "");
        if (cLang !== lang || !v.phrase) continue;
        push(v.phrase, v.meaning || "everyday phrase", "flow", v.phrase);
      }
    }
    const emergency = [
      { p: "Hello", m: "hello", role: "greet" },
      { p: "Coffee", m: "coffee", role: "order" },
      { p: "Water", m: "water", role: "order" },
      { p: "Thank you", m: "thank you", role: "polite" },
      { p: "Sounds good", m: "sounds good", role: "react" },
      { p: "See you soon", m: "see you soon", role: "bye" },
    ];
    for (let i = 0; out.length < 6 && i < emergency.length; i++) {
      push(emergency[i].p, emergency[i].m, emergency[i].role, emergency[i].p);
    }
    return out;
  }

  // Pick 6 personalized chunks for today's lesson (blending thematic pack + all themes + lexicon DB,
  // strictly skipping known / 3+ heard chunks so you never keep re-hearing words like "tranqui"!)
  function pickChunksForUser(opts) {
    const {
      lang,
      startIdx = 0,
      heardConcepts = {},
      chapterNum = 1,
      trackOffset = 0,
      sessionSeed = 0,
      themePack = null,
      seedSpec = null,
      maxChunks = 6,
      excludePhrases = null,
    } = opts || {};

    const bucket = Math.min(3, Math.max(0, Number(startIdx) || 0));
    const desiredCount = Math.max(4, Number(maxChunks) || 6);
    const seedShift = Math.abs((Number(sessionSeed) || 0) + (Math.max(1, Number(chapterNum) || 1) - 1) * 3 + (Number(trackOffset) || 0));
    const excludeSet = new Set(
      Array.isArray(excludePhrases)
        ? excludePhrases.map((s) => normPhraseKey(s)).filter(Boolean)
        : []
    );

    const { map: conceptMap, knownKeys, learningList } = indexHeardConceptsForLang(heardConcepts, lang);

    const primaryPool = [];
    const secondaryPool = [];
    const seen = new Set();

    // 1. Current theme's cohesive vocabulary
    if (themePack && Array.isArray(themePack.chunks)) {
      for (let i = 0; i < themePack.chunks.length; i++) {
        const raw = themePack.chunks[i];
        if (!raw || !raw.p) continue;
        const k = normPhraseKey(raw.p);
        if (seen.has(k)) continue;
        seen.add(k);
        const entry = {
          p: String(raw.p).trim(),
          m: sanitizeEnglish(raw.m || ""),
          role: raw.role || "noun",
          line: String(raw.line || raw.p).trim(),
          lang,
          tier: bucket,
          fromTheme: true,
        };
        if (bucket <= 1) primaryPool.push(entry);
        else secondaryPool.push(entry);
      }
    }

    // 2. Tier-matched chunks from LS_LEXICON_DB
    const langDb = getLexiconForLang(lang);
    if (langDb) {
      for (const t of tierSearchOrder(bucket)) {
        const list = extractTierList(langDb, t);
        for (let i = 0; i < list.length; i++) {
          const raw = list[i];
          if (!raw || !raw.p) continue;
          const k = normPhraseKey(raw.p);
          if (seen.has(k)) continue;
          seen.add(k);
          const entry = {
            p: String(raw.p).trim(),
            m: sanitizeEnglish(raw.m || "") || "everyday phrase",
            role: ROLE_ALIASES[String(raw.role || "").toLowerCase()] || ROLE_ORDER[i % ROLE_ORDER.length],
            line: String(raw.line || raw.p).trim(),
            lang,
            tier: t,
            fromTheme: false,
          };
          if (bucket >= 2 && t === bucket) primaryPool.push(entry);
          else secondaryPool.push(entry);
        }
      }
    }

    // 3. Also include remaining fresh thematic words from other themes in LS_THEMES_DB (80+ word pool!)
    const tdb = getThemesDb();
    const allLangPacks = tdb && tdb.PACKS && tdb.PACKS[lang];
    if (allLangPacks && typeof allLangPacks === "object") {
      for (const pk of Object.values(allLangPacks)) {
        if (!pk || !Array.isArray(pk.chunks)) continue;
        for (const raw of pk.chunks) {
          if (!raw || !raw.p) continue;
          const k = normPhraseKey(raw.p);
          if (seen.has(k)) continue;
          seen.add(k);
          secondaryPool.push({
            p: String(raw.p).trim(),
            m: sanitizeEnglish(raw.m || "") || "everyday phrase",
            role: raw.role || "noun",
            line: String(raw.line || raw.p).trim(),
            lang,
            tier: bucket,
            fromTheme: true,
          });
        }
      }
    }

    if (primaryPool.length === 0 && secondaryPool.length === 0) {
      for (const fb of synthesizeFallbackChunks(lang, seedSpec, heardConcepts)) {
        primaryPool.push(fb);
      }
    }

    // Partition into learning (1-2x only) / freshPrimary / freshSecondary / known (known or 3+x)
    const learningCand = [];
    const freshPrim = [];
    const freshSec = [];
    const knownCand = [];
    const matchedLearn = new Set();

    function classify(c, isPrimary) {
      const k = normPhraseKey(c.p);
      const rec = conceptMap.get(k);
      if (rec && rec.isKnown) {
        knownCand.push({ ...c, source: "known" });
      } else if (rec && rec.isLearning) {
        matchedLearn.add(k);
        learningCand.push({ ...c, source: "learning", heardCount: rec.count });
      } else if (isPrimary) {
        freshPrim.push({ ...c, source: "fresh" });
      } else {
        freshSec.push({ ...c, source: "fresh" });
      }
    }

    for (const c of primaryPool) classify(c, true);
    for (const c of secondaryPool) classify(c, false);

    // Also include custom learning concepts (1-2x only) if they have English meanings
    for (const rec of learningList) {
      const k = normPhraseKey(rec.phrase);
      if (matchedLearn.has(k) || !rec.meaning) continue;
      learningCand.push({ p: rec.phrase, m: rec.meaning, role: "flow", line: rec.phrase, lang, tier: bucket, source: "learning", heardCount: rec.count });
    }

    const rotLearn = rotateArray(learningCand, seedShift);
    const rotPrim = rotateArray(freshPrim, seedShift);
    const rotSec = rotateArray(freshSec, seedShift);
    const rotKnown = rotateArray(knownCand, seedShift);

    const picked = [];
    const pickedKeys = new Set();
    let reinforcedCount = 0;
    let freshCount = 0;
    let usedKnown = 0;

    function take(pool, kind, limit, skipExcl) {
      let n = 0;
      for (const c of pool) {
        if (picked.length >= desiredCount || n >= limit) break;
        const k = normPhraseKey(c.p);
        if (pickedKeys.has(k)) continue;
        if (skipExcl && excludeSet.has(k)) continue;
        pickedKeys.add(k);
        picked.push(c);
        n++;
        if (kind === "learning") reinforcedCount++;
        else if (kind === "fresh") freshCount++;
        else if (kind === "known") usedKnown++;
      }
      return n;
    }

    // Reinforce 1 still-learning word if available, then fill primarily with today's theme/tier fresh words!
    if (rotLearn.length > 0) take(rotLearn, "learning", 1, true);
    take(rotPrim, "fresh", desiredCount - picked.length, true);
    take(rotSec, "fresh", desiredCount - picked.length, true);
    take(rotPrim, "fresh", desiredCount - picked.length, false);
    take(rotSec, "fresh", desiredCount - picked.length, false);
    take(rotLearn, "learning", desiredCount - picked.length, false);
    if (picked.length < desiredCount) {
      take(rotKnown, "known", desiredCount - picked.length, true);
      take(rotKnown, "known", desiredCount - picked.length, false);
    }

    const skippedKnownCount = Math.max(0, Math.max(knownKeys.size, knownCand.length) - usedKnown);
    return { picked, skippedKnownCount, reinforcedCount, freshCount };
  }

  function slotChunks(picked, count) {
    const safe = Array.isArray(picked) && picked.length ? picked : [
      { p: "Hello", m: "hello", role: "greet", line: "Hello." },
    ];
    const out = [];
    for (let i = 0; i < count; i++) out.push(safe[i % safe.length]);
    return out;
  }

  // ════════════════════════════════════════════════════════════════════════
  // ~10-MINUTE CHILL THEMATIC LESSON COMPILER (3 SEAMLESS PARTS)
  //
  // Tone: Calm, normal-person podcast friend. ZERO infomercial hype.
  //       ZERO exclamation-mark cheerleading. ZERO unexplained words at Band 0/1.
  //
  // Part 1 (stage 0): Intro + 6 Words ("X means Y") + Quick Pattern Tip (~3.5 min)
  // Part 2 (stage 1): Natural Pivot into Real-World Scenario (~3.5 min)
  // Part 3 (stage 2): Relaxed Recall, Fresh Combos & Flow (~3.5 min)
  // ════════════════════════════════════════════════════════════════════════

  const OPENERS = [
    (lead) => `Alright, let's get started. Today we're going to spend about ten minutes on ${lead}, plus a quick bit of how sentences fit together. Once those words feel comfortable, we'll walk through a real scenario together.`,
    (lead) => `Hey, welcome in. For the next ten minutes or so, we're going to go through a useful handful of ${lead}, touch on one simple pattern, and then put everything to work in a relaxed scenario.`,
    (lead) => `Okay, let's ease into today's session. We're focusing on ${lead}. I'll walk you through what every word means first so nothing feels random, and then we'll bring them all into a real conversation.`,
    (lead) => `Let's get right into it. Today's focus is ${lead}. We'll take a few minutes to unpack six solid words and a quick pattern, and then we'll step into an everyday scenario using those exact pieces.`,
  ];

  function defaultPatternTip(lang) {
    if (/^zh/i.test(lang)) return "Quick little pattern here: Mandarin words do not change endings for who is speaking or for past and present. You just stack the words cleanly in order.";
    if (/^es/i.test(lang)) return "Quick little pattern here: Spanish puts a short 'the' right in front of most things, and you can pair two short chunks back to back without overthinking the sentence.";
    if (/^sv/i.test(lang)) return "Quick little pattern here: Swedish words stay the same no matter who is speaking, so once you know a chunk, you can drop it straight into conversation.";
    if (/^ja/i.test(lang)) return "Quick little pattern here: Japanese usually leaves out 'I' when it is obvious and drops the action or feeling right at the end.";
    if (/^ko/i.test(lang)) return "Quick little pattern here: Korean drops the main action or reaction at the end of the thought, which makes short everyday replies super clean.";
    return "Quick little pattern here: you do not need long textbook sentences to sound natural. Pairing two short, clear chunks carries most everyday moments.";
  }

  function compileLessonPart(theme, pack, lang, picked, band, stage, sessionSeed) {
    const [c0, c1, c2, c3, c4, c5] = slotChunks(picked, 6);
    const p = [c0, c1, c2, c3, c4, c5].map((c) => soloTarget(lang, c));
    const m = [c0, c1, c2, c3, c4, c5].map((c) => enGloss(c, false));
    const raw = [c0, c1, c2, c3, c4, c5];
    const tip = sanitizeEnglish((pack && pack.tip) || defaultPatternTip(lang));
    const isBeginner = Number(band) <= 1;
    const isB1Plus = Number(band) >= 3;
    const seed = Math.abs(Number(sessionSeed) || 0);

    const spans = [];
    const sayEn = (txt) => spans.push(["en", sanitizeEnglish(txt)]);
    const sayTg = (txt) => spans.push([lang, txt]);

    // Helper: at Band 0/1 strictly emit ONLY anchored chunks or 2-chunk combos (ZERO mystery words!).
    // At Band 2+, allow the chunk's authentic full .line utterance once anchored.
    const sayNatural = (idx, partnerIdx) => {
      if (isBeginner) {
        if (partnerIdx !== undefined && partnerIdx !== null) {
          sayTg(joinTargetPair(lang, raw[idx].p, raw[partnerIdx].p));
        } else {
          sayTg(p[idx]);
        }
        return;
      }
      const lA = raw[idx].line || raw[idx].p;
      if (partnerIdx !== undefined && partnerIdx !== null) {
        const lB = raw[partnerIdx].line || raw[partnerIdx].p;
        if (lA.toLowerCase() !== raw[idx].p.toLowerCase()) {
          sayTg(joinTargetSentences(lang, lA, raw[partnerIdx].p));
        } else {
          sayTg(joinTargetPair(lang, raw[idx].p, raw[partnerIdx].p));
        }
      } else {
        sayTg(ensureSentencePunct(lang, lA));
      }
    };

    // ======================================================================
    // PART 1 (stage 0): INTRO, VOCAB ("X means Y") & QUICK PATTERN (~3.5 min)
    // ======================================================================
    if (stage === 0) {
      const openerFn = OPENERS[seed % OPENERS.length];
      sayEn(openerFn(theme.introLead));

      // Cluster 1: Words 1, 2, 3 (each clearly translated before & after)
      sayEn(`So to start, let's look at the word for "${m[0]}."`);
      sayTg(p[0]);
      sayEn(`That means "${m[0]}." Hear it one more time.`);
      sayTg(p[0]);

      sayEn(`Next up, right next to "${m[0]}", we have "${m[1]}."`);
      sayTg(p[1]);
      sayEn(`That's "${m[1]}." Let's hear "${m[1]}" once more.`);
      sayTg(p[1]);

      sayEn(`And the third piece in this first group is "${m[2]}."`);
      sayTg(p[2]);
      sayEn(`Again, that means "${m[2]}."`);
      sayTg(p[2]);

      // Quick recap of Cluster 1
      sayEn(`Let's pause for a second and hear those first three back to back so they stay clear. First, "${m[0]}".`);
      sayTg(p[0]);
      sayEn(`Second, "${m[1]}".`);
      sayTg(p[1]);
      sayEn(`And third, "${m[2]}".`);
      sayTg(p[2]);

      // Quick chill grammar / pattern note right in the middle
      sayEn(`${tip} So even with just the words we have right now, you can already put "${m[0]}" and "${m[1]}" right together.`);
      sayTg(joinTargetPair(lang, raw[0].p, raw[1].p));
      sayEn(`Easy enough, right? That's literally "${m[0]}, ${m[1]}".`);

      // Cluster 2: Words 4, 5, 6 (clearly translated before & after)
      sayEn(`Now let's grab three more useful pieces to round out today's set. Number four means "${m[3]}."`);
      sayTg(p[3]);
      sayEn(`That means "${m[3]}." One more time.`);
      sayTg(p[3]);

      sayEn(`Number five is "${m[4]}."`);
      sayTg(p[4]);
      sayEn(`Right, "${m[4]}." Hear it again.`);
      sayTg(p[4]);

      sayEn(`And number six, the last new one for today, means "${m[5]}."`);
      sayTg(p[5]);
      sayEn(`That's "${m[5]}." Once more so it settles.`);
      sayTg(p[5]);

      // Put Cluster 2 together + quick pattern link
      sayEn(`Now listen to how cleanly "${m[3]}" and "${m[4]}" sit next to each other.`);
      sayTg(joinTargetPair(lang, raw[3].p, raw[4].p));
      sayEn(`And "${m[4]}" paired with "${m[5]}".`);
      sayTg(joinTargetPair(lang, raw[4].p, raw[5].p));

      // Calm full-6 walkthrough before transitioning to Part 2 Scenario
      sayEn(`Before we jump into our scenario, let's do one relaxed pass through all six words with their meanings right beside them. One: "${m[0]}".`);
      sayTg(p[0]);
      sayEn(`Two: "${m[1]}".`);
      sayTg(p[1]);
      sayEn(`Three: "${m[2]}".`);
      sayTg(p[2]);
      sayEn(`Four: "${m[3]}".`);
      sayTg(p[3]);
      sayEn(`Five: "${m[4]}".`);
      sayTg(p[4]);
      sayEn(`Six: "${m[5]}".`);
      sayTg(p[5]);
      sayEn(`And one smooth pair using the start and end of today's set -- "${m[0]}, ${m[5]}".`);
      sayTg(joinTargetPair(lang, raw[0].p, raw[5].p));
      sayEn(`Alright, you know all six pieces now. Next up, let's make it interesting and walk through a real scenario together using these exact words.`);
      return spans;
    }

    // ======================================================================
    // PART 2 (stage 1): WALKTHROUGH SCENARIO (~3.5 min)
    // Natural pivot AFTER vocab is clear. Strict comprehensible input at Band 0/1!
    // ======================================================================
    if (stage === 1) {
      sayEn(`Okay, now that those six words are sitting comfortably in your ear, let's walk through a real scenario together. Imagine ${theme.scenarioPivot}.`);
      sayEn(`First thing that comes up right when you arrive ${theme.scenarioPlace} is "${m[0]}". Listen.`);
      sayNatural(0);
      sayEn(`You point right toward "${m[1]}" too -- "${m[0]}, ${m[1]}".`);
      sayNatural(0, 1);

      sayEn(`A moment later, "${m[2]}" enters the picture. Remember that means "${m[2]}".`);
      sayNatural(2);
      sayEn(`Put that right alongside "${m[1]}" -- "${m[1]}, ${m[2]}".`);
      sayNatural(1, 2);

      sayEn(`Now someone turns to you and brings up "${m[3]}". Hear how natural it sounds in the middle of the moment.`);
      sayNatural(3);
      sayEn(`Right, "${m[3]}". And you tie it straight to "${m[0]}" -- "${m[3]}, ${m[0]}".`);
      sayNatural(3, 0);

      sayEn(`Stay with the scene ${theme.scenarioPlace}. Now you react with "${m[4]}".`);
      sayNatural(4);
      sayEn(`Notice how easy it is to link "${m[4]}" and "${m[5]}" right together -- "${m[4]}, ${m[5]}".`);
      sayNatural(4, 5);

      sayEn(`Let's replay that little exchange without stopping to translate before each piece, and I'll confirm right after. First:`);
      sayNatural(0, 1);
      sayEn(`That was "${m[0]}, ${m[1]}". Next turn:`);
      sayNatural(2, 3);
      sayEn(`That was "${m[2]}, ${m[3]}". And the reply:`);
      sayNatural(4, 5);
      sayEn(`That was "${m[4]}, ${m[5]}".`);

      sayEn(`Now imagine the scene moves along a few minutes later ${theme.scenarioPlace}. You bring up "${m[0]}" and "${m[2]}" together.`);
      sayNatural(0, 2);
      sayEn(`And add "${m[5]}" right onto the end -- "${m[2]}, ${m[5]}".`);
      sayNatural(2, 5);

      sayEn(`Let's hear how "${m[3]}" connects with "${m[4]}" in the same conversation.`);
      sayNatural(3, 4);
      sayEn(`Right, "${m[3]}, ${m[4]}". And one more pass on "${m[1]}" with "${m[5]}".`);
      sayNatural(1, 5);

      sayEn(`Now let's run the whole mini-scenario cleanly from top to bottom -- just listen and notice how much you understand automatically.`);
      sayNatural(0);
      sayNatural(0, 1);
      sayNatural(2, 3);
      sayNatural(4, 5);
      sayEn(`That whole stretch was just your six words from today -- "${m[0]}", "${m[1]}", "${m[2]}", "${m[3]}", "${m[4]}", and "${m[5]}". In this last part, we'll mix them around and lock them in.`);
      return spans;
    }

    // ======================================================================
    // PART 3 (stage 2): FLOW, RECALL & LOCK-IN (~3.5 min)
    // Band 0/1: relaxed recall + fresh combos (still 100% comprehensible!)
    // Band 2: ~15-20% EN touchpoints; Band 3+: pure target flow!
    // ======================================================================
    if (isB1Plus) {
      // B1+ Stage 2: pure target conversational immersion on today's 6 anchored words!
      const flowPairs = [
        [0, 1], [2, 3], [4, 5], [0, 2], [1, 3],
        [2, 4], [3, 5], [4, 0], [5, 1], [0, 3],
        [1, 4], [2, 5], [3, 0], [4, 1], [5, 2],
        [0, 5], [1, 2], [3, 4], [2, 0], [5, 4],
      ];
      for (let i = 0; i < flowPairs.length; i++) {
        const [a, b] = flowPairs[i];
        sayNatural(a, b);
        sayNatural(b);
      }
      return spans;
    }

    if (Number(band) === 2) {
      sayEn(`Last stretch ${theme.scenarioPlace}. Same six words, much less English now -- just relax and follow the rhythm.`);
      const flowPairs = [
        [0, 1], [2, 3], [4, 5], [0, 2], [1, 3],
        [2, 4], [3, 5], [4, 0], [5, 1], [0, 3],
        [1, 4], [2, 5], [3, 0], [4, 1], [5, 2],
      ];
      for (let i = 0; i < flowPairs.length; i++) {
        const [a, b] = flowPairs[i];
        if (i === 3 || i === 7 || i === 11 || i === 14) {
          sayEn(`Catch "${m[a]}" and "${m[b]}" right here.`);
        }
        sayNatural(a, b);
        sayNatural(b);
      }
      sayEn(`Solid work today. Whenever you're ready, we'll roll straight into a fresh topic next.`);
      return spans;
    }

    // Band 0 & Band 1 Part 3: Calm active recall + fresh combos (ZERO unexplained words!)
    sayEn(`Okay, last few minutes of today's lesson. Let's do a super relaxed ear check on our six words, mix them into a few fresh pairs, and let them settle in.`);

    // Reverse ear checks: target first -> pause -> confirm English meaning
    sayEn(`I'll say one first and give you a beat to feel what it means. Ready?`);
    sayTg(p[0]);
    sayEn(`That was "${m[0]}." Next one:`);
    sayTg(p[3]);
    sayEn(`That means "${m[3]}." How about this one?`);
    sayTg(p[1]);
    sayEn(`That's "${m[1]}." Next:`);
    sayTg(p[4]);
    sayEn(`Right, "${m[4]}." Two more:`);
    sayTg(p[2]);
    sayEn(`That was "${m[2]}." And last one:`);
    sayTg(p[5]);
    sayEn(`That's "${m[5]}."`);

    // Forward recall: English first -> pause -> target
    sayEn(`Now let's flip it -- I'll give you the English first, and see if the sound pops into your head right before I say it. First, "${m[1]}".`);
    sayTg(p[1]);
    sayEn(`Next, "${m[4]}".`);
    sayTg(p[4]);
    sayEn(`How about "${m[0]}"?`);
    sayTg(p[0]);
    sayEn(`And "${m[5]}"?`);
    sayTg(p[5]);
    sayEn(`How about "${m[2]}"?`);
    sayTg(p[2]);
    sayEn(`And "${m[3]}"?`);
    sayTg(p[3]);

    // Fresh playful combinations of today's exact 6 words
    sayEn(`Now just sit back and listen to a few fresh combinations of those exact same words -- zero new vocabulary.`);
    sayTg(joinTargetPair(lang, raw[0].p, raw[3].p));
    sayEn(`"${m[0]}, ${m[3]}".`);
    sayTg(joinTargetPair(lang, raw[1].p, raw[4].p));
    sayEn(`"${m[1]}, ${m[4]}".`);
    sayTg(joinTargetPair(lang, raw[2].p, raw[5].p));
    sayEn(`"${m[2]}, ${m[5]}".`);
    sayTg(joinTargetPair(lang, raw[0].p, raw[4].p));
    sayTg(joinTargetPair(lang, raw[3].p, raw[5].p));
    sayEn(`That was "${m[0]}, ${m[4]}" followed by "${m[3]}, ${m[5]}".`);

    // Calm final sweep of all 6
    sayEn(`One last clean run through all six words from today -- "${m[0]}", "${m[1]}", "${m[2]}", "${m[3]}", "${m[4]}", "${m[5]}".`);
    for (let i = 0; i < 6; i++) sayTg(p[i]);
    sayEn(`That's a wrap on ${theme.title.toLowerCase()}. Next lesson will pull up a completely fresh topic automatically.`);
    return spans;
  }

  // ════════════════════════════════════════════════════════════════════════
  // MAIN ENTRYPOINT (compileLesson / compileChapter)
  // ════════════════════════════════════════════════════════════════════════

  function buildWhySummary(opts) {
    const { theme, skippedKnown, reinforced, fresh, startIdx } = opts;
    const parts = [];
    if (skippedKnown > 0) parts.push(`Skipped ${skippedKnown} known`);
    if (reinforced > 0) parts.push(`${reinforced} review`);
    if (fresh > 0) parts.push(`${fresh} fresh words`);
    if (!parts.length) parts.push(`${theme.shortDesc}`);
    parts.push("~10 min");
    if (Number(startIdx) <= 1) return `${theme.shortDesc} · ${parts.join(" · ")}`;
    return parts.join(" · ");
  }

  function compileChapter(opts) {
    const cfg = opts || {};
    const lang = cfg.lang || "es-AR";
    const langLabel = cfg.langLabel || (cfg.seedSpec && cfg.seedSpec.label) || lang;
    const startIdx = Math.max(0, Math.min(6, Number(cfg.startIdx) || 0));
    const goalIdx = Math.max(startIdx, Math.min(6, Number(cfg.goalIdx ?? startIdx) || startIdx));
    const secondLangRaw = cfg.secondLang && cfg.secondLang !== "none" && cfg.secondLang !== lang ? cfg.secondLang : "none";
    const secondActive = secondLangRaw !== "none";
    const secondLabel = secondActive ? (cfg.secondLabel || (cfg.secondSeedSpec && cfg.secondSeedSpec.label) || secondLangRaw) : "";
    const heardConcepts = cfg.heardConcepts && typeof cfg.heardConcepts === "object" ? cfg.heardConcepts : {};
    const chapterNum = Math.max(1, Number(cfg.chapterNum) || 1);
    const sessionSeed = Number.isFinite(Number(cfg.sessionSeed)) ? Number(cfg.sessionSeed) : Math.floor(Date.now() / 1000);
    const recentThemeIds = Array.isArray(cfg.recentThemeIds) ? cfg.recentThemeIds : [];

    // 3-Language (Second Target) requires Live AI
    if (secondActive) {
      return {
        id: `live-ai-req-${lang}+${secondLangRaw}-b${startIdx}`,
        num: chapterNum,
        minProf: startIdx,
        bandProf: startIdx,
        goalProf: goalIdx,
        requiresLiveAi: true,
        dualPair: `${lang}|${secondLangRaw}`,
        title: `3-Language Mode · Live AI Required`,
        why: `3-language mode (${langLabel} + ${secondLabel}) requires an OpenRouter or OpenAI key in Advanced`,
        subtitle: `Connect an AI key for live 3-language sessions, or switch to 2-language mode`,
        tracks: [],
      };
    }

    const { theme, pack } = pickThemeForSession(lang, sessionSeed + chapterNum - 1, recentThemeIds, heardConcepts);

    const pick1 = pickChunksForUser({
      lang,
      startIdx,
      heardConcepts,
      chapterNum,
      sessionSeed,
      themePack: pack,
      seedSpec: cfg.seedSpec || null,
      maxChunks: 6,
    });

    const levels = {
      0: compileLessonPart(theme, pack, lang, pick1.picked, startIdx, 0, sessionSeed),
      1: compileLessonPart(theme, pack, lang, pick1.picked, startIdx, 1, sessionSeed),
      2: compileLessonPart(theme, pack, lang, pick1.picked, startIdx, 2, sessionSeed),
    };

    const vocab = pick1.picked.map((c) => c.p).join(" · ");
    const tracks = [{
      id: `${chapterNum}-1`,
      title: theme.title,
      focus: vocab,
      vocab,
      chunks: pick1.picked.map((c) => ({ p: c.p, m: c.m, lang: c.lang || lang })),
      levels,
    }];

    const why = buildWhySummary({
      theme,
      skippedKnown: pick1.skippedKnownCount,
      reinforced: pick1.reinforcedCount,
      fresh: pick1.freshCount,
      startIdx,
    });

    return {
      id: `lesson-${lang}-b${startIdx}-${theme.id}-${(sessionSeed % 100000).toString(36)}`,
      num: chapterNum,
      themeId: theme.id,
      minProf: startIdx,
      bandProf: startIdx,
      goalProf: goalIdx,
      isScaffold: true,
      title: theme.title,
      why,
      subtitle: theme.shortDesc,
      tracks,
    };
  }

  const api = {
    compileChapter,
    compileLesson: compileChapter,
    compileLessonPart,
    pickChunksForUser,
    SCENES: FALLBACK_THEMES,
  };

  if (root && typeof root === "object") root.LS_SCAFFOLD_ENGINE = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
