// Language Stream — Live Companion Beat Compiler (v34 — Interrupted Narrator Life Stream)
// Zero-dependency browser/Node module exporting:
//   window.LS_SCAFFOLD_ENGINE = {
//     compileCompanionBeat, compileChapter, compileLesson,
//     pickChunksForUser, pickThemeForSession, pickKnownOpenerPhrases,
//     formatMomentPhrase, normPhraseKey, SCENES
//   }
//
// Architecture (v34):
//   Delegates directly to window.LS_SKELETON_KEY (skeleton-key.js, schema skeleton-key/v2)
//   whenever loaded so every built-in beat runs the Interrupted Narrator Life Stream
//   (continuous scene chaining, first-person life storytelling, open-ended stream handoffs,
//   zero re-greetings on Beat 1+, zero teacher/meditation copy) while preserving
//   100% backwards compatibility for all legacy LS_SCAFFOLD_ENGINE callers.

(function (root) {
  "use strict";

  function getSkeletonKey() {
    if (root && root.LS_SKELETON_KEY) return root.LS_SKELETON_KEY;
    if (typeof globalThis !== "undefined" && globalThis.LS_SKELETON_KEY) return globalThis.LS_SKELETON_KEY;
    if (typeof require === "function") {
      try {
        const mod = require("./skeleton-key.js");
        if (mod && typeof mod.composeEyesFreeTurn === "function") return mod;
      } catch (_) {}
    }
    return null;
  }

  // ════════════════════════════════════════════════════════════════════════
  // STANDALONE SAFE FALLBACK HELPERS (ONLY USED IF skeleton-key.js NOT LOADED)
  // ════════════════════════════════════════════════════════════════════════

  const FALLBACK_SCENES = [
    { id: "cafe-work", title: "Cafe & Focus", shortDesc: "coffee breaks, laptops & easy focus" },
    { id: "sea-travel", title: "By the Sea & Travel", shortDesc: "sea, travel & everyday moments" },
    { id: "food-market", title: "Food & Local Spots", shortDesc: "ordering food, drinks & casual reactions" },
    { id: "around-town", title: "Getting Around Town", shortDesc: "streets, directions & finding your way" },
    { id: "friends-plans", title: "Friends & Easy Plans", shortDesc: "making plans, timing & relaxed replies" },
    { id: "weather-outdoors", title: "Weather & Walking Outside", shortDesc: "sun, rain, temperature & outdoor strolls" },
    { id: "daily-rhythm", title: "Daily Rhythm", shortDesc: "daily rhythm, mood & everyday pace" },
    { id: "evening-home", title: "Evening & Home", shortDesc: "cooking dinner, relaxing & winding down" },
  ];

  function fallbackNormPhraseKey(str) {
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

  function fallbackSanitizeEnglish(str) {
    return String(str || "")
      .replace(/[\u2014\u2013\u2212]/g, ", ")
      .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
      .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
      .replace(/\u2026/g, "...")
      .replace(/[^\x20-\x7E]/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  // v47 T1-S2: byte-for-byte mirror of skeleton-key.js sanitizeEnglish(toPureAscii(..)), used ONLY by
  // fallbackFormatMomentPhrase so its customNote handling matches T1-S1 for every input (A3 parity).
  function fallbackMomentSanitize(str) {
    if (!str) return "";
    return String(str)
      .replace(/[—–−]/g, ", ")
      .replace(/[‘’‚‛]/g, "'")
      .replace(/[“”„‟]/g, '"')
      .replace(/…/g, "...")
      .replace(/·/g, " - ")
      .replace(/ /g, " ")
      .replace(/[^\x20-\x7E]/g, "")
      .replace(/\s{2,}/g, " ")
      .trim()
      .replace(/\bto\s+to\b/gi, "to")
      .replace(/\bfor\s+to\s+([a-z])/gi, "to $1")
      .replace(/\bonto\s+to\s+([a-z])/gi, "onto $1")
      .replace(/\bhearing\s+to\s+([a-z])/gi, "hearing how to $1")
      .replace(/\s+([,.;:!?])/g, "$1")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function fallbackFormatMomentPhrase(world) {
    const w = world || {};
    const custom = fallbackMomentSanitize(w.customNote || "").replace(/[.!?]+$/, "").trim();
    // v47 T1-S2 (spec r3): full mirror of skeleton-key.js formatMomentPhrase (T1-S1), same branches and
    // strings for every input, including the activity switch, bare-place branch and all tod branches.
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

  function fallbackPickTheme(lang, sessionSeed) {
    const tdb = (root && root.LS_THEMES_DB) || (typeof globalThis !== "undefined" && globalThis.LS_THEMES_DB) || null;
    const allThemes = (tdb && Array.isArray(tdb.THEMES) && tdb.THEMES.length) ? tdb.THEMES : FALLBACK_SCENES;
    const theme = allThemes[Math.abs(Number(sessionSeed) || 0) % allThemes.length];
    const pack = tdb && tdb.PACKS && tdb.PACKS[lang] && tdb.PACKS[lang][theme.id] ? tdb.PACKS[lang][theme.id] : null;
    return { theme, pack };
  }

  function fallbackPickChunks(opts) {
    const { lang = "es-AR", themePack = null, maxChunks = 3 } = opts || {};
    const raw = (themePack && Array.isArray(themePack.chunks) && themePack.chunks.length)
      ? themePack.chunks
      : [{ p: "Hello", m: "hello", role: "greet", line: "Hello." }, { p: "Coffee", m: "coffee", role: "order", line: "Coffee." }];
    const picked = raw.slice(0, Math.max(1, Number(maxChunks) || 3)).map((c) => ({
      p: String(c.p || "").trim(),
      m: fallbackSanitizeEnglish(c.m || "everyday phrase"),
      role: c.role || "phrase",
      line: String(c.line || c.p || "").trim(),
      lang,
      source: "fresh",
    }));
    return { picked, skippedKnownCount: 0, reinforcedCount: 0, freshCount: picked.length };
  }

  function fallbackCompileBeat(cfg) {
    const c = cfg || {};
    const lang = c.lang || "es-AR";
    const startIdx = Math.max(0, Math.min(6, Number(c.startIdx) || 0));
    const goalIdx = Math.max(startIdx, Math.min(6, Number(c.goalIdx) || startIdx));
    const beatNum = Math.max(0, Number(c.beatNum) || 0);
    const seed = Number.isFinite(Number(c.sessionSeed)) ? Number(c.sessionSeed) : 1;
    const world = c.worldContext || { dayName: "today", timeOfDay: "morning", activity: "auto", customNote: "" };
    const { theme, pack } = fallbackPickTheme(lang, seed + beatNum);
    const picked = fallbackPickChunks({ lang, themePack: pack, maxChunks: 2 }).picked;
    const momentClause = fallbackFormatMomentPhrase(world);
    const day = fallbackSanitizeEnglish(world.dayName || "today");
    const tod = fallbackSanitizeEnglish(world.timeOfDay || "morning");
    const turns = [];
    if (beatNum === 0) {
      turns.push({ lang, say: picked[0] ? `${picked[0].p}.` : "Hola.", pauseAfter: 450 });
      // v48 CEO fix (defect 2): live speech from the first word, not "I just got the kettle going over here on a ...".
      turns.push({ lang: "en", say: `Okay, ${day} ${tod}, and the kettle's going, ${momentClause}.` });
    } else {
      turns.push({ lang: "en", say: "Okay, keys in hand, and I'm stepping outside for a minute." });
    }
    for (const ch of picked) {
      // v48 CEO fix (defect 1): no "... around here people say:" fill-in cue before the phrase.
      turns.push({ lang: "en", say: `Oh, ${ch.m}, right here.` });
      turns.push({ lang, say: `${ch.p}.`, slow: true, pauseAfter: 750 });
    }
    const openThread = "Actually wait, let me walk down to the corner bakery before the line gets long.";
    turns.push({ lang: "en", say: openThread });
    const spans = turns.map((t) => {
      const opts = {};
      if (t.slow) opts.slow = true;
      if (t.pauseAfter) opts.pauseAfter = t.pauseAfter;
      if (t.thinkBefore) opts.thinkBefore = t.thinkBefore;
      return Object.keys(opts).length ? [t.lang, t.say, opts] : [t.lang, t.say];
    });
    const chunks = picked.map((ch) => ({ p: ch.p, m: ch.m, lang, kind: "new" }));
    return {
      schema: "skeleton-key/v2",
      id: `beat-${lang}-b${startIdx}-${beatNum}-${Math.abs(seed) % 10000}`,
      beatNum,
      themeId: theme.id,
      themeLabel: theme.title,
      themeWhy: `Hanging out around ${theme.title}.`,
      lang,
      bandProf: startIdx,
      goalProf: goalIdx,
      isCompanion: true,
      isScaffold: true,
      isSimpler: Boolean(c.simplerFromBeat),
      title: theme.title,
      subtitle: fallbackSanitizeEnglish(world.customNote || world.timeOfDay || "morning"),
      focus: chunks.map((x) => x.p).join(" · "),
      vocab: chunks.map((x) => x.p).join(" · "),
      chunks,
      narratorUpdate: {
        city: "town",
        area: "the neighborhood",
        currentScene: "kitchen-kettle",
        activity: "making coffee in the kitchen",
        openThread,
        nextSceneId: "bakery-walk",
      },
      openerGreeting: beatNum === 0 ? (picked[0] ? `${picked[0].p}.` : "Hola.") : "",
      openerKnown: [],
      turns,
      spans,
      lastThought: spans.slice(-2).map((s) => s[1]).join(" "),
    };
  }

  // ════════════════════════════════════════════════════════════════════════
  // PUBLIC DELEGATING API (100% BACKWARDS COMPATIBLE WITH LS_SCAFFOLD_ENGINE)
  // ════════════════════════════════════════════════════════════════════════

  function normPhraseKey(str) {
    const sk = getSkeletonKey();
    return sk && typeof sk.normKey === "function" ? sk.normKey(str) : fallbackNormPhraseKey(str);
  }

  function formatMomentPhrase(world) {
    const sk = getSkeletonKey();
    return sk && typeof sk.formatMomentPhrase === "function" ? sk.formatMomentPhrase(world) : fallbackFormatMomentPhrase(world);
  }

  function pickThemeForSession(lang, sessionSeed, recentThemeIds, heardConcepts, worldContext, userFile) {
    const sk = getSkeletonKey();
    if (sk && typeof sk.pickThemeForSession === "function") {
      return sk.pickThemeForSession(lang, sessionSeed, recentThemeIds, heardConcepts, worldContext, userFile);
    }
    return fallbackPickTheme(lang, sessionSeed);
  }

  function pickChunksForUser(opts) {
    const sk = getSkeletonKey();
    if (sk && typeof sk.pickChunksForUser === "function") {
      return sk.pickChunksForUser(opts);
    }
    return fallbackPickChunks(opts);
  }

  function pickKnownOpenerPhrases(heardConcepts, lang, seed = 0, beatNum = 0, maxCount = 3, userFile = null, recentOpeners = null) {
    const sk = getSkeletonKey();
    if (sk && typeof sk.pickKnownOpenerPhrases === "function") {
      return sk.pickKnownOpenerPhrases(heardConcepts, lang, seed, beatNum, maxCount, userFile, recentOpeners);
    }
    return [];
  }

  function compileCompanionBeat(cfg) {
    const sk = getSkeletonKey();
    if (sk && typeof sk.composeEyesFreeTurn === "function") {
      return sk.composeEyesFreeTurn(cfg);
    }
    return fallbackCompileBeat(cfg);
  }

  // Thin backwards-compatible wrapper if anything still calls compileChapter / compileLesson
  function compileChapter(opts) {
    const cfg = opts || {};
    const beat0 = compileCompanionBeat({ ...cfg, beatNum: 0 });
    if (beat0.requiresLiveAi) return beat0;
    // rubric #13/#14: thread the carried scene/time state so beats 1-2 continue beat 0's scene (no teleport).
    const beat1 = compileCompanionBeat({ ...cfg, beatNum: 1, excludePhrases: beat0.chunks.map((c) => c.p), ...(beat0.carryState ? { carryState: beat0.carryState } : {}) });
    const beat2 = compileCompanionBeat({ ...cfg, beatNum: 2, excludePhrases: [...beat0.chunks, ...beat1.chunks].map((c) => c.p), ...(beat1.carryState ? { carryState: beat1.carryState } : {}) });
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
      isSkeletonKey: Boolean(beat0.isSkeletonKey),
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

  const initialSk = getSkeletonKey();
  const api = {
    compileCompanionBeat,
    compileChapter,
    compileLesson: compileChapter,
    pickChunksForUser,
    pickThemeForSession,
    pickKnownOpenerPhrases,
    formatMomentPhrase,
    normPhraseKey,
    SCENES: (initialSk && Array.isArray(initialSk.SCENES)) ? initialSk.SCENES : FALLBACK_SCENES,
  };

  if (root && typeof root === "object") root.LS_SCAFFOLD_ENGINE = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
