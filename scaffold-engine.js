// Language Stream — Live Companion Beat Compiler (v32 — "Fix It For Good")
// Zero-dependency browser/Node module exporting:
//   window.LS_SCAFFOLD_ENGINE = {
//     compileCompanionBeat, compileChapter, compileLesson,
//     pickChunksForUser, pickThemeForSession, pickKnownOpenerPhrases,
//     formatMomentPhrase, normPhraseKey, SCENES
//   }
//
// Core Design (v32):
//   1. CLAUSE-BOUNDARY VOICE SWITCHES (~10-16 clean turns/beat):
//      Every English span is a complete natural clause/sentence ending cleanly
//      before a target span; every target span is a crisp phrase or full sentence.
//      ZERO mid-clause 1-word switches ("and", "or"), ZERO dangling trailing commas,
//      ZERO flashcard echoes, ZERO ping-pong parallel translation, ZERO grammar lectures.
//   2. TRUE 0-TO-FLUENT TARGET-LANGUAGE IMMERSION SCALING:
//      - Band 0 (Day-1 Beginner): ~18-32% Target, 100% comprehensible (0 unexplained words)
//      - Band 1 (A1 Elementary):  ~30-46% Target, 100% comprehensible (0 unexplained words)
//      - Band 2 (A2 Bilingual):   ~45-62% Target, authentic .line sentences + light framing
//      - Band 3+ (B1-C2 Fluent):  ~75-92% Target, flowing multi-sentence native stream
//   3. CANONICAL ACCENT-STRIPPING VOCAB FIREWALL & DUAL KEY PARSING:
//      normPhraseKey() strips Unicode diacritics (NFD) and punctuation, and parses
//      both "|" ("es-AR|un cafe") and "::" ("es-AR::un cafe") keys seamlessly.
//   4. IDIOMATIC TARGET-FIRST OPENERS (ZERO WORD-SALAD, ZERO TRANQUI-LOCKING):
//      Rotates deterministically across conversational/social known phrases using
//      (seed + beatNum * 7), attaching at most 1 conversational phrase cleanly.
//   5. REAL SIMPLER STEP-DOWN (cfg.simplerFromBeat) & ACTIVITY-AWARE THEMES:
//      Keeps the exact same chunks/theme when stepping down, with natural grammar
//      for any customNote ("walking the dog", "at the cafe", "coffee shop", "I just woke up").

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

  // ════════════════════════════════════════════════════════════════════════
  // PURE ASCII, NORMALIZATION & TARGET FORMATTING UTILITIES
  // ════════════════════════════════════════════════════════════════════════

  function toPureAscii(str) {
    if (!str) return "";
    return String(str)
      .replace(/[\u2014\u2013\u2212]/g, ", ")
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
    return toPureAscii(str)
      .replace(/\bto\s+to\b/gi, "to")
      .replace(/\s+([,.;:!?])/g, "$1")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  // Canonical accent-stripping & punctuation-stripping key normalizer
  function normPhraseKey(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .normalize("NFC")
      .toLowerCase()
      .replace(/[—–\-]+/g, " ")
      .replace(/[¿¡?!.,;:'"“”‘’()…。？！，、；：،।]+/gu, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Parse heardConcepts entries keyed with EITHER "|" or "::"
  function parseConceptEntry(rawKey, val) {
    if (!val || typeof val !== "object") return null;
    const keyStr = String(rawKey || "");
    let keyLang = "";
    let keyPhrase = keyStr;
    const pipeIdx = keyStr.indexOf("|");
    const colonIdx = keyStr.indexOf("::");
    if (pipeIdx >= 0 && (colonIdx < 0 || pipeIdx < colonIdx)) {
      keyLang = keyStr.slice(0, pipeIdx).trim();
      keyPhrase = keyStr.slice(pipeIdx + 1).trim();
    } else if (colonIdx >= 0) {
      keyLang = keyStr.slice(0, colonIdx).trim();
      keyPhrase = keyStr.slice(colonIdx + 2).trim();
    }
    const cLang = String(val.lang || keyLang || "").trim();
    const phrase = String(val.phrase || keyPhrase || "").trim();
    if (!cLang || !phrase) return null;
    return { lang: cLang, phrase };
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
  function isCompactScript(lang) { return /^(zh|ja|ko)/i.test(String(lang || "")); }
  function isArabic(lang) { return /^ar/i.test(String(lang || "")); }
  function isHindi(lang) { return /^hi/i.test(String(lang || "")); }
  function isSpanish(lang) { return /^es/i.test(String(lang || "")); }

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
    if (!s || isCjk(lang) || isArabic(lang) || isHindi(lang) || /^ko/i.test(String(lang || ""))) return s;
    if (/^[¡¿]/.test(s)) return s;
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function soloTarget(lang, chunk) {
    const raw = typeof chunk === "string" ? chunk : (chunk && chunk.p ? chunk.p : "");
    return ensureSentencePunct(lang, capFirstTarget(lang, raw));
  }

  function joinTargetPair(lang, a, b) {
    const left = capFirstTarget(lang, String(a || "").trim());
    const right = String(b || "").trim();
    if (!left) return ensureSentencePunct(lang, right);
    if (!right) return ensureSentencePunct(lang, left);
    if (normPhraseKey(left) === normPhraseKey(right)) return ensureSentencePunct(lang, left);
    if (/[!?！？]$/u.test(left)) {
      const pRight = ensureSentencePunct(lang, capFirstTarget(lang, right));
      return isCjk(lang) ? `${left}${pRight}` : `${left} ${pRight}`;
    }
    const cleanLeft = stripEndPunct(left);
    if (/^[¿¡]/.test(right)) {
      const pLeft = ensureSentencePunct(lang, cleanLeft);
      const pRight = ensureSentencePunct(lang, right);
      return `${pLeft} ${pRight}`;
    }
    if (isCjk(lang)) return ensureSentencePunct(lang, `${cleanLeft}，${right}`);
    if (isArabic(lang)) return ensureSentencePunct(lang, `${cleanLeft}، ${right}`);
    return ensureSentencePunct(lang, `${cleanLeft}, ${right}`);
  }

  function joinTargetSentences(lang, a, b) {
    const left = String(a || "").trim();
    const right = String(b || "").trim();
    if (!left) return ensureSentencePunct(lang, right);
    if (!right) return ensureSentencePunct(lang, left);
    if (normPhraseKey(left) === normPhraseKey(right)) return ensureSentencePunct(lang, left);
    const pLeft = ensureSentencePunct(lang, capFirstTarget(lang, left));
    const pRight = ensureSentencePunct(lang, capFirstTarget(lang, right));
    return isCjk(lang) ? `${pLeft}${pRight}` : `${pLeft} ${pRight}`;
  }

  function joinTargetGroup(lang, phrases) {
    const items = (Array.isArray(phrases) ? phrases : []).map((s) => String(s || "").trim()).filter(Boolean);
    if (!items.length) return "";
    let acc = capFirstTarget(lang, items[0]);
    for (let i = 1; i < items.length; i++) {
      const next = items[i];
      if (normPhraseKey(acc) === normPhraseKey(next)) continue;
      if (/[!?！？]$/u.test(acc) || /^[¿¡]/.test(next)) {
        acc = joinTargetSentences(lang, acc, next);
      } else {
        const cleanAcc = stripEndPunct(acc);
        if (isCjk(lang)) acc = `${cleanAcc}，${next}`;
        else if (isArabic(lang)) acc = `${cleanAcc}، ${next}`;
        else acc = `${cleanAcc}, ${next}`;
      }
    }
    return ensureSentencePunct(lang, acc);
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

  function indexHeardConceptsForLang(heardConcepts, lang) {
    const map = new Map();
    const knownKeys = new Set();
    const learningList = [];
    if (!heardConcepts || typeof heardConcepts !== "object") {
      return { map, knownKeys, learningList };
    }
    for (const [rawKey, val] of Object.entries(heardConcepts)) {
      const parsed = parseConceptEntry(rawKey, val);
      if (!parsed || parsed.lang !== lang) continue;
      const normKey = normPhraseKey(parsed.phrase);
      if (!normKey) continue;
      const count = Number(val.count || 0);
      const isKnown = val.status === "known" || count >= 3;
      const isLearning = !isKnown && count >= 1 && count <= 2;
      const prev = map.get(normKey);
      const mergedKnown = Boolean((prev && prev.isKnown) || isKnown);
      const mergedCount = Math.max(prev ? prev.count : 0, count);
      const mergedLearning = !mergedKnown && (Boolean(prev && prev.isLearning) || isLearning);
      const record = {
        phrase: (prev && prev.phrase && prev.phrase.length >= parsed.phrase.length) ? prev.phrase : parsed.phrase,
        meaning: sanitizeEnglish(val.meaning || (prev && prev.meaning) || ""),
        count: mergedCount,
        isKnown: mergedKnown,
        isLearning: mergedLearning,
      };
      map.set(normKey, record);
      if (mergedKnown) knownKeys.add(normKey);
    }
    for (const rec of map.values()) {
      if (rec.isLearning && !rec.isKnown) learningList.push(rec);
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
      id: "cafe-work",
      title: "Cafe & Focus",
      shortDesc: "coffee breaks, laptops & easy focus",
      introLead: "words around coffee breaks, cozy spots, and getting into a rhythm",
      scenarioPivot: "you are settled in with a warm drink and taking a relaxed pause",
      scenarioPlace: "at a neighborhood cafe",
    },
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
    {
      id: "weather-outdoors",
      title: "Weather & Walking Outside",
      shortDesc: "sun, rain, temperature & outdoor strolls",
      introLead: "talking about the weather, stepping outside, and commenting on the day",
      scenarioPivot: "you step outside for a walk, check the sky, and trade easy lines along the park",
      scenarioPlace: "out on a walk",
    },
    {
      id: "daily-rhythm",
      title: "Daily Rhythm",
      shortDesc: "daily rhythm, mood & everyday pace",
      introLead: "your everyday rhythm from morning coffee to winding down at night",
      scenarioPivot: "you are chatting about how your day went and what feels good tonight",
      scenarioPlace: "moving through the day",
    },
    {
      id: "evening-home",
      title: "Evening & Home",
      shortDesc: "cooking dinner, relaxing & winding down",
      introLead: "cozy evening moments, making dinner, and unwinding at home",
      scenarioPivot: "you are home for the evening, taking things slow after the day",
      scenarioPlace: "winding down at home",
    },
  ];

  const ACTIVITY_THEME_PREFS = {
    coffee: ["cafe-work", "food-market", "daily-rhythm"],
    working: ["cafe-work", "daily-rhythm", "friends-plans"],
    walking: ["weather-outdoors", "around-town", "sea-travel"],
    commuting: ["around-town", "daily-rhythm", "weather-outdoors"],
    cooking: ["evening-home", "food-market", "daily-rhythm"],
    winding: ["evening-home", "daily-rhythm", "friends-plans"],
    winding_down: ["evening-home", "daily-rhythm", "friends-plans"],
  };

  function inferActivityKey(worldContext) {
    const act = String((worldContext && worldContext.activity) || "auto").toLowerCase().trim();
    if (ACTIVITY_THEME_PREFS[act]) return act;
    const note = String((worldContext && worldContext.customNote) || "").toLowerCase();
    if (!note) return "";
    if (/\b(coffee|cafe|espresso|latte|matcha|tea)\b/.test(note)) return "coffee";
    if (/\b(walk|walking|dog|park|rain|outside|stroll|run|jog|hike)\b/.test(note)) return "walking";
    if (/\b(train|bus|subway|commut|driv|traffic|airport|flight)\b/.test(note)) return "commuting";
    if (/\b(cook|cooking|dinner|kitchen|lunch|breakfast|baking)\b/.test(note)) return "cooking";
    if (/\b(work|working|desk|laptop|office|study|coding)\b/.test(note)) return "working";
    if (/\b(bed|sleep|wind|relax|couch|evening|night|woke up)\b/.test(note)) return "winding";
    return "";
  }

  function pickThemeForSession(lang, sessionSeed, recentThemeIds, heardConcepts, worldContext) {
    const tdb = getThemesDb();
    const allThemes = (tdb && Array.isArray(tdb.THEMES) && tdb.THEMES.length) ? tdb.THEMES : FALLBACK_THEMES;
    const langPacks = tdb && tdb.PACKS && tdb.PACKS[lang];
    const recent = Array.isArray(recentThemeIds) ? recentThemeIds : [];
    const recentSet = new Set(recent.slice(0, Math.max(0, allThemes.length - 1)));
    const { map: conceptMap } = indexHeardConceptsForLang(heardConcepts, lang);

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
    const highFresh = basePool.filter((t) => freshCountForTheme(t) >= 4);
    const pool = highFresh.length
      ? highFresh
      : basePool.slice().sort((a, b) => freshCountForTheme(b) - freshCountForTheme(a)).slice(0, 3);

    const actKey = inferActivityKey(worldContext);
    const prefs = actKey ? ACTIVITY_THEME_PREFS[actKey] : null;
    let chosenPool = pool;
    if (prefs && prefs.length) {
      const preferred = [];
      for (const prefId of prefs) {
        const match = pool.find((t) => t.id === prefId);
        if (match) preferred.push(match);
      }
      if (preferred.length) chosenPool = preferred;
    }

    const idx = Math.abs(Number(sessionSeed) || 0) % chosenPool.length;
    const theme = chosenPool[idx];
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
      if (!k || seen.has(k)) return;
      seen.add(k);
      out.push({
        p: phrase,
        m: sanitizeEnglish(m) || "everyday phrase",
        role: role || "flow",
        line: String(line || phrase).trim(),
        lang,
        tier: 0,
        source: "seed",
      });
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
        const parsed = parseConceptEntry(k, v);
        if (!parsed || parsed.lang !== lang) continue;
        push(parsed.phrase, v.meaning || "everyday phrase", "flow", parsed.phrase);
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

  // Pick personalized chunks strictly skipping known / 3+ heard chunks (accent-insensitive!)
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

    // Build a quick lookup of authentic .line sentences from LS_LEXICON_DB to enrich theme chunks if needed
    const lexiconLineMap = new Map();
    const langDb = getLexiconForLang(lang);
    if (langDb) {
      for (const t of [0, 1, 2, 3]) {
        for (const raw of extractTierList(langDb, t)) {
          if (raw && raw.p && raw.line && normPhraseKey(raw.line) !== normPhraseKey(raw.p)) {
            lexiconLineMap.set(normPhraseKey(raw.p), String(raw.line).trim());
          }
        }
      }
    }

    // 1. Current theme's cohesive vocabulary
    if (themePack && Array.isArray(themePack.chunks)) {
      for (let i = 0; i < themePack.chunks.length; i++) {
        const raw = themePack.chunks[i];
        if (!raw || !raw.p) continue;
        const k = normPhraseKey(raw.p);
        if (!k || seen.has(k)) continue;
        seen.add(k);
        const enrichedLine = (raw.line && normPhraseKey(raw.line) !== k)
          ? String(raw.line).trim()
          : (lexiconLineMap.get(k) || String(raw.p).trim());
        const entry = {
          p: String(raw.p).trim(),
          m: sanitizeEnglish(raw.m || ""),
          role: raw.role || "noun",
          line: enrichedLine,
          lang,
          tier: bucket,
          fromTheme: true,
        };
        if (bucket <= 1) primaryPool.push(entry);
        else if (normPhraseKey(enrichedLine) !== k) primaryPool.push(entry);
        else secondaryPool.push(entry);
      }
    }

    // 2. Tier-matched chunks from LS_LEXICON_DB
    if (langDb) {
      for (const t of tierSearchOrder(bucket)) {
        const list = extractTierList(langDb, t);
        for (let i = 0; i < list.length; i++) {
          const raw = list[i];
          if (!raw || !raw.p) continue;
          const k = normPhraseKey(raw.p);
          if (!k || seen.has(k)) continue;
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
          if (bucket >= 2 && (t === bucket || t >= 2)) primaryPool.push(entry);
          else secondaryPool.push(entry);
        }
      }
    }

    // 3. Remaining fresh thematic words from other themes in LS_THEMES_DB
    const tdb = getThemesDb();
    const allLangPacks = tdb && tdb.PACKS && tdb.PACKS[lang];
    if (allLangPacks && typeof allLangPacks === "object") {
      for (const pk of Object.values(allLangPacks)) {
        if (!pk || !Array.isArray(pk.chunks)) continue;
        for (const raw of pk.chunks) {
          if (!raw || !raw.p) continue;
          const k = normPhraseKey(raw.p);
          if (!k || seen.has(k)) continue;
          seen.add(k);
          const enrichedLine = (raw.line && normPhraseKey(raw.line) !== k)
            ? String(raw.line).trim()
            : (lexiconLineMap.get(k) || String(raw.p).trim());
          secondaryPool.push({
            p: String(raw.p).trim(),
            m: sanitizeEnglish(raw.m || "") || "everyday phrase",
            role: raw.role || "noun",
            line: enrichedLine,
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

    for (const rec of learningList) {
      const k = normPhraseKey(rec.phrase);
      if (matchedLearn.has(k) || !rec.meaning) continue;
      learningCand.push({
        p: rec.phrase,
        m: rec.meaning,
        role: "flow",
        line: lexiconLineMap.get(k) || rec.phrase,
        lang,
        tier: bucket,
        source: "learning",
        heardCount: rec.count,
      });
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
        if (!k || pickedKeys.has(k)) continue;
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

  function hasDistinctLine(c) {
    if (!c || !c.line || !c.p) return false;
    return normPhraseKey(c.line) !== normPhraseKey(c.p) && String(c.line).trim().length > String(c.p).trim().length + 2;
  }

  // Pick chunks with authentic distinct .line sentences first (for Band 2 & Band 3+)
  function pickRichLineChunks(opts, desiredCount) {
    const res = pickChunksForUser({
      ...opts,
      maxChunks: Math.max(18, desiredCount * 2),
    });
    const withLine = [];
    const withoutLine = [];
    const seen = new Set();
    for (const c of (res.picked || [])) {
      const k = normPhraseKey(c.p);
      if (!k || seen.has(k)) continue;
      seen.add(k);
      if (hasDistinctLine(c)) withLine.push(c);
      else withoutLine.push(c);
    }
    const merged = withLine.concat(withoutLine).slice(0, desiredCount);
    return { ...res, picked: merged };
  }

  function slotChunks(picked, count) {
    const safe = Array.isArray(picked) && picked.length
      ? picked
      : [{ p: "Hello", m: "hello", role: "greet", line: "Hello.", source: "seed" }];
    const out = [];
    for (let i = 0; i < count; i++) out.push(safe[i % safe.length]);
    return out;
  }

  // ════════════════════════════════════════════════════════════════════════
  // MOMENT GRAMMAR & TIME-OF-DAY GREETINGS + CONVERSATIONAL KNOWN OPENERS
  // ════════════════════════════════════════════════════════════════════════

  function activityPhrase(activity, timeOfDay) {
    switch (String(activity || "auto").toLowerCase()) {
      case "coffee": return "easing in with coffee";
      case "walking": return "out for a walk";
      case "commuting": return "commuting";
      case "cooking": return "in the kitchen cooking";
      case "working": return "taking a quick breather from work";
      case "winding":
      case "winding_down": return "winding down for the day";
      default: {
        const tod = String(timeOfDay || "morning").toLowerCase();
        if (tod.includes("early")) return "easing into the early morning";
        if (tod.includes("morning")) return "getting your morning rolling";
        if (tod.includes("midday")) return "moving through the middle of the day";
        if (tod.includes("afternoon")) return "moving through the afternoon";
        if (tod.includes("evening")) return "settling into the evening";
        return "taking it easy late tonight";
      }
    }
  }

  function formatMomentPhrase(world) {
    const w = world || {};
    const custom = sanitizeEnglish(w.customNote || "").replace(/[.!?]+$/, "").trim();
    if (custom) {
      const nonGerundIng = /^(morning|evening|thing|spring|something|nothing|everything|anything|building|meeting|wedding|ceiling|ring|king|wing|string|bring)\b/i;
      if (!nonGerundIng.test(custom) && /^[a-z]{2,}ing\b/i.test(custom)) {
        return `while you're ${custom}`;
      }
      if (/^(at|in|on|by|near)\s+/i.test(custom)) {
        return `while you're ${custom}`;
      }
      return `with ${custom} going on`;
    }
    const act = String(w.activity || "auto").toLowerCase();
    switch (act) {
      case "coffee": return "while you're easing in with coffee";
      case "walking": return "while you're out for a walk";
      case "commuting": return "while you're commuting";
      case "cooking": return "while you're in the kitchen cooking";
      case "working": return "while you're taking a quick breather from work";
      case "winding":
      case "winding_down": return "while you're winding down for the day";
      default: {
        const tod = String(w.timeOfDay || "morning").toLowerCase();
        if (tod.includes("early")) return "while you're easing into the early morning";
        if (tod.includes("morning")) return "while you're getting your morning rolling";
        if (tod.includes("midday")) return "right in the middle of the day";
        if (tod.includes("afternoon")) return "while you're moving through the afternoon";
        if (tod.includes("evening")) return "while you're settling into the evening";
        return "while you're taking it easy late tonight";
      }
    }
  }

  const TIME_GREETINGS = {
    "es-AR": {
      morning: { p: "¡Buen día!", m: "good morning" },
      day: { p: "¡Buenas!", m: "hey there" },
      evening: { p: "¡Buenas noches!", m: "good evening" },
    },
    "es-ES": {
      morning: { p: "¡Buenos días!", m: "good morning" },
      day: { p: "¡Hola!", m: "hey there" },
      evening: { p: "¡Buenas noches!", m: "good evening" },
    },
    "es-MX": {
      morning: { p: "¡Buenos días!", m: "good morning" },
      day: { p: "¡Hola!", m: "hey there" },
      evening: { p: "¡Buenas noches!", m: "good evening" },
    },
    "zh-CN": {
      morning: { p: "早上好！", m: "good morning" },
      day: { p: "你好！", m: "hello" },
      evening: { p: "晚上好！", m: "good evening" },
    },
    "zh-HK": {
      morning: { p: "早晨！", m: "good morning" },
      day: { p: "你好！", m: "hello" },
      evening: { p: "你好！", m: "hello" },
    },
    "zh-TW": {
      morning: { p: "早安！", m: "good morning" },
      day: { p: "你好！", m: "hello" },
      evening: { p: "晚安！", m: "good evening" },
    },
    "sv-SE": {
      morning: { p: "God morgon!", m: "good morning" },
      day: { p: "Hej!", m: "hey" },
      evening: { p: "God kväll!", m: "good evening" },
    },
    "fr-FR": {
      morning: { p: "Bonjour !", m: "good morning" },
      day: { p: "Salut !", m: "hey" },
      evening: { p: "Bonsoir !", m: "good evening" },
    },
    "de-DE": {
      morning: { p: "Guten Morgen!", m: "good morning" },
      day: { p: "Hallo!", m: "hey" },
      evening: { p: "Guten Abend!", m: "good evening" },
    },
    "it-IT": {
      morning: { p: "Buongiorno!", m: "good morning" },
      day: { p: "Ciao!", m: "hey" },
      evening: { p: "Buonasera!", m: "good evening" },
    },
    "pt-BR": {
      morning: { p: "Bom dia!", m: "good morning" },
      day: { p: "Oi!", m: "hey" },
      evening: { p: "Boa noite!", m: "good evening" },
    },
    "ja-JP": {
      morning: { p: "おはよう。", m: "good morning" },
      day: { p: "こんにちは。", m: "hello" },
      evening: { p: "こんばんは。", m: "good evening" },
    },
    "ko-KR": {
      morning: { p: "좋은 아침이에요!", m: "good morning" },
      day: { p: "안녕하세요!", m: "hello" },
      evening: { p: "안녕하세요!", m: "hello" },
    },
    "nl-NL": {
      morning: { p: "Goedemorgen!", m: "good morning" },
      day: { p: "Hoi!", m: "hey" },
      evening: { p: "Goedenavond!", m: "good evening" },
    },
    "ru-RU": {
      morning: { p: "Доброе утро!", m: "good morning" },
      day: { p: "Привет!", m: "hey" },
      evening: { p: "Добрый вечер!", m: "good evening" },
    },
    "ar-SA": {
      morning: { p: "صباح الخير!", m: "good morning" },
      day: { p: "أهلاً!", m: "hello" },
      evening: { p: "مساء الخير!", m: "good evening" },
    },
    "hi-IN": {
      morning: { p: "सुप्रभात।", m: "good morning" },
      day: { p: "नमस्ते।", m: "hello" },
      evening: { p: "नमस्ते।", m: "hello" },
    },
    "tr-TR": {
      morning: { p: "Günaydın!", m: "good morning" },
      day: { p: "Merhaba!", m: "hello" },
      evening: { p: "İyi akşamlar!", m: "good evening" },
    },
    "pl-PL": {
      morning: { p: "Dzień dobry!", m: "good morning" },
      day: { p: "Cześć!", m: "hey" },
      evening: { p: "Dobry wieczór!", m: "good evening" },
    },
    "vi-VN": {
      morning: { p: "Chào buổi sáng!", m: "good morning" },
      day: { p: "Chào bạn!", m: "hey" },
      evening: { p: "Chào buổi tối!", m: "good evening" },
    },
    "en-US": {
      morning: { p: "Good morning!", m: "good morning" },
      day: { p: "Hey there!", m: "hey there" },
      evening: { p: "Good evening!", m: "good evening" },
    },
  };

  function greetingForLang(lang, timeOfDay) {
    const tod = String(timeOfDay || "day").toLowerCase();
    const slot = (tod.includes("morning") || tod.includes("early"))
      ? "morning"
      : (tod.includes("evening") || tod.includes("night"))
        ? "evening"
        : "day";
    let entry = TIME_GREETINGS[lang];
    if (!entry) {
      const pref = String(lang || "").split("-")[0].toLowerCase();
      for (const [k, v] of Object.entries(TIME_GREETINGS)) {
        if (k.toLowerCase().startsWith(pref + "-")) {
          entry = v;
          break;
        }
      }
    }
    if (!entry) return { p: "¡Hola!", m: "hey there" };
    return entry[slot] || entry.day;
  }

  // Normalized conversational/social/vibe opener keys (NEVER concrete nouns like el barco / la cuenta!)
  const CONVERSATIONAL_OPENER_KEYS = new Set([
    // Spanish
    "hola", "buen dia", "buenos dias", "buenas", "buenas tardes", "buenas noches",
    "todo bien", "como andas", "como estas", "que tal", "che que haces",
    "tranqui", "dale", "si claro", "no hay drama", "que lindo", "que buen dia",
    "listo", "tal cual", "ojala que si", "que onda", "como va",
    // Chinese
    "你好", "早上好", "早晨", "晚上好", "早安", "最近怎么样", "好久不见",
    "挺好的", "好的", "没关系", "慢慢来", "不错", "现在方便吗", "好耐冇见",
    // Swedish
    "hej", "god morgon", "god kvall", "hur ar laget", "tack", "tack sa mycket",
    "bra", "jattefint", "later bra", "ingen fara", "ja absolut", "inga problem",
    "lange sen", "vad kul", "precis sa",
    // French
    "salut", "bonjour", "bonsoir", "ca va", "merci", "merci beaucoup",
    "oui bien sur", "pas de souci", "ca fait longtemps", "tres bien", "super",
    // German
    "hallo", "guten morgen", "guten abend", "alles gut", "wie gehts", "wie geht es dir",
    "danke", "danke schon", "kein problem", "na klar", "lange nicht gesehen",
    // Italian
    "ciao", "buongiorno", "buonasera", "tutto bene", "come va", "grazie",
    "grazie mille", "nessun problema", "quanto tempo", "che bello",
    // Portuguese
    "oi", "ola", "bom dia", "boa tarde", "boa noite", "tudo bem", "como vai",
    "obrigado", "obrigada", "valeu", "tranquilo", "beleza", "sem problema", "quanto tempo",
    // Japanese
    "こんにちは", "おはよう", "おはようございます", "こんばんは", "元気",
    "ありがとう", "ありがとうございます", "大丈夫", "久しぶり", "いいね",
    // Korean
    "안녕", "안녕하세요", "좋은 아침이에요", "잘 지냈어요", "감사합니다",
    "괜찮아요", "좋아요", "오랜만이에요",
    // Dutch
    "hoi", "goedemorgen", "goedenavond", "alles goed", "hoe gaat het",
    "dank je", "geen probleem", "lang geleden",
    // Russian
    "привет", "доброе утро", "добрый вечер", "как дела", "спасибо",
    "без проблем", "давно не виделись",
    // Turkish
    "merhaba", "gunaydin", "iyi aksamlar", "nasilsin", "tesekkurler",
    "sorun degil", "uzun zaman oldu",
    // Arabic
    "اهلا", "مرحبا", "صباح الخير", "مساء الخير", "كيف حالك", "تمام", "شكرا", "من زمان ما شفتك",
    // Hindi
    "नमस्ते", "सुप्रभात", "कैसे हो", "सब ठीक है", "धन्यवाद", "शुक्रिया", "बहुत दिन बाद",
    // English
    "hey there", "good morning", "good evening", "how is it going", "all good",
    "sounds good", "no worries", "long time no see", "thank you very much",
  ]);

  const SELF_GREETING_KEYS = new Set([
    "hola", "buen dia", "buenos dias", "buenas", "buenas tardes", "buenas noches",
    "你好", "早上好", "早晨", "晚上好", "早安",
    "hej", "god morgon", "god kvall",
    "salut", "bonjour", "bonsoir",
    "hallo", "guten morgen", "guten abend",
    "ciao", "buongiorno", "buonasera",
    "oi", "ola", "bom dia", "boa tarde", "boa noite",
    "こんにちは", "おはよう", "おはようございます", "こんばんは",
    "안녕", "안녕하세요", "좋은 아침이에요",
    "hoi", "goedemorgen", "goedenavond",
    "привет", "доброе утро", "добрый вечер",
    "merhaba", "gunaydin", "iyi aksamlar",
    "اهلا", "مرحبا", "صباح الخير", "مساء الخير",
    "नमस्ते", "सुप्रभात",
    "hey there", "good morning", "good evening",
  ]);

  const OPENER_QUESTION_KEYS = new Set([
    "todo bien", "como andas", "como estas", "que tal", "che que haces", "que onda", "como va",
    "最近怎么样", "现在方便吗", "hur ar laget", "ca va", "wie gehts", "wie geht es dir",
    "tutto bene", "come va", "tudo bem", "como vai", "alles goed", "hoe gaat het",
    "как дела", "nasilsin", "كيف حالك", "कैसे हो", "how is it going",
  ]);

  function buildRoleLookupForLang(lang) {
    const roles = new Map();
    const langDb = getLexiconForLang(lang);
    if (langDb) {
      for (const t of [0, 1, 2, 3]) {
        for (const raw of extractTierList(langDb, t)) {
          if (!raw || !raw.p) continue;
          const k = normPhraseKey(raw.p);
          if (k && !roles.has(k)) roles.set(k, { lexRole: String(raw.role || "").toLowerCase() });
        }
      }
    }
    const tdb = getThemesDb();
    const allPacks = tdb && tdb.PACKS && tdb.PACKS[lang];
    if (allPacks && typeof allPacks === "object") {
      for (const pk of Object.values(allPacks)) {
        if (!pk || !Array.isArray(pk.chunks)) continue;
        for (const raw of pk.chunks) {
          if (!raw || !raw.p) continue;
          const k = normPhraseKey(raw.p);
          const cur = roles.get(k) || {};
          cur.themeRole = String(raw.role || "").toLowerCase();
          roles.set(k, cur);
        }
      }
    }
    return roles;
  }

  function isEligibleConversationalOpener(phrase, normKey, roleMap) {
    if (!normKey || phrase.length > 28) return false;
    if (CONVERSATIONAL_OPENER_KEYS.has(normKey)) return true;
    const info = roleMap.get(normKey);
    if (!info) return false;
    // Reject concrete nouns, ordering lines, farewells, and bare action verbs
    if (info.lexRole === "order" || info.lexRole === "bye") return false;
    if (info.themeRole === "noun" || info.themeRole === "noun2" || info.themeRole === "action" || info.themeRole === "action2") {
      return false;
    }
    return info.lexRole === "greet" || info.lexRole === "react";
  }

  // Deterministically rotate through conversational known/3x+ phrases using (seed + beatNum * 7)
  // NEVER sorts by highest count (eliminates tranqui-locking!) and NEVER picks concrete nouns!
  function pickKnownOpenerPhrases(heardConcepts, lang, seed = 0, beatNum = 0, maxCount = 3) {
    if (!heardConcepts || typeof heardConcepts !== "object") return [];
    const roleMap = buildRoleLookupForLang(lang);
    const { map } = indexHeardConceptsForLang(heardConcepts, lang);
    const candidates = [];
    for (const [normKey, rec] of map.entries()) {
      if (!rec.isKnown) continue;
      if (!isEligibleConversationalOpener(rec.phrase, normKey, roleMap)) continue;
      candidates.push({ key: normKey, phrase: rec.phrase });
    }
    if (!candidates.length) return [];
    // Sort canonically by normalized key (NEVER by count!), then rotate deterministically
    candidates.sort((a, b) => a.key.localeCompare(b.key));
    const shift = Math.abs((Number(seed) || 0) + (Number(beatNum) || 0) * 7);
    const rotated = rotateArray(candidates, shift);
    return rotated.slice(0, Math.max(1, Number(maxCount) || 3)).map((c) => c.phrase);
  }

  function formatKnownOpenerClause(lang, phrase) {
    const clean = String(phrase || "").trim();
    const k = normPhraseKey(clean);
    if (!clean) return "";
    if (OPENER_QUESTION_KEYS.has(k) || /[?？]$/.test(clean) || /^¿/.test(clean)) {
      const bare = stripEndPunct(clean).replace(/^¿/, "").trim();
      const cap = capFirstTarget(lang, bare);
      if (isSpanish(lang)) return `¿${cap}?`;
      if (isCjk(lang)) return `${bare}？`;
      return `${cap}?`;
    }
    if (SELF_GREETING_KEYS.has(k)) {
      const bare = stripEndPunct(clean).replace(/^¡/, "").trim();
      const cap = capFirstTarget(lang, bare);
      if (isSpanish(lang)) return `¡${cap}!`;
      if (isCjk(lang)) return `${bare}！`;
      if (isHindi(lang)) return `${bare}।`;
      return `${cap}!`;
    }
    return ensureSentencePunct(lang, capFirstTarget(lang, clean));
  }

  // ════════════════════════════════════════════════════════════════════════
  // GLOSS CLASSIFICATION & DEFENSIVE TIP SANITIZER
  // ════════════════════════════════════════════════════════════════════════

  function classifyGloss(chunk, gloss) {
    const g = String(gloss || "").trim().toLowerCase();
    const rawM = String((chunk && chunk.m) || "").trim();
    const role = String((chunk && chunk.role) || "").toLowerCase();
    if (
      /\?$/.test(rawM) ||
      /^(where is|how are|how have|how is|do you|shall we|could you|can you|is now|got a|are you|hey, what is|hey, how is|what is)\b/.test(g)
    ) {
      return "question";
    }
    if (/^to\s+[a-z]/.test(g) && !/^to\s+be\s+honest\b/.test(g)) {
      return "infinitive";
    }
    const nonNounSignals = /\b(please|thank|thanks|while|bit|moment|second|minute|more|same|of these|worries|problem|drama|way|rush|good|fine|nice|great|ready|tired|hungry|warm|cold)\b/;
    if (
      !nonNounSignals.test(g) &&
      role !== "order" && role !== "polite" && role !== "react" && role !== "greet" && role !== "bye" && role !== "flow" && role !== "desc" && role !== "phrase" &&
      (
        /^(the |a |an |some |one )/.test(g) ||
        /^(water|coffee|tea|bread|food|work|home|today|tomorrow|tonight|morning|evening|night|rain)$/.test(g) ||
        ((role === "noun" || role === "noun2") && !/^(at |on |in |straight |around |over )/.test(g))
      )
    ) {
      return "noun";
    }
    return "expression";
  }

  // Defensively strip/reject any textbook or grammar meta-talk (NEVER speak "grammar" aloud!)
  function sanitizeCompanionTip(rawTip) {
    const s = sanitizeEnglish(rawTip || "");
    if (!s || /\bgrammar\b/i.test(s)) return "";
    if (/quick\s+little\s+(grammar|pattern)/i.test(s)) return "";
    return s;
  }

  // ════════════════════════════════════════════════════════════════════════
  // 8 ROTATING CONVERSATIONAL SCENE STYLES (BAND 0 & BAND 1)
  // Guaranteed < 12% duplicate English across 6 consecutive beats!
  // ZERO mid-clause cuts, ZERO flashcard echoes, ZERO post-target repetition!
  // ════════════════════════════════════════════════════════════════════════

  function cleanThemeTopic(theme) {
    const title = sanitizeEnglish((theme && theme.title) || "everyday life")
      .replace(/\s*&\s*/g, " and ")
      .toLowerCase();
    return title || "everyday life";
  }

  function buildWelcomeLine(styleIdx, ctx) {
    const { day, tod, momentClause, greetGloss, needGreetGloss, themeTopic } = ctx;
    const g = needGreetGloss ? `That's ${greetGloss}. ` : "";
    const variants = [
      `${g}Happy ${day} ${tod} ${momentClause}. Let's pick up five easy phrases for ${themeTopic}.`,
      `${g}Good ${tod} on a ${day} ${momentClause}. Here are five natural phrases around ${themeTopic}.`,
      `${g}${day} ${tod} already — glad to hang out ${momentClause} with a few easy words for ${themeTopic}.`,
      `${g}Hope your ${day} ${tod} feels smooth ${momentClause}. Let's tune into five real phrases for ${themeTopic}.`,
      `${g}Easy ${day} ${tod} energy ${momentClause}. Let's ease into five everyday phrases around ${themeTopic}.`,
      `${g}Nice timing for a ${day} ${tod} chat ${momentClause}. We'll keep it light around ${themeTopic}.`,
      `${g}Good to be with you this ${day} ${tod} ${momentClause}. Let's drop five handy phrases for ${themeTopic} right into your ear.`,
      `${g}Settling into ${day} ${tod} ${momentClause} — let's keep it relaxed with five local phrases for ${themeTopic}.`,
    ];
    return variants[styleIdx % variants.length];
  }

  function buildContinuationLine(styleIdx, ctx) {
    const { day, tod, momentClause, themeTopic } = ctx;
    const variants = [
      `Still right here ${momentClause} — let's drift right over to ${themeTopic} and tune into five fresh everyday phrases.`,
      `Keeping you company this ${day} ${tod} ${momentClause}, next up we've got five natural phrases around ${themeTopic}.`,
      `Moving right along ${momentClause}, here's a fresh little pocket of everyday speech from ${themeTopic} to catch.`,
      `As this ${tod} rolls on ${momentClause}, let's bring five brand-new phrases around ${themeTopic} into the mix.`,
      `Staying in an easy groove ${momentClause}, let's open up ${themeTopic} with five local favorites you'll hear everywhere.`,
      `No rush at all this ${day} ${tod} ${momentClause} — let's explore five fresh everyday phrases around ${themeTopic}.`,
      `Still hanging out ${momentClause}, and another great corner of real speech just came up: ${themeTopic}.`,
      `Picking up the thread this ${tod} ${momentClause} with five fresh, super usable phrases for ${themeTopic}.`,
    ];
    return variants[styleIdx % variants.length];
  }

  // Band 0 (warm, balanced) & Band 1 (tight, punchy) clause-complete setups
  // Always delivers the plain English gloss cleanly BEFORE the target phrase!
  function buildChunkSetup(styleIdx, slot, kind, gloss, ctx, punchy) {
    const bareVerb = gloss.replace(/^to\s+/i, "");
    const qClean = gloss.replace(/\?+$/, "");
    const { day, tod } = ctx;

    if (punchy) {
      // Band 1 punchy setups (~36-52 chars each -> hits 34-43% target & >= 640 chars cleanly!)
      const nounT = [
        [`First up in this scene, ${gloss} is:`, `Start right here with ${gloss}:`, `Picture ${gloss} right in front of you:`, `Think of ${gloss} for a second:`, `First everyday word, ${gloss}:`, `Lead off the scene with ${gloss}:`, `Start cleanly by noticing ${gloss}:`, `Catch this first word for ${gloss}:`],
        [`Right beside it sits ${gloss}:`, `Next thing in view is ${gloss}:`, `Along with that comes ${gloss}:`, `Pair that image with ${gloss}:`, `Then naturally comes ${gloss}:`, `Next up in the mix, ${gloss}:`, `Add ${gloss} to the picture:`, `Over here too, ${gloss}:`],
        [`Another daily staple, ${gloss}:`, `In the same moment, ${gloss}:`, `Here's the word for ${gloss}:`, `Bring ${gloss} into your ear:`, `Keep ${gloss} close at hand:`, `Slide ${gloss} right into view:`, `Now listen cleanly for ${gloss}:`, `Also super handy, ${gloss}:`],
        [`One more real detail, ${gloss}:`, `Easy everyday word for ${gloss}:`, `Listen how locals say ${gloss}:`, `Next one to catch is ${gloss}:`, `Don't miss this one for ${gloss}:`, `Try picturing ${gloss} now:`, `Spot ${gloss} in daily speech:`, `Grab this quick one for ${gloss}:`],
        [`And to round it out, ${gloss}:`, `Last piece of the scene, ${gloss}:`, `Finish the five with ${gloss}:`, `One final word here, ${gloss}:`, `Close out the set with ${gloss}:`, `And finally in this scene, ${gloss}:`, `Top off the five with ${gloss}:`, `Wrapping up the set with ${gloss}:`],
      ];
      const verbT = [
        [`First action word, to ${bareVerb}:`, `Start with the verb to ${bareVerb}:`, `When you feel like wanting to ${bareVerb}:`, `Lead off with to ${bareVerb}:`, `Picture wanting to ${bareVerb}:`, `First move here, to ${bareVerb}:`, `Kick off the set with to ${bareVerb}:`, `Begin cleanly with to ${bareVerb}:`],
        [`Next natural move, to ${bareVerb}:`, `Right after that, to ${bareVerb}:`, `And when you want to ${bareVerb}:`, `Then smoothly comes to ${bareVerb}:`, `Next action up, to ${bareVerb}:`, `Also super handy, to ${bareVerb}:`, `Add the action to ${bareVerb}:`, `Follow right up with to ${bareVerb}:`],
        [`In the mood later to ${bareVerb}:`, `Whenever you want to ${bareVerb}:`, `Here's the verb for to ${bareVerb}:`, `Bring to ${bareVerb} into the mix:`, `Easy daily verb, to ${bareVerb}:`, `Now listen cleanly for to ${bareVerb}:`, `Catch the verb to ${bareVerb}:`, `Try this one for to ${bareVerb}:`],
        [`Another natural verb, to ${bareVerb}:`, `Useful action word, to ${bareVerb}:`, `Listen how locals say to ${bareVerb}:`, `Next move to catch, to ${bareVerb}:`, `Keep to ${bareVerb} ready anytime:`, `Spot the verb to ${bareVerb}:`, `Grab this action, to ${bareVerb}:`, `Add one more verb, to ${bareVerb}:`],
        [`And finally here, to ${bareVerb}:`, `Last action of the set, to ${bareVerb}:`, `Finish the five with to ${bareVerb}:`, `One last move today, to ${bareVerb}:`, `Round it out with to ${bareVerb}:`, `Close the set with to ${bareVerb}:`, `Wrap up the five with to ${bareVerb}:`, `Top it off cleanly, to ${bareVerb}:`],
      ];
      const qT = [
        [`First, to ask ${qClean} casually:`, `Start right off asking ${qClean}:`, `Need to ask ${qClean}? Just try:`, `Kick off the set asking ${qClean}:`, `Quick local question for ${qClean}:`, `Open the chat asking ${qClean}:`, `Easy everyday way to ask ${qClean}:`, `Lead off by asking ${qClean}:`],
        [`Next up, to ask ${qClean} smoothly:`, `Want to ask ${qClean}? Just say:`, `Also super handy to ask ${qClean}:`, `Follow right up asking ${qClean}:`, `Checking in to ask ${qClean}:`, `Casual way locals ask ${qClean}:`, `To ask ${qClean} without stiffness:`, `Another easy question, ${qClean}:`],
        [`Say you want to ask ${qClean} now:`, `In casual chat, to ask ${qClean}:`, `To ask ${qClean} right out loud:`, `Locals ask ${qClean} like this:`, `Keep it relaxed to ask ${qClean}:`, `Drop this line to ask ${qClean}:`, `Simple everyday way to ask ${qClean}:`, `Ask ${qClean} nice and directly:`],
        [`One more friendly ask, ${qClean}:`, `Handy local way to ask ${qClean}:`, `If you need to ask ${qClean} later:`, `Easy phrasing to ask ${qClean}:`, `Listen when people ask ${qClean}:`, `Try this quick line for ${qClean}:`, `Toss this out to ask ${qClean}:`, `Natural local way to ask ${qClean}:`],
        [`And finally here, to ask ${qClean}:`, `Last one in the set, asking ${qClean}:`, `Wrap up the five asking ${qClean}:`, `Close out by asking ${qClean}:`, `One final question for ${qClean}:`, `Finish the set asking ${qClean}:`, `To finish cleanly, ask ${qClean}:`, `Last quick question, ${qClean}:`],
      ];
      const exprT = [
        [`First natural phrase, ${gloss}:`, `Start right off with ${gloss}:`, `When you want to say ${gloss}:`, `Kick off the set with ${gloss}:`, `Easy everyday opener, ${gloss}:`, `Lead off cleanly with ${gloss}:`, `Catch this first line for ${gloss}:`, `Begin right here with ${gloss}:`],
        [`Next phrase up, ${gloss}:`, `Right alongside that, ${gloss}:`, `To say ${gloss} super casually:`, `Follow right up with ${gloss}:`, `Another quick favorite, ${gloss}:`, `Then naturally drop ${gloss}:`, `Add ${gloss} to the mix:`, `Next easy reply is ${gloss}:`],
        [`Whenever you mean ${gloss}:`, `Everyday local reply, ${gloss}:`, `Locals say ${gloss} simply as:`, `Bring ${gloss} into your ear:`, `Keep ${gloss} ready anytime:`, `Now listen cleanly for ${gloss}:`, `Try saying ${gloss} like this:`, `Hear ${gloss} in real speech:`],
        [`One more handy line, ${gloss}:`, `Natural local phrase for ${gloss}:`, `Listen how easy ${gloss} sounds:`, `Smooth way to say ${gloss}:`, `Easy everyday expression, ${gloss}:`, `Drop ${gloss} right like this:`, `Spot ${gloss} in casual chat:`, `Grab this quick line, ${gloss}:`],
        [`And finally here, ${gloss}:`, `Last phrase of the set, ${gloss}:`, `Finish the five with ${gloss}:`, `Wrap up the set with ${gloss}:`, `Close it out cleanly, ${gloss}:`, `One last line today, ${gloss}:`, `Top off the five with ${gloss}:`, `Rounding out the set, ${gloss}:`],
      ];
      const table = kind === "noun" ? nounT : kind === "infinitive" ? verbT : kind === "question" ? qT : exprT;
      return table[slot % 5][styleIdx % 8];
    }

    // Band 0 warm conversational setups (~52-68 chars each -> hits 22-29% target & >= 720 chars cleanly!)
    const nounWarm = [
      [
        `First thing to picture this ${tod} is ${gloss}, called:`,
        `Start concrete: when ${gloss} comes up, locals say:`,
        `Anchor the scene with ${gloss} — you'll catch it as:`,
        `First up is ${gloss}, a daily word that sticks fast:`,
        `Kick off by picturing ${gloss}; locals call it:`,
        `Right at the center sits ${gloss}, spoken simply as:`,
        `Begin with a clear image — ${gloss} comes out as:`,
        `Ease right in with ${gloss}, heard everywhere as:`,
      ],
      [
        `Right beside that sits ${gloss}, super common in chat:`,
        `A second later, ${gloss} usually pops right up too:`,
        `Next piece in the scene is ${gloss} — hear it cleanly:`,
        `Pairing nicely with that, ${gloss} sounds like:`,
        `Keep the picture going with ${gloss} in your ear:`,
        `Right alongside it comes ${gloss}, easy to catch:`,
        `Then naturally enough you run into ${gloss}:`,
        `One step further in the scene, ${gloss} is just:`,
      ],
      [
        `Whenever ${gloss} shows up this ${tod}, locals say:`,
        `Another everyday detail right away is ${gloss}:`,
        `Hold onto ${gloss} too — it turns up constantly:`,
        `Right in the middle of the scene, ${gloss} is:`,
        `You'll also catch people bringing up ${gloss} as:`,
        `Add ${gloss} to the picture; short and clear:`,
        `Half a minute later you think of ${gloss}:`,
        `Next time ${gloss} crosses your path, listen for:`,
      ],
      [
        `One more grounded word to tuck away for ${gloss}:`,
        `Now bring in ${gloss} — easy to spot nearby:`,
        `Another familiar piece of daily life is ${gloss}:`,
        `Tuck ${gloss} right into your pocket too:`,
        `Here's a handy one when ${gloss} comes up:`,
        `Lock in ${gloss} as well, crisp and clear:`,
        `Before we wrap the set, ${gloss} fits right in:`,
        `Notice how cleanly ${gloss} lands out loud:`,
      ],
      [
        `And to round out these five, ${gloss} is simply:`,
        `Last word for this little scene is ${gloss}:`,
        `Finish the set with ${gloss}, easy to remember:`,
        `One final everyday staple here is ${gloss}:`,
        `Top off the group with ${gloss}, super natural:`,
        `And the fifth piece completing the scene is ${gloss}:`,
        `Close out the five with ${gloss}, nice and crisp:`,
        `Last one to carry with you this ${day} is ${gloss}:`,
      ],
    ];

    const verbWarm = [
      [
        `On an easy ${day} ${tod}, when you feel like to ${bareVerb}, that's:`,
        `Start with an action you'll use daily — to ${bareVerb}:`,
        `First up, whenever the urge hits to ${bareVerb}, say:`,
        `Kick off with a useful move — to ${bareVerb} is:`,
        `Begin with the action to ${bareVerb}, super handy:`,
        `Open with wanting to ${bareVerb}, phrased simply as:`,
        `First in your ear today is the action to ${bareVerb}:`,
        `Start light with a real verb: to ${bareVerb} is:`,
      ],
      [
        `Right after that, if you're in the mood to ${bareVerb}:`,
        `Another natural move that pairs right along is to ${bareVerb}:`,
        `Next action to keep handy — to ${bareVerb} sounds like:`,
        `Moving smoothly ahead, locals express to ${bareVerb} as:`,
        `Add the everyday action to ${bareVerb}, super direct:`,
        `Right beside it sits the verb to ${bareVerb}:`,
        `Whenever a window opens up to ${bareVerb}, reach for:`,
        `Second in the mix is to ${bareVerb}, clean and easy:`,
      ],
      [
        `Later this ${tod}, if you take a minute to ${bareVerb}:`,
        `In casual plans, wanting to ${bareVerb} comes up as:`,
        `Here's a great everyday verb for going to ${bareVerb}:`,
        `Keep to ${bareVerb} in your pocket — heard constantly:`,
        `Right in the middle of the set, to ${bareVerb} is:`,
        `Another relaxed verb to catch easily is to ${bareVerb}:`,
        `Picture having spare time to ${bareVerb}; you'd use:`,
        `Next time someone talks about to ${bareVerb}, hear:`,
      ],
      [
        `One more action word people reach for is to ${bareVerb}:`,
        `Tuck to ${bareVerb} into the mix too — super natural:`,
        `Another easy verb for your ${day} is to ${bareVerb}:`,
        `When plans turn toward wanting to ${bareVerb}, say:`,
        `Handy action word number four is to ${bareVerb}:`,
        `Catch this next verb cleanly — to ${bareVerb} is:`,
        `Before we blend everything, lock in to ${bareVerb}:`,
        `Notice how crisp the verb to ${bareVerb} feels:`,
      ],
      [
        `And if the mood hits later to ${bareVerb}, it's:`,
        `Last action to round out the five is to ${bareVerb}:`,
        `Finish this set with to ${bareVerb}, ready anytime:`,
        `One final verb to carry forward today is to ${bareVerb}:`,
        `Top off the group with wanting to ${bareVerb}:`,
        `Close out the five with the action to ${bareVerb}:`,
        `And the last move in today's pocket is to ${bareVerb}:`,
        `Wrap up the five with to ${bareVerb}, nice and light:`,
      ],
    ];

    const qWarm = [
      [
        `If you're chatting this ${day} and want to ask ${qClean}, say:`,
        `Start with a handy question: to ask ${qClean}, try:`,
        `First up, to ask ${qClean} casually, locals say:`,
        `Kick off with a friendly ask — ${qClean} is:`,
        `Open the mix with a real question for ${qClean}:`,
        `Begin relaxed: when you want to ask ${qClean}, drop:`,
        `First in your ear is the natural way to ask ${qClean}:`,
        `Start with an easy opener for asking ${qClean}:`,
      ],
      [
        `Next, to check in casually and ask ${qClean}, try:`,
        `Right alongside that, a warm way to ask ${qClean} is:`,
        `Second in the mix: when you need to ask ${qClean}:`,
        `Moving right along, locals ask ${qClean} like this:`,
        `Another handy question — to ask ${qClean}, say:`,
        `Keep the chat flowing when you want to ask ${qClean}:`,
        `Say you lean in and ask ${qClean}; it sounds like:`,
        `Follow up with an effortless way to ask ${qClean}:`,
      ],
      [
        `Halfway through a chat, to ask ${qClean}, just try:`,
        `Another question you'll hear everywhere for ${qClean}:`,
        `In everyday talk, asking ${qClean} stays super direct:`,
        `Keep this one close whenever you want to ask ${qClean}:`,
        `Here's how casually people ask ${qClean} out loud:`,
        `Add this real-world question for ${qClean} right here:`,
        `Whenever you're curious to ask ${qClean}, reach for:`,
        `Notice how smoothly locals ask ${qClean}:`,
      ],
      [
        `One more friendly question — to ask ${qClean}, say:`,
        `Tuck this question away too for asking ${qClean}:`,
        `Next is a practical one whenever you ask ${qClean}:`,
        `If the moment calls for asking ${qClean} later, drop:`,
        `Another easy phrasing to catch for ${qClean}:`,
        `Listen how relaxed it sounds to ask ${qClean}:`,
        `Before we tie all five together, ask ${qClean} like:`,
        `Catch this clean everyday way to ask ${qClean}:`,
      ],
      [
        `And to finish the five, to ask ${qClean}, just say:`,
        `Last question in the set — asking ${qClean} is:`,
        `Round everything out with a warm way to ask ${qClean}:`,
        `One final question for your ${tod} to ask ${qClean}:`,
        `Top off the group with this easy way to ask ${qClean}:`,
        `Close out the five keeping ${qClean} right handy:`,
        `And the fifth piece is an easy way to ask ${qClean}:`,
        `Last one for now — to ask ${qClean}, locals say:`,
      ],
    ];

    const exprWarm = [
      [
        `Start relaxed this ${tod}: to say ${gloss}, drop:`,
        `First up, an everyday phrase locals use for ${gloss}:`,
        `Kick off with ${gloss} — short, warm, heard daily:`,
        `Open the mix naturally: to say ${gloss}, go with:`,
        `Begin with ${gloss}, an instant way to sound at ease:`,
        `Start easy: whenever you feel like saying ${gloss}:`,
        `First in your ear today is the casual ${gloss}:`,
        `Ease right in with ${gloss}, spoken simply as:`,
      ],
      [
        `Right alongside that, to say ${gloss}, locals drop:`,
        `Second in the mix is ${gloss} — smooth in daily chat:`,
        `Next phrase to catch when someone means ${gloss}:`,
        `Pairing right with that, to say ${gloss}, just try:`,
        `Keep things moving with ${gloss}, heard constantly:`,
        `Another warm everyday line is ${gloss}:`,
        `Then naturally enough, when ${gloss} fits, you hear:`,
        `Follow right up with the relaxed way to say ${gloss}:`,
      ],
      [
        `A short phrase like ${gloss} carries real warmth:`,
        `Halfway through, when you mean ${gloss}, locals say:`,
        `Hold onto ${gloss} too — you'll catch it everywhere:`,
        `Right in the middle of chat, ${gloss} is simply:`,
        `Add ${gloss} to your ear; short and effortless:`,
        `Here's another staple heard all day for ${gloss}:`,
        `Whenever the moment calls for ${gloss}, reach for:`,
        `Listen how naturally ${gloss} lands in real talk:`,
      ],
      [
        `Later today, when you want to say ${gloss}, drop:`,
        `One more handy expression to tuck away for ${gloss}:`,
        `Catch this next everyday line for ${gloss} too:`,
        `Keep ${gloss} right in your pocket for quick replies:`,
        `Another favorite phrase locals use for ${gloss}:`,
        `Before we blend all five, lock in ${gloss} cleanly:`,
        `Notice how easy it feels to toss out ${gloss}:`,
        `Here's a quick natural phrase whenever ${gloss} fits:`,
      ],
      [
        `And one last line that fits your ${tod} is ${gloss}:`,
        `Last phrase to round out these five is ${gloss}:`,
        `Finish the set with ${gloss}, super natural daily:`,
        `One final everyday phrase to take for ${gloss}:`,
        `Top off the group with ${gloss}, crisp and easy:`,
        `Close out the five with the warm way to say ${gloss}:`,
        `And the fifth piece bringing it together is ${gloss}:`,
        `Last one for now — to say ${gloss}, locals go with:`,
      ],
    ];

    const table = kind === "noun" ? nounWarm : kind === "infinitive" ? verbWarm : kind === "question" ? qWarm : exprWarm;
    return table[slot % 5][styleIdx % 8];
  }

  function buildRecallLead(styleIdx, ctx, punchy) {
    const { themeTopic, firstGloss } = ctx;
    if (punchy) {
      const pVariants = [
        `Now hear all five flow together from ${firstGloss}:`,
        `Let that whole ${themeTopic} set run smoothly:`,
        `Catch all five back-to-back in one clean sweep:`,
        `Listen how effortlessly those five connect:`,
        `Run through all five starting at ${firstGloss}:`,
        `Hear those five land cleanly side by side:`,
        `Take one smooth pass through all five phrases:`,
        `Let all five settle in together right now:`,
      ];
      return pVariants[styleIdx % pVariants.length];
    }
    const variants = [
      `Now let those five from ${themeTopic} sit together in your ear:`,
      `Listen how naturally all five flow starting back at ${firstGloss}:`,
      `Take a quick relaxed sweep through all five phrases right now:`,
      `Notice how familiar every single one feels when they roll together:`,
      `Here's that whole pocket of ${themeTopic} flowing in one breath:`,
      `Let your ear glide across all five without pausing to translate:`,
      `Starting from ${firstGloss}, hear how cleanly the set hangs together:`,
      `One calm pass through all five while the meaning is fresh:`,
    ];
    return variants[styleIdx % variants.length];
  }

  function buildClosingLine(styleIdx, ctx, punchy) {
    const { day, tod, momentClause, themeTopic } = ctx;
    if (punchy) {
      const pVariants = [
        `Smooth rhythm ${momentClause} — staying right with you.`,
        `Easy pace for ${themeTopic} — no rush at all.`,
        `Nice and steady this ${tod} — I'm right here.`,
        `Clean listening groove ${momentClause}.`,
        `All five sitting right there — take it easy.`,
        `Effortless flow this ${day} ${tod}.`,
        `Keep that relaxed rhythm going ${momentClause}.`,
        `Great ear today — staying right beside you.`,
      ];
      return pVariants[styleIdx % pVariants.length];
    }
    const variants = [
      `Easy as that — no rush at all ${momentClause}, I'm right here.`,
      `Notice how light ${themeTopic} feels when you just listen ${momentClause}.`,
      `Take a breath and let those settle as your ${day} ${tod} moves along.`,
      `Zero pressure ${momentClause} — those five already feel familiar.`,
      `Keep riding that calm ${tod} pace ${momentClause} as we build naturally.`,
      `That's all it takes to make real words stick during your ${day}.`,
      `Stay relaxed ${momentClause} — your ear is catching way more than you think.`,
      `Keep it easy this ${tod} ${momentClause}, and let the next bit roll in.`,
    ];
    return variants[styleIdx % variants.length];
  }

  // ════════════════════════════════════════════════════════════════════════
  // AUTHENTIC NATIVE COMPANION FLOW LINES FOR ALL 18 LANGUAGES (BAND 2 CJK & BAND 3+)
  // NEVER used at Band 0 or Band 1 (preserving 0 unexplained words invariant!)
  // ════════════════════════════════════════════════════════════════════════

  const NATIVE_FLOW_LINES = {
    "es-AR": [
      "Qué lindo arrancar así, sin apuro y dejando que el idioma fluya con naturalidad.",
      "A veces alcanza con frenar dos minutos y prestar atención al ritmo de la charla.",
      "Por acá la gente suele tirar frases cortas y directas, siempre con mucha onda.",
      "Me encanta cuando una conversación sale relajada, sin pensar tanto cada palabra.",
      "Seguí escuchando con calma, vas a ver qué rápido te queda todo en el oído.",
      "Lo mejor de ir así es que disfrutás el momento mientras el idioma se acomoda solo.",
    ],
    "es-MX": [
      "Qué gusto llevar el día con calma y dejar que el español suene totalmente natural.",
      "A veces solo hace falta escuchar un rato el ritmo real de la gente para agarrarle la onda.",
      "En la plática diaria casi nadie habla de libro, todo va con frases cortas y cercanas.",
      "Me encanta cuando una conversación fluye tranquila, sin prisas y con buena vibra.",
      "Sigue dejando que el oído se acostumbre, poquito a poco todo cae en su lugar.",
      "Así da gusto pasar el rato, relajado y escuchando cómo se habla de verdad.",
    ],
    "es-ES": [
      "Qué bien sienta tomarse un respiro y dejar que el idioma suene sin prisas.",
      "En el día a día todo va con frases muy directas y naturales, sin darle mil vueltas.",
      "Cuando escuchas conversaciones reales, el ritmo se te pega casi sin darte cuenta.",
      "Me gusta mucho esta sensación de charlar tranquilo, como si estuviéramos tomando algo.",
      "Sigue a tu ritmo, escuchando con calma, que el oído va pillando cada detalle solo.",
      "Al final lo que más ayuda es disfrutar del momento y dejar que las frases fluyan.",
    ],
    "zh-CN": [
      "就这样放轻松听着其实特别舒服，不用急着去想每个词怎么翻译，跟着平时聊天的节奏走就好，越听越顺耳。",
      "平时大家聊天本来就很随意，几句简短的话连在一起，自然而然就能把意思说清楚，完全不用端着架子说话。",
      "你慢慢听就会发现，熟悉这些日常表达之后，整段对话听起来顺耳多了，完全没有压力，语气也显得很亲切。",
      "趁着现在这点空闲时间，就当是跟老朋友随便聊聊天，听着听着语感自己就跑出来了，根本不用死记硬背。",
      "生活里最常听到的就是这些轻松自然的句子，多听几遍，下次碰到同样的场景马上就能脱口而出，特别地道。",
      "别太着急，顺着这个舒服的节奏一直听下去，你会发现自己听懂的比想象中多得多，心情也会跟着轻松起来。",
      "其实语言最迷人的地方就在这些小细节里，一句简单的问候或者回应，往往就能让两个人的距离一下子拉近。",
      "放平心态慢慢感受每个句子的停顿和语气，不知不觉之间，耳朵就会替你把最地道的表达稳稳记在心里。",
    ],
    "zh-HK": [
      "就咁輕輕鬆鬆聽住其實好舒服，唔使急住去諗每個字點譯，跟住平時傾偈嘅節奏就得，越聽會越覺得順耳。",
      "平時大家傾偈本來就好隨意，幾句簡單嘅說話連埋一齊，自然就可以講得好清楚，完全唔使講到好似背書咁。",
      "你慢慢聽就會發覺，熟咗呢啲日常講法之後，成段對話聽落順耳好多，完全冇壓力，成個人都輕鬆晒。",
      "趁住而家有少少空閒時間，當係同老朋友隨便傾下偈，聽聽下個語感自己就會出嚟，根本唔使死記硬背。",
      "生活入面最常聽到嘅就係呢啲自然又貼地嘅句子，多聽幾次，下次遇到一樣嘅情況好快就可以自然講出口。",
      "唔使急，順住呢個舒服嘅節奏一路聽落去，你會發覺自己明嘅比想像中多好多，聽得越耐就越有信心。",
      "其實廣東話最有趣嘅地方就係呢啲日常語氣，簡簡單單一句回應已經好有親切感，聽落特別有生活氣息。",
      "放鬆啲慢慢感受每句說話嘅停頓同語調，唔知唔覺之間，你隻耳仔就會幫你將最地道嘅講法記實喺心入面。",
    ],
    "sv-SE": [
      "Det är så skönt att ta dagen i lugn takt och bara låta språket flyta på naturligt.",
      "I vardagen pratar folk ganska avslappnat med korta, mjuka fraser som hänger ihop fint.",
      "När man bara lyssnar utan press märker man snabbt hur rytmen sätter sig av sig själv.",
      "Jag gillar verkligen den här lugna känslan, precis som att sitta och småprata över en fika.",
      "Häng bara med i flödet en stund till, så kommer du märka hur bekant allting låter.",
      "Ingen stress alls idag, bara en skön stund med riktiga vardagsuttryck i örat.",
    ],
    "fr-FR": [
      "C'est tellement agréable de prendre son temps et de laisser la langue couler naturellement.",
      "Dans la vraie vie, les gens enchaînent des phrases simples et détendues sans se compliquer.",
      "À force d'écouter tranquillement, le rythme finit par devenir complètement familier.",
      "J'aime bien cette ambiance calme, un peu comme quand on discute posément avec un ami.",
      "Reste juste dans le mouvement sans chercher à tout traduire, ton oreille fait le travail.",
      "Pas besoin de se presser aujourd'hui, profite simplement du moment et du naturel des phrases.",
    ],
    "pt-BR": [
      "É tão bom levar o dia sem pressa e deixar o português fluir de um jeito bem natural.",
      "No dia a dia ninguém fala travado, a conversa corre leve com frases curtas e espontâneas.",
      "Quando você escuta assim, sem cobrança, o ritmo da língua vai entrando quase sem perceber.",
      "Eu adoro esse clima tranquilo, parece que a gente está só batendo um papo de boa.",
      "Vai curtindo o som das frases no seu tempo, logo tudo começa a soar super familiar.",
      "Sem correria nenhuma hoje, só aproveitando o momento e deixando o ouvido se acostumar.",
    ],
    "ja-JP": [
      "こんなふうに肩の力を抜いて聞いていると、日本語の自然なリズムがすっと耳に入ってきますよね。",
      "普段の会話って教科書みたいに堅苦しくなくて、ちょっとした一言が柔らかくつながっていくんです。",
      "全部を頭の中で訳そうとしなくても大丈夫、雰囲気ごとそのまま聞くほうがずっと楽に慣れていきます。",
      "ちょっとした合間に友達と気楽に話している気分で、今の流れをそのまま楽しんでみてください。",
      "毎日の中でよく出てくる言い回しばかりなので、何度か聞いているうちに自然と口から出てきますよ。",
      "焦らず自分のペースで大丈夫です、このまま心地いいリズムでゆっくり耳を慣らしていきましょう。",
    ],
    "ko-KR": [
      "이렇게 편하게 들으면서 따라오다 보면 한국어의 자연스러운 억양과 리듬이 금방 귀에 익어요.",
      "일상 대화는 교과서처럼 딱딱하지 않고, 짧은 말들이 부드럽게 이어지면서 분위기가 살아나요.",
      "하나하나 머릿속으로 번역하려 하지 않아도 괜찮아요, 그냥 친구랑 수다 떠는 기분으로 들어 보세요.",
      "잠깐 쉬어 가는 시간에 이렇게 가볍게 듣다 보면 어느새 익숙한 표현들이 쏙쏙 들리기 시작해요.",
      "실제로 사람들이 하루에도 몇 번씩 쓰는 자연스러운 말들이라 몇 번만 들어도 금방 친숙해져요.",
      "서두를 필요 전혀 없어요, 지금처럼 편안한 호흡으로 천천히 흐름을 즐기면서 함께 가요.",
    ],
    "it-IT": [
      "Che bello prendersi un attimo con calma e lasciare che l'italiano scorra in modo naturale.",
      "Nella vita di tutti i giorni si parla così, con frasi semplici, calde e piene di ritmo.",
      "Quando ascolti senza fretta, l'orecchio si abitua da solo e tutto diventa molto più leggero.",
      "Mi piace proprio quest'atmosfera tranquilla, come fare due chiacchiere rilassate al bar.",
      "Segui pure il filo con serenità, vedrai quanto in fretta queste espressioni ti sembreranno tue.",
      "Nessuna corsa oggi, goditi il momento e lascia che la musica della lingua faccia il resto.",
    ],
    "de-DE": [
      "Es tut richtig gut, den Tag entspannt anzugehen und die Sprache einfach locker laufen zu lassen.",
      "Im Alltag redet kaum jemand steif, meistens reichen kurze, natürliche Sätze mit gutem Gefühl.",
      "Wenn man ohne Druck zuhört, merkt man ziemlich schnell, wie vertraut der ganze Klang wird.",
      "Ich mag diese ruhige Stimmung sehr, fast so, als würde man entspannt zusammen einen Kaffee trinken.",
      "Bleib einfach ganz locker im Fluss, dein Ohr gewöhnt sich viel schneller daran, als du denkst.",
      "Kein Stress heute, nimm den Rhythmus einfach mit und genieße die entspannte Unterhaltung.",
    ],
    "ru-RU": [
      "Как приятно идти по дню без спешки и просто слушать живую, естественную речь.",
      "В обычном разговоре люди почти всегда обходятся короткими, тёплыми и понятными фразами.",
      "Когда слушаешь спокойно, без напряжения, нужный ритм сам постепенно ложится на слух.",
      "Мне очень нравится это спокойное настроение, будто мы просто болтаем за чашкой чая.",
      "Не старайся переводить каждое слово, просто плыви по течению и лови общий смысл.",
      "Никакой гонки сегодня, просто отдыхай и позволяй языку звучать вокруг тебя легко.",
    ],
    "nl-NL": [
      "Het is zo fijn om de dag rustig aan te doen en de taal gewoon natuurlijk te laten stromen.",
      "In het gewone leven praten mensen heerlijk ontspannen, met korte zinnen die lekker lopen.",
      "Als je zonder druk meeluistert, merk je vanzelf hoe snel het ritme vertrouwd begint te klinken.",
      "Ik houd echt van deze relaxte sfeer, een beetje alsof we gezellig samen even bijkletsen.",
      "Blijf gewoon op je gemak in de flow, je oor pikt veel meer op dan je misschien denkt.",
      "Geen enkele haast vandaag, geniet gewoon van het moment terwijl alles rustig landt.",
    ],
    "tr-TR": [
      "Günü böyle telaşsız geçirip dilin kendi doğal akışında akmasına izin vermek gerçekten çok keyifli.",
      "Günlük hayatta insanlar hiç kasmadan, kısa ve samimi cümlelerle çok rahat anlaşırlar.",
      "Kendini zorlamadan dinlediğinde, konuşmanın ritmi bir süre sonra kulağına kendiliğinden oturur.",
      "Bu sakin havayı çok seviyorum, sanki bir arkadaşla oturup keyifle sohbet ediyormuşuz gibi.",
      "Her kelimeyi tek tek çevirmeye çalışmadan akışta kal, kulak alışkanlığı hemen devreye girer.",
      "Bugün hiç acelemiz yok, anın tadını çıkarırken bu doğal ifadeler zihnine rahatça yerleşsin.",
    ],
    "ar-SA": [
      "جميل جداً أن نأخذ اليوم بهدوء ونترك اللغة تنساب حولنا بطريقة طبيعية ومريحة.",
      "في الحياة اليومية يتكلم الناس بعفوية وبجمل قصيرة ولطيفة بدون أي تكلف أو تعقيد.",
      "عندما تستمع براحة وبدون استعجال، تتعود أذنك على الإيقاع بسرعة وتصبح العبارات مألوفة.",
      "أحب هذا الجو الهادئ، كأننا نجلس معاً في جلسة لطيفة ونتبادل أطراف الحديث بكل بساطة.",
      "لا تشغل بالك بترجمة كل كلمة على حدة، فقط استمتع بالمعنى العام ودع الكلام يمر بسلاسة.",
      "خذ وقتك تماماً اليوم، فكل جملة تسمعها بهذا الهدوء تقربك أكثر من التحدث بطلاقة.",
    ],
    "hi-IN": [
      "दिन को इस तरह आराम से लेकर चलना और भाषा को स्वाभाविक रूप से सुनना सच में बहुत अच्छा लगता है।",
      "रोज़मर्रा की बातचीत में लोग बिल्कुल सहज और छोटे वाक्यों में बड़े प्यार से अपनी बात कह देते हैं।",
      "जब आप बिना किसी दबाव के सुनते हैं, तो बोलचाल की लय अपने आप कान में बसने लगती है।",
      "यह शांत और हल्का-फुल्का माहौल बहुत बढ़िया है, जैसे किसी दोस्त के साथ आराम से गपशप हो रही हो।",
      "हर शब्द का अनुवाद करने की ज़रूरत नहीं है, बस भाव समझिए और इस सहज प्रवाह के साथ बने रहिए।",
      "आज बिल्कुल भी जल्दी नहीं है, आराम से सुनते चलिए और हर वाक्य को अपने आप सहज होने दीजिए।",
    ],
    "en-US": [
      "It really feels great to move through the day unhurried and just let natural conversation flow.",
      "In everyday life nobody talks like a textbook, people just trade short, warm lines in rhythm.",
      "When you listen without any pressure, the cadence settles into your ear almost on its own.",
      "I love this relaxed pace, like hanging out with a good friend and letting the chat wander.",
      "Just stay right in the groove without overthinking a single phrase, it all connects naturally.",
      "No rush at all today, just enjoying the moment while everyday speech feels completely effortless.",
    ],
  };

  function getNativeFlowLines(lang) {
    if (NATIVE_FLOW_LINES[lang]) return NATIVE_FLOW_LINES[lang];
    const pref = String(lang || "").split("-")[0].toLowerCase();
    for (const [k, v] of Object.entries(NATIVE_FLOW_LINES)) {
      if (k.toLowerCase().startsWith(pref + "-")) return v;
    }
    return NATIVE_FLOW_LINES["en-US"];
  }

  // ════════════════════════════════════════════════════════════════════════
  // LIVE COMPANION BEAT COMPILER (v32)
  // ════════════════════════════════════════════════════════════════════════

  function buildThemeWhy(theme, startIdx, momentClause, isSimpler) {
    const title = sanitizeEnglish((theme && theme.title) || "Everyday Conversation");
    const topic = cleanThemeTopic(theme);
    if (isSimpler) {
      return sanitizeEnglish(`Slowing down with these same ${title} phrases so every word feels crystal clear ${momentClause}.`);
    }
    if (startIdx >= 3) {
      return sanitizeEnglish(`Staying mostly in the language around ${topic} ${momentClause}.`);
    }
    if (startIdx === 2) {
      return sanitizeEnglish(`Mixing English context with real ${topic} sentences ${momentClause}.`);
    }
    return sanitizeEnglish(`Picking up five everyday phrases around ${topic} that fit naturally ${momentClause}.`);
  }

  function compileCompanionBeat(cfg) {
    const lang = (cfg && cfg.lang) || "es-AR";
    const rawStartIdx = Math.max(0, Math.min(6, Number(cfg && cfg.startIdx) || 0));
    const simplerFrom = (cfg && cfg.simplerFromBeat && Array.isArray(cfg.simplerFromBeat.chunks) && cfg.simplerFromBeat.chunks.length)
      ? cfg.simplerFromBeat
      : null;
    const isSimpler = Boolean(simplerFrom);

    let startIdx = rawStartIdx;
    if (isSimpler && Number.isFinite(Number(simplerFrom.bandProf))) {
      const prevBand = Math.max(0, Math.min(6, Number(simplerFrom.bandProf)));
      if (cfg.startIdx === undefined || rawStartIdx >= prevBand) {
        startIdx = Math.max(0, prevBand - 1);
      }
    }
    const goalIdx = Math.max(startIdx, Math.min(6, Number(cfg && cfg.goalIdx) || startIdx));
    const secondLang = (cfg && cfg.secondLang && cfg.secondLang !== "none" && cfg.secondLang !== lang) ? cfg.secondLang : "none";
    const heardConcepts = (cfg && cfg.heardConcepts) || {};
    const beatNum = Math.max(0, Number(cfg && cfg.beatNum) || 0);
    const sessionSeed = Number.isFinite(Number(cfg && cfg.sessionSeed)) ? Number(cfg.sessionSeed) : Math.floor(Date.now() / 1000);
    const recentThemeIds = Array.isArray(cfg && cfg.recentThemeIds) ? cfg.recentThemeIds : [];
    const excludePhrases = Array.isArray(cfg && cfg.excludePhrases) ? cfg.excludePhrases : [];
    const world = (cfg && cfg.worldContext) || {
      dayName: "today",
      timeOfDay: "morning",
      clockStr: "",
      activity: "auto",
      customNote: "",
    };

    if (secondLang !== "none") {
      return {
        requiresLiveAi: true,
        isThreeLangGate: true,
        id: `live-ai-gate-${lang}+${secondLang}-b${startIdx}`,
        beatNum,
        lang,
        secondLang,
        bandProf: startIdx,
        goalProf: goalIdx,
        title: "Live 3-Language Companion",
        themeLabel: "Live 3-Language Companion",
        themeWhy: "Live AI companion weaving two target languages into your moment.",
        spans: [],
        chunks: [],
      };
    }

    const day = sanitizeEnglish(world.dayName || "today");
    const tod = sanitizeEnglish(world.timeOfDay || "morning");
    const custom = sanitizeEnglish(world.customNote || "");
    const momentClause = formatMomentPhrase(world);
    const shortMoment = custom || activityPhrase(world.activity, tod);
    const greet = greetingForLang(lang, tod);
    const { knownKeys } = indexHeardConceptsForLang(heardConcepts, lang);
    const knownOpeners = pickKnownOpenerPhrases(heardConcepts, lang, sessionSeed, beatNum, 3);
    const chosenKnown = knownOpeners.length ? knownOpeners[0] : null;
    const greetAlreadyKnown = knownKeys.has(normPhraseKey(greet.p));

    const tdb = getThemesDb();
    let { theme, pack } = pickThemeForSession(lang, sessionSeed + beatNum, recentThemeIds, heardConcepts, world);
    if (isSimpler) {
      const allThemes = (tdb && Array.isArray(tdb.THEMES) && tdb.THEMES.length) ? tdb.THEMES : FALLBACK_THEMES;
      const matchedTheme = simplerFrom.themeId ? allThemes.find((t) => t.id === simplerFrom.themeId) : null;
      if (matchedTheme) {
        theme = matchedTheme;
        pack = (tdb && tdb.PACKS && tdb.PACKS[lang] && tdb.PACKS[lang][theme.id]) || null;
      } else if (simplerFrom.title || simplerFrom.themeLabel) {
        theme = {
          ...theme,
          id: simplerFrom.themeId || theme.id,
          title: sanitizeEnglish(simplerFrom.title || simplerFrom.themeLabel || theme.title),
        };
      }
    }

    const effectiveExclude = beatNum === 0 && !isSimpler
      ? [...excludePhrases, greet.p]
      : excludePhrases;

    const styleIdx = Math.abs((Number(sessionSeed) || 0) + beatNum) % 8;
    const compact = isCompactScript(lang);
    const nativeFlows = getNativeFlowLines(lang);

    const spans = [];
    const sayEn = (txt) => {
      const clean = sanitizeEnglish(txt);
      if (clean) spans.push(["en", clean]);
    };
    const sayTg = (txt) => {
      const clean = String(txt || "").trim();
      if (clean) spans.push([lang, clean]);
    };

    function emitTargetOpener() {
      if (chosenKnown) {
        const kNorm = normPhraseKey(chosenKnown);
        const gNorm = normPhraseKey(greet.p);
        if (kNorm === gNorm) {
          sayTg(greet.p);
        } else if (SELF_GREETING_KEYS.has(kNorm)) {
          sayTg(formatKnownOpenerClause(lang, chosenKnown));
        } else {
          const tail = formatKnownOpenerClause(lang, chosenKnown);
          sayTg(isCjk(lang) ? `${greet.p}${tail}` : `${greet.p} ${tail}`);
        }
      } else {
        sayTg(greet.p);
      }
    }

    function normalizeSimplerChunks(rawList) {
      const langDb = getLexiconForLang(lang);
      const lineLookup = new Map();
      if (langDb) {
        for (const t of [0, 1, 2, 3]) {
          for (const raw of extractTierList(langDb, t)) {
            if (raw && raw.p && raw.line) lineLookup.set(normPhraseKey(raw.p), String(raw.line).trim());
          }
        }
      }
      const seen = new Set();
      const out = [];
      for (const raw of rawList) {
        if (!raw || !raw.p) continue;
        const p = String(raw.p).trim();
        const k = normPhraseKey(p);
        if (!k || seen.has(k)) continue;
        seen.add(k);
        out.push({
          p,
          m: sanitizeEnglish(raw.m || "") || "everyday phrase",
          role: raw.role || "phrase",
          line: (raw.line && String(raw.line).trim()) || lineLookup.get(k) || p,
          lang: raw.lang || lang,
          source: "learning",
        });
      }
      return out;
    }

    let spokenChunks = [];

    // ══════════════════════════════════════════════════════════════════════
    // PATH A: REAL SIMPLER STEP-DOWN (cfg.simplerFromBeat)
    // ══════════════════════════════════════════════════════════════════════
    if (isSimpler) {
      const exactChunks = normalizeSimplerChunks(simplerFrom.chunks);
      const activeChunks = exactChunks.slice(0, Math.min(exactChunks.length, 6));
      spokenChunks = activeChunks;
      const glosses = activeChunks.map((c) => enGloss(c, false));

      emitTargetOpener();
      const greetBit = (!chosenKnown && !greetAlreadyKnown) ? `That's ${greet.m}. ` : "";
      sayEn(`${greetBit}Let's slow that right down and take those same words super easy this ${day} ${tod} ${momentClause}.`);

      const simplerLeads = [
        "First one, take it nice and slow:",
        "Next up from that same moment:",
        "Here's the next phrase at an easy pace:",
        "Take this one cleanly in your ear:",
        "Next one, super relaxed:",
        "And this phrase from just now:",
      ];

      const simplerFollows = [
        (g) => `That means ${g}.`,
        (g) => `Super handy whenever you want to say ${g}.`,
        (g) => `Just ${g}, nice and clear.`,
        (g) => `Right — ${g}.`,
        (g) => `Easy one to catch for ${g}.`,
        (g) => `That's ${g}, super natural once you hear it twice.`,
      ];

      for (let i = 0; i < activeChunks.length; i++) {
        const c = activeChunks[i];
        const g = glosses[i];
        sayEn(simplerLeads[i % simplerLeads.length]);
        sayTg(soloTarget(lang, c));
        if (startIdx >= 2 && hasDistinctLine(c)) {
          sayEn(`That means ${g}. Hear how it flows in a full line:`);
          sayTg(ensureSentencePunct(lang, c.line));
        } else {
          sayEn(simplerFollows[i % simplerFollows.length](g));
        }
      }

      sayEn("Now hear those exact same phrases together nice and easy:");
      const firstHalf = activeChunks.slice(0, Math.ceil(activeChunks.length / 2)).map((c) => c.p);
      const secondHalf = activeChunks.slice(Math.ceil(activeChunks.length / 2)).map((c) => c.p);
      if (firstHalf.length) sayTg(joinTargetGroup(lang, firstHalf));
      if (secondHalf.length) sayTg(joinTargetGroup(lang, secondHalf));
      if (activeChunks.length >= 2) {
        sayTg(joinTargetSentences(lang, greet.p, joinTargetPair(lang, activeChunks[0].p, activeChunks[activeChunks.length - 1].p)));
      }
      sayEn(`Way easier at that pace — no rush at all ${momentClause}.`);
    }

    // ══════════════════════════════════════════════════════════════════════
    // PATH B: BAND 3+ (B1–C2 / FLUENT COMPANION — 75–92% TARGET)
    // ══════════════════════════════════════════════════════════════════════
    else if (startIdx >= 3) {
      const customChunks = Array.isArray(cfg && cfg.verifiedChunks) && cfg.verifiedChunks.length ? cfg.verifiedChunks : null;
      const desiredPool = compact ? 12 : 10;
      const pickRes = customChunks
        ? { picked: customChunks }
        : pickRichLineChunks({
            lang,
            startIdx,
            heardConcepts,
            chapterNum: beatNum + 1,
            sessionSeed: sessionSeed + beatNum * 11,
            themePack: pack,
            seedSpec: cfg && cfg.seedSpec ? cfg.seedSpec : null,
            excludePhrases: effectiveExclude,
          }, desiredPool);

      const richPool = (pickRes.picked || []).slice(0, desiredPool);
      spokenChunks = richPool;

      const f0 = nativeFlows[(styleIdx) % nativeFlows.length];
      const f1 = nativeFlows[(styleIdx + 2) % nativeFlows.length];
      const f2 = nativeFlows[(styleIdx + 4) % nativeFlows.length];
      const f3 = nativeFlows[(styleIdx + 1) % nativeFlows.length];
      const f4 = nativeFlows[(styleIdx + 3) % nativeFlows.length];
      const f5 = nativeFlows[(styleIdx + 5) % nativeFlows.length];
      const f6 = nativeFlows[(styleIdx + 6) % nativeFlows.length];
      const f7 = nativeFlows[(styleIdx + 7) % nativeFlows.length];

      if (beatNum === 0) {
        emitTargetOpener();
        sayEn(`Happy ${day} ${tod} ${momentClause} — staying mostly in the language today.`);
      } else {
        sayTg(f0);
        const contB3 = [
          `Still with you ${momentClause} — staying right in the flow.`,
          `Rolling right along this ${tod} ${momentClause}.`,
          `Keeping the conversation flowing ${momentClause}.`,
          `Right here with you ${momentClause} — let's keep going.`,
          `Staying immersed this ${day} ${tod} ${momentClause}.`,
          `No rush at all ${momentClause} — staying in the language.`,
          `Drifting into ${cleanThemeTopic(theme)} ${momentClause}.`,
          `Keeping the pace natural ${momentClause}.`,
        ];
        sayEn(contB3[styleIdx % contB3.length]);
      }

      const lines = [];
      const emittedLineKeys = new Set();
      for (const c of richPool) {
        const txt = ensureSentencePunct(lang, hasDistinctLine(c) ? c.line : capFirstTarget(lang, c.p));
        const sig = normPhraseKey(txt);
        if (!sig || emittedLineKeys.has(sig)) continue;
        emittedLineKeys.add(sig);
        lines.push(txt);
      }

      // Block 1 (flowing multi-sentence native stream in 1 <voice> turn!)
      if (beatNum === 0) sayTg(f0);
      const split1 = Math.min(compact ? 5 : 4, lines.length);
      for (let i = 0; i < split1; i++) sayTg(lines[i]);
      if (compact) {
        sayTg(f3);
        if (nativeFlows.length >= 7) sayTg(f6);
      }

      const midCheckIns = [
        "Smooth steady rhythm — listen how these next lines flow:",
        "Staying right with that vibe — catch these next few:",
        "Nice natural cadence — keep riding the flow:",
        "Great ear — let's keep the conversation moving:",
        "Easy pace right now — hear how naturally these land:",
        "Right in the pocket — let's keep going:",
        "Love how light this feels — listen right through:",
        "Easy flow so far — keeping right on going:",
      ];
      sayEn(midCheckIns[styleIdx % midCheckIns.length]);

      // Block 2 (flowing multi-sentence native stream in 1 <voice> turn!)
      sayTg(f1);
      const split2 = Math.min(compact ? 9 : 7, lines.length);
      for (let i = split1; i < split2; i++) sayTg(lines[i]);
      if (compact) sayTg(f4);
      for (let i = split2; i < lines.length; i++) sayTg(lines[i]);
      sayTg(f2);
      if (compact) {
        sayTg(f5);
        if (nativeFlows.length >= 8) sayTg(f7);
      }

      const signOffs = [
        "Easy natural flow.",
        "Right with you.",
        "Nice smooth pace.",
        "Stay with it.",
        "All effortless today.",
        "Great listening groove.",
        "Smooth and relaxed.",
        "Keep rolling easy.",
      ];
      sayEn(signOffs[styleIdx % signOffs.length]);
    }

    // ══════════════════════════════════════════════════════════════════════
    // PATH C: BAND 2 (A2 / BILINGUAL CONVERSATIONAL — 45–62% TARGET)
    // ══════════════════════════════════════════════════════════════════════
    else if (startIdx === 2) {
      const customChunks = Array.isArray(cfg && cfg.verifiedChunks) && cfg.verifiedChunks.length ? cfg.verifiedChunks : null;
      const pickRes = customChunks
        ? { picked: customChunks }
        : pickRichLineChunks({
            lang,
            startIdx,
            heardConcepts,
            chapterNum: beatNum + 1,
            sessionSeed: sessionSeed + beatNum * 9,
            themePack: pack,
            seedSpec: cfg && cfg.seedSpec ? cfg.seedSpec : null,
            excludePhrases: effectiveExclude,
          }, 8);

      const b2Pool = (pickRes.picked || []).slice(0, 8);
      spokenChunks = b2Pool;
      const glosses = b2Pool.map((c) => enGloss(c, false));

      const f0 = nativeFlows[(styleIdx) % nativeFlows.length];
      const f1 = nativeFlows[(styleIdx + 2) % nativeFlows.length];
      const f2 = nativeFlows[(styleIdx + 4) % nativeFlows.length];

      if (beatNum === 0) {
        emitTargetOpener();
        const gBit = (!chosenKnown && !greetAlreadyKnown) ? `That's ${greet.m}. ` : "";
        const b2Welcomes = [
          `${gBit}Happy ${day} ${tod} ${momentClause} — mixing English with real local lines.`,
          `${gBit}Good ${tod} on a ${day} ${momentClause} — easy framing plus real sentences.`,
          `${gBit}${day} ${tod} ${momentClause} — hanging out in a balanced bilingual mix.`,
          `${gBit}Nice to spend ${day} ${tod} ${momentClause} mixing casual English with real speech.`,
          `${gBit}Easy ${day} ${tod} vibe ${momentClause} — moving through real everyday lines.`,
          `${gBit}Good to be here this ${day} ${tod} ${momentClause} — half English, half full flow.`,
          `${gBit}Settling into ${day} ${tod} ${momentClause} with real phrases inside full lines.`,
          `${gBit}Hope your ${day} ${tod} feels light ${momentClause} — diving into real local lines.`,
        ];
        sayEn(b2Welcomes[styleIdx % b2Welcomes.length]);
      } else {
        sayEn(buildContinuationLine(styleIdx, {
          day, tod, momentClause, themeTopic: cleanThemeTopic(theme),
        }));
      }

      const pairSetups = [
        [
          (a, b) => `Listen for ${a} and ${b} in real speech:`,
          (a, b) => `Start around ${a} and ${b} at natural pace:`,
          (a, b) => `First pair weaves ${a} and ${b} right in:`,
          (a, b) => `Kick off catching ${a} and ${b} naturally:`,
          (a, b) => `Hear how casually ${a} and ${b} land:`,
          (a, b) => `Spot ${a} and ${b} inside these two lines:`,
          (a, b) => `Tune into ${a} and ${b} at everyday speed:`,
          (a, b) => `Opening smoothly with ${a} and ${b}:`,
        ],
        [
          (a, b) => `Next up, hear ${a} and ${b} flow together:`,
          (a, b) => `Keep rolling as ${a} and ${b} come up:`,
          (a, b) => `Shift slightly — listen for ${a} and ${b}:`,
          (a, b) => `Moving on, catch ${a} and ${b} cleanly:`,
          (a, b) => `Another natural turn with ${a} and ${b}:`,
          (a, b) => `Building on that vibe with ${a} and ${b}:`,
          (a, b) => `Next two lines drop ${a} and ${b} in:`,
          (a, b) => `Follow the cadence around ${a} and ${b}:`,
        ],
        [
          (a, b) => `Later on, ${a} and ${b} pop up like this:`,
          (a, b) => `Now hear ${a} and ${b} move things along:`,
          (a, b) => `Third pair brings ${a} and ${b} into flow:`,
          (a, b) => `Notice how light ${a} and ${b} sound here:`,
          (a, b) => `Sliding into ${a} and ${b} at full pace:`,
          (a, b) => `Catch ${a} and ${b} in pure daily speech:`,
          (a, b) => `Another great pair around ${a} and ${b}:`,
          (a, b) => `Ride the rhythm as ${a} and ${b} land:`,
        ],
        [
          (a, b) => `And wrapping up, listen for ${a} and ${b}:`,
          (a, b) => `Last two lines bring ${a} and ${b} home:`,
          (a, b) => `Finish up catching ${a} and ${b} cleanly:`,
          (a, b) => `Final pair ties in ${a} and ${b}:`,
          (a, b) => `Close out the set hearing ${a} and ${b}:`,
          (a, b) => `One last turn with ${a} and ${b}:`,
          (a, b) => `Top it off with ${a} and ${b} flowing:`,
          (a, b) => `Rounding out the moment with ${a} and ${b}:`,
        ],
      ];

      for (let pairIdx = 0; pairIdx < 4; pairIdx++) {
        const cA = b2Pool[pairIdx * 2];
        const cB = b2Pool[pairIdx * 2 + 1];
        if (!cA) break;
        const gA = glosses[pairIdx * 2] || "that phrase";
        const gB = glosses[pairIdx * 2 + 1] || gA;
        sayEn(pairSetups[pairIdx][styleIdx % 8](gA, gB));
        const lineA = ensureSentencePunct(lang, hasDistinctLine(cA) ? cA.line : capFirstTarget(lang, cA.p));
        sayTg(lineA);
        if (cB) {
          const lineB = ensureSentencePunct(lang, hasDistinctLine(cB) ? cB.line : capFirstTarget(lang, cB.p));
          if (normPhraseKey(lineB) !== normPhraseKey(lineA)) sayTg(lineB);
        }
        // Weave natural native flow lines so Band 2 sits squarely in 48-58% target across all themes!
        if (pairIdx === 1) sayTg(f0);
        if (pairIdx === 2 && compact) sayTg(f1);
        if (pairIdx === 3) sayTg(compact ? f2 : f1);
      }

      const b2Closings = [
        `Balanced groove ${momentClause} — staying right here.`,
        `Smooth bilingual pace this ${tod} — no rush.`,
        `Easy rhythm ${momentClause} — locking right in.`,
        `Great mix today — staying right beside you.`,
        `Light and natural ${momentClause}.`,
        `Steady conversational flow this ${day} ${tod}.`,
        `Effortless listening ${momentClause}.`,
        `Landing smoothly — take it easy ${momentClause}.`,
      ];
      sayEn(b2Closings[styleIdx % b2Closings.length]);
    }

    // ══════════════════════════════════════════════════════════════════════
    // PATH D: BAND 0 (18–32% TARGET) & BAND 1 (30–46% TARGET)
    // 100% COMPREHENSIBLE INPUT — ZERO UNEXPLAINED FOREIGN WORDS ACROSS ALL 18 LANGUAGES!
    // ══════════════════════════════════════════════════════════════════════
    else {
      const customChunks = Array.isArray(cfg && cfg.verifiedChunks) && cfg.verifiedChunks.length ? cfg.verifiedChunks : null;
      const pickRes = customChunks
        ? { picked: customChunks }
        : pickChunksForUser({
            lang,
            startIdx,
            heardConcepts,
            chapterNum: beatNum + 1,
            sessionSeed: sessionSeed + beatNum * 7,
            themePack: pack,
            seedSpec: cfg && cfg.seedSpec ? cfg.seedSpec : null,
            maxChunks: 5,
            excludePhrases: effectiveExclude,
          });

      const picked = slotChunks(pickRes.picked, 5);
      spokenChunks = picked;
      const glosses = picked.map((c) => enGloss(c, false));
      const isBand1 = startIdx === 1;
      const usePunchyEn = isBand1 && !compact;

      const ctx = {
        day,
        tod,
        momentClause,
        greetGloss: greet.m,
        needGreetGloss: !chosenKnown && !greetAlreadyKnown,
        themeTopic: cleanThemeTopic(theme),
        firstGloss: glosses[0] || "that first word",
      };

      if (beatNum === 0) {
        emitTargetOpener();
        sayEn(buildWelcomeLine(styleIdx, ctx));
      } else {
        sayEn(buildContinuationLine(styleIdx, ctx));
      }

      const sumChunkChars = picked.reduce((a, c) => a + String(c.p || "").trim().length, 0);

      for (let i = 0; i < 5; i++) {
        const c = picked[i];
        const kind = classifyGloss(c, glosses[i]);
        sayEn(buildChunkSetup(styleIdx, i, kind, glosses[i], ctx, usePunchyEn));
        sayTg(soloTarget(lang, c));

        if (isBand1) {
          if (i === 1) {
            sayTg(joinTargetPair(lang, picked[0].p, picked[1].p));
          } else if (i === 2) {
            sayTg(joinTargetGroup(lang, [picked[0].p, picked[1].p, picked[2].p]));
          } else if (i === 3) {
            sayTg(joinTargetGroup(lang, [picked[3].p, picked[0].p, picked[1].p]));
          } else if (i === 4) {
            sayTg(joinTargetGroup(lang, [picked[4].p, picked[2].p, picked[3].p]));
          }
        } else {
          // Band 0 gentle anchored pairings in the SAME <voice> turn (keeps target ratio solidly 21-29%!)
          if (i === 2) {
            sayTg(joinTargetGroup(lang, [picked[0].p, picked[1].p, picked[2].p]));
          } else if (i === 4) {
            sayTg(joinTargetPair(lang, picked[3].p, picked[4].p));
          }
        }
      }

      // End-of-beat natural target-language recall sweep (100% anchored chunks + greeting!)
      sayEn(buildRecallLead(styleIdx, ctx, usePunchyEn));
      sayTg(joinTargetGroup(lang, [picked[0].p, picked[1].p, picked[2].p]));
      sayTg(joinTargetGroup(lang, [picked[3].p, picked[4].p]));
      sayTg(joinTargetSentences(lang, greet.p, joinTargetPair(lang, picked[0].p, picked[4].p)));
      if (isBand1 && sumChunkChars < 50) {
        sayTg(joinTargetGroup(lang, [picked[1].p, picked[2].p, picked[4].p]));
      }
      if (!isBand1 && sumChunkChars < 42) {
        sayTg(joinTargetGroup(lang, [picked[1].p, picked[2].p, picked[4].p]));
      }

      const charsBeforeClose = spans.reduce((acc, s) => acc + String(s[1] || "").length, 0);
      if (charsBeforeClose < 580) {
        sayTg(joinTargetGroup(lang, [picked[0].p, picked[2].p, picked[3].p]));
      }
      const closingText = buildClosingLine(styleIdx, ctx, usePunchyEn && charsBeforeClose >= 565);
      sayEn(closingText);
      const totalAfterClose = spans.reduce((acc, s) => acc + String(s[1] || "").length, 0);
      if (totalAfterClose < 615) {
        const extraCushions = [
          `Just let the sound of ${glosses[0]} and ${glosses[4]} sit lightly in your ear as you go.`,
          `Even hearing ${glosses[1]} and ${glosses[3]} once or twice like this makes them stick naturally.`,
          `Notice how comfortable ${glosses[0]} and ${glosses[2]} already feel without forcing anything.`,
          `Carry ${glosses[2]} and ${glosses[4]} lightly into the rest of your ${day} ${tod}.`,
          `Next time ${glosses[1]} or ${glosses[4]} comes up in real life, your ear will catch it right away.`,
          `No studying required — ${glosses[0]} through ${glosses[4]} are already settling into memory.`,
          `Keep your shoulders relaxed and let ${glosses[3]} and ${glosses[4]} ride along with your ${tod}.`,
          `You're building real intuition for ${glosses[0]} and ${glosses[1]} one calm minute at a time.`,
        ];
        sayEn(extraCushions[styleIdx % extraCushions.length]);
      }
    }

    void sanitizeCompanionTip(cfg && cfg.patternTip);

    const focusChunks = spokenChunks.map((c) => ({
      p: c.p,
      m: c.m,
      lang: c.lang || lang,
      kind: (isSimpler || c.source === "learning" || c.source === "known") ? "reinforce" : "new",
    }));
    const vocab = focusChunks.map((c) => c.p).join(" · ");
    const themeTitle = sanitizeEnglish((theme && theme.title) || `${day} · ${tod}`);
    const themeWhy = buildThemeWhy(theme, startIdx, momentClause, isSimpler);

    return {
      id: `beat-${lang}-b${startIdx}-${beatNum}-${(Math.abs(sessionSeed) % 100000).toString(36)}`,
      beatNum,
      themeId: theme.id,
      themeLabel: themeTitle,
      themeWhy,
      lang,
      bandProf: startIdx,
      goalProf: goalIdx,
      isCompanion: true,
      isScaffold: true,
      isSimpler,
      title: themeTitle,
      subtitle: shortMoment,
      focus: vocab,
      vocab,
      chunks: focusChunks,
      openerGreeting: greet.p,
      openerKnown: chosenKnown ? [chosenKnown] : [],
      spans,
      lastThought: spans.slice(-3).map((s) => s[1]).join(" "),
    };
  }

  // Thin backwards-compatible wrapper if anything still calls compileChapter
  function compileChapter(opts) {
    const cfg = opts || {};
    const beat0 = compileCompanionBeat({ ...cfg, beatNum: 0 });
    if (beat0.requiresLiveAi) return beat0;
    const beat1 = compileCompanionBeat({ ...cfg, beatNum: 1, excludePhrases: beat0.chunks.map((c) => c.p) });
    const beat2 = compileCompanionBeat({ ...cfg, beatNum: 2, excludePhrases: [...beat0.chunks, ...beat1.chunks].map((c) => c.p) });
    return {
      id: beat0.id,
      num: Math.max(1, Number(cfg.chapterNum) || 1),
      themeId: beat0.themeId,
      themeLabel: beat0.themeLabel,
      themeWhy: beat0.themeWhy,
      minProf: beat0.bandProf,
      bandProf: beat0.bandProf,
      goalProf: beat0.goalProf,
      isScaffold: true,
      title: beat0.title,
      why: beat0.themeWhy || beat0.subtitle,
      subtitle: beat0.subtitle,
      tracks: [{
        id: `${Math.max(1, Number(cfg.chapterNum) || 1)}-1`,
        title: beat0.title,
        focus: beat0.focus,
        vocab: beat0.vocab,
        chunks: beat0.chunks,
        levels: { 0: beat0.spans, 1: beat1.spans, 2: beat2.spans },
      }],
    };
  }

  const api = {
    compileCompanionBeat,
    compileChapter,
    compileLesson: compileChapter,
    pickChunksForUser,
    pickThemeForSession,
    pickKnownOpenerPhrases,
    formatMomentPhrase,
    normPhraseKey,
    SCENES: FALLBACK_THEMES,
  };

  if (root && typeof root === "object") root.LS_SCAFFOLD_ENGINE = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
