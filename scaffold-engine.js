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
    return toPureAscii(str).replace(/\bto\s+to\b/gi, "to").replace(/\s+([,.;!?])/g, "$1").replace(/\s{2,}/g, " ").trim();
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
  // LIVE COMPANION BEAT COMPILER (v28)
  //
  // One human friend talking with you in YOUR actual moment — knowing the day,
  // time of day, and what you're up to right now.
  //
  // ZERO Pimsleur tape drills, numbered word lists, ear-check quizzes,
  // multi-part lesson announcements, or fake classroom sign-offs.
  // Still 100% comprehensible at Band 0 & Band 1 (zero unexplained foreign words!)
  // and 100% vocab-aware (skips known / 3+ heard words!).
  // ════════════════════════════════════════════════════════════════════════

  function activityPhrase(activity, timeOfDay) {
    switch (String(activity || "auto").toLowerCase()) {
      case "coffee": return "making coffee and easing in";
      case "walking": return "out for a walk";
      case "commuting": return "on the move commuting";
      case "cooking": return "in the kitchen cooking";
      case "working": return "taking a quick breather from work";
      case "winding_down": return "winding down for the day";
      default: {
        const tod = String(timeOfDay || "morning").toLowerCase();
        if (tod.includes("early")) return "easing into the early morning";
        if (tod.includes("morning")) return "getting your morning rolling";
        if (tod.includes("midday")) return "right in the middle of the day";
        if (tod.includes("afternoon")) return "moving through the afternoon";
        if (tod.includes("evening")) return "settling into the evening";
        return "taking it easy late tonight";
      }
    }
  }

  const WARM_GREETINGS = {
    "es-AR": { p: "¡Buenas!", m: "hey" },
    "es-ES": { p: "¡Hola!", m: "hey" },
    "es-MX": { p: "¡Hola!", m: "hey" },
    "zh-CN": { p: "你好！", m: "hello" },
    "zh-TW": { p: "你好！", m: "hello" },
    "sv-SE": { p: "Hej!", m: "hey" },
    "fr-FR": { p: "Salut !", m: "hey" },
    "de-DE": { p: "Hallo!", m: "hey" },
    "it-IT": { p: "Ciao!", m: "hey" },
    "pt-BR": { p: "Oi!", m: "hey" },
    "ja-JP": { p: "こんにちは。", m: "hello" },
    "ko-KR": { p: "안녕!", m: "hey" },
    "nl-NL": { p: "Hoi!", m: "hey" },
    "ru-RU": { p: "Привет!", m: "hey" },
    "ar-SA": { p: "مرحبا!", m: "hello" },
    "hi-IN": { p: "नमस्ते।", m: "hello" },
    "tr-TR": { p: "Merhaba!", m: "hello" },
    "pl-PL": { p: "Cześć!", m: "hey" },
    "vi-VN": { p: "Chào bạn!", m: "hey" },
    "en-US": { p: "Hey!", m: "hey" },
  };

  function greetingForLang(lang) {
    if (WARM_GREETINGS[lang]) return WARM_GREETINGS[lang];
    const pref = String(lang || "").split("-")[0].toLowerCase();
    for (const [k, v] of Object.entries(WARM_GREETINGS)) {
      if (k.toLowerCase().startsWith(pref + "-")) return v;
    }
    return { p: "Hola!", m: "hey" };
  }

  function pickKnownOpenerPhrases(heardConcepts, lang, maxCount = 3) {
    if (!heardConcepts || typeof heardConcepts !== "object") return [];
    const list = [];
    for (const [rawKey, val] of Object.entries(heardConcepts)) {
      if (!val || typeof val !== "object") continue;
      const cLang = val.lang || (rawKey.includes("|") ? rawKey.split("|")[0] : "");
      if (cLang !== lang) continue;
      const count = Number(val.count || 0);
      if (val.status === "known" || count >= 3) {
        const phrase = String(val.phrase || "").trim();
        if (phrase && phrase.length <= 28) list.push({ phrase, count });
      }
    }
    list.sort((a, b) => b.count - a.count);
    const out = [];
    const seen = new Set();
    for (const item of list) {
      const k = normPhraseKey(item.phrase);
      if (!k || seen.has(k)) continue;
      seen.add(k);
      out.push(item.phrase);
      if (out.length >= maxCount) break;
    }
    return out;
  }

  function companionOpener(world, seed, hasKnownOpener, greetGloss) {
    const day = sanitizeEnglish(world.dayName || "today");
    const tod = sanitizeEnglish(world.timeOfDay || "morning");
    const custom = sanitizeEnglish(world.customNote || "");
    const act = activityPhrase(world.activity, tod);
    const glossBit = hasKnownOpener ? "" : `That's just ${greetGloss}. `;
    if (custom) {
      const customLines = [
        `${glossBit}Happy ${day} ${tod}. Sounds like you're ${custom} right now, so let's keep rolling with a few fresh ones.`,
        `${glossBit}Good ${tod} on a ${day}. Since you're ${custom}, let's weave in a few new words while we hang out.`,
        `${glossBit}Happy ${day} ${tod}. Nice that you're ${custom} right now, I'm right here with you.`,
      ];
      return customLines[seed % customLines.length];
    }
    const baseLines = [
      `${glossBit}Happy ${day} ${tod}. Good to hang out while you're ${act}. Let's jump right into a few fresh ones.`,
      `${glossBit}Good ${tod}. Happy ${day}. While you're ${act}, let's bring a few new phrases into the mix.`,
      `${glossBit}${day} ${tod} already. While you're ${act}, let's build right off what you already know.`,
    ];
    return baseLines[seed % baseLines.length];
  }

  function companionContinuation(world, beatNum, seed) {
    const day = sanitizeEnglish(world.dayName || "today");
    const tod = sanitizeEnglish(world.timeOfDay || "morning");
    const custom = sanitizeEnglish(world.customNote || "");
    const act = custom || activityPhrase(world.activity, tod);
    const bridges = [
      `Still here with you while you're ${act}. Something else that comes up all the time on a ${day} ${tod} just crossed my mind.`,
      `Anyway, as you keep ${act} this ${day} ${tod}, here are a few more everyday words worth knowing.`,
      `Oh, and that actually reminds me, while we're hanging out this ${tod}, there are a few other really common phrases you'll hear everywhere.`,
      `Still walking along with you this ${day} ${tod}. Let's drift into a few fresh ones.`,
    ];
    return bridges[(seed + beatNum) % bridges.length];
  }

  function defaultCompanionNote(lang) {
    if (/^zh/i.test(lang)) return "One nice thing about Mandarin is that words don't change endings for who's talking or for past and present, so you just line them up in order.";
    if (/^es/i.test(lang)) return "What's great about Spanish is how easily two short phrases sit right next to each other without needing a long formal sentence.";
    if (/^sv/i.test(lang)) return "One cool thing about Swedish is that the verbs stay the same no matter who's talking, so once a phrase clicks, you can use it anywhere.";
    if (/^ja/i.test(lang)) return "Japanese stays super clean by leaving out whatever's already obvious and putting the main feeling right at the end.";
    if (/^ko/i.test(lang)) return "Korean usually sets up the context first and lands on the reaction at the end, which makes quick everyday replies really smooth.";
    return "You really don't need long textbook sentences to sound natural, just putting two short honest phrases together carries most real conversations.";
  }

  function compileCompanionBeat(cfg) {
    const lang = (cfg && cfg.lang) || "es-AR";
    const startIdx = Math.max(0, Math.min(6, Number(cfg && cfg.startIdx) || 0));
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
        spans: [],
        chunks: [],
      };
    }

    const { theme, pack } = pickThemeForSession(lang, sessionSeed + beatNum, recentThemeIds, heardConcepts);
    const customChunks = Array.isArray(cfg && cfg.verifiedChunks) && cfg.verifiedChunks.length ? cfg.verifiedChunks : null;
    const pickResult = customChunks
      ? { picked: customChunks, skippedKnownCount: 0, reinforcedCount: 0, freshCount: customChunks.length }
      : pickChunksForUser({
          lang,
          startIdx,
          heardConcepts,
          chapterNum: beatNum + 1,
          sessionSeed: sessionSeed + beatNum * 7,
          themePack: pack,
          seedSpec: cfg && cfg.seedSpec ? cfg.seedSpec : null,
          maxChunks: 5,
          excludePhrases,
        });

    const picked = slotChunks(pickResult.picked, 5);
    const m = picked.map((c) => enGloss(c, false));
    const seed = Math.abs(sessionSeed + beatNum * 13);
    const isBeginner = startIdx <= 1;
    const isB1Plus = startIdx >= 3;
    const tip = sanitizeEnglish((cfg && cfg.patternTip) || (pack && pack.tip) || defaultCompanionNote(lang));
    const day = sanitizeEnglish(world.dayName || "today");
    const tod = sanitizeEnglish(world.timeOfDay || "morning");
    const custom = sanitizeEnglish(world.customNote || "");
    const moment = custom || activityPhrase(world.activity, tod);
    const greet = greetingForLang(lang);
    const knownOpeners = pickKnownOpenerPhrases(heardConcepts, lang, 3);

    const spans = [];
    const sayEn = (txt) => {
      const clean = sanitizeEnglish(txt);
      if (clean) spans.push(["en", clean]);
    };
    const sayTg = (txt) => {
      const clean = String(txt || "").trim();
      if (clean) spans.push([lang, clean]);
    };

    // Format a target phrase so it flows inline inside a spoken sentence with natural intonation
    function inlineTg(rawPhrase, withComma = true) {
      let s = String(rawPhrase || "").trim();
      if (!s) return "";
      if (withComma && !/[.?!。？！,，、]$/.test(s)) {
        s += isCjk(lang) ? "，" : ",";
      }
      return s;
    }

    // Classify English gloss so inline English grammar around every target word sounds 100% human
    function classifyGloss(chunk, gloss) {
      const g = String(gloss || "").trim().toLowerCase();
      const role = String(chunk?.role || "").toLowerCase();
      if (/\?$/.test(chunk?.m || "") || /^(where is|how are|do you|shall we|could |can |is now|got a|are you|hey, what is)/.test(g)) {
        return "question";
      }
      if (/^to\s+[a-z]/.test(g)) return "infinitive";
      if (
        role === "noun" || role === "noun2" ||
        /^(the |a |an |some |one )/.test(g) ||
        /^(water|coffee|tea|bread|food|work|home|today|tomorrow|tonight|morning|evening|night|rain)$/.test(g)
      ) {
        return "noun";
      }
      return "expression";
    }

    // Open IMMEDIATELY in the target language using what the user already knows!
    function emitTargetOpener() {
      if (knownOpeners.length > 0) {
        const joined = knownOpeners.length === 1
          ? joinTargetSentences(lang, greet.p, capFirstTarget(lang, knownOpeners[0]))
          : joinTargetSentences(lang, greet.p, joinTargetPair(lang, knownOpeners[0], knownOpeners[1]));
        sayTg(joined);
      } else {
        sayTg(greet.p);
      }
    }

    // Weave one fresh chunk INLINE inside a forward-moving real-world companion thought
    // (ZERO back-to-back flashcard repeats, ZERO parallel sentence translation!)
    function emitIntroThought(idx, slot) {
      const c = picked[idx];
      const gloss = m[idx];
      const kind = classifyGloss(c, gloss);
      const tg = inlineTg(c.p, true);
      const v = (seed + slot + beatNum) % 3;

      if (kind === "noun") {
        if (slot === 0) {
          if (v === 0) {
            sayEn(`I was just thinking about how weirdly grounding it is on a ${day} ${tod} to slow down for a second and actually notice`);
            sayTg(tg);
            sayEn(`${gloss}, just taking a breath instead of rushing straight into the next thing.`);
          } else if (v === 1) {
            sayEn(`Honestly, whenever a ${day} ${tod} starts feeling a little busy, my mind always drifts straight to`);
            sayTg(tg);
            sayEn(`${gloss}, and everything immediately feels a notch calmer.`);
          } else {
            sayEn(`Funny how while you're ${moment}, something simple like`);
            sayTg(tg);
            sayEn(`${gloss}, can totally reset the pace of your ${tod}.`);
          }
        } else if (slot === 1) {
          if (v === 0) {
            sayEn(`And right along with that, you start picturing`);
            sayTg(tg);
            sayEn(`${gloss}, the kind of everyday detail you barely notice until you actually pause for a minute.`);
          } else if (v === 1) {
            sayEn(`Then half a minute later you end up thinking about`);
            sayTg(tg);
            sayEn(`${gloss}, which is one of those words you hear people drop constantly in casual conversation.`);
          } else {
            sayEn(`And if we're just drifting through the ${tod}, it's super easy to bring up`);
            sayTg(tg);
            sayEn(`${gloss}, without overthinking a single word of grammar.`);
          }
        } else if (slot === 2) {
          sayEn(`Later on, once this ${tod} opens up a bit, you might even run into`);
          sayTg(tg);
          sayEn(`${gloss}, and it'll already sound completely familiar in your ear.`);
        } else if (slot === 3) {
          sayEn(`Oh, and speaking of everyday stuff that pops up out of nowhere on a ${day}, there's`);
          sayTg(tg);
          sayEn(`${gloss}, super handy to keep tucked in the back of your head.`);
        } else {
          sayEn(`And before this ${tod} wraps up, one more everyday word that fits right into the scene is`);
          sayTg(tg);
          sayEn(`${gloss}, easy to catch the moment someone says it nearby.`);
        }
        return;
      }

      if (kind === "infinitive") {
        const bareVerb = gloss.replace(/^to\s+/i, "");
        if (slot === 0) {
          sayEn(`Even on an ordinary ${day} ${tod}, part of me always starts daydreaming about getting a little space`);
          sayTg(tg);
          sayEn(`to ${bareVerb}, without staring at a screen or checking the clock once.`);
        } else if (slot === 1) {
          sayEn(`And honestly, half the fun of a slower ${tod} is just feeling in the mood`);
          sayTg(tg);
          sayEn(`to ${bareVerb}, whenever the window opens up.`);
        } else if (slot === 2) {
          sayEn(`It's funny how quickly your head clears when you give yourself twenty minutes`);
          sayTg(tg);
          sayEn(`to ${bareVerb}, just moving at your own pace.`);
        } else if (slot === 3) {
          sayEn(`Another super useful action word that locals reach for all the time is`);
          sayTg(tg);
          sayEn(`to ${bareVerb}, especially when you're chatting about what sounds good later.`);
        } else {
          sayEn(`And if the mood hits later this ${day} ${tod}`);
          sayTg(tg);
          sayEn(`to ${bareVerb}, you've got that exact verb sitting right on the tip of your tongue.`);
        }
        return;
      }

      if (kind === "question") {
        const qClean = gloss.replace(/\?+$/, "");
        if (slot % 2 === 0) {
          sayEn(`If you're actually out chatting with someone today and want to ask ${qClean}, you just lean in and say`);
          sayTg(ensureSentencePunct(lang, c.p));
          sayEn(`Super relaxed, zero stiffness, just how people actually ask it out loud.`);
        } else {
          sayEn(`Or say you're checking in casually and want to ask ${qClean}, locals basically just toss out`);
          sayTg(ensureSentencePunct(lang, c.p));
          sayEn(`It opens the conversation right up without sounding like a phrasebook.`);
        }
        return;
      }

      // Natural everyday expressions / reactions / descriptors
      if (slot === 0) {
        sayEn(`You know that relaxed moment on a ${day} ${tod} when you just look around and think`);
        sayTg(tg);
        sayEn(`${gloss}, the exact kind of phrase people drop ten times a day without even trying.`);
      } else if (slot === 1) {
        sayEn(`And when the vibe is easy like that, it feels totally natural to toss out`);
        sayTg(tg);
        sayEn(`${gloss}, right in the middle of hanging out.`);
      } else if (slot === 2) {
        sayEn(`What I really like is how a short little phrase like`);
        sayTg(tg);
        sayEn(`${gloss}, carries so much warmth on its own without needing a whole formal speech.`);
      } else if (slot === 3) {
        sayEn(`Oh, and if you're talking with a friend later today and want to say ${gloss}, you just drop`);
        sayTg(tg);
        sayEn(`and keep right on talking.`);
      } else {
        sayEn(`And one last everyday expression that fits a ${day} ${tod} effortlessly is`);
        sayTg(tg);
        sayEn(`${gloss}, super natural whenever you want to keep things light.`);
      }
    }

    // Organic second-pass callback: brings words back inside BRAND-NEW forward-moving thoughts
    // (NEVER "Here's X and Y again: X, Y"!)
    function emitCallbackArc() {
      const k0 = classifyGloss(picked[0], m[0]);
      const k1 = classifyGloss(picked[1], m[1]);
      const k2 = classifyGloss(picked[2], m[2]);
      const k3 = classifyGloss(picked[3], m[3]);
      const k4 = classifyGloss(picked[4], m[4]);

      // Callback 1: weave chunk 0 & chunk 1 into a new forward-looking reflection on the day
      sayEn(`Funny how five minutes ago we were just settling in while you're ${moment}, and now your ear is already catching`);
      sayTg(inlineTg(picked[0].p, true));
      sayEn(`without even pausing to translate it, and right beside that thought sits`);
      sayTg(inlineTg(picked[1].p, true));
      sayEn(k1 === "noun" ? `just blending straight into the ${tod}.` : `sounding way more natural the second time around.`);

      // Callback 2: weave chunk 2 & chunk 3 into a later-today mental picture
      if (k2 === "infinitive" || k3 === "infinitive") {
        sayEn(`Even if today stays pretty low-key, it's nice imagining having a little pocket of time later for`);
        sayTg(inlineTg(picked[2].p, true));
        sayEn(`or just keeping`);
        sayTg(inlineTg(picked[3].p, true));
        sayEn(`somewhere on the radar for the rest of the week.`);
      } else {
        sayEn(`If you step outside for a few minutes later this ${day}, notice how easily`);
        sayTg(inlineTg(picked[2].p, true));
        sayEn(`and`);
        sayTg(inlineTg(picked[3].p, true));
        sayEn(`pop right back into your head when you're not even trying to study.`);
      }

      // Callback 3: Band 2 gets a single natural full target sentence (from lexicon .line if available & distinct),
      // while Band 0/1 weaves chunk 4 cleanly inline with zero unexplained foreign words!
      if (!isBeginner && picked[4].line && picked[4].line.toLowerCase() !== picked[4].p.toLowerCase()) {
        sayEn(`Here's how someone around here might actually drop ${m[4]} in the wild:`);
        sayTg(ensureSentencePunct(lang, picked[4].line));
        sayEn(`Nothing forced about it, just real everyday rhythm.`);
      } else {
        sayEn(`And whether the rest of this ${day} ${tod} stays chill or picks up speed, you've already got`);
        sayTg(inlineTg(picked[4].p, true));
        sayEn(k4 === "question" ? `ready whenever you feel like opening a quick chat.` : `sitting right there in your pocket.`);
      }

      // Warm closing back into their real moment
      if (k0 !== "question") {
        sayEn(`Take it easy for a bit, no rush at all while you're ${moment}, and I'm right here with you.`);
      } else {
        sayEn(`No rush at all while you're ${moment}, I'll stay right here with you as the ${tod} rolls on.`);
      }
    }

    if (isB1Plus) {
      // B1+ Continuous Companion: rich, non-repeating real target lines woven with light companion bridges!
      const extraPick = pickChunksForUser({
        lang,
        startIdx,
        heardConcepts,
        chapterNum: beatNum + 2,
        sessionSeed: sessionSeed + beatNum * 29 + 5,
        themePack: pack,
        seedSpec: cfg && cfg.seedSpec ? cfg.seedSpec : null,
        maxChunks: 10,
        excludePhrases: [...excludePhrases, ...picked.map((c) => c.p)],
      });
      const richPool = [...picked];
      const seenPool = new Set(picked.map((c) => normPhraseKey(c.p)));
      for (const c of (extraPick?.picked || [])) {
        const k = normPhraseKey(c.p);
        if (!k || seenPool.has(k)) continue;
        seenPool.add(k);
        richPool.push(c);
        if (richPool.length >= 10) break;
      }

      if (beatNum === 0) {
        emitTargetOpener();
        sayEn(`Happy ${day} ${tod}, while you're ${moment}, let's stay mostly in the language and keep it flowing.`);
      } else {
        sayTg(knownOpeners.length ? ensureSentencePunct(lang, capFirstTarget(lang, knownOpeners[0])) : greet.p);
        sayEn(`Still hanging out with you this ${day} ${tod} while you're ${moment}.`);
      }

      const bridges = [
        `Keeping the conversation moving, listen for`,
        `And when things shift a bit, you'll catch`,
        `Right along that same vibe, notice`,
        `And here's another natural one with`,
      ];
      const emittedLines = new Set();
      for (let i = 0; i < richPool.length; i++) {
        const c = richPool[i];
        const lineTxt = ensureSentencePunct(lang, (c.line && c.line.trim()) || c.p);
        const sig = normPhraseKey(lineTxt);
        if (emittedLines.has(sig)) continue;
        emittedLines.add(sig);
        if (i === 2 || i === 5 || i === 8) {
          sayEn(`${bridges[i % bridges.length]} ${enGloss(c, false)} right inside this line.`);
        }
        sayTg(lineTxt);
        if (i === 4) {
          sayEn(tip);
        }
      }
      // Varied natural closing reflections weaving core chunks inline (zero repeated boilerplate!)
      const b1Leads = [
        `Nice rhythm through all of those, notice how effortlessly`,
        `And right next to that,`,
        `Plus everyday connectors like`,
        `Or quick natural reactions like`,
        `And even casual phrases like`,
      ];
      const b1Tails = [
        `lands cleanly when you hear it at full speed.`,
        `keeps a real conversation moving without feeling stiff.`,
        `glue two thoughts together the way locals actually speak.`,
        `carry half the warmth of a quick hangout.`,
        `blend right into your ${day} ${tod} without slowing you down.`,
      ];
      for (let j = 0; j < Math.min(5, richPool.length); j++) {
        const c = richPool[j];
        sayEn(b1Leads[j]);
        sayTg(inlineTg(c.p, true));
        sayEn(b1Tails[j]);
      }
      sayEn(`No rush at all while you're ${moment}, just stay with the flow.`);
    } else {
      // Band 0, 1, 2: Open immediately in target language + what you know, then flow through 5 real thoughts!
      if (beatNum === 0) {
        emitTargetOpener();
        sayEn(companionOpener(world, seed, knownOpeners.length > 0, greet.m));
      } else {
        sayEn(companionContinuation(world, beatNum, seed));
      }

      emitIntroThought(0, 0);
      emitIntroThought(1, 1);
      emitIntroThought(2, 2);

      // One chilled, natural companion pattern observation mid-beat
      sayEn(tip);

      emitIntroThought(3, 3);
      emitIntroThought(4, 4);

      emitCallbackArc();
    }

    const focusChunks = picked.slice(0, pickResult.picked.length || 5).map((c) => ({
      p: c.p,
      m: c.m,
      lang: c.lang || lang,
    }));
    const vocab = focusChunks.map((c) => c.p).join(" · ");

    return {
      id: `beat-${lang}-b${startIdx}-${beatNum}-${(sessionSeed % 100000).toString(36)}`,
      beatNum,
      themeId: theme.id,
      lang,
      bandProf: startIdx,
      goalProf: goalIdx,
      isCompanion: true,
      isScaffold: true,
      title: `${day} · ${tod}`,
      subtitle: custom || activityPhrase(world.activity, tod),
      focus: vocab,
      vocab,
      chunks: focusChunks,
      openerGreeting: greet.p,
      openerKnown: knownOpeners,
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
      minProf: beat0.bandProf,
      bandProf: beat0.bandProf,
      goalProf: beat0.goalProf,
      isScaffold: true,
      title: beat0.title,
      why: beat0.subtitle,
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
    SCENES: FALLBACK_THEMES,
  };

  if (root && typeof root === "object") root.LS_SCAFFOLD_ENGINE = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
