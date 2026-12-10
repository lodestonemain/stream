// story-anchor-narrator.js — NARRATOR-FORM opening line (branch
// app-anchor-narrator-opening, off app-anchor-opener-rebalance @04a4b02b).
//
// Why (Ryan ear verdict on v44, Dec 7 2026, 0/100): "v44 still has the
// you're-doing-xyz pattern". Every beat opened with a second-person action
// line ("You're getting a haircut…", "Still at the bakery, you wait…") that
// cast the LISTENER as the actor in a mundane scene. The listener is the
// audience, not the protagonist.
//
// What this module changes: ONLY the spoken surface of the engine line.
// Beats now open with scene + character narration: an engine-picked lead
// character (third person, by name) or an impersonal scene-setter.
//
// What it does NOT change (anchoring machinery reused as-is from the pinned
// story-anchor-a1.js, which stays byte-identical apart from its ?v= import query):
//   - place + cast: A.sceneFrame / A.initSceneState (engine-set);
//   - which action is next: A.allowedNextActions (a1.2 anti-rewind order);
//   - completedActions: A.extractBeatState records `anchor.action`, which is
//     still the CANONICAL engine clause ("hanging up your jacket…"), so
//     actionKey / sameAction compare exactly what they compared before
//     ("you"/"your" are ACTION_STOP words; the lead's name never enters a key);
//   - grounding: the check matches L2 term ids in the model passage; the
//     engine line only feeds its echo filter (stemText). Place / cast / prop
//     nouns are kept verbatim, so the same terms are echoed.
// The lead character is new engine state: chosen deterministically from
// (language, frame, seed) and stored in the app record, like the frame.
import * as A from "./story-anchor-a1.js?v=53"; // v49 C-1: same URL as story-anchor-app.js, so one module instance (verify Check #41(g))
import { OPENING_CITY_BY_LANG, TIME_CUE_RE } from "./voice16-prompt-v169.js?v=53"; // v49 C-1

export const NARRATOR_VERSION = "anchor-narrator-n1";

// ── lead characters ───────────────────────────────────────────────────────
// Local first names for the three canned cities, plain English-TTS-safe
// spellings, none ending in "s" (clean possessive), none equal to a pool
// area word, never equal to that language's narrator persona name
// (narrator-world.js; v45 G21 P1-1), never a verify.mjs Check #16 banned
// placeholder name (v45 G21 P2-4). Other languages (typed topics only) use
// the default list.
export const LEADS_BY_LANG = Object.freeze({
  "es-AR": [{ name: "Martina", g: "f" }, { name: "Mateo", g: "m" }, { name: "Camila", g: "f" }, { name: "Bruno", g: "m" }, { name: "Julieta", g: "f" }, { name: "Diego", g: "m" }],
  "zh-CN": [{ name: "Mei", g: "f" }, { name: "Wei", g: "m" }, { name: "Fang", g: "f" }, { name: "Hao", g: "m" }, { name: "Yan", g: "f" }, { name: "Jun", g: "m" }],
  "sv-SE": [{ name: "Elsa", g: "f" }, { name: "Johan", g: "m" }, { name: "Maja", g: "f" }, { name: "Erik", g: "m" }, { name: "Ingrid", g: "f" }, { name: "Oskar", g: "m" }],
  default: [{ name: "Nora", g: "f" }, { name: "Owen", g: "m" }, { name: "Tessa", g: "f" }, { name: "Paul", g: "m" }],
});
const PRON = {
  f: { subj: "she", obj: "her", poss: "her", refl: "herself", abs: "hers" },
  m: { subj: "he", obj: "him", poss: "his", refl: "himself", abs: "his" },
};
export function pronounsOf(lead) { return PRON[(lead && lead.g) === "m" ? "m" : "f"]; }

function hashSeed(str) {
  let h = 2166136261;
  for (const ch of String(str)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return h;
}
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const plain = (s) => String(s || "").replace(/[⟪⟫]/g, "");
const wordCount = (s) => plain(s).split(/\s+/).filter(Boolean).length;

/** Every engine text a frame can speak (to keep "her"/"his" unambiguous). */
function frameTexts(frame, groundTable) {
  const g = groundTable && groundTable.frames && frame ? groundTable.frames[frame.id] : null;
  return [frame && frame.setting, frame && frame.place, frame && frame.placeShort,
    ...((frame && frame.actions) || []), ...((frame && frame.cast) || []), ...((g && g.contActions) || [])].filter(Boolean);
}

/**
 * Engine-picked lead for a scene. Deterministic by (lang, frame id, seed).
 * If the frame's own text already uses "her" (e.g. "helping your neighbor
 * hang a mirror in her living room") the lead is male, and vice versa, so a
 * converted pronoun never points at two people.
 */
export function leadGenderNeed(frame, groundTable = null) {
  const texts = frameTexts(frame, groundTable).join(" ");
  const hasF = /\b(she|her|hers|herself)\b/i.test(texts);
  const hasM = /\b(he|him|his|himself)\b/i.test(texts);
  return hasF && !hasM ? "m" : (hasM && !hasF ? "f" : null);
}
export function pickLead({ forLang = "es-AR", frame = null, seed = 0, groundTable = null } = {}) {
  const pool = LEADS_BY_LANG[forLang] || LEADS_BY_LANG.default;
  const need = leadGenderNeed(frame, groundTable);
  const cands = need ? pool.filter((l) => l.g === need) : pool;
  const l = cands[hashSeed(`${seed}:${frame && frame.id}:lead`) % cands.length];
  return { name: l.name, g: l.g };
}

// ── second person -> third person (closed engine corpus) ──────────────────
// The engine corpus is closed (SCENE_FRAMES actions + places + cast, canned
// pool settings, ground-table placeShort + contActions, ADVANCE_ACTIONS);
// narrator-test.mjs converts every entry and asserts no "you"/"your" is
// left. Rules: subject "you" -> the lead (name on first mention in the line,
// pronoun after) and the next verb takes 3rd-person -s; object "you" ->
// name / him / her; "your" -> Name's / his / her. Bare verbs coordinated
// with a subject "you" ("…and fumble the third") take -s too; the list is
// explicit so nouns ("your name and phone number") are never conjugated.
const LEAD_MARK = "\u0001"; // template placeholder: the lead as sentence subject
const SUBJ_PREV = new Set(["", "and", "as", "while", "when", "then", "until", "so", "but", "because", "before", "after", "if", "once"]);
const AND_VERBS = new Set(["start", "lift", "peer", "fumble", "feel", "look", "check", "turn", "push", "pull", "wait", "watch", "smile", "nod", "laugh", "shrug", "step", "sit", "stand"]);
const IRREG_3S = { be: "is", have: "has", do: "does", go: "goes", are: "is" };
export function thirdSing(v) {
  const w = String(v || "");
  const lw = w.toLowerCase();
  if (IRREG_3S[lw]) return IRREG_3S[lw];
  if (/(s|sh|ch|x|z|o)$/.test(lw)) return `${w}es`;
  if (/[^aeiou]y$/.test(lw)) return `${w.slice(0, -1)}ies`;
  return `${w}s`;
}

/**
 * Render an engine text (template or clause) in the third person about
 * `lead`. ctx.named carries "the lead's name was already said in this line"
 * across calls; LEAD_MARK always speaks the lead as a subject.
 */
export function narrate(text, lead, ctx = { named: false }) {
  const P = pronounsOf(lead);
  const name = `⟪${lead.name}⟫`;
  const toks = String(text).match(/⟪[^⟫]*⟫|\u0001|[A-Za-z']+|[^A-Za-z'⟪\u0001]+/g) || [];
  const out = [];
  let prevWord = "";        // last word token (lowercased), "" at start / after , . : ;
  let conjNext = false;     // the next word is the verb of a subject "you"
  let youClause = false;    // inside a clause whose subject is the lead
  let sentenceStart = !ctx.mid; // ctx.mid: a fragment spliced into a sentence
  const subj = () => { const s = ctx.named ? P.subj : name; ctx.named = true; return s; };
  const obj = () => { const s = ctx.named ? P.obj : name; ctx.named = true; return s; };
  const poss = () => { const s = ctx.named ? P.poss : `${name}'s`; ctx.named = true; return s; };
  for (const t of toks) {
    if (t === LEAD_MARK) {
      out.push(sentenceStart ? cap(subj()) : subj());
      youClause = true; prevWord = "\u0001"; sentenceStart = false;
      continue;
    }
    if (!/^[A-Za-z']+$/.test(t)) {
      out.push(t);
      if (/[,.;:!?]/.test(t)) { prevWord = ""; youClause = false; conjNext = false; }
      if (/[.!?]/.test(t)) sentenceStart = true;
      continue;
    }
    const lw = t.toLowerCase();
    let w = t;
    if (lw === "you're") {
      w = `${subj()} is`; youClause = true;
    } else if (lw === "yourself") {
      w = P.refl;
    } else if (lw === "yours") {
      w = ctx.named ? P.abs : `${name}'s`; ctx.named = true;
    } else if (lw === "your") {
      w = poss();
    } else if (lw === "you") {
      if (SUBJ_PREV.has(prevWord)) { w = subj(); conjNext = true; youClause = true; } else w = obj();
    } else if (conjNext) {
      if (!/ly$/.test(lw)) { w = thirdSing(t); conjNext = false; }
    } else if (youClause && prevWord === "and" && AND_VERBS.has(lw)) {
      w = thirdSing(t);
    }
    out.push(sentenceStart ? cap(w) : w);
    sentenceStart = false;
    prevWord = lw;
  }
  return out.join("");
}

/** One engine action clause rendered on its own (for prompt notes / tests). */
export function renderAction(action, lead, { named = true } = {}) {
  return plain(narrate(String(action || ""), lead, { named, mid: true }));
}

// ── line shapes ───────────────────────────────────────────────────────────
// "\u0001" = the lead as subject. {p} place, {a} action clause (canonical,
// second person; narrate() renders it), {t} time phrase, {c} city.
// Fresh opens and pivots are SCENE-FIRST or CHARACTER-FIRST; no shape ever
// addresses the listener as the one acting.
const L = LEAD_MARK;
const FRESH_SHAPES = [
  ({ a, p, t }) => `${cap(p)}${t ? `, ${t}` : ""}. ${L} is ${a}.`,                    // scene-setter, then the lead
  ({ a, p, t }) => `At ${p}${t ? ` ${t}` : ""}, ${L} is ${a}.`,
  ({ a, p, t }) => (t ? `${cap(t)} at ${p}, ${L} is ${a}.` : null),
  ({ a, p }) => `Meet ${L}, ${a} at ${p}.`,
  ({ a, p, t }) => `This is ${p}${t ? `, ${t}` : ""}, and ${L} is ${a}.`,
  ({ a, p }) => `Over at ${p}, ${L} is ${a}.`,
];
const PIVOT_SHAPES = [
  ({ a, p }) => `Later, at ${p}, ${L} is ${a}.`,
  ({ a, p }) => `The scene moves to ${p}, where ${L} is ${a}.`,
  ({ a, p }) => `${cap(p)}, a little later. ${L} is ${a}.`,
  ({ a, p }) => `Next we find ${L} at ${p}, ${a}.`,
  ({ a, p }) => `A bit later, ${L} is at ${p}, ${a}.`,
  ({ a, p }) => `At ${p}, ${L} is ${a}.`, // v45 G21 P2-3: shortest pivot form (puppy / bike-chain fit 8-18)
];
// Canned: the pool setting carries action + place ("getting a haircut before
// a wedding at a barbershop in Recoleta"); {ap}/{pp} = the setting split at
// its place phrase when the ground table's placeShort is found in it.
// Rotation is scene-first or introduces the lead to the audience; the bare
// "<Name> is <setting>." (closest to the rejected v44 form) is NOT in the
// rotation and is only reached if no rotating shape fits the word caps.
const CANNED_SHAPES = [
  ({ ap, pp, t }) => (ap && pp ? `${cap(pp)}${t ? `, ${t}` : ""}. ${L} is ${ap}.` : null),
  // v48 (CEO verdict Dec 9, defect 2): the two city scene-setters ("Somewhere in <city>, …",
  // "Tonight in <city>, …") read as essay boilerplate; both slots now open in the live moment.
  ({ s }) => `Right now, ${L} is ${s}.`,
  ({ ap, pp, t }) => (ap && pp ? `${cap(pp)}${t ? `, ${t}` : ""}. ${L} is ${ap}.` : null),
  ({ s }) => `Meet ${L}, ${s}.`,
  ({ ap, pp, t }) => (ap && pp ? `Over at ${pp}${t ? ` ${t}` : ""}, ${L} is ${ap}.` : null),
  ({ ap, pp, t }) => (ap && pp ? `${t ? cap(t) : "Right now"}, at ${pp}, ${L} is ${ap}.` : null),
];
const CANNED_LAST_RESORT = ({ s, t }) => `${L} is ${s}${t ? `, ${t}` : ""}.`;
// Continuation shapes keep a1.1's slots and indices (S0..S5), so the
// lastShapeIdx / S3-S4 skip rules mean the same thing; the action clause is
// rendered in the third person, so the line is scene narration.
export const NARR_CONT_SHAPES = [
  ({ place, action }) => (place ? `Still at ${place}, ${action}.` : null),
  ({ place, action }) => (place ? `At ${place}, ${action}.` : null),
  // v48 (CEO defect 2): live-call lead-in, so the line never opens on a bare name ("Yan leans back…").
  // (the comma matters: narrate() reads "you" as the subject, and conjugates, only after a clause break)
  ({ place, action }) => (place ? `And now, ${action}, right there at ${place}.` : null),
  ({ cast, action }) => (cast ? `${cap(cast)} is still close by, and ${action}.` : null),
  ({ carry, action }) => (carry ? `The ${carry} is still there, and ${action}.` : null),
  ({ place, action }) => (place ? `A moment later at ${place}, ${action}.` : null),
];
const CONT_MIN_WORDS = 8, CONT_MAX_WORDS = 16, CONT_MAX_CHARS = 120;

const TIME_PHRASE = {
  "early morning": "early this morning", morning: "this morning", midday: "around midday",
  afternoon: "this afternoon", "late afternoon": "late this afternoon",
  evening: "this evening", night: "tonight",
};
const GREETING_RX = /\b(hi|hello|hey|welcome|good (morning|afternoon|evening)|hola|hej|你好)\b/i;
function timePhrase(world, directive, frame = null) {
  if (directive && TIME_CUE_RE.test(directive)) return "";
  // v45 (G17 P2-1 / G21): "buying greens and tofu for dinner" + "this morning"
  // contradicts itself; a frame whose own text carries a time/meal cue gets no
  // time phrase. story-anchor-a1.js (pinned) is not touched.
  if (frame && TIME_CUE_RE.test(plain(frame.setting || frame.action || ""))) return "";
  const t = world && world.timeOfDay ? String(world.timeOfDay).toLowerCase() : "";
  return TIME_PHRASE[t] || "";
}
/**
 * Split a canned setting into action + place phrase: { ap, pp } or {}.
 * "getting a haircut before a wedding at a barbershop in Recoleta" ->
 * { ap: "getting a haircut before a wedding", pp: "a barbershop in Recoleta" }.
 * The place phrase must start like a place (article / "your" / a Name) and
 * carry no purpose clause or third-party pronoun; otherwise no split.
 */
export function splitSetting(setting) {
  const s = plain(setting);
  for (const prep of ["at", "from", "on", "in"]) {
    const re = new RegExp(`\\s${prep}\\s`, "g");
    let m;
    while ((m = re.exec(s))) {
      const ap = s.slice(0, m.index), pp = s.slice(m.index + m[0].length);
      if (wordCount(ap) < 2 || wordCount(pp) < 2) continue;
      if (!/^(a|an|the|your)\s|^[A-ZÁÉÍÓÚÑÅÄÖ]/.test(pp)) continue;
      if (/\b(before|after|while|for|to|her|his|she|he)\b/i.test(pp)) continue;
      return { ap, pp };
    }
  }
  return {};
}
/**
 * A place as the narrator says it. A leading "your" becomes "the" ("your
 * building's stairwell" -> "the building's stairwell"), except before a
 * person ("your grandparents' kitchen", "your friend's flat"), which keeps
 * the lead as owner: narrate() renders it "Maja's grandparents' kitchen" /
 * "her grandparents' kitchen".
 */
/**
 * v48 (CEO defect 2): a place on RE-MENTION (continuation beats), the way a speaker says it once the
 * scene is set — the trailing city/area tail goes and "a" becomes "the":
 * "the tram stop under a grey ⟪Stockholm⟫ sky" -> "the tram stop"; "a café in ⟪San Cristóbal⟫" -> "the café".
 * Places without a bracketed-name tail are unchanged.
 */
export function reMentionPlace(place) {
  const s = String(place || "");
  const cut = s.replace(/\s+(?:in|under|near|outside|across|by)\s+(?:(?!\s(?:in|under|near|outside|across|by)\s).)*⟪[^⟫]+⟫[^,]*$/u, "");
  if (cut === s || wordCount(plain(cut)) < 2) return s;
  return cut.replace(/^(a|an)\s+/i, (m) => (m[0] === "A" ? "The " : "the "));
}
export function spokenPlace(place) {
  const s = String(place || "");
  if (!/^your\s/i.test(s)) return s;
  if (/^your\s+(?:[a-z]+\s+)?(?:grandparents|grandmother|grandfather|parents|mother|father|sister|brother|friend|friends|neighbor|neighbors|cousin|aunt|uncle)(?:'s|s'|')/i.test(s)) return s;
  return s.replace(/^your\s/i, (m) => (m[0] === "Y" ? "The " : "the "));
}

/** ⟪ ⟫ around local names (area, city, Capitalized runs of the setting). */
function bracketNames(text, names) {
  let out = text;
  for (const n of [...new Set(names.filter(Boolean))].sort((a, b) => b.length - a.length)) {
    out = out.replace(new RegExp(`(?<![⟪\\w])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w⟫])`), `⟪${n}⟫`);
  }
  return out;
}

/**
 * Narrator-form stem for fresh_open / pivot. Same contract as A.buildStem
 * (8-18 words, English, no greeting, zero target words, ends with "."),
 * plus: never second person. Returns { text, action } where `action` is the
 * canonical engine clause the line speaks (the canned setting for canned
 * frames), recorded into completedActions exactly as a1.2 records it.
 */
export function buildNarratorStem({ mode = "fresh_open", frame, lead, world = null, directive = "", seed = 0, salt = "", targetWords = [], city = "" }) {
  const t = mode === "fresh_open" ? timePhrase(world, directive, frame) : "";
  const shapes = frame.canned ? CANNED_SHAPES : (mode === "fresh_open" ? FRESH_SHAPES : PIVOT_SHAPES);
  const start = hashSeed(`${seed}:${salt}:${mode}:narr`) % shapes.length;
  const actions = frame.canned ? [frame.setting || frame.place] : [frame.action, ...(frame.actions || []).filter((x) => x !== frame.action)];
  const split = frame.canned ? splitSetting(frame.setting) : {};
  const c = frame.canned ? (frame.city || "") : "";
  const cands = [];
  for (const act of actions) {
    const order = shapes.map((_, i) => shapes[(start + i) % shapes.length]);
    if (frame.canned) order.push(CANNED_LAST_RESORT);
    for (const shape of order) {
      for (const tt of [t, ""]) {
        const tpl = frame.canned
          ? shape({ s: plain(act), ap: split.ap, pp: split.pp && spokenPlace(split.pp), t: tt, c }) // v45 G21 P2-2: one left-to-right narrate() pass per line
          : shape({ a: act, p: spokenPlace(frame.place), t: tt });
        if (tpl) cands.push({ text: narrate(tpl, lead, { named: false }), action: act });
      }
    }
  }
  const ok = (s) => {
    const n = wordCount(s);
    return n >= 8 && n <= 18 && !GREETING_RX.test(s) && !A.stemHasTargetWord(plain(s), targetWords) && !hasSecondPerson(s);
  };
  const pick = cands.find((x) => ok(x.text)) || cands.find((x) => wordCount(x.text) <= 18) || cands[0];
  const names = frame.canned
    ? [frame.areaName, c, ...(plain(frame.setting || frame.place).match(/[A-ZÁÉÍÓÚÑÅÄÖ][\wáéíóúñåäö]+(?:\s+(?:de\s+)?[A-ZÁÉÍÓÚÑÅÄÖ][\wáéíóúñåäö]+)*/g) || [])]
    : [];
  return { text: bracketNames(pick.text, names), action: pick.action };
}

/** true when a line still speaks to / about the listener as an actor. */
export function hasSecondPerson(s) {
  return /\b(you|you're|your|yours|yourself|you've|you'll|you'd)\b/i.test(plain(s));
}

function groundFrame(groundTable, frameId) {
  return (groundTable && groundTable.frames && groundTable.frames[frameId]) || null;
}
const placeCore = (s) => plain(s).replace(/^(your|the|a|an)\s+/i, "");
const mentions = (text, what) => !!what && new RegExp(`\\b${placeCore(what).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(plain(text));

/**
 * Narrator-form continuation line. Action choice is A.allowedNextActions
 * (a1.2 anti-rewind, unchanged): the first allowed action that fits a shape
 * wins, never a completed one, never an earlier step. Same result fields as
 * A.buildContinuationStem; `action` stays the canonical clause.
 */
export function buildNarratorContinuation({ frame, lead, groundTable = null, sceneState = null, seed = 0, salt = "", targetWords = [] } = {}) {
  const g = groundFrame(groundTable, frame && frame.id);
  const st = sceneState || A.initSceneState({ frame, groundTable });
  const place = reMentionPlace(spokenPlace(st.placeShort || (g && g.placeShort) || (frame && (frame.placeShort || frame.place)) || ""));
  const cast = (st.cast && st.cast[0]) || ((frame && frame.cast) || [])[0] || "";
  const cands = A.allowedNextActions({ frame, groundTable, sceneState: st, seed, salt });
  const carryTerm = st.carryTermId && g ? (g.terms || []).find((t) => t.id === st.carryTermId) : null;
  const carry = carryTerm && Array.isArray(carryTerm.en) && carryTerm.en[0] ? String(carryTerm.en[0]).replace(/\*/g, "").trim() : "";
  // place / cast as the line speaks them ("your balcony" -> "Mei's balcony"
  // on first mention, "her balcony" after).
  // The whole line is rendered in one left-to-right pass, so an owned place
  // names the lead first ("at Maja's grandparents' kitchen, her grandmother…")
  // and never says "her" before the name.
  const placeSaid = place;
  const spoken = (x) => [false, true].map((named) => placeCore(narrate(x, lead, { named, mid: true })).toLowerCase());
  const placeForms = placeSaid ? spoken(placeSaid) : [];
  const castSurf = [cast, ...(st.cast || [])].filter(Boolean).flatMap(spoken);
  const ok = (s) => {
    if (!s) return false;
    const w = wordCount(s);
    const low = plain(s).toLowerCase();
    return w >= CONT_MIN_WORDS && w <= CONT_MAX_WORDS && plain(s).length <= CONT_MAX_CHARS
      && (placeForms.some((p) => p && low.includes(p)) || castSurf.some((c) => c && new RegExp(`\\b${c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(low)))
      && !A.stemHasTargetWord(plain(s), targetWords) && !GREETING_RX.test(s) && /\.$/.test(s)
      && !/[⟦⟧]/.test(s) && !/[一-鿿]/.test(s) && !hasSecondPerson(s);
  };
  const result = (c, text, shapeIdx, extra = {}) => ({
    text, shapeIdx, actionIdx: c ? c.idx : null, advanceIdx: c ? c.adv : null,
    action: c ? c.action : null, step: c && c.kind === "step" ? c.idx : null,
    carryTermId: carry && !extra.fallback ? st.carryTermId : null, ...(extra.fallback ? { fallback: true } : {}),
  });
  const render = (tpl) => (tpl ? narrate(tpl, lead, { named: false }) : null);
  const start = hashSeed(`${seed}:${salt}:cont`) % NARR_CONT_SHAPES.length;
  for (const c of cands) {
    for (let i = 0; i < NARR_CONT_SHAPES.length; i++) {
      const shapeIdx = (start + i) % NARR_CONT_SHAPES.length;
      if (shapeIdx === st.lastShapeIdx) continue;
      if (shapeIdx === 3 && mentions(c.action, cast)) continue;
      if (shapeIdx === 4 && carry && mentions(c.action, carry)) continue;
      const text = render(NARR_CONT_SHAPES[shapeIdx]({ place: placeSaid, cast, carry, action: c.action }));
      if (ok(text)) return result(c, text, shapeIdx);
    }
  }
  const s0 = (a) => render(NARR_CONT_SHAPES[0]({ place: placeSaid || "the same spot", action: a }));
  const c = cands.slice().sort((x, y) => wordCount(s0(x.action)) - wordCount(s0(y.action)))[0] || null;
  if (c && wordCount(s0(c.action)) <= CONT_MAX_WORDS) return result(c, s0(c.action), 0, { fallback: true });
  return result(null, s0("the moment keeps moving"), 0, { fallback: true });
}

function holderKey(h) {
  if (!h) return "";
  return `${String(h.place || "").toLowerCase()}|${(h.cast || []).map((c) => String(c).toLowerCase()).join(",")}`;
}

/**
 * Narrator-form twin of A.buildContinueFrom: same inputs + `lead`, same
 * return shape ({ kind: "stem"|"contStem", text, place, cast, sceneIntent,
 * frameId, action, … }) plus { lead, form: "narrator" }.
 */
export function buildNarratorContinueFrom({ mode, currentHolder, prevHolder = null, frame, lead, world = null, directive = "", seed = 0, salt = "", targetWords = [], groundTable = null, sceneState = null, city = "" }) {
  const place = (currentHolder && currentHolder.place) || frame.place;
  const cast = (currentHolder && currentHolder.cast) || frame.cast || [];
  const base = { place, cast, sceneIntent: (currentHolder && currentHolder.sceneIntent) || "", frameId: frame.id, lead, form: "narrator" };
  const same = mode === "continue_thread" && (!prevHolder || holderKey(prevHolder) === holderKey(currentHolder));
  if (same) {
    const c = buildNarratorContinuation({ frame, lead, groundTable, sceneState, seed, salt, targetWords });
    return { kind: "contStem", ...base, ...c };
  }
  const stemMode = mode === "fresh_open" ? "fresh_open" : "pivot";
  const s = buildNarratorStem({ mode: stemMode, frame, lead, world, directive, seed, salt, targetWords, city });
  return { kind: "stem", text: s.text, ...base, action: s.action };
}

export const CITY_BY_LANG = OPENING_CITY_BY_LANG;
