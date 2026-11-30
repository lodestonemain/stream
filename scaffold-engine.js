// Language Stream — Universal Runtime Scaffold-Script Compiler
// Zero-dependency browser/Node module exporting:
//   window.LS_SCAFFOLD_ENGINE = { compileChapter, pickChunksForUser, SCENES }
//
// Compiles personalized, long-form (~3 min/stage, 40-42 spans/stage) story chapters
// for ANY language, ANY proficiency band (0..6), and ANY single or dual-target pair,
// adapting dynamically to the listener's heardConcepts history.
//
// Core Invariants:
//   1. Personalizes to heardConcepts: skips known chunks (status==="known" || count>=4),
//      reinforces 1-2 learning chunks (count>=1 && status!=="known"), and picks fresh chunks.
//   2. 4 distinct, warm, atmospheric Story Scaffold Blueprints (SCENES) rotated by chapter/track.
//   3. Zero "X means Y" robotic drills, zero grammar jargon, zero non-ASCII in "en" spans.
//   4. True 0-to-Hero EN/Target progression by startIdx (0: 85->70->55, 1: 70->50->35,
//      2: 55->35->15, 3+: 35->15->0 single / 35->15->10 dual).
//   5. Coherent Two-Friend Dual-Target mode: ZERO 3-language echoing, ZERO adjacent T1<->T2 spans.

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
    if (!raw) return "that warm phrase";
    const parts = raw.split(/[\/;|]/).map((s) => s.trim()).filter(Boolean);
    const chosen = (useAlt && parts.length > 1 ? parts[1] : parts[0]) || raw;
    // Lowercase first char unless starting with "I " or "I'"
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

  function joinTargetPair(lang, a, b) {
    const left = String(a || "").trim();
    const right = String(b || "").trim();
    if (!left) return right;
    if (!right) return left;
    if (left.toLowerCase() === right.toLowerCase()) return left;
    if (/[!?！？]$/u.test(left)) {
      return isCjk(lang) ? `${left}${right}` : `${left} ${right}`;
    }
    const cleanLeft = stripEndPunct(left);
    if (isCjk(lang)) return `${cleanLeft}、${right}`;
    if (isArabic(lang)) return `${cleanLeft}، ${right}`;
    return `${cleanLeft}, ${right}`;
  }

  function joinTargetSentences(lang, a, b) {
    const left = String(a || "").trim();
    const right = String(b || "").trim();
    if (!left) return right;
    if (!right) return left;
    if (left.toLowerCase() === right.toLowerCase()) return left;
    const pLeft = ensureSentencePunct(lang, left);
    return isCjk(lang) ? `${pLeft}${right}` : `${pLeft} ${right}`;
  }

  function capFirstTarget(lang, text) {
    const s = String(text || "").trim();
    if (!s || isCjk(lang) || isArabic(lang) || isHindi(lang)) return s;
    if (/^[¡¿]/.test(s)) return s;
    return s.charAt(0).toUpperCase() + s.slice(1);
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

  function defaultMeaningForRole(role) {
    switch (role) {
      case "greet": return "a warm hello";
      case "order": return "one more over here";
      case "polite": return "thank you kindly";
      case "react": return "that sounds wonderful";
      case "flow": return "no rush at all";
      case "bye": return "see you soon";
      default: return "good to be here";
    }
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
    // Pick the first crisp clause up to 5 words so it weaves naturally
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

    // 1. Pull target spans from seedSpec.sampleLines paired with adjacent English hints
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

    // 2. Pull sentence or clauses from seedSpec.sampleIntro if still sparse
    if (seedSpec && typeof seedSpec.sampleIntro === "string" && seedSpec.sampleIntro.trim()) {
      const intro = seedSpec.sampleIntro.trim();
      const parts = intro.split(/[,，、。.!?！？]+/).map((s) => s.trim()).filter((s) => s.length >= 2);
      for (const part of parts) {
        if (out.length >= 6) break;
        const role = ROLE_ORDER[out.length % ROLE_ORDER.length];
        pushCandidate(part, defaultMeaningForRole(role), role, intro);
      }
    }

    // 3. Pull any known/learning phrases for this lang from heardConcepts if still short
    if (out.length < 5 && heardConcepts && typeof heardConcepts === "object") {
      for (const [k, v] of Object.entries(heardConcepts)) {
        if (out.length >= 6) break;
        if (!v || typeof v !== "object") continue;
        const cLang = v.lang || (k.includes("|") ? k.split("|")[0] : "");
        if (cLang !== lang) continue;
        if (v.phrase) {
          pushCandidate(v.phrase, v.meaning || defaultMeaningForRole(ROLE_ORDER[out.length % ROLE_ORDER.length]), "", v.phrase);
        }
      }
    }

    // 4. Ultimate crash-proof floor if custom locale had zero sampleLines & zero concepts
    const hasRealTargetSeeds = out.length > 0;
    const emergencySeeds = [
      { p: "Hello!", m: "hello there", role: "greet", line: "Hello! Nice to see you today." },
      { p: "One coffee, please.", m: "one coffee please", role: "order", line: "One coffee, please, nice and hot." },
      { p: "Thank you!", m: "thank you very much", role: "polite", line: "Thank you so much for your help." },
      { p: "Sounds great!", m: "that sounds great", role: "react", line: "Sounds great, let us enjoy the moment." },
      { p: "No rush.", m: "no rush at all", role: "flow", line: "No rush at all, we have plenty of time." },
      { p: "See you soon!", m: "see you soon", role: "bye", line: "See you soon, take good care." },
    ];
    if (!hasRealTargetSeeds) {
      for (let i = 0; out.length < 5 && i < emergencySeeds.length; i++) {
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
    const desiredCount = Number(maxChunks) > 0 ? Number(maxChunks) : (bucket <= 1 ? 5 : 6);
    const pageIdx = Math.max(0, (Math.max(1, Number(chapterNum) || 1) - 1) * 2 + Math.max(0, Number(trackOffset) || 0));
    const excludeSet = new Set(
      Array.isArray(excludePhrases)
        ? excludePhrases.map((s) => String(s || "").trim().toLowerCase()).filter(Boolean)
        : []
    );

    const { map: conceptMap, knownKeys, learningList } = indexHeardConceptsForLang(heardConcepts, lang);

    // Gather normalized candidates across primary & adjacent tiers from LS_LEXICON_DB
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

    // Fallback to seedSpec if locale is not in LS_LEXICON_DB
    if (allCandidates.length === 0) {
      const fallbacks = synthesizeFallbackChunks(lang, seedSpec, heardConcepts);
      for (const fb of fallbacks) {
        const k = fb.p.toLowerCase();
        if (seenLex.has(k)) continue;
        seenLex.add(k);
        allCandidates.push(fb);
      }
    }

    // Partition candidates into learning, fresh, and known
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

    // Also include custom still-learning concepts from heardConcepts not present in LS_LEXICON_DB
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

    // Deterministic chapter/track rotation so Ch 1, Ch 2, Ch 3... and Track 1 vs Track 2 stay fresh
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

    // Helper: pick from pool prioritizing non-excluded, uncovered roles first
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

    // Step 1: Prioritize 1-2 still-learning chunks for organic spaced repetition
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

    // Step 2: Fill remaining slots with fresh unlearned chunks covering roles (primary tier first!)
    // Pass 2a: Primary tier, uncovered roles, not excluded by sibling track
    for (const role of ROLE_ORDER) {
      if (picked.length >= desiredCount) break;
      if (coveredRoles.has(role)) continue;
      const cand = rotFreshPrimary.find((c) => c.role === role && !pickedKeys.has(c.p.toLowerCase()) && !excludeSet.has(c.p.toLowerCase()));
      if (cand) addPicked(cand, "fresh");
    }

    // Pass 2b: Primary tier, any remaining non-excluded fresh chunks (keeps user in their target tier!)
    takeFromPool(rotFreshPrimary, "fresh", desiredCount - picked.length, false, true);

    // Pass 2c: Adjacent tiers, uncovered roles, not excluded
    for (const role of ROLE_ORDER) {
      if (picked.length >= desiredCount) break;
      if (coveredRoles.has(role)) continue;
      const cand = rotFreshAdjacent.find((c) => c.role === role && !pickedKeys.has(c.p.toLowerCase()) && !excludeSet.has(c.p.toLowerCase()));
      if (cand) addPicked(cand, "fresh");
    }

    // Pass 2d: Primary tier even if used in sibling track (better than jumping tiers unnecessarily)
    takeFromPool(rotFreshPrimary, "fresh", desiredCount - picked.length, true, false);
    takeFromPool(rotFreshPrimary, "fresh", desiredCount - picked.length, false, false);

    // Pass 2e: Adjacent tiers any remaining fresh chunks
    takeFromPool(rotFreshAdjacent, "fresh", desiredCount - picked.length, false, true);
    takeFromPool(rotFreshAdjacent, "fresh", desiredCount - picked.length, false, false);

    // Pass 2f: Additional learning chunks if fresh pool is exhausted
    takeFromPool(rotLearning, "learning", desiredCount - picked.length, false, false);

    // Step 3: Emergency familiar callbacks only if user mastered virtually the entire pool
    if (picked.length < desiredCount) {
      takeFromPool(rotKnown, "known", desiredCount - picked.length, true, true);
      takeFromPool(rotKnown, "known", desiredCount - picked.length, false, false);
    }

    // Order picked chunks cleanly by ROLE_ORDER for readable focus/vocab display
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

  // Bind any picked array (even 1-6 chunks) cleanly onto all 6 scene role slots
  function bindRoles(picked) {
    const safe = Array.isArray(picked) && picked.length ? picked : [
      { p: "Hello!", m: "hello there", role: "greet", line: "Hello!", lang: "en-US" },
    ];
    const byRole = {};
    for (const r of ROLE_ORDER) byRole[r] = [];
    for (const c of safe) {
      const r = ROLE_ORDER.includes(c.role) ? c.role : "flow";
      byRole[r].push(c);
    }

    const fallbackMap = {
      greet: ["react", "polite", "flow", "order", "bye"],
      order: ["polite", "flow", "react", "greet", "bye"],
      polite: ["react", "order", "greet", "flow", "bye"],
      react: ["flow", "polite", "greet", "order", "bye"],
      flow: ["react", "polite", "order", "greet", "bye"],
      bye: ["polite", "greet", "react", "flow", "order"],
    };

    const primary = {};
    const alt = {};
    for (const r of ROLE_ORDER) {
      if (byRole[r].length > 0) {
        primary[r] = byRole[r][0];
        alt[r] = byRole[r][1] || byRole[r][0];
      } else {
        // Prefer a role that has 2 chunks first so every picked chunk gets spotlighted!
        let found = null;
        for (const fb of fallbackMap[r]) {
          if (byRole[fb].length > 1) {
            found = byRole[fb][1];
            break;
          }
        }
        if (!found) {
          for (const fb of fallbackMap[r]) {
            if (byRole[fb].length > 0) {
              found = byRole[fb][0];
              break;
            }
          }
        }
        primary[r] = found || safe[0];
        alt[r] = primary[r];
      }
    }

    return { primary, alt, all: safe };
  }

  // ════════════════════════════════════════════════════════════════════════
  // SMART TARGET UTTERANCE VARIATION ENGINE
  // ════════════════════════════════════════════════════════════════════════

  function buildTargetUtterance(lang, roleBound, beatSpec, mode, variantIdx) {
    const role = beatSpec.role;
    const partnerRole = beatSpec.partner || null;
    const useAlt = variantIdx % 2 === 1;
    const c = useAlt ? roleBound.alt[role] : roleBound.primary[role];
    const p2 = partnerRole ? roleBound.primary[partnerRole] : null;
    const distinctPartner = p2 && p2.p.toLowerCase() !== c.p.toLowerCase() ? p2 : null;

    const pClean = capFirstTarget(lang, c.p);
    const lineClean = c.line && c.line.trim() ? c.line.trim() : pClean;
    const p2Clean = distinctPartner ? distinctPartner.p : "";
    const line2Clean = distinctPartner && distinctPartner.line ? distinctPartner.line.trim() : p2Clean;

    if (mode === "chunk") {
      // Band 0 Stage 0: ultra-clear single chunk or tiny natural 2-chunk pair on later beats
      if (beatSpec.pairAtZero && distinctPartner) {
        return joinTargetPair(lang, pClean, p2Clean);
      }
      return ensureSentencePunct(lang, pClean);
    }

    if (mode === "mid") {
      // Stage 1 / A1 Stage 0: alternate crisp chunk pairs and natural full .line utterances
      if (variantIdx % 3 === 1 && distinctPartner) {
        return ensureSentencePunct(lang, joinTargetPair(lang, pClean, p2Clean));
      }
      if (lineClean.toLowerCase() !== c.p.toLowerCase()) {
        return ensureSentencePunct(lang, lineClean);
      }
      return distinctPartner
        ? ensureSentencePunct(lang, joinTargetPair(lang, pClean, p2Clean))
        : ensureSentencePunct(lang, pClean);
    }

    if (mode === "line") {
      // Stage 2 / A2: authentic full .line sentences and warm paired replies
      if (distinctPartner && variantIdx % 3 === 2) {
        return joinTargetSentences(lang, lineClean, capFirstTarget(lang, p2Clean));
      }
      if (distinctPartner && variantIdx % 4 === 1 && lineClean.toLowerCase() === c.p.toLowerCase()) {
        return ensureSentencePunct(lang, joinTargetPair(lang, pClean, p2Clean));
      }
      return ensureSentencePunct(lang, lineClean);
    }

    // mode === "duo" (Deep immersion & pure target flow): full native sentences & rich conversational turns
    if (distinctPartner) {
      if (variantIdx % 3 === 0) {
        return joinTargetSentences(lang, lineClean, line2Clean);
      }
      if (variantIdx % 3 === 1) {
        return joinTargetSentences(lang, capFirstTarget(lang, c.p), line2Clean);
      }
      return joinTargetSentences(lang, lineClean, capFirstTarget(lang, p2Clean));
    }
    return ensureSentencePunct(lang, lineClean);
  }

  // ════════════════════════════════════════════════════════════════════════
  // 4 ATMOSPHERIC STORY SCAFFOLD BLUEPRINTS (SCENES)
  // Every "en" generator produces 100% pure ASCII warm storytelling with
  // ZERO "X means Y" drills and ZERO grammar jargon.
  // ════════════════════════════════════════════════════════════════════════

  // Semantic helper for subtle context-matching on order/polite meanings
  function orderFlavor(g) {
    if (/\b(bill|check|pay)\b/i.test(g)) return "bill";
    if (/\b(water|pass)\b/i.test(g)) return "water";
    if (/\b(snack|dish|food|another|more|these|have)\b/i.test(g)) return "share";
    return "drink";
  }

  function politeFlavor(g) {
    if (/\b(excuse|sorry|trouble|pardon)\b/i.test(g)) return "excuse";
    if (/\b(no problem|no worries|matter|drama|fine|welcome)\b/i.test(g)) return "reassure";
    return "thanks";
  }

  const SCENES = [
    // ========================================================================
    // SCENE 0: CORNER COFFEE MORNING
    // ========================================================================
    {
      id: "corner-coffee-morning",
      name: "Corner Coffee Morning",
      subtitle: "Sunlit sidewalk mugs, warm neighborhood smiles & unhurried chatter",
      trackTitle: (label) => `Corner Coffee Morning in ${label}`,
      dualTitle: (l1, l2) => `Corner Coffee with Sam and Maya (${l1} + ${l2})`,
      friendA: "Sam",
      friendB: "Maya",
      host: "the barista",
      beats: [
        {
          role: "greet", partner: null, pairAtZero: false,
          rich: (f, g) => `Picture a bright neighborhood morning at the corner cafe, sunlight warming the brick wall as ${f} spots you from the sidewalk bench and calls out cheerfully -- ${g} -- waving toward two empty chairs.`,
          crisp: (f, g) => `Morning sun hits the corner cafe as ${f} waves from the sidewalk bench with an easy ${g}.`,
          brief: (f) => `Sunlight warms the corner bench as ${f} waves you over.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: false,
          rich: (f, g) => `You push open the glass doorway, a little brass bell chiming above your head, and the smiling barista behind the oak counter looks up right away -- ${g} -- welcoming you into the rich smell of roasted beans.`,
          crisp: (f, g) => `The brass door bell chimes, and the barista looks up from the espresso bar -- ${g}.`,
          brief: () => `Inside the doorway, the barista greets you over the steaming counter.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: false,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `A regular at the end of the oak bar catches the barista's eye after finishing an espresso, asking calmly -- ${g} -- while folding the morning paper.`;
            return `Warm steam curls above a neat row of blue ceramic mugs as ${f} leans across the wood counter with a grin -- ${g} -- ready to shake off the crisp morning air.`;
          },
          crisp: (f, g) => `Leaning up to the oak espresso bar, ${f} puts in an easy morning call -- ${g}.`,
          brief: (f) => `${f} steps up to the oak counter to put in the order.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Before the barista turns back to the grinder, ${f} leans in with gentle neighborhood courtesy -- ${g} -- checking if the warm almond croissants just came out.`;
            if (fl === "reassure") return `A teaspoon clinks onto the saucer with a tiny splash, and the barista laughs warmly -- ${g} -- wiping the wood clean in one effortless motion.`;
            return `The barista slides a steaming dark cup across the polished oak, and ${f} wraps both hands around the warm stoneware -- ${g} -- smiling with genuine morning relief.`;
          },
          crisp: (f, g) => `Across the warm oak counter, ${f} answers with easy warmth -- ${g}.`,
          brief: (f) => `${f} exchanges a warm word across the counter.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (f, g) => `One rich first sip and ${f} leans back in the sunlit wooden chair, eyes crinkling at how smooth the roast tastes today -- ${g} -- clearly the best decision all morning.`,
          crisp: (f, g) => `After one warm sip in the sun, ${f} grins across the little table -- ${g}.`,
          brief: (f) => `One sip later, ${f} lights up with a morning grin.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: false,
          rich: (f, g) => `Out on the wide brick sidewalk, buses glide past while you two settle into the quiet rhythm of the patio -- ${g} -- letting the whole busy weekday wait a little longer.`,
          crisp: (f, g) => `Out on the sunny patio, ${f} settles back with zero rush -- ${g}.`,
          brief: (f) => `The morning slows down on the sunny sidewalk patio.`,
        },
        {
          role: "greet", partner: "polite", pairAtZero: true,
          rich: (f, g) => `A cheerful neighbor walking a tiny brown terrier slows down beside the wrought-iron railing, pausing to share a bright morning wave with ${f} -- ${g} -- while the dog sniffs the chair legs.`,
          crisp: (f, g) => `A neighbor with a small terrier pauses by the patio rail to greet ${f} -- ${g}.`,
          brief: (f) => `A smiling neighbor pauses by the rail to say hello.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Looking down at the empty saucers on the round metal table, ${f} catches the server's eye smoothly -- ${g} -- before anyone has to rush off.`;
            return `The sweet scent of toasted butter drifts straight out the open window, so ${f} waves kindly toward the counter -- ${g} -- thinking a fresh round will make the table complete.`;
          },
          crisp: (f, g) => `Smelling fresh pastries from the open window, ${f} calls kindly to the server -- ${g}.`,
          brief: (f) => `${f} signals the server for one more round at the table.`,
        },
        {
          role: "polite", partner: "react", pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `${f} leans politely toward the neighboring table to borrow the small sugar jar -- ${g} -- earning an instant smile from the reader in sunglasses.`;
            if (fl === "reassure") return `When you apologize for bumping the saucer, ${f} waves it away with an easy laugh -- ${g} -- already sliding a fresh napkin over.`;
            return `The server sets down a tiny metal pitcher of velvety steamed milk and crisp paper napkins, and ${f} looks up brightly -- ${g} -- glad for the thoughtful touch.`;
          },
          crisp: (f, g) => `The server brings warm steamed milk, and ${f} responds warmly -- ${g}.`,
          brief: () => `Warm steamed milk arrives at the sunlit corner table.`,
        },
        {
          role: "react", partner: "flow", pairAtZero: true,
          rich: (f, g) => `Half a block away, someone begins tuning an acoustic guitar on the sunny corner steps, and ${f} laughs softly while swirling a spoon -- ${g} -- soaking in the soundtrack.`,
          crisp: (f, g) => `Soft guitar chords drift down the block, and ${f} nods happily -- ${g}.`,
          brief: (f) => `Guitar notes drift from down the block while ${f} smiles.`,
        },
        {
          role: "flow", partner: null, pairAtZero: false,
          rich: (f, g) => `${f} leans forward to tell the funny story of setting two alarms this morning and still almost missing the sunniest hour -- ${g} -- laughing at how well everything turned out anyway.`,
          crisp: (f, g) => `${f} laughs over a funny morning story at the table -- ${g}.`,
          brief: (f) => `${f} shares a quick laugh about the early morning rush.`,
        },
        {
          role: "order", partner: "react", pairAtZero: false,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Two friends at the next sidewalk table gather their tote bags and catch the barista's glance with an easy wave -- ${g} -- ready for their morning walk.`;
            return `Watching the barista pull a fresh golden shot behind the bright glass, ${f} grins and tilts the empty cup playfully -- ${g} -- tempted by just a little bit more.`;
          },
          crisp: (f, g) => `Eyeballing the espresso machine inside, ${f} grins with one last request -- ${g}.`,
          brief: (f) => `${f} glances back toward the bustling coffee bar.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (f, g) => `A cool breeze ruffles the striped canvas awning overhead, carrying the clean scent of cedar trees from the avenue, and ${f} nods in quiet agreement -- ${g} -- this really is the spot.`,
          crisp: (f, g) => `A gentle breeze lifts the awning and ${f} nods in pure comfort -- ${g}.`,
          brief: (f) => `A cool morning breeze brushes across the table.`,
        },
        {
          role: "flow", partner: "polite", pairAtZero: true,
          rich: (f, g) => `Nobody checks a phone or watches the street clock; ${f} simply lets the sunlight warm the tabletop -- ${g} -- savoring five calm extra minutes before the neighborhood gets busy.`,
          crisp: (f, g) => `With zero rush on the clock, ${f} lingers calmly in the sun -- ${g}.`,
          brief: (f) => `You linger five quiet extra minutes in the sunlight.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: true,
          rich: (f, g) => `Just then a familiar face from down the street jogs past the crosswalk in running shoes, throwing a cheerful grin across to ${f} -- ${g} -- brightening the whole sidewalk.`,
          crisp: (f, g) => `A friend jogging past the crosswalk throws a warm wave to ${f} -- ${g}.`,
          brief: (f) => `A friend passing the crosswalk calls over to ${f}.`,
        },
        {
          role: "polite", partner: "order", pairAtZero: true,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Standing up beside the low iron rail, ${f} gives a gentle polite nod to the barista passing with a tray -- ${g} -- making room on the narrow brick step.`;
            if (fl === "reassure") return `You offer to grab the last napkin blowing across the table, and ${f} catches it first with a grin -- ${g} -- everything handled effortlessly.`;
            return `You stack the ceramic mugs neatly onto the wooden tray and carry them inside to the oak bar, where ${f} calls out warmly -- ${g} -- for the best start to the day.`;
          },
          crisp: (f, g) => `Stacking the empty mugs onto the tray, ${f} calls warmly to the barista -- ${g}.`,
          brief: (f) => `${f} brings the mugs back toward the oak bar.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: true,
          rich: (f, g) => `Halfway to the corner curb, ${f} suggests doing this exact same sidewalk coffee routine again next week -- ${g} -- an easy promise that needs zero planning.`,
          crisp: (f, g) => `At the edge of the patio, ${f} suggests meeting here again soon -- ${g}.`,
          brief: (f) => `${f} mentions coming back to this corner next week.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Slipping past the sunny doorway, ${f} offers one last gentle courteous word to the incoming morning crowd -- ${g}.`;
            if (fl === "reassure") return `The barista laughs that you left the table spotless, and ${f} smiles back easily -- ${g}.`;
            return `The barista waves a towel from behind the steaming espresso bar as ${f} turns back once more -- ${g} -- already feeling like a neighborhood regular.`;
          },
          crisp: (f, g) => `From behind the espresso bar, the barista waves and ${f} smiles back -- ${g}.`,
          brief: (f) => `One last warm exchange with the smiling barista.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (f, g) => `Out at the sunny tree-lined crosswalk, your paths split toward different corners of the neighborhood, and ${f} raises a hand with a bright smile -- ${g}.`,
          crisp: (f, g) => `At the sunny crosswalk where your streets split, ${f} raises a hand -- ${g}.`,
          brief: (f) => `At the corner crosswalk, ${f} gets ready to head out.`,
        },
        {
          role: "bye", partner: "polite", pairAtZero: true,
          rich: (f, g) => `Walking backward a couple of playful steps down the bright block, ${f} sends one more easy farewell across the morning breeze -- ${g} -- promising to catch up again soon.`,
          crisp: (f, g) => `Stepping down the sunlit sidewalk, ${f} calls back warmly -- ${g}.`,
          brief: (f) => `${f} waves once more from down the bright sidewalk.`,
        },
        {
          role: "bye", partner: "react", pairAtZero: true,
          rich: (f, g) => `With warm hands, light shoulders, and the gentle hum of the corner cafe fading behind you, ${f} gives one final happy nod into the bright day ahead -- ${g}.`,
          crisp: (f, g) => `Carrying that warm morning glow down the block, ${f} waves off happily -- ${g}.`,
          brief: (f) => `You head into the bright morning with a final wave.`,
        },
      ],
    },

    // ========================================================================
    // SCENE 1: RAINY WINDOW & BAKERY
    // ========================================================================
    {
      id: "rainy-window-bakery",
      name: "Rainy Window & Bakery",
      subtitle: "Soft rain on warm glass, golden ovens & cozy pastry shelter",
      trackTitle: (label) => `Rainy Window & Bakery in ${label}`,
      dualTitle: (l1, l2) => `Rainy Bakery Shelter with Claire and Noah (${l1} + ${l2})`,
      friendA: "Claire",
      friendB: "Noah",
      host: "the baker",
      beats: [
        {
          role: "greet", partner: null, pairAtZero: false,
          rich: (f, g) => `A sudden afternoon cloudburst sends raindrops drumming on the pavement, and ${f} ducks under the striped bakery awning laughing, calling out brightly -- ${g} -- while shaking off a wet umbrella.`,
          crisp: (f, g) => `Ducking out of a sudden rain shower under the bakery awning, ${f} calls out -- ${g}.`,
          brief: (f) => `Rain starts falling as ${f} ducks under the bakery awning.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: false,
          rich: (f, g) => `Stepping past the fogged glass door, warm waves of toasted cinnamon wrap around you, and the flour-dusted baker grins from behind the golden trays -- ${g} -- glad to give you shelter.`,
          crisp: (f, g) => `Inside the fogged bakery door, the cheerful baker greets you warmly -- ${g}.`,
          brief: () => `Warm cinnamon air fills the room as the baker smiles over.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: false,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Near the brass register, a rain-soaked commuter tucks a warm bread loaf under one arm and asks smoothly -- ${g} -- smiling through the steam.`;
            return `Rows of glossy golden rolls shine beneath the warm yellow lamps as ${f} taps the glass display eagerly -- ${g} -- picking the coziest treat for a rainy afternoon.`;
          },
          crisp: (f, g) => `Eyeing the steaming pastry trays behind the glass, ${f} asks cheerfully -- ${g}.`,
          brief: (f) => `${f} looks over the glowing pastry racks and orders.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Reaching carefully past the basket of warm seeded loaves, ${f} turns to the baker with gentle courtesy -- ${g} -- asking which tray just left the oven.`;
            if (fl === "reassure") return `A few stray raindrops drip off your coat onto the tiled floor, and the baker laughs warmly -- ${g} -- waving it off without a second thought.`;
            return `Wooden tongs lift two flaky warm pastries straight into a crisp brown paper bag, and ${f} accepts the bundle gratefully -- ${g} -- feeling the warmth right through the paper.`;
          },
          crisp: (f, g) => `Taking the warm brown paper bag from the baker, ${f} replies warmly -- ${g}.`,
          brief: (f) => `The baker hands over a steaming paper bag to ${f}.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (f, g) => `Claiming two tall stools along the narrow cedar window ledge, ${f} takes one flaky, buttery bite while rain streaks the pane outside -- ${g} -- instant rainy-day magic.`,
          crisp: (f, g) => `At the rain-streaked cedar window ledge, ${f} takes a warm first bite -- ${g}.`,
          brief: (f) => `One warm bite by the rainy window wins ${f} over instantly.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: false,
          rich: (f, g) => `Outside, bright umbrellas bob past the glowing window like floating lanterns, and ${f} settles comfortably onto the wooden stool -- ${g} -- zero reason to step back into the drizzle yet.`,
          crisp: (f, g) => `Watching umbrellas drift past the foggy glass, ${f} relaxes completely -- ${g}.`,
          brief: (f) => `Outside the rain keeps tapping while you stay warm inside.`,
        },
        {
          role: "greet", partner: "polite", pairAtZero: true,
          rich: (f, g) => `The wooden door swings wide again and a neighbor carrying a canvas book bag hurries in out of the mist, tossing a bright hello across the bakery to ${f} -- ${g}.`,
          crisp: (f, g) => `Another neighbor ducks in from the drizzle and greets ${f} brightly -- ${g}.`,
          brief: (f) => `A neighbor ducks in from the rain with a bright hello.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `As the pastry bag turns to crumbs, ${f} glances smoothly toward the glowing counter lamp -- ${g} -- ready whenever the clouds clear.`;
            return `Rainy afternoons practically demand something hot to hold, so ${f} steps back toward the steaming kettle by the counter -- ${g} -- pairing warm cups with the fresh pastries.`;
          },
          crisp: (f, g) => `Stepping back to the warm counter for hot drinks, ${f} calls out -- ${g}.`,
          brief: (f) => `${f} goes back to the counter for something warm to drink.`,
        },
        {
          role: "polite", partner: "react", pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Squeezing gently past a wooden crate of fresh flour sacks, ${f} smiles politely at the baker's assistant -- ${g} -- getting a friendly wink in return.`;
            if (fl === "reassure") return `You almost drop a paper napkin by the ledge, and ${f} laughs softly -- ${g} -- already holding a fresh stack.`;
            return `The baker quietly slips an extra spiced biscuit onto your saucer on the house, and ${f} beams back in genuine delight -- ${g} -- warmed twice over.`;
          },
          crisp: (f, g) => `The baker adds a tiny spiced biscuit on the house, and ${f} smiles -- ${g}.`,
          brief: () => `The baker slips an extra warm biscuit onto the saucer.`,
        },
        {
          role: "react", partner: "flow", pairAtZero: true,
          rich: (f, g) => `A silver shimmer breaks across the wet cobblestones outside as the heavy shower softens into gentle mist, and ${f} taps the fogged glass cheerfully -- ${g}.`,
          crisp: (f, g) => `The heavy rain softens into mist outside the glass, and ${f} smiles -- ${g}.`,
          brief: (f) => `Outside the window, the rain begins to soften.`,
        },
        {
          role: "flow", partner: null, pairAtZero: false,
          rich: (f, g) => `${f} laughs recounting how the exact same sudden shower turned a rushed errand last week into the best cozy afternoon in town -- ${g} -- funny how detours work out.`,
          crisp: (f, g) => `${f} tells a funny story about getting caught in last week's storm -- ${g}.`,
          brief: (f) => `${f} recalls getting caught in a storm just like this.`,
        },
        {
          role: "order", partner: "react", pairAtZero: false,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Checking the clear patch of sky above the rooftops, ${f} signals kindly toward the register -- ${g} -- thinking of heading out while the pavement shines.`;
            return `Fresh sesame rolls slide out of the brick oven with a gentle crackle, and ${f} grins toward the baker -- ${g} -- tempted to bring one extra home for later tonight.`;
          },
          crisp: (f, g) => `A fresh tray crackles out of the oven, and ${f} calls happily -- ${g}.`,
          brief: (f) => `A fresh tray leaves the oven and catches ${f}'s eye.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (f, g) => `A thin strip of bright blue sky opens cleanly over the wet red rooftops across the street, and ${f} nods toward the window with a wide grin -- ${g}.`,
          crisp: (f, g) => `Blue sky peeks above the wet rooftops, and ${f} grins happily -- ${g}.`,
          brief: (f) => `Blue sky breaks above the rooftops outside.`,
        },
        {
          role: "flow", partner: "polite", pairAtZero: true,
          rich: (f, g) => `Even with the rain tapering off, ${f} cradles the last warm sip by the cedar window -- ${g} -- giving the sunlit puddles a couple more calm minutes to sparkle.`,
          crisp: (f, g) => `Taking one last unhurried sip by the window ledge, ${f} smiles -- ${g}.`,
          brief: (f) => `You savor the last warm sips while the street clears.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: true,
          rich: (f, g) => `A friend rolling a bicycle past the striped awning spots you two through the clearing glass, tapping a bright wave to ${f} -- ${g} -- grinning at your cozy window seats.`,
          crisp: (f, g) => `A cyclist spots you through the window and waves warmly to ${f} -- ${g}.`,
          brief: (f) => `A passing cyclist waves through the bakery window.`,
        },
        {
          role: "polite", partner: "order", pairAtZero: true,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Slipping off the tall stool by the narrow ledge, ${f} offers a gentle polite word to the baker folding fresh boxes -- ${g}.`;
            if (fl === "reassure") return `The baker checks that the paper bag stays dry under your coat, and ${f} nods with an easy grin -- ${g}.`;
            return `Tucking the folded umbrellas under one arm and the warm pastry bag under the other, ${f} calls a heartfelt word across the glowing room -- ${g}.`;
          },
          crisp: (f, g) => `Gathering umbrellas and warm paper bags, ${f} calls toward the ovens -- ${g}.`,
          brief: (f) => `${f} gathers the bags and thanks the baker.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: true,
          rich: (f, g) => `Opening the glass door onto clean air smelling of wet stone and fresh pine, ${f} laughs softly -- ${g} -- agreeing that surprise storms make the very best breaks.`,
          crisp: (f, g) => `Stepping onto clean rain-washed stone, ${f} laughs warmly -- ${g}.`,
          brief: (f) => `Clean post-rain air meets you at the bakery doorway.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Holding the heavy glass door open for a newcomer stepping inside, ${f} shares a warm polite smile -- ${g}.`;
            if (fl === "reassure") return `You realize you still have a speck of powdered sugar on your sleeve, and ${f} laughs -- ${g}.`;
            return `The baker waves a flour-dusted hand from behind the misty counter window, and ${f} returns the warmth right away -- ${g}.`;
          },
          crisp: (f, g) => `The baker waves through the clearing glass, and ${f} calls back -- ${g}.`,
          brief: (f) => `One final warm nod toward the glowing bakery window.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (f, g) => `At the glistening corner curb where street puddles mirror the bright clouds, ${f} shifts the warm paper bag and raises a cheerful hand -- ${g}.`,
          crisp: (f, g) => `Beside the shimmering corner puddles, ${f} waves brightly -- ${g}.`,
          brief: (f) => `At the wet corner curb, ${f} turns to head home.`,
        },
        {
          role: "bye", partner: "polite", pairAtZero: true,
          rich: (f, g) => `Pausing beneath the bright awning at the far side of the crosswalk, ${f} looks back with an easy laugh -- ${g} -- glad the rain brought you both together.`,
          crisp: (f, g) => `From across the clean crosswalk, ${f} calls out one last time -- ${g}.`,
          brief: (f) => `${f} waves once more from across the crosswalk.`,
        },
        {
          role: "bye", partner: "react", pairAtZero: true,
          rich: (f, g) => `You head down the quiet, silver-washed block with warm pastries tucked safely under your arm as ${f} offers one final cheerful wave -- ${g}.`,
          crisp: (f, g) => `Walking home under clearing clouds, ${f} signs off warmly -- ${g}.`,
          brief: (f) => `You stroll home beneath clearing skies with a warm wave.`,
        },
      ],
    },

    // ========================================================================
    // SCENE 2: SUNDAY COURTYARD WALK
    // ========================================================================
    {
      id: "sunday-courtyard-walk",
      name: "Sunday Courtyard Walk",
      subtitle: "Potted rosemary, stone fountain water & slow afternoon strolls",
      trackTitle: (label) => `Sunday Courtyard Walk in ${label}`,
      dualTitle: (l1, l2) => `Sunday Courtyard Walk with Ben and Hana (${l1} + ${l2})`,
      friendA: "Ben",
      friendB: "Hana",
      host: "the courtyard neighbor",
      beats: [
        {
          role: "greet", partner: null, pairAtZero: false,
          rich: (f, g) => `Golden Sunday sunlight drapes across a quiet stone archway where ${f} waits beside a trickling terracotta fountain, stepping forward with a bright smile -- ${g}.`,
          crisp: (f, g) => `Sunday sunlight fills the stone archway as ${f} steps up smiling -- ${g}.`,
          brief: (f) => `${f} waits beside the sunlit courtyard fountain and waves.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: false,
          rich: (f, g) => `Along the sunlit wall, a kind neighbor watering potted rosemary and lemon trees looks up with an easy Sunday grin -- ${g} -- delighted to see friendly faces in the square.`,
          crisp: (f, g) => `A neighbor tending potted rosemary looks up with a cheerful welcome -- ${g}.`,
          brief: () => `A neighbor watering herbs greets you beside the archway.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: false,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Near the shaded courtyard tea cart, a smiling couple finishes their afternoon tea and catches the vendor's eye calmly -- ${g}.`;
            return `Under a pale linen umbrella in the corner of the courtyard sits a tiny tea and pastry cart, and ${f} steps up happily -- ${g} -- picking something refreshing for the walk.`;
          },
          crisp: (f, g) => `At the shaded courtyard tea cart, ${f} asks cheerfully -- ${g}.`,
          brief: (f) => `${f} stops by the tiny courtyard tea cart.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Glancing around the potted olive trees beside the wooden bench, ${f} asks the cart vendor with easy grace -- ${g} -- checking which seats stay shaded.`;
            if (fl === "reassure") return `Ice cubes clink softly against the glass tray as the vendor apologizes for the brief wait, and ${f} smiles gently -- ${g} -- there is zero hurry on Sunday.`;
            return `Chilled glasses glistening with fresh citrus arrive on a small woven tray, and ${f} responds with warm ease -- ${g} -- already feeling the week melt away.`;
          },
          crisp: (f, g) => `Taking the woven tray of chilled drinks, ${f} smiles warmly -- ${g}.`,
          brief: (f) => `Chilled drinks land on the woven tray with a warm word.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (f, g) => `Sparrows hop playfully around the stone fountain rim while ${f} takes a cool sip under dappled green leaves -- ${g} -- hard to imagine a calmer Sunday hideaway.`,
          crisp: (f, g) => `Under the shady courtyard leaves, ${f} takes a cool sip and grins -- ${g}.`,
          brief: (f) => `Cool shade and fountain water draw a smile from ${f}.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: false,
          rich: (f, g) => `Leaning back on the warm stone bench while fountain water murmurs beside you, ${f} stretches out comfortably -- ${g} -- letting the whole afternoon unfold at its own slow pace.`,
          crisp: (f, g) => `Leaning back on the warm stone bench, ${f} embraces the slow afternoon -- ${g}.`,
          brief: (f) => `The courtyard settles into an easy Sunday rhythm.`,
        },
        {
          role: "greet", partner: "polite", pairAtZero: true,
          rich: (f, g) => `An older violinist carrying a scuffed brown instrument case strolls slowly beneath the stone arch, nodding cheerfully toward ${f} as he passes -- ${g}.`,
          crisp: (f, g) => `A passing violinist nods brightly toward ${f} under the stone arch -- ${g}.`,
          brief: (f) => `A neighborhood musician strolls past and waves hello.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Setting two empty glasses back on the woven tray, ${f} waves smoothly toward the shaded umbrella -- ${g} -- keeping everything relaxed.`;
            return `Spotting small woven baskets of ripe figs and crisp toasted bread on the cart, ${f} walks over with a friendly nod -- ${g} -- perfect for sharing on the sunny stones.`;
          },
          crisp: (f, g) => `Spotting crisp bread and fresh figs at the cart, ${f} asks kindly -- ${g}.`,
          brief: (f) => `${f} walks back to the cart for something to share.`,
        },
        {
          role: "polite", partner: "react", pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Reaching politely past a bright terracotta planter to grab two linen napkins, ${f} smiles at the vendor -- ${g}.`;
            if (fl === "reassure") return `A tiny breeze lifts a leaf onto your tray, and ${f} brushes it off laughing -- ${g} -- pure courtyard charm.`;
            return `The rosemary neighbor snips two bright sprigs of fresh mint and drops them right into your cups, drawing an instant warm smile from ${f} -- ${g}.`;
          },
          crisp: (f, g) => `The neighbor drops fresh mint into the cups, and ${f} replies warmly -- ${g}.`,
          brief: () => `Fresh garden mint lands in your cups from the kind neighbor.`,
        },
        {
          role: "react", partner: "flow", pairAtZero: true,
          rich: (f, g) => `Right across the sunlit flagstones, a sleepy orange cat flops dramatically onto its side to soak up the warmth, making ${f} burst out laughing -- ${g}.`,
          crisp: (f, g) => `A sleepy orange cat stretches across the warm stones, and ${f} laughs -- ${g}.`,
          brief: (f) => `A sleepy orange cat stretches out right in the sun.`,
        },
        {
          role: "flow", partner: null, pairAtZero: false,
          rich: (f, g) => `${f} laughs telling how this hidden courtyard only appeared on a lucky wrong turn six months ago -- ${g} -- easily the best detour on the neighborhood map.`,
          crisp: (f, g) => `${f} talks about finding this quiet square by pure accident -- ${g}.`,
          brief: (f) => `${f} shares how this hidden courtyard was discovered.`,
        },
        {
          role: "order", partner: "react", pairAtZero: false,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `As the afternoon sun shifts across the stone tiles, ${f} catches the tea vendor's friendly eye -- ${g} -- ready for a slow loop around the lane.`;
            return `Before starting the slow stroll around the flower-lined back alley, ${f} lifts an empty glass toward the cart with a smile -- ${g} -- one more cool refresher for the walk.`;
          },
          crisp: (f, g) => `Before strolling down the back alley, ${f} smiles toward the tea cart -- ${g}.`,
          brief: (f) => `${f} pauses by the cart before continuing the walk.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (f, g) => `A gentle afternoon breeze sweeps citrus blossom and rosemary across the quiet stones, and ${f} closes eyes for a contented second -- ${g}.`,
          crisp: (f, g) => `Citrus blossom drifts across the square, and ${f} nods happily -- ${g}.`,
          brief: (f) => `Warm citrus scent drifts across the quiet stone square.`,
        },
        {
          role: "flow", partner: "polite", pairAtZero: true,
          rich: (f, g) => `You trace an easy, wandering loop past bright painted shutters and tiny balconies while ${f} walks unhurriedly beside you -- ${g} -- no map needed at all.`,
          crisp: (f, g) => `Wandering past bright painted shutters, ${f} keeps the pace easy -- ${g}.`,
          brief: (f) => `You wander slowly past quiet balconies and sunlit stones.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: true,
          rich: (f, g) => `Around the sunlit bend, a small bookshop keeper props open dark green wooden shutters and beams out toward ${f} -- ${g} -- inviting everyone to browse.`,
          crisp: (f, g) => `A bookshop keeper opening green shutters waves warmly to ${f} -- ${g}.`,
          brief: (f) => `A friendly bookshop keeper waves from the open shutters.`,
        },
        {
          role: "polite", partner: "order", pairAtZero: true,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Stepping carefully past a narrow table of used paperbacks, ${f} offers a quiet polite word to the shopkeeper -- ${g}.`;
            if (fl === "reassure") return `The tea vendor insists on rinsing the woven tray himself, and ${f} grins easily -- ${g}.`;
            return `Returning the little woven basket to the shaded cart, ${f} sends a warm, genuine smile to the vendor -- ${g} -- grateful for such a peaceful hour.`;
          },
          crisp: (f, g) => `Returning the woven basket to the shaded cart, ${f} calls warmly -- ${g}.`,
          brief: (f) => `${f} returns the woven basket to the courtyard cart.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: true,
          rich: (f, g) => `Standing near the carved stone fountain one last time, ${f} suggests making this quiet courtyard walk a standing Sunday habit -- ${g} -- effortless and bright.`,
          crisp: (f, g) => `Beside the murmuring fountain, ${f} suggests coming back next Sunday -- ${g}.`,
          brief: (f) => `${f} suggests making this courtyard walk a Sunday habit.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Passing the watering can beside the arched stone doorway, ${f} gives the rosemary neighbor a polite nod -- ${g}.`;
            if (fl === "reassure") return `The neighbor apologizes for splashing two drops near the step, and ${f} laughs lightly -- ${g}.`;
            return `Passing the sunlit rosemary pots on the way out, ${f} gives the smiling neighbor a sincere wave -- ${g} -- carrying the scent of mint down the lane.`;
          },
          crisp: (f, g) => `Passing the rosemary neighbor by the arch, ${f} waves gratefully -- ${g}.`,
          brief: (f) => `${f} shares a warm nod with the courtyard neighbor.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (f, g) => `Where the quiet iron gate opens back onto the breezy tree-lined avenue, ${f} pauses in the late afternoon gold and raises a warm hand -- ${g}.`,
          crisp: (f, g) => `At the iron gate facing the sunlit avenue, ${f} raises a hand -- ${g}.`,
          brief: (f) => `By the courtyard gate, ${f} pauses to head off.`,
        },
        {
          role: "bye", partner: "polite", pairAtZero: true,
          rich: (f, g) => `Turning under the leafy shade trees along the avenue, ${f} sends one more easy Sunday farewell over a shoulder -- ${g} -- already looking forward to next weekend.`,
          crisp: (f, g) => `Under the leafy avenue trees, ${f} calls back warmly -- ${g}.`,
          brief: (f) => `${f} calls back warmly from under the avenue trees.`,
        },
        {
          role: "bye", partner: "react", pairAtZero: true,
          rich: (f, g) => `With fountain water still murmuring behind the archway and golden light stretching down the street, ${f} gives one final bright wave -- ${g}.`,
          crisp: (f, g) => `Stepping into the golden Sunday evening, ${f} waves off happily -- ${g}.`,
          brief: (f) => `You head down the sunlit avenue with a final Sunday wave.`,
        },
      ],
    },

    // ========================================================================
    // SCENE 3: EVENING STREET MARKET
    // ========================================================================
    {
      id: "evening-street-market",
      name: "Evening Street Market",
      subtitle: "Glowing paper lanterns, sizzling skillets & lively dusk banter",
      trackTitle: (label) => `Evening Street Market in ${label}`,
      dualTitle: (l1, l2) => `Evening Street Market with Alex and Lin (${l1} + ${l2})`,
      friendA: "Alex",
      friendB: "Lin",
      host: "the stall cook",
      beats: [
        {
          role: "greet", partner: null, pairAtZero: false,
          rich: (f, g) => `Warm paper lanterns flicker to life down a narrow dusk alley as ${f} spots you beneath the glowing wooden arch, stepping out of the cheerful crowd with a grin -- ${g}.`,
          crisp: (f, g) => `Warm lanterns glow along the market lane as ${f} waves from the arch -- ${g}.`,
          brief: (f) => `Lanterns flicker alive as ${f} greets you at the market arch.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: false,
          rich: (f, g) => `Passing the very first sizzling griddle, the lively stall cook grins straight through rising garlic steam and calls out over the clatter -- ${g} -- pulling you right into the buzz.`,
          crisp: (f, g) => `Through rising skillet steam, the stall cook calls out warmly -- ${g}.`,
          brief: () => `At the first glowing stall, the cook grins through the steam.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: false,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Beside the wooden counter, two smiling regulars wipe their hands after dinner and catch the stall cook's glance -- ${g} -- ready to stroll the market.`;
            return `Golden crisp dumplings hiss on the cast-iron pan under warm yellow bulbs as ${f} points eagerly toward the steaming boat -- ${g} -- hungry from a long day.`;
          },
          crisp: (f, g) => `Pointing at the sizzling iron skillet under the lights, ${f} calls out -- ${g}.`,
          brief: (f) => `${f} leans toward the glowing grill to put in an order.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Weaving gently through a cluster of hungry dusk shoppers beside the spice jars, ${f} speaks with easy courtesy -- ${g} -- reaching cleanly for wooden chopsticks.`;
            if (fl === "reassure") return `The busy cook apologizes for a thirty-second wait on the crispest batch, and ${f} laughs warmly -- ${g} -- the smell alone is worth waiting for.`;
            return `The cook piles sizzling golden snacks onto crisp paper boats and slides them straight across the wooden ledge, and ${f} beams back -- ${g} -- eyes bright in the lantern glow.`;
          },
          crisp: (f, g) => `Taking the steaming paper boats from the cook, ${f} smiles warmly -- ${g}.`,
          brief: (f) => `Steaming paper boats land in ${f}'s hands with a smile.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (f, g) => `Carefully blowing on a piping-hot first bite beneath a row of swaying red lanterns, ${f} widens both eyes in instant delight -- ${g} -- crispy outside and savory inside.`,
          crisp: (f, g) => `One hot, crispy bite under the glowing lanterns and ${f} lights up -- ${g}.`,
          brief: (f) => `One steamy first bite wins ${f} over immediately.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: false,
          rich: (f, g) => `Spotting two open wooden stools tucked beside a potted bamboo screen, ${f} slides in calmly -- ${g} -- soaking up the lively evening chatter all around the lane.`,
          crisp: (f, g) => `Grabbing two wooden stools beside the stall, ${f} relaxes right in -- ${g}.`,
          brief: (f) => `You claim two wooden stools in the warm lantern glow.`,
        },
        {
          role: "greet", partner: "polite", pairAtZero: true,
          rich: (f, g) => `Just across the narrow cobblestone walkway, a cheerful tea vendor stacking porcelain bowls catches sight of ${f} and lifts a bright evening wave -- ${g}.`,
          crisp: (f, g) => `A cheerful tea vendor across the walkway waves warmly to ${f} -- ${g}.`,
          brief: (f) => `The tea vendor across the alley waves over warmly.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Finishing the last crunchy bite on the wooden stool, ${f} turns kindly toward the lantern counter -- ${g} -- keeping the night smooth.`;
            return `A cool dusk breeze sweeps down the alley, so ${f} strolls over to the steaming spiced-tea kettle beside the lanterns -- ${g} -- grabbing warm cups to pair with dinner.`;
          },
          crisp: (f, g) => `Stepping over to the spiced-tea kettle in the cool breeze, ${f} asks -- ${g}.`,
          brief: (f) => `${f} walks over to the steaming evening tea stand.`,
        },
        {
          role: "polite", partner: "react", pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Slipping around a stack of bamboo steamers with two hot tea cups, ${f} offers an easy polite smile to a neighbor -- ${g}.`;
            if (fl === "reassure") return `A tiny drop of spiced tea hits the wooden table and you grab a napkin, while ${f} waves it away grinning -- ${g}.`;
            return `The stall cook notices your bowls and slides over a little dish of fresh chopped herbs and crisp napkins, earning a grateful grin from ${f} -- ${g}.`;
          },
          crisp: (f, g) => `The cook brings extra fresh herbs and napkins, and ${f} smiles -- ${g}.`,
          brief: () => `Extra fresh herbs and napkins arrive at the wooden stools.`,
        },
        {
          role: "react", partner: "flow", pairAtZero: true,
          rich: (f, g) => `Overhead, strings of warm paper lanterns sway gently in the evening air while laughter ripples down the busy street, and ${f} nods happily -- ${g}.`,
          crisp: (f, g) => `Lanterns sway overhead as laughter fills the alley, and ${f} grins -- ${g}.`,
          brief: (f) => `Warm lanterns sway above the buzzing evening alley.`,
        },
        {
          role: "flow", partner: null, pairAtZero: false,
          rich: (f, g) => `${f} laughs admitting that every quick twenty-minute dinner stop at this market somehow turns into an unhurried two-hour feast -- ${g} -- and nobody ever regrets it.`,
          crisp: (f, g) => `${f} jokes about how quick market stops always stretch all evening -- ${g}.`,
          brief: (f) => `${f} laughs about staying longer than planned.`,
        },
        {
          role: "order", partner: "react", pairAtZero: false,
          rich: (f, g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Checking the glowing market clock above the arch, ${f} catches the vendor's friendly nod -- ${g} -- happy and completely full.`;
            return `From the neighboring stall drifts the smoky aroma of fresh charred skewers, and ${f} gives you a playful glance -- ${g} -- impossible to walk past without sharing one more plate.`;
          },
          crisp: (f, g) => `Smelling fresh skewers from the stall next door, ${f} grins -- ${g}.`,
          brief: (f) => `Smoky aromas from the next stall tempt ${f}.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (f, g) => `Soft street music drifts in from the open plaza around the corner just as the evening breeze turns crisp, and ${f} raises a warm tea cup -- ${g}.`,
          crisp: (f, g) => `Evening music floats in from the corner plaza, and ${f} nods happily -- ${g}.`,
          brief: (f) => `Music from the plaza drifts gently down the lane.`,
        },
        {
          role: "flow", partner: "polite", pairAtZero: true,
          rich: (f, g) => `You sit quietly over the last warm sips of ginger tea while the market cooks flip late-night pans, and ${f} smiles calmly -- ${g} -- zero rush to head home.`,
          crisp: (f, g) => `Finishing warm sips of tea under the bulbs, ${f} takes it easy -- ${g}.`,
          brief: (f) => `You linger calmly over the last sips of hot tea.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: true,
          rich: (f, g) => `A smiling neighbor from down the street strolls past carrying two paper bags of sweet oranges, calling out brightly to ${f} -- ${g} -- trading market recommendations.`,
          crisp: (f, g) => `A neighbor carrying fresh oranges strolls past and greets ${f} -- ${g}.`,
          brief: (f) => `A neighbor carrying fruit bags waves hello in passing.`,
        },
        {
          role: "polite", partner: "order", pairAtZero: true,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Stepping back from the narrow wooden bench into the lively evening stream, ${f} gives a gentle polite nod to the next diners -- ${g}.`;
            if (fl === "reassure") return `The stall cook thanks you for stacking the paper trays so neatly, and ${f} smiles back lightly -- ${g}.`;
            return `Stacking the empty paper boats neatly beside the glowing lantern stand, ${f} sends a warm, sincere word to the smiling cook -- ${g}.`;
          },
          crisp: (f, g) => `Clearing the little paper trays by the stall, ${f} calls warmly -- ${g}.`,
          brief: (f) => `${f} tidies the trays and nods to the stall cook.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: true,
          rich: (f, g) => `Walking slowly back toward the glowing wooden entrance arch, ${f} suggests trying the noodle cart around the bend next Friday -- ${g} -- already an easy plan.`,
          crisp: (f, g) => `Strolling back toward the entrance arch, ${f} suggests coming back Friday -- ${g}.`,
          brief: (f) => `${f} already plans a Friday return to the noodle cart.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (f, g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Pausing cleanly beside the tea kettle stand to let a cart roll past, ${f} offers a quick polite word -- ${g}.`;
            if (fl === "reassure") return `The tea vendor laughs that you stayed until the best songs started, and ${f} grins easily -- ${g}.`;
            return `The stall cook lifts a gleaming spatula in a warm send-off from behind the yellow lights, and ${f} calls right back -- ${g}.`;
          },
          crisp: (f, g) => `The stall cook waves through the warm steam, and ${f} smiles back -- ${g}.`,
          brief: (f) => `A final warm send-off from the glowing market stall.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (f, g) => `Stepping back out beneath the glowing wooden arch into cool indigo night air, ${f} turns by the quiet corner crosswalk with a wide grin -- ${g}.`,
          crisp: (f, g) => `Under the glowing entrance arch in the cool night air, ${f} waves -- ${g}.`,
          brief: (f) => `Outside the market arch, ${f} pauses at the crosswalk.`,
        },
        {
          role: "bye", partner: "polite", pairAtZero: true,
          rich: (f, g) => `Pausing under the amber streetlamp before turning down the quiet side street, ${f} sends one more warm goodnight call across the breeze -- ${g}.`,
          crisp: (f, g) => `From beneath the corner streetlamp, ${f} calls back warmly -- ${g}.`,
          brief: (f) => `${f} waves once more from beneath the streetlamp.`,
        },
        {
          role: "bye", partner: "react", pairAtZero: true,
          rich: (f, g) => `With the cheerful hum and golden lantern light of the street market glowing behind you, ${f} gives one final easy wave into the cool night -- ${g}.`,
          crisp: (f, g) => `Walking into the cool night with lantern light behind you, ${f} waves off -- ${g}.`,
          brief: (f) => `You head home into the cool night with a final wave.`,
        },
      ],
    },
  ];

  // ════════════════════════════════════════════════════════════════════════
  // IMMERSION SCHEDULE & STAGE COMPILERS (SINGLE-TARGET + DUAL-TARGET)
  // ════════════════════════════════════════════════════════════════════════

  // Exact 0-to-Hero profiles:
  //   startIdx 0 -> [p85, p70, p55] (Narrator ALWAYS stays with you!)
  //   startIdx 1 -> [p70, p50, p35]
  //   startIdx 2 -> [p55, p35, p15]
  //   startIdx 3+-> [p35, p15, p0]  (or [p35, p15, p10dual] in Dual-Target mode)
  function getStageProfile(band, stage, isDual) {
    const b = Math.min(3, Math.max(0, Number(band) || 0));
    const table = [
      ["p85", "p70", "p55"],
      ["p70", "p50", "p35"],
      ["p55", "p35", "p15"],
      ["p35", "p15", isDual ? "p10dual" : "p0"],
    ];
    return table[b][stage] || "p55";
  }

  // Beat indices where an "en" narrator span is emitted for each profile (out of 21 beats)
  // Plus how many target spans are emitted so total spans ALWAYS lands in 40..42 (inside 38..46)!
  const PROFILE_CFG = {
    p85: {
      enBeats: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20], // 21 EN
      extraTgBeats: [],                                               // 21 TG -> 42 total
      enStyle: "rich",
      tgMode: "chunk",
    },
    p70: {
      enBeats: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20], // 21 EN
      extraTgBeats: [],                                               // 21 TG -> 42 total
      enStyle: "crisp",
      tgMode: "mid",
    },
    p55: {
      enBeats: [0,1,2,4,5,6,8,9,11,12,14,15,17,18,19,20],             // 16 EN
      extraTgBeats: [3,7,10,13,16],                                   // 26 TG -> 42 total
      enStyle: "crisp",
      tgMode: "line",
      replyMode: "line",
    },
    p50: {
      enBeats: [0,1,3,5,6,8,10,12,14,15,17,18,19,20],                 // 14 EN
      extraTgBeats: [2,4,7,9,11,13,16],                               // 28 TG -> 42 total
      enStyle: "crisp",
      tgMode: "line",
      replyMode: "duo",
    },
    p35: {
      enBeats: [0,2,4,6,8,10,12,14,15,17,18,19,20],                   // 13 EN
      extraTgBeats: [1,3,5,7,9,11,13,16],                             // 29 TG -> 42 total
      enStyle: "brief",
      tgMode: "duo",
      replyMode: "line",
    },
    p15: {
      enBeats: [0,3,7,11,15,18,20],                                   // 7 EN
      extraTgBeats: [1,2,4,5,6,8,9,10,12,13,14,16,17,19],             // 35 TG -> 42 total
      enStyle: "brief",
      tgMode: "duo",
      replyMode: "line",
    },
    p0: {
      enBeats: [],                                                    // 0 EN
      extraTgBeats: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18], // 40 TG -> 40 total
      enStyle: "brief",
      tgMode: "duo",
      replyMode: "line",
    },
  };

  function compileSingleStage(scene, lang, roleBound, band, stage) {
    const profileKey = getStageProfile(band, stage, false);
    const cfg = PROFILE_CFG[profileKey];
    const enSet = new Set(cfg.enBeats);
    const extraSet = new Set(cfg.extraTgBeats);
    const spans = [];
    const friend = scene.friendA;
    let lastTgText = "";

    for (let i = 0; i < scene.beats.length; i++) {
      const beat = scene.beats[i];
      const useAltChunk = i % 2 === 1;
      const chunk = useAltChunk ? roleBound.alt[beat.role] : roleBound.primary[beat.role];
      const gloss = enGloss(chunk, stage === 1);

      if (enSet.has(i)) {
        const rawEn =
          cfg.enStyle === "rich"
            ? (i % 3 === 2 ? beat.crisp(friend, gloss) : beat.rich(friend, gloss))
            : cfg.enStyle === "crisp"
              ? (profileKey === "p55" && i % 2 === 1 ? beat.brief(friend, gloss) : beat.crisp(friend, gloss))
              : beat.brief(friend, gloss);
        spans.push(["en", sanitizeEnglish(rawEn)]);
      }

      // Primary target utterance for this beat
      const beatTgMode = (profileKey === "p85" && i >= 12 && i % 2 === 0) ? "mid" : cfg.tgMode;
      let tgText = buildTargetUtterance(lang, roleBound, beat, beatTgMode, i + stage);
      if (tgText === lastTgText) {
        tgText = buildTargetUtterance(lang, roleBound, beat, beatTgMode === "chunk" ? "mid" : "duo", i + stage + 1);
      }
      spans.push([lang, tgText]);
      lastTgText = tgText;

      // Extra conversational target reply on dense-immersion beats (keeps span count at 40-42!)
      if (extraSet.has(i)) {
        const replyBeat = {
          role: beat.partner || ROLE_ORDER[(i + 2) % ROLE_ORDER.length],
          partner: beat.role,
          pairAtZero: true,
        };
        const replyMode = cfg.replyMode || (cfg.tgMode === "duo" ? "line" : "mid");
        let replyText = buildTargetUtterance(lang, roleBound, replyBeat, replyMode, i + stage + 2);
        if (replyText === lastTgText) {
          replyText = buildTargetUtterance(lang, roleBound, replyBeat, "duo", i + stage + 3);
        }
        spans.push([lang, replyText]);
        lastTgText = replyText;
      }
    }

    return spans;
  }

  // ════════════════════════════════════════════════════════════════════════
  // COHERENT TWO-FRIEND DUAL-TARGET COMPILER
  // ONE fluent narrator + Friend A (Target 1) + Friend B (Target 2)
  // in 6 distinct complementary acts — ZERO echoing, ZERO adjacent T1<->T2!
  // ════════════════════════════════════════════════════════════════════════

  // Act schedules partition the 21 beats into 6 clean character blocks (A = T1, B = T2).
  // Every act boundary ALWAYS emits an "en" narrator handoff so T1 and T2 NEVER touch!
  function getDualActOwners(secondMix) {
    const mix = Number(secondMix);
    if (mix === 0) {
      // Light T2 (~67% T1 / ~33% T2): 4 acts A (14 beats), 2 acts B (7 beats)
      // Acts: A[0..3], B[4..6], A[7..11], B[12..15], A[16..20] -> 5 acts (4 handoffs)
      return [
        "A","A","A","A",
        "B","B","B",
        "A","A","A","A","A",
        "B","B","B","B",
        "A","A","A","A","A",
      ];
    }
    if (mix === 2) {
      // Heavy T2 (~38% T1 / ~62% T2): 3 acts A (8 beats), 3 acts B (13 beats)
      return [
        "A","A","A",
        "B","B","B","B",
        "A","A",
        "B","B","B","B","B",
        "A","A","A",
        "B","B","B","B",
      ];
    }
    // Default / 3-Way Balanced (~52% T1 / ~48% T2): 3 acts A (11 beats), 3 acts B (10 beats)
    return [
      "A","A","A",
      "B","B","B","B",
      "A","A","A","A",
      "B","B","B","B",
      "A","A","A","A",
      "B","B",
    ];
  }

  function dualHandoffText(scene, incomingFriend, beatIdx, isArrival) {
    if (isArrival) {
      return sanitizeEnglish(`Right on cue, ${incomingFriend} walks up with a warm grin to join the conversation.`);
    }
    const bridges = [
      `Across the table, ${incomingFriend} jumps in with an easy laugh.`,
      `Turning toward the sunlit corner, ${incomingFriend} picks up the moment.`,
      `With a relaxed smile, ${incomingFriend} chimes in from the other chair.`,
      `Moments later, ${incomingFriend} leans forward to share the next thought.`,
      `Over on the other side, ${incomingFriend} adds a warm closing note.`,
    ];
    return sanitizeEnglish(bridges[beatIdx % bridges.length]);
  }

  function compileDualStage(scene, lang1, roleBound1, lang2, roleBound2, band, stage, secondMix) {
    const profileKey = getStageProfile(band, stage, true);
    const owners = getDualActOwners(secondMix);

    // Find all act-boundary indices (where owner changes from previous beat, plus index 0)
    const boundarySet = new Set([0]);
    for (let i = 1; i < owners.length; i++) {
      if (owners[i] !== owners[i - 1]) boundarySet.add(i);
    }

    // Decide how many EN spans we want for this profile (ALWAYS >= boundarySet.size so ZERO adjacent T1<->T2!)
    const targetEnCountByProfile = {
      p85: 21,
      p70: 21,
      p55: 17,
      p50: 15,
      p35: 13,
      p15: 8,
      p10dual: Math.max(6, boundarySet.size),
    };
    const desiredEn = Math.max(boundarySet.size, targetEnCountByProfile[profileKey] || 15);
    const enStyle =
      profileKey === "p85"
        ? "rich"
        : profileKey === "p70" || profileKey === "p55" || profileKey === "p50"
          ? "crisp"
          : "brief";
    const tgMode =
      profileKey === "p85"
        ? "chunk"
        : profileKey === "p70"
          ? "mid"
          : profileKey === "p55" || profileKey === "p50"
            ? "line"
            : "duo";

    // Build exact set of EN beats: all act boundaries first, then evenly spaced interior beats
    const enSet = new Set(boundarySet);
    if (desiredEn > enSet.size) {
      const candidates = [];
      for (let i = 0; i < scene.beats.length; i++) {
        if (!enSet.has(i)) candidates.push(i);
      }
      const needed = desiredEn - enSet.size;
      for (let k = 0; k < needed && k < candidates.length; k++) {
        const idx = Math.floor((k * candidates.length) / needed);
        enSet.add(candidates[idx]);
      }
      // Top up sequentially if floor collided
      for (const c of candidates) {
        if (enSet.size >= desiredEn) break;
        enSet.add(c);
      }
    }

    // Target total spans = 42 -> need (42 - enSet.size) target spans across 21 beats
    // Base = 21 target spans (1 per beat), so extra target spans = max(0, 42 - enSet.size - 21)
    const extraNeeded = Math.max(0, 42 - enSet.size - scene.beats.length);
    const extraSet = new Set();
    // Prefer placing extra target spans on non-boundary beats (where the same friend speaks 2 natural lines in a row!)
    const extraCandidates = [];
    for (let i = 0; i < scene.beats.length; i++) {
      if (!enSet.has(i)) extraCandidates.push(i);
    }
    for (let i = 0; i < scene.beats.length; i++) {
      if (enSet.has(i)) extraCandidates.push(i);
    }
    for (let k = 0; k < extraNeeded && k < extraCandidates.length; k++) {
      extraSet.add(extraCandidates[k]);
    }

    const spans = [];
    let seenB = false;
    let lastTgByLang = { [lang1]: "", [lang2]: "" };

    for (let i = 0; i < scene.beats.length; i++) {
      const beat = scene.beats[i];
      const isA = owners[i] === "A";
      const activeLang = isA ? lang1 : lang2;
      const activeRoles = isA ? roleBound1 : roleBound2;
      const friend = isA ? scene.friendA : scene.friendB;
      const isBoundary = i > 0 && owners[i] !== owners[i - 1];
      const isFirstB = !isA && !seenB;
      if (!isA) seenB = true;

      const chunk = (i % 2 === 1) ? activeRoles.alt[beat.role] : activeRoles.primary[beat.role];
      const gloss = enGloss(chunk, stage === 1);

      if (enSet.has(i)) {
        let rawEn;
        if (isFirstB && enStyle === "rich") {
          rawEn = `Right on cue, ${friend} walks up with an easy smile to join the table. ` + beat.rich(friend, gloss);
        } else if (isFirstB && enStyle !== "brief") {
          rawEn = `Right on cue, ${friend} joins the scene with a grin. ` + beat.crisp(friend, gloss);
        } else if (enStyle === "rich") {
          rawEn = beat.rich(friend, gloss);
        } else if (enStyle === "crisp") {
          rawEn = beat.crisp(friend, gloss);
        } else {
          rawEn = isBoundary ? dualHandoffText(scene, friend, i, isFirstB) : beat.brief(friend, gloss);
        }
        spans.push(["en", sanitizeEnglish(rawEn)]);
      }

      // Primary target utterance for active friend
      let tgText = buildTargetUtterance(activeLang, activeRoles, beat, tgMode, i + stage);
      if (tgText === lastTgByLang[activeLang]) {
        tgText = buildTargetUtterance(activeLang, activeRoles, beat, tgMode === "chunk" ? "mid" : "duo", i + stage + 1);
      }
      spans.push([activeLang, tgText]);
      lastTgByLang[activeLang] = tgText;

      // Optional follow-up turn by the SAME friend (never crosses languages!)
      if (extraSet.has(i)) {
        const replyBeat = {
          role: beat.partner || ROLE_ORDER[(i + 2) % ROLE_ORDER.length],
          partner: beat.role,
          pairAtZero: true,
        };
        const replyMode = tgMode === "duo" ? "line" : "mid";
        let replyText = buildTargetUtterance(activeLang, activeRoles, replyBeat, replyMode, i + stage + 2);
        if (replyText === lastTgByLang[activeLang]) {
          replyText = buildTargetUtterance(activeLang, activeRoles, replyBeat, "duo", i + stage + 3);
        }
        spans.push([activeLang, replyText]);
        lastTgByLang[activeLang] = replyText;
      }
    }

    return enforceNoAdjacentDual(spans, scene, lang1, lang2);
  }

  function lowerStart(str) {
    const s = String(str || "").trim();
    if (!s) return "";
    // Keep proper names capitalized (Sam, Maya, Claire, Noah, Ben, Hana, Alex, Lin, Sunday, I)
    if (/^(Sam|Maya|Claire|Noah|Ben|Hana|Alex|Lin|Sunday|I\b)/.test(s)) return s;
    return s.charAt(0).toLowerCase() + s.slice(1);
  }

  // Belt-and-suspenders guard guaranteeing ZERO adjacent T1<->T2 spans
  function enforceNoAdjacentDual(spans, scene, lang1, lang2) {
    const out = [];
    for (let i = 0; i < spans.length; i++) {
      const cur = spans[i];
      if (out.length > 0) {
        const prev = out[out.length - 1];
        if (prev[0] !== "en" && cur[0] !== "en" && prev[0] !== cur[0]) {
          const incoming = cur[0] === lang1 ? scene.friendA : scene.friendB;
          out.push(["en", dualHandoffText(scene, incoming, i, false)]);
        }
      }
      out.push(cur);
    }
    return out;
  }

  // ════════════════════════════════════════════════════════════════════════
  // CHAPTER METADATA & MAIN ENTRYPOINT (compileChapter)
  // ════════════════════════════════════════════════════════════════════════

  function buildWhySummary(opts) {
    const {
      langLabel,
      secondActive,
      secondLabel,
      startIdx,
      tierCode,
      goalCode,
      skippedKnown,
      reinforced,
      fresh,
      fresh1,
      fresh2,
    } = opts;

    const tCode = tierCode || DEFAULT_TIER_CODES[Math.min(6, Math.max(0, Number(startIdx) || 0))] || "0";
    const gCode = goalCode || "";
    const pathTag = gCode && gCode !== tCode ? `${tCode}→${gCode}` : tCode;
    const label1 = langLabel || "Target";

    if (secondActive) {
      const label2 = secondLabel || "Second Target";
      if (skippedKnown === 0 && reinforced === 0) {
        return `Why ${pathTag} Dual (${label1} + ${label2}): Fresh two-friend story · ${fresh1} ${label1} + ${fresh2} ${label2} chunks`;
      }
      const parts = [];
      if (skippedKnown > 0) parts.push(`Skipping ${skippedKnown} known`);
      if (reinforced > 0) parts.push(`reinforcing ${reinforced} learning`);
      if (fresh > 0) parts.push(`${fresh} fresh chunks across ${label1} + ${label2}`);
      if (!parts.length) parts.push(`reviewing familiar ${label1} + ${label2} chunks`);
      return `Why ${pathTag} Dual: ${parts.join(" · ")}`;
    }

    if (skippedKnown === 0 && reinforced === 0) {
      if (Number(startIdx) === 0) {
        return `Why ${pathTag}: Fresh start in ${label1} · ${fresh} new Day-1 chunks`;
      }
      return `Why ${pathTag}: Fresh ${tCode} story in ${label1} · ${fresh} new chunks`;
    }

    const parts = [];
    if (skippedKnown > 0) parts.push(`Skipping ${skippedKnown} known`);
    if (reinforced > 0) parts.push(`reinforcing ${reinforced} learning`);
    if (fresh > 0) {
      parts.push(Number(startIdx) === 0 ? `${fresh} fresh Day-1 chunks` : `${fresh} fresh chunks`);
    }
    if (!parts.length) parts.push(`revisiting familiar ${label1} callbacks`);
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
    const secondStartIdx = secondActive ? Math.max(0, Math.min(6, Number(cfg.secondStartIdx ?? startIdx) || 0)) : 0;
    const secondMix = cfg.secondMix === undefined || cfg.secondMix === null ? 1 : Number(cfg.secondMix);
    const heardConcepts = cfg.heardConcepts && typeof cfg.heardConcepts === "object" ? cfg.heardConcepts : {};
    const chapterNum = Math.max(1, Number(cfg.chapterNum) || 1);
    const tierCode = cfg.tierCode || DEFAULT_TIER_CODES[startIdx] || "0";
    const goalCode = cfg.goalCode || DEFAULT_TIER_CODES[goalIdx] || tierCode;

    // Dual-target chunk split by secondMix (0=Light 5+3, 1=Balanced 4+4, 2=Heavy 3+5)
    const dualMax1 = secondMix === 0 ? 5 : secondMix === 2 ? 3 : 4;
    const dualMax2 = secondMix === 0 ? 3 : secondMix === 2 ? 5 : 4;

    const tracks = [];
    const usedT1Phrases = [];
    const usedT2Phrases = [];
    let primaryPick1 = null;
    let primaryPick2 = null;
    const scenePair = [];

    for (let trackOffset = 0; trackOffset < 2; trackOffset++) {
      // Rotate across the 4 atmospheric scenes deterministically by chapter & track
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
        maxChunks: secondActive ? dualMax1 : (startIdx <= 1 ? 5 : 6),
        excludePhrases: trackOffset > 0 ? usedT1Phrases : null,
      });
      if (trackOffset === 0) primaryPick1 = pick1;
      for (const c of pick1.picked) usedT1Phrases.push(c.p);

      const roleBound1 = bindRoles(pick1.picked);

      if (!secondActive) {
        const levels = {
          0: compileSingleStage(scene, lang, roleBound1, startIdx, 0),
          1: compileSingleStage(scene, lang, roleBound1, startIdx, 1),
          2: compileSingleStage(scene, lang, roleBound1, startIdx, 2),
        };
        const vocab = pick1.picked.map((c) => c.p).join(" · ");
        tracks.push({
          id: `${chapterNum}-${trackOffset + 1}`,
          title: scene.trackTitle(langLabel),
          focus: `Chunks: ${vocab}`,
          vocab,
          chunks: pick1.picked.map((c) => ({ p: c.p, m: c.m, lang: c.lang || lang })),
          levels,
        });
      } else {
        const pick2 = pickChunksForUser({
          lang: secondLangRaw,
          startIdx: secondStartIdx,
          heardConcepts,
          chapterNum,
          trackOffset,
          seedSpec: cfg.secondSeedSpec || null,
          maxChunks: dualMax2,
          excludePhrases: trackOffset > 0 ? usedT2Phrases : null,
        });
        if (trackOffset === 0) primaryPick2 = pick2;
        for (const c of pick2.picked) usedT2Phrases.push(c.p);

        const roleBound2 = bindRoles(pick2.picked);
        // Use the gentler starting point when dual so a Day-1 second language never hits a wall
        const effectiveDualBand = Math.min(startIdx, secondStartIdx);

        const levels = {
          0: compileDualStage(scene, lang, roleBound1, secondLangRaw, roleBound2, effectiveDualBand, 0, secondMix),
          1: compileDualStage(scene, lang, roleBound1, secondLangRaw, roleBound2, effectiveDualBand, 1, secondMix),
          2: compileDualStage(scene, lang, roleBound1, secondLangRaw, roleBound2, effectiveDualBand, 2, secondMix),
        };

        const vocab1 = pick1.picked.map((c) => c.p).join(" · ");
        const vocab2 = pick2.picked.map((c) => c.p).join(" · ");
        const allChunks = [
          ...pick1.picked.map((c) => ({ p: c.p, m: c.m, lang: c.lang || lang })),
          ...pick2.picked.map((c) => ({ p: c.p, m: c.m, lang: c.lang || secondLangRaw })),
        ];

        tracks.push({
          id: `${chapterNum}-${trackOffset + 1}`,
          title: scene.dualTitle(langLabel, secondLabel),
          focus: `${lang}: ${vocab1}  |  ${secondLangRaw}: ${vocab2}`,
          vocab: allChunks.map((c) => c.p).join(" · "),
          chunks: allChunks,
          levels,
        });
      }
    }

    const skippedKnown = (primaryPick1 ? primaryPick1.skippedKnownCount : 0) + (primaryPick2 ? primaryPick2.skippedKnownCount : 0);
    const reinforced = (primaryPick1 ? primaryPick1.reinforcedCount : 0) + (primaryPick2 ? primaryPick2.reinforcedCount : 0);
    const fresh1 = primaryPick1 ? primaryPick1.freshCount : 0;
    const fresh2 = primaryPick2 ? primaryPick2.freshCount : 0;
    const fresh = fresh1 + fresh2;

    const why = buildWhySummary({
      langLabel,
      secondActive,
      secondLabel,
      startIdx,
      tierCode,
      goalCode,
      skippedKnown,
      reinforced,
      fresh,
      fresh1,
      fresh2,
    });

    const chapterId = secondActive
      ? `scaffold-${lang}+${secondLangRaw}-b${startIdx}-ch${chapterNum}`
      : `scaffold-${lang}-b${startIdx}-ch${chapterNum}`;

    const chapterTitle = secondActive
      ? `${scenePair[0].name} & ${scenePair[1].name}`
      : chapterNum === 1 && startIdx === 0
        ? `First Steps in ${langLabel}`
        : `${scenePair[0].name} in ${langLabel}`;

    const chapterSubtitle = secondActive
      ? `Two-friend stories in ${langLabel} & ${secondLabel} · ${scenePair[0].name} & ${scenePair[1].name}`
      : `${scenePair[0].subtitle}`;

    const chapter = {
      id: chapterId,
      num: chapterNum,
      minProf: startIdx,
      bandProf: startIdx,
      goalProf: goalIdx,
      isScaffold: true,
      title: chapterTitle,
      why,
      subtitle: chapterSubtitle,
      tracks,
    };
    if (secondActive) {
      chapter.dualPair = `${lang}|${secondLangRaw}`;
    }

    return chapter;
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
