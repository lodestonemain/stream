// Language Stream — Direct-to-You Caring Companion Scaffold Compiler (v20)
// Zero-dependency browser/Node module exporting:
//   window.LS_SCAFFOLD_ENGINE = { compileChapter, pickChunksForUser, SCENES }
//
// Compiles personalized, long-form (~3-3.5 min/stage, 40-42 spans/stage)
// direct-to-you companion audio sessions for ANY 2-language pair (Base + Target),
// ANY proficiency band (0..6), adapting dynamically to the listener's heardConcepts.
//
// Core Invariants:
//   1. DIRECT 2ND-PERSON CARING COMPANION VOICE ("you & me") — NEVER 3rd-person stories
//      about fictional characters! Always talks directly TO the listener, checking in
//      warmly that they understand, letting phrases land, and bringing them back gently.
//   2. Personalizes to heardConcepts: skips known chunks (status==="known" || count>=4),
//      reinforces 1-2 learning chunks (count>=1 && status!=="known"), and picks fresh chunks.
//   3. Zero "X means Y" robotic drills, zero grammar jargon, zero non-ASCII in "en" spans.
//   4. True 0-to-Hero EN/Target progression by startIdx (0: 85->70->55, 1: 70->50->35,
//      2: 55->35->15, 3+: 35->15->0).
//   5. 3-Language (Second Target) requires Live AI — cleanly returns { requiresLiveAi: true }
//      instead of generating clunky static 3-way scaffolds.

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
    if (!raw) return "that easy phrase";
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
        if (out.length >= 6) break;
        const role = ROLE_ORDER[out.length % ROLE_ORDER.length];
        pushCandidate(part, defaultMeaningForRole(role), role, intro);
      }
    }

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

    const emergencySeeds = [
      { p: "Hello!", m: "hello there", role: "greet", line: "Hello! Nice to see you today." },
      { p: "One coffee, please.", m: "one coffee please", role: "order", line: "One coffee, please, nice and hot." },
      { p: "Thank you!", m: "thank you very much", role: "polite", line: "Thank you so much for your help." },
      { p: "Sounds great!", m: "that sounds great", role: "react", line: "Sounds great, let us enjoy the moment." },
      { p: "No rush.", m: "no rush at all", role: "flow", line: "No rush at all, we have plenty of time." },
      { p: "See you soon!", m: "see you soon", role: "bye", line: "See you soon, take good care." },
    ];
    if (out.length === 0) {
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
      if (beatSpec.pairAtZero && distinctPartner) {
        return joinTargetPair(lang, pClean, p2Clean);
      }
      return ensureSentencePunct(lang, pClean);
    }

    if (mode === "mid") {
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
      if (distinctPartner && variantIdx % 3 === 2) {
        return joinTargetSentences(lang, lineClean, capFirstTarget(lang, p2Clean));
      }
      if (distinctPartner && variantIdx % 4 === 1 && lineClean.toLowerCase() === c.p.toLowerCase()) {
        return ensureSentencePunct(lang, joinTargetPair(lang, pClean, p2Clean));
      }
      return ensureSentencePunct(lang, lineClean);
    }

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
  // 4 DIRECT-TO-YOU CARING COMPANION SESSIONS (SCENES)
  // Zero 3rd-person stories! Zero fictional characters!
  // Every "en" span talks DIRECTLY to YOU -- warm, patient, checking in
  // that you feel comfortable and understand every piece as we go.
  // ════════════════════════════════════════════════════════════════════════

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
    // SESSION 0: WALKING INTO YOUR CORNER CAFE
    // ========================================================================
    {
      id: "corner-cafe-with-you",
      name: "Your Corner Cafe Walk",
      subtitle: "Walking in together -- warm greetings, easy ordering & zero pressure",
      trackTitle: (label) => `Your Corner Cafe Walk in ${label}`,
      beats: [
        {
          role: "greet", partner: null, pairAtZero: false,
          rich: (g) => `Hey, walk with me for a few minutes. Take a breath, drop your shoulders, and imagine you're pushing open the door to a cozy corner cafe. First thing you want in your pocket is an easy way to greet the room -- ${g}. Listen to how warm it sounds when you just let it roll out.`,
          crisp: (g) => `Alright, I'm right here with you as we step into the cafe. First up, just hear how natural ${g} feels right at the door.`,
          brief: () => `Walk right in with me -- here's your warm opener at the door.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: false,
          rich: (g) => `Did you catch the rhythm of that? Don't worry at all about repeating it perfectly yet -- just let your ear get friendly with it. When someone behind the counter looks up and smiles at you, you can send that exact warmth right back -- ${g}. Hear it one more time.`,
          crisp: (g) => `Stay with me -- let's hear ${g} land one more time as you catch their eye across the counter.`,
          brief: () => `Let that greeting settle in your ear one more time.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: false,
          rich: (g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Nice and easy. Now imagine you've finished your cup and you're ready to wrap up without feeling awkward. All you need is a relaxed little nudge for ${g}. Listen to how calm and natural this sounds.`;
            return `You're already settled in. Now you step up to the warm wood counter, and you want to ask smoothly for what you feel like -- ${g}. Don't overthink a single sound; just let it wash over you first.`;
          },
          crisp: (g) => `Now you're right at the counter with me -- listen to how effortless ${g} sounds when you ask casually.`,
          brief: () => `Right at the counter now -- listen to how smoothly this comes out.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Hear how light that felt? Now here's a tiny piece that makes people instantly warm up to you whenever you need their attention -- ${g}. Just soften your voice and let it land like this.`;
            if (fl === "reassure") return `Now imagine someone bumps your saucer or apologizes for a tiny wait, and you want to smile and put them totally at ease -- ${g}. Listen to how friendly and relaxed this sounds.`;
            return `They slide a warm cup right into your hands, and you want to give back a genuine little spark of kindness -- ${g}. Listen closely to the warmth in the melody here.`;
          },
          crisp: (g) => `Here's the little phrase that always earns you a smile -- ${g}. Let it sit with you.`,
          brief: () => `And right back to them with easy warmth.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (g) => `You're doing great -- seriously, just hearing these in real moments is doing way more work than memorizing ever could. Take that first warm sip and let yourself react out loud -- ${g}. Feel how natural that lands.`,
          crisp: (g) => `First warm sip -- hear how easy it is to react with ${g}.`,
          brief: () => `One sip in, and you just react naturally.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: false,
          rich: (g) => `Let's slow down right here for a second. You've got a sunny chair by the window, nowhere you have to sprint off to, and you want a phrase that keeps the whole moment relaxed -- ${g}. Let that settle into your ear.`,
          crisp: (g) => `No rush at all -- let's keep the moment easy with ${g}.`,
          brief: () => `Take a beat by the window and let this one flow.`,
        },
        {
          role: "greet", partner: "polite", pairAtZero: true,
          rich: (g) => `Quick check-in with you -- remember how we opened the door a couple minutes ago? I promised I'd bring it back so it sticks without you trying. When someone friendly walks past your table, here comes ${g} again, right when you need it.`,
          crisp: (g) => `Remember our opener from a minute ago? Let's bring ${g} right back so it feels familiar.`,
          brief: () => `Bringing back that first greeting -- notice how much easier it hits now.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `See how that popped right back into focus? Now let's revisit asking for ${g}, pairing it smoothly so you feel completely comfortable using it in real life.`;
            return `Notice how much friendlier your ear already is to these sounds? Let's bring back ${g} at the counter, nice and unhurried, so it starts feeling like yours.`;
          },
          crisp: (g) => `Let's bring back ${g} -- see how much smoother it lands on the second pass.`,
          brief: () => `Back to the counter move, feeling way more natural now.`,
        },
        {
          role: "polite", partner: "react", pairAtZero: false,
          rich: (g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Stay with me here -- let's pair that moment with ${g} again. Even if it felt fuzzy the first time, watch how your brain starts recognizing the shape of it right away.`;
            if (fl === "reassure") return `Let's bring back that easygoing ${g} too. No pressure to chase every sound -- just feel the calm, friendly mood behind it.`;
            return `They set down a little extra napkin and a smile, and without even thinking, ${g} is already sitting on the tip of your tongue. Hear how warm it comes out now.`;
          },
          crisp: (g) => `Right on cue, ${g} slides back in -- hear how comfortable that feels now.`,
          brief: () => `That warm courtesy coming right back without effort.`,
        },
        {
          role: "react", partner: "flow", pairAtZero: true,
          rich: (g) => `How are you feeling so far? Still with me? Good. Imagine we're trading an easy laugh across the little table, and you jump in naturally with ${g}. Listen to how smoothly the pieces start connecting.`,
          crisp: (g) => `Still with me? Hear how cleanly ${g} connects into the flow now.`,
          brief: () => `Putting the pieces together naturally at the table.`,
        },
        {
          role: "flow", partner: null, pairAtZero: false,
          rich: (g) => `This is the sweet spot where you stop translating in your head and just ride the rhythm. Let yourself lean back and hear ${g} float by like an old friend.`,
          crisp: (g) => `Don't translate -- just let ${g} float right into your ear.`,
          brief: () => `Just ride the rhythm on this one.`,
        },
        {
          role: "order", partner: "react", pairAtZero: false,
          rich: (g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Let's test your ear gently -- no quiz, just a friendly echo. You're catching the server's eye for ${g} one more time. Notice how immediately you recognize it now.`;
            return `Let's try a gentle callback together. Picture waving kindly toward the counter for ${g} one more time -- I bet you already know what's coming before I even say it.`;
          },
          crisp: (g) => `Friendly callback -- catch how instantly you recognize ${g} now.`,
          brief: () => `One more easy pass at the counter.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (g) => `And right behind it, you already feel ${g} waiting to come out. That automatic little click you're feeling? That's real fluency starting to take root.`,
          crisp: (g) => `And right behind it, ${g} clicks into place on its own.`,
          brief: () => `Right on cue, warm and automatic.`,
        },
        {
          role: "greet", partner: "flow", pairAtZero: true,
          rich: (g) => `Pause and appreciate yourself for a second. Just a couple minutes ago these sounds were brand new, and now when you hear ${g}, you don't even flinch -- you just smile and understand.`,
          crisp: (g) => `Hear ${g} again now -- totally relaxed, zero hesitation.`,
          brief: () => `Familiar now -- let it ring out cleanly.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (g) => `Let's let ${g} sit in your ear one more time while the cafe hums softly around us. If you feel like mouthing it quietly under your breath, go for it -- and if you just want to listen, that's perfect too.`,
          crisp: (g) => `Mouth it along with me if you feel like it, or just soak in ${g}.`,
          brief: () => `Soak this one right in.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (g) => `Now here's the last piece I want to tuck into your pocket before we head out the door: an easy, warm send-off -- ${g}. Listen to how friendly it feels to leave on a good note.`,
          crisp: (g) => `One last warm piece before we step outside -- hear how natural ${g} sounds.`,
          brief: () => `Getting ready to head out on a warm note.`,
        },
        {
          role: "flow", partner: "polite", pairAtZero: true,
          rich: (g) => `Before we stand up, let's let ${g} loop back one calm final time alongside that courtesy we practiced. Listen to how they flow together like one smooth breath.`,
          crisp: (g) => `Let ${g} tie together with everything you just heard.`,
          brief: () => `Everything flowing together in one smooth breath.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (g) => `One last comfortable echo of ${g} as you gather your things by the counter -- notice how it doesn't feel foreign anymore, it just feels like part of the room.`,
          crisp: (g) => `One last relaxed echo of ${g} before we head for the door.`,
          brief: () => `One last calm echo before we step out.`,
        },
        {
          role: "react", partner: "polite", pairAtZero: true,
          rich: (g) => `You stayed right with me the whole way through. Hear ${g} shine back one more time, bright and effortless.`,
          crisp: (g) => `Hear ${g} shine back one more time -- you really got this.`,
          brief: () => `Effortless now -- hear it click.`,
        },
        {
          role: "bye", partner: "polite", pairAtZero: true,
          rich: (g) => `Push open that cafe door with me into the fresh air, give a warm little wave over your shoulder -- ${g} -- and let that melody stay with you.`,
          crisp: (g) => `Stepping out into the sun, give them an easy ${g}.`,
          brief: () => `A warm wave as we step back outside.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (g) => `Seriously, nice work just hanging out and letting your ear do the heavy lifting. One final warm ${g} for the road -- I'll be right here with you on the next stretch.`,
          crisp: (g) => `Great session with you -- one final ${g} for the road.`,
          brief: () => `One last warm sign-off for the road.`,
        },
      ],
    },

    // ========================================================================
    // SESSION 1: RAINY-DAY COUNTER & WARM PASTRIES
    // ========================================================================
    {
      id: "rainy-day-counter-with-you",
      name: "Rainy-Day Counter Warmth",
      subtitle: "Ducking out of the rain together -- calm check-ins & cozy repetition",
      trackTitle: (label) => `Rainy-Day Counter Warmth in ${label}`,
      beats: [
        {
          role: "greet", partner: null, pairAtZero: false,
          rich: (g) => `Hey, come duck out of the drizzle with me for a few minutes. Shake off your umbrella, step into a warm little bakery that smells like butter and cinnamon, and start with an easy ${g}. Just listen first -- I've got you.`,
          crisp: (g) => `Step out of the rain with me -- let's open warmly with ${g}.`,
          brief: () => `Out of the rain and right into a warm greeting.`,
        },
        {
          role: "greet", partner: "polite", pairAtZero: false,
          rich: (g) => `Hear how cozy that sounded? Never rush yourself when a sound is new. Let's give ${g} a second gentle turn as the baker looks up from the warm trays and smiles right at you.`,
          crisp: (g) => `Let ${g} land one more time while the baker smiles across the glass.`,
          brief: () => `One more cozy pass at that greeting.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: false,
          rich: (g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Now imagine you've warmed up completely and you're ready to settle up at the glass counter -- ${g}. Hear how polite and natural that sounds without any stiffness.`;
            return `Warm steam fogs up the front window while you point toward something delicious behind the glass -- ${g}. Just let your ear catch the cadence, zero pressure to memorize.`;
          },
          crisp: (g) => `At the warm bakery glass, hear how easily ${g} comes out.`,
          brief: () => `Right at the glass counter with an easy ask.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Now whenever you want to squeeze past someone by the umbrella stand or get the baker's eye gently, you've got ${g}. Hear how soft and considerate that sounds.`;
            if (fl === "reassure") return `Someone accidentally drips a tiny bit of rainwater by your shoes and looks sorry -- you just smile and wave it off with ${g}. Feel how relaxed that is.`;
            return `They hand you a warm paper bag across the counter, and you answer right back with ${g}. Let that friendly little rhythm sink in.`;
          },
          crisp: (g) => `Listen to how warm and genuine ${g} sounds across the counter.`,
          brief: () => `Warm courtesy right across the counter.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (g) => `Take a beat with me -- does that feel clear so far? Good. Imagine taking a bite of something still warm from the oven while rain taps the glass outside, and saying ${g}. Hear how alive that feels.`,
          crisp: (g) => `Warm bite, soft rain outside -- hear how naturally ${g} bursts out.`,
          brief: () => `A happy little reaction while the rain taps the glass.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: false,
          rich: (g) => `There's zero hurry on a rainy afternoon. Lean against the window sill with me, watch the umbrellas drift by, and let ${g} set the calm pace of the whole room.`,
          crisp: (g) => `Watch the rain with me and let ${g} slow the afternoon down.`,
          brief: () => `Slowing the whole rainy afternoon down.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: true,
          rich: (g) => `Quick friendly callback for you -- remember what we said when we shook off our umbrellas at the door? Here comes ${g} again as a neighbor slips inside from the rain. Notice how your ear catches it faster already.`,
          crisp: (g) => `Bringing back ${g} from a minute ago -- hear how quick your ear is now.`,
          brief: () => `That doorway greeting clicking right back in.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Let's circle back to ${g} too, so it feels totally second-nature whenever you're ready to wrap up at a counter.`;
            return `Smell that fresh tray coming out from the back? Let's bring ${g} back gently so your ear locks in the rhythm without trying.`;
          },
          crisp: (g) => `Let's bring ${g} back one more time while everything is still warm.`,
          brief: () => `Revisiting that counter line smoothly.`,
        },
        {
          role: "polite", partner: "react", pairAtZero: false,
          rich: (g) => `Even if your mind wandered for a second -- totally fine, that's what passive listening is for -- I'm bringing ${g} right back into focus for you right here.`,
          crisp: (g) => `Right back into focus -- hear how comfortably ${g} lands now.`,
          brief: () => `Warm and clear right back into focus.`,
        },
        {
          role: "react", partner: "flow", pairAtZero: true,
          rich: (g) => `Stay with me here -- listen to how smoothly ${g} pairs with the easy flow we just heard. You're starting to hear full little moments instead of isolated pieces.`,
          crisp: (g) => `Hear how ${g} links right into the conversation now.`,
          brief: () => `Linking smoothly into a real moment.`,
        },
        {
          role: "flow", partner: null, pairAtZero: false,
          rich: (g) => `Let's just let ${g} breathe for a second while the rain softens outside. No test, no rush -- just comfort and familiarity building quietly underneath.`,
          crisp: (g) => `No rush at all -- let ${g} breathe for a beat.`,
          brief: () => `Letting this one breathe calmly.`,
        },
        {
          role: "order", partner: "react", pairAtZero: false,
          rich: (g) => `Notice how when ${g} comes around this time, you don't have to stop and decode it? You just feel what it means right away. Listen.`,
          crisp: (g) => `Listen -- you'll feel ${g} right away without decoding.`,
          brief: () => `Feeling the meaning straight away.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (g) => `And right alongside it, let's bring back that warm touch -- ${g}. That quiet little nod in your head tells you it's already sticking.`,
          crisp: (g) => `Right alongside it, settling right in -- ${g}.`,
          brief: () => `Settling right into your ear.`,
        },
        {
          role: "greet", partner: "polite", pairAtZero: true,
          rich: (g) => `Let's weave our warm opener ${g} back into the mix one more time while the sky starts brightening outside the window.`,
          crisp: (g) => `Weaving ${g} back in as the rain eases up.`,
          brief: () => `Weaving that opener smoothly back in.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (g) => `Sun's actually peeking through the clouds now! Hear ${g} ring out with that bright, easy energy.`,
          crisp: (g) => `Clouds breaking outside -- hear ${g} land nice and bright.`,
          brief: () => `Bright and effortless now.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (g) => `Before we fold up our umbrellas and head back onto the shiny sidewalk, let's add a friendly send-off -- ${g}. Hear how gently it wraps up the visit.`,
          crisp: (g) => `Ready to head out -- here's your warm send-off, ${g}.`,
          brief: () => `Wrapping up with a warm send-off.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: true,
          rich: (g) => `Let's give ${g} one more relaxed spin as we gather our things -- listen to how natural your ear makes it sound now.`,
          crisp: (g) => `One more relaxed spin with ${g} as we get ready to go.`,
          brief: () => `One more smooth spin together.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (g) => `One last cozy echo of ${g} by the glass counter before we push the door open.`,
          crisp: (g) => `One last echo of ${g} by the counter.`,
          brief: () => `One last cozy echo at the counter.`,
        },
        {
          role: "polite", partner: "react", pairAtZero: true,
          rich: (g) => `You made it feel effortless. Let ${g} shine back one more time with a genuine smile.`,
          crisp: (g) => `Let ${g} shine back one more time.`,
          brief: () => `Warm smile, effortless rhythm.`,
        },
        {
          role: "bye", partner: "polite", pairAtZero: true,
          rich: (g) => `Step out onto the fresh, rain-washed street with me and toss a warm ${g} over your shoulder.`,
          crisp: (g) => `Out onto the fresh street with an easy ${g}.`,
          brief: () => `Stepping back out with a friendly wave.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (g) => `That felt really good, didn't it? Keep that calm feeling -- one final ${g} from me, and we'll keep building gently together.`,
          crisp: (g) => `Really nice work -- one final ${g} for now.`,
          brief: () => `One last warm goodbye for now.`,
        },
      ],
    },

    // ========================================================================
    // SESSION 2: EASYGOING TABLE CATCH-UP
    // ========================================================================
    {
      id: "easygoing-table-with-you",
      name: "Easygoing Table Catch-Up",
      subtitle: "Sitting across from a friend -- natural reactions & relaxed back-and-forth",
      trackTitle: (label) => `Easygoing Table Catch-Up in ${label}`,
      beats: [
        {
          role: "greet", partner: null, pairAtZero: false,
          rich: (g) => `Pull up a chair across from me for a few minutes. Picture a sunny afternoon table, no agenda at all, just catching up with a good friend. You start right off with ${g} -- listen to how warm and genuine that sounds.`,
          crisp: (g) => `Pull up a chair with me -- let's kick off our catch-up with ${g}.`,
          brief: () => `Pulling up a chair with a warm hello.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: false,
          rich: (g) => `Take your time with it -- I'm never going to race past you. Hear ${g} one more time, letting the friendliness of it sink right in.`,
          crisp: (g) => `Hear ${g} again, nice and unhurried across the table.`,
          brief: () => `Letting that friendly opener land again.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: false,
          rich: (g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Whenever we're ready to wrap up a long lunch, you'll love having ${g} ready without overthinking it. Listen to how smoothly it glides out.`;
            return `A server swings by our sunny table, and you lean back casually to ask for ${g}. Notice how relaxed the rhythm is -- nothing stiff or textbook about it.`;
          },
          crisp: (g) => `When the server swings by our table, hear how smoothly ${g} comes out.`,
          brief: () => `Ordering casually right from the table.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Here's a handy little phrase to keep right at your fingertips whenever you want to chime in politely -- ${g}. Hear how gentle it sounds.`;
            if (fl === "reassure") return `If someone worries they kept you waiting, you just grin and brush it off with ${g}. Listen to how warm and easygoing that feels.`;
            return `They drop off fresh glasses and plates on the table, and you look up with ${g}. Hear how much kindness fits into just a second of speech.`;
          },
          crisp: (g) => `Looking up with an easy smile, hear ${g} land warmly.`,
          brief: () => `An easy, warm word across the table.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (g) => `Now this is one of my favorites for you, because you'll use it constantly when a friend tells you something good -- ${g}. Let that energy sink right in.`,
          crisp: (g) => `You'll use this one constantly -- hear how lively ${g} sounds.`,
          brief: () => `Jumping in with a natural reaction.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: false,
          rich: (g) => `Check in with yourself -- notice how much calmer it feels when we just sit inside the conversation together? Here's ${g} to keep the chat rolling without any rush.`,
          crisp: (g) => `Keeping our afternoon chat rolling smoothly with ${g}.`,
          brief: () => `Keeping the conversation rolling effortlessly.`,
        },
        {
          role: "greet", partner: "polite", pairAtZero: true,
          rich: (g) => `Let's circle back gently to where we started when you first sat down -- ${g}. See if your ear lights up a little faster this time.`,
          crisp: (g) => `Circling back to ${g} -- notice how fast it clicks now.`,
          brief: () => `Circling right back to our opener.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (g) => `And let's revisit ${g} at the table too. Don't stress if any piece still feels fresh -- every calm pass builds the groove deeper for you.`,
          crisp: (g) => `Bringing ${g} back for another easy pass at the table.`,
          brief: () => `Another smooth pass at the table.`,
        },
        {
          role: "polite", partner: "react", pairAtZero: false,
          rich: (g) => `Right alongside that, let ${g} slide back in effortlessly. You're hearing how real people actually talk, not a list of flashcards.`,
          crisp: (g) => `Let ${g} slide right back in -- completely natural.`,
          brief: () => `Sliding right back in naturally.`,
        },
        {
          role: "react", partner: "flow", pairAtZero: true,
          rich: (g) => `Imagine me nodding across the table at a funny story you just told, and jumping in with ${g}. Feel how alive the back-and-forth is getting.`,
          crisp: (g) => `Trading laughs across the table with ${g}.`,
          brief: () => `Easy back-and-forth across the table.`,
        },
        {
          role: "flow", partner: null, pairAtZero: false,
          rich: (g) => `Let's linger here for a breath and just let ${g} marinate. You don't have to force a single thing -- your ear is quietly absorbing all of it.`,
          crisp: (g) => `Let ${g} marinate for a beat -- zero effort needed.`,
          brief: () => `Letting this phrase sit and marinate.`,
        },
        {
          role: "order", partner: "react", pairAtZero: false,
          rich: (g) => `Here comes ${g} one more time in the afternoon sun. Bet you felt the meaning before you even thought about it.`,
          crisp: (g) => `Here comes ${g} again -- straight to meaning.`,
          brief: () => `Straight to meaning on this pass.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (g) => `And ${g} right behind it, smooth as anything. You're really finding the rhythm now.`,
          crisp: (g) => `And ${g} right behind it -- smooth and easy.`,
          brief: () => `Smooth and easy right behind it.`,
        },
        {
          role: "greet", partner: "flow", pairAtZero: true,
          rich: (g) => `One more warm wave of ${g} as the afternoon light stretches across our table.`,
          crisp: (g) => `One more warm echo of ${g} in the afternoon light.`,
          brief: () => `Warm echo in the afternoon sun.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (g) => `Say it silently in your head if you want, or just smile and let ${g} wash over you one more time.`,
          crisp: (g) => `Let ${g} wash right over you one more time.`,
          brief: () => `Letting that reaction sink right in.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (g) => `Time flies when you're actually enjoying the sound of a language, right? Let's fold in a warm wrap-up for when we stand up -- ${g}.`,
          crisp: (g) => `Getting ready to stand up -- hear how warm ${g} feels.`,
          brief: () => `Warm wrap-up as we stand up.`,
        },
        {
          role: "flow", partner: "polite", pairAtZero: true,
          rich: (g) => `Before we leave the table, let's hear ${g} tie together with that warm courtesy we kept returning to.`,
          crisp: (g) => `Hear ${g} tie everything together cleanly.`,
          brief: () => `Tying everything together cleanly.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (g) => `One last effortless pass on ${g} -- listen to how familiar it feels now compared to five minutes ago.`,
          crisp: (g) => `One last effortless pass on ${g}.`,
          brief: () => `Totally familiar now.`,
        },
        {
          role: "react", partner: "polite", pairAtZero: true,
          rich: (g) => `You stayed right in the pocket with me. Let ${g} come through one more time, bright and clear.`,
          crisp: (g) => `Bright and clear -- hear ${g} one more time.`,
          brief: () => `Bright and clear right in the pocket.`,
        },
        {
          role: "bye", partner: "polite", pairAtZero: true,
          rich: (g) => `Push your chair back with me, give a warm grin, and leave them with ${g}.`,
          crisp: (g) => `Pushing back our chairs with a warm ${g}.`,
          brief: () => `A warm send-off from the table.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (g) => `Awesome hanging out with you -- seriously, you're building real ears for this. One final ${g} until our next walk.`,
          crisp: (g) => `Loved sitting with you -- one final ${g} for now.`,
          brief: () => `One final warm goodbye.`,
        },
      ],
    },

    // ========================================================================
    // SESSION 3: GOLDEN-HOUR STROLL & QUICK STOPS
    // ========================================================================
    {
      id: "golden-hour-stroll-with-you",
      name: "Golden-Hour Stroll Together",
      subtitle: "Evening neighborhood walk -- friendly stops, calm cadence & real comfort",
      trackTitle: (label) => `Golden-Hour Stroll in ${label}`,
      beats: [
        {
          role: "greet", partner: null, pairAtZero: false,
          rich: (g) => `Hey, come take an easy golden-hour stroll with me. Warm streetlights are just clicking on, the breeze feels good, and as we step into a little neighborhood shop, you open gently with ${g}. Just listen and soak it in.`,
          crisp: (g) => `Walk down the evening block with me -- first up, an easy ${g} at the door.`,
          brief: () => `Golden-hour walk -- opening warmly at the door.`,
        },
        {
          role: "greet", partner: "polite", pairAtZero: false,
          rich: (g) => `Hear how calm that feels in the evening air? Let's let ${g} land a second time -- no hurry at all, I just want it to feel comfortable in your ear.`,
          crisp: (g) => `Let ${g} land a second time, nice and relaxed.`,
          brief: () => `Letting that evening greeting settle.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: false,
          rich: (g) => {
            const fl = orderFlavor(g);
            if (fl === "bill") return `Now imagine wrapping up at a little neighborhood spot before heading home, calmly asking for ${g}. Listen to how natural and unhurried that sounds.`;
            return `You spot something great behind the evening counter and ask smoothly for ${g}. Just ride the sound of it with me -- zero stress.`;
          },
          crisp: (g) => `Right at the evening counter, hear how smoothly ${g} rolls out.`,
          brief: () => `Smooth and relaxed at the evening counter.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (g) => {
            const fl = politeFlavor(g);
            if (fl === "excuse") return `Whenever the sidewalk or counter gets lively, you've got ${g} to glide right through with a smile. Listen to how warm that is.`;
            if (fl === "reassure") return `If the shopkeeper apologizes for a tiny delay, you smile right back with ${g} -- instantly putting everyone at ease.`;
            return `They hand everything over with a friendly nod, and you send ${g} right back. Hear how good it feels to say it warmly.`;
          },
          crisp: (g) => `Sending ${g} right back with a friendly evening nod.`,
          brief: () => `Warm courtesy right back to them.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (g) => `Check in with me -- how's the pace feeling? Comfortable? Good. As we step back onto the lively block, let's drop in an easy reaction you'll love using -- ${g}.`,
          crisp: (g) => `Easy pace -- hear how good ${g} feels out on the block.`,
          brief: () => `An easy reaction out on the evening block.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: false,
          rich: (g) => `No need to sprint home on a night like this. Let ${g} carry that calm, unhurried vibe while we stroll past the corner lights.`,
          crisp: (g) => `Strolling past the corner lights with ${g}.`,
          brief: () => `Calm, unhurried evening rhythm.`,
        },
        {
          role: "greet", partner: "react", pairAtZero: true,
          rich: (g) => `Friendly little memory spark for you -- remember how we greeted the shop a couple minutes back? Here comes ${g} again as we pass a familiar face on the corner.`,
          crisp: (g) => `Familiar face on the corner -- bringing ${g} right back.`,
          brief: () => `Bringing that greeting back on the corner.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (g) => `Let's pop into one more quick stop on the walk and let ${g} come back naturally. Hear how much lighter it feels the second time around.`,
          crisp: (g) => `One more quick stop -- hear how light ${g} feels now.`,
          brief: () => `One more smooth pass on the walk.`,
        },
        {
          role: "polite", partner: "react", pairAtZero: false,
          rich: (g) => `And right on cue, ${g} steps up without you even hunting for it. Notice how your ear is already anticipating the melody.`,
          crisp: (g) => `Right on cue, ${g} flows out on its own.`,
          brief: () => `Flowing out on its own now.`,
        },
        {
          role: "react", partner: "flow", pairAtZero: true,
          rich: (g) => `Stay with me as we put two moments together -- listen to ${g} blending smoothly into the evening conversation.`,
          crisp: (g) => `Blending ${g} smoothly into the evening flow.`,
          brief: () => `Blending two smooth moments together.`,
        },
        {
          role: "flow", partner: null, pairAtZero: false,
          rich: (g) => `Take a deep breath of cool evening air and just let ${g} sit softly in your head. That relaxed feeling is where real memory locks in.`,
          crisp: (g) => `Cool evening air -- let ${g} sit softly and lock in.`,
          brief: () => `Letting this one lock in softly.`,
        },
        {
          role: "order", partner: "react", pairAtZero: false,
          rich: (g) => `Here's ${g} circling back one more time. Notice how you didn't have to brace for it -- you just heard it and got it.`,
          crisp: (g) => `Circling back to ${g} -- you just hear it and get it.`,
          brief: () => `You hear it and get it right away.`,
        },
        {
          role: "polite", partner: null, pairAtZero: false,
          rich: (g) => `And ${g} right behind it, warm as a neighborhood smile.`,
          crisp: (g) => `And ${g} right behind it, warm and easy.`,
          brief: () => `Warm as a neighborhood smile.`,
        },
        {
          role: "greet", partner: "polite", pairAtZero: true,
          rich: (g) => `One more easy pass of ${g} as we turn onto our quiet home street.`,
          crisp: (g) => `Turning onto our quiet street with ${g}.`,
          brief: () => `One more easy pass on the way home.`,
        },
        {
          role: "react", partner: null, pairAtZero: false,
          rich: (g) => `Let ${g} echo softly one more time -- mouth it quietly if you like, or just enjoy hearing how familiar it's become.`,
          crisp: (g) => `Enjoy how familiar ${g} sounds now.`,
          brief: () => `Totally familiar in your ear now.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (g) => `We're almost back to the front steps, so let's bring in our warm closing phrase -- ${g}. Hear how gentle it feels at the end of a good evening.`,
          crisp: (g) => `Almost home -- hear how gentle ${g} feels at the end of the walk.`,
          brief: () => `A gentle closing phrase as we head home.`,
        },
        {
          role: "flow", partner: "react", pairAtZero: true,
          rich: (g) => `Let's let ${g} glide through one last time alongside everything we walked through tonight.`,
          crisp: (g) => `Letting ${g} glide through one last time tonight.`,
          brief: () => `Gliding smoothly together one last time.`,
        },
        {
          role: "order", partner: "polite", pairAtZero: true,
          rich: (g) => `One final cozy recall of ${g} -- notice how effortlessly it sits in your pocket now.`,
          crisp: (g) => `One final recall of ${g} -- sitting right in your pocket.`,
          brief: () => `Right in your pocket now.`,
        },
        {
          role: "polite", partner: "react", pairAtZero: true,
          rich: (g) => `You really showed up for yourself on this walk. Hear ${g} shine back one more time.`,
          crisp: (g) => `Hear ${g} shine back one more time.`,
          brief: () => `Warm and clear one last time.`,
        },
        {
          role: "bye", partner: "polite", pairAtZero: true,
          rich: (g) => `Give a relaxed wave down the block -- ${g} -- and take that calm confidence right inside with you.`,
          crisp: (g) => `A relaxed wave down the block -- ${g}.`,
          brief: () => `A relaxed wave down the block.`,
        },
        {
          role: "bye", partner: null, pairAtZero: false,
          rich: (g) => `Thanks for walking with me. Seriously, every minute like this counts -- one last warm ${g}, and I'll be right here whenever you're ready for the next one.`,
          crisp: (g) => `Thanks for walking with me -- one last warm ${g}.`,
          brief: () => `One last warm sign-off until next time.`,
        },
      ],
    },
  ];

  // ════════════════════════════════════════════════════════════════════════
  // TRUE 0-TO-HERO IMMERSION PROFILES (40-42 SPANS / ~3-3.5 MIN PER STAGE)
  // ════════════════════════════════════════════════════════════════════════

  function getStageProfile(band, stage) {
    const b = Math.max(0, Math.min(6, Number(band) || 0));
    const s = Math.max(0, Math.min(2, Number(stage) || 0));
    if (b === 0) {
      if (s === 0) return "p85"; // 85% Base / 15% Target
      if (s === 1) return "p70"; // 70% Base / 30% Target
      return "p55";              // 55% Base / 45% Target (NEVER 100% wall on Day 1!)
    }
    if (b === 1) {
      if (s === 0) return "p70"; // 70% Base / 30% Target
      if (s === 1) return "p50"; // 50% Base / 50% Target
      return "p35";              // 35% Base / 65% Target
    }
    if (b === 2) {
      if (s === 0) return "p55"; // 55% Base / 45% Target
      if (s === 1) return "p35"; // 35% Base / 65% Target
      return "p15";              // 15% Base / 85% Target
    }
    if (s === 0) return "p35";   // 35% Base / 65% Target
    if (s === 1) return "p15";   // 15% Base / 85% Target
    return "p0";                 // 0% Base / 100% Pure Target ONLY at B1+ Stage 2!
  }

  const PROFILE_CFG = {
    p85: {
      enBeats: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20], // 21 EN + 21 TG = 42
      extraTgBeats: [],
      enStyle: "rich",
      tgMode: "chunk",
    },
    p70: {
      enBeats: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20], // 21 EN + 21 TG = 42
      extraTgBeats: [],
      enStyle: "crisp",
      tgMode: "mid",
    },
    p55: {
      enBeats: [0,1,2,3,4,6,7,8,9,11,12,13,15,16,18,19,20],            // 17 EN + 25 TG = 42
      extraTgBeats: [5,10,14,17],
      enStyle: "crisp",
      tgMode: "line",
    },
    p50: {
      enBeats: [0,1,3,4,6,7,9,10,12,13,15,16,18,19,20],                // 15 EN + 27 TG = 42
      extraTgBeats: [2,5,8,11,14,17],
      enStyle: "crisp",
      tgMode: "line",
    },
    p35: {
      enBeats: [0,2,4,6,8,10,12,14,16,18,20],                          // 11 EN + 31 TG = 42
      extraTgBeats: [1,3,5,7,9,11,13,15,17,19],
      enStyle: "brief",
      tgMode: "duo",
      replyMode: "line",
    },
    p15: {
      enBeats: [0,3,7,11,15,18,20],                                    // 7 EN + 35 TG = 42
      extraTgBeats: [1,2,4,5,6,8,9,10,12,13,14,16,17,19],
      enStyle: "brief",
      tgMode: "duo",
      replyMode: "line",
    },
    p0: {
      enBeats: [],                                                     // 0 EN + 40 TG = 40
      extraTgBeats: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],
      enStyle: "brief",
      tgMode: "duo",
      replyMode: "line",
    },
  };

  function compileSingleStage(scene, lang, roleBound, band, stage) {
    const profileKey = getStageProfile(band, stage);
    const cfg = PROFILE_CFG[profileKey];
    const enSet = new Set(cfg.enBeats);
    const extraSet = new Set(cfg.extraTgBeats);
    const spans = [];
    let lastTgText = "";

    for (let i = 0; i < scene.beats.length; i++) {
      const beat = scene.beats[i];
      const useAltChunk = i % 2 === 1;
      const chunk = useAltChunk ? roleBound.alt[beat.role] : roleBound.primary[beat.role];
      const gloss = enGloss(chunk, stage === 1);

      if (enSet.has(i)) {
        const rawEn =
          cfg.enStyle === "rich"
            ? (i % 4 === 3 ? beat.crisp(gloss) : beat.rich(gloss))
            : cfg.enStyle === "crisp"
              ? (profileKey === "p55" && i % 3 === 2 ? beat.brief(gloss) : beat.crisp(gloss))
              : beat.brief(gloss);
        spans.push(["en", sanitizeEnglish(rawEn)]);
      }

      const beatTgMode = (profileKey === "p85" && i >= 12 && i % 2 === 0) ? "mid" : cfg.tgMode;
      let tgText = buildTargetUtterance(lang, roleBound, beat, beatTgMode, i + stage);
      if (tgText === lastTgText) {
        tgText = buildTargetUtterance(lang, roleBound, beat, beatTgMode === "chunk" ? "mid" : "duo", i + stage + 1);
      }
      spans.push([lang, tgText]);
      lastTgText = tgText;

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
      if (Number(startIdx) === 0) {
        return `Why ${pathTag}: Warm 1-on-1 Day-1 guide in ${label1} · ${fresh} fresh bedrock chunks`;
      }
      return `Why ${pathTag}: Personal ${tCode} guide in ${label1} · ${fresh} fresh chunks`;
    }

    const parts = [];
    if (skippedKnown > 0) parts.push(`Skipping ${skippedKnown} known`);
    if (reinforced > 0) parts.push(`reinforcing ${reinforced} learning`);
    if (fresh > 0) {
      parts.push(Number(startIdx) === 0 ? `${fresh} fresh Day-1 chunks` : `${fresh} fresh chunks`);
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

    // 3-Language (Second Target) mode requires Live AI (OpenRouter / OpenAI) --
    // static scaffold templates cannot deliver natural trilingual companion coaching.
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
        maxChunks: startIdx <= 1 ? 5 : 6,
        excludePhrases: trackOffset > 0 ? usedT1Phrases : null,
      });
      if (trackOffset === 0) primaryPick1 = pick1;
      for (const c of pick1.picked) usedT1Phrases.push(c.p);

      const roleBound1 = bindRoles(pick1.picked);
      const levels = {
        0: compileSingleStage(scene, lang, roleBound1, startIdx, 0),
        1: compileSingleStage(scene, lang, roleBound1, startIdx, 1),
        2: compileSingleStage(scene, lang, roleBound1, startIdx, 2),
      };
      const vocab = pick1.picked.map((c) => c.p).join(" · ");
      tracks.push({
        id: `${chapterNum}-${trackOffset + 1}`,
        title: scene.trackTitle(langLabel),
        focus: `With you: ${vocab}`,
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
      ? `First Walk Together in ${langLabel}`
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
