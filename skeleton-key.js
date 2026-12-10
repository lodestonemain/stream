// Language Stream — Skeleton Key Lightweight JSON Framework (v34 — Interrupted Narrator Life Stream)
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
// Design Principles (v34 — Interrupted Narrator Life Stream):
//   1. ONE LIGHTWEIGHT USER JSON FILE ("skeleton-key/v2", 100% backwards-compatible with v1):
//      Stores continuous level (0.0..5.0), per-phrase vocab mastery, live stream
//      working memory (activeFocus, threadSummary, interruptedAt, stepInArc,
//      recentTopics, recentOpeners), AND first-class narrator life state (city, area,
//      currentScene, activity, openThread, nextSceneId, recentScenes) so every beat
//      feels like interrupting a real human friend's day and staying in one continuous
//      real-life stream.
//   2. EYES-FREE HUMAN STREAM PACING (2-3 CONCEPTS MAX AT BAND 0 & 1):
//      Zero lesson announcements, zero teacher clichés, zero weird meditation endings.
//      Beat 0 opens in target language + narrator's real-life interrupted moment;
//      Beat 1+ picks straight up mid-stream with ZERO re-greeting; every beat ends
//      with an open-ended life-stream handoff chained to the next scene.
//   3. ZERO WORD-SOUP CHAINING:
//      Every target utterance is either (a) one clean standalone phrase, (b) a verified
//      grammatically natural combination (checked via combo metadata or safe pair rules),
//      or (c) an authentic full native .line sentence (Band 2 & 3+).
//   4. STRICT INHERITED INVARIANTS:
//      - Zero foreign words inside "en" spans (pure ASCII English).
//      - Zero unexplained target words at Band 0 & Band 1 across all 18 languages.
//      - Monotonic immersion curve: Band 0 (10-34%) -> Band 1 (20-48%) -> Band 2 (42-66%) -> Band 3+ (70-95%).
//      - Rotating idiomatic target-first openers on Beat 0 (never locks tranqui, never comma-smashes nouns).
//      - Canonical NFD accent-stripped Vocab Firewall supporting both "|" and "::" keys.

(function (root) {
  "use strict";

  const SCHEMA_VERSION = "skeleton-key/v2";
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
      // v48.1 ear polish: a Latin letter with a diacritic keeps its base letter ("S\u00F6dermalm" -> "Sodermalm",
      // "caf\u00E9" -> "cafe") instead of vanishing ("Sdermalm", "caf"). Non-Latin scripts are still dropped.
      .normalize("NFD")
      .replace(/[\u0300-\u036F]/g, "")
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
    if (/^[¡¿]/.test(s)) return s.length >= 2 ? s.charAt(0) + s.charAt(1).toUpperCase() + s.slice(2) : s;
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
  // NARRATOR WORLD ACCESSOR & CITY PROFILES (WITH SAFE STANDALONE FALLBACK)
  // ════════════════════════════════════════════════════════════════════════

  const FALLBACK_CITY_PROFILES = {
    "es-AR": { city: "Buenos Aires", area: "Palermo", bakery: "the corner bakery", coffeeSpot: "the cafe down the block", park: "the park near the plaza", market: "the corner produce shop", street: "the tree-lined street outside" },
    "es-MX": { city: "Mexico City", area: "Roma Norte", bakery: "the panaderia around the corner", coffeeSpot: "the little coffee window", park: "the plaza across the street", market: "the neighborhood market", street: "the jacaranda-lined block" },
    "es-ES": { city: "Madrid", area: "Malasana", bakery: "the neighborhood bakery", coffeeSpot: "the corner coffee bar", park: "the shaded plaza nearby", market: "the local market stalls", street: "the narrow side street" },
    "zh-CN": { city: "Shanghai", area: "the old lane neighborhood", bakery: "the warm bun shop downstairs", coffeeSpot: "the tiny corner coffee spot", park: "the neighborhood park", market: "the produce market", street: "the plane-tree avenue" },
    "zh-HK": { city: "Hong Kong", area: "Sheung Wan", bakery: "the corner bakery", coffeeSpot: "the neighborhood tea cafe", park: "the hillside garden nearby", market: "the street market downstairs", street: "the steep side street" },
    "zh-TW": { city: "Taipei", area: "Daan", bakery: "the corner bakery", coffeeSpot: "the quiet lane coffee shop", park: "the neighborhood park", market: "the street market", street: "the quiet alley" },
    "sv-SE": { city: "Stockholm", area: "Sodermalm", bakery: "the cardamom bun bakery", coffeeSpot: "the little corner cafe", park: "the water overlook nearby", market: "the neighborhood grocery", street: "the cobbled side street" },
    "fr-FR": { city: "Paris", area: "Canal Saint-Martin", bakery: "the corner bakery", coffeeSpot: "the neighborhood terrace cafe", park: "the benches along the canal", market: "the open-air street market", street: "the quiet side street" },
    "pt-BR": { city: "Sao Paulo", area: "Vila Madalena", bakery: "the corner bakery", coffeeSpot: "the neighborhood coffee bar", park: "the leafy square down the hill", market: "the street fruit stand", street: "the sunlit hillside street" },
    "ja-JP": { city: "Tokyo", area: "Shimokitazawa", bakery: "the tiny neighborhood bakery", coffeeSpot: "the quiet kissaten around the corner", park: "the small neighborhood park", market: "the local grocery arcade", street: "the narrow walking lane" },
    "ko-KR": { city: "Seoul", area: "Yeonnam-dong", bakery: "the corner bakery", coffeeSpot: "the second-floor coffee shop", park: "the park trail nearby", market: "the neighborhood mart", street: "the winding side alley" },
    "it-IT": { city: "Bologna", area: "Santo Stefano", bakery: "the corner bakery", coffeeSpot: "the little espresso bar", park: "the shaded portico square", market: "the alley food market", street: "the porticoed side street" },
    "de-DE": { city: "Berlin", area: "Kreuzberg", bakery: "the corner bakery", coffeeSpot: "the neighborhood coffee spot", park: "the canal path nearby", market: "the weekly street market", street: "the leafy side street" },
    "ru-RU": { city: "Saint Petersburg", area: "Petrogradskaya", bakery: "the warm pastry shop", coffeeSpot: "the cozy courtyard cafe", park: "the embankment walk nearby", market: "the corner food shop", street: "the quiet courtyard street" },
    "nl-NL": { city: "Amsterdam", area: "De Pijp", bakery: "the corner bakery", coffeeSpot: "the canal-side coffee window", park: "the neighborhood park", market: "the street market stalls", street: "the brick canal street" },
    "tr-TR": { city: "Istanbul", area: "Kadikoy", bakery: "the warm simit bakery", coffeeSpot: "the corner tea and coffee spot", park: "the seaside walkway nearby", market: "the bustling produce market", street: "the lively side street" },
    "ar-SA": { city: "Riyadh", area: "Al Olaya", bakery: "the neighborhood bakery", coffeeSpot: "the specialty coffee bar", park: "the palm-lined walkway nearby", market: "the local market", street: "the quiet side road" },
    "hi-IN": { city: "Mumbai", area: "Bandra", bakery: "the old neighborhood bakery", coffeeSpot: "the corner chai and coffee spot", park: "the seafront promenade", market: "the lane vegetable market", street: "the banyan-shaded lane" },
    "en-US": { city: "Portland", area: "Hawthorne", bakery: "the corner bakery", coffeeSpot: "the neighborhood coffee roaster", park: "the big neighborhood park", market: "the corner produce market", street: "the tree-lined side street" },
  };

  function getExternalNarratorWorld() {
    if (root && root.LS_NARRATOR_WORLD && typeof root.LS_NARRATOR_WORLD === "object") return root.LS_NARRATOR_WORLD;
    if (typeof globalThis !== "undefined" && globalThis.LS_NARRATOR_WORLD && typeof globalThis.LS_NARRATOR_WORLD === "object") {
      return globalThis.LS_NARRATOR_WORLD;
    }
    if (typeof require === "function") {
      try {
        const mod = require("./narrator-world.js");
        if (mod && typeof mod === "object") return mod;
      } catch (_) {}
    }
    return null;
  }

  function getNarratorCityProfile(lang) {
    const code = String(lang || "es-AR").trim() || "es-AR";
    let fallback = FALLBACK_CITY_PROFILES[code];
    if (!fallback) {
      const pref = code.split("-")[0].toLowerCase();
      for (const [k, v] of Object.entries(FALLBACK_CITY_PROFILES)) {
        if (k.toLowerCase().startsWith(pref + "-")) {
          fallback = v;
          break;
        }
      }
    }
    if (!fallback) fallback = FALLBACK_CITY_PROFILES["es-AR"];

    const ext = getExternalNarratorWorld();
    let extProf = null;
    if (ext && typeof ext.getCityProfile === "function") {
      try { extProf = ext.getCityProfile(code); } catch (_) {}
    } else if (ext && ext.CITY_PROFILES && typeof ext.CITY_PROFILES === "object") {
      extProf = ext.CITY_PROFILES[code] || null;
    }
    const src = (extProf && typeof extProf === "object") ? { ...fallback, ...extProf } : { ...fallback };
    const out = {};
    for (const [k, v] of Object.entries(src)) {
      out[k] = typeof v === "string" ? sanitizeEnglish(v) : v;
    }
    out.city = out.city || fallback.city;
    out.area = out.area || out.neighborhood || fallback.area;
    out.bakery = out.bakery || fallback.bakery;
    out.coffeeSpot = out.coffeeSpot || out.cafe || fallback.coffeeSpot;
    out.park = out.park || fallback.park;
    out.market = out.market || fallback.market;
    out.street = out.street || fallback.street;
    return out;
  }

  function getExternalPhraseMoments() {
    if (root && root.LS_PHRASE_MOMENTS && typeof root.LS_PHRASE_MOMENTS === "object") return root.LS_PHRASE_MOMENTS;
    if (typeof globalThis !== "undefined" && globalThis.LS_PHRASE_MOMENTS && typeof globalThis.LS_PHRASE_MOMENTS === "object") {
      return globalThis.LS_PHRASE_MOMENTS;
    }
    if (typeof require === "function") {
      try {
        const mod = require("./phrase-moments.js");
        if (mod && typeof mod === "object") return mod;
      } catch (_) {}
    }
    return null;
  }

  function getExternalMeanderScenes() {
    if (root && root.LS_MEANDER_SCENES && typeof root.LS_MEANDER_SCENES === "object") return root.LS_MEANDER_SCENES;
    if (typeof globalThis !== "undefined" && globalThis.LS_MEANDER_SCENES && typeof globalThis.LS_MEANDER_SCENES === "object") {
      return globalThis.LS_MEANDER_SCENES;
    }
    if (typeof require === "function") {
      try {
        const mod = require("./meander-scenes.js");
        if (mod && typeof mod === "object") return mod;
      } catch (_) {}
    }
    return null;
  }

  function getNarratorPersona(lang) {
    const ext = getExternalNarratorWorld();
    const code = String(lang || "es-AR").trim() || "es-AR";
    if (ext && typeof ext.getPersona === "function") {
      try {
        const p = ext.getPersona(code);
        if (p && typeof p === "object") return p;
      } catch (_) {}
    }
    if (ext && ext.PERSONAS && ext.PERSONAS[code]) return ext.PERSONAS[code];
    const cp = getNarratorCityProfile(code);
    return { name: "", city: cp.city, area: cp.area, vibe: "", rituals: [], ongoingArcs: [] };
  }

  function createEmptyNarratorState(lang) {
    const cp = getNarratorCityProfile(lang);
    const persona = getNarratorPersona(lang);
    return {
      personaName: sanitizeEnglish((persona && persona.name) || "").slice(0, 40),
      city: cp.city,
      area: cp.area,
      currentScene: "",
      activity: "",
      openThread: "",
      nextSceneId: "",
      recentScenes: [],
      lifeLog: [],
    };
  }

  function applyNarratorPatch(nar, patch) {
    if (!nar || typeof nar !== "object" || !patch || typeof patch !== "object") return nar;
    if (typeof patch.personaName === "string" && patch.personaName.trim()) {
      nar.personaName = sanitizeEnglish(patch.personaName).slice(0, 40) || nar.personaName;
    }
    if (typeof patch.city === "string" && patch.city.trim()) {
      nar.city = sanitizeEnglish(patch.city).slice(0, 80) || nar.city;
    }
    if (typeof patch.area === "string" && patch.area.trim()) {
      nar.area = sanitizeEnglish(patch.area).slice(0, 80) || nar.area;
    }
    if (typeof patch.currentScene === "string") {
      nar.currentScene = String(patch.currentScene).trim().slice(0, 80);
    }
    if (typeof patch.activity === "string") {
      nar.activity = sanitizeEnglish(patch.activity).slice(0, 140);
    }
    if (typeof patch.openThread === "string") {
      nar.openThread = sanitizeEnglish(patch.openThread).slice(0, 260);
    }
    if (typeof patch.nextSceneId === "string") {
      nar.nextSceneId = String(patch.nextSceneId).trim().slice(0, 80);
    }
    if (patch.sceneTime && typeof patch.sceneTime === "object") {
      const st = sanitizeSceneTime(patch.sceneTime);
      if (st) nar.sceneTime = st;
    }
    if (!Array.isArray(nar.recentScenes)) nar.recentScenes = [];
    if (Array.isArray(patch.recentScenes)) {
      const list = [];
      const seen = new Set();
      for (const sc of patch.recentScenes) {
        const s = String(sc || "").trim();
        if (!s || seen.has(s)) continue;
        seen.add(s);
        list.push(s);
      }
      nar.recentScenes = list.slice(-8);
    } else if (typeof patch.currentScene === "string" && patch.currentScene.trim()) {
      const sid = patch.currentScene.trim();
      nar.recentScenes = [...nar.recentScenes.filter((x) => x !== sid), sid].slice(-8);
    }
    if (!Array.isArray(nar.lifeLog)) nar.lifeLog = [];
    const incomingLog = Array.isArray(patch.lifeLog)
      ? patch.lifeLog
      : (typeof patch.activity === "string" && patch.activity.trim() ? [patch.activity] : []);
    if (incomingLog.length) {
      const mergedLog = [...nar.lifeLog];
      for (const item of incomingLog) {
        const clean = sanitizeEnglish(item).slice(0, 160);
        if (!clean) continue;
        const k = clean.toLowerCase();
        const existingIdx = mergedLog.findIndex((x) => String(x || "").toLowerCase() === k);
        if (existingIdx >= 0) mergedLog.splice(existingIdx, 1);
        mergedLog.push(clean);
      }
      nar.lifeLog = mergedLog.slice(-8);
    }
    return nar;
  }

  // ════════════════════════════════════════════════════════════════════════
  // SKELETON KEY USER FILE PRIMITIVES (SCHEMA v2, 100% BACKWARDS-COMPATIBLE WITH v1)
  // ════════════════════════════════════════════════════════════════════════

  function createEmptyLangProfile(lang) {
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
      narrator: createEmptyNarratorState(lang),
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
    // Seamlessly upgrade legacy skeleton-key/v1 user files without losing any field
    if (!target.schema || target.schema === "skeleton-key/v1") target.schema = SCHEMA_VERSION;
    if (!target.userId) target.userId = "local";
    if (!target.updatedAt) target.updatedAt = new Date().toISOString();
    if (!target.languages || typeof target.languages !== "object") target.languages = {};
    const code = String(lang || "es-AR").trim() || "es-AR";
    let p = target.languages[code];
    if (!p || typeof p !== "object") {
      p = createEmptyLangProfile(code);
      target.languages[code] = p;
    }
    const rawLevel = Number(p.level);
    p.level = Number.isFinite(rawLevel) ? Math.max(0, Math.min(5, Math.round(rawLevel * 1000) / 1000)) : 0.0;
    p.band = Math.min(3, Math.max(0, Math.floor(p.level)));
    if (!p.pace || typeof p.pace !== "string") p.pace = "unhurried";
    p.minutes = Number.isFinite(Number(p.minutes)) ? Math.max(0, Number(p.minutes)) : 0;
    if (!p.vocab || typeof p.vocab !== "object") p.vocab = {};
    if (!p.stream || typeof p.stream !== "object") p.stream = createEmptyLangProfile(code).stream;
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

    // First-class narrator life state (v2 + v35 personaName & lifeLog)
    const cp = getNarratorCityProfile(code);
    const persona = getNarratorPersona(code);
    if (!p.narrator || typeof p.narrator !== "object") {
      p.narrator = createEmptyNarratorState(code);
    }
    const nar = p.narrator;
    if (typeof nar.personaName !== "string" || !nar.personaName.trim()) {
      nar.personaName = sanitizeEnglish((persona && persona.name) || "").slice(0, 40);
    }
    if (typeof nar.city !== "string" || !nar.city.trim()) nar.city = cp.city;
    if (typeof nar.area !== "string" || !nar.area.trim()) nar.area = cp.area;
    if (typeof nar.currentScene !== "string") nar.currentScene = "";
    if (typeof nar.activity !== "string") nar.activity = "";
    if (typeof nar.openThread !== "string") nar.openThread = "";
    if (typeof nar.nextSceneId !== "string") nar.nextSceneId = "";
    if (!Array.isArray(nar.recentScenes)) nar.recentScenes = [];
    else {
      const dedupScenes = [];
      const seenScenes = new Set();
      for (const sc of nar.recentScenes) {
        const s = String(sc || "").trim();
        if (!s || seenScenes.has(s)) continue;
        seenScenes.add(s);
        dedupScenes.push(s);
        if (dedupScenes.length >= 8) break;
      }
      nar.recentScenes = dedupScenes;
    }
    if (!Array.isArray(nar.lifeLog)) nar.lifeLog = [];
    else {
      const dedupLog = [];
      const seenLog = new Set();
      for (const item of nar.lifeLog) {
        const s = sanitizeEnglish(item).slice(0, 160);
        const k = s.toLowerCase();
        if (!s || seenLog.has(k)) continue;
        seenLog.add(k);
        dedupLog.push(s);
      }
      nar.lifeLog = dedupLog.slice(-8);
    }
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

    const narPatch = (p.narrator && typeof p.narrator === "object")
      ? p.narrator
      : ((p.narratorUpdate && typeof p.narratorUpdate === "object") ? p.narratorUpdate : null);
    if (narPatch) {
      applyNarratorPatch(prof.narrator, narPatch);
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

    // Apply narrator life-stream update straight into userFile.languages[lang].narrator (deduped recentScenes cap 8)
    const narUpd = (tr.narratorUpdate && typeof tr.narratorUpdate === "object")
      ? tr.narratorUpdate
      : ((tr.narrator && typeof tr.narrator === "object") ? tr.narrator : null);
    if (narUpd) {
      applyNarratorPatch(prof.narrator, narUpd);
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

        const isNew = Boolean(item && typeof item === "object" && item.kind === "new");
        const meta = { phrase: (rec && rec.p) || phrase, exposures: rec ? Number(rec.exposures || 0) : 0, needsReview: Boolean(rec && rec.needsReview), isNew };
        if (meta.needsReview) reviewFirst.push(meta);
        else emerging.push(meta);
      }

      // Keep 1 emerging word (preferring brand-new concepts over already-carried ones) for gentle continuity without overcrowding
      emerging.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || (a.exposures - b.exposures));
      const maxCarry = (tr.isSimpler || reviewFirst.length >= 2) ? 2 : 1;
      st.activeFocus = reviewFirst.concat(emerging).slice(0, maxCarry).map((x) => x.phrase);
      st.lastBeatChunks = rawFocus.map((x) => extractFocusPhrase(x)).filter(Boolean).slice(0, 6);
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
      if (t.inline === true) opts.inline = true;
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

  // v47 T1-S1 (spec r3): listener-neutral moment adjunct. Every return reads after "{day} {tod} is moving"
  // and "on a {day} {tod}", carries 0 second-person tokens, never ends in a bare preposition (T1-A4), and
  // keeps the v45 time word of each tod branch (no T3a drift). scaffold-engine.js fallbackFormatMomentPhrase
  // mirrors this byte-for-byte (T1-S2 / T1-A3 parity, Check 42).
  function formatMomentPhrase(world) {
    const w = world || {};
    const custom = sanitizeEnglish(w.customNote || "").replace(/[.!?]+$/, "").trim();
    if (custom) {
      const nonGerundIng = /^(morning|evening|thing|spring|something|nothing|everything|anything|building|meeting|wedding|ceiling|ring|king|wing|string|bring)\b/i;
      const isGerund = (s) => !nonGerundIng.test(s) && /^[a-z]{2,}ing\b/i.test(s);
      const isPrep = (s) => /^(at|in|on|by|near|around|outside|inside)\s+/i.test(s);
      const quoted = () => `with the status update "${custom.replace(/"/g, "'").replace(/^i\b/, "I")}"`;
      if (isGerund(custom)) return `with ${custom} underway`;
      if (isPrep(custom)) return `with a nod to everyone ${custom}`;
      if (/^i'?m\s+/i.test(custom)) {
        const rest = custom.replace(/^i'?m\s+/i, "");
        if (isGerund(rest)) return `with ${rest} underway`;
        if (isPrep(rest)) return `with a nod to everyone ${rest}`;
        return quoted();
      }
      if (/^i\s+/i.test(custom)) return quoted();
      if (/^(coffee shop|cafe|park|gym|office|kitchen|beach|library|airport|subway|train|bus|desk|couch)$/i.test(custom)) {
        return `around the ${custom}`;
      }
      return `with ${custom} going on`;
    }
    const act = String(w.activity || "auto").toLowerCase();
    switch (act) {
      case "coffee": return "with a coffee easing things along";
      case "walking": return "with a walk underway";
      case "commuting": return "with the commute in full swing";
      case "cooking": return "with something cooking in the kitchen";
      case "working": return "with a quick breather from work";
      case "winding":
      case "winding_down": return "as the day winds down";
      default: {
        const tod = String(w.timeOfDay || "morning").toLowerCase();
        if (tod.includes("early")) return "with the day just stirring";
        if (tod.includes("morning")) return "with the day just getting rolling";
        if (tod.includes("midday")) return "right in the middle of the day";
        if (tod.includes("afternoon")) return "with the day rolling along";
        if (tod.includes("evening")) return "with things slowly settling down";
        return "with everything quiet late tonight";
      }
    }
  }

  // v48 CEO fix (defect 2, essay openings): the listener's moment as one short spoken aside appended to a live
  // in-scene opener ("Okay, Tuesday morning, window seat at the cafe. Oh, and I'm folding laundry."), instead of
  // the prose clause formatMomentPhrase builds ("on a Tuesday morning with folding laundry underway").
  // formatMomentPhrase stays as-is for its other callers. A note carrying second person is never echoed (the
  // activity line, or nothing, is used instead). Returns "" or " Perfect soundtrack ...." (leading space).
  function spokenMomentTail(world) {
    const w = world || {};
    const custom = sanitizeEnglish(toPureAscii(w.customNote || "")).replace(/[.!?]+$/, "").replace(/"/g, "'").trim();
    const P2 = /\b(you|you're|your|yours|yourself|you've|you'll|you'd)\b/i;
    if (custom && !P2.test(custom)) {
      const nonGerundIng = /^(morning|evening|thing|spring|something|nothing|everything|anything|building|meeting|wedding|ceiling|ring|king|wing|string|bring)\b/i;
      const isGerund = (s) => !nonGerundIng.test(s) && /^[a-z]{2,}ing\b/i.test(s);
      const isPrep = (s) => /^(at|in|on|by|near|around|outside|inside)\s+/i.test(s);
      // v48.1 ear polish: the note is the LISTENER's moment, never a second thing the speaker is doing. The
      // opener already says where the speaker is ("chopping by the stove"), so "Oh, and I'm at the gym." was a
      // physically impossible or redundant clash. The aside now frames this chat as the soundtrack to that moment:
      // no speaker claim, no second person, the note's words kept.
      const lc = custom.charAt(0).toLowerCase() + custom.slice(1);
      const rest = custom.replace(/^i'?m\s+/i, "");
      const restLc = rest.charAt(0).toLowerCase() + rest.slice(1);
      if (/^i'?m\s+/i.test(custom) && isGerund(rest)) return ` Perfect soundtrack for ${restLc}.`;
      if (/^i'?m\s+/i.test(custom) && isPrep(rest)) return ` Perfect soundtrack ${restLc}.`;
      if (/^i('?m)?\s+/i.test(custom)) return ` Perfect soundtrack for that "${custom.replace(/^i\b/, "I")}" feeling.`;
      if (isGerund(custom)) return ` Perfect soundtrack for ${lc}.`;
      if (isPrep(custom)) return ` Perfect soundtrack ${lc}.`;
      if (/^(coffee shop|cafe|park|gym|office|kitchen|beach|library|airport|subway|train|bus|desk|couch)$/i.test(custom)) return ` Perfect soundtrack at the ${lc}.`;
      return ` Perfect soundtrack for ${lc}.`;
    }
    switch (String(w.activity || "auto").toLowerCase()) {
      case "coffee": return " Perfect soundtrack for a coffee.";
      case "walking": return " Perfect soundtrack for a walk.";
      case "commuting": return " Perfect soundtrack for a commute.";
      case "cooking": return " Perfect soundtrack for some cooking.";
      case "working": return " Perfect soundtrack for a break from work.";
      case "winding":
      case "winding_down": return " Perfect soundtrack for winding down.";
      default: return "";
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

  // v47 T3a-C4: one total table mapping worldContext.timeOfDay to the 7 scene.tods strings (spaces included).
  // ── Rubric #26 (no mad-lib slot fills): definite form for a raw L2 re-mention ─────────────────────
  // A raw `w` slot that re-mentions a word already introduced in this movement refers back to the same
  // thing, but pack.w holds the indefinite citation surface ("un cuaderno", "ett leende"), so the beat said
  // "I shut un cuaderno" / "flashes ett leende" (pinned H-4 class A). The engine turns the SPOKEN surface
  // definite at render time; pack.w, the vocab lists and the recorded word keys are not changed.
  // Returns the definite surface, or null when no safe form exists (the surface is then spoken unchanged).
  const SV_VOWEL_RX = /[aeiouyåäöé]/i;
  const SV_FUNCTION_WORD = /^(till|med|av|i|på|för|från|om|och|eller|som|tack)$/i;
  const svSyllables = (w) => (String(w).match(/[aeiouyåäöé]+/gi) || []).length;
  function svDefiniteNoun(noun, neuter) {
    const w = String(noun || "");
    if (!/^[\p{Ll}-]+$/u.test(w) || w.length < 2) return null;
    const poly = svSyllables(w) >= 2;
    if (SV_VOWEL_RX.test(w.slice(-1))) {
      if (!poly) return neuter ? `${w}et` : `${w}n`;           // ett frö -> fröet ; en kö -> kön
      if (neuter && /[iy]$/.test(w)) return `${w}et`;            // ett paraply -> paraplyet ; ett parti -> partiet
      return neuter ? `${w}t` : `${w}n`;                         // ett leende -> leendet ; en skjorta -> skjortan
    }
    if (/[^aeiouyåäö]del$/.test(w)) return neuter ? `${w}et` : `${w}en`; // en fördel -> fördelen
    if (poly && /(el|er|en)$/.test(w)) {
      if (!neuter) return /en$/.test(w) ? null : `${w}n`;        // en fågel -> fågeln ; en vinter -> vintern
      const stem = w.slice(0, -2).replace(/(mm|nn)$/, (m) => m[0]);
      return `${stem}${w.slice(-1)}et`;                          // ett fönster -> fönstret ; ett nummer -> numret
    }
    if (!neuter && poly && /or$/.test(w)) return `${w}n`;        // en motor -> motorn
    if (!poly && /[aeiouyåäö]m$/.test(w)) return neuter ? `${w}met` : `${w}men`; // ett rum -> rummet (not problemet)
    return neuter ? `${w}et` : `${w}en`;                         // ett block -> blocket ; en bok -> boken
  }
  function svWeakAdjective(adj) {
    const w = String(adj || "");
    if (w === "liten") return "lilla";
    if (/[aeouåö]$/.test(w)) return w;                            // blå, bra
    if (/y$/.test(w)) return `${w}a`;                             // ny -> nya
    if (svSyllables(w) >= 2 && /(en|el|er)$/.test(w)) return `${w.slice(0, -2).replace(/(mm|nn|kk|tt)$/, (m) => m[0])}${w.slice(-1)}a`; // öppen -> öppna
    return `${w}a`;                                               // stor -> stora
  }
  // glossEn (the slot's vocabSpec English) gates the Swedish two-word path: only "a/an ADJ NOUN" glosses are
  // read as adjective + noun ("a big mug" -> "den stora muggen"); "a glass of water" / no gloss -> null.
  // Rubric #26 (0 mad-lib frames): a scene quote whose English spec is addressed speech (thanks, please, an order,
  // a goodnight) is said out loud, so it must not be dropped into an inner-thought frame ("Little inner voice in
  // my head just goes, Nada más, gracias."). Reads scene.quoteSpecs only; no L2 text is inspected or changed.
  const ADDRESSED_SPEECH_RX = /\b(thanks|thank you|please|good ?night|have a good|see you|bye|excuse me|(?:can|could) I (?:get|have)|I'll (?:have|take)|how much|that's all)\b/i;
  const QUOTE_SPEECH_FRAMES = Object.freeze([
    "So I just say it out loud,",
    "Out loud I just go,",
    "So I turn and say,",
    "I keep it simple and say,",
    "I look up and just say,",
    "I smile and say,",
  ]);
  // Rubric #26 (0 ASCII , ? ! next to CJK): for a CJK target the quote frame is a whole English sentence ending
  // in a period, so no English comma lands against the hanzi ("…I'm thinking, 今天…"). Same rotation, same
  // speech/thought split; Latin-script targets keep the comma frames unchanged.
  const QUOTE_THOUGHT_FRAMES_CJK = Object.freeze([
    "Halfway through, a little thought pops up.",
    "I sit with that for a second.",
    "A little line pops into my head.",
    "Under my breath I say it to myself.",
    "One thought keeps crossing my mind.",
    "A quiet little thought comes up.",
  ]);
  const QUOTE_SPEECH_FRAMES_CJK = Object.freeze([
    "So I just say it out loud.",
    "Out loud, I keep it short.",
    "So I turn and say it.",
    "I keep it simple.",
    "I look up and just say it.",
    "I smile and say it.",
  ]);
  // Rubric #46: Band-1 quote frames, [q1 list, q2 list] per script and kind (q1/q2 lists are disjoint, so a
  // 6-beat chain never says one frame twice). Index 0 = the previous fixed line. Thought frames keep a rubric26
  // THOUGHT_FRAME ending; CJK frames stay whole sentences ending in "." (rubric #26 CJK-ASCII rule).
  const R46_B1_FRAMES = Object.freeze({
    latin: {
      thought: [
        ["And honestly, right in that moment I'm thinking,", "And right then, a small line pops into my head,", "And one line keeps crossing my mind,",
          "And honestly, all I'm thinking is,", "And for a second I catch myself thinking,", "And a quiet little thought comes up,"],
        ["Little inner voice in my head just goes,", "Then quietly I say it to myself,", "Then the exact thought crossing my mind is,",
          "Then another little line pops up,", "Then I sit with that for a second and think,", "Then a quiet little thought goes,"],
      ],
      speech: [
        ["And right in that moment I just say,", "And without missing a beat I say,", "So I lean in and say,",
          "And right away I tell them,", "So I nod and say,", "And I just come out with,"],
        ["So out loud I just go,", "Then I add,", "And out loud I add,", "Then I tell them,", "So I say that part out loud too,", "And I finish with,"],
      ],
    },
    cjk: {
      thought: [
        ["And honestly, one thought crosses my mind right then.", "Right then, a small line pops into my head.", "One more line keeps crossing my mind.",
          "Honestly, a quiet little thought comes up.", "For a second I catch myself thinking.", "A different thought pops up."],
        ["A little inner voice in my head pipes up.", "Quietly, I say it to myself.", "Then something else crosses my mind.",
          "Another little line pops into my head.", "Then a quiet little thought comes up.", "Then I sit with that for a second."],
      ],
      speech: [
        ["And right in that moment I just say it.", "Without missing a beat, I say it.", "So I lean in and say it.",
          "Right away, I tell them.", "So I nod and say it.", "And I just come out with it."],
        ["So I just say it out loud.", "Then I say one more thing.", "And out loud I add one more thing.",
          "Then I tell them that too.", "So I say that part out loud as well.", "And I finish with this."],
      ],
    },
  });
  function quoteIsAddressedSpeech(scene, idx) {
    const spec = scene && Array.isArray(scene.quoteSpecs) ? String(scene.quoteSpecs[idx] || "") : "";
    return ADDRESSED_SPEECH_RX.test(spec);
  }

  function definiteReMention(lang, phrase, glossEn = "") {
    const s = String(phrase || "").trim();
    const tag = String(lang || "");
    if (/^es-/.test(tag)) {
      const m = s.match(/^(un|una|unos|unas)(\s+)(\S.*)$/i);
      if (!m) return null;
      const def = { un: "el", una: "la", unos: "los", unas: "las" }[m[1].toLowerCase()];
      const art = m[1][0] === m[1][0].toUpperCase() ? def[0].toUpperCase() + def.slice(1) : def;
      return `${art}${m[2]}${m[3]}`;
    }
    if (tag === "sv-SE") {
      const m = s.match(/^(en|ett)\s+(.+)$/i);
      if (!m || /[^\p{L}\s-]/u.test(m[2])) return null;
      const neuter = m[1].toLowerCase() === "ett";
      const words = m[2].trim().split(/\s+/);
      if (words.some((x) => SV_FUNCTION_WORD.test(x))) return null;
      if (words.length === 1) return svDefiniteNoun(words[0], neuter);
      if (words.length === 2) {
        if (!/^an?\s+[a-z]+\s+[a-z]+$/i.test(String(glossEn || "").trim()) || /\sof\s/i.test(String(glossEn))) return null;
        const noun = svDefiniteNoun(words[1], neuter);
        return noun ? `${neuter ? "det" : "den"} ${svWeakAdjective(words[0])} ${noun}` : null; // en stor mugg -> den stora muggen
      }
    }
    // v47 panel remediation 3 (s29 J1): Mandarin marks a second mention with the demonstrative, not 一 + classifier
    // ("The guy reading 一本书" on re-mention -> "那本书"). Only 一 + a closed classifier list + a noun is rewritten;
    // anything else (一小块, 一页, 一把 with no noun) -> null, spoken unchanged. zh-HK (Cantonese 嗰) is not in scope.
    if (tag === "zh-CN") {
      const m = s.match(/^一(本|个|只|杯|张|把|件|条|位|辆|块|份|碗|双|台|瓶|袋|束|片|朵|盒|顶|支|根|间|家|棵|座|封|首|部|篇|幅|盏|副|套)(\p{Script=Han}+)$/u);
      return m ? `那${m[1]}${m[2]}` : null;
    }
    return null;
  }

  // Used only by the T3a scene filter and drift compatibility; every other consumer of tod is unchanged.
  const SCENE_TOD_ALIASES = Object.freeze({
    "early morning": "early morning", early: "early morning", earlymorning: "early morning",
    morning: "morning", midday: "midday", day: "midday", afternoon: "afternoon", evening: "evening",
    night: "night", "late night": "late night", late: "late night", latenight: "late night",
  });
  function normalizeSceneTod(timeOfDay) {
    const k = String(timeOfDay || "").trim().toLowerCase().replace(/[\s_-]+/g, " ");
    return SCENE_TOD_ALIASES[k] || SCENE_TOD_ALIASES[k.replace(/ /g, "")] || k;
  }

  // v47 T3a-C6 option (c) (spec r4 §6 [r4-Q] P1-4, Neon R17; CLOSED, no exceptions): these 4 L2-paired flow lines
  // encode a time cue in both the English gloss and the L2, so neither may be edited English-only. At render time
  // flows[i] is skipped unless the current (normalized) tod is one its time word allows (H-4 ALLOWED_TODS).
  // L2 text and the English gloss stay byte-identical. Verify Check 44 asserts this key set is exactly these 4.
  const T3A_RUNTIME_GATED_FLOWSPECS = Object.freeze({
    "neighborhood-market/flowSpecs[5]": Object.freeze(["evening", "night", "late night"]), // "tonight"
    "balcony-night/flowSpecs[0]": Object.freeze(["evening"]), // "evening"
    "late-night-tea/flowSpecs[5]": Object.freeze(["early morning", "morning"]), // "morning"
    "seaside-daydream/flowSpecs[4]": Object.freeze(["early morning", "morning"]), // "morning"
  });
  function t3aFlowTodOk(sceneId, i, todN) {
    const allowed = T3A_RUNTIME_GATED_FLOWSPECS[`${sceneId}/flowSpecs[${i}]`];
    return !allowed || allowed.includes(todN);
  }

  // ════════════════════════════════════════════════════════════════════════
  // SCENE/TIME STATE (rubric #13 + #14, rubric1314-continuity-fix)
  // One carried clock + place + weather record per session (narrator.sceneTime, also beat.carryState for callers
  // without a userFile). Every continuation beat is checked against it at render time:
  //   - the promised next scene is honoured unless it cannot fit the clock (then a spoken bridge, never a silent jump);
  //   - exits are filtered by clock FIRST, then by freshness (the T3a order let "visited" relax the time of day);
  //   - every English / L2 line that would assert another time of day (or a weekend habit on a weekday) is skipped
  //     or swapped for a fitting alternative before it is spoken;
  //   - "back to the living room" exits need the narrator to be physically home; leaving the rain needs a clearing cue.
  // Pure deterministic JS, $0, no edits to pack.w / meander-scenes.js / any frozen vocab list.
  // ════════════════════════════════════════════════════════════════════════
  const SCENE_TIME_SCHEMA = "scene-time/v1";
  const TOD_RANK = Object.freeze({ "early morning": 0, morning: 1, midday: 2, afternoon: 3, evening: 4, night: 5, "late night": 6 });
  const ST_EARLY = ["early morning", "morning"];
  const ST_LATE = ["evening", "night", "late night"];
  // cue -> tods at which the line may present it as the current time.
  const SCENE_TIME_CUES = Object.freeze({
    en: [
      [/\bgood morning\b/i, ST_EARLY],
      [/\b(?:breakfast|mornings?|sunrise|dawn)\b/i, ST_EARLY],
      [/\b(?:street|city|block|neighbou?rhood)\s+(?:slowly\s+)?wak(?:e|es|ing)\s+up\b/i, ST_EARLY],
      [/\b(?:midday|noon|lunch(?:time)?)\b/i, ["midday"]],
      [/\bafternoons?\b/i, ["midday", "afternoon"]],
      [/\b(?:evenings?|sunset|dinner|dusk|twilight|golden hour|streetlights?|street ?lamps?|after dark|glowing under the lamps)\b/i, ["evening", "night"]],
      [/\b(?:night|nights|tonight|midnight|moon(?:light)?|stars (?:are|come) out|late-night)\b/i, ST_LATE],
      [/\b(?:slant(?:s|ing)? low|light turns golden|light shifts|light (?:starts|starting) shifting|light dropped behind)\b/i, ["afternoon", "evening"]],
    ],
    "zh-CN": [
      [/早上|早晨|上午|早饭|早餐|早安/, ST_EARLY],
      [/中午|午饭|午餐/, ["midday"]],
      [/下午/, ["midday", "afternoon"]],
      [/傍晚|晚上|晚饭|晚餐|晚风|夜里|夜晚|深夜|月亮|晚安|路灯/, ST_LATE],
    ],
    "es-AR": [
      [/\b(?:buen día|buenos días|(?:la|esta|de|por la|las) mañanas?|desayuno)\b/i, ST_EARLY],
      [/\b(?:mediodía|almuerzo)\b/i, ["midday"]],
      [/\b(?:(?:la|esta|las|por la|de|a la) tardes?|buenas tardes)\b/i, ["midday", "afternoon", "evening"]],
      [/\b(?:buenas noches|(?:la|las|de|por la|a la) noches?|cena|atardecer|anochecer|luna|faroles)\b/i, ST_LATE],
    ],
    "sv-SE": [
      [/\b(?:god morgon|morgon(?:en|kaffe|ljus)?|morgnar|förmiddag(?:en)?|frukost(?:en)?)\b/i, ST_EARLY],
      [/\b(?:lunch(?:en)?|mitt på dagen)\b/i, ["midday"]],
      [/\b(?:eftermiddag(?:en|ar)?)\b/i, ["midday", "afternoon"]],
      [/\b(?:god kväll|kväll(?:en|sluften|smat|sbrus)?|natt(?:en)?|middag(?:en)?|skymning(?:en)?|månen|gatlyktorna)\b/i, ST_LATE],
    ],
  });
  // Retrospective / tomorrow forms never assert the present time.
  const SCENE_TIME_EXEMPT = Object.freeze({
    en: /\b(?:tomorrow(?: morning| night)?|last night|overnight|yesterday)\b/i,
    "zh-CN": /明天|昨晚|昨天|明早|一夜|整夜/,
    "es-AR": /\b(?:mañana (?:a la|por la|temprano)|hasta mañana|anoche|ayer|durante la noche|toda la noche)\b/i,
    "sv-SE": /\b(?:imorgon|i morgon|igår(?: kväll)?|under natten)\b/i,
  });
  // A sentence that plans ahead may name a LATER time of day, never an earlier one.
  const SCENE_TIME_PLAN = Object.freeze({
    en: /\b(?:later|plan(?:s|ning)?|going to|gonna|will|'ll|soon|after work)\b/i,
    "zh-CN": /要不要|打算|待会|等会|一会儿|准备|约|今晚|晚点/,
    "es-AR": /\b(?:vamos a|voy a|juntarnos|después|más tarde|esta noche|pensamos|quedamos)\b/i,
    "sv-SE": /\b(?:snart|ska|tänker|sen|senare|ikväll|i kväll)\b/i,
  });
  const SCENE_WEEKEND_CUES = Object.freeze({
    en: /\b(?:every (?:single )?weekend|weekends? like this|this weekend morning|lazy weekend|on weekends|it'?s (?:the|a) weekend)\b/i,
    "zh-CN": /每个周末|每到周末|周末的早上/,
    "es-AR": /\b(?:todos los fines de semana|cada fin de semana)\b/i,
    "sv-SE": /\b(?:varje helg|alla helger)\b/i,
  });
  const SCENE_WEEKEND_FUTURE = /\b(?:plan|planning|daydream|escape|escaping|getaway|someday|one day|next|book|want to|wanna)\b/i;
  // Physical place kind per meander scene (metadata only; scene text and vocab are untouched).
  const SCENE_HOME = new Set(["morning-kitchen", "evening-cooking", "late-night-tea", "balcony-night", "laundry-fold", "desk-break"]);
  const SCENE_RAIN = new Set(["rain-awning", "rainy-bookstore"]);
  const SCENE_DAYDREAM = new Set(["seaside-daydream"]);
  const BACK_HOME_RX = /\bback (?:to|into) (?:the|my) (?:living room|couch|apartment|kitchen)\b|\bback home\b/i;
  const RAIN_CLEAR_RX = /\b(?:rain(?:'s| has| is)? (?:stopped|eased|let up)|drizzle eased|stray drops|post-rain|blue sky|clearing)\b/i;
  // Engine-spoken bridge into a scene when the clock leaves no authored exit (e.g. cafe-window at 6:30 AM, where every
  // authored exit opens at 9:00). English only, no target-language words, no vocab.
  const SCENE_BRIDGE_LINES = Object.freeze({
    "cafe-window": "Okay, I want a proper coffee now, so let me walk down the block to {coffeeSpot}.",
    "morning-kitchen": "Alright, let me head back home and put the kettle on in my own kitchen.",
    "street-bakery": "My stomach just growled, so let me walk down to {bakery} for something warm.",
    "neighborhood-market": "Let me swing past the produce stalls down the street while I'm out.",
    "park-bench": "Let me loop over to {park} and sit under the trees for a few minutes.",
    "rainy-bookstore": "A few raindrops just hit my sleeve, so let me duck into that tiny bookstore nearby.",
    "transit-ride": "I have to get across town, so let me hop on the next ride.",
    "sunset-walk": "Let me take the slow way home through {area} now.",
    "evening-cooking": "Alright, let me head home and get something going on the stove.",
    "corner-hangout": "My friend just texted from the corner table down the street, so let me head over.",
    "balcony-night": "Let me head upstairs and step out onto the balcony for some air.",
    "late-night-tea": "Let me head home, put water on for tea and claim the couch.",
    "seaside-daydream": "Honestly, my mind keeps drifting to the coast.",
    "corner-kiosk": "Let me duck into the little corner shop for sparkling water.",
    "desk-break": "Alright, let me get back to my desk by the window for a bit.",
    "rain-awning": "Uh oh, the sky just opened up, so let me find the nearest awning.",
    "laundry-fold": "Let me head home and finally deal with the laundry.",
  });
  // v48 stdfloor (RUBRIC item 29): Band-3+ sIdx 6 hands off in <= 9 English words (time-neutral, first person,
  // same destination as the chosen drift), so the beat clears the 85 % floor even on the shortest scene pack.
  const SCENE_SHORT_HANDOFF = Object.freeze({
    "cafe-window": "Okay, off to the cafe for a coffee.",
    "morning-kitchen": "Alright, heading home to put the kettle on.",
    "street-bakery": "Okay, off to the bakery for something warm.",
    "neighborhood-market": "Let me swing past the produce stalls.",
    "park-bench": "Okay, off to the park for a bit.",
    "rainy-bookstore": "Raindrops, so I'm ducking into the bookstore.",
    "transit-ride": "Okay, time to hop on the next ride.",
    "sunset-walk": "Let me take the slow way home.",
    "evening-cooking": "Alright, home to get dinner going.",
    "corner-hangout": "My friend just texted, so I'm heading over.",
    "balcony-night": "Let me step out onto the balcony.",
    "late-night-tea": "Let me head home and make some tea.",
    "seaside-daydream": "Honestly, my mind keeps drifting to the coast.",
    "corner-kiosk": "Let me duck into the corner shop.",
    "desk-break": "Alright, back to my desk for a bit.",
    "rain-awning": "Uh oh, rain, so I'm finding an awning.",
    "laundry-fold": "Let me head home and deal with the laundry.",
  });
  // RUBRIC item-29 spoken word units (parity with index.html spokenWordUnits): Latin words 1 each, CJK ceil(n/1.5).
  const B3_FLOOR = Object.freeze({ 3: 0.48, 4: 0.65, 5: 0.76, 6: 0.85 });
  function spokenWordUnitsSK(txt) {
    const s = String(txt || "").replace(/[⟦⟧⟪⟫]/g, " ");
    const cjkRx = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g;
    const han = (s.match(cjkRx) || []).length;
    const latin = (s.replace(cjkRx, " ").match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’-]*/gu) || []).length;
    return latin + Math.ceil(han / 1.5);
  }
  const SCENE_CLEAR_BRIDGE = "The rain has finally let up.";
  const SCENE_REROUTE_BRIDGE = "Change of plans, actually, since it's later than I thought.";

  function splitSceneSentences(text) {
    // No lookbehind: the classic script must still parse on older Safari.
    return (String(text || "").match(/[^.!?。！？]+[.!?。！？]*/g) || []).map((x) => x.trim()).filter(Boolean);
  }
  /** Clock-vs-line check. Returns null when the line fits, else { cue, rule }. lang is "en" or the target tag. */
  function sceneTimeClash(text, lang, clock) {
    if (!clock || !text) return null;
    const key = lang === "en" ? "en" : lang;
    const table = SCENE_TIME_CUES[key] || null;
    const exempt = SCENE_TIME_EXEMPT[key] || null;
    const plan = SCENE_TIME_PLAN[key] || null;
    const wk = SCENE_WEEKEND_CUES[key] || null;
    for (const sent of splitSceneSentences(text)) {
      if (table && !(exempt && exempt.test(sent))) {
        for (const [rx, ok] of table) {
          const m = sent.match(rx);
          if (!m || ok.includes(clock.tod)) continue;
          if (plan && plan.test(sent) && Math.min(...ok.map((t) => TOD_RANK[t])) > (TOD_RANK[clock.tod] ?? 1)) continue;
          return { cue: m[0], rule: lang === "en" ? "S-TOD-EN" : "S-TOD-L2" };
        }
      }
      if (wk && !clock.isWeekend) {
        const m = sent.match(wk);
        if (m && !SCENE_WEEKEND_FUTURE.test(sent)) return { cue: m[0], rule: "S-DOW" };
      }
    }
    return null;
  }
  /** The session clock for this beat: world clock, with day/weekend carried from the session when the caller omits it. */
  function resolveSceneClock(world, carried) {
    const w = world || {};
    const c = (carried && typeof carried === "object") ? carried : null;
    const tod = normalizeSceneTod(w.timeOfDay || (c && c.tod) || "morning");
    const rawDay = String(w.dayName || "").trim();
    const dayName = (rawDay && rawDay.toLowerCase() !== "today") ? rawDay : ((c && c.dayName) || rawDay || "today");
    const isWeekend = typeof w.isWeekend === "boolean" ? w.isWeekend : (/^(sat|sun)/i.test(dayName) || Boolean(c && c.isWeekend && !rawDay));
    return { tod, dayName: sanitizeEnglish(dayName).slice(0, 16), isWeekend };
  }
  function sanitizeSceneTime(st) {
    if (!st || typeof st !== "object") return null;
    const s = (v, n) => String(v || "").trim().slice(0, n);
    return {
      v: 1,
      schema: SCENE_TIME_SCHEMA,
      tod: normalizeSceneTod(st.tod || ""),
      dayName: s(st.dayName, 16),
      isWeekend: Boolean(st.isWeekend),
      physicalScene: s(st.physicalScene, 48),
      weather: st.weather === "rain" ? "rain" : "clear",
      beat: Math.max(0, Math.min(9999, Number(st.beat) || 0)),
    };
  }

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
      const m = `${gA}, please`;
      if (isCjk(lang)) return { text: ensureSentencePunct(lang, `${pA}、${pB}`), m };
      if (isArabic(lang)) return { text: ensureSentencePunct(lang, `${pA}، ${pB}`), m };
      return { text: ensureSentencePunct(lang, `${capFirstTarget(lang, pA)}, ${pB}`), m };
    }

    // Rule 2: "a little bit" + adjective/state (e.g. "Un poco cansado.")
    const modFirstLang = /^(es|fr|pt|it|de|nl|sv|ru|tr|en|ja|ko)/i.test(lang);
    if (modFirstLang && isLittleBitGloss(gA) && isModifiableStateGloss(gB, b.role)) {
      const m = `a little bit ${gB}`;
      if (isCjk(lang)) return { text: ensureSentencePunct(lang, `${pA}${pB}`), m };
      return { text: ensureSentencePunct(lang, `${capFirstTarget(lang, pA)} ${pB}`), m };
    }

    // Rule 3: "I want" + infinitive or indefinite item in Romance/English SVO (e.g. "Quiero viajar.", "Quiero un café.")
    if (/^(es|pt|it|fr|en)/i.test(lang) && gA === "i want") {
      const bIsInf = /^to\s+[a-z]/.test(gB) && !/^to be\b/.test(gB);
      const bIsIndef = /^(a |one |another |good food)/.test(gB);
      if (bIsInf || bIsIndef) {
        return { text: ensureSentencePunct(lang, `${capFirstTarget(lang, pA)} ${pB}`), m: `I want ${gB}` };
      }
    }

    // Rule 4: Spanish "dónde queda" / Portuguese "onde fica" + place noun (e.g. "¿Dónde queda la playa?")
    if (isSpanish(lang) && kA === "donde queda" && isPlaceNounGloss(gB)) {
      return { text: `¿${capFirstTarget(lang, pA)} ${pB}?`, m: `where is ${gB}?` };
    }
    if (/^pt/i.test(lang) && kA === "onde fica" && isPlaceNounGloss(gB)) {
      return { text: `${capFirstTarget(lang, pA)} ${pB}?`, m: `where is ${gB}?` };
    }

    // Rule 5: "see you soon" + "tomorrow"/"today" in Spanish/Portuguese/Italian/French/English (e.g. "Nos vemos mañana.")
    if (/^(es|pt|it|fr|en)/i.test(lang) && (kA === "nos vemos" || kA === "a bientot" || kA === "ci vediamo" || kA === "see you soon") && (gB === "tomorrow" || gB === "today")) {
      if (kA === "nos vemos" || kA === "ci vediamo") {
        return { text: ensureSentencePunct(lang, `${capFirstTarget(lang, pA)} ${pB}`), m: `see you ${gB}` };
      }
    }

    return null;
  }

  function findAllNaturalCombos(lang, chunks, themePack, allowedStrictFragments, enforceExplained, maxCombos = 2) {
    if (!Array.isArray(chunks) || chunks.length < 2) return [];
    const out = [];
    const seenText = new Set();
    const pushIfNew = (item) => {
      if (!item || !item.text) return;
      const k = normKey(item.text);
      if (!k || seenText.has(k)) return;
      seenText.add(k);
      out.push(item);
    };

    if (themePack && Array.isArray(themePack.combos)) {
      for (const entry of themePack.combos) {
        if (out.length >= maxCombos) break;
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
            pushIfNew({ text: cand, a: hitA, b: hitB, m: sanitizeEnglish(entry.m || "") });
            continue;
          }
        }
        const kCand = normKey(cand);
        const hits = chunks.filter((x) => x && kCand.includes(normKey(x.p)));
        if (hits.length >= 2) {
          pushIfNew({ text: cand, a: hits[0], b: hits[1], m: sanitizeEnglish((entry && entry.m) || "") });
        }
      }
    }

    for (let i = 0; i < chunks.length && out.length < maxCombos; i++) {
      const c = chunks[i];
      if (!c) continue;
      if (typeof c.combo === "string" && c.combo.trim()) {
        const cand = ensureSentencePunct(lang, capFirstTarget(lang, c.combo.trim()));
        if (!enforceExplained || isExplainedOnly(cand, allowedStrictFragments)) {
          const kCand = normKey(cand);
          const hits = chunks.filter((x) => x && kCand.includes(normKey(x.p)));
          if (hits.length >= 2) {
            pushIfNew({ text: cand, a: hits[0], b: hits[1], m: "" });
          }
        }
      }
    }

    for (let i = 0; i < chunks.length && out.length < maxCombos; i++) {
      for (let j = i + 1; j < chunks.length && out.length < maxCombos; j++) {
        const ab = tryOrderedPairCombo(lang, chunks[i], chunks[j]);
        if (ab && ab.text && (!enforceExplained || isExplainedOnly(ab.text, allowedStrictFragments))) {
          pushIfNew({ text: ab.text, a: chunks[i], b: chunks[j], m: sanitizeEnglish(ab.m || "") });
          continue;
        }
        const ba = tryOrderedPairCombo(lang, chunks[j], chunks[i]);
        if (ba && ba.text && (!enforceExplained || isExplainedOnly(ba.text, allowedStrictFragments))) {
          pushIfNew({ text: ba.text, a: chunks[j], b: chunks[i], m: sanitizeEnglish(ba.m || "") });
        }
      }
    }
    return out;
  }

  function findNaturalCombo(lang, chunks, themePack, allowedStrictFragments, enforceExplained) {
    const all = findAllNaturalCombos(lang, chunks, themePack, allowedStrictFragments, enforceExplained, 1);
    return all.length ? all[0] : null;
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
    if (band >= 4) return "B2 / Upper-Intermediate";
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
    // C-Q13 arm C (G15 B.1): the slice reports the ACTIVE band (manual Starting Point) and never
    // below it; the stored profile (level/band, v1/v2 schema) is not changed.
    const levelHint = Number.isFinite(Number(opts && opts.levelHint)) ? Math.max(0, Math.min(4, Math.floor(Number(opts.levelHint)))) : 0;
    const band = Math.max(prof.band, levelHint);
    const sliceLevel = Math.max(Number(prof.level) || 0, levelHint);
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
    const freshCap = Number.isFinite(Number(opts && opts.maxFresh)) ? Math.max(1, Math.floor(Number(opts.maxFresh))) : 2; // C-Q13 arm C (G15 B.3)
    const maxFresh = Math.max(1, Math.min(freshCap, maxTotal - activeFocus.length));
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

    const nar = prof.narrator || createEmptyNarratorState(lang);
    const persona = getNarratorPersona(lang);

    return {
      schema: SCHEMA_VERSION,
      lang,
      langLabel: sanitizeEnglish(langLabel || lang),
      baseLabel: sanitizeEnglish(baseLabel || "English"),
      level: sliceLevel,
      band,
      cefr: cefrForBand(band),
      pace: "unhurried-eyes-free",
      knownSample,
      activeFocus,
      freshTarget,
      narrator: {
        personaName: sanitizeEnglish(nar.personaName || (persona && persona.name) || ""),
        vibe: sanitizeEnglish((persona && persona.vibe) || ""),
        rituals: Array.isArray(persona && persona.rituals) ? persona.rituals.slice(0, 3).map(sanitizeEnglish) : [],
        ongoingArcs: Array.isArray(persona && persona.ongoingArcs) ? persona.ongoingArcs.slice(0, 3).map(sanitizeEnglish) : [],
        city: nar.city,
        area: nar.area,
        currentScene: nar.currentScene || "",
        activity: nar.activity || "",
        openThread: nar.openThread || "",
        nextSceneId: nar.nextSceneId || "",
        recentScenes: Array.isArray(nar.recentScenes) ? nar.recentScenes.slice(0, 8) : [],
        lifeLog: Array.isArray(nar.lifeLog) ? nar.lifeLog.slice(-8) : [],
      },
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

  // ════════════════════════════════════════════════════════════════════════
  // INLINE FALLBACK NARRATOR WORLD (USED ONLY IF narrator-world.js NOT LOADED)
  // Cleanly yields to window.LS_NARRATOR_WORLD whenever loaded!
  // ════════════════════════════════════════════════════════════════════════

  const FALLBACK_LIFE_SCENES = [
    {
      id: "kitchen-kettle",
      tods: ["early morning", "morning"],
      activity: "making coffee in the kitchen",
      themeHint: "cafe-work",
      interruptOpens: [
        "I literally just put the kettle on over here in {area} and opened the fridge to find basically nothing.",
        "Hey, perfect timing, I'm standing in my kitchen in {area} waiting for the coffee water to boil and trying to wake up.",
        "Perfect timing, I just got the coffee going in the kitchen here in {city} while the street outside is still waking up.",
      ],
      resumeOpens: [
        "Back at it here in {area} - I was still lingering in the kitchen deciding whether to pour a second cup.",
        "Back from the pause - I barely made it past the kitchen counter in {area} since we left off.",
      ],
      midStreamEntries: [
        "So yeah, I opened the fridge again hoping something magically appeared, and nope, definitely a bakery run kind of day.",
        "Anyway, the kettle finally clicked off, so I poured a mug and leaned on the counter looking out over {area}.",
        "Alright, coffee is poured, though I already know I'm going to need real food from {bakery} pretty soon.",
      ],
      openHandoffs: [
        { line: "Actually wait, let me grab my keys real quick, I think I'm finally walking down to {bakery} before the good stuff disappears.", next: "bakery-walk" },
        { line: "Hold on, let me crack the window and see what the sky over {area} is doing before I pick a jacket.", next: "balcony-weather" },
        { line: "Let me carry this mug over to my desk and pretend I'm about to get my life together for a bit.", next: "desk-warmup" },
      ],
    },
    {
      id: "bakery-walk",
      tods: ["morning", "midday", "afternoon"],
      activity: "walking down to the corner bakery",
      themeHint: "food-market",
      interruptOpens: [
        "Halfway down {street} in {area} right now, I'm walking over to {bakery} before the line gets ridiculous.",
        "Just stepped outside in {city} to grab something warm from {bakery} down the block.",
        "I'm literally walking past the corner trees in {area} heading toward {bakery} right now.",
      ],
      resumeOpens: [
        "Right, where was I - I'm still right outside {bakery} in {area} trying to decide what actually looks freshest today.",
        "Picking back up - I'm just walking back from {bakery} with a warm paper bag in my hand.",
      ],
      midStreamEntries: [
        "Okay I made it out the door and I'm heading down {street} toward {bakery}, and the smell coming out of there is honestly unfair.",
        "So I grabbed my keys and walked over to {bakery}, and of course the line is already half a block down {area}.",
        "Alright, I'm outside walking toward {bakery} now, and the air in {city} feels way better than staring at my empty fridge.",
      ],
      openHandoffs: [
        { line: "Wait, the line at {coffeeSpot} right next door actually looks short for once, I'm ducking in real quick.", next: "coffee-counter" },
        { line: "Got my warm bag from {bakery}, let me cut over toward {park} and find a sunny bench to sit for a minute.", next: "park-bench" },
        { line: "Let me wander past {market} on the way back and see if they put out decent fruit today.", next: "market-browse" },
      ],
    },
    {
      id: "coffee-counter",
      tods: ["morning", "midday", "afternoon"],
      activity: "grabbing a coffee at the corner spot",
      themeHint: "cafe-work",
      interruptOpens: [
        "Standing near the counter at {coffeeSpot} in {area} watching the barista fly through orders.",
        "Oh hey, I just grabbed a tiny stool by the window at {coffeeSpot} here in {city}.",
        "Just ducked into {coffeeSpot} in {area} to grab a coffee and watch the neighborhood go by.",
      ],
      resumeOpens: [
        "Back from the pause - I'm still sitting by the window at {coffeeSpot} nurse-sipping the rest of my coffee.",
        "Picking back up - I barely moved from my corner table at {coffeeSpot} during the break.",
      ],
      midStreamEntries: [
        "Alright, coffee secured, I grabbed the little stool by the window at {coffeeSpot} and people-watching here is undefeated.",
        "So I ducked into {coffeeSpot} and of course ran into two neighbors from {area} who immediately started debating the weather.",
        "Okay I'm sitting at {coffeeSpot} with a fresh cup, and the playlist in here is actually way too good for a weekday.",
      ],
      openHandoffs: [
        { line: "Let me finish the last sip of this and walk over toward {park} while the light still looks good.", next: "park-bench" },
        { line: "Alright, caffeine kicked in, let me head back and open my laptop before I procrastinate the whole day away.", next: "desk-warmup" },
        { line: "Actually I still have one quick errand down {street}, let me toss this cup and start walking.", next: "errand-streets" },
      ],
    },
    {
      id: "balcony-weather",
      tods: ["early morning", "morning", "afternoon"],
      activity: "checking the sky and breeze outside",
      themeHint: "weather-outdoors",
      interruptOpens: [
        "Leaning out over {street} in {area} at the moment, trying to figure out if it's actually going to rain or just bluff all day.",
        "Just stepped out for air in {city} and the sky looks like it cannot make up its mind.",
        "Standing by the open window here in {area} listening to the street wake up and feeling the breeze.",
      ],
      resumeOpens: [
        "Picking back up here in {city} - the clouds still haven't decided what they're doing since we paused.",
        "Picking back up - I'm still watching the street from the window here in {area}.",
      ],
      midStreamEntries: [
        "So I checked outside and the air in {city} actually feels way nicer than the forecast promised.",
        "Okay I stepped out to test the temperature, and there's a cool little breeze cutting right down {street}.",
        "Yeah, looking at the sky over {area}, I'm definitely grabbing a light jacket just in case before I head anywhere.",
      ],
      openHandoffs: [
        { line: "Alright, that breeze convinced me, I'm putting my shoes on and walking down to {bakery}.", next: "bakery-walk" },
        { line: "Too nice to stay indoors, let me head over to {park} and get a little fresh air.", next: "park-bench" },
        { line: "Let me cross off that quick errand down {street} before the sky actually changes its mind.", next: "errand-streets" },
      ],
    },
    {
      id: "desk-warmup",
      tods: ["morning", "midday", "afternoon"],
      activity: "getting settled at the desk",
      themeHint: "daily-rhythm",
      interruptOpens: [
        "Honestly thanks for the distraction, I was staring at twenty open tabs at my desk here in {area}.",
        "Just sat down at my desk in {city} pretending I'm about to answer all the emails I ignored yesterday.",
        "Right now I'm clearing random mugs off my desk in {area} before I even pretend to focus.",
      ],
      resumeOpens: [
        "Jumping back in - I'm still at my desk in {area} and somehow my to-do list got longer during the break.",
        "Back from the pause - I needed a quick breather from the screen here anyway.",
      ],
      midStreamEntries: [
        "So I sat down at my desk with the coffee, answered exactly two messages, and immediately looked out the window again.",
        "Alright, I opened the laptop here in {area} and realized I definitely need food before I try to think too hard.",
        "Yeah, staring at this screen for too long turns my brain to mush, so talking through real stuff out loud is way better.",
      ],
      openHandoffs: [
        { line: "Wait, it's already way past when I meant to eat, let me close the laptop and figure out lunch.", next: "lunch-craving" },
        { line: "I need to stretch my legs for ten minutes, let me step outside for a quick loop around {area}.", next: "afternoon-stroll" },
        { line: "Actually I'm out of coffee already, I'm taking a quick walk over to {coffeeSpot}.", next: "coffee-counter" },
      ],
    },
    {
      id: "park-bench",
      tods: ["morning", "midday", "afternoon"],
      activity: "sitting on a bench by the park",
      themeHint: "weather-outdoors",
      interruptOpens: [
        "Just grabbed a bench over by {park} in {area} and there are at least six dogs sprinting past me.",
        "So right now I'm sitting outside near {park} in {city} soaking up a little daylight between things.",
        "Wandered over to {park} in {area} for a minute because staying indoors felt illegal today.",
      ],
      resumeOpens: [
        "Okay, picking up the thread - I'm still on this bench by {park} watching the afternoon light shift through the trees.",
        "Hey, I was just about to get up from {park} and start moving again.",
      ],
      midStreamEntries: [
        "Okay I found a sunny bench near {park}, and a tiny terrier just tried to negotiate for half of my snack.",
        "So I cut over to {park} in {area}, and honestly sitting under the trees for five minutes resets my whole mood.",
        "Alright, sitting here by {park} listening to the leaves and city noise mix together is pretty hard to beat.",
      ],
      openHandoffs: [
        { line: "Alright, let me stand up and cut through {street} to knock out one quick errand while I'm out.", next: "errand-streets" },
        { line: "My phone just buzzed, looks like a friend from {area} is texting about meeting up later.", next: "friend-text" },
        { line: "Getting a little hungry sitting out here, let me walk past {market} and see what looks good.", next: "market-browse" },
      ],
    },
    {
      id: "lunch-craving",
      tods: ["midday", "afternoon"],
      activity: "figuring out what to eat for lunch",
      themeHint: "food-market",
      interruptOpens: [
        "My stomach just reminded me I completely forgot lunch here in {area}.",
        "Quick update from my end - I'm pacing around in {city} trying to decide between cooking something fast or walking out for food.",
        "Just looked at the clock in {area} and realized I've only had coffee so far today.",
      ],
      resumeOpens: [
        "Back at it - I still haven't officially picked lunch yet, I'm terrible at deciding when I'm already hungry.",
        "Picking back up - I'm finally walking out to hunt down actual food in {area}.",
      ],
      midStreamEntries: [
        "Okay I shut the laptop because my stomach was getting loud, and now I'm debating every food spot in {area}.",
        "So yeah, lunch is officially overdue, and walking past all the little kitchens in {city} is not helping my patience.",
        "Alright, I gave up on leftovers and decided to head toward {market} to grab something fresh instead.",
      ],
      openHandoffs: [
        { line: "Let me duck into {market} right here and grab something warm plus a few things for tonight.", next: "market-browse" },
        { line: "Actually I'll grab a quick bite and take a slow walk down {street} to clear my head.", next: "afternoon-stroll" },
        { line: "Wait, let me peek into {coffeeSpot} on the way, they usually have good sandwiches left.", next: "coffee-counter" },
      ],
    },
    {
      id: "market-browse",
      tods: ["morning", "midday", "afternoon", "evening"],
      activity: "browsing the neighborhood market",
      themeHint: "food-market",
      interruptOpens: [
        "Quick check-in from {market} in {area} - I'm browsing the stalls and trying not to buy three times more than I can carry.",
        "Just walked into {market} here in {city} for two things and already have a full basket.",
        "I'm over at {market} in {area} picking out fresh bread and whatever produce actually looks ripe today.",
      ],
      resumeOpens: [
        "Picking back up - I'm still weaving through {market} in {area} trying to remember the one thing I actually came for.",
        "Okay, where was I - I just paid at {market} and now my tote bag weighs a ton.",
      ],
      midStreamEntries: [
        "So I wandered into {market} for literally one ingredient and immediately got distracted by fresh tomatoes and warm bread.",
        "Okay I'm at {market} in {area}, and the guy behind the counter just talked me into trying some ridiculously good fruit.",
        "Alright, basket is way heavier than planned at {market}, which means I'm definitely cooking real food later.",
      ],
      openHandoffs: [
        { line: "Alright, bags are packed, let me take the scenic route back down {street} before my arms fall off.", next: "afternoon-stroll" },
        { line: "Let me haul all this back to the kitchen and start chopping things up for dinner.", next: "cooking-prep" },
        { line: "Oh wait, my phone just buzzed while I was paying, let me see what my friend is up to tonight.", next: "friend-text" },
      ],
    },
    {
      id: "errand-streets",
      tods: ["morning", "midday", "afternoon"],
      activity: "running a quick errand across the neighborhood",
      themeHint: "around-town",
      interruptOpens: [
        "Mid-errand over here, cutting down {street} in {area} to knock out one quick thing before everything closes.",
        "Weaving through the side streets here in {city} because I always pick the slightly longer route.",
        "Walking across {area} running a tiny errand and definitely getting distracted by every storefront.",
      ],
      resumeOpens: [
        "Back from the pause - I'm still making my way back through {area} after that errand took twice as long as expected.",
        "Picking back up - I just turned back onto {street} heading toward my side of town.",
      ],
      midStreamEntries: [
        "So I took the side streets down {street} to knock out my errand, and of course I got mildly turned around for two blocks.",
        "Okay errand officially done, and now I'm wandering back through {area} at half the speed.",
        "Alright, walking through {city} on foot is still the best way to notice tiny corners I'd completely miss otherwise.",
      ],
      openHandoffs: [
        { line: "Let me swing by {market} on the walk back so I don't have to leave the house again later.", next: "market-browse" },
        { line: "Wait, my friend just texted asking if I'm around {area} later, let me check what they're thinking.", next: "friend-text" },
        { line: "The light is starting to turn golden over {street}, let me take the slow walk home.", next: "sunset-walk" },
      ],
    },
    {
      id: "afternoon-stroll",
      tods: ["midday", "afternoon"],
      activity: "taking a quick walk around the block",
      themeHint: "sea-travel",
      interruptOpens: [
        "Just stepped out for a quick loop around {area} because my brain needed fresh air.",
        "Hey, good timing - I'm wandering down {street} in {city} with zero agenda for the next twenty minutes.",
        "Taking an afternoon walk through {area} and honestly the street noise feels weirdly calming today.",
      ],
      resumeOpens: [
        "Right, where was I - I'm still out wandering around {area}, somehow a ten-minute loop always turns into thirty.",
        "Right, back to it - I'm halfway through my walk back through {city}.",
      ],
      midStreamEntries: [
        "So I stepped out for a quick loop around {area}, and walking without checking my phone every minute feels so good.",
        "Okay I'm strolling down {street} watching cafes fill up for the late afternoon rush here in {city}.",
        "Alright, fresh air totally worked, now I'm already daydreaming about taking a weekend trip somewhere near the water.",
      ],
      openHandoffs: [
        { line: "Wait, my phone just lit up, looks like a friend wants to figure out plans for later.", next: "friend-text" },
        { line: "The sun is starting to drop behind the buildings in {area}, let me start heading back.", next: "sunset-walk" },
        { line: "Let me swing past {park} one last time on the way home.", next: "park-bench" },
      ],
    },
    {
      id: "friend-text",
      tods: ["afternoon", "evening"],
      activity: "sorting out casual plans with a friend",
      themeHint: "friends-plans",
      interruptOpens: [
        "Funny timing, a friend from {area} literally just texted asking if I'm free to grab a bite later.",
        "Standing here in {city} trading voice notes with a friend trying to nail down a simple plan.",
        "I was just answering a text from a friend down the street about meeting up before it gets too late.",
      ],
      resumeOpens: [
        "Jumping back in - we're still going back and forth on what time to meet up here in {area}.",
        "Right, back to it - my friend finally picked a spot near {area}, took us only twelve messages.",
      ],
      midStreamEntries: [
        "So my friend texted asking what I'm up to, and naturally a two-second check-in turned into a whole debate over where to eat.",
        "Okay we're trying to pick a time to hang out here in {city}, and both of us keep saying whatever works best.",
        "Alright, we finally settled on keeping tonight super low-key around {area} instead of crossing town.",
      ],
      openHandoffs: [
        { line: "Alright, let me step outside and walk down {street} while the sky is still turning pink.", next: "sunset-walk" },
        { line: "Actually we decided to just eat in tonight, so let me head into the kitchen and get dinner started.", next: "cooking-prep" },
        { line: "Plans sorted for tomorrow instead, which means I'm officially claiming the couch for the rest of the night.", next: "couch-winddown" },
      ],
    },
    {
      id: "sunset-walk",
      tods: ["afternoon", "evening"],
      activity: "walking back as the streetlights come on",
      themeHint: "around-town",
      interruptOpens: [
        "Walking back down {street} in {area} right as all the warm streetlights are flickering on.",
        "Right now I'm on my walk home through {city}, the whole sky just turned that wild orange-pink color.",
        "Heading back through {area} right now while everyone's spilling out onto the corner sidewalks.",
      ],
      resumeOpens: [
        "Okay, picking up the thread - I'm just two blocks from my front door in {area} now, night air feels crisp.",
        "Picking back up - I'm finishing the walk home along {street}.",
      ],
      midStreamEntries: [
        "So I'm heading back down {street} as the evening settles in over {city}, and every restaurant we pass smells incredible.",
        "Okay the streetlights just clicked on across {area}, honestly this hour is my favorite part of the whole day.",
        "Alright, almost back to my building, and the breeze coming off {street} finally cooled everything down.",
      ],
      openHandoffs: [
        { line: "Alright, I'm unlocking the front door now, let me drop my bag and throw together something warm in the kitchen.", next: "cooking-prep" },
        { line: "Just walked inside and kicked my shoes off, I am heading straight for the couch for ten minutes.", next: "couch-winddown" },
        { line: "Let me put the kettle on for some evening tea before I do anything else.", next: "late-tea" },
      ],
    },
    {
      id: "cooking-prep",
      tods: ["evening", "night"],
      activity: "making a simple dinner in the kitchen",
      themeHint: "evening-home",
      interruptOpens: [
        "In the kitchen here in {area} chopping up whatever I actually managed to buy today.",
        "Hey, perfect timing, I'm throwing together a lazy dinner in {city}, olive oil is already warming up on the stove.",
        "Just turned the stove on in my kitchen in {area} and put some music on low in the background.",
      ],
      resumeOpens: [
        "Back at it - dinner is finally simmering away here in {area} and the whole apartment smells way better.",
        "Okay, where was I - I just pulled everything off the stove and grabbed a bowl.",
      ],
      midStreamEntries: [
        "Okay I dropped my bag, washed my hands, and I'm tossing a super simple dinner together in the kitchen right now.",
        "So yeah, cooking at home won tonight, I've got garlic going in the pan and zero regrets about skipping takeout.",
        "Alright, dinner is halfway done here in {area}, and honestly chopping vegetables is weirdly good thinking time.",
      ],
      openHandoffs: [
        { line: "Okay food is ready, let me grab a plate and crash on the couch while it's still hot.", next: "couch-winddown" },
        { line: "Once I rinse these two pans, I'm definitely putting a mug of tea on for the night.", next: "late-tea" },
      ],
    },
    {
      id: "couch-winddown",
      tods: ["evening", "night"],
      activity: "unwinding on the couch at home",
      themeHint: "evening-home",
      interruptOpens: [
        "Oh hey, perfect timing, I literally just kicked my shoes off and sank into the couch here in {area}.",
        "So I'm finally sitting down for the night in {city} while the street outside gets quiet.",
        "Oh hey, I'm curled up on the couch here in {area} letting the whole day catch up with me.",
      ],
      resumeOpens: [
        "Picking back up - I still haven't moved an inch from the couch here in {area}.",
        "Picking back up - the apartment is super quiet now and I'm just hanging out.",
      ],
      midStreamEntries: [
        "Alright, shoes off, lights turned down low, and the traffic outside in {city} finally dropped to a hum.",
        "So I made it to the couch with zero plans to get back up anytime soon, honestly best part of the night.",
        "Okay I'm just lounging here in {area} replaying the funny little moments from today.",
      ],
      openHandoffs: [
        { line: "Actually let me walk over to the kitchen and put the kettle on for a warm cup of tea.", next: "late-tea" },
        { line: "Wait, let me check the window before I forget, I think I hear light rain starting outside.", next: "balcony-weather" },
      ],
    },
    {
      id: "late-tea",
      tods: ["evening", "night"],
      activity: "making a quiet mug of tea late at night",
      themeHint: "daily-rhythm",
      interruptOpens: [
        "Up late again over here - I'm in the kitchen in {area} steeping a mug of herbal tea while {city} goes quiet.",
        "Hey, good timing, I just boiled water for a late mug of tea here in {area} before calling it a night.",
        "Oh hey, I'm leaning by the kitchen window in {city} with a hot mug watching the empty street below.",
      ],
      resumeOpens: [
        "Back from the pause - my tea is finally cool enough to drink here in {area}.",
        "Right, back to it - still hanging out with my mug while the block outside is dead quiet.",
      ],
      midStreamEntries: [
        "Okay tea is steeping, and honestly {area} at this hour feels like a completely different city.",
        "So I boiled water for one last mug, and the whole neighborhood outside my window finally went still.",
        "Alright, warm mug in hand, just letting the mind wander through tomorrow's loose plans.",
      ],
      openHandoffs: [
        { line: "Let me take this mug back to the couch and stretch out for a few more minutes.", next: "couch-winddown" },
        { line: "Wait, I should definitely set out my coffee mug now so tomorrow morning me actually has a chance.", next: "kitchen-kettle" },
      ],
    },
  ];

  // Band 0 first-person narrator story weaves (ZERO teacher cues!)
  const FALLBACK_STORY_WEAVES = {
    noun: [
      "I was literally just thinking about {gloss} a second ago, around here people say:",
      "Funny enough, {gloss} just popped right into my head, out here you hear:",
      "Look, right in the middle of all this comes {gloss}, locals just call it:",
      "Every single time I'm doing this in {city}, {gloss} comes up, people say:",
      "Wait, speaking of my day here, {gloss} is everywhere around {area}, it's:",
      "Oh, that reminds me of {gloss} from earlier, around {city} everybody says:",
      "Seriously, you can't go ten minutes in {area} without running into {gloss}:",
      "Right as I was thinking about {gloss}, the local word popped right up:",
      "I always notice {gloss} first when I step out in {city}, they call it:",
      "One thing I definitely cannot skip today is {gloss}, locals just say:",
    ],
    infinitive: [
      "Honestly all I really feel like doing right now is to {bareVerb}, around here that's:",
      "My whole plan for the rest of today basically boils down to wanting to {bareVerb}:",
      "I was just telling myself I really need to {bareVerb} later, locals say:",
      "Funny how fast the urge hits to {bareVerb} on a day like this, out here it's:",
      "Whenever I get a free hour in {city}, all I want is to {bareVerb}:",
      "I keep promising myself I'll make time to {bareVerb} this week, people say:",
      "Half my texts with friends in {area} are just about wanting to {bareVerb}:",
      "If today goes half as planned, I'm definitely going to {bareVerb}, that's:",
      "Seriously, the second I get the chance to {bareVerb}, I'm taking it, locals say:",
      "I swear every weekday I end up wishing I could just {bareVerb} instead:",
    ],
    question: [
      "I swear I end up asking {qClean} at least twice a week around {area}, people say:",
      "When I bump into a neighbor here in {city} and want to ask {qClean}, it's just:",
      "Literally earlier today I had to lean over and ask {qClean}, out here you say:",
      "Funny how often you just need to ask {qClean} when you're out in {area}:",
      "If you were walking next to me in {city} and wanted to ask {qClean}, you'd say:",
      "I used to overthink asking {qClean} here until I heard locals just drop:",
      "Every time I step into a new spot in {area}, I end up asking {qClean}:",
      "A friend here laughed when I asked {qClean} too formally because locals just say:",
      "Honestly asking {qClean} around {city} is super casual, people just toss out:",
      "Next time you catch someone's eye here and want to ask {qClean}, it's literally:",
    ],
    expression: [
      "I probably blurt out {gloss} ten times a day around {city}, locals say:",
      "A neighbor downstairs literally just tossed out {gloss} to me earlier, like:",
      "Around {area}, {gloss} is basically everyone's default line, you hear:",
      "I caught myself saying {gloss} out loud twice already today, out here it's:",
      "Honestly {gloss} saves me in half my conversations around {city}, people say:",
      "You hear {gloss} echoing out of every little corner shop in {area}:",
      "My friend here drops {gloss} into basically every story, it sounds like:",
      "If you hung out in {city} for one afternoon, you'd hear {gloss} nonstop:",
      "Weirdly enough, '{gloss}' became one of the first local phrases I picked up around {area}:",
      "Whenever '{gloss}' fits the moment around here, locals don't overthink it, they say:",
    ],
  };

  // Safe quoted-speech fallback intros (ONLY used if a custom phrase isn't in LS_PHRASE_MOMENTS!)
  const SAFE_QUOTED_INTROS = [
    "Whenever someone around {city} wants to say '{gloss}', it sounds like:",
    "Out on the block here, when someone wants to say '{gloss}', people just say:",
    "Earlier at {coffeeSpot} someone wanted to say '{gloss}' and casually dropped:",
    "In everyday talk around {area}, the natural way to say '{gloss}' is:",
    "When I'm hanging out in {city} and want to say '{gloss}', locals say:",
    "Around here, when folks mean '{gloss}', they just toss out:",
  ];

  // Safe quoted-speech fallback recalls (ONLY used if a custom phrase isn't in LS_PHRASE_MOMENTS!)
  const FALLBACK_CASUAL_RECALL_BRIDGES = [
    "Wait, before I say it again, how do people here say '{gloss}'?",
    "Hold on, see if the local way to say '{gloss}' comes back first:",
    "Quick check while we're talking - how do locals say '{gloss}'?",
    "Don't let me spoil it - how would a local say '{gloss}' here?",
    "Before I blurt it out, still remember how folks say '{gloss}'?",
    "Give it a beat - how did people around here say '{gloss}'?",
    "Wait a second - try hearing the local phrase for '{gloss}' first:",
    "Quick rewind - what's the casual way to say '{gloss}'?",
  ];

  // Casual mid-story assembly bridges (ZERO "put X and Y together" flashcard phrasing!)
  const FALLBACK_NATURAL_COMBO_BRIDGES = [
    "Oh actually, if you were standing right next to me and wanted to say '{comboMeaning}', how would those two click?",
    "Wait, before I say it, try snapping those two together in your head for '{comboMeaning}':",
    "Funny how those two link up, take a second and try saying '{comboMeaning}' out loud:",
    "Hold on, you already have both halves, how would you casually say '{comboMeaning}' here?",
    "If you walked up to the counter in {area} and wanted to say '{comboMeaning}', what would come out?",
    "Wait a second, run those two together in your head for '{comboMeaning}' before I chime in:",
    "See what happens when you link both pieces right now to say '{comboMeaning}':",
    "Before I jump in, try building '{comboMeaning}' out of those two pieces we just used:",
    "Take a quick beat and let both pieces click into '{comboMeaning}':",
    "If a friend in {city} asked, how would you toss out '{comboMeaning}' right now?",
  ];

  // Casual friend reactions to combo (ALL >= 52 chars so anti-echo NEVER triggers!)
  const FALLBACK_NATURAL_COMBO_REACTS = [
    "Yeah, literally just like that, people drop it all day around {area} without even blinking.",
    "Right, two tiny pieces and suddenly it sounds like you actually live on this block in {city}.",
    "Boom, that's the exact line you'd hear at the corner shop here, listen to it roll by once more.",
    "Exactly like that, super casual and zero overthinking, here it is one more time at real speed.",
    "Yep, that's genuinely how folks say it around {area} when they're just grabbing coffee or chatting.",
    "Spot on, funny how natural those two sound once you hear them linked up like a real local.",
    "Totally, that is word-for-word what I overheard twice on {street} today, catch it once more.",
    "Yes, clean and effortless, the kind of line that immediately gets you a warm smile in {city}.",
    "There it is, honestly once that clicks you start hearing it everywhere around {area}.",
    "Nailed it, sounds straight out of a real conversation at {coffeeSpot}, here it is one last time.",
  ];

  // Casual resume acknowledgments (ALL >= 52 chars so anti-echo NEVER triggers!)
  const FALLBACK_CASUAL_RESUME_ACKS = [
    "Yeah, still right there, funny how fast that comes back even after stepping away for a bit.",
    "Oh nice, you didn't lose that one at all, let me say it once more before I tell you what happened next.",
    "Yep, still sharp, feels way less foreign the second time around when we jump back into {area}.",
    "Right there on the tip of your tongue, let's hear it one more time and keep moving through today.",
    "Still crystal clear, honestly your brain held onto that better than I remember where I put my keys.",
    "Nice, that one already feels familiar, hear it again once more while I finish my thought.",
    "Yeah, didn't even rust a little bit, let me toss it out one more time as we keep going.",
    "Totally still there, love when a phrase sticks on its own like that, once more real quick.",
    "Clean recall, we didn't even need to start over, listen to it one more time and we'll keep rolling.",
    "Spot on, still locked in after the break, hear it once more and then let's keep walking.",
  ];

  // Genuine human friend apology when user hits Simpler
  const FALLBACK_SIMPLER_FRIEND_LINES = [
    "Oh my bad, I zipped right past that, let me slow way down on those same couple things.",
    "Oops, sorry about that, I got carried away talking fast, let's take those exact same words way slower.",
    "Hey, totally fair, I flew through that a little too quick, let me walk back through those same pieces slowly.",
    "My bad, I definitely sped up there, let's stay on those exact same words and take them way easier.",
    "Oh good call slowing me down, I was rambling fast, let's go back over those same couple words nice and clear.",
    "Sorry, I totally zoomed past that part, let me slow down and walk through those exact same ones with you.",
  ];

  // Band 2 natural bilingual friend bridges
  const FALLBACK_B2_NATURAL_BRIDGES = [
    "Speaking of '{gloss}', that literally just came up over here in {area}, listen to how people drop it:",
    "Funny how '{gloss}' always sneaks into my day around {city}, I was just thinking:",
    "Honestly '{gloss}' is half of what people talk about around {coffeeSpot}, hear how it flows:",
    "By the way, that reminds me of '{gloss}' from earlier on {street}, listen:",
    "Notice how casually '{gloss}' lands when locals chat here in {area}:",
    "Meanwhile, '{gloss}' popped into my head again while I was walking around {city}:",
    "You know what always cracks me up about '{gloss}' out here? People just toss it out like:",
    "Anyway, talking about my afternoon reminds me of '{gloss}', hear it inside a real line:",
    "Honestly once you spend a week in {area}, '{gloss}' turns up everywhere, like:",
    "Funny enough, I just overheard someone use '{gloss}' right outside {bakery}:",
  ];

  // Band 3+ super-brief English side remarks
  const FALLBACK_B3_SIDE_REMARKS = [
    "Anyway, walking around {area} always gets me sidetracked:",
    "Honestly {city} hits totally differently around this hour:",
    "Funny how fast the mood shifts once you step outside here:",
    "Meanwhile I'm still deciding what the rest of today looks like:",
    "Speaking of which, that reminded me of something from earlier:",
    "Anyway, I love how casual people are about everything out here:",
    "By the way, you should see how lively {street} gets right now:",
    "Honestly I could wander around {area} all week like this:",
    "Funny how one tiny errand turns into half an afternoon here:",
    "Meanwhile the neighborhood outside just keeps humming along:",
  ];

  function fallbackFillTemplate(tpl, vars) {
    const v = vars && typeof vars === "object" ? vars : {};
    return String(tpl || "").replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key) => {
      if (Object.prototype.hasOwnProperty.call(v, key) && v[key] !== undefined && v[key] !== null) {
        return String(v[key]);
      }
      return match;
    });
  }

  function todBucket(tod) {
    const t = String(tod || "morning").toLowerCase();
    if (t.includes("early") || t.includes("morning")) return "morning";
    if (t.includes("evening") || t.includes("night")) return "evening";
    return "afternoon";
  }

  function fallbackPickScene({ tod = "morning", recentScenes = [], preferredId = "", seed = 0 } = {}) {
    const scenes = FALLBACK_LIFE_SCENES;
    const pref = String(preferredId || "").trim();
    if (pref) {
      const exact = scenes.find((s) => s.id === pref);
      if (exact) return exact;
    }
    const recentSet = new Set(Array.isArray(recentScenes) ? recentScenes : []);
    const bucket = todBucket(tod);
    const todMatches = scenes.filter((s) => Array.isArray(s.tods) && s.tods.some((x) => todBucket(x) === bucket));
    const freshTod = todMatches.filter((s) => !recentSet.has(s.id));
    if (freshTod.length) return freshTod[Math.abs(Number(seed) || 0) % freshTod.length];
    const freshAll = scenes.filter((s) => !recentSet.has(s.id));
    if (freshAll.length) return freshAll[Math.abs(Number(seed) || 0) % freshAll.length];
    const pool = todMatches.length ? todMatches : scenes;
    return pool[Math.abs(Number(seed) || 0) % pool.length];
  }

  function fallbackPickOpenHandoff(scene, seed = 0, recentScenes = []) {
    const handoffs = (scene && Array.isArray(scene.openHandoffs) && scene.openHandoffs.length)
      ? scene.openHandoffs
      : [{ line: "Actually give me a second, let me step into the next room and figure out what I'm doing next.", next: "kitchen-kettle" }];
    const recentSet = new Set(Array.isArray(recentScenes) ? recentScenes : []);
    const fresh = handoffs.filter((h) => h && h.next && !recentSet.has(h.next));
    const pool = fresh.length ? fresh : handoffs;
    return pool[Math.abs(Number(seed) || 0) % pool.length];
  }

  // ════════════════════════════════════════════════════════════════════════
  // NARRATOR WORLD RUNTIME ADAPTER (LS_NARRATOR_WORLD + LS_PHRASE_MOMENTS)
  // ════════════════════════════════════════════════════════════════════════

  function pickRotating(arr, idx) {
    if (!Array.isArray(arr) || !arr.length) return "";
    return arr[((Number(idx) || 0) % arr.length + arr.length) % arr.length];
  }

  function escapeRegex(s) {
    return String(s || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function renderNarratorTpl(ext, tpl, vars) {
    if (!tpl) return "";
    let out = "";
    if (typeof tpl === "function") {
      try { out = String(tpl(vars && vars.gloss ? vars.gloss : "", vars) || ""); } catch (_) { out = ""; }
    } else if (ext && typeof ext.fillTemplate === "function") {
      try { out = String(ext.fillTemplate(String(tpl), vars) || ""); } catch (_) { out = fallbackFillTemplate(tpl, vars); }
    } else {
      out = fallbackFillTemplate(tpl, vars);
    }
    // Second pass fills any alias placeholders and strips any stray unresolved braces cleanly
    out = fallbackFillTemplate(out, vars).replace(/\{[a-zA-Z0-9_]+\}/g, "").trim();
    return sanitizeEnglish(out);
  }

  function getScenePool(ext, lang) {
    const local = (ext && typeof ext.getLocalScenes === "function" && lang)
      ? ext.getLocalScenes(lang)
      : (ext && ext.LOCAL_SCENES && lang && Array.isArray(ext.LOCAL_SCENES[lang]) ? ext.LOCAL_SCENES[lang] : []);
    const univ = (ext && Array.isArray(ext.LIFE_SCENES) && ext.LIFE_SCENES.length) ? ext.LIFE_SCENES : FALLBACK_LIFE_SCENES;
    return local.length ? [...local, ...univ] : univ;
  }

  function resolveNarratorScene(ext, opts) {
    const { lang, tod, recentScenes, preferredId, seed, beatNum, hasUserFile } = opts;
    const scenes = getScenePool(ext, lang);

    // If beatNum > 0 with no userFile tracking nextSceneId/recentScenes, rotate cleanly across local + universal scenes
    // so consecutive beats NEVER repeat the same scene or handoff!
    if (beatNum > 0 && !preferredId && !hasUserFile && (!recentScenes || !recentScenes.length)) {
      const idx = Math.abs((Number(seed) || 0) + beatNum) % scenes.length;
      return scenes[idx];
    }

    if (ext && typeof ext.pickScene === "function") {
      try {
        const picked = ext.pickScene({ lang, tod, recentScenes, preferredId, seed });
        if (picked && typeof picked === "object" && picked.id) return picked;
      } catch (_) {}
    }
    return fallbackPickScene({ tod, recentScenes, preferredId, seed });
  }

  function resolveOpenHandoff(ext, scene, seed, recentScenes, vars) {
    let raw = null;
    if (ext && typeof ext.pickOpenHandoff === "function") {
      try { raw = ext.pickOpenHandoff(scene, seed, recentScenes); } catch (_) {}
    }
    if (!raw) raw = fallbackPickOpenHandoff(scene, seed, recentScenes);
    let rawLine = "";
    let next = "";
    if (typeof raw === "string") {
      rawLine = raw;
    } else if (raw && typeof raw === "object") {
      rawLine = String(raw.line || raw.text || raw.say || "").trim();
      next = String(raw.next || raw.nextSceneId || raw.nextId || "").trim();
    }
    const rendered = renderNarratorTpl(ext, rawLine, vars) ||
      renderNarratorTpl(ext, "Actually give me a second, let me grab my keys and head out around {area}.", vars);
    return { line: rendered, next };
  }

  function getWorldArray(ext, key, fallback) {
    if (ext && Array.isArray(ext[key]) && ext[key].length) return ext[key];
    return fallback;
  }

  // v48 CEO fix (defect 1): a phrase-moment intro ends in a fill-in cue ("... - locals call it:", "... I say:").
  // Spoken as-is it is a madlib: an English sentence that stops on a blank the target word fills. Drop the cue
  // clause and keep the scene sentence; if nothing natural is left, say the meaning as plain speech instead.
  const CUE_TAIL_RX = /\b(call|calls|called|say|says|said|saying|use|uses|ask|asks|describe|describes|word|words|verb|phrase|line|goes|put it|toss|tossed|go-to|pick|hear|heard|react|reacts|known as|is|it's|that's|as|with|open|opens|reply|replies|express|expresses|send|sends|fire|fires|reassure|reassures|phrase)\b/i;
  const CUE_LEFT_RX = /\b(locals?|folks|people (here|say|call)|call(s|ed)? it|the word|the phrase|the verb|they call|as they say)\b|:\s*$|\?\s*$/i;
  function uncueIntro(text, gloss) {
    let t = sanitizeEnglish(String(text || "")).trim();
    if (/:\s*$/.test(t)) {
      t = t.replace(/:\s*$/, "");
      for (let k = 0; k < 4; k++) {
        const lastPart = t.split(/\s+-\s+|,\s*|\.\s+/).pop() || "";
        if (!CUE_TAIL_RX.test(lastPart)) break;
        let at = -1;
        for (const rx of [/\s+-\s+/g, /,\s*/g, /\.\s+/g, /\s+(?:so|and|which|where|or|because)\s+/g]) {
          let m; while ((m = rx.exec(t))) if (m.index > at) at = m.index;
        }
        if (at <= 0) { t = ""; break; }
        t = t.slice(0, at);
      }
      t = t.trim().replace(/[\s,;-]+$/, "");
      if (t) t = /[.!?]$/.test(t) ? t : `${t}.`;
    }
    if (!t || t.split(/\s+/).length < 4 || CUE_LEFT_RX.test(t)) {
      const g = sanitizeEnglish(String(gloss || "")).replace(/[.!?]+$/, "").trim();
      return g ? `Oh, ${g}, right here.` : "";
    }
    return t;
  }

  // Zero-mad-lib human intro: uses bespoke per-concept LS_PHRASE_MOMENTS entry first, safe quoted speech fallback second!
  function getHumanIntroLine(extWorld, extMoments, chunk, gloss, kind, idx, vars) {
    if (extMoments && typeof extMoments.getMoment === "function") {
      const hit = extMoments.getMoment((chunk && chunk.m) || gloss) || extMoments.getMoment(gloss);
      if (hit && Array.isArray(hit.intro) && hit.intro.length) {
        return renderNarratorTpl(extWorld, pickRotating(hit.intro, idx), vars);
      }
    }
    return renderNarratorTpl(extWorld, pickRotating(SAFE_QUOTED_INTROS, idx), vars);
  }

  // Zero-mad-lib human recall question: uses bespoke per-concept LS_PHRASE_MOMENTS recall first, safe quoted question second!
  function getHumanRecallLine(extWorld, extMoments, chunk, gloss, idx, vars) {
    if (extMoments && typeof extMoments.getMoment === "function") {
      const hit = extMoments.getMoment((chunk && chunk.m) || gloss) || extMoments.getMoment(gloss);
      if (hit && typeof hit.recall === "string" && hit.recall.trim()) {
        return renderNarratorTpl(extWorld, hit.recall, vars);
      }
    }
    return renderNarratorTpl(extWorld, pickRotating(FALLBACK_CASUAL_RECALL_BRIDGES, idx), vars);
  }

  // Ensures any English line placed between two identical target spans is >= 52 chars (prevents anti-echo misfires!)
  function ensureNonEchoLength(line, fallbackPad) {
    const clean = sanitizeEnglish(line);
    if (clean.length >= 52) return clean;
    const base = clean.replace(/[.!?]+$/, "").trim();
    return sanitizeEnglish(`${base}, ${fallbackPad}`);
  }

  // Casual friend ear/life observation (uses chunk.hook from themes-db/lexicon-db when present, else warm first-person riff >= 52 chars)
  function buildFriendHook(chunk, idx, kind, gloss, vars) {
    const customHook = sanitizeCompanionTip(chunk && chunk.hook);
    if (customHook && customHook.length >= 48) {
      return /[.!?:]$/.test(customHook) ? customHook : `${customHook}.`;
    }
    const bareVerb = gloss.replace(/^to\s+/i, "");
    const qClean = gloss.replace(/\?+$/, "");
    const city = (vars && vars.city) || "town";
    const area = (vars && vars.area) || "the neighborhood";

    if (kind === "noun") {
      const arr = [
        `Funny thing is ${gloss} comes up constantly around ${area} once you start noticing how people chat.`,
        `I swear I hear someone mention ${gloss} every single time I step out on the block in ${city}.`,
        `Once you hear locals toss ${gloss} into a quick order or story, it sticks in your head fast.`,
        `It is one of those super grounded words around ${city} that pops up at bakeries, tables, and sidewalks alike.`,
        `Honestly ${gloss} is everywhere in daily talk here, people never overthink how casually it rolls out.`,
        `Half the charm of wandering around ${area} is hearing little everyday words like ${gloss} fly past.`,
        `I used to blank on ${gloss} all the time until I heard neighbors tossing it out ten times a morning.`,
        `Once ${gloss} clicks with the actual thing in front of you, you start spotting it in every conversation.`,
      ];
      return sanitizeEnglish(pickRotating(arr, idx));
    }
    if (kind === "infinitive") {
      const arr = [
        `People weave wanting to ${bareVerb} into casual plans around ${area} all week without thinking twice.`,
        `Honestly wanting to ${bareVerb} comes up in like half my weekend texts with friends here in ${city}.`,
        `Once you get used to hearing to ${bareVerb} at real talking speed, it feels super natural to drop in.`,
        `Zero stiffness around saying to ${bareVerb} here, locals toss it right into everyday plans and jokes.`,
        `That everyday action to ${bareVerb} turns up constantly when friends are figuring out what to do next.`,
        `Funny how handy to ${bareVerb} is around ${city}, you can pair it with almost any casual afternoon plan.`,
        `I hear folks talk about wanting to ${bareVerb} at almost every table down at the neighborhood spot.`,
        `Once to ${bareVerb} sits naturally in your head, whole real-life sentences start making sense fast.`,
      ];
      return sanitizeEnglish(pickRotating(arr, idx));
    }
    if (kind === "question") {
      const arr = [
        `Locals ask ${qClean} with that exact warm lilt, zero awkwardness, just like leaning over to a friend.`,
        `That quick way of asking ${qClean} opens up real chats fast at almost any counter or corner in ${city}.`,
        `Honestly asking ${qClean} around ${area} never sounds stiff when you catch that casual local lift.`,
        `People toss out ${qClean} all day long when they bump into a neighbor or walk into a cozy local spot.`,
        `Once you hear how friendly ${qClean} sounds in real talk, it becomes one of the easiest lines to use.`,
        `I swear asking ${qClean} is how half of my favorite random sidewalk conversations in ${city} started.`,
        `Catch the warm everyday tone behind asking ${qClean}, nobody out here makes it sound formal at all.`,
        `That breezy way to ask ${qClean} pops right out whenever you're out running errands around ${area}.`,
      ];
      return sanitizeEnglish(pickRotating(arr, idx));
    }
    const arr = [
      `Locals lean on ${gloss} all day long around ${area} because it keeps every quick chat warm and real.`,
      `Short lines like ${gloss} carry half the personality of real speech once you hear how people toss them out.`,
      `I hear ${gloss} flying across tables and counters all over ${city}, people drop it without even thinking.`,
      `Honestly ${gloss} is one of those magic everyday lines that fits into almost any casual hangout here.`,
      `Once ${gloss} feels familiar, it pops right into your head whenever a friend texts or waves on the street.`,
      `Funny how a tiny line like ${gloss} instantly makes you sound like you actually spend time in ${area}.`,
      `Neighbors here toss out ${gloss} ten times a day, it's basically part of the background music of ${city}.`,
      `Hearing ${gloss} dropped casually by a friend is way better than ever seeing it sitting on a page.`,
    ];
    return sanitizeEnglish(pickRotating(arr, idx));
  }

  function composeBeat0Opening(ext, scene, isInterruptedResume, ctx, vars, idx) {
    const openPool = isInterruptedResume
      ? ((scene && Array.isArray(scene.resumeOpens) && scene.resumeOpens.length) ? scene.resumeOpens : FALLBACK_LIFE_SCENES[0].resumeOpens)
      : ((scene && Array.isArray(scene.interruptOpens) && scene.interruptOpens.length) ? scene.interruptOpens : FALLBACK_LIFE_SCENES[0].interruptOpens);
    let line = renderNarratorTpl(ext, pickRotating(openPool, idx), vars);

    // For brand-new Band 0 ears (0 known phrases), naturally fold the greeting meaning in without sounding like a dictionary!
    if (ctx.needGreetGloss && ctx.startIdx === 0 && ctx.greetGloss) {
      const gLow = String(ctx.greetGloss).toLowerCase();
      if (!line.toLowerCase().includes(gLow)) {
        if (/^(oh\s+)?hey\s*!\s*/i.test(line)) {
          line = line.replace(/^(oh\s+)?hey\s*!\s*/i, (m, oh) => `${oh ? "Oh hey" : "Hey"}, ${gLow}! `);
        } else if (/^(oh\s+)?hey,\s*(welcome back|you're back|glad you're back|good to have you back|good timing|great timing|nice timing|funny timing|cozy timing|perfect timing)\b/i.test(line)) {
          line = line.replace(/^(oh\s+)?hey,\s*/i, (m, oh) => `${oh ? "Oh hey" : "Hey"}, ${gLow}, `);
        } else if (/^(oh\s+)?hey\b([,\s-]*)/i.test(line)) {
          line = line.replace(/^(oh\s+)?hey\b([,\s-]*)/i, (m, oh) => `${oh ? "Oh hey" : "Hey"}, ${gLow} - `);
        } else {
          line = `Hey, ${gLow} - ${line.charAt(0).toLowerCase()}${line.slice(1)}`;
        }
      }
    }

    // Guarantee Beat 0 naturally reflects the user's real day, timeOfDay, and customNote / momentClause (Check 17!)
    const { day, tod, custom, momentClause, startIdx } = ctx;
    let hasDay = !day || day.toLowerCase() === "today" || new RegExp(`\\b${escapeRegex(day)}\\b`, "i").test(line);
    let hasTod = !tod || new RegExp(`\\b${escapeRegex(tod)}\\b`, "i").test(line);
    const hasCustom = !custom || line.toLowerCase().includes(custom.toLowerCase());
    const hasMoment = !momentClause || line.toLowerCase().includes(momentClause.toLowerCase());
    const momentHasTod = Boolean(
      tod && momentClause && (
        new RegExp(`\\b${escapeRegex(tod)}\\b`, "i").test(momentClause) ||
        (tod.toLowerCase() === "night" && /\btonight\b/i.test(momentClause))
      )
    );

    // If day is present (e.g. "your Monday") and tod is missing, enrich inline ("your Monday morning") cleanly!
    if (hasDay && !hasTod && day && tod && day.toLowerCase() !== "today") {
      const dayRx = new RegExp(`\\b(${escapeRegex(day)})\\b(?!\\s+${escapeRegex(tod)}\\b)`, "i");
      if (dayRx.test(line)) {
        line = line.replace(dayRx, `$1 ${tod}`);
        hasTod = true;
      }
    }

    if (!hasDay || !hasTod || !hasCustom || (!custom && !hasMoment && startIdx <= 2)) {
      const hasPunct = /[.!?]$/.test(line.trim());
      const base = hasPunct ? line.trim() : `${line.trim()}.`;
      const dayTodLabel = momentHasTod ? day : `${day} ${tod}`;
      if ((!hasDay || !hasTod) && (!hasCustom || !hasMoment)) {
        const momentTails = startIdx >= 3
          ? [
              `Classic ${dayTodLabel} ${momentClause}.`,
              `Wild ${dayTodLabel} already ${momentClause}.`,
              `Quite the ${dayTodLabel} on my end ${momentClause}.`,
            ]
          : [
              `Good to be chatting on a ${dayTodLabel} ${momentClause}.`,
              `Nice to have company this ${dayTodLabel} ${momentClause}.`,
              `Funny timing on a ${dayTodLabel} ${momentClause}.`,
              `Good to catch up this ${dayTodLabel} ${momentClause}.`,
              `Nice timing on a ${dayTodLabel} ${momentClause}.`,
              `Glad for a chat this ${dayTodLabel} ${momentClause}.`,
            ];
        line = `${base} ${pickRotating(momentTails, idx)}`;
      } else if (!hasDay || !hasTod) {
        const dtTails = [
          `Good ${day} ${tod} energy over here too.`,
          `Classic ${day} ${tod} vibe so far.`,
          `Wild how fast this ${day} ${tod} is already moving.`,
          `Slow ${day} ${tod} start on my end too.`,
        ];
        line = `${base} ${pickRotating(dtTails, idx)}`;
      } else if (!hasCustom || !hasMoment) {
        const customTails = [
          `Checking in ${momentClause}.`,
          `Funny timing on my end ${momentClause}.`,
          `Love a chat ${momentClause}.`,
          `Good timing ${momentClause}.`,
        ];
        line = `${base} ${pickRotating(customTails, idx)}`;
      }
    }

    return sanitizeEnglish(line);
  }

  // v48 CEO fix (defect 2): the concept composer's openings are live speech from the first word ("Mm, Tuesday
  // morning, and I'm leaning by the kitchen window waiting for the kettle to click off."), not the life-scene prose
  // pools (interruptOpens / midStreamEntries diary lines). Same scene, same activity, same day/time/moment facts.
  const SPEECH_OPEN_MARKERS = Object.freeze(["Okay", "Mm", "Right", "Yeah", "Well", "Ooh", "Alright", "Look"]);
  function composeSpeechOpening(scene, ctx, vars, idx, beat0) {
    const marker = SPEECH_OPEN_MARKERS[Math.abs(Number(idx) || 0) % SPEECH_OPEN_MARKERS.length];
    const act = sanitizeEnglish((scene && scene.activity) || "out and about").replace(/[.!?]+$/, "").trim() || "out and about";
    if (!beat0) return `${marker}, now I'm ${act}.`;
    const greet = (ctx && ctx.needGreetGloss && ctx.startIdx === 0 && ctx.greetGloss)
      ? `${String(ctx.greetGloss).charAt(0).toUpperCase()}${String(ctx.greetGloss).slice(1)}! ` : "";
    const when = [ctx && ctx.day && String(ctx.day).toLowerCase() !== "today" ? ctx.day : "", ctx && ctx.tod].filter(Boolean).join(" ");
    return `${greet}${marker}, ${when ? `${when}, ` : ""}and I'm ${act}.${(vars && vars.nowMoment) || ""}`;
  }

  function composeMidStreamOpening(ext, scene, vars, idx) {
    const entries = (scene && Array.isArray(scene.midStreamEntries) && scene.midStreamEntries.length)
      ? scene.midStreamEntries
      : FALLBACK_LIFE_SCENES[0].midStreamEntries;
    return renderNarratorTpl(ext, pickRotating(entries, idx), vars);
  }

  // ════════════════════════════════════════════════════════════════════════
  // AUTHENTIC FIRST-PERSON NARRATOR LIFE LINES FOR ALL 18 LANGUAGES (BAND 2 & 3+)
  // NEVER used at Band 0 or Band 1 (strict 0 unexplained words invariant!)
  // ════════════════════════════════════════════════════════════════════════

  const NATIVE_FLOW_LINES = {
    "es-AR": [
      "Che, recién salí a dar una vuelta por el barrio y el olor a café de la esquina me convenció al toque.",
      "Hoy la calle está re linda, con ese vientito fresco que te dan ganas de caminar sin mirar el reloj.",
      "Pasé por la panadería antes de que se arme fila y me traje algo calentito para acompañar el mate.",
      "Me acaban de mandar un mensaje para juntarnos a la tarde, así que después vemos adónde vamos.",
      "Cuando baja el sol por acá, todas las mesitas de la vereda se llenan de gente charlando.",
      "Al final creo que voy a cocinar algo simple en casa y tirarme un rato en el sillón con música.",
    ],
    "es-MX": [
      "Fíjate que salí tantito a la esquina por un café y el aire de la mañana está buenísimo hoy.",
      "Pasé por el mercado del barrio a comprar fruta fresca y terminé cargando el doble de lo que pensaba.",
      "Me encanta caminar por estas calles con árboles cuando todavía no hay tanto movimiento.",
      "Un amigo me escribió hace un ratito para ver si cenamos algo sencillo más tarde por aquí cerca.",
      "Ya empieza a bajar el sol y el cielo se puso increíble entre los edificios de la colonia.",
      "Creo que llegando a casa voy a preparar algo calentito y ponerme cómodo un buen rato.",
    ],
    "es-ES": [
      "Acabo de bajar a la panadería de la esquina y todavía salía el pan recién hecho del horno.",
      "Hace un día estupendo para dar una vuelta por el barrio y pararse a tomar un café en la terraza.",
      "Quería hacer solo un recado rápido y al final llevo media hora paseando por las calles pequeñas.",
      "Me ha escrito un amigo hace un momento para ver si nos tomamos algo tranquilo al final de la tarde.",
      "A esta hora se encienden las farolas y la plaza de aquí al lado se llena de buen ambiente.",
      "En cuanto llegue a casa me preparo una cena rápida y me quedo en el sofá descansando un rato.",
    ],
    "zh-CN": [
      "我刚刚下楼去巷口买杯热咖啡，今天外面的风吹着特别舒服，整条街都慢慢热闹起来了。",
      "本来只想去旁边的小店买点水果，结果路过面包房闻到刚出炉的香味，又顺手买了一袋。",
      "下午这会儿太阳正好照在梧桐树上，沿着街边随便走走，比一直盯着电脑屏幕舒服多了。",
      "刚才朋友发消息问我晚上要不要一起吃点家常菜，我们正商量着去哪家附近的小馆子呢。",
      "天色慢慢暗下来了，路灯一亮，街角那几家小店门口看着特别有烟火气，让人心情很好。",
      "等会儿回到家我打算随便煮碗热汤面，再泡一杯热茶，窝在沙发里好好放松一下。",
    ],
    "zh-HK": [
      "我啱啱落樓去街角買杯熱咖啡，今日出面陣風吹落嚟好舒服，成條街都慢慢熱鬧返。",
      "原本只係諗住去樓下買少少生果，點知行過麵包舖聞到新鮮出爐嘅香味，又忍唔住買咗袋。",
      "下晝呢個鐘數有少少陽光，沿住街邊周圍行下，真係好過一路坐喺度對住部電腦。",
      "頭先朋友傳訊息問我今晚得唔得閒一齊食餐便飯，我哋仲傾緊去附近邊間茶記好。",
      "天色開始慢慢黑，街燈著晒，街角嗰幾間小店望落特別溫暖，行返屋企都覺得好寫意。",
      "一陣返到屋企我打算隨便煮啲熱嘢食，再沖返杯熱茶，攤喺梳化度抖下先。",
    ],
    "sv-SE": [
      "Jag gick precis förbi bageriet på hörnet och doften av nybakade bullar gjorde det helt omöjligt att gå vidare.",
      "Luften ute är så frisk idag, precis lagom för en liten promenad genom kvarteret med kaffe i handen.",
      "Jag skulle bara fixa ett snabbt ärende men fastnade som vanligt vid vattnet och tittade på båtarna.",
      "En kompis hörde precis av sig och undrade om vi ska ses på en enkel middag här i närheten ikväll.",
      "Nu börjar ljuset bli alldeles gyllene över gatan och folk fyller uteserveringarna nere vid torget.",
      "Snart går jag hem, slänger ihop något varmt i köket och kryper upp i soffan resten av kvällen.",
    ],
    "fr-FR": [
      "Je viens tout juste de descendre à la boulangerie du coin, le pain sortait encore du four.",
      "L'air est super agréable aujourd'hui le long du canal, ça donne vraiment envie de marcher un peu.",
      "Je voulais juste faire une course rapide au marché et je repars évidemment avec un sac énorme.",
      "Un ami vient de m'envoyer un message pour savoir si on se retrouve prendre un verre en fin de journée.",
      "La lumière du soir commence à tomber sur les façades, c'est vraiment mon moment préféré dans le quartier.",
      "Dès que je rentre, je prépare un petit plat simple dans la cuisine et je me pose tranquillement sur le canapé.",
    ],
    "pt-BR": [
      "Acabei de descer na padaria da esquina e o cheiro de pão quentinho tomou conta da rua inteira.",
      "O tempo hoje está ótimo para dar uma volta a pé pelo bairro e pegar um café no balcão.",
      "Saí de casa só para resolver uma coisa rápida e acabei ficando um tempão olhando a feira na praça.",
      "Um amigo acabou de mandar mensagem perguntando se a gente se encontra para comer alguma coisa mais tarde.",
      "Quando o sol começa a baixar por aqui, as luzes da rua acendem e o bairro fica super gostoso.",
      "Daqui a pouco eu volto para casa, faço um jantar simples na cozinha e me jogo no sofá.",
    ],
    "ja-JP": [
      "さっき角のパン屋さんの前を通ったら、焼きたてのいい匂いがして思わず立ち寄ってしまいました。",
      "今日は風もちょうどよくて、コーヒー片手に近所の細い道をぶらぶら歩くのにぴったりの天気です。",
      "ちょっと買い物だけのつもりが、商店街をのぞいていたら気づけば袋がいっぱいになっていました。",
      "さっき友達から夕方ひまかと連絡が来て、近所で軽くごはんでも食べようかと話しているところです。",
      "そろそろ日が傾いて街灯がつき始めて、この時間帯の静かな街並みが一番好きなんですよね。",
      "家に帰ったら簡単な夕ごはんを作って、温かいお茶をいれてソファでのんびりするつもりです。",
    ],
    "ko-KR": [
      "방금 동네 빵집 앞을 지나가는데 갓 구운 냄새가 너무 좋아서 결국 그냥 못 지나치고 들렀어요.",
      "오늘 바람이 딱 선선해서 커피 한 잔 들고 골목길을 천천히 걷기에 정말 좋은 날씨예요.",
      "잠깐 볼일만 보고 들어올 생각이었는데 동네 마트 구경하다 보니 벌써 장바구니가 묵직해졌네요.",
      "조금 전에 친구한테 저녁에 시간 되냐고 연락이 와서 근처에서 가볍게 밥 먹자고 얘기하는 중이에요.",
      "해가 슬슬 넘어가면서 골목 가로등이 하나둘 켜지는데 이 시간대 분위기가 참 좋아요.",
      "집에 들어가면 간단하게 저녁 차려 먹고 따뜻한 차 한 잔 마시면서 소파에서 좀 쉬려고요.",
    ],
    "it-IT": [
      "Sono appena passato dal forno all'angolo e il profumo del pane caldo mi ha convinto subito a entrare.",
      "Oggi l'aria sotto i portici è proprio piacevole, perfetta per fare due passi con un caffè veloce.",
      "Ero uscito solo per una commissione al volo e invece mi sono fermato mezz'ora tra i banchi del mercato.",
      "Mi ha appena scritto un amico per chiedere se ci vediamo più tardi in piazza a mangiare qualcosa.",
      "A quest'ora la luce diventa calda sui palazzi e il quartiere prende una vita tutta sua.",
      "Appena torno a casa metto su una cena semplice e mi butto sul divano per il resto della serata.",
    ],
    "de-DE": [
      "Ich bin gerade an der Bäckerei um die Ecke vorbeigelaufen und der Geruch von frischem Brot war einfach zu gut.",
      "Die Luft draußen am Kanal ist heute richtig angenehm, perfekt für eine kleine Runde mit einem Kaffee.",
      "Eigentlich wollte ich nur schnell eine Kleinigkeit besorgen, und jetzt ist mein Beutel vom Markt komplett voll.",
      "Ein Freund hat mir gerade geschrieben und gefragt, ob wir später im Kiez noch entspannt etwas essen gehen.",
      "Langsam gehen die Straßenlaternen an und auf den kleinen Plätzen wird es abends richtig gemütlich.",
      "Sobald ich gleich wieder zu Hause bin, koche ich mir etwas Einfaches und mache es mir auf dem Sofa bequem.",
    ],
    "ru-RU": [
      "Только что заглянул в пекарню за углом, а там как раз достали горячую выпечку, невозможно пройти мимо.",
      "Сегодня на улице такой свежий воздух, что хочется просто пройтись вдоль набережной с чашкой кофе.",
      "Вышел буквально на десять минут по делам, а в итоге набрал полный пакет свежих продуктов в лавке.",
      "Друг только что написал и спросил, не хочу ли я вечером зайти в уютное место неподалёку.",
      "Уже зажигаются фонари во дворах, и этот тихий вечерний свет мне нравится больше всего.",
      "Вернусь домой, быстро приготовлю что-нибудь тёплое на ужин и заварю себе чай перед сном.",
    ],
    "nl-NL": [
      "Ik liep net langs de bakker op de hoek en de geur van vers brood was echt niet te weerstaan.",
      "Het is vandaag heerlijk weer om even een rondje langs de gracht te lopen met een warme koffie.",
      "Ik ging eigenlijk maar voor twee dingen naar de markt, maar mijn tas zit nu alweer helemaal vol.",
      "Een vriend stuurde net een berichtje om te vragen of we vanavond hier in de buurt iets gaan eten.",
      "De straatlantaarns springen langzaam aan en de buurt krijgt precies die gezellige avondsfeer.",
      "Straks thuis kook ik gewoon iets makkelijks en plof ik met een kop thee op de bank.",
    ],
    "tr-TR": [
      "Az önce köşedeki fırının önünden geçtim, taze simit kokusu gelince durmadan yürümek imkânsızdı.",
      "Bugün sahil tarafında hava o kadar güzel ki elinde sıcak bir kahveyle biraz yürümek harika geliyor.",
      "Aslında iki dakikalık bir iş için çıkmıştım ama pazardaki tezgâhlara bakarken elim kolum doldu.",
      "Bir arkadaşım az önce mesaj attı, akşam mahallede buluşup bir şeyler yiyelim mi diye soruyor.",
      "Güneş yavaş yavaş batarken sokak lambaları yanmaya başladı, bu saatlerde mahalle çok keyifli oluyor.",
      "Eve dönünce mutfakta pratik bir akşam yemeği hazırlayıp çayımı demleyip koltuğa uzanacağım.",
    ],
    "ar-SA": [
      "مررت قبل قليل بالمخبز في آخر الشارع وكانت رائحة الخبز الطازج رائعة لدرجة أنني توقفت فوراً.",
      "الجو اليوم لطيف جداً للمشي قليلاً في الحي مع كوب قهوة ساخنة قبل أن يزدحم الشارع.",
      "خرجت لقضاء مشوار سريع فقط، لكنني وجدت نفسي أتجول في السوق المحلي وأشتري فواكه طازجة.",
      "أرسل لي صديق رسالة قبل لحظات يسأل إن كنا نلتقي مساءً في مقهى قريب لنتناول العشاء معاً.",
      "بدأت أضواء الشارع تشتعل مع الغروب، وهذا الوقت من اليوم هو الأجمل دائماً في هذا الحي.",
      "عندما أعود إلى البيت سأعد عشاءً بسيطاً وأحضر كوب شاي دافئ لأرتاح قليلاً على الأريكة.",
    ],
    "hi-IN": [
      "अभी कोने वाली बेकरी के पास से गुज़रा तो गरमा-गरम ब्रेड की खुशबू से अपने आप कदम रुक गए।",
      "आज बाहर हल्की ठंडी हवा चल रही है, हाथ में कॉफ़ी लेकर गली में टहलने का मज़ा ही अलग है।",
      "मैं तो बस दो चीज़ें लेने बाज़ार निकला था, लेकिन ताज़ी सब्ज़ियाँ देखकर पूरा थैला भर गया।",
      "अभी एक दोस्त का मैसेज आया कि शाम को पास के किसी कैफ़े में मिलकर कुछ हल्का-फुल्का खाएँ।",
      "अब धीरे-धीरे शाम ढल रही है और सड़क की लाइटें जलते ही पूरा मोहल्ला बड़ा प्यारा लगने लगा है।",
      "घर पहुँचकर आज कुछ आसान सा खाना बनाऊँगा और फिर गरम चाय लेकर आराम से सोफ़े पर बैठूँगा।",
    ],
    "en-US": [
      "I just walked past the corner bakery and the smell of warm bread completely derailed my original plan.",
      "The air outside feels crisp enough today that grabbing a coffee and taking the long way home sounds unbeatable.",
      "I stepped out for literally two groceries and somehow walked back carrying a tote bag that weighs ten pounds.",
      "A friend down the block just texted asking if I want to grab a quick bite before it gets too late tonight.",
      "The streetlights are just flickering on down the avenue, honestly this evening light is my favorite hour of the day.",
      "As soon as I get inside I'm throwing something simple in a pan and claiming the couch for the rest of the night.",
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

  function buildThemeWhy(theme, scene, cityProfile, startIdx, isSimpler, isResuming) {
    const area = (cityProfile && cityProfile.area) || "the neighborhood";
    const act = sanitizeEnglish((scene && scene.activity) || "");
    const title = sanitizeEnglish((theme && theme.title) || "Everyday Conversation");
    if (isSimpler) {
      return sanitizeEnglish(`Slowing down on those same ${title} words while ${act || `hanging out in ${area}`}.`);
    }
    if (isResuming) {
      return sanitizeEnglish(`Back in ${area} — ${act || title}.`);
    }
    if (act) {
      return sanitizeEnglish(`${area}: ${act}.`);
    }
    if (startIdx >= 3) {
      return sanitizeEnglish(`Hanging out in ${area} — mostly in the language.`);
    }
    return sanitizeEnglish(`Hanging out in ${area} around ${cleanThemeTopic(theme)}.`);
  }

  // ════════════════════════════════════════════════════════════════════════
  // v36 MEANDERING STREAM COMPOSER (ZERO RIGID SLOTS, ZERO COLON FLASHCARDS)
  // Continuous sensory first-person stream with silky inline code-switching!
  // ════════════════════════════════════════════════════════════════════════

  const LANG_MEANDER_AFFINITY = {
    "es-AR": ["cafe-window", "sunset-walk", "corner-kiosk", "corner-hangout"],
    "sv-SE": ["street-bakery", "park-bench", "rain-awning", "seaside-daydream"],
    "ja-JP": ["rainy-bookstore", "transit-ride", "corner-kiosk", "late-night-tea"],
    "fr-FR": ["morning-kitchen", "street-bakery", "cafe-window", "rainy-bookstore"],
    "zh-CN": ["neighborhood-market", "transit-ride", "park-bench", "evening-cooking"],
    "es-MX": ["neighborhood-market", "corner-hangout", "sunset-walk", "street-bakery"],
    "es-ES": ["corner-hangout", "sunset-walk", "cafe-window", "park-bench"],
    "it-IT": ["cafe-window", "neighborhood-market", "evening-cooking", "balcony-night"],
    "pt-BR": ["seaside-daydream", "park-bench", "corner-hangout", "street-bakery"],
    "de-DE": ["desk-break", "rainy-bookstore", "transit-ride", "park-bench"],
    "nl-NL": ["rain-awning", "cafe-window", "street-bakery", "park-bench"],
    "ko-KR": ["corner-kiosk", "cafe-window", "transit-ride", "late-night-tea"],
    "zh-HK": ["transit-ride", "corner-kiosk", "street-bakery", "sunset-walk"],
    "ru-RU": ["rainy-bookstore", "late-night-tea", "morning-kitchen", "sunset-walk"],
    "tr-TR": ["balcony-night", "neighborhood-market", "street-bakery", "seaside-daydream"],
    "ar-SA": ["balcony-night", "seaside-daydream", "corner-hangout", "late-night-tea"],
    "hi-IN": ["morning-kitchen", "rain-awning", "neighborhood-market", "transit-ride"],
    "en-US": ["laundry-fold", "desk-break", "cafe-window", "park-bench"],
  };

  const ACTIVITY_TO_MEANDER = {
    coffee: ["cafe-window", "morning-kitchen", "street-bakery"],
    walking: ["sunset-walk", "park-bench", "street-bakery", "rain-awning"],
    commuting: ["transit-ride", "cafe-window", "corner-kiosk"],
    cooking: ["evening-cooking", "morning-kitchen", "neighborhood-market"],
    working: ["desk-break", "cafe-window", "laundry-fold"],
    winding_down: ["late-night-tea", "balcony-night", "seaside-daydream", "corner-kiosk"],
  };

  function hashLangCode(code) {
    let h = 0;
    const s = String(code || "es-AR");
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  }

  function cleanMeanderEn(raw, keepLeadPunct = false) {
    let s = sanitizeEnglish(String(raw || ""));
    s = s.replace(/\s*\u2014\s*/g, ", ");
    s = s.replace(/\s*--\s*/g, ", ");
    s = s.replace(/\bwhile you're\s+(while you're|around the|with\b|now that you)/gi, "$1");
    s = s.replace(/\s+,/g, ",");
    s = s.replace(/,\s*,+/g, ",");
    if (!keepLeadPunct) s = s.replace(/^\s*,\s*/, "");
    s = s.replace(/\s+/g, " ").trim();
    return s;
  }

  function fillMeanderTpl(tpl, vars, keepLeadPunct = false) {
    const out = String(tpl || "").replace(/\{([a-zA-Z0-9_]+)\}/g, (_, k) => {
      const v = vars && vars[k];
      return v !== undefined && v !== null ? String(v) : "";
    });
    return cleanMeanderEn(out, keepLeadPunct);
  }

  function stripLangScenePrefix(rawId, lang) {
    const s = String(rawId || "").trim();
    if (!s) return "";
    const pref = `${lang}:`;
    if (s.startsWith(pref)) return s.slice(pref.length);
    const idx = s.indexOf(":");
    return idx >= 0 ? s.slice(idx + 1) : s;
  }

  function composeMeanderingTurn(ctx) {
    const {
      c,
      extMeander,
      extWorld,
      lang,
      userFile,
      prof,
      streamState,
      narratorState,
      simplerFrom,
      isSimpler,
      startIdx,
      goalIdx,
      heardConcepts,
      beatNum,
      seqOffset,
      sessionSeed,
      world,
      cityProfile,
      persona,
      day,
      tod,
      custom,
      momentClause,
      shortMoment,
      greet,
      knownKeys,
      chosenKnown,
      greetAlreadyKnown,
      isInterruptedResume,
      recentScenes,
      preferredSceneId,
      rotBase,
      effectiveExclude,
      nativeFlows: nativeFlowsAll,
    } = ctx;

    const langPacks = extMeander.PACKS[lang];
    const allScenes = extMeander.SCENES;
    const byId = extMeander.BY_ID || {};
    const excludeSet = new Set(effectiveExclude.map((s) => normKey(s)).filter(Boolean));
    const todN = normalizeSceneTod(tod);
    const recentRawIds = recentScenes.map((id) => stripLangScenePrefix(id, lang)).filter(Boolean);
    const recentRawSet = new Set(recentRawIds);

    // rubric #13/#14: carried scene/time state and the render-time clock check (see SCENE/TIME STATE above).
    const carriedST = (narratorState && narratorState.sceneTime) ? sanitizeSceneTime(narratorState.sceneTime) : null;
    const continuing = beatNum > 0 && !isSimpler;
    const clock = resolveSceneClock(world, continuing ? carriedST : null);
    const lineFits = (text, l) => !sceneTimeClash(text, l, clock);
    // Generic per-language native flow lines (Band 2-3) carry their own time words ("下午这会儿太阳…"): only fitting ones.
    const nativeFlows = (Array.isArray(nativeFlowsAll) ? nativeFlowsAll : []).filter((f) => lineFits(f, lang));
    // Rotating pick that skips lines that would contradict the clock (keeps the v45 pick when it fits).
    const pickFitting = (pool, idx, l) => {
      const arr = Array.isArray(pool) ? pool : [];
      if (!arr.length) return undefined;
      const start = ((idx % arr.length) + arr.length) % arr.length;
      for (let k = 0; k < arr.length; k++) {
        const cand = arr[(start + k) % arr.length];
        if (lineFits(cand, l)) return cand;
      }
      return undefined;
    };
    const prevSceneRaw = (continuing && narratorState) ? stripLangScenePrefix(narratorState.currentScene || "", lang) : "";
    const physicalBefore = continuing
      ? ((carriedST && carriedST.physicalScene) || (prevSceneRaw && !SCENE_DAYDREAM.has(prevSceneRaw) ? prevSceneRaw : ""))
      : "";
    const weatherBefore = (continuing && carriedST) ? carriedST.weather : "clear";
    const sceneFitsClock = (sc) => Boolean(
      sc && Array.isArray(sc.tods) && sc.tods.includes(clock.tod) &&
      (beatNum === 0 || !(sc.continueOpens || []).length || (sc.continueOpens || []).some((t) => lineFits(t, "en")))
    );
    let reroutedFrom = "";

    // Count fresh (unmastered, non-excluded) vocab inside a scene for this user
    function sceneFreshRatio(sc) {
      const pk = langPacks[sc.id];
      if (!pk || !pk.w) return 0;
      const vals = Object.values(pk.w);
      if (!vals.length) return 0;
      let fresh = 0;
      for (const p of vals) {
        const nk = normKey(p);
        if (nk && !knownKeys.has(nk) && !excludeSet.has(nk)) fresh++;
      }
      return fresh / vals.length;
    }

    // Select meandering scene with Beat 0->1->2 continuity, cultural uniqueness & vocab freshness
    let scene = null;
    if (isSimpler && simplerFrom) {
      const simpRaw = stripLangScenePrefix(simplerFrom.meanderSceneId || (simplerFrom.narratorUpdate && simplerFrom.narratorUpdate.currentScene) || "", lang);
      if (simpRaw && byId[simpRaw] && langPacks[simpRaw]) scene = byId[simpRaw];
    }
    if (!scene && beatNum > 0 && preferredSceneId) {
      const prefRaw = stripLangScenePrefix(preferredSceneId, lang);
      if (prefRaw && byId[prefRaw] && langPacks[prefRaw]) {
        // Honour the spoken promise unless the promised place cannot fit the clock (e.g. the hour rolled over
        // between beats, or a pre-fix state promised sunset-walk at 9:30 AM). Then reroute WITH a spoken bridge.
        if (isSimpler || sceneFitsClock(byId[prefRaw])) scene = byId[prefRaw];
        else reroutedFrom = prefRaw;
      }
    }
    if (!scene && isInterruptedResume && narratorState && narratorState.currentScene) {
      const resRaw = stripLangScenePrefix(narratorState.currentScene, lang);
      if (resRaw && byId[resRaw] && langPacks[resRaw]) scene = byId[resRaw];
    }
    if (!scene) {
      const act = String(world.activity || "auto").toLowerCase();
      const actPrefs = ACTIVITY_TO_MEANDER[act] || [];
      const langPrefs = LANG_MEANDER_AFFINITY[lang] || [];
      const lHash = hashLangCode(lang);
      // v47 T3a-C1: tod is a hard filter in the !scene scoring branch when >=1 candidate matches
      // (spec r3 §6). With no match, scoring falls through unfiltered, unchanged.
      const t3aCandidates = allScenes.filter((sc) => langPacks[sc.id]);
      const t3aTodMatch = t3aCandidates.filter((sc) => (continuing ? sceneFitsClock(sc) : (Array.isArray(sc.tods) && sc.tods.includes(todN))));
      const t3aPool = t3aTodMatch.length ? t3aTodMatch : t3aCandidates;
      // idx stays the index in the lang-filtered list (v45 rotation unchanged); the pool filter runs after.
      const scored = t3aCandidates
        .map((sc, idx) => {
          let score = 0;
          if (!recentRawSet.has(sc.id)) score += 100;
          if (Array.isArray(sc.tods) && sc.tods.includes(tod)) score += 26;
          if (beatNum === 0 && langPrefs.includes(sc.id)) {
            score += 36 - langPrefs.indexOf(sc.id) * 6;
          }
          if (actPrefs.includes(sc.id)) score += 18;
          // rubric #13: a rerouted promise prefers a place the previous scene really leads to, never the same spot.
          if (reroutedFrom && prevSceneRaw && byId[prevSceneRaw] && (byId[prevSceneRaw].exitDrifts || []).some((d) => d.next === sc.id)) score += 60;
          if (reroutedFrom && sc.id === prevSceneRaw) score -= 200;
          score += Math.round(sceneFreshRatio(sc) * 75);
          // Slight deterministic tie-breaker so stateless multi-beat calls traverse distinct scenes
          const rotPenalty = ((idx + lHash + sessionSeed + beatNum * 5 + seqOffset * 3) % allScenes.length) * 0.4;
          return { sc, score: score - rotPenalty };
        })
        .filter((x) => t3aPool.includes(x.sc))
        .sort((a, b) => b.score - a.score);
      if (beatNum === 0 && !isInterruptedResume && scored.length) {
        const topScore = scored[0].score;
        const pool = scored.filter((x) => x.score >= topScore - 16);
        scene = pool[(Math.abs(sessionSeed + seqOffset + lHash)) % pool.length].sc;
      } else if (scored.length) {
        scene = scored[0].sc;
      }
    }
    if (!scene) scene = allScenes[0];
    const pack = langPacks[scene.id];

    // Pick open drift handoff to a fresh connected scene (NEVER self, prefers unvisited!)
    const nextRecentRaw = new Set([...recentRawIds, scene.id]);
    const drifts = Array.isArray(scene.exitDrifts) && scene.exitDrifts.length ? scene.exitDrifts : [];
    const freshDrifts = drifts.filter((d) => d.next && d.next !== scene.id && byId[d.next] && langPacks[d.next] && !nextRecentRaw.has(d.next));
    const validDrifts = drifts.filter((d) => d.next && d.next !== scene.id && byId[d.next] && langPacks[d.next]);
    const driftPoolRaw = freshDrifts.length ? freshDrifts : validDrifts;
    // v47 T3a-C3: skip exit-drift handoffs into a scene incompatible with the current tod, as long as
    // >=1 compatible drift exists. If none exists, keep the v45 choice and flag todRelaxed (telemetry).
    const t3aTodKnown = allScenes.some((sc) => Array.isArray(sc.tods) && sc.tods.includes(todN));
    const t3aDriftOk = (d) => { const nx = byId[d.next]; return Boolean(nx && Array.isArray(nx.tods) && nx.tods.includes(todN)); };
    const t3aCompatDrifts = t3aTodKnown ? driftPoolRaw.filter(t3aDriftOk) : driftPoolRaw;
    // rubric #13/#14: the clock filter runs FIRST and freshness second, so a visited compatible exit beats an
    // unvisited exit into another time of day (T3a filtered "unvisited" first and then relaxed the tod: 9:30 AM
    // neighborhood-market -> sunset-walk once park-bench was visited). An exit must also fit posture (no "back to
    // the living room" unless the narrator is physically home) and weather (leaving the rain needs a clearing cue,
    // preferred; else the engine speaks one). With no authored exit left, the engine speaks a plain bridge line.
    const physicalNow = SCENE_DAYDREAM.has(scene.id) ? physicalBefore : scene.id;
    const weatherNow = SCENE_RAIN.has(scene.id) ? "rain" : (SCENE_DAYDREAM.has(scene.id) ? weatherBefore : "clear");
    const driftFits = (d) => sceneFitsClock(byId[d.next]) && lineFits(d.line, "en") &&
      !(BACK_HOME_RX.test(d.line) && !SCENE_HOME.has(physicalNow));
    const driftWeatherOk = (d) => weatherNow !== "rain" || SCENE_RAIN.has(d.next) || RAIN_CLEAR_RX.test(d.line);
    const fitDrifts = validDrifts.filter(driftFits);
    // rubric #46 RC-3 (anti-cycle): an unvisited clock-compatible scene reached by a plain engine bridge line ranks
    // AHEAD of a visited authored exit. With visited exits first, a 6-beat morning chain looped
    // cafe-window -> street-bakery -> park-bench -> cafe-window (120/99/114 of 120 chains repeated a scene).
    // Clock (sceneFitsClock), posture and weather rules are the same predicates as before; only the order changed.
    const bridgeTargets = allScenes.filter((sc) => sc.id !== scene.id && langPacks[sc.id] && SCENE_BRIDGE_LINES[sc.id] &&
      !SCENE_DAYDREAM.has(sc.id) && sceneFitsClock(sc) && lineFits(SCENE_BRIDGE_LINES[sc.id], "en"));
    const freshBridgeTargets = bridgeTargets.filter((sc) => !nextRecentRaw.has(sc.id));
    const bridgePoolOf = (targets) => {
      if (!targets.length) return [];
      const pick = targets[Math.abs(rotBase + hashLangCode(lang)) % targets.length];
      return [{ line: SCENE_BRIDGE_LINES[pick.id], next: pick.id, bridge: true }];
    };
    // Once this session has walked out of the rain, a fresh dry place ranks ahead of a second rain scene, so the
    // chain does not go rain -> clear -> rain and speak the clearing cue twice (ordering only; weatherNow unchanged).
    const rainBehind = weatherNow !== "rain" && recentRawIds.some((id) => SCENE_RAIN.has(id));
    const dryFirst = (id) => !(rainBehind && SCENE_RAIN.has(id));
    const freshExits = fitDrifts.filter((d) => !nextRecentRaw.has(d.next));
    const driftTiers = [
      freshExits.filter((d) => driftWeatherOk(d) && dryFirst(d.next)),
      freshExits.filter((d) => dryFirst(d.next)),
      bridgePoolOf(freshBridgeTargets.filter((sc) => dryFirst(sc.id))),
      freshExits.filter(driftWeatherOk),
      freshExits,
      bridgePoolOf(freshBridgeTargets),
      fitDrifts.filter(driftWeatherOk),
      fitDrifts,
      bridgePoolOf(bridgeTargets),
    ];
    let driftPool = driftTiers.find((t) => t.length) || [];
    const bridgedExit = Boolean(driftPool.length && driftPool[0].bridge);
    if (bridgedExit) driftPool = driftPool.map(({ line, next }) => ({ line, next }));
    if (!driftPool.length) driftPool = t3aCompatDrifts.length ? t3aCompatDrifts : driftPoolRaw;
    const todRelaxed = Boolean(driftPool.length && !driftFits(driftPool[0]) && !bridgedExit);
    const chosenDrift = driftPool.length
      ? driftPool[Math.abs(rotBase + hashLangCode(lang)) % driftPool.length]
      : { line: "Let me step outside for a minute and see what the street is doing.", next: allScenes.find((s) => s.id !== scene.id && langPacks[s.id])?.id || scene.id };
    const clearingBridge = Boolean(weatherNow === "rain" && !SCENE_RAIN.has(chosenDrift.next) && !RAIN_CLEAR_RX.test(chosenDrift.line));

    // Merge persona's real neighborhood (Palermo, Södermalm, Shimokitazawa...) with city profile!
    const vividArea = (persona && persona.area && persona.area !== "my neighborhood")
      ? persona.area
      : cityProfile.area;
    const vars = {
      ...cityProfile,
      area: vividArea,
      neighborhood: vividArea,
      personaName: (persona && persona.name) || "",
      day,
      dayName: day,
      tod,
      timeOfDay: tod,
      userMoment: momentClause,
      moment: momentClause,
      momentClause,
      // v48 CEO fix (defect 2): beat-0 openers are live speech; the listener's moment rides as a spoken aside.
      nowMoment: spokenMomentTail(world),
      shortMoment,
      customNote: custom,
      activity: sanitizeEnglish(scene.activity || shortMoment),
    };

    const turns = [];
    // Rubric #26 (0 ASCII , ? ! next to CJK): the en/CJK join picks the punctuation, the words are untouched.
    // A clause comma (or ? !) that opens the English after a CJK span is that span's own boundary mark, so it
    // joins the CJK span in fullwidth ("我的杯子，" + "my cup"). Punctuation the English owns (a frame's closing
    // comma "crossing my mind is," or a sentence's own ?) is kept, never dropped (dropping it opens a copula /
    // preposition slot seam, "my mind is 今天…" = class D); when a CJK span follows, sayTg gives it the fullwidth
    // form the bar names. Latin-script targets never enter either branch.
    const cjkJoin = isCjk(lang);
    const CJK_CHAR = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/;
    const FULLWIDTH = { ",": "，", "?": "？", "!": "！" };
    const sayEn = (txt, opts, keepLeadPunct = false) => {
      let clean = cleanMeanderEn(txt, keepLeadPunct);
      if (!clean) return;
      const last = turns[turns.length - 1];
      if (cjkJoin && last && last.lang === lang && CJK_CHAR.test(String(last.say).slice(-1))) {
        const m = /^([,?!])\s*/.exec(clean);
        if (m) {
          last.say = `${last.say}${FULLWIDTH[m[1]]}`;
          clean = clean.slice(m[0].length).trim();
          if (!clean) return;
        }
      }
      turns.push({ lang: "en", say: clean, ...(opts || {}) });
    };
    const sayTg = (txt, opts) => {
      let clean = String(txt || "").trim();
      if (!clean) return;
      // Rubric #26, mirror side of the same join: an English clause that ends in , ? ! right before a CJK span
      // ("along the row," + "路灯") takes the fullwidth mark the bar names (，？！). Only the boundary mark is
      // chosen here; the English words and the CJK words are untouched, and the comma's pause is kept.
      // v48.1 ear polish: the fullwidth mark is voiced by the CJK voice, so it opens the CJK span ("along the
      // row" + "，路灯") instead of closing the English one; an English voice never reads a fullwidth mark. The
      // joined text is byte-identical, so the rubric #26 join (0 ASCII , ? ! next to CJK) is unchanged.
      const last = turns[turns.length - 1];
      if (cjkJoin && last && last.lang === "en" && CJK_CHAR.test(clean.charAt(0))) {
        const m = /([,?!])$/.exec(String(last.say));
        if (m) {
          const head = String(last.say).slice(0, -1).trimEnd();
          if (head) last.say = head;
          else turns.pop();
          clean = `${FULLWIDTH[m[1]]}${clean}`;
        }
      }
      turns.push({ lang, say: clean, ...(opts || {}) });
    };

    let openerSpokenText = "";
    let emittedGreeting = false;
    function emitTargetOpener() {
      emittedGreeting = true;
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
      sayTg(openerSpokenText, { pauseAfter: 420 });
    }

    const introducedKeys = new Set();
    const spokenVocab = [];
    const spokenVocabSeen = new Set();

    function recordSceneWord(key, phrase, role) {
      const nk = normKey(phrase);
      if (!nk || spokenVocabSeen.has(nk)) return;
      spokenVocabSeen.add(nk);
      const spec = (scene.vocabSpec && scene.vocabSpec[key]) || {};
      spokenVocab.push({
        key,
        p: String(phrase).trim(),
        m: sanitizeEnglish(spec.en || key.replace(/_/g, " ")),
        role: role || spec.role || "core",
        lang,
        source: knownKeys.has(nk) ? "known" : "new",
      });
    }

    // v47 T4a (trace gap 4) + Neon R15: every scene's bonus-slot English carries "by the way", so it was heard
    // on every beat. Cap the English phrase (never the L2 bonus word) at <= 2 of every 3 beats: beat 0 of each
    // 3-beat window keeps it (verify Check 37 pins Band 0/1 beat 0), and on exactly one of beats 1, 2 (rotating
    // by session parity) the bonus intro/outro drop "by the way". allowBonus is untouched, so the L2 bonus span
    // and focusChunks are byte-identical on every beat (R15 overrules the 19f6bc1d allowBonus=false path).
    // c = per-session constant: callers pass sessionSeed = base + beatNum (+ 11), so sessionSeed - beatNum is
    // beat-invariant. G72c P1-1: no seqOffset here. Live index.html passes a userFile whose sessionSeq
    // applyTurnResult bumps after every beat, so + seqOffset made c drift +1 per beat.
    // rubric #13/#14: a movement whose English or L2 asserts another time of day (cafe-window "watch the street slowly
    // wake up" at 3:30 PM) is skipped whole, so no half-sentence is left behind.
    function movementFitsClock(segments) {
      const en = [];
      const l2 = [];
      for (const seg of segments) {
        if (!seg || typeof seg !== "object") continue;
        for (const [k, v] of Object.entries(seg)) {
          if (typeof v !== "string") continue;
          if (k === "w" || k === "bonus") { const ph = pack.w && pack.w[v]; if (ph) l2.push(ph); }
          else if (k === "en" || /^(?:intro|outro|bonusIntro|bonusOutro|swapEn)$/.test(k)) en.push(fillMeanderTpl(v, vars, true));
        }
      }
      return lineFits(en.join(" "), "en") && lineFits(l2.join(" "), lang);
    }
    const sessionC = (Number(sessionSeed) || 0) - beatNum + hashLangCode(lang);
    const btwCapBeat = (beatNum % 3) === 1 + (((sessionC % 2) + 2) % 2);
    // English-only: "Oh, by the way, to nod is" -> "Oh, to nod is"; "by the way — always…" -> "— always…";
    // "by the way, one of…" -> "— one of…"; ", by the way that's…" -> ", that's…". No new English words.
    const stripByTheWay = (txt) => {
      if (!txt || !/\bby the way\b/i.test(txt)) return txt;
      return txt
        .replace(/^\s*by the way\s*[—,]\s*/i, "— ")
        .replace(/,\s*by the way\b[,\s]*/i, ", ")
        .replace(/\s*\bby the way\b[,\s]*/i, " ")
        .replace(/\s{2,}/g, " ")
        .trim();
    };

    // Render one continuous sensory movement with vocab-aware inline code-switching
    function emitMovement(segments, opts = {}) {
      if (!Array.isArray(segments) || !segments.length) return;
      if (!movementFitsClock(segments)) return;
      const allowBonus = opts.allowBonus !== false;
      const slowInline = opts.slowInline === true;
      let pendingEn = "";
      let pendingLeadPunct = false;
      let afterTarget = false;
      let lastTargetTermPunct = false;

      const appendEn = (txt, keepLead) => {
        if (!txt) return;
        if (!pendingEn) {
          pendingEn = txt;
          pendingLeadPunct = Boolean(keepLead);
        } else {
          pendingEn = /^[,.;:!?]/.test(txt) ? `${pendingEn}${txt}` : `${pendingEn} ${txt}`;
        }
      };

      const flushEn = () => {
        if (!pendingEn) return;
        sayEn(pendingEn, null, pendingLeadPunct);
        pendingEn = "";
        pendingLeadPunct = false;
      };

      for (const seg of segments) {
        if (!seg || typeof seg !== "object") continue;
        if (seg.en) {
          const keepLead = afterTarget && !pendingEn;
          let rendered = fillMeanderTpl(seg.en, vars, keepLead);
          if (keepLead && lastTargetTermPunct && rendered) {
            rendered = rendered.replace(/^[,.\s]+/, "").trim();
          }
          lastTargetTermPunct = false;
          if (rendered) appendEn(rendered, keepLead && /^[,.;:!?]/.test(rendered));
          continue;
        }
        if (seg.w) {
          const phrase = pack.w && pack.w[seg.w];
          if (!phrase) continue;
          const nk = normKey(phrase);
          const alreadyKnownOrSeen = introducedKeys.has(seg.w) || knownKeys.has(nk);
          // Vocab-aware organic drop-in: if listener already knows/heard it, drop redundant English gloss right before it!
          if (seg.swapEn && alreadyKnownOrSeen && pendingEn) {
            const esc = seg.swapEn.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const stripped = pendingEn.replace(new RegExp(`\\b${esc},?\\s*$`, "i"), "").trim();
            if (stripped.length >= 6) pendingEn = stripped;
          }
          flushEn();
          const spOpts = { inline: true };
          if (slowInline) {
            spOpts.slow = true;
            spOpts.pauseAfter = Math.max(Number(seg.pause || 0), 280);
          } else if (seg.pause) {
            spOpts.pauseAfter = Number(seg.pause);
          }
          // Rubric #26: a raw re-mention is spoken definite ("I shut el cuaderno"); the word key stays pack.w.
          const reGloss = (scene.vocabSpec && scene.vocabSpec[seg.w] && scene.vocabSpec[seg.w].en) || "";
          const spoken = (seg.raw === true && introducedKeys.has(seg.w) && definiteReMention(lang, phrase, reGloss)) || phrase;
          sayTg(spoken, spOpts);
          afterTarget = true;
          lastTargetTermPunct = /[.?!。？！]$/.test(String(spoken).trim());
          introducedKeys.add(seg.w);
          recordSceneWord(seg.w, phrase, seg.quote ? "quote" : "core");
          continue;
        }
        if (seg.bonus) {
          if (!allowBonus) continue;
          const phrase = pack.w && pack.w[seg.bonus];
          if (!phrase) continue;
          const nk = normKey(phrase);
          // If listener already mastered the bonus word, skip the "even though it's advanced" tangent!
          if (knownKeys.has(nk)) continue;
          let introTxt = fillMeanderTpl(seg.intro || "", vars, Boolean(pendingEn || afterTarget));
          if (btwCapBeat) introTxt = stripByTheWay(introTxt);
          if (introTxt) appendEn(introTxt, Boolean(!pendingEn && afterTarget));
          flushEn();
          const bOpts = { inline: true, pauseAfter: slowInline ? 280 : 120 };
          if (slowInline) bOpts.slow = true;
          sayTg(phrase, bOpts);
          afterTarget = true;
          lastTargetTermPunct = /[.?!。？！]$/.test(String(phrase).trim());
          introducedKeys.add(seg.bonus);
          recordSceneWord(seg.bonus, phrase, "bonus");
          let outroTxt = fillMeanderTpl(seg.outro || "", vars, true);
          if (btwCapBeat) outroTxt = stripByTheWay(outroTxt);
          if (lastTargetTermPunct && outroTxt) outroTxt = outroTxt.replace(/^[,.\s]+/, "").trim();
          lastTargetTermPunct = false;
          // v47 panel remediation: a by-the-way-stripped outro starts "— ..."; keep that lead as a comma so the
          // clause doesn't fuse onto the L2 bonus word ("is estirarse definitely overdue").
          if (outroTxt) appendEn(outroTxt, /^[,.;:!?—]/.test(outroTxt));
        }
      }
      flushEn();
    }

    // Helper: pick opening line for Beat 0 vs Resume vs Beat 1+ continuation
    function emitSceneOpen(compactOpen = false) {
      if (beatNum === 0) {
        emitTargetOpener();
        const pool = isInterruptedResume
          ? (scene.resumeOpens || scene.beat0Opens || [])
          : (scene.beat0Opens || []);
        const raw = pickFitting(pool, rotBase + hashLangCode(lang), "en") || pickRotating(pool, rotBase + hashLangCode(lang));
        let txt = fillMeanderTpl(raw, vars);
        if (!chosenKnown && !greetAlreadyKnown && greet.m && !compactOpen) {
          txt = `${txt}`;
        }
        sayEn(txt);
      } else {
        const pool = scene.continueOpens || scene.resumeOpens || [];
        const raw = pickFitting(pool, rotBase + beatNum, "en");
        if (reroutedFrom) sayEn(SCENE_REROUTE_BRIDGE);
        if (raw) sayEn(fillMeanderTpl(raw, vars));
      }
    }

    const arcA = Array.isArray(scene.arcA) ? scene.arcA : [];
    const arcB = Array.isArray(scene.arcB) ? scene.arcB : [];
    // rubric #13/#14: a quote or flow line that would contradict the clock is skipped as absent (same mechanism as
    // the T3a-C6 runtime gate); a quote is kept only if its English gloss fits too.
    const quoteSpecsArr = Array.isArray(scene.quoteSpecs) ? scene.quoteSpecs : [];
    const quotes = (Array.isArray(pack.quotes) ? pack.quotes : [])
      .map((q, i) => (lineFits(q, lang) && lineFits(quoteSpecsArr[i] || "", "en") ? q : null));
    // v47 T3a-C6 (c): a runtime-gated flow line renders only at a tod its time word allows (else skipped as absent).
    const flows = (Array.isArray(pack.flow) ? pack.flow : []).map((f, i) => (t3aFlowTodOk(scene.id, i, todN) && lineFits(f, lang) ? f : null));
    const driftLine = `${clearingBridge ? `${SCENE_CLEAR_BRIDGE} ` : ""}${fillMeanderTpl(chosenDrift.line, vars)}`;
    // The handoff actually spoken (Band 3+ sIdx 6 swaps in the short bridge line; see PATH B). openThread follows it.
    let handoffLine = driftLine;

    let stepInArc = "anchor";

    // ── PATH A: REAL SIMPLER STEP-DOWN ──
    if (isSimpler) {
      stepInArc = "deepen";
      sayEn(fillMeanderTpl("Totally, let me slow that whole moment down a notch right here in {area}.", vars));
      if (arcA[0]) emitMovement(arcA[0], { allowBonus: true, slowInline: true });
      if (arcA[1]) emitMovement(arcA[1], { allowBonus: true, slowInline: true });
      if (arcB[0]) emitMovement(arcB[0], { allowBonus: false, slowInline: true });
      sayEn(driftLine);
    }
    // ── PATH B: BAND 3+ (FLUENT LOCAL FRIEND MEANDERING — ~76–86% TARGET) ──
    else if (startIdx >= 3) {
      stepInArc = "advance";
      // v48 stdfloor (RUBRIC item 29, floor only): sIdx 3..6 used to render one template (~80 % target), which
      // sat under the 76 % (sIdx 5) and 85 % (sIdx 6) floors. The pack's L2 lines are all spoken at every
      // Band-3+ level, so each level above 4 drops English instead (no new L2 text, no pack edit):
      //   3, 4  same assembly (English opener + arrival line, one mid-stream remark, authored drift handoff)
      //   5     English only for the handoff (+ the reroute bridge): target greeting opens beat 0, the
      //         mid-stream remark and the English arrival line are dropped (flows[0] narrates the arrival in L2)
      //   6     as 5 without the reroute bridge, and the handoff is the short line for the same destination
      //         (SCENE_SHORT_HANDOFF, <= 9 words, + the 6-word clearing cue when leaving the rain).
      //   3..5  keep the authored drift unless it would put the beat under its own floor (reroute bridge +
      //         arrival line + long drift, e.g. zh-CN sIdx 4 at 64.2 %): then they take the short handoff too,
      //         measured with the item-29 word rule before emitting. Beats already at floor are unchanged.
      const b3Lv = Math.max(3, Math.min(6, Math.round(Number(startIdx) || 3)));
      const b3EnFrame = b3Lv <= 4;
      const shortHandoff = () => {
        const shortLine = SCENE_SHORT_HANDOFF[chosenDrift.next];
        if (!shortLine) return driftLine;
        const needsClear = weatherNow === "rain" && !SCENE_RAIN.has(chosenDrift.next) && !RAIN_CLEAR_RX.test(shortLine);
        return `${needsClear ? `${SCENE_CLEAR_BRIDGE} ` : ""}${shortLine}`;
      };
      if (b3Lv >= 6) handoffLine = shortHandoff();
      // Rubric #26 (<= 1 forced off-scene placement per beat): Band 3 no longer splices the scene-agnostic
      // NATIVE_FLOW_LINES (bakery / sunset / friend's text / cooking at home) into every scene. They were 4 of
      // the beat's L2 lines whatever the scene was. Every L2 line here now comes from this scene's own pack.
      if (beatNum === 0) {
        emitTargetOpener();
        // v48 CEO fix (defect 2): live speech from the first word, not a scene-setting prose clause.
        if (b3EnFrame) sayEn(fillMeanderTpl("Okay, {day} {tod}, and I'm out and about in {area}.{nowMoment}", vars));
      } else {
        // rubric #13: Band 3 continuation beats open in the target language, so a weather change (walking into the
        // rain) or a rerouted promise gets one short English arrival line instead of appearing unannounced.
        // (merge #26 + #13/14: the scene-agnostic nf0 splice that used to follow stays removed, per rubric #26.)
        if (reroutedFrom && b3Lv <= 5) sayEn(SCENE_REROUTE_BRIDGE);
        if (b3EnFrame && (reroutedFrom || (continuing && SCENE_RAIN.has(scene.id) && weatherBefore !== "rain"))) {
          const arrive = pickFitting(scene.continueOpens || [], rotBase + beatNum, "en");
          if (arrive) sayEn(fillMeanderTpl(arrive, vars));
        }
      }
      if (flows[0]) sayTg(flows[0], { pauseAfter: 420 });
      if (flows[1]) sayTg(flows[1], { pauseAfter: 420 });
      if (quotes[0]) sayTg(quotes[0], { pauseAfter: 380 });
      if (flows[2]) sayTg(flows[2], { pauseAfter: 420 });

      // One short wry English companion remark mid-stream. v48: rotates per beat (stride 1 on the per-session
      // constant), so consecutive Band-3 beats never repeat the same English sentence.
      const b3Remarks = [
        "Honestly love this exact hour around {area}.",
        "Man, {area} is so good right now.",
        "I could stay out here all day, honestly.",
        "Honestly, my favorite kind of moment around {area}.",
        "Ha, this neighborhood never gets old.",
        "Mm, nothing to do but soak this in.",
      ];
      if (b3EnFrame) sayEn(fillMeanderTpl(b3Remarks[(((sessionC + beatNum) % b3Remarks.length) + b3Remarks.length) % b3Remarks.length], vars));

      if (flows[3]) sayTg(flows[3], { pauseAfter: 420 });
      if (quotes[1]) sayTg(quotes[1], { pauseAfter: 380 });
      if (flows[4]) sayTg(flows[4], { pauseAfter: 420 });
      if (flows[5]) sayTg(flows[5], { pauseAfter: 420 });
      if (quotes[2]) sayTg(quotes[2], { pauseAfter: 380 });
      if (b3Lv <= 5) {
        let tw = 0, bw = 0;
        for (const t of turns) { const n = spokenWordUnitsSK(t.say); if (t.lang === "en") bw += n; else tw += n; }
        const hw = spokenWordUnitsSK(handoffLine);
        if (tw / Math.max(1, tw + bw + hw) < B3_FLOOR[b3Lv]) handoffLine = shortHandoff();
      }
      sayEn(handoffLine);

      // Register scene vocab cleanly for tracking
      for (const [k, p] of Object.entries(pack.w || {})) recordSceneWord(k, p);
    }
    // ── PATH C: BAND 2 (BILINGUAL MEANDERING — ~48–66% TARGET) ──
    else if (startIdx === 2) {
      stepInArc = isInterruptedResume ? "deepen" : "combine";
      emitSceneOpen(true);
      if (arcA[0]) emitMovement(arcA[0], { allowBonus: true });
      if (flows[0]) sayTg(flows[0], { pauseAfter: 420 });
      if (flows[1]) sayTg(flows[1], { pauseAfter: 420 });
      if (arcA[1]) emitMovement(arcA[1], { allowBonus: true });
      if (flows[2]) sayTg(flows[2], { pauseAfter: 420 });
      if (quotes[1]) sayTg(quotes[1], { pauseAfter: 380 });
      if (flows[3]) sayTg(flows[3], { pauseAfter: 420 });
      if (arcB[0]) emitMovement(arcB[0], { allowBonus: true });
      if (flows[4]) sayTg(flows[4], { pauseAfter: 420 });
      if (flows[5]) sayTg(flows[5], { pauseAfter: 420 });
      if (quotes[2]) sayTg(quotes[2], { pauseAfter: 380 });
      sayEn(driftLine);
    }
    // ── PATH D: BAND 1 (EARLY MEANDERING + NATURAL SCENE QUOTES/FLOW — ~26–42% TARGET) ──
    else if (startIdx === 1) {
      // Rubric #46 port: same stride-1 per-beat index as the Band-0 quote frames (sessionC + beatNum), 6 frames/slot.
      const b1Frame = (cjk, speech, slot) => {
        const list = R46_B1_FRAMES[cjk ? "cjk" : "latin"][speech ? "speech" : "thought"][slot === 1 ? 0 : 1];
        return list[(((sessionC + beatNum) % list.length) + list.length) % list.length];
      };
      stepInArc = isInterruptedResume ? "deepen" : "combine";
      emitSceneOpen();
      if (arcA[0]) emitMovement(arcA[0], { allowBonus: true });
      if (arcA[1]) emitMovement(arcA[1], { allowBonus: true });
      if (quotes[1]) {
        // Rubric #26 (0 mad-lib frames): a line said to someone ("Nada más, gracias.") gets a speech frame, never
        // the inner-thought frame. The frame is chosen from the quote's own English spec; the L2 is untouched.
        const q1Speech = quoteIsAddressedSpeech(scene, 1);
        // Rubric #46 port (Band-1 frames only): rotate stride 1 per beat instead of one fixed line (F2 sentence repeats).
        sayEn(b1Frame(isCjk(lang), q1Speech, 1));
        sayTg(quotes[1], { inline: true, pauseAfter: 320 });
      }
      if (arcA[2]) emitMovement(arcA[2], { allowBonus: true });
      if (flows[2]) sayTg(flows[2], { pauseAfter: 400 });
      if (arcB[0]) emitMovement(arcB[0], { allowBonus: true });
      if (arcB[1]) emitMovement(arcB[1], { allowBonus: true });
      if (flows[4]) sayTg(flows[4], { pauseAfter: 400 });
      if (arcB[2]) emitMovement(arcB[2], { allowBonus: true });
      if (quotes[2]) {
        const q2Speech = quoteIsAddressedSpeech(scene, 2);
        sayEn(b1Frame(isCjk(lang), q2Speech, 2));
        sayTg(quotes[2], { inline: true, pauseAfter: 320 });
      }
      sayEn(driftLine);
    }
    // ── PATH E: BAND 0 (BRAND NEW MEANDERING — ~12–16% TARGET, 100% INLINE-GLOSSED) ──
    else {
      stepInArc = isInterruptedResume ? "deepen" : "anchor";
      emitSceneOpen();
      if (arcA[0]) emitMovement(arcA[0], { allowBonus: true });
      if (arcA[1]) emitMovement(arcA[1], { allowBonus: true });
      if (arcA[2]) emitMovement(arcA[2], { allowBonus: true });
      if (quotes[1]) {
        const qEn = Array.isArray(scene.quoteSpecs) && scene.quoteSpecs[1] ? String(scene.quoteSpecs[1]).trim() : "";
        const qIntros = [
          "Halfway through I catch myself thinking,",
          "I sit with that for a second and think,",
          "Right in that moment a little line pops into my head,",
          "Under my breath I basically murmur,",
          "Honestly the exact thought crossing my mind is,",
          "There's that quiet little thought that goes,",
        ];
        // v47 T4a: callers (index.html fallback + docket mirror) pass sessionSeed = base + beatNum + 11 and
        // rotBase adds beatNum again, so the old rotBase + beatNum index stepped 3 per beat over 6 frames
        // (beats 0 and 2 always collided). Index = per-session constant c + beatNum, stride 1: beats 0..5
        // always draw distinct frames. English selection only; no L2 pick reads this index.
        // Rubric #26: addressed speech takes a speech frame (same rotation index, same 6-frame stride).
        const q1Addr = quoteIsAddressedSpeech(scene, 1);
        const qFrames = isCjk(lang) ? (q1Addr ? QUOTE_SPEECH_FRAMES_CJK : QUOTE_THOUGHT_FRAMES_CJK) : (q1Addr ? QUOTE_SPEECH_FRAMES : qIntros);
        sayEn(qFrames[(((sessionC + beatNum) % qFrames.length) + qFrames.length) % qFrames.length]);
        sayTg(quotes[1], { inline: true });
        if (qEn) {
          const cleanEn = /^I(?:'|\s|$)/.test(qEn) ? qEn : (qEn.charAt(0).toLowerCase() + qEn.slice(1));
          // v48 CEO fix (defect 1): the English after a quote is the speaker restating it out loud, never a
          // translation gloss ("meaning, ...", "kind of like saying, ...", "which is just, ...").
          const qTails = [
            `basically, ${cleanEn}`,
            `I mean, ${cleanEn}`,
            `like, ${cleanEn}`,
            `yeah, ${cleanEn}`,
            `honestly, ${cleanEn}`,
            `pretty much, ${cleanEn}`,
          ];
          sayEn(qTails[Math.abs(rotBase + beatNum * 2) % qTails.length]);
        }
      }
      if (arcB[0]) emitMovement(arcB[0], { allowBonus: true });
      if (arcB[1]) emitMovement(arcB[1], { allowBonus: false });
      if (arcB[2]) emitMovement(arcB[2], { allowBonus: false });
      sayEn(driftLine);
    }

    // Build vocab-aware focusChunks (NEVER claims mastered/excluded words as newly focused!)
    let focusChunks = [];
    if (isSimpler && simplerFrom && Array.isArray(simplerFrom.chunks)) {
      const origSet = new Set(simplerFrom.chunks.map((x) => normKey(x.p)));
      focusChunks = spokenVocab
        .filter((x) => origSet.has(normKey(x.p)))
        .map((x) => ({ p: x.p, m: x.m, lang, kind: "reinforce" }));
      if (!focusChunks.length) {
        focusChunks = simplerFrom.chunks.slice(0, 4).map((x) => ({ p: x.p, m: x.m, lang, kind: "reinforce" }));
      }
    } else {
      const freshOnes = spokenVocab.filter((x) => {
        const nk = normKey(x.p);
        return nk && !knownKeys.has(nk) && !excludeSet.has(nk);
      });
      const cap = startIdx >= 3 ? 8 : (startIdx === 2 ? 6 : 6);
      focusChunks = freshOnes.slice(0, cap).map((x) => ({
        p: x.p,
        m: x.m,
        lang,
        kind: x.role === "bonus" ? "bonus" : "new",
      }));
      // v48 (CEO defect 6): an all-review beat (every spoken word already known) still names its targets:
      // the known / recently-focused words it actually speaks, as "reinforce" (never claimed as new).
      if (!focusChunks.length) {
        focusChunks = spokenVocab
          .filter((x) => normKey(x.p))
          .slice(0, 4)
          .map((x) => ({ p: x.p, m: x.m, lang, kind: "reinforce" }));
      }
    }

    const spans = turnsToSpans(turns);
    const vocab = focusChunks.map((x) => x.p).join(" · ");
    const sceneTitle = sanitizeEnglish(scene.activity ? scene.activity.charAt(0).toUpperCase() + scene.activity.slice(1) : `${day} · ${tod}`);
    const themeId = (isSimpler && simplerFrom && simplerFrom.themeId) ? simplerFrom.themeId : (scene.themeHint || scene.id);
    const narratorUpdate = {
      personaName: sanitizeEnglish((persona && persona.name) || ""),
      city: cityProfile.city,
      area: vividArea,
      currentScene: `${lang}:${scene.id}`,
      activity: sanitizeEnglish(scene.activity || shortMoment),
      openThread: handoffLine,
      nextSceneId: `${lang}:${chosenDrift.next}`,
    };
    if (todRelaxed) narratorUpdate.todRelaxed = true;
    // rubric #13/#14: carried scene/time state (Simpler freezes it) + a render-time audit of what is actually spoken.
    const sceneTime = (isSimpler && narratorState && narratorState.sceneTime)
      ? sanitizeSceneTime(narratorState.sceneTime)
      : sanitizeSceneTime({ tod: clock.tod, dayName: clock.dayName, isWeekend: clock.isWeekend, physicalScene: physicalNow, weather: weatherNow, beat: beatNum });
    narratorUpdate.sceneTime = sceneTime;
    const sceneTimeViolations = [];
    spans.forEach((sp, i) => {
      const hit = sceneTimeClash(sp && sp[1], sp && sp[0] === "en" ? "en" : lang, clock);
      if (hit) sceneTimeViolations.push({ spanIdx: i, rule: hit.rule, cue: hit.cue });
    });
    const sceneTimeAudit = {
      ok: sceneTimeViolations.length === 0 && !todRelaxed,
      tod: clock.tod,
      violations: sceneTimeViolations.slice(0, 8),
      reroutedFrom: reroutedFrom || null,
      bridgedExit,
      clearingBridge,
      todRelaxed,
    };
    const carryState = {
      currentScene: narratorUpdate.currentScene,
      nextSceneId: isSimpler && narratorState && narratorState.nextSceneId ? narratorState.nextSceneId : narratorUpdate.nextSceneId,
      recentScenes: [...recentScenes.filter((x) => stripLangScenePrefix(x, lang) !== scene.id), `${lang}:${scene.id}`].slice(-8),
      sceneTime,
    };
    const threadSummary = sanitizeEnglish(
      `${vividArea} (${narratorUpdate.activity}): ${focusChunks.map((x) => x.m).slice(0, 4).join(", ") || scene.activity}.`
    );

    return {
      schema: SCHEMA_VERSION,
      id: `beat-${lang}-b${startIdx}-${beatNum}-${(Math.abs(sessionSeed) % 100000).toString(36)}`,
      beatNum,
      themeId,
      meanderSceneId: scene.id,
      themeLabel: sceneTitle,
      themeWhy: sanitizeEnglish(`Meandering through ${vividArea} — ${scene.activity}.`),
      lang,
      bandProf: startIdx,
      goalProf: goalIdx,
      pace: "meandering",
      stepInArc,
      isResuming: isInterruptedResume,
      isCompanion: true,
      isScaffold: true,
      isSkeletonKey: true,
      isMeandering: true,
      isSimpler,
      title: sceneTitle,
      subtitle: shortMoment,
      focus: vocab,
      vocab,
      chunks: focusChunks,
      activeFocus: focusChunks.slice(0, 3).map((x) => x.p),
      threadSummary,
      narratorUpdate,
      openerGreeting: emittedGreeting ? greet.p : "",
      openerKnown: (emittedGreeting && chosenKnown) ? [chosenKnown] : [],
      openerUsed: openerSpokenText,
      turns,
      spans,
      lastThought: spans.slice(-3).map((s) => s[1]).join(" "),
      lastSpokenSnippet: spans.slice(-2).map((s) => s[1]).join(" "),
      carryState,
      sceneTimeAudit,
    };
  }

  // ════════════════════════════════════════════════════════════════════════
  // CORE INTERRUPTED NARRATOR LIFE-STREAM COMPOSER (composeEyesFreeTurn)
  // ════════════════════════════════════════════════════════════════════════

  function composeEyesFreeTurn(cfg) {
    const c = cfg || {};
    const lang = c.lang || "es-AR";
    const userFile = (c.userFile && typeof c.userFile === "object") ? c.userFile : null;
    const prof = userFile ? ensureLangProfile(userFile, lang) : null;
    const streamState = (prof && prof.stream && typeof prof.stream === "object") ? prof.stream : null;
    // rubric #13/#14: a caller without a userFile (judge docket, compileChapter) threads the previous beat's
    // carryState { currentScene, nextSceneId, recentScenes, sceneTime } and gets the same continuity as the app.
    const carryIn = (c.carryState && typeof c.carryState === "object") ? c.carryState : null;
    const narratorState = (prof && prof.narrator && typeof prof.narrator === "object")
      ? prof.narrator
      : ((c.narratorState && typeof c.narratorState === "object")
        ? c.narratorState
        : (carryIn ? {
            currentScene: String(carryIn.currentScene || ""),
            nextSceneId: String(carryIn.nextSceneId || ""),
            recentScenes: Array.isArray(carryIn.recentScenes) ? carryIn.recentScenes.slice(-8) : [],
            sceneTime: carryIn.sceneTime || null,
          } : null));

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

    const extWorld = getExternalNarratorWorld();
    const extMoments = getExternalPhraseMoments();
    const extMeander = getExternalMeanderScenes();
    const cityProfile = getNarratorCityProfile(lang);
    const persona = getNarratorPersona(lang);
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

    // ── NARRATOR LIFE SCENE SELECTION (PER-LANGUAGE CULTURAL WORLDS + SEAMLESS CHAIN!) ──
    const recentScenes = narratorState && Array.isArray(narratorState.recentScenes)
      ? narratorState.recentScenes.slice(0, 8)
      : [];
    let preferredSceneId = "";
    if (isSimpler) {
      preferredSceneId = (simplerFrom.narratorUpdate && simplerFrom.narratorUpdate.currentScene) ||
        (narratorState && narratorState.currentScene) || "";
    } else if (beatNum > 0) {
      preferredSceneId = (narratorState && narratorState.nextSceneId) || String(c.prevNextSceneId || "").trim() || "";
    } else if (isInterruptedResume) {
      preferredSceneId = (narratorState && (narratorState.currentScene || narratorState.nextSceneId)) || "";
    }

    const rotBase = Math.abs((Number(sessionSeed) || 0) + beatNum + seqOffset);
    const recentActiveExcludes = (beatNum > 0 && !isSimpler && !isInterruptedResume && streamState)
      ? [
          ...(Array.isArray(streamState.activeFocus) ? streamState.activeFocus : []),
          ...(Array.isArray(streamState.lastBeatChunks) ? streamState.lastBeatChunks : []),
        ].map((x) => extractFocusPhrase(x)).filter(Boolean)
      : [];
    const effectiveExclude = (beatNum === 0 && !isSimpler && !isInterruptedResume)
      ? [...excludePhrases, greet.p]
      : [...excludePhrases, ...recentActiveExcludes];
    const nativeFlows = getNativeFlowLines(lang);

    // PRIMARY v36 ENGINE: Meandering Code-Switched Stream (ZERO rigid slots, ZERO colon flashcards!)
    // v48 CEO fix (defect 1, lesson mode): EVERY fallback beat is the passive radio stream, including beats that
    // arrive with verifiedChunks (the Live-AI fallback). Those used to take the concept-drill composer below
    // ("locals call it: El mar." / "What's the word for 'the water'?" + answer gaps), which quizzed the listener.
    // The composer below now runs only when no meander pack exists for the language.
    if (
      extMeander &&
      Array.isArray(extMeander.SCENES) &&
      extMeander.SCENES.length > 0 &&
      extMeander.PACKS &&
      extMeander.PACKS[lang]
    ) {
      return composeMeanderingTurn({
        c,
        extMeander,
        extWorld,
        lang,
        userFile,
        prof,
        streamState,
        narratorState,
        simplerFrom,
        isSimpler,
        startIdx,
        goalIdx,
        heardConcepts,
        beatNum,
        seqOffset,
        sessionSeed,
        world,
        cityProfile,
        persona,
        day,
        tod,
        custom,
        momentClause,
        shortMoment,
        greet,
        knownKeys,
        chosenKnown,
        greetAlreadyKnown,
        isInterruptedResume,
        recentScenes,
        preferredSceneId,
        rotBase,
        effectiveExclude,
        nativeFlows,
      });
    }
    const scene = resolveNarratorScene(extWorld, {
      lang,
      tod,
      recentScenes,
      preferredId: preferredSceneId,
      seed: Math.abs((Number(sessionSeed) || 0) + seqOffset),
      beatNum,
      hasUserFile: Boolean(userFile || narratorState),
    });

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

    if (!isSimpler && isInterruptedResume && streamState && Array.isArray(streamState.activeFocus) && streamState.activeFocus.length > 0) {
      for (const item of streamState.activeFocus) {
        const cand = resolveActiveFocusChunk(item);
        if (!cand) continue;
        carryChunk = cand;
        break;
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

    const compact = isCompactScript(lang);

    const baseVars = {
      ...cityProfile,
      lang,
      neighborhood: cityProfile.area,
      cafe: cityProfile.coffeeSpot,
      day,
      dayName: day,
      tod,
      timeOfDay: tod,
      userMoment: momentClause,
      moment: momentClause,
      momentClause,
      shortMoment,
      customNote: custom,
      nowMoment: spokenMomentTail(world),
      activity: sanitizeEnglish((scene && scene.activity) || shortMoment),
      openThread: sanitizeEnglish((narratorState && narratorState.openThread) || ""),
      prevThread: sanitizeEnglish((narratorState && narratorState.openThread) || ""),
    };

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

    let openerSpokenText = "";
    let emittedGreeting = false;
    function emitTargetOpener() {
      emittedGreeting = true;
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

    const openCtx = {
      day,
      tod,
      custom,
      momentClause,
      greetGloss: greet.m,
      needGreetGloss: !chosenKnown && !greetAlreadyKnown,
      chosenKnown,
      greetAlreadyKnown,
      startIdx,
    };

    const recallPool = getWorldArray(extWorld, "CASUAL_RECALL_BRIDGES", FALLBACK_CASUAL_RECALL_BRIDGES);
    const comboBridgePool = getWorldArray(extWorld, "NATURAL_COMBO_BRIDGES", FALLBACK_NATURAL_COMBO_BRIDGES);
    const comboReactPool = getWorldArray(extWorld, "NATURAL_COMBO_REACTS", FALLBACK_NATURAL_COMBO_REACTS);
    const resumeAckPool = getWorldArray(extWorld, "CASUAL_RESUME_ACKS", FALLBACK_CASUAL_RESUME_ACKS);
    const simplerFriendPool = getWorldArray(extWorld, "SIMPLER_FRIEND_LINES", FALLBACK_SIMPLER_FRIEND_LINES);
    const b2BridgePool = getWorldArray(extWorld, "B2_NATURAL_BRIDGES", FALLBACK_B2_NATURAL_BRIDGES);
    const b3RemarkPool = getWorldArray(extWorld, "B3_SIDE_REMARKS", FALLBACK_B3_SIDE_REMARKS);

    // Pick open-ended forward-moving life-stream handoff (chained to nextSceneId!)
    const nextRecent = [...recentScenes.filter((x) => x !== scene.id), scene.id].slice(-8);
    const handoff = resolveOpenHandoff(extWorld, scene, rotBase, nextRecent, baseVars);

    let spokenChunks = [];
    let stepInArc = "anchor";

    // ══════════════════════════════════════════════════════════════════════
    // PATH A: REAL SIMPLER STEP-DOWN (cfg.simplerFromBeat)
    // Friend slows way down on the EXACT same words/theme, ZERO re-greeting!
    // ══════════════════════════════════════════════════════════════════════
    if (isSimpler) {
      stepInArc = "deepen";
      const exactChunks = normalizeSimplerChunks(simplerFrom.chunks);
      const activeChunks = exactChunks.slice(0, Math.min(exactChunks.length, 3));
      spokenChunks = activeChunks;
      const glosses = activeChunks.map((x) => enGloss(x, false));
      const allowedStrict = [
        ...activeChunks.map((x) => normStrictChars(x.p)),
      ].filter(Boolean);
      const combo = findNaturalCombo(lang, activeChunks, pack, allowedStrict, startIdx <= 1);

      sayEn(renderNarratorTpl(extWorld, pickRotating(simplerFriendPool, rotBase), {
        ...baseVars,
        count: activeChunks.length,
        countWord: countWord(activeChunks.length),
      }));

      // v48 CEO fix (defect 1): no "First one from just now, X, way slower:" cue, no recall question, no answer
      // gap, no combo drill. Each phrase is heard slowly in its scene sentence, then its own natural line.
      void combo;
      for (let i = 0; i < activeChunks.length; i++) {
        const ch = activeChunks[i];
        const g = glosses[i];
        const cVars = { ...baseVars, gloss: g, meaning: g, bareVerb: g.replace(/^to\s+/i, ""), qClean: g.replace(/\?+$/, "") };
        sayEn(uncueIntro(getHumanIntroLine(extWorld, extMoments, ch, g, classifyGloss(ch, g), rotBase + i, cVars), g));
        sayTg(soloTarget(lang, ch), { slow: true, pauseAfter: 800 });
        if (startIdx >= 2 && hasDistinctLine(ch)) sayTg(ensureSentencePunct(lang, ch.line), { pauseAfter: 650 });
      }

      sayEn(handoff.line);
    }

    // ══════════════════════════════════════════════════════════════════════
    // PATH B: BAND 3+ (B1-C2 / FLUENT LOCAL FRIEND — 7-9 CHUNKS, 70-95% TARGET)
    // ══════════════════════════════════════════════════════════════════════
    else if (startIdx >= 3) {
      stepInArc = "advance";
      const customChunks = Array.isArray(c.verifiedChunks) && c.verifiedChunks.length ? c.verifiedChunks : null;
      const desiredCount = compact ? 9 : 8;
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

      const f0 = pickRotating(nativeFlows, rotBase);
      const f1 = pickRotating(nativeFlows, rotBase + 2);
      const f2 = pickRotating(nativeFlows, rotBase + 4);
      const f3 = pickRotating(nativeFlows, rotBase + 1);
      const f4 = pickRotating(nativeFlows, rotBase + 3);
      const f5 = pickRotating(nativeFlows, rotBase + 5);

      if (beatNum === 0) {
        emitTargetOpener();
        sayEn(composeSpeechOpening(scene, openCtx, baseVars, rotBase, true));
      } else {
        // ZERO greeting on Beat 1+ — straight into flowing native stream + mid-stream pickup!
        sayTg(f0, { pauseAfter: 500 });
        sayEn(composeSpeechOpening(scene, openCtx, baseVars, rotBase, false));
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

      // Super-brief natural friend side remark
      sayEn(renderNarratorTpl(extWorld, pickRotating(b3RemarkPool, rotBase), baseVars));

      sayTg(f1, { pauseAfter: 500 });
      for (let i = mid; i < lines.length; i++) sayTg(lines[i], { pauseAfter: 550 });
      sayTg(f2, { pauseAfter: 550 });
      sayTg(f4, { pauseAfter: 550 });
      sayTg(f5, { pauseAfter: 550 });

      // Open-ended life-stream handoff (ZERO weird endings!)
      sayEn(handoff.line);
    }

    // ══════════════════════════════════════════════════════════════════════
    // PATH C: BAND 2 (A2 / BILINGUAL FRIEND — 4 CONCEPTS + .line, 42-66% TARGET)
    // ══════════════════════════════════════════════════════════════════════
    else if (startIdx === 2) {
      stepInArc = isInterruptedResume ? "deepen" : "combine";
      const customChunks = Array.isArray(c.verifiedChunks) && c.verifiedChunks.length ? c.verifiedChunks : null;
      const desiredCount = 4;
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

      const f0 = pickRotating(nativeFlows, rotBase);
      const f1 = pickRotating(nativeFlows, rotBase + 2);
      const f2 = pickRotating(nativeFlows, rotBase + 4);
      const f3 = pickRotating(nativeFlows, rotBase + 1);

      if (beatNum === 0) {
        emitTargetOpener();
        sayEn(composeSpeechOpening(scene, openCtx, baseVars, rotBase, true));
      } else {
        // ZERO greeting on Beat 1+!
        sayEn(composeSpeechOpening(scene, openCtx, baseVars, rotBase, false));
      }

      for (let i = 0; i < pool.length; i++) {
        const ch = pool[i];
        const g = glosses[i];
        const cVars = {
          ...baseVars,
          gloss: g,
          meaning: g,
          bareVerb: g.replace(/^to\s+/i, ""),
          qClean: g.replace(/\?+$/, ""),
        };
        const lineTxt = ensureSentencePunct(lang, hasDistinctLine(ch) ? ch.line : capFirstTarget(lang, ch.p));
        // v48 CEO fix (defect 1): no recall question / answer gap on resume, no "Listen how '{gloss}' drops
        // right in:" cue. Scene sentence, the phrase, then its natural line.
        void b2BridgePool;
        sayEn(uncueIntro(getHumanIntroLine(extWorld, extMoments, ch, g, classifyGloss(ch, g), rotBase + i, cVars), g));
        sayTg(soloTarget(lang, ch), { pauseAfter: 450 });
        if (normKey(lineTxt) !== normKey(ch.p)) sayTg(lineTxt, { pauseAfter: 650 });
        if (i === 1) sayTg(f0, { pauseAfter: 600 });
        if (i === pool.length - 1) sayTg(f1, { pauseAfter: 600 });
      }

      // Flowing native thought (v48: the recall question + answer gap that used to lead it is gone)
      if (pool.length >= 2) {
        sayTg(f2, { pauseAfter: 550 });
        sayTg(f3, { pauseAfter: 550 });
      }

      sayEn(handoff.line);
    }

    // ══════════════════════════════════════════════════════════════════════
    // PATH D: BAND 0 (10-34% TARGET) & BAND 1 (20-48% TARGET)
    // ZERO MAD-LIBS (LS_PHRASE_MOMENTS), ZERO FLASHCARD DRILLS, ZERO UNEXPLAINED WORDS!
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

      const targetCount = isBand1 ? 3 : (isInterruptedResume || compact ? 3 : 2);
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
        ...(beatNum === 0 ? [normStrictChars(greet.p)] : []),
        ...(beatNum === 0 && chosenKnown ? [normStrictChars(chosenKnown)] : []),
      ].filter(Boolean);
      const combos = findAllNaturalCombos(lang, picked, pack, allowedStrict, true, isBand1 ? 2 : 1);
      const combo = combos.length ? combos[0] : null;
      const combo2 = combos.length > 1 ? combos[1] : null;
      stepInArc = combo ? "combine" : (isInterruptedResume ? "deepen" : "anchor");

      // Opening turn: Target-first + interrupted life moment on Beat 0; ZERO greeting mid-stream pickup on Beat 1+!
      if (beatNum === 0) {
        emitTargetOpener();
        sayEn(composeSpeechOpening(scene, openCtx, baseVars, rotBase, true));
      } else {
        sayEn(composeSpeechOpening(scene, openCtx, baseVars, rotBase, false));
      }

      if (isBand1) {
        // ── BAND 1 (A1/A2): BESPOKE HUMAN INTROS/RECALLS + NATURAL COMBO MOMENTS (ZERO MAD-LIBS, ZERO FLASHCARD LISTS!) ──
        const b1ComboCues = [
          "Put those two together for '{cMeaning}':",
          "Try saying '{cMeaning}' in one breath:",
          "How'd you casually say '{cMeaning}' here?",
          "Link both pieces for '{cMeaning}':",
          "Drop both together for '{cMeaning}':",
          "Try texting a friend '{cMeaning}':",
        ];
        const b1ComboReacts = [
          "Yeah, that's literally how locals say it - hear it again:",
          "Spot on, super natural out loud - listen once more:",
          "Exactly like that around {area} - catch it at real speed:",
          "Right? Zero stiffness, just real speech - once more:",
          "Clean as anything - hear how smoothly that rolls out:",
          "Totally natural in {city} - listen one more time:",
        ];

        for (let i = 0; i < picked.length; i++) {
          const ch = picked[i];
          const g = glosses[i];
          const kind = classifyGloss(ch, g);
          const cVars = {
            ...baseVars,
            gloss: g,
            meaning: g,
            bareVerb: g.replace(/^to\s+/i, ""),
            qClean: g.replace(/\?+$/, ""),
          };
          const lineTxt = hasDistinctLine(ch) ? ensureSentencePunct(lang, ch.line) : "";
          // v48 CEO fix (defect 1): no recall question / answer gap, no combo quiz ("Try saying '...' in one
          // breath:"), no "Hear it all together" drill. Scene sentence (cue clause dropped), phrase, its line.
          sayEn(uncueIntro(getHumanIntroLine(extWorld, extMoments, ch, g, kind, rotBase + i, cVars), g));
          sayTg(soloTarget(lang, ch), { slow: true, pauseAfter: 750 });
          if (lineTxt) sayTg(lineTxt, { pauseAfter: 650 });
        }
        void b1ComboCues; void b1ComboReacts; void combo2;

        sayEn(handoff.line);
      } else {
        // ── BAND 0: FIRST-PERSON INTERRUPTED NARRATOR STREAM (2-3 CONCEPTS, BESPOKE HUMAN INTROS/RECALLS, ZERO MAD-LIBS) ──
        for (let i = 0; i < picked.length; i++) {
          const ch = picked[i];
          const g = glosses[i];
          const kind = classifyGloss(ch, g);
          const cVars = {
            ...baseVars,
            gloss: g,
            meaning: g,
            bareVerb: g.replace(/^to\s+/i, ""),
            qClean: g.replace(/\?+$/, ""),
          };
          // v48 CEO fix (defect 1): no recall question / answer gap, no "word" hook, no combo quiz, no
          // "Catch those once more" drill. Scene sentence (cue clause dropped), then the phrase, heard once.
          void kind;
          sayEn(uncueIntro(getHumanIntroLine(extWorld, extMoments, ch, g, kind, rotBase + i, cVars), g));
          sayTg(soloTarget(lang, ch), { slow: true, pauseAfter: 750 });
        }
        void combo; void comboBridgePool; void comboReactPool; void resumeAckPool;

        // Open-ended life-stream handoff (ZERO weird endings!)
        sayEn(handoff.line);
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
    const themeWhy = buildThemeWhy(theme, scene, cityProfile, startIdx, isSimpler, isInterruptedResume);
    const activeFocusOut = focusChunks.slice(0, 2).map((x) => x.p);
    const narratorUpdate = {
      personaName: sanitizeEnglish((persona && persona.name) || ""),
      city: cityProfile.city,
      area: cityProfile.area,
      currentScene: String((scene && scene.id) || "daily-stream"),
      activity: sanitizeEnglish((scene && scene.activity) || shortMoment),
      openThread: handoff.line,
      nextSceneId: handoff.next || "",
    };
    const threadSummary = sanitizeEnglish(
      `${cityProfile.area} (${narratorUpdate.activity}): ${focusChunks.map((x) => `${x.m}`).slice(0, 3).join(", ")}.`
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
      narratorUpdate,
      openerGreeting: emittedGreeting ? greet.p : "",
      openerKnown: (emittedGreeting && chosenKnown) ? [chosenKnown] : [],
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
    normalizeSceneTod,
    definiteReMention,
    T3A_RUNTIME_GATED_FLOWSPECS,
    SCENES: FALLBACK_THEMES,
  };

  if (root && typeof root === "object") root.LS_SKELETON_KEY = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
