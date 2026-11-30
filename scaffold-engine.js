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

  function companionOpener(world, seed) {
    const day = sanitizeEnglish(world.dayName || "today");
    const tod = sanitizeEnglish(world.timeOfDay || "morning");
    const custom = sanitizeEnglish(world.customNote || "");
    const act = activityPhrase(world.activity, tod);
    if (custom) {
      const customLines = [
        `Hey, happy ${day} ${tod}. Sounds like you're ${custom} right now. Just keep doing your thing -- I'll walk alongside you and drop a few natural words into the mix as we go.`,
        `Hey there, good ${tod}. Since you're ${custom} this ${day}, just leave me in the background and let the rhythm wash over you while we hang out.`,
        `Good ${tod} on a ${day}. I love that you're ${custom} right now. No classroom vibe here -- I'm just going to talk with you and weave a few useful phrases into the moment.`,
      ];
      return customLines[seed % customLines.length];
    }
    const baseLines = [
      `Hey, happy ${day} ${tod}. Looks like you're ${act} right now. Take your time -- I'll just talk with you and drop a handful of real phrases naturally into the conversation.`,
      `Good ${tod}. Happy ${day} -- whether you're ${act} or just letting the day unfold, keep me in the background like a friend walking beside you.`,
      `Hey there, ${day} ${tod} already. While you're ${act}, let's just hang out for a bit and let a few fresh expressions drift naturally into your ear.`,
    ];
    return baseLines[seed % baseLines.length];
  }

  function companionContinuation(world, beatNum, seed) {
    const day = sanitizeEnglish(world.dayName || "today");
    const tod = sanitizeEnglish(world.timeOfDay || "morning");
    const custom = sanitizeEnglish(world.customNote || "");
    const act = custom || activityPhrase(world.activity, tod);
    const bridges = [
      `Still hanging out with you while you're ${act}. Another thought that always fits a ${day} ${tod} like this just popped into my head.`,
      `Staying right in this ${day} ${tod} groove with you. As you keep ${act}, here are a few more real-world phrases that come up all the time.`,
      `Oh, that actually reminds me -- while you're ${act} this ${tod}, there is a whole other side of everyday conversation worth letting float by.`,
      `Still right here with you this ${day} ${tod}. Let's drift smoothly into a few fresh pieces you can actually picture using out in the world.`,
    ];
    return bridges[(seed + beatNum) % bridges.length];
  }

  function defaultCompanionNote(lang) {
    if (/^zh/i.test(lang)) return "One cool thing as you listen: Mandarin does not twist verb endings around for who is talking or past versus present, so words just stack cleanly in the order you think of them.";
    if (/^es/i.test(lang)) return "One thing you'll feel right away in Spanish is how easily two short everyday chunks sit right next to each other without needing a stiff textbook sentence.";
    if (/^sv/i.test(lang)) return "Nice little quirk in Swedish: the core words stay clean and steady no matter who is speaking, so once a phrase feels familiar, it works almost anywhere.";
    if (/^ja/i.test(lang)) return "Notice how calm Japanese rhythm feels -- it leaves out what is already obvious in the moment and lands softly on the feeling at the end.";
    if (/^ko/i.test(lang)) return "You'll notice Korean likes to set the scene first and drop the main feeling right at the end, which makes casual replies flow really naturally.";
    return "You never need long stiff sentences to sound human -- dropping two short, honest chunks together carries almost any real conversation.";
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
    const p = picked.map((c) => soloTarget(lang, c));
    const m = picked.map((c) => enGloss(c, false));
    const seed = Math.abs(sessionSeed + beatNum * 13);
    const isBeginner = startIdx <= 1;
    const isB1Plus = startIdx >= 3;
    const tip = sanitizeEnglish((cfg && cfg.patternTip) || (pack && pack.tip) || defaultCompanionNote(lang));
    const day = sanitizeEnglish(world.dayName || "today");
    const tod = sanitizeEnglish(world.timeOfDay || "morning");
    const custom = sanitizeEnglish(world.customNote || "");
    const moment = custom || activityPhrase(world.activity, tod);

    const spans = [];
    const sayEn = (txt) => spans.push(["en", sanitizeEnglish(txt)]);
    const sayTg = (txt) => spans.push([lang, txt]);

    // Strict Band 0/1 rule: emit ONLY anchored chunks or 2-chunk combos (ZERO unexplained foreign words!).
    const sayNatural = (idx, partnerIdx) => {
      if (isBeginner) {
        if (partnerIdx !== undefined && partnerIdx !== null) {
          sayTg(joinTargetPair(lang, picked[idx].p, picked[partnerIdx].p));
        } else {
          sayTg(p[idx]);
        }
        return;
      }
      const lA = picked[idx].line || picked[idx].p;
      if (partnerIdx !== undefined && partnerIdx !== null) {
        if (lA.toLowerCase() !== picked[idx].p.toLowerCase()) {
          sayTg(joinTargetSentences(lang, lA, picked[partnerIdx].p));
        } else {
          sayTg(joinTargetPair(lang, picked[idx].p, picked[partnerIdx].p));
        }
      } else {
        sayTg(ensureSentencePunct(lang, lA));
      }
    };

    if (isB1Plus) {
      if (beatNum === 0) {
        sayEn(`Hey, happy ${day} ${tod}. While you're ${moment}, let's stay mostly in the language and let these flow naturally.`);
      } else {
        sayEn(`Staying with you this ${day} ${tod} -- let's keep the thread moving.`);
      }
      const turns = [
        [0, 1], [2, 3], [4, 0], [1, 2], [3, 4],
        [0, 2], [1, 3], [2, 4], [3, 0], [4, 1],
        [0, 3], [1, 4], [2, 0], [3, 1], [4, 2],
      ];
      for (let i = 0; i < turns.length; i++) {
        const [a, b] = turns[i];
        if (i === 4 || i === 10) {
          sayEn(`Catch "${m[a]}" and "${m[b]}" slipping right into the moment.`);
        }
        sayNatural(a, b);
        sayNatural(b);
      }
      sayEn(`Just let that sit while you keep ${moment}.`);
    } else {
      // Band 0, 1, 2: Warm, grounded, conversational companion — ZERO Pimsleur drills!
      if (beatNum === 0) {
        sayEn(companionOpener(world, seed));
      } else {
        sayEn(companionContinuation(world, beatNum, seed));
      }

      sayEn(`Think about the vibe of ${moment}. If "${m[0]}" came up right now while we're talking, here is how it actually sounds.`);
      sayTg(p[0]);
      sayEn(`Just "${m[0]}". Let it land softly one more time.`);
      sayTg(p[0]);

      sayEn(`And right alongside "${m[0]}", people reach for "${m[1]}" all the time.`);
      sayTg(p[1]);
      sayEn(`That's "${m[1]}". Hear how smooth it sounds when you drop "${m[0]}" and "${m[1]}" right next to each other.`);
      sayNatural(0, 1);

      sayEn(`Now picture the ${day} ${tod} unfolding a little further and "${m[2]}" enters the picture.`);
      sayTg(p[2]);
      sayEn(`Again, that just means "${m[2]}". Listen once more while you keep doing your thing.`);
      sayTg(p[2]);

      sayEn(`Notice how you don't have to force anything -- even putting "${m[1]}" right beside "${m[2]}" feels completely natural.`);
      sayNatural(1, 2);
      sayEn(`Right, "${m[1]}, ${m[2]}". And back to "${m[0]}" with "${m[2]}".`);
      sayNatural(0, 2);

      sayEn(tip);

      sayEn(`Speaking of real moments like this ${tod}, another expression worth having in your pocket is "${m[3]}".`);
      sayTg(p[3]);
      sayEn(`That means "${m[3]}". Hear it again without trying too hard to memorize it.`);
      sayTg(p[3]);
      sayEn(`And see how easily "${m[3]}" connects right back to "${m[0]}" -- "${m[3]}, ${m[0]}".`);
      sayNatural(3, 0);

      sayEn(`One more natural piece that fits right into a ${day} ${tod} when you're ${moment} is "${m[4]}".`);
      sayTg(p[4]);
      sayEn(`Just "${m[4]}". Once more so your ear catches the cadence.`);
      sayTg(p[4]);
      sayEn(`Pair that straight with "${m[3]}" -- "${m[3]}, ${m[4]}".`);
      sayNatural(3, 4);

      sayEn(`Just let those drift together for a second while you're ${moment}. Here's "${m[0]}" and "${m[1]}" again.`);
      sayNatural(0, 1);
      sayEn(`And "${m[2]}" flowing right into "${m[4]}".`);
      sayNatural(2, 4);
      sayEn(`One last easy pass with "${m[1]}" and "${m[3]}".`);
      sayNatural(1, 3);
      sayEn(`And "${m[0]}" with "${m[4]}".`);
      sayNatural(0, 4);

      sayEn(`No rush at all -- keep ${moment}, and I'll keep talking with you as the ${tod} rolls on.`);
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
