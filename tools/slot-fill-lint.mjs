// T2a slot-fill agreement lint (v46 spec r2 §4, H-4). Pure ES module: no I/O, no Date, no randomness.
//
// lintSlotFill(scenes, packs, opts) -> { A: [], B: [], C: [], D: [] }
// Each hit is { id, sceneId, arc, segIdx, lang, key, tail, surface }, where the stable id is
// `${sceneId}/${arc}/${segIdx}/${lang}` and `arc` carries the movement index, e.g. "arcA[1]".
//
// Shared by verify.mjs check 43 and tools/fallback-acceptance.mjs (T2a-C1).

export const LINT_VERSION = "slot-fill-lint-1";

// ── Per-language article tables (G65a P3-1 / G67a §4 note 1) ────────────────────────────────
// Per-language regexes, never one combined alternation: the combined `^(un|una|unos|unas|en|ett)\s`
// matches the Spanish PREPOSITION "en" ("en la mesa") and inflates es-AR class A from 22 to 23.
export const INDEFINITE_ARTICLE = Object.freeze({
  "es-AR": /^(un|una|unos|unas)\s/i,
  "es-MX": /^(un|una|unos|unas)\s/i,
  "es-ES": /^(un|una|unos|unas)\s/i,
  "sv-SE": /^(en|ett)\s/i,
});
export const DEFINITE_ARTICLE = Object.freeze({
  "es-AR": /^(el|la|los|las)\s/i,
  "es-MX": /^(el|la|los|las)\s/i,
  "es-ES": /^(el|la|los|las)\s/i,
  "sv-SE": /^(det|den|de)\s/i,
});

// ── Class rules (H-4) ────────────────────────────────────────────────────────────────────────
export const B_TAIL = /\b(one|last|the|a|an|this|that|my|his|her|their|some)\s*$/i;
export const D_TAIL = /\b(it's|it is|is|are|was)\s*$/i;
export const D_MIN_TOKENS = 3;
// CJK languages have no whitespace tokens; a clause is recognised by a sentence-final verb/aspect
// marker instead (H-4 class D "verb marker per the lang table").
// CALIBRATED STATE: the committed table used by class D is EMPTY (CJK_VERB_MARKER_ACTIVE below), because
// the diagnosis method had no CJK clause rule: with this table active, render-time D on reduced-diag is
// 39/360 instead of the diagnosis's 19/360 (+20 zh-CN beats) and zh-CN/zh-HK/ja-JP/ko-KR gain static D
// hits the diagnosis does not list. The table is kept as a REPORT-ONLY extension ("Dcjk") pending a Neon
// ruling on whether CJK clause-in-slot hits ("and it's [快放晴了]") join class D.
export const CJK_VERB_MARKER_ACTIVE = Object.freeze({});
export const CJK_VERB_MARKER = Object.freeze({
  "zh-CN": /(了|着|过)$/,
  "zh-HK": /(喇|咗|緊|了)$/,
  "ja-JP": /(た|ている|ます|だ)$/,
  "ko-KR": /(요|다)$/,
});

// Class C (FROZEN as C-r1 in spec r3, Neon CTO ruling R5 2026-12-08 20:07). The tail rule is the spec's
// starting rule, unchanged.
export const C_LANGS = Object.freeze(["zh-CN", "ja-JP", "ko-KR"]);
export const C_TAIL = /\b(me|into|through|without|in|lost in|with|for|of)\s*$/i;
// Two slot-scope variants for "English article slot":
//  - "key": the spec r2 literal text: slot key starts with a_ / an_          -> zh-CN C = 15
//  - "gloss": the slot's own English gloss (scene.vocabSpec[key].en) opens with an English
//    determiner (article or possessive), i.e. English grammar puts a determiner in that slot
//                                                                              -> zh-CN C = 28
// "gloss" is rule C-r1, accepted by Neon R5 and FROZEN verbatim in spec r3 (H-4). It widens the slot-scope
// clause, so any later change needs a spec revision. "key" stays available only as the r2-literal probe.
export const C_GLOSS_DETERMINER = /^(a|an|the|my|your|his|her|its|our|their)\s/i;
export const C_SCOPE_DEFAULT = "gloss";

const isCjkNoSpace = (lang) => /^(zh|ja)-/.test(lang);

function joinEn(acc, txt) {
  if (!txt) return acc;
  if (!acc) return txt;
  return /^[,.;:!?]/.test(txt) ? `${acc}${txt}` : `${acc} ${txt}`;
}

/** Every arcA/arcB `w` slot in authoring order, with its in-movement English tail. */
export function walkSlots(scenes) {
  const out = [];
  for (const sc of scenes || []) {
    const introduced = new Set();
    for (const arcName of ["arcA", "arcB"]) {
      const arc = Array.isArray(sc[arcName]) ? sc[arcName] : [];
      arc.forEach((mv, mi) => {
        let tail = "";
        (Array.isArray(mv) ? mv : []).forEach((seg, si) => {
          if (!seg || typeof seg !== "object") return;
          if (seg.en) { tail = joinEn(tail, seg.en); return; }
          if (seg.bonus) {
            // Bonus slots are walked separately (kind "bonus") so render-time hits on them can be
            // traced (T2a-A3); they are NOT part of the 193-slot class A-D audit the diagnosis counted.
            const spec = (sc.vocabSpec && sc.vocabSpec[seg.bonus]) || {};
            out.push({ kind: "bonus", sceneId: sc.id, arc: `${arcName}[${mi}]`, segIdx: si, key: seg.bonus, raw: false, introducedBefore: introduced.has(seg.bonus), tail: joinEn(tail, seg.intro || ""), glossEn: String(spec.en || "") });
            tail = seg.outro || "";
            return;
          }
          if (seg.w) {
            const spec = (sc.vocabSpec && sc.vocabSpec[seg.w]) || {};
            out.push({
              kind: "w",
              sceneId: sc.id,
              arc: `${arcName}[${mi}]`,
              segIdx: si,
              key: seg.w,
              raw: seg.raw === true,
              introducedBefore: introduced.has(seg.w),
              tail,
              glossEn: String(spec.en || ""),
            });
            introduced.add(seg.w);
            tail = "";
          }
        });
      });
    }
  }
  return out;
}

export function hitId(sceneId, arc, segIdx, lang) { return `${sceneId}/${arc}/${segIdx}/${lang}`; }

export function startsWithArticle(lang, surface) {
  const s = String(surface || "");
  const ind = INDEFINITE_ARTICLE[lang];
  const def = DEFINITE_ARTICLE[lang];
  return Boolean((ind && ind.test(s)) || (def && def.test(s)));
}

/** Clause test for class D (also used at render time). `markers` = CJK table (default: calibrated, empty). */
export function isClauseSurface(lang, surface, markers = CJK_VERB_MARKER_ACTIVE) {
  const s = String(surface || "").trim().replace(/[.!?。！？]+$/, "");
  if (!s) return false;
  const marker = markers[lang];
  if (marker) return marker.test(s);
  return s.split(/\s+/).filter(Boolean).length >= D_MIN_TOKENS;
}

/** Render-time B: English span tail + following target span. */
export function isRenderB(lang, enTail, surface) {
  return B_TAIL.test(String(enTail || "")) && startsWithArticle(lang, surface);
}
/** Render-time D: English span tail + following target span. */
export function isRenderD(lang, enTail, surface, markers = CJK_VERB_MARKER_ACTIVE) {
  return D_TAIL.test(String(enTail || "")) && isClauseSurface(lang, surface, markers);
}

export function isCSlot(slot, scope = C_SCOPE_DEFAULT) {
  if (scope === "key") return /^an?_/.test(slot.key);
  return C_GLOSS_DETERMINER.test(slot.glossEn);
}

/**
 * Static lint over all scenes × all packs.
 * opts.cScope: "gloss" (default, proposal C-r1) | "key" (spec r2 literal).
 *
 * Returns the four calibrated classes over the 193 arcA/arcB `w` slots (A, B, C, D), plus two
 * report-only inventories that are NOT part of the diagnosis counts but are listed in the baseline so
 * the T2a-C3 gate still catches growth there:
 *   bonusB / bonusD : B / D rules over the 17 `bonus` slots (tail = in-movement English + bonus intro)
 *   Dcjk            : class D with the CJK verb-marker table switched on (pending Neon ruling)
 */
export function lintSlotFill(scenes, packs, opts = {}) {
  const cScope = opts.cScope || C_SCOPE_DEFAULT;
  const res = { A: [], B: [], C: [], D: [], bonusB: [], bonusD: [], Dcjk: [] };
  const slots = walkSlots(scenes);
  const langs = Object.keys(packs || {}).sort();
  for (const lang of langs) {
    const langPacks = packs[lang] || {};
    for (const s of slots) {
      const pk = langPacks[s.sceneId];
      const surface = pk && pk.w ? pk.w[s.key] : undefined;
      if (typeof surface !== "string" || !surface.trim()) continue;
      const hit = { id: hitId(s.sceneId, s.arc, s.segIdx, lang), sceneId: s.sceneId, arc: s.arc, segIdx: s.segIdx, lang, key: s.key, tail: s.tail.slice(-60), surface };
      if (s.kind === "bonus") {
        if (B_TAIL.test(s.tail) && startsWithArticle(lang, surface)) res.bonusB.push(hit);
        if (D_TAIL.test(s.tail) && isClauseSurface(lang, surface)) res.bonusD.push(hit);
        continue;
      }
      const ind = INDEFINITE_ARTICLE[lang];
      if (s.raw && s.introducedBefore && ind && ind.test(surface)) res.A.push(hit);
      if (B_TAIL.test(s.tail) && startsWithArticle(lang, surface)) res.B.push(hit);
      if (C_LANGS.includes(lang) && isCSlot(s, cScope) && C_TAIL.test(s.tail) && !startsWithArticle(lang, surface)) res.C.push(hit);
      if (D_TAIL.test(s.tail) && isClauseSurface(lang, surface)) res.D.push(hit);
      if (CJK_VERB_MARKER[lang] && D_TAIL.test(s.tail) && isClauseSurface(lang, surface, CJK_VERB_MARKER)) res.Dcjk.push(hit);
    }
  }
  for (const k of Object.keys(res)) res[k].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return res;
}

export const CALIBRATED_CLASSES = Object.freeze(["A", "B", "C", "D"]);
export const REPORT_CLASSES = Object.freeze(["bonusB", "bonusD", "Dcjk"]);

export function countBy(hits, field = "lang") {
  const out = {};
  for (const h of hits) out[h[field]] = (out[h[field]] || 0) + 1;
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => (a < b ? -1 : 1)));
}

/** Positive controls (H-5 / T2a-A2): one synthetic slot per class, each must be detected. */
export function syntheticControls() {
  const scene = {
    id: "__control__",
    tods: ["morning"],
    vocabSpec: { a_cup: { en: "a cup" }, the_rain: { en: "the rain" }, clearing: { en: "clearing up" } },
    arcA: [[
      { en: "I pick up" }, { w: "a_cup" }, { en: "and then I set down" }, { w: "a_cup", raw: true },
      { en: "and give one last" }, { w: "a_cup", raw: true },
    ]],
    arcB: [[
      { en: "lost in" }, { w: "the_rain" }, { en: "and it's" }, { w: "clearing" },
    ]],
  };
  const packs = {
    "es-AR": { __control__: { w: { a_cup: "una taza", the_rain: "la lluvia", clearing: "se está despejando" } } },
    "zh-CN": { __control__: { w: { a_cup: "杯子", the_rain: "雨", clearing: "快放晴了" } } },
  };
  return { scenes: [scene], packs };
}
