// Language Stream — Comprehensible-Input Companion Scaffold Compiler (v21)
// Zero-dependency browser/Node module exporting:
//   window.LS_SCAFFOLD_ENGINE = { compileChapter, pickChunksForUser, SCENES }
//
// Core Invariants (v21):
//   1. STRICT COMPREHENSIBLE INPUT AT STARTING LEVELS (Band 0 & Band 1):
//      - Introduces ONLY 4 short, atomic chunks per track.
//      - NEVER throws unexplained words or untranslated .line sentences at beginners!
//      - Explicitly states what EVERY chunk means in the listener's native language
//        ("This means '...'", "That's '...'") BEFORE and AFTER hearing it solo,
//        and ONLY combines two chunks AFTER both have been explicitly taught & anchored.
//   2. DIRECT 2ND-PERSON CARING COMPANION VOICE ("you & me") — NEVER 3rd-person stories
//      about fictional characters, ZERO grammar jargon, ZERO non-ASCII in "en" spans.
//   3. Personalizes to heardConcepts: skips known chunks (status==="known" || count>=4),
//      reinforces 1-2 learning chunks (count>=1 && status!=="known"), picks fresh chunks.
//   4. Band 2+ (A2/B1/B2/C1/C2): Still anchors all 5 focus chunks explicitly with their
//      meanings in Stage 0 before opening into richer .line conversational flow in
//      Stages 1-2 (reaching 100% pure target ONLY at B1+ Stage 2).
//   5. 3-Language (Second Target) requires Live AI — cleanly returns { requiresLiveAi: true }.

(function (root) {
  "use strict";

  const ROLE_ORDER = ["greet", "order", "polite", "react", "flow", "bye"];

  const ROLE_ALIASES = {
    greet: "greet",
    greeting: "greet",
    hello: "greet",
    opener: "greet",
    order: "order",
    food: "order",
    drink: "order",
    request: "order",
    polite: "polite",
    thanks: "polite",
    courtesy: "polite",
    react: "react",
    reaction: "react",
    agree: "react",
    flow: "flow",
    time: "flow",
    story: "flow",
    chat: "flow",
    filler: "flow",
    bye: "bye",
    farewell: "bye",
    closing: "bye",
  };

  const DEFAULT_TIER_CODES = ["0", "A1", "A2", "B1", "B2", "C1", "C2"];

  const JARGON_RE = /\b(verbs?|tenses?|infinitives?|pronouns?|subjunctives?|imperatives?|conjugations?|conjugate|particles?|voseo|grammar|grammatical|nouns?|adjectives?|adverbs?|prepositions?|syntax|morphology)\b/gi;

  // ════════════════════════════════════════════════════════════════════════
  // PURE ASCII & TEXT UTILITIES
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
    const ascii = toPureAscii(str).replace(JARGON_RE, "phrase");
    return ascii.replace(/\s+([,.;!?])/g, "$1").replace(/\s{2,}/g, " ").trim();
  }

  function enGloss(chunk, useAlt) {
    const raw = sanitizeEnglish(chunk && chunk.m ? chunk.m : "");
    if (!raw) return "that phrase";
    const parts = raw.split(/[\/;|]/).map((s) => s.trim()).filter(Boolean);
    const chosen = (useAlt && parts.length > 1 ? parts[1] : parts[0]) || raw;
    const clean = chosen.replace(/[.]+$/, "").trim();
    if (/^I(\b|')/.test(clean)) return clean;
    return clean.charAt(0).toLowerCase() + clean.slice(1);
  }

  function isCjk(lang) {
    return /^(zh|ja)/i.test(String(lang || ""));
  }

  function isArabic(lang) {
    return /^ar/i.test(String(lang || ""));
  }

  function isHindi(lang) {
    return /^hi/i.test(String(lang || ""));
  }

  function stripEndPunct(str) {
    return String(str || "").trim().replace(/[.。!！?？,，、;；।]+$/u, "").trim();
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

  function cleanSoloChunk(lang, chunk) {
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
  // LEXICON NORMALIZATION & CHUNK SELECTION (pickChunksForUser)
  // ════════════════════════════════════════════════════════════════════════

  function inferRoleFromMeaning(meaning, idx) {
    const m = String(meaning || "").toLowerCase();
    if (/\b(bye|goodbye|see you|tomorrow|later|text me|goodnight)\b/.test(m)) return "bye";
    if (/\b(hello|hi|morning|evening|how are|how is|what is up|long time|good time|second)\b/.test(m)) return "greet";
    if (/\b(thank|please|excuse|sorry|trouble|appreciate|no problem|welcome|pardon)\b/.test(m)) return "polite";
    if (/\b(coffee|tea|water|bill|check|order|bring|have|dish|snack|another|cup|bread|menu)\b/.test(m)) return "order";
    if (/\b(sudden|end|while|easy|honest|way|wait|hopefully|ask me|slow|rush)\b/.test(m)) return "flow";
    if (/\b(yes|okay|good|great|cool|crazy|serious|spot on|sure|course|awesome|worries|matter)\b/.test(m)) return "react";
    return ROLE_ORDER[idx % ROLE_ORDER.length];
  }

  function normalizeRole(role, meaning, idx) {
    const key = String(role || "").trim().toLowerCase();
    if (ROLE_ALIASES[key]) return ROLE_ALIASES[key];
    return inferRoleFromMeaning(meaning, idx);
  }

  function defaultMeaningForRole(role) {
    switch (role) {
      case "greet": return "hello";
      case "order": return "one coffee please";
      case "polite": return "thank you";
      case "react": return "sounds good";
      case "flow": return "no rush";
      case "bye": return "see you soon";
      default: return "good to be here";
    }
  }

  function normalizeChunk(raw, lang, tier, idx) {
    if (!raw) return null;
    const p = String(raw.p || raw.phrase || raw.text || "").trim();
    if (!p) return null;
    const m = sanitizeEnglish(raw.m || raw.meaning || raw.en || "") || defaultMeaningForRole(ROLE_ORDER[idx % ROLE_ORDER.length]);
    const role = normalizeRole(raw.role, m, idx);
    const line = String(raw.line || raw.sentence || raw.full || raw.ex || "").trim() || p;
    return {
      p,
      m,
      role,
      line,
      lang: raw.lang || lang,
      tier: Number.isFinite(tier) ? tier : 0,
      source: raw.source || "fresh",
    };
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

  function extractShortGlossFromEnglish(enText, role) {
    const clean = sanitizeEnglish(enText || "");
    if (!clean) return defaultMeaningForRole(role);
    const firstClause = clean.split(/--| - |\.|!|\?|;/)[0].trim();
    const words = firstClause.split(/\s+/).filter(Boolean);
    let sliced = words.length > 5 ? words.slice(0, 5) : words.slice();
    while (sliced.length > 2 && /^(for|to|of|with|in|on|at|the|a|an|and|or|by|from|into)$/i.test(sliced[sliced.length - 1])) {
      sliced.pop();
    }
    if (sliced.length >= 2) return sliced.join(" ").toLowerCase();
    return defaultMeaningForRole(role);
  }

  function synthesizeFallbackChunks(lang, seedSpec, heardConcepts) {
    const out = [];
    const seen = new Set();

    function pushCandidate(p, m, role, line) {
      const phrase = String(p || "").trim();
      if (!phrase) return;
      const key = phrase.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      const r = normalizeRole(role, m, out.length);
      out.push({
        p: phrase,
        m: sanitizeEnglish(m) || defaultMeaningForRole(r),
        role: r,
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
        const phrase = String(pair[1] || "").trim();
        if (!phrase) continue;
        let enHint = "";
        if (i + 1 < lines.length && Array.isArray(lines[i + 1]) && lines[i + 1][0] === "en") {
          enHint = lines[i + 1][1];
        } else if (i > 0 && Array.isArray(lines[i - 1]) && lines[i - 1][0] === "en") {
          enHint = lines[i - 1][1];
        }
        const role = ROLE_ORDER[out.length % ROLE_ORDER.length];
        const gloss = extractShortGlossFromEnglish(enHint, role);
        pushCandidate(phrase, gloss, role, phrase);
      }
    }

    if (seedSpec && typeof seedSpec.sampleIntro === "string" && seedSpec.sampleIntro.trim()) {
      const intro = seedSpec.sampleIntro.trim();
      const parts = intro.split(/[,，、。.!?！？]+/).map((s) => s.trim()).filter((s) => s.length >= 2);
      for (const part of parts) {
        if (out.length >= 5) break;
        const role = ROLE_ORDER[out.length % ROLE_ORDER.length];
        pushCandidate(part, defaultMeaningForRole(role), role, intro);
      }
    }

    if (out.length < 4 && heardConcepts && typeof heardConcepts === "object") {
      for (const [k, v] of Object.entries(heardConcepts)) {
        if (out.length >= 5) break;
        if (!v || typeof v !== "object") continue;
        const cLang = v.lang || (k.includes("|") ? k.split("|")[0] : "");
        if (cLang !== lang) continue;
        if (v.phrase) {
          pushCandidate(v.phrase, v.meaning || defaultMeaningForRole(ROLE_ORDER[out.length % ROLE_ORDER.length]), "", v.phrase);
        }
      }
    }

    const emergencySeeds = [
      { p: "Hello!", m: "hello", role: "greet", line: "Hello! Nice to see you today." },
      { p: "One coffee, please.", m: "one coffee please", role: "order", line: "One coffee, please." },
      { p: "Thank you!", m: "thank you", role: "polite", line: "Thank you so much." },
      { p: "Sounds good!", m: "sounds good", role: "react", line: "Sounds good to me." },
      { p: "See you soon!", m: "see you soon", role: "bye", line: "See you soon!" },
    ];
    if (out.length === 0) {
      for (let i = 0; out.length < 4 && i < emergencySeeds.length; i++) {
        const e = emergencySeeds[i];
        pushCandidate(e.p, e.m, e.role, e.line);
      }
    }

    return out;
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
      const normKey = phrase.toLowerCase();
      const count = Number(val.count || 0);
      const isKnown = val.status === "known" || count >= 4;
      const isLearning = !isKnown && count >= 1;

      const record = {
        phrase,
        meaning: sanitizeEnglish(val.meaning || ""),
        count,
        status: val.status || (isKnown ? "known" : "learning"),
        isKnown,
        isLearning,
      };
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

  function pickChunksForUser(opts) {
    const {
      lang,
      startIdx = 0,
      heardConcepts = {},
      chapterNum = 1,
      trackOffset = 0,
      seedSpec = null,
      maxChunks = null,
      excludePhrases = null,
    } = opts || {};

    const bucket = Math.min(3, Math.max(0, Number(startIdx) || 0));
    // Keep starting levels tight & digestible: ONLY 4 chunks at Band 0 & 1, 5 chunks at Band 2+!
    const desiredCount = Number(maxChunks) > 0 ? Number(maxChunks) : (bucket <= 1 ? 4 : 5);
    const pageIdx = Math.max(0, (Math.max(1, Number(chapterNum) || 1) - 1) * 2 + Math.max(0, Number(trackOffset) || 0));
    const excludeSet = new Set(
      Array.isArray(excludePhrases)
        ? excludePhrases.map((s) => String(s || "").trim().toLowerCase()).filter(Boolean)
        : []
    );

    const { map: conceptMap, knownKeys, learningList } = indexHeardConceptsForLang(heardConcepts, lang);

    const langDb = getLexiconForLang(lang);
    const tierOrder = tierSearchOrder(bucket);
    const allCandidates = [];
    const seenLex = new Set();

    if (langDb) {
      for (const t of tierOrder) {
        const list = extractTierList(langDb, t);
        for (let i = 0; i < list.length; i++) {
          const norm = normalizeChunk(list[i], lang, t, i);
          if (!norm) continue;
          const k = norm.p.toLowerCase();
          if (seenLex.has(k)) continue;
          seenLex.add(k);
          allCandidates.push(norm);
        }
      }
    }

    if (allCandidates.length === 0) {
      const fallbacks = synthesizeFallbackChunks(lang, seedSpec, heardConcepts);
      for (const fb of fallbacks) {
        const k = fb.p.toLowerCase();
        if (seenLex.has(k)) continue;
        seenLex.add(k);
        allCandidates.push(fb);
      }
    }

    const learningCandidates = [];
    const freshPrimary = [];
    const freshAdjacent = [];
    const knownCandidates = [];
    const matchedLearningKeys = new Set();

    for (const c of allCandidates) {
      const k = c.p.toLowerCase();
      const rec = conceptMap.get(k);
      if (rec && rec.isKnown) {
        knownCandidates.push({ ...c, source: "known-fallback" });
      } else if (rec && rec.isLearning) {
        matchedLearningKeys.add(k);
        learningCandidates.push({ ...c, source: "learning", heardCount: rec.count });
      } else {
        const entry = { ...c, source: c.source === "seed" ? "seed" : "fresh" };
        if (c.tier === bucket) freshPrimary.push(entry);
        else freshAdjacent.push(entry);
      }
    }

    for (const rec of learningList) {
      const k = rec.phrase.toLowerCase();
      if (matchedLearningKeys.has(k)) continue;
      if (!rec.meaning) continue;
      const role = inferRoleFromMeaning(rec.meaning, learningCandidates.length);
      learningCandidates.push({
        p: rec.phrase,
        m: rec.meaning,
        role,
        line: rec.phrase,
        lang,
        tier: bucket,
        source: "learning",
        heardCount: rec.count,
      });
    }

    const rotLearning = rotateArray(learningCandidates, pageIdx);
    const rotFreshPrimary = rotateArray(freshPrimary, pageIdx * 2);
    const rotFreshAdjacent = rotateArray(freshAdjacent, pageIdx);
    const rotKnown = rotateArray(knownCandidates, pageIdx);

    const picked = [];
    const pickedKeys = new Set();
    const coveredRoles = new Set();
    let reinforcedCount = 0;
    let freshCount = 0;
    let usedKnownCallbacks = 0;

    function addPicked(chunk, kind) {
      const k = chunk.p.toLowerCase();
      if (pickedKeys.has(k)) return false;
      pickedKeys.add(k);
      coveredRoles.add(chunk.role);
      picked.push(chunk);
      if (kind === "learning") reinforcedCount += 1;
      else if (kind === "fresh") freshCount += 1;
      else if (kind === "known") usedKnownCallbacks += 1;
      return true;
    }

    function takeFromPool(pool, kind, limit, requireUncoveredRole, skipExcluded) {
      let taken = 0;
      for (const c of pool) {
        if (picked.length >= desiredCount || taken >= limit) break;
        const k = c.p.toLowerCase();
        if (pickedKeys.has(k)) continue;
        if (skipExcluded && excludeSet.has(k)) continue;
        if (requireUncoveredRole && coveredRoles.has(c.role)) continue;
        if (addPicked(c, kind)) taken += 1;
      }
      return taken;
    }

    const maxReinforce = Math.min(2, Math.max(1, desiredCount - 2));
    if (rotLearning.length > 0) {
      let rTaken = takeFromPool(rotLearning, "learning", maxReinforce, true, true);
      if (rTaken < maxReinforce) {
        rTaken += takeFromPool(rotLearning, "learning", maxReinforce - rTaken, false, true);
      }
      if (rTaken === 0) {
        takeFromPool(rotLearning, "learning", maxReinforce, true, false);
      }
    }

    for (const role of ROLE_ORDER) {
      if (picked.length >= desiredCount) break;
      if (coveredRoles.has(role)) continue;
      const cand = rotFreshPrimary.find((c) => c.role === role && !pickedKeys.has(c.p.toLowerCase()) && !excludeSet.has(c.p.toLowerCase()));
      if (cand) addPicked(cand, "fresh");
    }

    takeFromPool(rotFreshPrimary, "fresh", desiredCount - picked.length, false, true);

    for (const role of ROLE_ORDER) {
      if (picked.length >= desiredCount) break;
      if (coveredRoles.has(role)) continue;
      const cand = rotFreshAdjacent.find((c) => c.role === role && !pickedKeys.has(c.p.toLowerCase()) && !excludeSet.has(c.p.toLowerCase()));
      if (cand) addPicked(cand, "fresh");
    }

    takeFromPool(rotFreshPrimary, "fresh", desiredCount - picked.length, true, false);
    takeFromPool(rotFreshPrimary, "fresh", desiredCount - picked.length, false, false);
    takeFromPool(rotFreshAdjacent, "fresh", desiredCount - picked.length, false, true);
    takeFromPool(rotFreshAdjacent, "fresh", desiredCount - picked.length, false, false);
    takeFromPool(rotLearning, "learning", desiredCount - picked.length, false, false);

    if (picked.length < desiredCount) {
      takeFromPool(rotKnown, "known", desiredCount - picked.length, true, true);
      takeFromPool(rotKnown, "known", desiredCount - picked.length, false, false);
    }

    const roleRank = (r) => {
      const idx = ROLE_ORDER.indexOf(r);
      return idx === -1 ? 99 : idx;
    };
    picked.sort((a, b) => roleRank(a.role) - roleRank(b.role));

    const totalKnownCount = Math.max(knownKeys.size, knownCandidates.length);
    const skippedKnownCount = Math.max(0, totalKnownCount - usedKnownCallbacks);

    return {
      picked,
      skippedKnownCount,
      reinforcedCount,
      freshCount,
    };
  }

  // ════════════════════════════════════════════════════════════════════════
  // 4 WARM DIRECT-TO-YOU COMPANION SETTINGS (SCENES)
  // ════════════════════════════════════════════════════════════════════════

  const SCENES = [
    {
      id: "corner-cafe-with-you",
      name: "Your Corner Cafe Walk",
      subtitle: "Slow 1-on-1 unpacking -- every single word translated clearly before we combine",
      trackTitle: (label) => `Your Corner Cafe Walk in ${label}`,
      opener: "Hey, walk with me into a cozy corner cafe for a few minutes.",
      place: "at the corner cafe",
      moment: "stepping up to the warm counter",
      closer: "walking back out into the morning sun",
    },
    {
      id: "rainy-day-counter-with-you",
      name: "Rainy-Day Counter Warmth",
      subtitle: "Calm 1-on-1 pace -- clear English anchors beside every new phrase",
      trackTitle: (label) => `Rainy-Day Counter Warmth in ${label}`,
      opener: "Hey, duck out of the drizzle into a warm neighborhood bakery with me.",
      place: "inside the cozy bakery",
      moment: "standing by the warm glass counter",
      closer: "stepping back out onto the fresh, rain-washed street",
    },
    {
      id: "easygoing-table-with-you",
      name: "Easygoing Table Catch-Up",
      subtitle: "Relaxed 1-on-1 guidance -- zero surprise words, steady recall",
      trackTitle: (label) => `Easygoing Table Catch-Up in ${label}`,
      opener: "Pull up a sunny chair across from me for a few quiet minutes.",
      place: "at our sunny little table",
      moment: "leaning back during an easy catch-up",
      closer: "pushing our chairs back after a great hangout",
    },
    {
      id: "golden-hour-stroll-with-you",
      name: "Golden-Hour Stroll Together",
      subtitle: "Unhurried evening walk -- crystal-clear meaning checks all the way through",
      trackTitle: (label) => `Golden-Hour Stroll in ${label}`,
      opener: "Come take a relaxed golden-hour walk down the block with me.",
      place: "along the warm evening block",
      moment: "popping into a friendly corner shop",
      closer: "strolling calmly back toward your front steps",
    },
  ];

  // Ensure we always have 4 indexed slots even if a custom locale provided fewer seeds
  function slotChunks(picked, count) {
    const safe = Array.isArray(picked) && picked.length ? picked : [
      { p: "Hello!", m: "hello", role: "greet", line: "Hello!", lang: "en-US" },
    ];
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push(safe[i % safe.length]);
    }
    return out;
  }

  // ════════════════════════════════════════════════════════════════════════
  // ENGINE A: STRICT COMPREHENSIBLE-INPUT BEGINNER COMPILER (Band 0 & Band 1)
  //
  // ABSOLUTE GUARANTEE:
  //   - ZERO c.line sentences! ZERO unexplained foreign words!
  //   - Every target-language span is ONLY one of the 4 explicitly anchored
  //     chunks (solo) OR a 2-chunk pair of ALREADY-INTRODUCED chunks!
  //   - Explicitly says what each chunk means in English BEFORE and AFTER!
  // ════════════════════════════════════════════════════════════════════════

  function compileBeginnerStage(scene, lang, picked, band, stage) {
    const [c0, c1, c2, c3] = slotChunks(picked, 4);
    const p0 = cleanSoloChunk(lang, c0);
    const p1 = cleanSoloChunk(lang, c1);
    const p2 = cleanSoloChunk(lang, c2);
    const p3 = cleanSoloChunk(lang, c3);
    const m0 = enGloss(c0, false);
    const m1 = enGloss(c1, false);
    const m2 = enGloss(c2, false);
    const m3 = enGloss(c3, false);

    const spans = [];
    const sayEn = (txt) => spans.push(["en", sanitizeEnglish(txt)]);
    const sayTg = (txt) => spans.push([lang, txt]);

    // ----------------------------------------------------------------------
    // STAGE 0: UNPACK & ANCHOR (Introduce 4 chunks ONE BY ONE, 100% translated!)
    // 41 spans (~3 minutes) -- ZERO unexplained words!
    // ----------------------------------------------------------------------
    if (stage === 0) {
      // Intro + Chunk 1 (3x solo, explicitly anchored before & after)
      sayEn(`${scene.opener} Take a breath -- we are only learning four simple pieces right now, and I promise I will tell you what every single word means before I ever use it. Our very first one means "${m0}." Listen closely:`);
      sayTg(p0);
      sayEn(`That means "${m0}." Just let that sound sit in your ear for a beat. Here is "${m0}" one more time:`);
      sayTg(p0);
      sayEn(`Nice and clear, right? Hear "${m0}" one last time before we move on:`);
      sayTg(p0);

      // Chunk 2 (3x solo + recall C1 + combine ONLY C1 & C2)
      sayEn(`Awesome -- you already have "${m0}." Let's add just one more piece. This second one means "${m1}." Listen:`);
      sayTg(p1);
      sayEn(`That means "${m1}." Don't rush it -- hear "${m1}" again:`);
      sayTg(p1);
      sayEn(`One more time so it feels comfortable -- "${m1}":`);
      sayTg(p1);
      sayEn(`Now let's keep those first two super clear side by side. First, remember our opener, "${m0}"? Here it is again:`);
      sayTg(p0);
      sayEn(`Yes -- that means "${m0}." And right next to it, "${m1}":`);
      sayTg(p1);
      sayEn(`You know both of those already! Listen to them right together -- "${m0}, ${m1}":`);
      sayTg(joinTargetPair(lang, c0.p, c1.p));

      // Chunk 3 (3x solo + recall C2 + combine ONLY C2 & C3)
      sayEn(`See how calm this feels when you actually know every word? Now let's bring in piece number three. This one means "${m2}." Listen:`);
      sayTg(p2);
      sayEn(`That means "${m2}." Let it settle gently -- here is "${m2}" again:`);
      sayTg(p2);
      sayEn(`Hear "${m2}" one more time so your ear really recognizes it:`);
      sayTg(p2);
      sayEn(`Quick check-in with you -- no pressure at all. Let's hear "${m1}" right before "${m2}" so they stay sharp. First, "${m1}":`);
      sayTg(p1);
      sayEn(`Good -- that means "${m1}." And our newest one, "${m2}":`);
      sayTg(p2);
      sayEn(`Now put just those two together -- "${m1}, ${m2}":`);
      sayTg(joinTargetPair(lang, c1.p, c2.p));

      // Chunk 4 (3x solo)
      sayEn(`You are doing great -- seriously. Only one final piece for this whole session: piece number four. This one means "${m3}." Listen closely:`);
      sayTg(p3);
      sayEn(`That means "${m3}." Hear "${m3}" one more time nice and slow:`);
      sayTg(p3);
      sayEn(`One last solo pass on "${m3}" so it sticks:`);
      sayTg(p3);

      // Full guided recap of ALL 4 with explicit meanings right beside each
      sayEn(`Now let's do one calm walkthrough of all four pieces you just unlocked ${scene.place}, with the meaning right beside each one so you feel 100 percent sure. First, "${m0}":`);
      sayTg(p0);
      sayEn(`That means "${m0}." Second, "${m1}":`);
      sayTg(p1);
      sayEn(`That means "${m1}." Third, "${m2}":`);
      sayTg(p2);
      sayEn(`That means "${m2}." And fourth, "${m3}":`);
      sayTg(p3);
      sayEn(`That means "${m3}." Now listen to two you already know back-to-back -- "${m0}, ${m3}":`);
      sayTg(joinTargetPair(lang, c0.p, c3.p));
      sayEn(`Really nice work! You understood every single sound in that whole session. Next up, we'll gently test your recall on these exact same four -- no new words.`);
      return spans;
    }

    // ----------------------------------------------------------------------
    // STAGE 1: RECALL & PAIR (Active recall + immediate meaning confirmation!)
    // 41 spans (~3 minutes) -- STRICTLY the exact same 4 chunks, ZERO new words!
    // ----------------------------------------------------------------------
    if (stage === 1) {
      sayEn(`Welcome back -- I am right here with you ${scene.place}. We are sticking strictly to the exact four pieces you just unpacked. Zero surprise vocabulary -- just gentle recall so they lock in for good. Remember how to say "${m0}"? Listen:`);
      sayTg(p0);
      sayEn(`Yes -- that means "${m0}." Hear it once more so it feels automatic:`);
      sayTg(p0);
      sayEn(`Now how about "${m1}"? Give your ear a second to picture it... here it comes:`);
      sayTg(p1);
      sayEn(`That's "${m1}." Let's hear "${m1}" one more time:`);
      sayTg(p1);
      sayEn(`Now let's flip it around -- I will say one first, and see if the meaning pops right into your head. Ready? Listen:`);
      sayTg(p0);
      sayEn(`That was "${m0}." Did it click? Awesome. Try this next one -- what does this mean?`);
      sayTg(p2);
      sayEn(`That means "${m2}." Don't worry at all if you needed a hint -- hear "${m2}" again right now so it sticks:`);
      sayTg(p2);
      sayEn(`And what about our fourth piece? Listen and see if you catch it:`);
      sayTg(p3);
      sayEn(`That means "${m3}." Hear "${m3}" one more time:`);
      sayTg(p3);

      // Pair ONLY the 4 anchored chunks with clear English translation
      sayEn(`Now that you know all four solo, let's put them together in tiny real moments ${scene.moment}. First, "${m0}" plus "${m1}":`);
      sayTg(joinTargetPair(lang, c0.p, c1.p));
      sayEn(`Hear how smooth "${m0}, ${m1}" sounds together? Listen to it one more time:`);
      sayTg(joinTargetPair(lang, c0.p, c1.p));
      sayEn(`Now try "${m1}" right into "${m2}":`);
      sayTg(joinTargetPair(lang, c1.p, c2.p));
      sayEn(`Yes -- "${m1}, ${m2}." Hear it once more:`);
      sayTg(joinTargetPair(lang, c1.p, c2.p));
      sayEn(`And how about "${m0}" followed by "${m2}"? Listen:`);
      sayTg(joinTargetPair(lang, c0.p, c2.p));
      sayEn(`That's "${m0}, ${m2}." Now let's check your ear on "${m2}" plus "${m3}":`);
      sayTg(joinTargetPair(lang, c2.p, c3.p));
      sayEn(`Right -- "${m2}, ${m3}." Let's do one quick speed-check on all four solo, and I will confirm each meaning right after. Listen:`);
      sayTg(p1);
      sayEn(`That was "${m1}." Next one:`);
      sayTg(p3);
      sayEn(`That was "${m3}." Next one:`);
      sayTg(p0);
      sayEn(`That was "${m0}." And last one:`);
      sayTg(p2);
      sayEn(`That was "${m2}." You are genuinely starting to own these four! In the next stage, we will let them stew and flow together nice and easy.`);
      return spans;
    }

    // ----------------------------------------------------------------------
    // STAGE 2: CEMENT & STEW (Playful flow with ONLY the 4 known chunks!)
    // 40 spans (~3 minutes) -- STILL ZERO unexplained words!
    // Band 0 keeps ~55% EN warmth; Band 1 trims EN slightly to ~45% EN.
    // ----------------------------------------------------------------------
    const isBand1 = Number(band) >= 1;
    sayEn(isBand1
      ? `You've really got these four down now. Let's let them flow naturally ${scene.place} -- still ONLY the four pieces you already know, with me right beside you.`
      : `You've heard all four pieces plenty of times now -- let's let them really stew and marinate together ${scene.place}. Same exact four pieces, zero trick words, and I'm staying right beside you.`);
    sayTg(p0);
    sayEn(`Warm opener -- "${m0}." Now step right into "${m1}":`);
    sayTg(p1);
    sayEn(`Put them together naturally -- "${m0}, ${m1}":`);
    sayTg(joinTargetPair(lang, c0.p, c1.p));
    sayTg(p2);
    sayEn(`Remember that's "${m2}." Hear "${m1}" and "${m2}" flowing right together:`);
    sayTg(joinTargetPair(lang, c1.p, c2.p));
    if (isBand1) {
      sayTg(p2);
    }
    sayEn(`Easy, right? Now listen without me translating first -- you already know these two:`);
    sayTg(joinTargetPair(lang, c0.p, c2.p));
    sayEn(`Yes -- "${m0}, ${m2}." Here comes "${m3}" right alongside "${m2}":`);
    sayTg(joinTargetPair(lang, c2.p, c3.p));
    sayTg(p3);
    sayEn(`That's "${m3}." Let's walk through a whole tiny back-and-forth using ONLY your four pieces. First you start with "${m0}":`);
    sayTg(p0);
    sayTg(joinTargetPair(lang, c0.p, c1.p));
    sayEn(`Then right into "${m1}, ${m2}":`);
    sayTg(joinTargetPair(lang, c1.p, c2.p));
    sayTg(p2);
    sayEn(`Feel how your brain didn't even have to stop and translate that? Listen to "${m0}" and "${m3}" next:`);
    sayTg(joinTargetPair(lang, c0.p, c3.p));
    sayTg(p1);
    sayEn(`That was "${m1}." And right after it:`);
    sayTg(p2);
    sayEn(`"${m2}." And our closer:`);
    sayTg(p3);
    sayEn(`"${m3}." One more smooth round ${scene.moment} -- just soak it in:`);
    sayTg(p0);
    sayTg(joinTargetPair(lang, c1.p, c2.p));
    sayEn(`"${m1}, ${m2}" -- clicking effortlessly now.`);
    sayTg(joinTargetPair(lang, c0.p, c1.p));
    sayTg(joinTargetPair(lang, c2.p, c3.p));
    sayEn(`"${m2}, ${m3}." Now listen one last time to all four in order -- "${m0}", "${m1}", "${m2}", "${m3}":`);
    sayTg(p0);
    sayTg(p1);
    sayTg(p2);
    sayTg(p3);
    sayEn(`And one warm combo as we finish up ${scene.closer} -- "${m2}, ${m3}":`);
    sayTg(joinTargetPair(lang, c2.p, c3.p));
    sayEn(`Awesome session -- you just spent real time swimming in those four phrases without a single mystery word. Whenever you're ready, we'll build four fresh ones right on top of these!`);
    return spans;
  }

  // ════════════════════════════════════════════════════════════════════════
  // ENGINE B: INTERMEDIATE & FLUENT COMPANION COMPILER (Band 2+ / A2-C2)
  //
  // Stage 0 STILL explicitly anchors every one of the 5 focus chunks FIRST
  // ("This means '...'") before weaving them into full .line sentences!
  // Stage 1 & Stage 2 expand smoothly toward natural immersion (reaching
  // 100% pure target ONLY at B1+ Stage 2).
  // ════════════════════════════════════════════════════════════════════════

  function compileAdvancedStage(scene, lang, picked, band, stage) {
    const chunks = slotChunks(picked, 5);
    const spans = [];
    const sayEn = (txt) => spans.push(["en", sanitizeEnglish(txt)]);
    const sayTg = (txt) => spans.push([lang, txt]);
    const isB1Plus = Number(band) >= 3;

    // ----------------------------------------------------------------------
    // STAGE 0: ANCHOR FIRST, THEN WEAVE INTO REAL LINES (40 spans)
    // ----------------------------------------------------------------------
    if (stage === 0) {
      sayEn(`${scene.opener} Before we open up into full-speed lines ${scene.place}, let's anchor our five focus chunks quickly so you know every single one cold. First, "${enGloss(chunks[0])}":`);
      sayTg(cleanSoloChunk(lang, chunks[0]));
      sayEn(`That means "${enGloss(chunks[0])}." Hear it right inside a natural line:`);
      sayTg(ensureSentencePunct(lang, chunks[0].line || chunks[0].p));

      sayEn(`Second piece -- this means "${enGloss(chunks[1])}." Listen solo first:`);
      sayTg(cleanSoloChunk(lang, chunks[1]));
      sayEn(`Got "${enGloss(chunks[1])}"? Now hear it in full flow:`);
      sayTg(ensureSentencePunct(lang, chunks[1].line || chunks[1].p));

      sayEn(`Third piece -- this means "${enGloss(chunks[2])}." Solo first:`);
      sayTg(cleanSoloChunk(lang, chunks[2]));
      sayEn(`Right, "${enGloss(chunks[2])}." Now inside a real sentence:`);
      sayTg(ensureSentencePunct(lang, chunks[2].line || chunks[2].p));

      sayEn(`Fourth piece -- "${enGloss(chunks[3])}." Listen solo:`);
      sayTg(cleanSoloChunk(lang, chunks[3]));
      sayEn(`And in full rhythm:`);
      sayTg(ensureSentencePunct(lang, chunks[3].line || chunks[3].p));

      sayEn(`Fifth and last focus piece -- "${enGloss(chunks[4])}." Listen solo:`);
      sayTg(cleanSoloChunk(lang, chunks[4]));
      sayEn(`And inside a full line:`);
      sayTg(ensureSentencePunct(lang, chunks[4].line || chunks[4].p));

      // Second half: weave & callback all 5 with warm check-ins
      sayEn(`Now that all five are clearly anchored for you, let's weave them through real moments ${scene.place}. Listen for "${enGloss(chunks[0])}" and "${enGloss(chunks[1])}":`);
      sayTg(joinTargetSentences(lang, chunks[0].line || chunks[0].p, chunks[1].p));
      sayEn(`Did you catch "${enGloss(chunks[1])}" right at the end? Now listen for "${enGloss(chunks[2])}" alongside it:`);
      sayTg(joinTargetSentences(lang, chunks[1].line || chunks[1].p, chunks[2].p));
      sayEn(`Smooth -- that was "${enGloss(chunks[2])}." Next up, watch for "${enGloss(chunks[3])}":`);
      sayTg(joinTargetSentences(lang, chunks[2].line || chunks[2].p, chunks[3].p));
      sayEn(`Hear how natural "${enGloss(chunks[3])}" sounds there? Now listen for "${enGloss(chunks[4])}" wrapping the moment:`);
      sayTg(joinTargetSentences(lang, chunks[3].line || chunks[3].p, chunks[4].p));
      sayTg(ensureSentencePunct(lang, chunks[4].line || chunks[4].p));

      sayEn(`Quick ear check across all five chunks solo -- "${enGloss(chunks[0])}", "${enGloss(chunks[1])}", "${enGloss(chunks[2])}", "${enGloss(chunks[3])}", "${enGloss(chunks[4])}":`);
      for (const c of chunks) sayTg(cleanSoloChunk(lang, c));

      sayEn(`Now let two full lines flow back-to-back ${scene.moment}:`);
      sayTg(joinTargetSentences(lang, chunks[0].line || chunks[0].p, chunks[2].line || chunks[2].p));
      sayTg(joinTargetSentences(lang, chunks[1].line || chunks[1].p, chunks[3].line || chunks[3].p));
      sayTg(joinTargetSentences(lang, chunks[3].line || chunks[3].p, chunks[4].line || chunks[4].p));
      sayEn(`Solid anchor -- you know every single focus chunk now. Next stage we step back in English and let the flow carry you.`);
      return spans;
    }

    // ----------------------------------------------------------------------
    // STAGE 1: WEAVE & FLOW (~35% EN at Band 2, ~15% EN at Band 3+) (40 spans)
    // ----------------------------------------------------------------------
    if (stage === 1) {
      sayEn(isB1Plus
        ? `Let's jump right into the rhythm ${scene.place} -- I'll keep English minimal so your ear stays locked in.`
        : `Welcome back ${scene.place}. Same five anchored pieces -- I'll check in less often now so you can really ride the flow.`);

      const pairs = [
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 0],
        [0, 2], [1, 3], [2, 4], [3, 0], [4, 1],
        [0, 3], [1, 4], [2, 0], [3, 1], [4, 2],
      ];
      const enCheckIndices = isB1Plus ? new Set([3, 7, 11, 14]) : new Set([1, 3, 5, 7, 9, 11, 13, 14]);
      const cues = [
        (c) => `Catch "${enGloss(c)}" in that next turn:`,
        (c) => `Stay right with the rhythm -- listen for "${enGloss(c)}":`,
        (c) => `Nice and smooth -- bringing "${enGloss(c)}" back in:`,
        (c) => `Feel how effortless "${enGloss(c)}" clicks now:`,
      ];

      for (let i = 0; i < pairs.length; i++) {
        const [a, b] = pairs[i];
        const ca = chunks[a];
        const cb = chunks[b];
        if (enCheckIndices.has(i)) {
          sayEn(cues[i % cues.length](ca));
        }
        sayTg(ensureSentencePunct(lang, ca.line || ca.p));
        sayTg(i % 2 === 0
          ? joinTargetSentences(lang, cb.p, cb.line || cb.p)
          : joinTargetPair(lang, ca.p, cb.p));
      }
      sayEn(`Great rhythm ${scene.closer} -- one more stage to let all five really marinate.`);
      return spans;
    }

    // ----------------------------------------------------------------------
    // STAGE 2: MARINATE (~15% EN at Band 2) / FULL TARGET (0% EN at Band 3+)
    // 40 spans
    // ----------------------------------------------------------------------
    if (!isB1Plus) {
      sayEn(`Deep marinate ${scene.place} -- almost pure immersion now on your five anchored pieces. Just relax and ride it.`);
    }
    const flowSeq = [
      [0, 1], [2, 3], [4, 0], [1, 2], [3, 4],
      [0, 2], [1, 3], [2, 4], [3, 0], [4, 1],
      [0, 3], [2, 1], [4, 3], [1, 0], [3, 2],
      [4, 2], [0, 4], [1, 4], [2, 0], [3, 4],
    ];
    for (let i = 0; i < flowSeq.length; i++) {
      const [a, b] = flowSeq[i];
      const ca = chunks[a];
      const cb = chunks[b];
      if (!isB1Plus && (i === 4 || i === 9 || i === 14 || i === 18)) {
        sayEn(`Right in the pocket -- listen for "${enGloss(ca)}" and "${enGloss(cb)}":`);
      }
      if (i % 3 === 0) {
        sayTg(joinTargetSentences(lang, ca.line || ca.p, cb.line || cb.p));
      } else if (i % 3 === 1) {
        sayTg(ensureSentencePunct(lang, ca.line || ca.p));
      } else {
        sayTg(joinTargetSentences(lang, capFirstTarget(lang, ca.p), cb.line || cb.p));
      }
      if (isB1Plus) {
        sayTg(i % 2 === 0
          ? ensureSentencePunct(lang, cb.line || cb.p)
          : joinTargetPair(lang, cb.p, ca.p));
      } else if (i % 2 === 0) {
        sayTg(ensureSentencePunct(lang, cb.line || cb.p));
      }
    }
    if (!isB1Plus) {
      sayEn(`Awesome -- you just rode almost pure flow ${scene.closer}!`);
    }
    return spans;
  }

  // ════════════════════════════════════════════════════════════════════════
  // CHAPTER METADATA & MAIN ENTRYPOINT (compileChapter)
  // ════════════════════════════════════════════════════════════════════════

  function buildWhySummary(opts) {
    const {
      langLabel,
      startIdx,
      tierCode,
      goalCode,
      skippedKnown,
      reinforced,
      fresh,
    } = opts;

    const tCode = tierCode || DEFAULT_TIER_CODES[Math.min(6, Math.max(0, Number(startIdx) || 0))] || "0";
    const gCode = goalCode || "";
    const pathTag = gCode && gCode !== tCode ? `${tCode}→${gCode}` : tCode;
    const label1 = langLabel || "Target";

    if (skippedKnown === 0 && reinforced === 0) {
      if (Number(startIdx) <= 1) {
        return `Why ${pathTag}: Slow 1-on-1 unpack in ${label1} · ${fresh} anchored chunks (zero mystery words)`;
      }
      return `Why ${pathTag}: Personal ${tCode} guide in ${label1} · ${fresh} anchored chunks`;
    }

    const parts = [];
    if (skippedKnown > 0) parts.push(`Skipping ${skippedKnown} known`);
    if (reinforced > 0) parts.push(`reinforcing ${reinforced} learning`);
    if (fresh > 0) {
      parts.push(Number(startIdx) <= 1 ? `${fresh} fresh anchored chunks` : `${fresh} fresh chunks`);
    }
    if (!parts.length) parts.push(`revisiting familiar ${label1} phrases with you`);
    return `Why ${pathTag}: ${parts.join(" · ")}`;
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
    const tierCode = cfg.tierCode || DEFAULT_TIER_CODES[startIdx] || "0";
    const goalCode = cfg.goalCode || DEFAULT_TIER_CODES[goalIdx] || tierCode;

    // 3-Language (Second Target) mode requires Live AI (OpenRouter / OpenAI)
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
        why: `3-language companion flow (${langLabel} + ${secondLabel}) requires Live AI (OpenRouter / OpenAI key in Advanced)`,
        subtitle: `Connect an AI key for live trilingual coaching, or set Second Target to None for instant 2-language companion audio`,
        tracks: [],
      };
    }

    const isBeginner = startIdx <= 1;
    const tracks = [];
    const usedT1Phrases = [];
    let primaryPick1 = null;
    const scenePair = [];

    for (let trackOffset = 0; trackOffset < 2; trackOffset++) {
      const sceneIdx = (((chapterNum - 1) * 2) + trackOffset) % SCENES.length;
      const scene = SCENES[sceneIdx];
      scenePair.push(scene);

      const pick1 = pickChunksForUser({
        lang,
        startIdx,
        heardConcepts,
        chapterNum,
        trackOffset,
        seedSpec: cfg.seedSpec || null,
        maxChunks: isBeginner ? 4 : 5,
        excludePhrases: trackOffset > 0 ? usedT1Phrases : null,
      });
      if (trackOffset === 0) primaryPick1 = pick1;
      for (const c of pick1.picked) usedT1Phrases.push(c.p);

      const compiler = isBeginner ? compileBeginnerStage : compileAdvancedStage;
      const levels = {
        0: compiler(scene, lang, pick1.picked, startIdx, 0),
        1: compiler(scene, lang, pick1.picked, startIdx, 1),
        2: compiler(scene, lang, pick1.picked, startIdx, 2),
      };
      const vocab = pick1.picked.map((c) => c.p).join(" · ");
      tracks.push({
        id: `${chapterNum}-${trackOffset + 1}`,
        title: scene.trackTitle(langLabel),
        focus: `Anchored (${pick1.picked.length}): ${vocab}`,
        vocab,
        chunks: pick1.picked.map((c) => ({ p: c.p, m: c.m, lang: c.lang || lang })),
        levels,
      });
    }

    const skippedKnown = primaryPick1 ? primaryPick1.skippedKnownCount : 0;
    const reinforced = primaryPick1 ? primaryPick1.reinforcedCount : 0;
    const fresh = primaryPick1 ? primaryPick1.freshCount : 0;

    const why = buildWhySummary({
      langLabel,
      startIdx,
      tierCode,
      goalCode,
      skippedKnown,
      reinforced,
      fresh,
    });

    const chapterId = `companion-${lang}-b${startIdx}-ch${chapterNum}`;
    const chapterTitle = chapterNum === 1 && startIdx === 0
      ? `First 4 Phrases in ${langLabel}`
      : `${scenePair[0].name} in ${langLabel}`;

    return {
      id: chapterId,
      num: chapterNum,
      minProf: startIdx,
      bandProf: startIdx,
      goalProf: goalIdx,
      isScaffold: true,
      title: chapterTitle,
      why,
      subtitle: scenePair[0].subtitle,
      tracks,
    };
  }

  const api = {
    compileChapter,
    pickChunksForUser,
    SCENES,
  };

  if (root && typeof root === "object") {
    root.LS_SCAFFOLD_ENGINE = api;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
