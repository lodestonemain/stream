// Language Stream — Skeleton Key Lightweight JSON Framework (v33)
// Zero-dependency browser/Node UMD module exporting:
//   window.LS_SKELETON_KEY = {
//     SCHEMA_VERSION, normKey, normPhraseKey,
//     createEmptyUserFile, ensureLangProfile, migrateFromLegacy,
//     syncUserFileWithHeardConcepts, checkpointStream, recordExposure,
//     advanceLevel, buildAiPromptSlice, applyTurnResult, turnsToSpans,
//     composeEyesFreeTurn,
//     pickChunksForUser, pickThemeForSession, pickKnownOpenerPhrases,
//     formatMomentPhrase, SCENES
//   }
//
// Design Principles (v33 — Eyes-Free Single-Stream Companion):
//   1. ONE LIGHTWEIGHT USER JSON FILE ("skeleton-key/v1"):
//      Stores continuous level (0.0..5.0), per-phrase vocab mastery, and live stream
//      working memory (activeFocus, threadSummary, interruptedAt, stepInArc,
//      recentTopics, recentOpeners) so audio can advance, pause/interrupt, and resume
//      in the exact same conceptual neighborhood.
//   2. UNHURRIED EYES-FREE PACING (2-3 CONCEPTS MAX AT BAND 0 & 1):
//      Never rips through 5 disconnected words in 30 seconds. Pairs 2-3 semantically
//      connected concepts with genuine breathing room (slow intro, pauseAfter,
//      thinkBefore recall silence) and casual ear/usage intuition (chunk.hook).
//   3. ZERO WORD-SOUP CHAINING:
//      Every target utterance is either (a) one clean standalone phrase, (b) a verified
//      grammatically natural combination (checked via combo metadata or safe pair rules),
//      or (c) an authentic full native .line sentence (Band 2 & 3+).
//   4. STRICT INHERITED INVARIANTS:
//      - Zero foreign words inside "en" spans (pure ASCII English).
//      - Zero unexplained target words at Band 0 & Band 1 across all 18 languages.
//      - Monotonic immersion curve: Band 0 (15-32%) -> Band 1 (28-46%) -> Band 2 (45-64%) -> Band 3+ (72-92%).
//      - Rotating idiomatic target-first openers (never locks tranqui, never comma-smashes nouns).
//      - Canonical NFD accent-stripped Vocab Firewall supporting both "|" and "::" keys.

(function (root) {
  "use strict";

  const SCHEMA_VERSION = "skeleton-key/v1";
  const ARC_STEPS = ["anchor", "deepen", "combine", "advance"];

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
  // PURE ASCII, CANONICAL NORMALIZATION & SCRIPT UTILITIES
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
      .replace(/\bfor\s+to\s+([a-z])/gi, "to $1")
      .replace(/\bonto\s+to\s+([a-z])/gi, "onto $1")
      .replace(/\bhearing\s+to\s+([a-z])/gi, "hearing how to $1")
      .replace(/\s+([,.;:!?])/g, "$1")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  // Canonical Unicode NFD -> strip diacritics -> NFC -> lowercase -> strip punctuation -> collapse whitespace -> trim
  function normKey(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .normalize("NFC")
      .toLowerCase()
      .replace(/[—–\-]+/g, " ")
      .replace(/[¿¡?!.,;:'"“”‘’«»()…。？！，、；：،।؟]+/gu, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normStrictChars(str) {
    return String(str || "").toLowerCase().replace(/[\p{P}\p{S}\s]+/gu, "");
  }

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
    const phrase = String(val.phrase || val.p || keyPhrase || "").trim();
    if (!cLang || !phrase) return null;
    return { lang: cLang, phrase };
  }

  function preferRichPhrase(a, b) {
    const sa = String(a || "").trim();
    const sb = String(b || "").trim();
    if (!sa) return sb;
    if (!sb) return sa;
    const aHasAccent = /[^\x00-\x7F]/.test(sa);
    const bHasAccent = /[^\x00-\x7F]/.test(sb);
    if (bHasAccent && !aHasAccent) return sb;
    if (aHasAccent && !bHasAccent) return sa;
    return sb.length > sa.length ? sb : sa;
  }

  function preferRichMeaning(a, b) {
    const sa = sanitizeEnglish(a || "");
    const sb = sanitizeEnglish(b || "");
    const isGeneric = (s) => !s || s === "everyday phrase" || s === "that phrase";
    if (isGeneric(sa) && !isGeneric(sb)) return sb;
    if (!isGeneric(sa) && isGeneric(sb)) return sa;
    return sb.length > sa.length ? sb : sa;
  }

  function toTimestampMs(v) {
    if (typeof v === "number" && Number.isFinite(v) && v > 0) return Math.floor(v);
    if (typeof v === "string" && v.trim()) {
      const asNum = Number(v);
      if (Number.isFinite(asNum) && asNum > 1000000000) return Math.floor(asNum);
      const parsed = Date.parse(v);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
    return 0;
  }

  function toIsoString(v) {
    const ms = toTimestampMs(v);
    return ms > 0 ? new Date(ms).toISOString() : null;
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
    const trimmed = String(raw || "").trim();
    if (!trimmed) return "";
    if (isSpanish(lang) && /\?$/.test(trimmed) && !/^¿/.test(trimmed)) {
      return `¿${capFirstTarget(lang, trimmed)}`;
    }
    return ensureSentencePunct(lang, capFirstTarget(lang, trimmed));
  }

  function rotateArray(arr, offset) {
    if (!Array.isArray(arr) || !arr.length) return [];
    const shift = ((offset % arr.length) + arr.length) % arr.length;
    if (shift === 0) return arr.slice();
    return arr.slice(shift).concat(arr.slice(0, shift));
  }

  function sanitizeCompanionTip(rawTip) {
    const s = sanitizeEnglish(rawTip || "");
    if (!s) return "";
    if (/\b(grammar|textbook|conjugat)/i.test(s)) return "";
    if (/quick\s+little\s+(grammar|pattern)/i.test(s)) return "";
    return s;
  }

  // ════════════════════════════════════════════════════════════════════════
  // LEXICON & THEMES DATABASE ACCESS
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

  function hasDistinctLine(c) {
    if (!c || !c.line || !c.p) return false;
    return normKey(c.line) !== normKey(c.p) && String(c.line).trim().length > String(c.p).trim().length + 2;
  }

  // ════════════════════════════════════════════════════════════════════════
  // SKELETON KEY USER FILE PRIMITIVES (SCHEMA v1)
  // ════════════════════════════════════════════════════════════════════════

  function createEmptyLangProfile() {
    return {
      level: 0.0,
      band: 0,
      pace: "unhurried",
      minutes: 0,
      vocab: {},
      stream: {
        sessionSeq: 0,
        threadSummary: "",
        activeFocus: [],
        lastSpokenSnippet: "",
        interruptedAt: null,
        elapsedSec: 0,
        stepInArc: "anchor",
        recentTopics: [],
        recentOpeners: [],
      },
    };
  }

  function createEmptyUserFile(userId) {
    return {
      schema: SCHEMA_VERSION,
      userId: String(userId || "local").trim() || "local",
      updatedAt: new Date().toISOString(),
      languages: {},
    };
  }

  function ensureLangProfile(userFile, lang) {
    const target = (userFile && typeof userFile === "object") ? userFile : createEmptyUserFile("local");
    if (!target.schema) target.schema = SCHEMA_VERSION;
    if (!target.userId) target.userId = "local";
    if (!target.updatedAt) target.updatedAt = new Date().toISOString();
    if (!target.languages || typeof target.languages !== "object") target.languages = {};
    const code = String(lang || "es-AR").trim() || "es-AR";
    let p = target.languages[code];
    if (!p || typeof p !== "object") {
      p = createEmptyLangProfile();
      target.languages[code] = p;
    }
    const rawLevel = Number(p.level);
    p.level = Number.isFinite(rawLevel) ? Math.max(0, Math.min(5, Math.round(rawLevel * 1000) / 1000)) : 0.0;
    p.band = Math.min(3, Math.max(0, Math.floor(p.level)));
    if (!p.pace || typeof p.pace !== "string") p.pace = "unhurried";
    p.minutes = Number.isFinite(Number(p.minutes)) ? Math.max(0, Number(p.minutes)) : 0;
    if (!p.vocab || typeof p.vocab !== "object") p.vocab = {};
    if (!p.stream || typeof p.stream !== "object") p.stream = createEmptyLangProfile().stream;
    const st = p.stream;
    st.sessionSeq = Number.isFinite(Number(st.sessionSeq)) ? Math.max(0, Math.floor(Number(st.sessionSeq))) : 0;
    if (typeof st.threadSummary !== "string") st.threadSummary = "";
    if (!Array.isArray(st.activeFocus)) st.activeFocus = [];
    if (typeof st.lastSpokenSnippet !== "string") st.lastSpokenSnippet = "";
    if (st.interruptedAt !== null && typeof st.interruptedAt !== "string") {
      st.interruptedAt = toIsoString(st.interruptedAt);
    }
    st.elapsedSec = Number.isFinite(Number(st.elapsedSec)) ? Math.max(0, Number(st.elapsedSec)) : 0;
    if (!ARC_STEPS.includes(st.stepInArc)) st.stepInArc = "anchor";
    if (!Array.isArray(st.recentTopics)) st.recentTopics = [];
    if (!Array.isArray(st.recentOpeners)) st.recentOpeners = [];
    return p;
  }

  function extractFocusPhrase(item) {
    if (!item) return "";
    if (typeof item === "string") return item.trim();
    if (typeof item === "object") return String(item.p || item.phrase || "").trim();
    return "";
  }

  function computeConfidence(state, exposures, needsReview, prevConf) {
    const base = Number.isFinite(Number(prevConf)) ? Number(prevConf) : 0;
    if (state === "known") {
      const target = Math.min(1.0, 0.85 + Math.min(0.15, Math.max(0, exposures - 3) * 0.05));
      return Math.round(Math.max(base, target) * 100) / 100;
    }
    if (needsReview) {
      return Math.round(Math.max(0.15, Math.min(0.55, (base || 0.4) - 0.15)) * 100) / 100;
    }
    if (state === "active") {
      const target = Math.min(0.82, 0.25 + Math.max(1, exposures) * 0.22);
      return Math.round(Math.max(base, target) * 100) / 100;
    }
    return Math.round(Math.max(0, Math.min(1, base)) * 100) / 100;
  }

  function recordExposure(userFile, lang, entry) {
    const prof = ensureLangProfile(userFile, lang);
    const e = entry || {};
    const phrase = String(e.p || e.phrase || "").trim();
    const nk = normKey(phrase);
    if (!nk) return null;

    const prev = prof.vocab[nk] || null;
    const nowIso = new Date().toISOString();
    const nowMs = Date.now();
    const inc = e.increment === undefined ? 1 : Number(e.increment);
    const safeInc = Number.isFinite(inc) ? inc : 0;
    const exposures = Math.max(0, Math.floor((prev ? Number(prev.exposures || 0) : 0) + safeInc));

    const prevKnown = Boolean(prev && prev.state === "known");
    const reqStatus = String(e.status || "").toLowerCase();
    let needsReview = prev ? Boolean(prev.needsReview) : false;
    if (e.needsReview === true) needsReview = true;
    else if (e.needsReview === false) needsReview = false;
    if (reqStatus === "known") needsReview = false;

    // Sticky known: never downgrade an already-known phrase
    let state = "new";
    if (prevKnown || reqStatus === "known") {
      state = "known";
    } else if (exposures >= 3 && !needsReview) {
      state = "known";
    } else if (exposures >= 1 || reqStatus === "active" || reqStatus === "learning" || (prev && prev.state === "active")) {
      state = "active";
    }

    const statusChanged = !prev || prev.state !== state;
    const prevTs = prev ? toTimestampMs(prev.statusUpdatedAt) : 0;
    const statusUpdatedAt = statusChanged ? nowMs : (prevTs || nowMs);

    const rec = {
      p: preferRichPhrase(prev && prev.p, phrase),
      m: preferRichMeaning(prev && prev.m, e.m || e.meaning || ""),
      state,
      exposures,
      confidence: computeConfidence(state, exposures, needsReview, prev && prev.confidence),
      needsReview,
      lastSeen: nowIso,
      statusUpdatedAt,
    };
    prof.vocab[nk] = rec;
    if (userFile && typeof userFile === "object") userFile.updatedAt = nowIso;
    return rec;
  }

  function syncUserFileWithHeardConcepts(userFile, heardConcepts) {
    const uf = (userFile && typeof userFile === "object") ? userFile : createEmptyUserFile("local");
    const hc = (heardConcepts && typeof heardConcepts === "object") ? heardConcepts : null;
    const nowIso = new Date().toISOString();

    // Index existing keys in heardConcepts by lang|normKey for clean bidirectional write-back
    const hcKeyIndex = new Map();

    // Pass 1: Merge heardConcepts -> userFile.languages[lang].vocab
    if (hc) {
      for (const [rawKey, val] of Object.entries(hc)) {
        const parsed = parseConceptEntry(rawKey, val);
        if (!parsed) continue;
        const nk = normKey(parsed.phrase);
        if (!nk) continue;
        const idxKey = `${parsed.lang}|${nk}`;
        if (!hcKeyIndex.has(idxKey)) hcKeyIndex.set(idxKey, []);
        hcKeyIndex.get(idxKey).push(rawKey);

        const prof = ensureLangProfile(uf, parsed.lang);
        const prev = prof.vocab[nk] || null;
        const incCount = Math.max(0, Math.floor(Number(val.count || 0)));
        const prevCount = prev ? Math.max(0, Math.floor(Number(prev.exposures || 0))) : 0;
        const exposures = Math.max(prevCount, incCount);

        const incStatus = String(val.status || "").toLowerCase();
        const prevKnown = Boolean(prev && prev.state === "known");
        const incKnown = incStatus === "known";
        const needsReview = prevKnown || incKnown ? false : Boolean(prev && prev.needsReview);

        // Sticky known (never downgrade!) and auto-promote >= 3 exposures if not flagged needsReview
        let state = "new";
        if (prevKnown || incKnown) {
          state = "known";
        } else if (exposures >= 3 && !needsReview) {
          state = "known";
        } else if (exposures >= 1 || incStatus === "learning" || incStatus === "active" || (prev && prev.state === "active")) {
          state = "active";
        }

        const prevTs = prev ? toTimestampMs(prev.statusUpdatedAt) : 0;
        const incTs = toTimestampMs(val.statusUpdatedAt);
        const statusUpdatedAt = Math.max(prevTs, incTs) || Date.now();

        const prevSeenMs = prev ? toTimestampMs(prev.lastSeen) : 0;
        const incSeenMs = Math.max(toTimestampMs(val.lastHeard), toTimestampMs(val.lastSeen));
        const lastSeen = Math.max(prevSeenMs, incSeenMs) > 0
          ? new Date(Math.max(prevSeenMs, incSeenMs)).toISOString()
          : (prev && prev.lastSeen) || nowIso;

        prof.vocab[nk] = {
          p: preferRichPhrase(prev && prev.p, parsed.phrase),
          m: preferRichMeaning(prev && prev.m, val.meaning || val.m || ""),
          state,
          exposures,
          confidence: computeConfidence(state, exposures, needsReview, prev && prev.confidence),
          needsReview,
          lastSeen,
          statusUpdatedAt,
        };
      }
    }

    // Pass 2: Merge userFile.languages[lang].vocab -> heardConcepts (preserving legacy compatibility!)
    if (hc && uf.languages && typeof uf.languages === "object") {
      for (const [lang, prof] of Object.entries(uf.languages)) {
        if (!prof || !prof.vocab || typeof prof.vocab !== "object") continue;
        for (const [nk, rec] of Object.entries(prof.vocab)) {
          if (!rec || !rec.p) continue;
          const idxKey = `${lang}|${nk}`;
          const existingKeys = hcKeyIndex.get(idxKey) || [];
          const targetKey = existingKeys.includes(idxKey) ? idxKey : (existingKeys[0] || idxKey);
          const cur = hc[targetKey] && typeof hc[targetKey] === "object" ? hc[targetKey] : {};

          const mergedCount = Math.max(Number(cur.count || 0), Number(rec.exposures || 0));
          const mergedStatus = (cur.status === "known" || rec.state === "known") ? "known" : "learning";
          const mergedMeaning = preferRichMeaning(cur.meaning, rec.m);
          const mergedTs = Math.max(toTimestampMs(cur.statusUpdatedAt), toTimestampMs(rec.statusUpdatedAt));

          hc[targetKey] = {
            ...cur,
            lang,
            phrase: preferRichPhrase(cur.phrase, rec.p),
            meaning: mergedMeaning || cur.meaning || "",
            count: mergedCount,
            status: mergedStatus,
            ...(mergedTs ? { statusUpdatedAt: mergedTs } : {}),
            ...(rec.lastSeen ? { lastHeard: rec.lastSeen } : {}),
          };
        }
      }
    }

    uf.updatedAt = nowIso;
    return { userFile: uf, heardConcepts: hc || {} };
  }

  function migrateFromLegacy({ userId, heardConcepts, minsByLang, startByLang, profByLang } = {}) {
    const userFile = createEmptyUserFile(userId || "local");
    const langs = new Set();

    for (const mapObj of [minsByLang, startByLang, profByLang]) {
      if (mapObj && typeof mapObj === "object") {
        for (const k of Object.keys(mapObj)) {
          if (k && String(k).trim()) langs.add(String(k).trim());
        }
      }
    }
    if (heardConcepts && typeof heardConcepts === "object") {
      for (const [rawKey, val] of Object.entries(heardConcepts)) {
        const parsed = parseConceptEntry(rawKey, val);
        if (parsed && parsed.lang) langs.add(parsed.lang);
      }
    }

    for (const lang of langs) {
      ensureLangProfile(userFile, lang);
    }

    // Hydrate vocab without mutating caller's heardConcepts unexpectedly if they just want migration
    // (we merge heardConcepts -> userFile cleanly!)
    if (heardConcepts && typeof heardConcepts === "object") {
      for (const [rawKey, val] of Object.entries(heardConcepts)) {
        const parsed = parseConceptEntry(rawKey, val);
        if (!parsed) continue;
        const nk = normKey(parsed.phrase);
        if (!nk) continue;
        const prof = ensureLangProfile(userFile, parsed.lang);
        const prev = prof.vocab[nk] || null;
        const exposures = Math.max(prev ? Number(prev.exposures || 0) : 0, Math.max(0, Math.floor(Number(val.count || 0))));
        const incStatus = String(val.status || "").toLowerCase();
        const prevKnown = Boolean(prev && prev.state === "known");
        const isKnown = prevKnown || incStatus === "known" || exposures >= 3;
        const state = isKnown ? "known" : (exposures >= 1 || incStatus === "learning" ? "active" : "new");
        const statusUpdatedAt = Math.max(prev ? toTimestampMs(prev.statusUpdatedAt) : 0, toTimestampMs(val.statusUpdatedAt)) || Date.now();
        const lastSeenMs = Math.max(
          prev ? toTimestampMs(prev.lastSeen) : 0,
          toTimestampMs(val.lastHeard),
          toTimestampMs(val.lastSeen)
        );

        prof.vocab[nk] = {
          p: preferRichPhrase(prev && prev.p, parsed.phrase),
          m: preferRichMeaning(prev && prev.m, val.meaning || val.m || ""),
          state,
          exposures,
          confidence: computeConfidence(state, exposures, false, prev && prev.confidence),
          needsReview: false,
          lastSeen: lastSeenMs > 0 ? new Date(lastSeenMs).toISOString() : new Date().toISOString(),
          statusUpdatedAt,
        };
      }
    }

    for (const lang of langs) {
      const prof = ensureLangProfile(userFile, lang);
      if (minsByLang && typeof minsByLang === "object" && Number.isFinite(Number(minsByLang[lang]))) {
        prof.minutes = Math.max(0, Number(minsByLang[lang]));
      }
      const rawStart = startByLang && typeof startByLang === "object" ? startByLang[lang] : undefined;
      const rawProf = profByLang && typeof profByLang === "object" ? profByLang[lang] : undefined;

      let lvl = 0.0;
      if (rawStart !== undefined && rawStart !== null && rawStart !== "" && rawStart !== "auto" && Number.isFinite(Number(rawStart))) {
        lvl = Number(rawStart);
      } else if (rawProf !== undefined && rawProf !== null && rawProf !== "" && Number.isFinite(Number(rawProf))) {
        lvl = Number(rawProf);
      } else {
        const knownCount = Object.values(prof.vocab).filter((v) => v && v.state === "known").length;
        if (knownCount >= 90) lvl = 3.0;
        else if (knownCount >= 50) lvl = 2.0;
        else if (knownCount >= 20) lvl = 1.0;
        else lvl = Math.min(0.9, Math.round(knownCount * 0.04 * 100) / 100);
      }
      prof.level = Math.max(0, Math.min(5, Math.round(lvl * 1000) / 1000));
      prof.band = Math.min(3, Math.max(0, Math.floor(prof.level)));
    }

    userFile.updatedAt = new Date().toISOString();
    return userFile;
  }

  function checkpointStream(userFile, lang, patch) {
    const prof = ensureLangProfile(userFile, lang);
    const st = prof.stream;
    const p = patch && typeof patch === "object" ? patch : {};
    const nowIso = new Date().toISOString();

    if (Array.isArray(p.activeFocus)) {
      const dedup = [];
      const seen = new Set();
      for (const item of p.activeFocus) {
        const phrase = extractFocusPhrase(item);
        const nk = normKey(phrase);
        if (!nk || seen.has(nk)) continue;
        seen.add(nk);
        dedup.push(phrase);
        if (item && typeof item === "object" && (item.m || item.meaning)) {
          const existing = prof.vocab[nk];
          if (!existing) {
            recordExposure(userFile, lang, { p: phrase, m: item.m || item.meaning, status: "active", increment: 0 });
          } else if (!existing.m) {
            existing.m = sanitizeEnglish(item.m || item.meaning);
          }
        }
        if (dedup.length >= 3) break;
      }
      st.activeFocus = dedup;
    }

    if (typeof p.threadSummary === "string") {
      st.threadSummary = sanitizeEnglish(p.threadSummary).slice(0, 260);
    }
    if (typeof p.lastSpokenSnippet === "string") {
      st.lastSpokenSnippet = String(p.lastSpokenSnippet).trim().slice(0, 260);
    }
    if (typeof p.stepInArc === "string" && ARC_STEPS.includes(p.stepInArc)) {
      st.stepInArc = p.stepInArc;
    }
    if (p.elapsedSec !== undefined && Number.isFinite(Number(p.elapsedSec))) {
      st.elapsedSec = Math.max(0, Math.round(Number(p.elapsedSec) * 10) / 10);
    }
    if (Object.prototype.hasOwnProperty.call(p, "interruptedAt")) {
      if (p.interruptedAt === null || p.interruptedAt === false || p.interruptedAt === "") {
        st.interruptedAt = null;
      } else if (p.interruptedAt === true) {
        st.interruptedAt = nowIso;
      } else {
        st.interruptedAt = toIsoString(p.interruptedAt) || nowIso;
      }
    }
    if (p.sessionSeq !== undefined && Number.isFinite(Number(p.sessionSeq))) {
      st.sessionSeq = Math.max(0, Math.floor(Number(p.sessionSeq)));
    } else if (p.incrementSeq === true) {
      st.sessionSeq = (st.sessionSeq || 0) + 1;
    }

    if (Array.isArray(p.recentTopics)) {
      const list = [];
      const seen = new Set();
      for (const t of p.recentTopics) {
        const s = String(t || "").trim();
        if (!s || seen.has(s)) continue;
        seen.add(s);
        list.push(s);
        if (list.length >= 8) break;
      }
      st.recentTopics = list;
    } else if (p.themeId || p.topicId) {
      const tid = String(p.themeId || p.topicId).trim();
      if (tid) {
        st.recentTopics = [tid, ...st.recentTopics.filter((x) => x !== tid)].slice(0, 8);
      }
    }

    if (Array.isArray(p.recentOpeners)) {
      const list = [];
      const seen = new Set();
      for (const o of p.recentOpeners) {
        const s = String(o || "").trim();
        const nk = normKey(s);
        if (!nk || seen.has(nk)) continue;
        seen.add(nk);
        list.push(s);
        if (list.length >= 6) break;
      }
      st.recentOpeners = list;
    } else if (p.openerUsed) {
      const op = String(p.openerUsed).trim();
      const nk = normKey(op);
      if (nk) {
        st.recentOpeners = [op, ...st.recentOpeners.filter((x) => normKey(x) !== nk)].slice(0, 6);
      }
    }

    if (userFile && typeof userFile === "object") userFile.updatedAt = nowIso;
    return st;
  }

  function advanceLevel(userFile, lang, delta) {
    const prof = ensureLangProfile(userFile, lang);
    const d = Number(delta);
    const step = Number.isFinite(d) ? d : 0;
    prof.level = Math.max(0, Math.min(5, Math.round((prof.level + step) * 1000) / 1000));
    prof.band = Math.min(3, Math.max(0, Math.floor(prof.level)));
    if (userFile && typeof userFile === "object") userFile.updatedAt = new Date().toISOString();
    return { level: prof.level, band: prof.band };
  }

  function applyTurnResult(userFile, lang, turnResult) {
    const prof = ensureLangProfile(userFile, lang);
    const st = prof.stream;
    const tr = turnResult && typeof turnResult === "object" ? turnResult : {};
    const nowIso = new Date().toISOString();

    st.sessionSeq = (st.sessionSeq || 0) + 1;
    st.interruptedAt = null;

    if (typeof tr.threadSummary === "string" && tr.threadSummary.trim()) {
      st.threadSummary = sanitizeEnglish(tr.threadSummary).slice(0, 260);
    }
    const snippet = tr.lastSpokenSnippet || tr.lastThought || "";
    if (typeof snippet === "string" && snippet.trim()) {
      st.lastSpokenSnippet = String(snippet).trim().slice(0, 260);
    }
    if (tr.elapsedSec !== undefined && Number.isFinite(Number(tr.elapsedSec))) {
      st.elapsedSec = Math.max(0, Math.round(Number(tr.elapsedSec) * 10) / 10);
    }

    if (typeof tr.stepInArc === "string" && ARC_STEPS.includes(tr.stepInArc)) {
      st.stepInArc = tr.stepInArc;
    } else {
      const idx = ARC_STEPS.indexOf(st.stepInArc);
      st.stepInArc = ARC_STEPS[(idx + 1) % ARC_STEPS.length];
    }

    const topic = String(tr.themeId || tr.topicId || "").trim();
    if (topic) {
      st.recentTopics = [topic, ...st.recentTopics.filter((x) => x !== topic)].slice(0, 8);
    }
    const opener = String(tr.openerUsed || "").trim();
    if (opener && normKey(opener)) {
      const nk = normKey(opener);
      st.recentOpeners = [opener, ...st.recentOpeners.filter((x) => normKey(x) !== nk)].slice(0, 6);
    }

    // Roll activeFocus cleanly: graduate mastered ("known" && !needsReview), carry 1 emerging phrase forward!
    const rawFocus = Array.isArray(tr.focus) ? tr.focus : (Array.isArray(tr.chunks) ? tr.chunks : null);
    if (rawFocus) {
      const emerging = [];
      const reviewFirst = [];
      const seen = new Set();

      for (const item of rawFocus) {
        const phrase = extractFocusPhrase(item);
        const nk = normKey(phrase);
        if (!nk || seen.has(nk)) continue;
        seen.add(nk);

        // Preserve meaning in vocab if provided on turnResult
        const meaning = (item && typeof item === "object") ? (item.m || item.meaning || "") : "";
        if (meaning && !prof.vocab[nk]) {
          recordExposure(userFile, lang, { p: phrase, m: meaning, status: "active", increment: 0 });
        } else if (meaning && prof.vocab[nk] && !prof.vocab[nk].m) {
          prof.vocab[nk].m = sanitizeEnglish(meaning);
        }

        const rec = prof.vocab[nk];
        const isGraduated = Boolean(rec && rec.state === "known" && !rec.needsReview);
        if (isGraduated && !tr.isSimpler) continue;

        const meta = { phrase: (rec && rec.p) || phrase, exposures: rec ? Number(rec.exposures || 0) : 0, needsReview: Boolean(rec && rec.needsReview) };
        if (meta.needsReview) reviewFirst.push(meta);
        else emerging.push(meta);
      }

      // Keep 1 emerging word (or up to 2 if simpler / needsReview) for gentle continuity without overcrowding
      emerging.sort((a, b) => a.exposures - b.exposures);
      const maxCarry = (tr.isSimpler || reviewFirst.length >= 2) ? 2 : 1;
      st.activeFocus = reviewFirst.concat(emerging).slice(0, maxCarry).map((x) => x.phrase);
    }

    if (userFile && typeof userFile === "object") userFile.updatedAt = nowIso;
    return st;
  }

  function turnsToSpans(turns) {
    if (!Array.isArray(turns)) return [];
    const spans = [];
    for (const t of turns) {
      if (!t || typeof t !== "object") continue;
      const loc = String(t.lang || "").trim();
      const say = String(t.say || "").trim();
      if (!loc || !say) continue;
      const opts = {};
      if (t.slow === true) opts.slow = true;
      if (t.pauseAfter !== undefined && Number.isFinite(Number(t.pauseAfter)) && Number(t.pauseAfter) > 0) {
        opts.pauseAfter = Math.round(Number(t.pauseAfter));
      }
      if (t.thinkBefore !== undefined && Number.isFinite(Number(t.thinkBefore)) && Number(t.thinkBefore) > 0) {
        opts.thinkBefore = Math.round(Number(t.thinkBefore));
      }
      if (Object.keys(opts).length > 0) spans.push([loc, say, opts]);
      else spans.push([loc, say]);
    }
    return spans;
  }

  // ════════════════════════════════════════════════════════════════════════
  // THEMES, MOMENT GRAMMAR & CONVERSATIONAL OPENERS
  // ════════════════════════════════════════════════════════════════════════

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
      shortDesc: "sea, travel & everyday moments",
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
      if (/^(at|in|on|by|near|around|outside|inside)\s+/i.test(custom)) {
        return `while you're ${custom}`;
      }
      if (/^i'?m\s+/i.test(custom)) {
        return `while you're ${custom.replace(/^i'?m\s+/i, "")}`;
      }
      if (/^i\s+/i.test(custom)) {
        return `now that you ${custom.replace(/^i\s+/i, "")}`;
      }
      if (/^(coffee shop|cafe|park|gym|office|kitchen|beach|library|airport|subway|train|bus|desk|couch)$/i.test(custom)) {
        return `around the ${custom}`;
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
    "es-AR": { morning: { p: "¡Buen día!", m: "good morning" }, day: { p: "¡Buenas!", m: "hey there" }, evening: { p: "¡Buenas noches!", m: "good evening" } },
    "es-ES": { morning: { p: "¡Buenos días!", m: "good morning" }, day: { p: "¡Hola!", m: "hey there" }, evening: { p: "¡Buenas noches!", m: "good evening" } },
    "es-MX": { morning: { p: "¡Buenos días!", m: "good morning" }, day: { p: "¡Hola!", m: "hey there" }, evening: { p: "¡Buenas noches!", m: "good evening" } },
    "zh-CN": { morning: { p: "早上好！", m: "good morning" }, day: { p: "你好！", m: "hello" }, evening: { p: "晚上好！", m: "good evening" } },
    "zh-HK": { morning: { p: "早晨！", m: "good morning" }, day: { p: "你好！", m: "hello" }, evening: { p: "你好！", m: "hello" } },
    "zh-TW": { morning: { p: "早安！", m: "good morning" }, day: { p: "你好！", m: "hello" }, evening: { p: "晚安！", m: "good evening" } },
    "sv-SE": { morning: { p: "God morgon!", m: "good morning" }, day: { p: "Hej!", m: "hey" }, evening: { p: "God kväll!", m: "good evening" } },
    "fr-FR": { morning: { p: "Bonjour !", m: "good morning" }, day: { p: "Salut !", m: "hey" }, evening: { p: "Bonsoir !", m: "good evening" } },
    "de-DE": { morning: { p: "Guten Morgen!", m: "good morning" }, day: { p: "Hallo!", m: "hey" }, evening: { p: "Guten Abend!", m: "good evening" } },
    "it-IT": { morning: { p: "Buongiorno!", m: "good morning" }, day: { p: "Ciao!", m: "hey" }, evening: { p: "Buonasera!", m: "good evening" } },
    "pt-BR": { morning: { p: "Bom dia!", m: "good morning" }, day: { p: "Oi!", m: "hey" }, evening: { p: "Boa noite!", m: "good evening" } },
    "ja-JP": { morning: { p: "おはよう。", m: "good morning" }, day: { p: "こんにちは。", m: "hello" }, evening: { p: "こんばんは。", m: "good evening" } },
    "ko-KR": { morning: { p: "좋은 아침이에요!", m: "good morning" }, day: { p: "안녕하세요!", m: "hello" }, evening: { p: "안녕하세요!", m: "hello" } },
    "nl-NL": { morning: { p: "Goedemorgen!", m: "good morning" }, day: { p: "Hoi!", m: "hey" }, evening: { p: "Goedenavond!", m: "good evening" } },
    "ru-RU": { morning: { p: "Доброе утро!", m: "good morning" }, day: { p: "Привет!", m: "hey" }, evening: { p: "Добрый вечер!", m: "good evening" } },
    "ar-SA": { morning: { p: "صباح الخير!", m: "good morning" }, day: { p: "أهلاً!", m: "hello" }, evening: { p: "مساء الخير!", m: "good evening" } },
    "hi-IN": { morning: { p: "सुप्रभात।", m: "good morning" }, day: { p: "नमस्ते।", m: "hello" }, evening: { p: "नमस्ते।", m: "hello" } },
    "tr-TR": { morning: { p: "Günaydın!", m: "good morning" }, day: { p: "Merhaba!", m: "hello" }, evening: { p: "İyi akşamlar!", m: "good evening" } },
    "pl-PL": { morning: { p: "Dzień dobry!", m: "good morning" }, day: { p: "Cześć!", m: "hey" }, evening: { p: "Dobry wieczór!", m: "good evening" } },
    "vi-VN": { morning: { p: "Chào buổi sáng!", m: "good morning" }, day: { p: "Chào bạn!", m: "hey" }, evening: { p: "Chào buổi tối!", m: "good evening" } },
    "en-US": { morning: { p: "Good morning!", m: "good morning" }, day: { p: "Hey there!", m: "hey there" }, evening: { p: "Good evening!", m: "good evening" } },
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

  // Normalized conversational/social opener keys (NEVER concrete nouns like el barco / la cuenta!)
  const CONVERSATIONAL_OPENER_KEYS = new Set([
    "hola", "buen dia", "buenos dias", "buenas", "buenas tardes", "buenas noches",
    "todo bien", "como andas", "como estas", "que tal", "che que haces",
    "tranqui", "dale", "si claro", "no hay drama", "que lindo", "que buen dia",
    "listo", "tal cual", "ojala que si", "que onda", "como va",
    "你好", "早上好", "早晨", "晚上好", "早安", "最近怎么样", "好久不见",
    "挺好的", "好的", "没关系", "慢慢来", "不错", "现在方便吗", "好耐冇见",
    "hej", "god morgon", "god kvall", "hur ar laget", "tack", "tack sa mycket",
    "bra", "jattefint", "later bra", "ingen fara", "ja absolut", "inga problem",
    "lange sen", "vad kul", "precis sa",
    "salut", "bonjour", "bonsoir", "ca va", "merci", "merci beaucoup",
    "oui bien sur", "pas de souci", "ca fait longtemps", "tres bien", "super",
    "hallo", "guten morgen", "guten abend", "alles gut", "wie gehts", "wie geht es dir",
    "danke", "danke schon", "kein problem", "na klar", "lange nicht gesehen",
    "ciao", "buongiorno", "buonasera", "tutto bene", "come va", "grazie",
    "grazie mille", "nessun problema", "quanto tempo", "che bello",
    "oi", "ola", "bom dia", "boa tarde", "boa noite", "tudo bem", "como vai",
    "obrigado", "obrigada", "valeu", "tranquilo", "beleza", "sem problema", "quanto tempo",
    "こんにちは", "おはよう", "おはようございます", "こんばんは", "元気",
    "ありがとう", "ありがとうございます", "大丈夫", "久しぶり", "いいね",
    "안녕", "안녕하세요", "좋은 아침이에요", "잘 지냈어요", "감사합니다",
    "괜찮아요", "좋아요", "오랜만이에요",
    "hoi", "goedemorgen", "goedenavond", "alles goed", "hoe gaat het",
    "dank je", "geen probleem", "lang geleden",
    "привет", "доброе утро", "добрый вечер", "как дела", "спасибо",
    "без проблем", "давно не виделись",
    "merhaba", "gunaydin", "iyi aksamlar", "nasilsin", "tesekkurler",
    "sorun degil", "uzun zaman oldu",
    "اهلا", "مرحبا", "صباح الخير", "مساء الخير", "كيف حالك", "تمام", "شكرا", "من زمان ما شفتك",
    "नमस्ते", "सुप्रभात", "कैसे हो", "सब ठीक है", "धन्यवाद", "शुक्रिया", "बहुत दिन बाद",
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
          const k = normKey(raw.p);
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
          const k = normKey(raw.p);
          const cur = roles.get(k) || {};
          cur.themeRole = String(raw.role || "").toLowerCase();
          roles.set(k, cur);
        }
      }
    }
    return roles;
  }

  function isEligibleConversationalOpener(phrase, nk, roleMap) {
    if (!nk || phrase.length > 28) return false;
    if (CONVERSATIONAL_OPENER_KEYS.has(nk)) return true;
    const info = roleMap.get(nk);
    if (!info) return false;
    if (info.lexRole === "order" || info.lexRole === "bye") return false;
    if (info.themeRole === "noun" || info.themeRole === "noun2" || info.themeRole === "action" || info.themeRole === "action2") {
      return false;
    }
    return info.lexRole === "greet" || info.lexRole === "react";
  }

  function indexKnowledgeForLang(heardConcepts, userFile, lang) {
    const map = new Map();
    const knownKeys = new Set();
    const learningList = [];

    // 1. From legacy heardConcepts (| and ::)
    if (heardConcepts && typeof heardConcepts === "object") {
      for (const [rawKey, val] of Object.entries(heardConcepts)) {
        const parsed = parseConceptEntry(rawKey, val);
        if (!parsed || parsed.lang !== lang) continue;
        const nk = normKey(parsed.phrase);
        if (!nk) continue;
        const count = Number(val.count || 0);
        const isKnown = val.status === "known" || count >= 3;
        const isLearning = !isKnown && count >= 1 && count <= 2;
        const prev = map.get(nk);
        const mergedKnown = Boolean((prev && prev.isKnown) || isKnown);
        const mergedCount = Math.max(prev ? prev.count : 0, count);
        const mergedLearning = !mergedKnown && (Boolean(prev && prev.isLearning) || isLearning);
        map.set(nk, {
          phrase: preferRichPhrase(prev && prev.phrase, parsed.phrase),
          meaning: preferRichMeaning(prev && prev.meaning, val.meaning || ""),
          count: mergedCount,
          isKnown: mergedKnown,
          isLearning: mergedLearning,
          needsReview: Boolean(prev && prev.needsReview),
        });
      }
    }

    // 2. From canonical Skeleton Key userFile.languages[lang].vocab
    const prof = userFile && userFile.languages && userFile.languages[lang];
    if (prof && prof.vocab && typeof prof.vocab === "object") {
      for (const [rawK, rec] of Object.entries(prof.vocab)) {
        if (!rec || typeof rec !== "object") continue;
        const phrase = String(rec.p || rawK || "").trim();
        const nk = normKey(phrase);
        if (!nk) continue;
        const exposures = Number(rec.exposures || 0);
        const needsReview = Boolean(rec.needsReview);
        const isKnown = rec.state === "known" || (exposures >= 3 && !needsReview);
        const isLearning = !isKnown && (exposures >= 1 || rec.state === "active" || needsReview);
        const prev = map.get(nk);
        const mergedKnown = Boolean((prev && prev.isKnown) || isKnown);
        const mergedCount = Math.max(prev ? prev.count : 0, exposures);
        const mergedLearning = !mergedKnown && (Boolean(prev && prev.isLearning) || isLearning);
        map.set(nk, {
          phrase: preferRichPhrase(prev && prev.phrase, phrase),
          meaning: preferRichMeaning(prev && prev.meaning, rec.m || ""),
          count: mergedCount,
          isKnown: mergedKnown,
          isLearning: mergedLearning,
          needsReview,
        });
      }
    }

    for (const [nk, rec] of map.entries()) {
      if (rec.isKnown) knownKeys.add(nk);
      else if (rec.isLearning) learningList.push(rec);
    }
    return { map, knownKeys, learningList };
  }

  function pickKnownOpenerPhrases(heardConcepts, lang, seed = 0, beatNum = 0, maxCount = 3, userFile = null, recentOpeners = null) {
    const roleMap = buildRoleLookupForLang(lang);
    const { map } = indexKnowledgeForLang(heardConcepts, userFile, lang);
    const recentSet = new Set(
      Array.isArray(recentOpeners) ? recentOpeners.map((s) => normKey(s)).filter(Boolean) : []
    );
    const candidates = [];
    for (const [nk, rec] of map.entries()) {
      if (!rec.isKnown) continue;
      if (!isEligibleConversationalOpener(rec.phrase, nk, roleMap)) continue;
      candidates.push({ key: nk, phrase: rec.phrase, isRecent: recentSet.has(nk) });
    }
    if (!candidates.length) return [];

    // Canonical alphabetical sort (NEVER by highest count -> eliminates tranqui-locking!)
    candidates.sort((a, b) => a.key.localeCompare(b.key));
    const freshOnes = candidates.filter((c) => !c.isRecent);
    const pool = freshOnes.length ? freshOnes : candidates;
    const shift = Math.abs((Number(seed) || 0) + (Number(beatNum) || 0) * 7);
    const rotated = rotateArray(pool, shift);
    return rotated.slice(0, Math.max(1, Number(maxCount) || 3)).map((c) => c.phrase);
  }

  function formatKnownOpenerClause(lang, phrase) {
    const clean = String(phrase || "").trim();
    const k = normKey(clean);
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
  // THEME SELECTION, CHUNK LOOKUP & SMART SEMANTIC PAIRING
  // ════════════════════════════════════════════════════════════════════════

  function pickThemeForSession(lang, sessionSeed, recentThemeIds, heardConcepts, worldContext, userFile) {
    const tdb = getThemesDb();
    const allThemes = (tdb && Array.isArray(tdb.THEMES) && tdb.THEMES.length) ? tdb.THEMES : FALLBACK_THEMES;
    const langPacks = tdb && tdb.PACKS && tdb.PACKS[lang];
    const recent = Array.isArray(recentThemeIds) ? recentThemeIds : [];
    const recentSet = new Set(recent.slice(0, Math.max(0, allThemes.length - 1)));
    const { map: conceptMap } = indexKnowledgeForLang(heardConcepts, userFile, lang);

    function freshCountForTheme(t) {
      const pk = langPacks && langPacks[t.id];
      if (!pk || !Array.isArray(pk.chunks)) return 4;
      let fresh = 0;
      for (const c of pk.chunks) {
        const rec = conceptMap.get(normKey(c.p));
        if (!rec || !rec.isKnown) fresh += 1;
      }
      return fresh;
    }

    const notRecent = allThemes.filter((t) => !recentSet.has(t.id));
    const basePool = notRecent.length ? notRecent : allThemes;
    const highFresh = basePool.filter((t) => freshCountForTheme(t) >= 2);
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
      const k = normKey(phrase);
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

  function buildCatalogLookup(lang) {
    const byKey = new Map();
    const themeOfKey = new Map();
    const langDb = getLexiconForLang(lang);
    if (langDb) {
      for (const t of [0, 1, 2, 3]) {
        const list = extractTierList(langDb, t);
        for (let i = 0; i < list.length; i++) {
          const raw = list[i];
          if (!raw || !raw.p) continue;
          const nk = normKey(raw.p);
          if (!nk) continue;
          if (!byKey.has(nk)) {
            byKey.set(nk, {
              p: String(raw.p).trim(),
              m: sanitizeEnglish(raw.m || "") || "everyday phrase",
              role: ROLE_ALIASES[String(raw.role || "").toLowerCase()] || ROLE_ORDER[i % ROLE_ORDER.length],
              line: String(raw.line || raw.p).trim(),
              hook: sanitizeCompanionTip(raw.hook || ""),
              pairsWith: Array.isArray(raw.pairsWith) ? raw.pairsWith : (raw.pairsWith ? [raw.pairsWith] : null),
              combo: raw.combo || null,
              lang,
              tier: t,
              fromTheme: false,
            });
          }
        }
      }
    }
    const tdb = getThemesDb();
    const allPacks = tdb && tdb.PACKS && tdb.PACKS[lang];
    if (allPacks && typeof allPacks === "object") {
      for (const [tid, pk] of Object.entries(allPacks)) {
        if (!pk || !Array.isArray(pk.chunks)) continue;
        for (const raw of pk.chunks) {
          if (!raw || !raw.p) continue;
          const nk = normKey(raw.p);
          if (!nk) continue;
          const prev = byKey.get(nk);
          const enrichedLine = (raw.line && normKey(raw.line) !== nk)
            ? String(raw.line).trim()
            : ((prev && prev.line) || String(raw.p).trim());
          byKey.set(nk, {
            p: preferRichPhrase(prev && prev.p, raw.p),
            m: preferRichMeaning(prev && prev.m, raw.m || ""),
            role: raw.role || (prev && prev.role) || "phrase",
            line: enrichedLine,
            hook: sanitizeCompanionTip(raw.hook || (prev && prev.hook) || ""),
            pairsWith: Array.isArray(raw.pairsWith)
              ? raw.pairsWith
              : (raw.pairsWith ? [raw.pairsWith] : (prev && prev.pairsWith) || null),
            combo: raw.combo || (prev && prev.combo) || null,
            lang,
            tier: prev ? prev.tier : 0,
            fromTheme: true,
            themeId: tid,
          });
          if (!themeOfKey.has(nk)) themeOfKey.set(nk, tid);
        }
      }
    }
    return { byKey, themeOfKey };
  }

  function pickChunksForUser(opts) {
    const {
      lang,
      startIdx = 0,
      heardConcepts = {},
      userFile = null,
      chapterNum = 1,
      trackOffset = 0,
      sessionSeed = 0,
      themePack = null,
      seedSpec = null,
      maxChunks = 3,
      excludePhrases = null,
    } = opts || {};

    const bucket = Math.min(3, Math.max(0, Number(startIdx) || 0));
    const desiredCount = Math.max(1, Number(maxChunks) || 3);
    const seedShift = Math.abs((Number(sessionSeed) || 0) + (Math.max(1, Number(chapterNum) || 1) - 1) * 3 + (Number(trackOffset) || 0));
    const excludeSet = new Set(
      Array.isArray(excludePhrases) ? excludePhrases.map((s) => normKey(s)).filter(Boolean) : []
    );

    const { map: conceptMap, knownKeys, learningList } = indexKnowledgeForLang(heardConcepts, userFile, lang);
    const primaryPool = [];
    const secondaryPool = [];
    const overflowPool = [];
    const seen = new Set();

    const lexiconLineMap = new Map();
    const langDb = getLexiconForLang(lang);
    if (langDb) {
      for (const t of [0, 1, 2, 3]) {
        for (const raw of extractTierList(langDb, t)) {
          if (raw && raw.p && raw.line && normKey(raw.line) !== normKey(raw.p)) {
            lexiconLineMap.set(normKey(raw.p), String(raw.line).trim());
          }
        }
      }
    }

    // 1. Current theme's cohesive vocabulary
    if (themePack && Array.isArray(themePack.chunks)) {
      for (let i = 0; i < themePack.chunks.length; i++) {
        const raw = themePack.chunks[i];
        if (!raw || !raw.p) continue;
        const k = normKey(raw.p);
        if (!k || seen.has(k)) continue;
        seen.add(k);
        const enrichedLine = (raw.line && normKey(raw.line) !== k)
          ? String(raw.line).trim()
          : (lexiconLineMap.get(k) || String(raw.p).trim());
        const entry = {
          p: String(raw.p).trim(),
          m: sanitizeEnglish(raw.m || ""),
          role: raw.role || "noun",
          line: enrichedLine,
          hook: sanitizeCompanionTip(raw.hook || ""),
          pairsWith: Array.isArray(raw.pairsWith) ? raw.pairsWith : (raw.pairsWith ? [raw.pairsWith] : null),
          combo: raw.combo || null,
          lang,
          tier: bucket,
          fromTheme: true,
          inCurrentTheme: true,
        };
        if (bucket <= 1) primaryPool.push(entry);
        else if (normKey(enrichedLine) !== k) primaryPool.push(entry);
        else secondaryPool.push(entry);
      }
    }

    // 2. Tier-matched chunks from LS_LEXICON_DB (isolate far-above tiers into overflowPool!)
    if (langDb) {
      for (const t of tierSearchOrder(bucket)) {
        const list = extractTierList(langDb, t);
        for (let i = 0; i < list.length; i++) {
          const raw = list[i];
          if (!raw || !raw.p) continue;
          const k = normKey(raw.p);
          if (!k || seen.has(k)) continue;
          seen.add(k);
          const entry = {
            p: String(raw.p).trim(),
            m: sanitizeEnglish(raw.m || "") || "everyday phrase",
            role: ROLE_ALIASES[String(raw.role || "").toLowerCase()] || ROLE_ORDER[i % ROLE_ORDER.length],
            line: String(raw.line || raw.p).trim(),
            hook: sanitizeCompanionTip(raw.hook || ""),
            pairsWith: Array.isArray(raw.pairsWith) ? raw.pairsWith : (raw.pairsWith ? [raw.pairsWith] : null),
            combo: raw.combo || null,
            lang,
            tier: t,
            fromTheme: false,
            inCurrentTheme: false,
          };
          if (bucket >= 2 && (t === bucket || t >= 2)) primaryPool.push(entry);
          else if (bucket === 1 && t === 1) primaryPool.push(entry);
          else if (t <= bucket + 1) secondaryPool.push(entry);
          else overflowPool.push(entry);
        }
      }
    }

    // 3. Remaining fresh words from other theme packs
    const tdb = getThemesDb();
    const allLangPacks = tdb && tdb.PACKS && tdb.PACKS[lang];
    if (allLangPacks && typeof allLangPacks === "object") {
      for (const pk of Object.values(allLangPacks)) {
        if (!pk || !Array.isArray(pk.chunks)) continue;
        for (const raw of pk.chunks) {
          if (!raw || !raw.p) continue;
          const k = normKey(raw.p);
          if (!k || seen.has(k)) continue;
          seen.add(k);
          const enrichedLine = (raw.line && normKey(raw.line) !== k)
            ? String(raw.line).trim()
            : (lexiconLineMap.get(k) || String(raw.p).trim());
          secondaryPool.push({
            p: String(raw.p).trim(),
            m: sanitizeEnglish(raw.m || "") || "everyday phrase",
            role: raw.role || "noun",
            line: enrichedLine,
            hook: sanitizeCompanionTip(raw.hook || ""),
            pairsWith: Array.isArray(raw.pairsWith) ? raw.pairsWith : (raw.pairsWith ? [raw.pairsWith] : null),
            combo: raw.combo || null,
            lang,
            tier: bucket,
            fromTheme: true,
            inCurrentTheme: false,
          });
        }
      }
    }

    if (primaryPool.length === 0 && secondaryPool.length === 0 && overflowPool.length === 0) {
      for (const fb of synthesizeFallbackChunks(lang, seedSpec, heardConcepts)) {
        primaryPool.push(fb);
      }
    }

    const learningCand = [];
    const freshPrim = [];
    const freshSec = [];
    const freshOver = [];
    const knownCand = [];
    const matchedLearn = new Set();

    function classify(c, bucketKind) {
      const k = normKey(c.p);
      const rec = conceptMap.get(k);
      if (rec && rec.isKnown) {
        knownCand.push({ ...c, source: "known" });
      } else if (rec && rec.isLearning) {
        matchedLearn.add(k);
        learningCand.push({ ...c, source: "learning", heardCount: rec.count });
      } else if (bucketKind === "prim") {
        freshPrim.push({ ...c, source: "fresh" });
      } else if (bucketKind === "sec") {
        freshSec.push({ ...c, source: "fresh" });
      } else {
        freshOver.push({ ...c, source: "fresh" });
      }
    }

    for (const c of primaryPool) classify(c, "prim");
    for (const c of secondaryPool) classify(c, "sec");
    for (const c of overflowPool) classify(c, "over");

    for (const rec of learningList) {
      const k = normKey(rec.phrase);
      if (matchedLearn.has(k) || !rec.meaning) continue;
      learningCand.push({
        p: rec.phrase,
        m: rec.meaning,
        role: "flow",
        line: lexiconLineMap.get(k) || rec.phrase,
        hook: "",
        pairsWith: null,
        combo: null,
        lang,
        tier: bucket,
        source: "learning",
        heardCount: rec.count,
      });
    }

    const rotLearn = rotateArray(learningCand, seedShift);
    const rotPrim = rotateArray(freshPrim, seedShift);
    const rotSec = rotateArray(freshSec, seedShift);
    const rotOver = rotateArray(freshOver, seedShift);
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
        const k = normKey(c.p);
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
    take(rotOver, "fresh", desiredCount - picked.length, true);
    take(rotPrim, "fresh", desiredCount - picked.length, false);
    take(rotSec, "fresh", desiredCount - picked.length, false);
    take(rotOver, "fresh", desiredCount - picked.length, false);
    take(rotLearn, "learning", desiredCount - picked.length, false);
    if (picked.length < desiredCount) {
      take(rotKnown, "known", desiredCount - picked.length, true);
      take(rotKnown, "known", desiredCount - picked.length, false);
    }

    const skippedKnownCount = Math.max(0, Math.max(knownKeys.size, knownCand.length) - usedKnown);
    return { picked, skippedKnownCount, reinforcedCount, freshCount };
  }

  function pickRichLineChunks(opts, desiredCount) {
    const res = pickChunksForUser({
      ...opts,
      maxChunks: Math.max(16, desiredCount * 3),
    });
    const withLine = [];
    const withoutLine = [];
    const seen = new Set();
    for (const c of (res.picked || [])) {
      const k = normKey(c.p);
      if (!k || seen.has(k)) continue;
      seen.add(k);
      if (hasDistinctLine(c)) withLine.push(c);
      else withoutLine.push(c);
    }
    const merged = withLine.concat(withoutLine).slice(0, desiredCount);
    return { ...res, picked: merged };
  }

  // ════════════════════════════════════════════════════════════════════════
  // STRICT SAFE GRAMMATICAL COMBO ENGINE (ZERO WORD-SOUP CHAINING!)
  // ════════════════════════════════════════════════════════════════════════

  function isExplainedOnly(text, allowedStrictFragments) {
    let rem = normStrictChars(text);
    if (!rem) return false;
    const sorted = [...allowedStrictFragments].sort((a, b) => b.length - a.length);
    for (const frag of sorted) {
      if (!frag) continue;
      rem = rem.split(frag).join("");
    }
    return rem.length === 0;
  }

  function isPleaseGloss(g) {
    return /^please\b/.test(g);
  }

  function isOrderableItemGloss(g, role) {
    if (/^(please|thank|thanks|how |where |what |do you|see you|good |hello|hey|bye|no |yes|all |sounds|to )/.test(g)) return false;
    if (role === "greet" || role === "bye" || role === "polite" || role === "react") return false;
    return /^(a |an |one |the |two |another )?(coffee|water|glass of water|bread|check|bill|food|good food|cup|another cup|table|croissants|two warm croissants|hot water|tea|dinner)/.test(g);
  }

  function isLittleBitGloss(g) {
    return /^(a little bit|a little|slightly)$/.test(g);
  }

  function isModifiableStateGloss(g, role) {
    if (role === "noun" || role === "noun2" || role === "greet" || role === "bye") return false;
    return /^(feeling tired|tired|hungry|warm|cold|close by|far away|slowly|nice and slow|relaxed|ready|all set|cozy)$/.test(g);
  }

  function isPlaceNounGloss(g) {
    return /^(the sea|the beach|the street|the train|the park|the kitchen|the table)$/.test(g);
  }

  function tryOrderedPairCombo(lang, a, b) {
    if (!a || !b || !a.p || !b.p) return null;
    if (normKey(a.p) === normKey(b.p)) return null;
    const gA = enGloss(a, false).toLowerCase();
    const gB = enGloss(b, false).toLowerCase();
    const kA = normKey(a.p);
    const kB = normKey(b.p);
    const pA = stripEndPunct(a.p).replace(/^[¿¡]/, "").trim();
    const pB = stripEndPunct(b.p).replace(/^[¿¡]/, "").trim();
    if (!pA || !pB) return null;

    // Rule 1: Orderable item + "please" (e.g. "Un café, por favor." / "La cuenta, por favor.")
    if (isOrderableItemGloss(gA, a.role) && isPleaseGloss(gB)) {
      if (/^zh/i.test(lang)) return null; // Chinese "请" precedes verbs, not trailing nouns
      if (isCjk(lang)) return ensureSentencePunct(lang, `${pA}、${pB}`);
      if (isArabic(lang)) return ensureSentencePunct(lang, `${pA}، ${pB}`);
      return ensureSentencePunct(lang, `${capFirstTarget(lang, pA)}, ${pB}`);
    }

    // Rule 2: "a little bit" + adjective/state (e.g. "Un poco cansado.")
    const modFirstLang = /^(es|fr|pt|it|de|nl|sv|ru|tr|en|ja|ko)/i.test(lang);
    if (modFirstLang && isLittleBitGloss(gA) && isModifiableStateGloss(gB, b.role)) {
      if (isCjk(lang)) return ensureSentencePunct(lang, `${pA}${pB}`);
      return ensureSentencePunct(lang, `${capFirstTarget(lang, pA)} ${pB}`);
    }

    // Rule 3: "I want" + infinitive or indefinite item in Romance/English SVO (e.g. "Quiero viajar.", "Quiero un café.")
    if (/^(es|pt|it|fr|en)/i.test(lang) && gA === "i want") {
      const bIsInf = /^to\s+[a-z]/.test(gB) && !/^to be\b/.test(gB);
      const bIsIndef = /^(a |one |another |good food)/.test(gB);
      if (bIsInf || bIsIndef) {
        return ensureSentencePunct(lang, `${capFirstTarget(lang, pA)} ${pB}`);
      }
    }

    // Rule 4: Spanish "dónde queda" / Portuguese "onde fica" + place noun (e.g. "¿Dónde queda la playa?")
    if (isSpanish(lang) && kA === "donde queda" && isPlaceNounGloss(gB)) {
      return `¿${capFirstTarget(lang, pA)} ${pB}?`;
    }
    if (/^pt/i.test(lang) && kA === "onde fica" && isPlaceNounGloss(gB)) {
      return `${capFirstTarget(lang, pA)} ${pB}?`;
    }

    // Rule 5: "see you soon" + "tomorrow"/"today" in Spanish/Portuguese/Italian/French/English (e.g. "Nos vemos mañana.")
    if (/^(es|pt|it|fr|en)/i.test(lang) && (kA === "nos vemos" || kA === "a bientot" || kA === "ci vediamo" || kA === "see you soon") && (gB === "tomorrow" || gB === "today")) {
      if (kA === "nos vemos" || kA === "ci vediamo") {
        return ensureSentencePunct(lang, `${capFirstTarget(lang, pA)} ${pB}`);
      }
    }

    return null;
  }

  function findNaturalCombo(lang, chunks, themePack, allowedStrictFragments, enforceExplained) {
    if (!Array.isArray(chunks) || chunks.length < 2) return null;

    // 1. Check curated themePack.combos ({ a, b, combined, m }) first!
    if (themePack && Array.isArray(themePack.combos)) {
      for (const entry of themePack.combos) {
        const txt = typeof entry === "string"
          ? entry
          : (entry && (entry.combined || entry.text || entry.line || entry.p));
        if (!txt) continue;
        const cand = ensureSentencePunct(lang, capFirstTarget(lang, String(txt).trim()));
        if (enforceExplained && !isExplainedOnly(cand, allowedStrictFragments)) continue;
        if (entry && typeof entry === "object" && entry.a && entry.b) {
          const kA = normKey(entry.a);
          const kB = normKey(entry.b);
          const hitA = chunks.find((x) => x && normKey(x.p) === kA);
          const hitB = chunks.find((x) => x && normKey(x.p) === kB);
          if (hitA && hitB && hitA !== hitB) {
            return { text: cand, a: hitA, b: hitB, m: sanitizeEnglish(entry.m || "") };
          }
        }
        const kCand = normKey(cand);
        const hits = chunks.filter((x) => x && kCand.includes(normKey(x.p)));
        if (hits.length >= 2) {
          return { text: cand, a: hits[0], b: hits[1], m: sanitizeEnglish((entry && entry.m) || "") };
        }
      }
    }

    // 2. Check explicit chunk.combo metadata
    for (let i = 0; i < chunks.length; i++) {
      const c = chunks[i];
      if (!c) continue;
      if (typeof c.combo === "string" && c.combo.trim()) {
        const cand = ensureSentencePunct(lang, capFirstTarget(lang, c.combo.trim()));
        if (!enforceExplained || isExplainedOnly(cand, allowedStrictFragments)) {
          const kCand = normKey(cand);
          const hits = chunks.filter((x) => x && kCand.includes(normKey(x.p)));
          if (hits.length >= 2) {
            return { text: cand, a: hits[0], b: hits[1], m: "" };
          }
        }
      }
    }

    // 3. Check verified safe grammatical pair rules across pairs in chunks
    for (let i = 0; i < chunks.length; i++) {
      for (let j = i + 1; j < chunks.length; j++) {
        const ab = tryOrderedPairCombo(lang, chunks[i], chunks[j]);
        if (ab && (!enforceExplained || isExplainedOnly(ab, allowedStrictFragments))) {
          return { text: ab, a: chunks[i], b: chunks[j], m: "" };
        }
        const ba = tryOrderedPairCombo(lang, chunks[j], chunks[i]);
        if (ba && (!enforceExplained || isExplainedOnly(ba, allowedStrictFragments))) {
          return { text: ba, a: chunks[j], b: chunks[i], m: "" };
        }
      }
    }
    return null;
  }

  // Smart semantic pairing for Band 0 & Band 1 (2-3 connected concepts, NEVER 5 disconnected words!)
  function selectConnectedConcepts({ lang, startIdx, candidates, themePack, desiredCount, carryChunk, seed }) {
    const compact = isCompactScript(lang);
    const chosen = [];
    const usedKeys = new Set();

    if (carryChunk && carryChunk.p) {
      chosen.push(carryChunk);
      usedKeys.add(normKey(carryChunk.p));
    }

    const freshPool = (Array.isArray(candidates) ? candidates : []).filter((c) => {
      if (!c || !c.p) return false;
      const nk = normKey(c.p);
      return nk && !usedKeys.has(nk);
    });

    if (!freshPool.length) return chosen;

    const freshByKey = new Map();
    for (const c of freshPool) {
      const nk = normKey(c.p);
      if (nk && !freshByKey.has(nk)) freshByKey.set(nk, c);
    }

    // Build quick lookup of curated themePack.combos links
    const packComboPairs = [];
    if (themePack && Array.isArray(themePack.combos)) {
      for (const entry of themePack.combos) {
        if (!entry || !entry.a || !entry.b) continue;
        packComboPairs.push({ kA: normKey(entry.a), kB: normKey(entry.b), combined: entry.combined || "" });
      }
    }
    const rotCombos = rotateArray(packComboPairs, Math.abs(Number(seed) || 0));

    // Priority 0: If resuming with carryChunk and it participates in a curated combo with a fresh phrase, snap it in!
    if (carryChunk && chosen.length < desiredCount) {
      const kCarry = normKey(carryChunk.p);
      for (const cp of rotCombos) {
        const partnerKey = cp.kA === kCarry ? cp.kB : (cp.kB === kCarry ? cp.kA : null);
        if (partnerKey && freshByKey.has(partnerKey) && !usedKeys.has(partnerKey)) {
          const partner = freshByKey.get(partnerKey);
          chosen.push(partner);
          usedKeys.add(partnerKey);
          break;
        }
      }
    }

    // Priority 1: Pick a curated fresh combo pair (a, b) from themePack.combos when starting fresh or room for 2!
    if (desiredCount - chosen.length >= 2) {
      for (const cp of rotCombos) {
        if (!usedKeys.has(cp.kA) && !usedKeys.has(cp.kB) && freshByKey.has(cp.kA) && freshByKey.has(cp.kB)) {
          chosen.push(freshByKey.get(cp.kA));
          usedKeys.add(cp.kA);
          chosen.push(freshByKey.get(cp.kB));
          usedKeys.add(cp.kB);
          break;
        }
      }
    }

    // Fallback anchor if no curated combo pair was available in freshPool
    if (chosen.length === 0) {
      let anchorPool = freshPool.filter((c) => c.inCurrentTheme);
      if (!anchorPool.length) anchorPool = freshPool;
      if (startIdx === 1 && !compact) {
        const rich = anchorPool.filter((c) => String(c.p || "").trim().length >= 8);
        if (rich.length >= 2) anchorPool = rich;
      } else if (startIdx === 0 && !compact) {
        const nice = anchorPool.filter((c) => String(c.p || "").trim().length >= 6);
        if (nice.length >= 2) anchorPool = nice;
      }
      const rotatedAnchor = rotateArray(anchorPool, Math.abs(Number(seed) || 0));
      if (rotatedAnchor.length) {
        chosen.push(rotatedAnchor[0]);
        usedKeys.add(normKey(rotatedAnchor[0].p));
      }
    }

    function scorePair(anchor, cand) {
      let score = 0;
      const kAnchor = normKey(anchor.p);
      const kCand = normKey(cand.p);

      // 1. Curated pack combo partner
      if (packComboPairs.some((cp) => (cp.kA === kAnchor && cp.kB === kCand) || (cp.kB === kAnchor && cp.kA === kCand))) {
        score += 130;
      }

      // 2. Explicit pairsWith link
      if (Array.isArray(anchor.pairsWith) && anchor.pairsWith.some((pw) => normKey(pw) === kCand)) score += 100;
      if (Array.isArray(cand.pairsWith) && cand.pairsWith.some((pw) => normKey(pw) === kAnchor)) score += 100;

      // 3. Verified safe grammatical pair rule
      if (tryOrderedPairCombo(lang, anchor, cand) || tryOrderedPairCombo(lang, cand, anchor)) score += 80;

      // 4. Current theme pack & appropriate tier cohesion (keep Band 0/1 grounded!)
      if (cand.inCurrentTheme) score += 45;
      else if (anchor.fromTheme && cand.fromTheme) score += 18;
      if (Number(cand.tier || 0) <= startIdx) score += 16;
      else if (Number(cand.tier || 0) >= startIdx + 2) score -= 35;

      // 5. Complementary roles
      const rA = String(anchor.role || "");
      const rB = String(cand.role || "");
      const aIsNoun = rA === "noun" || rA === "noun2";
      const bIsNoun = rB === "noun" || rB === "noun2";
      if (aIsNoun !== bIsNoun) score += 14;
      else if (rA !== rB) score += 6;

      // 6. Healthy spoken substance
      if (!compact) {
        const len = String(cand.p || "").trim().length;
        if (startIdx === 1) score += Math.min(20, len * 1.4);
        else if (len >= 7) score += 10;
      }

      if (cand.hook) score += 6;
      return score;
    }

    while (chosen.length < desiredCount) {
      const anchor = chosen[chosen.length - 1] || chosen[0];
      const remaining = freshPool.filter((c) => !usedKeys.has(normKey(c.p)));
      if (!remaining.length) break;
      remaining.sort((a, b) => scorePair(anchor, b) - scorePair(anchor, a));
      const best = remaining[0];
      chosen.push(best);
      usedKeys.add(normKey(best.p));
    }

    return chosen;
  }

  // ════════════════════════════════════════════════════════════════════════
  // COMPACT AI PROMPT SLICE BUILDER (~250-350 TOKENS)
  // ════════════════════════════════════════════════════════════════════════

  function cefrForBand(band) {
    if (band <= 0) return "A0 / Day-1";
    if (band === 1) return "A1 / Elementary";
    if (band === 2) return "A2 / Conversational";
    return "B1+ / Flowing";
  }

  function buildAiPromptSlice(userFile, lang, opts) {
    const {
      worldContext = {},
      baseLabel = "English",
      langLabel = lang,
      freshCandidates = null,
      isResuming = undefined,
    } = opts || {};

    const prof = ensureLangProfile(userFile, lang);
    const st = prof.stream;
    const band = prof.band;
    const roleMap = buildRoleLookupForLang(lang);
    const catalog = buildCatalogLookup(lang);

    // Known sample: up to 6 rotated conversational known phrases (NEVER sorted by highest exposure!)
    const knownAll = [];
    for (const [nk, rec] of Object.entries(prof.vocab)) {
      if (!rec || rec.state !== "known") continue;
      knownAll.push({
        key: nk,
        p: rec.p,
        conv: isEligibleConversationalOpener(rec.p, nk, roleMap) ? 1 : 0,
      });
    }
    knownAll.sort((a, b) => (b.conv - a.conv) || a.key.localeCompare(b.key));
    const convKnown = knownAll.filter((x) => x.conv === 1);
    const otherKnown = knownAll.filter((x) => x.conv === 0);
    const rotatedConv = rotateArray(convKnown, (st.sessionSeq || 0) * 3);
    const rotatedOther = rotateArray(otherKnown, (st.sessionSeq || 0) * 5);
    const knownSample = rotatedConv.concat(rotatedOther).slice(0, 6).map((x) => x.p);

    // Active focus in working memory (1-2 concepts)
    const activeFocus = [];
    const activeKeys = new Set();
    for (const rawItem of st.activeFocus) {
      if (activeFocus.length >= 2) break;
      const phrase = extractFocusPhrase(rawItem);
      const nk = normKey(phrase);
      if (!nk || activeKeys.has(nk)) continue;
      const vRec = prof.vocab[nk];
      const catRec = catalog.byKey.get(nk);
      const isGraduated = Boolean(vRec && vRec.state === "known" && !vRec.needsReview && !st.interruptedAt);
      if (isGraduated) continue;
      activeKeys.add(nk);
      activeFocus.push({
        p: (vRec && vRec.p) || (catRec && catRec.p) || phrase,
        m: preferRichMeaning(vRec && vRec.m, (rawItem && rawItem.m) || (catRec && catRec.m) || ""),
        exposures: vRec ? Number(vRec.exposures || 0) : 0,
        ...(vRec && vRec.needsReview ? { needsReview: true } : {}),
      });
    }

    // Firewall-verified fresh targets: ONLY 1-2 brand-new concepts (total activeFocus + freshTarget <= 3 for Band 0-2!)
    const maxTotal = band >= 3 ? 5 : 3;
    const maxFresh = Math.max(1, Math.min(2, maxTotal - activeFocus.length));
    const knownKeys = new Set(
      Object.entries(prof.vocab)
        .filter(([, r]) => r && (r.state === "known" || (Number(r.exposures || 0) >= 3 && !r.needsReview)))
        .map(([k]) => k)
    );

    let candPool = Array.isArray(freshCandidates) && freshCandidates.length ? freshCandidates : null;
    if (!candPool) {
      const { pack } = pickThemeForSession(lang, (st.sessionSeq || 0) + 1, st.recentTopics, {}, worldContext, userFile);
      const res = pickChunksForUser({
        lang,
        startIdx: band,
        userFile,
        sessionSeed: (st.sessionSeq || 0) + 1,
        themePack: pack,
        maxChunks: 8,
      });
      candPool = res.picked || [];
    }

    const freshTarget = [];
    const pickedFreshKeys = new Set();
    for (const raw of candPool) {
      if (freshTarget.length >= maxFresh) break;
      const phrase = extractFocusPhrase(raw);
      const nk = normKey(phrase);
      if (!nk || knownKeys.has(nk) || activeKeys.has(nk) || pickedFreshKeys.has(nk)) continue;
      pickedFreshKeys.add(nk);
      const catRec = catalog.byKey.get(nk);
      const item = {
        p: (catRec && catRec.p) || phrase,
        m: preferRichMeaning(raw && (raw.m || raw.meaning), catRec && catRec.m),
      };
      const hook = sanitizeCompanionTip((raw && raw.hook) || (catRec && catRec.hook) || "");
      if (hook) item.hook = hook;
      freshTarget.push(item);
    }

    const interruptedMs = toTimestampMs(st.interruptedAt);
    const interruptedAgoMin = interruptedMs > 0
      ? Math.max(0, Math.round((Date.now() - interruptedMs) / 60000))
      : null;
    const resumingFlag = isResuming !== undefined
      ? Boolean(isResuming)
      : Boolean(st.interruptedAt && activeFocus.length > 0);

    return {
      schema: SCHEMA_VERSION,
      lang,
      langLabel: sanitizeEnglish(langLabel || lang),
      baseLabel: sanitizeEnglish(baseLabel || "English"),
      level: prof.level,
      band,
      cefr: cefrForBand(band),
      pace: "unhurried-eyes-free",
      knownSample,
      activeFocus,
      freshTarget,
      resumeContext: {
        isResuming: resumingFlag,
        threadSummary: st.threadSummary || "",
        lastSpokenSnippet: st.lastSpokenSnippet || "",
        stepInArc: st.stepInArc || "anchor",
        interruptedAgoMin,
        sessionSeq: st.sessionSeq || 0,
      },
      recentTopics: st.recentTopics.slice(0, 8),
      world: {
        dayName: sanitizeEnglish((worldContext && worldContext.dayName) || "today"),
        timeOfDay: sanitizeEnglish((worldContext && worldContext.timeOfDay) || "morning"),
        moment: formatMomentPhrase(worldContext),
      },
    };
  }

  // ════════════════════════════════════════════════════════════════════════
  // GLOSS CLASSIFICATION & 10 ROTATING CASUAL CONVERSATIONAL FLOWS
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
    const nonNounSignals = /\b(please|thank|thanks|while|bit|moment|second|minute|more|same|of these|worries|problem|drama|way|rush|good|fine|nice|great|ready|tired|hungry|warm|cold|slowly)\b/;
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

  function cleanThemeTopic(theme) {
    const title = sanitizeEnglish((theme && theme.title) || "everyday life")
      .replace(/\s*&\s*/g, " and ")
      .toLowerCase();
    return title || "everyday life";
  }

  function countWord(n) {
    if (n === 1) return "one";
    if (n === 2) return "two";
    if (n === 3) return "three";
    return String(n);
  }

  // 10 distinct casual Beat 0 welcomes (include day, tod, momentClause cleanly!)
  function buildWelcomeLine(styleIdx, ctx) {
    const { day, tod, momentClause, greetGloss, needGreetGloss, themeTopic, count, compactMode } = ctx;
    const g = needGreetGloss ? `That's ${greetGloss}. ` : "";
    const numW = countWord(count);
    if (compactMode) {
      const compactV = [
        `${g}${day} ${tod} ${momentClause}, hanging out with ${numW} natural phrases for ${themeTopic}.`,
        `${g}Happy ${day} ${tod} ${momentClause}, easing into ${numW} phrases around ${themeTopic}.`,
        `${g}Easy ${day} ${tod} vibe ${momentClause}, just ${numW} handy lines for ${themeTopic}.`,
        `${g}Good ${tod} on a ${day} ${momentClause}, sitting with ${numW} phrases from ${themeTopic}.`,
        `${g}Glad to hang out this ${day} ${tod} ${momentClause} with ${numW} real lines.`,
        `${g}Nice ${day} ${tod} groove ${momentClause}, tuning into ${numW} everyday phrases.`,
        `${g}Keeping ${day} ${tod} unhurried ${momentClause} with ${numW} local favorites.`,
        `${g}Settling into ${day} ${tod} ${momentClause}, just ${numW} phrases for ${themeTopic}.`,
        `${g}Smooth ${day} ${tod} rhythm ${momentClause}, taking ${numW} lines nice and easy.`,
        `${g}Good company this ${day} ${tod} ${momentClause} with ${numW} phrases for ${themeTopic}.`,
      ];
      return compactV[styleIdx % compactV.length];
    }
    const variants = [
      `${g}Easy ${day} ${tod} ${momentClause}. No rush, let's sit with ${numW} phrases for ${themeTopic}.`,
      `${g}Happy ${day} ${tod} ${momentClause}. Just ${numW} relaxed phrases around ${themeTopic} today.`,
      `${g}Good ${tod} on a ${day} ${momentClause}. Let's hang out with ${numW} natural phrases for ${themeTopic}.`,
      `${g}Nice to be in your ear this ${day} ${tod} ${momentClause} with ${numW} everyday words.`,
      `${g}Unhurried ${day} ${tod} pace ${momentClause}. Let's take ${numW} phrases from ${themeTopic} slowly.`,
      `${g}Glad to keep you company this ${day} ${tod} ${momentClause} around ${themeTopic}.`,
      `${g}Settling into ${day} ${tod} ${momentClause}, just ${numW} easy phrases to let sink in.`,
      `${g}Hope your ${day} ${tod} feels light ${momentClause}. Only ${numW} connected phrases here.`,
      `${g}Chill ${day} ${tod} rhythm ${momentClause}. Let's breathe through ${numW} real phrases together.`,
      `${g}No screens needed this ${day} ${tod} ${momentClause}, just ${numW} local phrases in your ear.`,
    ];
    return variants[styleIdx % variants.length];
  }

  // 10 distinct casual Interrupted-Resume welcomes
  function buildResumeLine(styleIdx, ctx) {
    const { day, tod, momentClause, greetGloss, needGreetGloss, themeTopic, carryGloss } = ctx;
    const g = needGreetGloss ? `That's ${greetGloss}. ` : "";
    const variants = [
      `${g}Picking up right where we left off this ${day} ${tod} ${momentClause}, still near ${themeTopic}.`,
      `${g}Welcome back this ${day} ${tod} ${momentClause}. Picking up that same thread around ${carryGloss}.`,
      `${g}Right back in the groove this ${day} ${tod} ${momentClause}, starting from where we paused.`,
      `${g}Good to hear you again this ${day} ${tod} ${momentClause}, picking up right in the same spot.`,
      `${g}Jumping back in smoothly this ${day} ${tod} ${momentClause} with that thread around ${themeTopic}.`,
      `${g}Easy ${day} ${tod} pickup ${momentClause}, right in the same neighborhood we paused in.`,
      `${g}Back together this ${day} ${tod} ${momentClause}. No need to restart, we are right near ${carryGloss}.`,
      `${g}Sliding right back into ${themeTopic} this ${day} ${tod} ${momentClause}, nice and unhurried.`,
      `${g}Glad to pick up the thread this ${day} ${tod} ${momentClause}, starting gently from ${carryGloss}.`,
      `${g}Right where you paused this ${day} ${tod} ${momentClause}, staying relaxed around ${themeTopic}.`,
    ];
    return variants[styleIdx % variants.length];
  }

  // 10 distinct Beat N (>0) continuations (NEVER re-greets like a fresh tape!)
  function buildContinuationLine(styleIdx, ctx) {
    const { day, tod, momentClause, themeTopic, count, hasCarry } = ctx;
    const numW = countWord(count);
    if (hasCarry) {
      const carryV = [
        `Still right here ${momentClause}, carrying one warm thread forward into ${themeTopic}.`,
        `Keeping that easy groove ${momentClause} as we bring one familiar phrase into ${themeTopic}.`,
        `Moving gently along this ${tod} ${momentClause}, connecting what is fresh with ${themeTopic}.`,
        `Staying unhurried ${momentClause}, threading one phrase forward alongside fresh ${themeTopic}.`,
        `No rush this ${day} ${tod} ${momentClause}, letting our last thread open right into ${themeTopic}.`,
        `Riding that calm rhythm ${momentClause} while we blend one familiar line into ${themeTopic}.`,
        `Still keeping you company ${momentClause}, linking that last concept into ${themeTopic}.`,
        `Easy pace ${momentClause}, nudging our conversation gently across into ${themeTopic}.`,
        `Drifting smoothly into ${themeTopic} ${momentClause} without dropping the thread we started.`,
        `Taking our time this ${tod} ${momentClause}, keeping one warm phrase close as we explore ${themeTopic}.`,
      ];
      return carryV[styleIdx % carryV.length];
    }
    const variants = [
      `Still right here ${momentClause}, easing over to ${themeTopic} with ${numW} connected phrases.`,
      `Keeping you company this ${day} ${tod} ${momentClause}, next up are ${numW} natural phrases for ${themeTopic}.`,
      `Moving gently along ${momentClause}, opening up a quiet pocket of ${themeTopic}.`,
      `As this ${tod} rolls on ${momentClause}, let's sit with ${numW} fresh phrases from ${themeTopic}.`,
      `Staying in an unhurried groove ${momentClause}, sliding casually into ${themeTopic}.`,
      `No rush at all this ${day} ${tod} ${momentClause}, just ${numW} real phrases around ${themeTopic}.`,
      `Still hanging out ${momentClause}, and another everyday corner just came up: ${themeTopic}.`,
      `Picking up a fresh thread this ${tod} ${momentClause} with ${numW} usable phrases for ${themeTopic}.`,
      `Drifting smoothly into ${themeTopic} ${momentClause}, taking just ${numW} phrases at an easy pace.`,
      `Riding that relaxed rhythm this ${tod} ${momentClause} with ${numW} local favorites.`,
    ];
    return variants[styleIdx % variants.length];
  }

  // 10 distinct casual setups for introducing a concept (Band 0 warm, Band 1 crisp)
  function buildConceptSetup(styleIdx, slot, kind, gloss, ctx, crisp) {
    const bareVerb = gloss.replace(/^to\s+/i, "");
    const qClean = gloss.replace(/\?+$/, "");
    const { tod } = ctx;
    const s = (styleIdx + slot * 3) % 10;

    if (crisp) {
      if (kind === "noun") {
        const arr = [
          `Picture ${gloss} right in front of you:`,
          `First everyday anchor here, ${gloss}:`,
          `In this moment, ${gloss} comes up as:`,
          `Next real detail in view, ${gloss}:`,
          `Hear how naturally locals say ${gloss}:`,
          `Bring ${gloss} cleanly into your ear:`,
          `Notice how light ${gloss} sounds:`,
          `Catch this everyday word for ${gloss}:`,
          `Pair that scene right with ${gloss}:`,
          `One more grounded piece, ${gloss}:`,
        ];
        return arr[s];
      }
      if (kind === "infinitive") {
        const arr = [
          `When the mood hits to ${bareVerb}:`,
          `Everyday action to ${bareVerb} is:`,
          `Picture wanting to ${bareVerb} now:`,
          `Hear how casually locals say to ${bareVerb}:`,
          `Next natural move here, to ${bareVerb}:`,
          `Catch this smooth verb for to ${bareVerb}:`,
          `Whenever you want to ${bareVerb}:`,
          `Bring the action to ${bareVerb} in:`,
          `Notice how relaxed to ${bareVerb} sounds:`,
          `Handy daily verb to ${bareVerb}:`,
        ];
        return arr[s];
      }
      if (kind === "question") {
        const arr = [
          `To lean in and ask ${qClean}:`,
          `Casual local way to ask ${qClean}:`,
          `When you want to ask ${qClean}:`,
          `Hear how smoothly people ask ${qClean}:`,
          `Friendly everyday ask for ${qClean}:`,
          `Drop this relaxed line to ask ${qClean}:`,
          `Catch this quick question for ${qClean}:`,
          `Ask ${qClean} nice and naturally:`,
          `No stiffness needed to ask ${qClean}:`,
          `Easy way to check in and ask ${qClean}:`,
        ];
        return arr[s];
      }
      const arr = [
        `When you want to say ${gloss}:`,
        `Everyday local phrase for ${gloss}:`,
        `Hear how warm ${gloss} sounds here:`,
        `Catch this casual line for ${gloss}:`,
        `Next easy expression, ${gloss}:`,
        `Locals drop ${gloss} like this:`,
        `Bring ${gloss} right into the scene:`,
        `Natural way to say ${gloss} out loud:`,
        `Notice how effortless ${gloss} feels:`,
        `Keep ${gloss} close for casual chat:`,
      ];
      return arr[s];
    }

    // Band 0 warm unhurried setups (~46-62 chars)
    if (kind === "noun") {
      const arr = [
        `Start with something concrete, picture ${gloss} right here:`,
        `Anchor the moment with ${gloss}, spoken simply as:`,
        `When ${gloss} catches your eye this ${tod}, locals say:`,
        `Right in this scene sits ${gloss}, nice and clear:`,
        `Ease into the image of ${gloss}, you'll hear it as:`,
        `Pair this quiet moment with ${gloss}, called simply:`,
        `Another real piece in the same scene is ${gloss}:`,
        `Listen how softly ${gloss} lands in everyday speech:`,
        `Picture ${gloss} right beside you; locals call it:`,
        `Bring ${gloss} gently into your ear right now:`,
      ];
      return arr[s];
    }
    if (kind === "infinitive") {
      const arr = [
        `When the easy urge hits to ${bareVerb}, locals reach for:`,
        `Start with a relaxed action you'll use daily, to ${bareVerb}:`,
        `Picture taking time this ${tod} to ${bareVerb}, that's:`,
        `In that exact same mood, wanting to ${bareVerb} is:`,
        `Another natural move for your day is to ${bareVerb}:`,
        `Hear how casually people express to ${bareVerb}:`,
        `Whenever you feel like slowing down to ${bareVerb}:`,
        `Notice how crisp the everyday action to ${bareVerb} sounds:`,
        `Bring the laid-back verb to ${bareVerb} into the scene:`,
        `Next time plans lean toward wanting to ${bareVerb}, hear:`,
      ];
      return arr[s];
    }
    if (kind === "question") {
      const arr = [
        `Say you lean in casually and want to ask ${qClean}:`,
        `When you're curious and want to ask ${qClean}, try:`,
        `Here's the warm, direct way locals ask ${qClean}:`,
        `In everyday chat, asking ${qClean} stays super relaxed:`,
        `If the moment calls for asking ${qClean}, just drop:`,
        `Listen how friendly it sounds when people ask ${qClean}:`,
        `No formality needed when you want to ask ${qClean}:`,
        `Catch this natural everyday question for ${qClean}:`,
        `A breezy local way to check in and ask ${qClean}:`,
        `Whenever you want to ask ${qClean} out loud, reach for:`,
      ];
      return arr[s];
    }
    const arr = [
      `When you feel like saying ${gloss} casually, locals drop:`,
      `Start relaxed this ${tod} with the everyday phrase ${gloss}:`,
      `In this exact moment, ${gloss} comes out nice and easy:`,
      `A short phrase like ${gloss} carries real warmth out loud:`,
      `Hear how naturally locals toss out ${gloss} in real talk:`,
      `Right alongside that mood sits the easy phrase ${gloss}:`,
      `Notice how light ${gloss} feels when nobody is rushing:`,
      `Whenever ${gloss} fits the moment, you'll hear it as:`,
      `Keep ${gloss} close in your ear, spoken simply like this:`,
      `Another favorite casual line locals use for ${gloss}:`,
    ];
    return arr[s];
  }

  // Casual 1-sentence ear/usage intuition (uses chunk.hook when present, or 10 warm fallback voices!)
  // Always >= 52 chars so it genuinely adds human context AND prevents flashcard-echo triggers!
  function buildCasualHook(chunk, styleIdx, slot, kind, gloss) {
    const customHook = sanitizeCompanionTip(chunk && chunk.hook);
    if (customHook && customHook.length >= 45) {
      return customHook.endsWith(".") || customHook.endsWith("!") || customHook.endsWith(":")
        ? customHook
        : `${customHook}.`;
    }
    const bareVerb = gloss.replace(/^to\s+/i, "");
    const qClean = gloss.replace(/\?+$/, "");
    const s = (styleIdx + slot * 4 + 2) % 10;

    if (kind === "noun") {
      const arr = [
        `Let that sound hook straight onto the image of ${gloss}, hear it again at natural pace:`,
        `People drop ${gloss} effortlessly in daily chat once the sound sits in your ear:`,
        `Picture ${gloss} clearly for a beat instead of translating word by word:`,
        `Notice the easy rhythm around ${gloss}, locals never overthink how it rolls out:`,
        `That concrete word for ${gloss} turns up constantly when you are out and about:`,
        `Take a calm breath and hear ${gloss} one more time at normal conversational speed:`,
        `Once your ear recognizes ${gloss}, you start catching it inside longer sentences:`,
        `It is one of those grounded everyday anchors for ${gloss} that sticks fast:`,
        `Just let the melody of ${gloss} settle lightly while you keep moving:`,
        `Hear ${gloss} again smoothly, the exact cadence you would catch on the street:`,
      ];
      return arr[s];
    }
    if (kind === "infinitive") {
      const arr = [
        `Super practical action for wanting to ${bareVerb}, hear it at normal everyday speed:`,
        `People weave to ${bareVerb} into casual plans all week without thinking twice:`,
        `Let the feel of wanting to ${bareVerb} land naturally in your ear once more:`,
        `Notice how smooth to ${bareVerb} sounds when spoken like a friend chatting nearby:`,
        `Zero stiffness around to ${bareVerb}, just picture the relaxed motion behind it:`,
        `Hear to ${bareVerb} again at natural cadence so the rhythm settles comfortably:`,
        `Once to ${bareVerb} clicks, you can pair it with all kinds of simple moments:`,
        `Listen to the easy flow of to ${bareVerb} one more time without rushing:`,
        `That relaxed verb for to ${bareVerb} pops up constantly in casual talk:`,
        `Catch the natural music of to ${bareVerb} again while your mind stays loose:`,
      ];
      return arr[s];
    }
    if (kind === "question") {
      const arr = [
        `Short and friendly for asking ${qClean}, listen to the rising cadence again:`,
        `Notice how relaxed that question for ${qClean} sounds at everyday talking speed:`,
        `Locals ask ${qClean} with that exact warm lilt, hear it smoothly once more:`,
        `No awkwardness at all when asking ${qClean}, let the intonation settle in:`,
        `Catch the easy tone behind asking ${qClean} again at normal conversational pace:`,
        `That quick line for ${qClean} opens doors fast in real conversations:`,
        `Listen again to how effortlessly ${qClean} rolls out when chatting with friends:`,
        `Let the friendly lift of ${qClean} stick in your ear without trying to memorize:`,
        `Hear ${qClean} one more time at natural speed, just like someone leaning over:`,
        `When you hear ${qClean} in real life, that melody jumps right out cleanly:`,
      ];
      return arr[s];
    }
    const arr = [
      `Locals lean on ${gloss} all day long because it keeps conversations warm and easy:`,
      `Notice how natural ${gloss} feels out loud, hear it again at normal talking speed:`,
      `Short lines like ${gloss} carry half the charm of real speech once they feel yours:`,
      `Take an easy breath and catch the everyday cadence of ${gloss} once more:`,
      `You will hear ${gloss} tossed around constantly in relaxed chats, listen again:`,
      `Let the casual warmth of ${gloss} settle into your ear at full natural pace:`,
      `Zero effort needed with ${gloss}, just ride the rhythm as it rolls by again:`,
      `That friendly phrase for ${gloss} fits almost anywhere in casual conversation:`,
      `Hear ${gloss} again smoothly, the way a close friend would drop it beside you:`,
      `Once ${gloss} feels familiar, it pops right into your mouth without translating:`,
    ];
    return arr[s];
  }

  // 10 distinct casual recall-breath invitations (paired with thinkBefore: 1200-1300ms!)
  function buildRecallCue(styleIdx, slot, gloss, isCarryResume) {
    const s = (styleIdx + slot * 3) % 10;
    if (isCarryResume) {
      const arr = [
        `Before I say it, see if ${gloss} floats back on its own:`,
        `Take a quiet second and pull ${gloss} back from where we paused:`,
        `No pressure, check if ${gloss} is still sitting right there:`,
        `Give your ear a beat first, remember how locals say ${gloss}:`,
        `Let ${gloss} surface in your mind for a second before I chime in:`,
        `Pause a breath and see if ${gloss} comes right back:`,
        `Before I jump in, try hearing ${gloss} quietly in your head:`,
        `Quick relaxed check-in from last time, bring back ${gloss}:`,
        `Take an unhurried second to recall ${gloss} on your own:`,
        `See if your ear still holds onto ${gloss} right now:`,
      ];
      return arr[s];
    }
    const arr = [
      `Now pause a breath, before I say it, pull back ${gloss}:`,
      `Drift back for a second and try hearing ${gloss} first:`,
      `See if ${gloss} floats right back into your head now:`,
      `Before I chime in, catch that phrase for ${gloss}:`,
      `Take a calm second and bring back ${gloss}:`,
      `Let your ear reach back lightly for ${gloss}:`,
      `No rush at all, try recalling ${gloss} quietly first:`,
      `Pause a beat and see if ${gloss} lands on its own:`,
      `Picture the moment again and bring back ${gloss}:`,
      `Give yourself a relaxed second to recall ${gloss}:`,
    ];
    return arr[s];
  }

  // 10 distinct combo discovery lines (ONLY emitted when findNaturalCombo returns a REAL grammatical combo!)
  function buildComboLead(styleIdx, gA, gB) {
    const arr = [
      `Now notice how cleanly ${gA} and ${gB} click into one real line:`,
      `Hear what happens when ${gA} meets ${gB} in everyday speech:`,
      `Listen how naturally those two fit together for ${gA} and ${gB}:`,
      `Picture saying it in real life, letting ${gA} flow right into ${gB}:`,
      `Notice how effortlessly ${gA} pairs up with ${gB} out loud:`,
      `Catch the real-world click when ${gA} and ${gB} join up:`,
      `Hear those exact two pieces lock together around ${gA} and ${gB}:`,
      `That is the magic, ${gA} and ${gB} turn straight into one live phrase:`,
      `Listen how smooth ${gA} and ${gB} sound as a single real moment:`,
      `Let ${gA} and ${gB} click together cleanly at natural speed:`,
    ];
    return arr[styleIdx % arr.length];
  }

  // 10 distinct warm eyes-free closing lines
  function buildClosingLine(styleIdx, ctx, crisp) {
    const { day, tod, momentClause, themeTopic } = ctx;
    if (crisp) {
      const arr = [
        `Smooth rhythm ${momentClause}, staying right with you.`,
        `Easy pace around ${themeTopic}, no rush at all.`,
        `Nice and steady this ${tod}, I am right here.`,
        `Clean eyes-free groove ${momentClause}.`,
        `Unhurried flow this ${day} ${tod}.`,
        `Keep riding that relaxed pace ${momentClause}.`,
        `Light and natural ${momentClause}, zero pressure.`,
        `Great ear this ${tod}, taking it nice and slow.`,
        `Everything settling smoothly ${momentClause}.`,
        `Easy listening groove for your ${day} ${tod}.`,
      ];
      return arr[styleIdx % arr.length];
    }
    const arr = [
      `That is plenty for this stretch ${momentClause}, just let those sit lightly.`,
      `No rushing at all ${momentClause}, your ear holds way more when it stays relaxed.`,
      `Take a calm breath and carry those lightly through your ${day} ${tod}.`,
      `Notice how familiar ${themeTopic} already feels without looking at a single screen.`,
      `Zero study pressure ${momentClause}, just easy company while those sink in.`,
      `Keep your shoulders loose ${momentClause}, we will pick right back up whenever you want.`,
      `Unhurried and clear, that is all it takes to make real speech stick this ${tod}.`,
      `Let those settle quietly in the background as your ${day} ${tod} moves along.`,
      `Easy as hanging out with a friend ${momentClause}, staying right beside you.`,
      `Nice calm pocket of ${themeTopic} ${momentClause}, no need to force a thing.`,
    ];
    return arr[styleIdx % arr.length];
  }

  // ════════════════════════════════════════════════════════════════════════
  // AUTHENTIC NATIVE COMPANION FLOW LINES FOR ALL 18 LANGUAGES (BAND 2 & 3+)
  // NEVER used at Band 0 or Band 1 (strict 0 unexplained words invariant!)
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
    ],
    "zh-HK": [
      "就咁輕輕鬆鬆聽住其實好舒服，唔使急住去諗每個字點譯，跟住平時傾偈嘅節奏就得，越聽會越覺得順耳。",
      "平時大家傾偈本來就好隨意，幾句簡單嘅說話連埋一齊，自然就可以講得好清楚，完全唔使講到好似背書咁。",
      "你慢慢聽就會發覺，熟咗呢啲日常講法之後，成段對話聽落順耳好多，完全冇壓力，成個人都輕鬆晒。",
      "趁住而家有少少空閒時間，當係同老朋友隨便傾下偈，聽聽下個語感自己就會出嚟，根本唔使死記硬背。",
      "生活入面最常聽到嘅就係呢啲自然又貼地嘅句子，多聽幾次，下次遇到一樣嘅情況好快就可以自然講出口。",
      "唔使急，順住呢個舒服嘅節奏一路聽落去，你會發覺自己明嘅比想像中多好多，聽得越耐就越有信心。",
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

  function buildThemeWhy(theme, startIdx, momentClause, isSimpler, isResuming, count) {
    const title = sanitizeEnglish((theme && theme.title) || "Everyday Conversation");
    const topic = cleanThemeTopic(theme);
    if (isSimpler) {
      return sanitizeEnglish(`Slowing down with these same ${title} phrases so every word feels effortless ${momentClause}.`);
    }
    if (isResuming) {
      return sanitizeEnglish(`Picking up your ${title} thread right where you paused ${momentClause}.`);
    }
    if (startIdx >= 3) {
      return sanitizeEnglish(`Staying mostly in the language around ${topic} ${momentClause}.`);
    }
    if (startIdx === 2) {
      return sanitizeEnglish(`Weaving ${countWord(count)} real ${topic} phrases inside natural local sentences ${momentClause}.`);
    }
    return sanitizeEnglish(`Taking an unhurried pause with ${countWord(count)} connected ${topic} phrases ${momentClause}.`);
  }

  // ════════════════════════════════════════════════════════════════════════
  // CORE LIGHTWEIGHT EYES-FREE COMPOSER (composeEyesFreeTurn)
  // ════════════════════════════════════════════════════════════════════════

  function composeEyesFreeTurn(cfg) {
    const c = cfg || {};
    const lang = c.lang || "es-AR";
    const userFile = (c.userFile && typeof c.userFile === "object") ? c.userFile : null;
    const prof = userFile && userFile.languages && userFile.languages[lang] ? userFile.languages[lang] : null;
    const streamState = (prof && prof.stream && typeof prof.stream === "object") ? prof.stream : null;

    const simplerFrom = (c.simplerFromBeat && Array.isArray(c.simplerFromBeat.chunks) && c.simplerFromBeat.chunks.length)
      ? c.simplerFromBeat
      : null;
    const isSimpler = Boolean(simplerFrom);

    // Derive band from explicit startIdx OR userFile continuous level
    let startIdx = c.startIdx !== undefined && c.startIdx !== null
      ? Math.max(0, Math.min(6, Number(c.startIdx) || 0))
      : (prof ? Math.min(3, Math.max(0, Math.floor(Number(prof.level || 0)))) : 0);

    if (isSimpler && Number.isFinite(Number(simplerFrom.bandProf))) {
      const prevBand = Math.max(0, Math.min(6, Number(simplerFrom.bandProf)));
      if (c.startIdx === undefined || startIdx >= prevBand) {
        startIdx = Math.max(0, prevBand - 1);
      }
    }

    const goalIdx = Math.max(startIdx, Math.min(6, Number(c.goalIdx) || startIdx));
    const secondLang = (c.secondLang && c.secondLang !== "none" && c.secondLang !== lang) ? c.secondLang : "none";
    const heardConcepts = (c.heardConcepts && typeof c.heardConcepts === "object") ? c.heardConcepts : {};
    const beatNum = Math.max(0, Number(c.beatNum) || 0);
    const seqOffset = streamState ? Number(streamState.sessionSeq || 0) : 0;
    const sessionSeed = Number.isFinite(Number(c.sessionSeed))
      ? Number(c.sessionSeed)
      : Math.floor(Date.now() / 1000);

    const recentThemeIds = [
      ...(Array.isArray(c.recentThemeIds) ? c.recentThemeIds : []),
      ...(streamState && Array.isArray(streamState.recentTopics) ? streamState.recentTopics : []),
    ];
    const recentOpeners = streamState && Array.isArray(streamState.recentOpeners) ? streamState.recentOpeners : [];
    const excludePhrases = Array.isArray(c.excludePhrases) ? c.excludePhrases : [];

    const world = (c.worldContext && typeof c.worldContext === "object") ? c.worldContext : {
      dayName: "today",
      timeOfDay: "morning",
      clockStr: "",
      activity: "auto",
      customNote: "",
    };

    if (secondLang !== "none") {
      return {
        schema: SCHEMA_VERSION,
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
        turns: [],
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

    const { map: knowMap, knownKeys } = indexKnowledgeForLang(heardConcepts, userFile, lang);
    const knownOpeners = pickKnownOpenerPhrases(heardConcepts, lang, sessionSeed + seqOffset * 3, beatNum, 3, userFile, recentOpeners);
    const chosenKnown = knownOpeners.length ? knownOpeners[0] : null;
    const greetAlreadyKnown = knownKeys.has(normKey(greet.p));

    const tdb = getThemesDb();
    const allThemes = (tdb && Array.isArray(tdb.THEMES) && tdb.THEMES.length) ? tdb.THEMES : FALLBACK_THEMES;
    const catalog = buildCatalogLookup(lang);

    // Check interruption & activeFocus continuity
    const isInterruptedResume = Boolean(
      !isSimpler &&
      beatNum === 0 &&
      streamState &&
      streamState.interruptedAt &&
      Array.isArray(streamState.activeFocus) &&
      streamState.activeFocus.length > 0
    );

    const excludeSet = new Set(excludePhrases.map((s) => normKey(s)).filter(Boolean));
    let carryChunk = null;

    function resolveActiveFocusChunk(rawItem) {
      const phrase = extractFocusPhrase(rawItem);
      const nk = normKey(phrase);
      if (!nk) return null;
      const cat = catalog.byKey.get(nk);
      const vRec = prof && prof.vocab && prof.vocab[nk];
      const kRec = knowMap.get(nk);
      const meaning = preferRichMeaning(
        (rawItem && typeof rawItem === "object" && (rawItem.m || rawItem.meaning)) || "",
        preferRichMeaning(vRec && vRec.m, preferRichMeaning(cat && cat.m, kRec && kRec.meaning))
      );
      return {
        p: preferRichPhrase(cat && cat.p, preferRichPhrase(vRec && vRec.p, phrase)),
        m: meaning || "everyday phrase",
        role: (cat && cat.role) || "phrase",
        line: (cat && cat.line) || phrase,
        hook: (cat && cat.hook) || "",
        pairsWith: (cat && cat.pairsWith) || null,
        combo: (cat && cat.combo) || null,
        lang,
        fromTheme: Boolean(cat && cat.fromTheme),
        themeId: (cat && cat.themeId) || null,
        source: isInterruptedResume ? "resume" : "learning",
      };
    }

    if (!isSimpler && streamState && Array.isArray(streamState.activeFocus) && streamState.activeFocus.length > 0) {
      for (const item of streamState.activeFocus) {
        const cand = resolveActiveFocusChunk(item);
        if (!cand) continue;
        const nk = normKey(cand.p);
        if (isInterruptedResume) {
          // Resuming from interruption deliberately returns to the paused concept
          carryChunk = cand;
          break;
        }
        // Continuous beat > 0: only carry if NOT explicitly excluded AND NOT already graduated to known
        if (beatNum > 0 && !excludeSet.has(nk) && !knownKeys.has(nk)) {
          carryChunk = cand;
          break;
        }
      }
    }

    // Pick theme (staying in the SAME neighborhood when resuming an interrupted stream or stepping down Simpler!)
    let { theme, pack } = pickThemeForSession(lang, sessionSeed + beatNum + seqOffset, recentThemeIds, heardConcepts, world, userFile);

    if (isSimpler) {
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
    } else if (isInterruptedResume) {
      const carryThemeId = (carryChunk && carryChunk.themeId) || (streamState && streamState.recentTopics && streamState.recentTopics[0]) || null;
      if (carryThemeId) {
        const matched = allThemes.find((t) => t.id === carryThemeId);
        if (matched) {
          theme = matched;
          pack = (tdb && tdb.PACKS && tdb.PACKS[lang] && tdb.PACKS[lang][theme.id]) || null;
        }
      }
    }

    const effectiveExclude = (beatNum === 0 && !isSimpler && !isInterruptedResume)
      ? [...excludePhrases, greet.p]
      : excludePhrases.slice();

    const styleIdx = Math.abs((Number(sessionSeed) || 0) + beatNum * 3 + seqOffset * 7) % 10;
    const compact = isCompactScript(lang);
    const nativeFlows = getNativeFlowLines(lang);

    const turns = [];
    const sayEn = (txt, opts) => {
      const clean = sanitizeEnglish(txt);
      if (!clean) return;
      turns.push({ lang: "en", say: clean, ...(opts || {}) });
    };
    const sayTg = (txt, opts) => {
      const clean = String(txt || "").trim();
      if (!clean) return;
      const mergedOpts = { pauseAfter: 450, ...(opts || {}) };
      turns.push({ lang, say: clean, ...mergedOpts });
    };

    let openerSpokenText = greet.p;
    function emitTargetOpener() {
      if (chosenKnown) {
        const kNorm = normKey(chosenKnown);
        const gNorm = normKey(greet.p);
        if (kNorm === gNorm) {
          openerSpokenText = greet.p;
        } else if (SELF_GREETING_KEYS.has(kNorm)) {
          openerSpokenText = formatKnownOpenerClause(lang, chosenKnown);
        } else {
          const tail = formatKnownOpenerClause(lang, chosenKnown);
          openerSpokenText = isCjk(lang) ? `${greet.p}${tail}` : `${greet.p} ${tail}`;
        }
      } else {
        openerSpokenText = greet.p;
      }
      sayTg(openerSpokenText, { pauseAfter: 450 });
    }

    function normalizeSimplerChunks(rawList) {
      const seen = new Set();
      const out = [];
      for (const raw of rawList) {
        if (!raw || !raw.p) continue;
        const p = String(raw.p).trim();
        const nk = normKey(p);
        if (!nk || seen.has(nk)) continue;
        seen.add(nk);
        const cat = catalog.byKey.get(nk);
        out.push({
          p,
          m: preferRichMeaning(raw.m || "", (cat && cat.m) || "everyday phrase"),
          role: raw.role || (cat && cat.role) || "phrase",
          line: (raw.line && String(raw.line).trim()) || (cat && cat.line) || p,
          hook: sanitizeCompanionTip(raw.hook || (cat && cat.hook) || ""),
          combo: raw.combo || (cat && cat.combo) || null,
          lang: raw.lang || lang,
          source: "learning",
        });
      }
      return out;
    }

    let spokenChunks = [];
    let stepInArc = "anchor";

    // ══════════════════════════════════════════════════════════════════════
    // PATH A: REAL SIMPLER STEP-DOWN (cfg.simplerFromBeat)
    // Exact same words/theme, extra slow & gentle breathing room, ZERO word-soup!
    // ══════════════════════════════════════════════════════════════════════
    if (isSimpler) {
      stepInArc = "deepen";
      const exactChunks = normalizeSimplerChunks(simplerFrom.chunks);
      const activeChunks = exactChunks.slice(0, Math.min(exactChunks.length, 3));
      spokenChunks = activeChunks;
      const glosses = activeChunks.map((x) => enGloss(x, false));
      const allowedStrict = [
        ...activeChunks.map((x) => normStrictChars(x.p)),
        normStrictChars(greet.p),
        ...(chosenKnown ? [normStrictChars(chosenKnown)] : []),
      ].filter(Boolean);
      const combo = findNaturalCombo(lang, activeChunks, pack, allowedStrict, startIdx <= 1);

      emitTargetOpener();
      const greetBit = (!chosenKnown && !greetAlreadyKnown) ? `That's ${greet.m}. ` : "";
      sayEn(`${greetBit}Let's slow right down with those exact ${countWord(activeChunks.length)} phrases this ${day} ${tod} ${momentClause}.`);

      const simplerLeads = [
        (g) => `First one, nice and slow, ${g}:`,
        (g) => `Next from just now, ${g}:`,
        (g) => `And at an easy pace, ${g}:`,
      ];

      for (let i = 0; i < activeChunks.length; i++) {
        const ch = activeChunks[i];
        const g = glosses[i];
        const kind = classifyGloss(ch, g);
        sayEn(simplerLeads[i % simplerLeads.length](g));
        sayTg(soloTarget(lang, ch), { slow: true, pauseAfter: 800 });
        if (startIdx >= 2 && hasDistinctLine(ch)) {
          sayEn(`Listen how naturally ${g} sits inside a full local line:`);
          sayTg(ensureSentencePunct(lang, ch.line), { pauseAfter: 650 });
        } else {
          sayEn(buildCasualHook(ch, styleIdx, i, kind, g));
          sayTg(soloTarget(lang, ch), { pauseAfter: 550 });
        }
      }

      // Gentle recall pass with 1300ms thinkBefore silence (NO word-soup!)
      for (let i = 0; i < activeChunks.length; i++) {
        sayEn(buildRecallCue(styleIdx, i, glosses[i], false));
        sayTg(soloTarget(lang, activeChunks[i]), { thinkBefore: 1300, pauseAfter: 700 });
      }

      if (combo) {
        sayEn(buildComboLead(styleIdx, enGloss(combo.a, false), enGloss(combo.b, false)));
        sayTg(combo.text, { slow: true, pauseAfter: 750 });
        sayTg(combo.text, { pauseAfter: 600 });
      }

      sayEn(`Way calmer at that pace ${momentClause}, zero rush at all.`);
    }

    // ══════════════════════════════════════════════════════════════════════
    // PATH B: BAND 3+ (B1–C2 / FLUENT MONOLOGUE — 5–8 CHUNKS, 72–92% TARGET)
    // ══════════════════════════════════════════════════════════════════════
    else if (startIdx >= 3) {
      stepInArc = "advance";
      const customChunks = Array.isArray(c.verifiedChunks) && c.verifiedChunks.length ? c.verifiedChunks : null;
      const desiredCount = compact ? 7 : 6;
      const pickRes = customChunks
        ? { picked: customChunks }
        : pickRichLineChunks({
            lang,
            startIdx,
            heardConcepts,
            userFile,
            chapterNum: beatNum + 1,
            sessionSeed: sessionSeed + beatNum * 11 + seqOffset * 5,
            themePack: pack,
            seedSpec: c.seedSpec || null,
            excludePhrases: effectiveExclude,
          }, desiredCount);

      const pool = [];
      const seenPool = new Set();
      if (carryChunk) {
        pool.push(carryChunk);
        seenPool.add(normKey(carryChunk.p));
      }
      for (const item of (pickRes.picked || [])) {
        if (pool.length >= desiredCount) break;
        const nk = normKey(item.p);
        if (!nk || seenPool.has(nk)) continue;
        seenPool.add(nk);
        pool.push(item);
      }
      spokenChunks = pool;

      const f0 = nativeFlows[(styleIdx) % nativeFlows.length];
      const f1 = nativeFlows[(styleIdx + 2) % nativeFlows.length];
      const f2 = nativeFlows[(styleIdx + 4) % nativeFlows.length];
      const f3 = nativeFlows[(styleIdx + 1) % nativeFlows.length];
      const f4 = nativeFlows[(styleIdx + 3) % nativeFlows.length];

      if (beatNum === 0) {
        emitTargetOpener();
        if (isInterruptedResume) {
          sayEn(`Picking right back up this ${day} ${tod} ${momentClause}, staying in the flow.`);
        } else {
          sayEn(`Happy ${day} ${tod} ${momentClause}, staying mostly in the language.`);
        }
      } else {
        sayTg(f0, { pauseAfter: 500 });
        const contB3 = [
          `Still with you ${momentClause}, staying right in the flow.`,
          `Rolling right along this ${tod} ${momentClause}.`,
          `Keeping the conversation flowing ${momentClause}.`,
          `Right here with you ${momentClause}, let's keep going.`,
          `Staying immersed this ${day} ${tod} ${momentClause}.`,
          `No rush at all ${momentClause}, staying in the language.`,
          `Drifting into ${cleanThemeTopic(theme)} ${momentClause}.`,
          `Keeping the pace natural ${momentClause}.`,
          `Easy eyes-free groove ${momentClause}.`,
          `Riding the rhythm this ${tod} ${momentClause}.`,
        ];
        sayEn(contB3[styleIdx % contB3.length]);
      }

      const lines = [];
      const emittedLineKeys = new Set();
      for (const ch of pool) {
        const txt = ensureSentencePunct(lang, hasDistinctLine(ch) ? ch.line : capFirstTarget(lang, ch.p));
        const sig = normKey(txt);
        if (!sig || emittedLineKeys.has(sig)) continue;
        emittedLineKeys.add(sig);
        lines.push(txt);
      }

      if (beatNum === 0) sayTg(f0, { pauseAfter: 500 });
      const mid = Math.ceil(lines.length / 2);
      for (let i = 0; i < mid; i++) sayTg(lines[i], { pauseAfter: 550 });
      sayTg(f3, { pauseAfter: 550 });

      const midCheckIns = [
        "Easy steady rhythm, catch these next lines:",
        "Staying with that vibe, listen right through:",
        "Nice natural cadence, keep riding the flow:",
        "Great ear today, keeping it moving:",
        "Unhurried pace, hear how smoothly these land:",
        "Right in the pocket, let's keep going:",
        "Light and easy, just keep listening:",
        "Smooth flow so far, staying right on track:",
        "Zero rushing, letting the next thought roll in:",
        "Calm eyes-free cadence, stay right with it:",
      ];
      sayEn(midCheckIns[styleIdx % midCheckIns.length]);

      sayTg(f1, { pauseAfter: 500 });
      for (let i = mid; i < lines.length; i++) sayTg(lines[i], { pauseAfter: 550 });
      sayTg(f2, { pauseAfter: 550 });
      if (compact) sayTg(f4, { pauseAfter: 550 });

      const signOffs = [
        "Easy natural flow.",
        "Right with you.",
        "Nice smooth pace.",
        "Stay with it.",
        "All effortless today.",
        "Great listening groove.",
        "Smooth and relaxed.",
        "Keep rolling easy.",
        "Unhurried and clear.",
        "Right in the pocket.",
      ];
      sayEn(signOffs[styleIdx % signOffs.length]);
    }

    // ══════════════════════════════════════════════════════════════════════
    // PATH C: BAND 2 (A2 / BILINGUAL — 3–4 CONCEPTS WITH AUTHENTIC .line, 45–64% TARGET)
    // ══════════════════════════════════════════════════════════════════════
    else if (startIdx === 2) {
      stepInArc = isInterruptedResume ? "deepen" : "combine";
      const customChunks = Array.isArray(c.verifiedChunks) && c.verifiedChunks.length ? c.verifiedChunks : null;
      const desiredCount = (isInterruptedResume || compact) ? 4 : 3;
      const pickRes = customChunks
        ? { picked: customChunks }
        : pickRichLineChunks({
            lang,
            startIdx,
            heardConcepts,
            userFile,
            chapterNum: beatNum + 1,
            sessionSeed: sessionSeed + beatNum * 9 + seqOffset * 5,
            themePack: pack,
            seedSpec: c.seedSpec || null,
            excludePhrases: effectiveExclude,
          }, desiredCount + 4);

      const pool = [];
      const seenPool = new Set();
      if (carryChunk) {
        pool.push(carryChunk);
        seenPool.add(normKey(carryChunk.p));
      }
      for (const item of (pickRes.picked || [])) {
        if (pool.length >= desiredCount) break;
        const nk = normKey(item.p);
        if (!nk || seenPool.has(nk)) continue;
        seenPool.add(nk);
        pool.push(item);
      }
      spokenChunks = pool;
      const glosses = pool.map((x) => enGloss(x, false));

      const f0 = nativeFlows[(styleIdx) % nativeFlows.length];
      const f1 = nativeFlows[(styleIdx + 2) % nativeFlows.length];
      const f2 = nativeFlows[(styleIdx + 4) % nativeFlows.length];

      if (beatNum === 0) {
        emitTargetOpener();
        const gBit = (!chosenKnown && !greetAlreadyKnown) ? `That's ${greet.m}. ` : "";
        if (isInterruptedResume) {
          sayEn(`${gBit}Picking right back up this ${day} ${tod} ${momentClause}, weaving real lines around ${cleanThemeTopic(theme)}.`);
        } else {
          const b2Welcomes = [
            `${gBit}Happy ${day} ${tod} ${momentClause}, sitting with ${countWord(pool.length)} real lines.`,
            `${gBit}Good ${tod} on a ${day} ${momentClause}, mixing easy English with ${countWord(pool.length)} authentic lines.`,
            `${gBit}Easy ${day} ${tod} groove ${momentClause}, ${countWord(pool.length)} natural phrases inside full speech.`,
            `${gBit}Glad to hang out this ${day} ${tod} ${momentClause} with ${countWord(pool.length)} real sentences.`,
            `${gBit}Unhurried ${day} ${tod} vibe ${momentClause}, easing into ${countWord(pool.length)} natural lines.`,
            `${gBit}Settling into ${day} ${tod} ${momentClause}, catching ${countWord(pool.length)} local favorites.`,
            `${gBit}Hope your ${day} ${tod} feels light ${momentClause}, listening through ${countWord(pool.length)} real lines.`,
            `${gBit}Nice eyes-free rhythm this ${day} ${tod} ${momentClause} around ${cleanThemeTopic(theme)}.`,
            `${gBit}Taking ${day} ${tod} slowly ${momentClause}, hearing ${countWord(pool.length)} phrases in full lines.`,
            `${gBit}Balanced bilingual pace this ${day} ${tod} ${momentClause} with ${countWord(pool.length)} grounded lines.`,
          ];
          sayEn(b2Welcomes[styleIdx % b2Welcomes.length]);
        }
      } else {
        sayEn(buildContinuationLine(styleIdx, {
          day, tod, momentClause, themeTopic: cleanThemeTopic(theme), count: pool.length, hasCarry: Boolean(carryChunk),
        }));
      }

      const b2Bridges = [
        (g) => `First up, listen for ${g} inside a real line:`,
        (g) => `Next in that scene, catch ${g} at natural speed:`,
        (g) => `Keeping the groove moving, notice ${g} right here:`,
        (g) => `Rounding out the moment, hear how ${g} lands:`,
      ];

      for (let i = 0; i < pool.length; i++) {
        const ch = pool[i];
        const g = glosses[i];
        const lineTxt = ensureSentencePunct(lang, hasDistinctLine(ch) ? ch.line : capFirstTarget(lang, ch.p));
        if (i === 0 && isInterruptedResume) {
          sayEn(buildRecallCue(styleIdx, 0, g, true));
          sayTg(soloTarget(lang, ch), { thinkBefore: 1200, pauseAfter: 600 });
          if (normKey(lineTxt) !== normKey(ch.p)) sayTg(lineTxt, { pauseAfter: 650 });
        } else {
          sayEn(b2Bridges[i % b2Bridges.length](g));
          sayTg(soloTarget(lang, ch), { pauseAfter: 450 });
          if (normKey(lineTxt) !== normKey(ch.p)) sayTg(lineTxt, { pauseAfter: 650 });
        }
        if (i === 1) sayTg(f0, { pauseAfter: 600 });
        if (i === pool.length - 1) sayTg(f1, { pauseAfter: 600 });
      }

      // Gentle recall breath on the first phrase + warm native wrap
      if (pool.length >= 2) {
        sayEn(buildRecallCue(styleIdx, 2, glosses[0], false));
        sayTg(soloTarget(lang, pool[0]), { thinkBefore: 1200, pauseAfter: 600 });
        sayTg(ensureSentencePunct(lang, hasDistinctLine(pool[0]) ? pool[0].line : f2), { pauseAfter: 600 });
        sayTg(f2, { pauseAfter: 550 });
      }

      sayEn(buildClosingLine(styleIdx, { day, tod, momentClause, themeTopic: cleanThemeTopic(theme) }, true));
    }

    // ══════════════════════════════════════════════════════════════════════
    // PATH D: BAND 0 (15–32% TARGET) & BAND 1 (28–46% TARGET)
    // ONLY 2–3 CONNECTED CONCEPTS! ZERO UNEXPLAINED WORDS! ZERO WORD-SOUP!
    // ══════════════════════════════════════════════════════════════════════
    else {
      const isBand1 = startIdx === 1;
      const customChunks = Array.isArray(c.verifiedChunks) && c.verifiedChunks.length ? c.verifiedChunks : null;
      const pickRes = customChunks
        ? { picked: customChunks }
        : pickChunksForUser({
            lang,
            startIdx,
            heardConcepts,
            userFile,
            chapterNum: beatNum + 1,
            sessionSeed: sessionSeed + beatNum * 7 + seqOffset * 5,
            themePack: pack,
            seedSpec: c.seedSpec || null,
            maxChunks: 12,
            excludePhrases: effectiveExclude,
          });

      // Strictly 2-3 concepts max!
      // - Fresh Band 0: 2 connected concepts (curated combo pair!) or 3 if resuming 1 carryover + 2 fresh
      // - Band 1: 3 connected concepts (curated combo pair + 1 rich partner!)
      const targetCount = isBand1 ? 3 : (isInterruptedResume ? 3 : 2);
      let picked = customChunks
        ? customChunks.slice(0, Math.min(3, Math.max(2, customChunks.length)))
        : selectConnectedConcepts({
            lang,
            startIdx,
            candidates: pickRes.picked || [],
            themePack: pack,
            desiredCount: targetCount,
            carryChunk,
            seed: sessionSeed + beatNum * 7 + seqOffset * 3,
          });

      if (picked.length < 2 && (pickRes.picked || []).length >= 2) {
        const have = new Set(picked.map((x) => normKey(x.p)));
        for (const cand of pickRes.picked) {
          if (picked.length >= 2) break;
          if (!have.has(normKey(cand.p))) {
            picked.push(cand);
            have.add(normKey(cand.p));
          }
        }
      }

      spokenChunks = picked;
      const glosses = picked.map((x) => enGloss(x, false));
      const allowedStrict = [
        ...picked.map((x) => normStrictChars(x.p)),
        normStrictChars(greet.p),
        ...(chosenKnown ? [normStrictChars(chosenKnown)] : []),
      ].filter(Boolean);
      const combo = findNaturalCombo(lang, picked, pack, allowedStrict, true);
      stepInArc = combo ? "combine" : (isInterruptedResume ? "deepen" : "anchor");

      const ctx = {
        day,
        tod,
        momentClause,
        greetGloss: greet.m,
        needGreetGloss: !chosenKnown && !greetAlreadyKnown,
        themeTopic: cleanThemeTopic(theme),
        count: picked.length,
        carryGloss: glosses[0] || "that phrase",
        hasCarry: Boolean(carryChunk),
        compactMode: isBand1,
      };

      // Opening turn (Target-first on Beat 0, smooth continuation on Beat > 0)
      if (beatNum === 0) {
        emitTargetOpener();
        if (isInterruptedResume) {
          sayEn(buildResumeLine(styleIdx, ctx));
        } else {
          sayEn(buildWelcomeLine(styleIdx, ctx));
        }
      } else {
        sayEn(buildContinuationLine(styleIdx, ctx));
      }

      if (isBand1) {
        // ── BAND 1: UNHURRIED A1 CONVERSATIONAL FLOW (3 CONCEPTS, ~33–43% TARGET) ──
        for (let i = 0; i < picked.length; i++) {
          const ch = picked[i];
          const g = glosses[i];
          const kind = classifyGloss(ch, g);
          if (i === 0 && isInterruptedResume) {
            sayEn(buildRecallCue(styleIdx, 0, g, true));
            sayTg(soloTarget(lang, ch), { thinkBefore: 1200, pauseAfter: 650 });
            sayTg(soloTarget(lang, ch), { pauseAfter: 500 });
          } else {
            sayEn(buildConceptSetup(styleIdx, i, kind, g, ctx, true));
            sayTg(soloTarget(lang, ch), { slow: true, pauseAfter: 750 });
            sayTg(soloTarget(lang, ch), { pauseAfter: 500 });
          }
        }

        // Spaced recall breath + natural combo assembly (no robotic 3x repeats!)
        const shortRecall = [
          (g) => `Before I say it, see if ${g} floats right back:`,
          (g) => `Take a quick breath and bring back ${g}:`,
          (g) => `Pause a beat — remember how locals say ${g}?`,
          (g) => `Catch ${g} in your head before I jump in:`,
          (g) => `Quiet beat — pull ${g} back lightly:`,
          (g) => `See if your ear still has ${g} ready:`,
          (g) => `Let ${g} surface quietly first:`,
          (g) => `Try hearing ${g} in your head right now:`,
          (g) => `Reach back casually for ${g}:`,
          (g) => `One easy beat to recall ${g}:`,
        ];
        const comboConfirms = [
          "Yeah, just like that — hear it once more at everyday speed.",
          "Clean and effortless — let it roll by one more time.",
          "Spot on, zero textbook needed — hear that smooth local rhythm.",
          "Right there — listen how naturally it lands at full pace.",
          "Nice and easy — catch it one last time in flow.",
          "That is literally how people say it — once more, super relaxed.",
          "Smooth click — hear it again without overthinking a thing.",
          "Totally natural — let that cadence sit once more.",
          "Effortless — hear it again at conversational speed.",
          "Just like a local — one more relaxed pass.",
        ];
        const recallSlice = combo ? [0] : picked.map((_, idx) => idx);
        for (const rIdx of recallSlice) {
          sayEn(shortRecall[(styleIdx + rIdx * 3) % 10](glosses[rIdx]));
          sayTg(soloTarget(lang, picked[rIdx]), { thinkBefore: 1200, pauseAfter: 650 });
        }

        // Curated native combo click-together (mental assembly with real thinking pause — ZERO word-soup!)
        if (combo) {
          const cMeaning = combo.m || `${enGloss(combo.a, false)} and ${enGloss(combo.b, false)}`;
          const b1ComboCues = [
            `Now put those two together in your head for ${cMeaning}:`,
            `Try snapping those two pieces together for ${cMeaning}:`,
            `Before I say it, how would you say ${cMeaning}?`,
            `Combine those two casually in your head for ${cMeaning}:`,
            `Take a second and link them up for ${cMeaning}:`,
            `Let those two click together mentally for ${cMeaning}:`,
            `Give it a relaxed beat — put them together for ${cMeaning}:`,
            `See how easily you can build ${cMeaning} right now:`,
            `Snap those two together in your ear for ${cMeaning}:`,
            `Try building ${cMeaning} out of those two pieces:`,
          ];
          sayEn(b1ComboCues[styleIdx % 10]);
          sayTg(combo.text, { thinkBefore: 1300, pauseAfter: 650 });
          sayEn(comboConfirms[styleIdx % 10]);
          sayTg(combo.text, { pauseAfter: 600 });
          const extra = picked.find((x) => x !== combo.a && x !== combo.b);
          if (extra) {
            sayEn(shortRecall[(styleIdx + 5) % 10](enGloss(extra, false)));
            sayTg(soloTarget(lang, extra), { thinkBefore: 1150, pauseAfter: 600 });
          }
        } else {
          const band1Wraps = [
            `Now hear all ${countWord(picked.length)} at natural pace:`,
            `One smooth pass, normal local rhythm:`,
            `Catch each one cleanly at everyday speed:`,
            `Calm closing listen, zero rush:`,
            `Let each phrase land naturally once more:`,
            `Hear those ${countWord(picked.length)} roll effortlessly:`,
            `Easy local cadence, one breath each:`,
            `One last natural pass through those ${countWord(picked.length)}:`,
            `Let the natural rhythm settle right in:`,
            `Hear each phrase cleanly one final time:`,
          ];
          sayEn(band1Wraps[styleIdx % 10]);
          for (let i = 0; i < picked.length; i++) {
            sayTg(soloTarget(lang, picked[i]), { pauseAfter: 550 });
          }
          sayTg(openerSpokenText, { pauseAfter: 500 });
        }

        sayEn(buildClosingLine(styleIdx, ctx, true));
      } else {
        // ── BAND 0: UNHURRIED DAY-1 EYES-FREE COMPANION (2–3 CONCEPTS, ~16–28% TARGET) ──
        const resumeAcks = [
          "Still sitting right there in your ear — nice and easy.",
          "Already feeling way more familiar than the first time.",
          "Clean recall — your ear held right onto that one.",
          "Nice and smooth — let's build right off that.",
          "Easy — that one's already starting to feel like yours.",
          "Still crisp and clear — right where we left off.",
          "You've already got the feel of that one.",
          "Effortless — keeping that warm while we add the next piece.",
          "Right there on the tip of your tongue.",
          "Solid — now let's pair it with one more natural piece.",
        ];
        const b0ComboConfirms = [
          "Yeah, that is literally it — no textbook, no conjugation. Hear it once more at everyday speed.",
          "Right there — two simple pieces turning into real speech. Catch it once more.",
          "Clean and natural — notice how zero textbook rules were needed. One more relaxed listen.",
          "Spot on — that is genuinely how locals put it together. Hear it once more.",
          "Just like that — super chill, super useful. Let it roll by one last time.",
          "Effortless — two words snapping together in real life. Hear it at normal pace.",
          "There it is — listen how smoothly that rolls off the tongue one more time.",
          "Nice and clear — real everyday speech with zero stiffness. Once more.",
          "That is all it takes — hear how light it sounds at conversational speed.",
          "Totally natural — let your ear catch that full rhythm one more time.",
        ];
        const b0ComboPrompts = [
          (cm) => `Now put those two pieces together in your head — how would you say ${cm}?`,
          (cm) => `Before I say it, try snapping both pieces together for ${cm}.`,
          (cm) => `Don't overthink it — combine those two in your head to say ${cm}.`,
          (cm) => `Take a relaxed breath and link them up for ${cm}.`,
          (cm) => `You already have both halves — how does ${cm} sound out loud?`,
          (cm) => `Pause a second and see if ${cm} clicks right into place.`,
          (cm) => `Try putting those two pieces side by side for ${cm}.`,
          (cm) => `Give yourself a quiet beat to build ${cm} right in your head.`,
          (cm) => `Now let both halves meet — how would you say ${cm} casually?`,
          (cm) => `See how effortlessly you can assemble ${cm} from what you just heard.`,
        ];
        for (let i = 0; i < picked.length; i++) {
          const ch = picked[i];
          const g = glosses[i];
          const kind = classifyGloss(ch, g);
          if (i === 0 && isInterruptedResume) {
            sayEn(buildRecallCue(styleIdx, 0, g, true));
            sayTg(soloTarget(lang, ch), { thinkBefore: 1200, pauseAfter: 650 });
            sayEn(resumeAcks[styleIdx % resumeAcks.length]);
            sayTg(soloTarget(lang, ch), { pauseAfter: 500 });
          } else {
            sayEn(buildConceptSetup(styleIdx, i, kind, g, ctx, false));
            sayTg(soloTarget(lang, ch), { slow: true, pauseAfter: 750 });
            sayEn(buildCasualHook(ch, styleIdx, i, kind, g));
            sayTg(soloTarget(lang, ch), { pauseAfter: 550 });
          }
        }

        // Spaced recall breath (~35-45s after first concept) + Language-Transfer mental combo!
        if (combo) {
          const cMeaning = combo.m || `${enGloss(combo.a, false)} and ${enGloss(combo.b, false)}`;
          sayEn(buildRecallCue(styleIdx, 0, glosses[0], false));
          sayTg(soloTarget(lang, picked[0]), { thinkBefore: 1250, pauseAfter: 650 });
          sayEn(b0ComboPrompts[styleIdx % b0ComboPrompts.length](cMeaning));
          sayTg(combo.text, { thinkBefore: 1350, pauseAfter: 700 });
          sayEn(b0ComboConfirms[styleIdx % b0ComboConfirms.length]);
          sayTg(combo.text, { pauseAfter: 650 });
        } else {
          for (let i = 0; i < picked.length; i++) {
            sayEn(buildRecallCue(styleIdx, i, glosses[i], false));
            sayTg(soloTarget(lang, picked[i]), { thinkBefore: 1250, pauseAfter: 650 });
          }
        }

        sayEn(buildClosingLine(styleIdx, ctx, true));
      }
    }

    void sanitizeCompanionTip(c.patternTip);

    const spans = turnsToSpans(turns);
    const focusChunks = spokenChunks.map((ch) => ({
      p: ch.p,
      m: ch.m,
      lang: ch.lang || lang,
      kind: (isSimpler || ch.source === "learning" || ch.source === "known" || ch.source === "resume")
        ? (ch.source === "resume" ? "resume" : "reinforce")
        : "new",
    }));
    const vocab = focusChunks.map((x) => x.p).join(" · ");
    const themeTitle = sanitizeEnglish((theme && theme.title) || `${day} · ${tod}`);
    const themeWhy = buildThemeWhy(theme, startIdx, momentClause, isSimpler, isInterruptedResume, focusChunks.length);
    const activeFocusOut = focusChunks.slice(0, 2).map((x) => x.p);
    const threadSummary = sanitizeEnglish(
      `${themeTitle}: ${focusChunks.map((x) => `${x.m}`).slice(0, 3).join(", ")} (${shortMoment}).`
    );

    return {
      schema: SCHEMA_VERSION,
      id: `beat-${lang}-b${startIdx}-${beatNum}-${(Math.abs(sessionSeed) % 100000).toString(36)}`,
      beatNum,
      themeId: theme.id,
      themeLabel: themeTitle,
      themeWhy,
      lang,
      bandProf: startIdx,
      goalProf: goalIdx,
      pace: "unhurried",
      stepInArc,
      isResuming: isInterruptedResume,
      isCompanion: true,
      isScaffold: true,
      isSkeletonKey: true,
      isSimpler,
      title: themeTitle,
      subtitle: shortMoment,
      focus: vocab,
      vocab,
      chunks: focusChunks,
      activeFocus: activeFocusOut,
      threadSummary,
      openerGreeting: greet.p,
      openerKnown: chosenKnown ? [chosenKnown] : [],
      openerUsed: openerSpokenText,
      turns,
      spans,
      lastThought: spans.slice(-3).map((s) => s[1]).join(" "),
      lastSpokenSnippet: spans.slice(-2).map((s) => s[1]).join(" "),
    };
  }

  const api = {
    SCHEMA_VERSION,
    normKey,
    normPhraseKey: normKey,
    createEmptyUserFile,
    ensureLangProfile,
    migrateFromLegacy,
    syncUserFileWithHeardConcepts,
    checkpointStream,
    recordExposure,
    advanceLevel,
    buildAiPromptSlice,
    applyTurnResult,
    turnsToSpans,
    composeEyesFreeTurn,
    pickChunksForUser,
    pickThemeForSession,
    pickKnownOpenerPhrases,
    formatMomentPhrase,
    SCENES: FALLBACK_THEMES,
  };

  if (root && typeof root === "object") root.LS_SKELETON_KEY = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
