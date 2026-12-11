// story-anchor-app.js — APP PORT of story-anchor-a1.2 (branch app-anchor-port;
// narrator-form line: branch app-anchor-narrator-opening, see LINE_FORMS).
//
// Glue between the lab anchor engine (story-anchor-a1.js, copied verbatim
// from anchor-v3 d93b5dd/0c063ba) and the Live AI beat path in
// argentinian-stream.html (callLiveChapterLlm). The engine is unchanged;
// this file only decides, per beat, which engine call to make and threads
// the engine's sceneState from beat N to beat N+1.
//
// Contract (pure: never mutates its inputs, never reads model text):
//   composeBeatOpening({ prev, forLang, baseTag, directive, openingSeed,
//                        world, targetWords, groundTable, nowMs })
//     -> null when the anchor does not apply (see anchorApplies), else
//        { line, anchor, mode, state, prev }
//   line  = the engine-composed first sentence (⟪ ⟫ name marks removed),
//           spoken as the beat's FIRST span.
//   state = the next stored record; its sceneState already lists this
//           line's action in completedActions (the line is always spoken,
//           so it is completed when composed — a1.2 rule: "whatever the
//           grounding result: the listener heard it").
//
// Continuity (mirrors skeleton-key storyThread lifecycle, e7a9e17 §1.2):
//   no record / >= 4h since last beat / record from another engine or
//   lang / frame no longer resolvable     -> fresh_open (new frame)
//   typed directive != stored directive   -> mid_story_pivot (new frame)
//   same directive, or directive cleared  -> continue_thread (same frame)
//
// [inference] The app has no grounding check (no term-id hits), so every
// beat is committed with groundStatus "UNCHECKED": carryTermId never
// updates and the S4 "The <carried object> is still there" shape is
// therefore never used in the app. Everything else is the a1.2 engine.
import * as A from "./story-anchor-a1.js?v=58"; // v49 C-1: every app module edge carries the release ?v= (verify Check #41(g))
import * as N from "./story-anchor-narrator.js?v=58"; // v45 G19 P2-5: changed-bytes edge carries the release ?v= (verify Check #41)
import { OPENING_CITY_BY_LANG, OPENING_SETTINGS_BY_LANG, pickFreshOpeningSetting } from "./voice16-prompt-v169.js?v=58"; // v49 C-1

export const APP_ANCHOR_VERSION = "app-anchor-port-2-narrator";
export const ENGINE_VERSION = A.ANCHOR_VERSION;
export const SCENE_GAP_MS = 4 * 3600 * 1000;
const RECORD_V = 1;

/** Languages with an engine opening pool (canned, no-directive scenes). */
export const CANNED_LANGS = Object.freeze(Object.keys(OPENING_CITY_BY_LANG));

let groundTableCache = null;
/** Load the ground-term table once (browser: fetch; node: pass the object). */
export async function loadGroundTable(fetchFn, url = new URL("./scene-ground-terms-a1.json", import.meta.url).href) {
  if (groundTableCache) return groundTableCache;
  const res = await fetchFn(url);
  if (!res || !res.ok) throw new Error(`ground table HTTP ${res && res.status}`);
  groundTableCache = await res.json();
  return groundTableCache;
}
export function setGroundTable(table) { groundTableCache = table || null; }
export function getGroundTable() { return groundTableCache; }

function directiveKey(s) {
  return String(s == null ? "" : s).replace(/\s+/g, " ").trim().toLowerCase().slice(0, 80);
}
// Line form (Ryan ear verdict on v44, Dec 7 2026, 0/100: "still has the
// you're-doing-xyz pattern"). "narrator" (default): beats open with scene +
// character narration about an engine-picked lead (story-anchor-narrator.js);
// the listener is the audience. "second-person": the v44 line, kept only so
// the lab can render old vs new side by side. Both forms share the frame,
// cast, allowedNextActions order and completedActions bookkeeping.
export const LINE_FORMS = Object.freeze(["narrator", "second-person"]);
export const DEFAULT_LINE_FORM = "narrator";
const stripMarks = (s) => String(s || "").replace(/[⟪⟫]/g, "").replace(/\s+/g, " ").trim();

/**
 * Does the engine line apply to this beat? The engine writes English lines
 * (any band), so the base language must be English. With no typed
 * directive, the opening comes from a per-city pool that only exists for
 * CANNED_LANGS (es-AR / zh-CN / sv-SE); other languages would get a Buenos
 * Aires opening, so they are skipped rather than mis-placed.
 */
export function anchorApplies({ forLang, baseTag = "en", directive = "" } = {}) {
  if (!/^en(-|$)/i.test(String(baseTag || ""))) return false;
  if (directiveKey(directive)) return true;
  return CANNED_LANGS.includes(String(forLang || ""));
}

function frameFor(rec, forLang, groundTable) {
  return A.sceneFrame({ forLang, directive: rec.directive, openingSeed: rec.openingSeed, salt: rec.salt, groundTable });
}

/** Which continuity mode the next beat takes, given the stored record. */
export function resolveMode({ prev, forLang, directive = "", nowMs = Date.now() } = {}) {
  const d = directiveKey(directive);
  if (!prev || prev.v !== RECORD_V || prev.engine !== ENGINE_VERSION || prev.lang !== forLang || !prev.sceneState) return "fresh_open";
  const age = nowMs - Date.parse(prev.updatedAt || "");
  if (!(age >= 0 && age < SCENE_GAP_MS)) return "fresh_open";
  if (d && d !== prev.directive) return "mid_story_pivot";
  return "continue_thread";
}

// Opener rebalance (Ryan ear verdict on v43, Dec 7 2026): cross-session
// repeat suppression for canned (no-directive) openings. The stored record
// carries openingHistory: the canned pool ids this language has opened with,
// oldest first, at most pool.length - 1 long, carried from record to record
// (any engine version, same language). A canned fresh_open picks only among
// pool entries NOT in the history, so every entry is used once before any
// entry repeats, whatever the session seed. The engine (story-anchor-a1.js,
// unchanged) still resolves the frame from openingSeed alone: sceneFrame()
// takes pool[seed % pool.length] when handed no used list, so the glue hands
// it a seed congruent to the chosen entry's index (same seed -> same frame on
// every later continue_thread beat).
export function openingHistoryOf(prev, forLang) {
  const pool = OPENING_SETTINGS_BY_LANG[forLang];
  if (!pool || !prev || prev.lang !== forLang || !Array.isArray(prev.openingHistory)) return [];
  const ids = new Set(pool.map((p) => p.id));
  return prev.openingHistory.filter((id) => ids.has(id)).slice(-(pool.length - 1));
}
export function cannedSeedFor(forLang, seed, history = []) {
  const pool = OPENING_SETTINGS_BY_LANG[forLang];
  if (!pool) return seed;
  const picked = pickFreshOpeningSetting(forLang, { openingSeed: seed, usedSettings: history });
  const idx = pool.findIndex((p) => p.id === picked.id);
  return seed - (seed % pool.length) + Math.max(0, idx);
}
function pushHistory(history, id, forLang) {
  const pool = OPENING_SETTINGS_BY_LANG[forLang];
  if (!pool || !id) return history;
  return [...history.filter((x) => x !== id), id].slice(-(pool.length - 1));
}

export function composeBeatOpening({
  prev = null, forLang = "es-AR", baseTag = "en", directive = "", openingSeed = 0,
  world = null, targetWords = [], groundTable = groundTableCache, nowMs = Date.now(),
  form = DEFAULT_LINE_FORM, silent = false,
} = {}) {
  if (!anchorApplies({ forLang, baseTag, directive })) return null;
  let mode = resolveMode({ prev, forLang, directive, nowMs });
  const history = openingHistoryOf(prev, forLang);
  let rec;
  let frame = null;
  if (mode === "continue_thread") {
    rec = prev;
    frame = frameFor(rec, forLang, groundTable);
    if (!frame || frame.id !== rec.frameId) mode = "fresh_open"; // table / pool changed under the record
  }
  if (mode !== "continue_thread") {
    const d = directiveKey(directive);
    const raw = Math.abs(Math.floor(Number(openingSeed) || 0)) % 1000003;
    const seed = d ? raw : cannedSeedFor(forLang, raw, history);
    rec = {
      v: RECORD_V, engine: ENGINE_VERSION, lang: forLang, directive: d,
      openingSeed: seed, salt: "app", frameId: null, beatCount: 0,
      updatedAt: null, sceneState: null, lastLine: "", openingHistory: history,
    };
    frame = frameFor(rec, forLang, groundTable);
    rec.frameId = frame.id;
    if (frame.canned) rec.openingHistory = pushHistory(history, frame.id, forLang);
    rec.sceneState = A.initSceneState({ frame, groundTable });
    // A pivot (typed topic changed mid-session) keeps the same lead: "Later,
    // at the basketball court, Martina…" is the same person's story. Only a
    // fresh_open (new session / >= 4h / language switch) introduces someone
    // new, or a pivot into a frame whose own text would make the pronoun
    // ambiguous (N.leadGenderNeed).
    const carried = mode === "mid_story_pivot" && prev && prev.lead && prev.lead.name ? prev.lead : null;
    const need = carried ? N.leadGenderNeed(frame, groundTable) : null;
    rec.lead = carried && (!need || need === carried.g) ? carried : null;
  }
  // v49 alive (CEO Dec 9; G9 #15): the Live AI path speaks no engine line. With silent the engine keeps only
  // the scene record (frame, opening rotation, continuity) that steers the writer, and builds no narrator lead
  // or third-person sentence; lastLine is stored empty. Frame/mode/history resolve exactly as above.
  if (silent) {
    const state = { ...rec, beatCount: (rec.beatCount || 0) + 1, updatedAt: new Date(nowMs).toISOString(), lastLine: "", form: "silent", lead: null };
    return { line: "", anchor: null, mode, state, prev };
  }
  const narrator = form !== "second-person";
  // The lead is engine state like the frame: picked once per scene, carried
  // on continue_thread (a v44 record without one gets the deterministic pick).
  const lead = narrator ? (rec.lead && rec.lead.name ? rec.lead
    : N.pickLead({ forLang, frame, seed: rec.openingSeed, groundTable })) : null;
  const holder = { place: frame.place, cast: frame.cast || [] };
  const beat = (rec.beatCount || 0) + 1;
  const args = {
    mode, currentHolder: holder, prevHolder: mode === "continue_thread" ? holder : null, frame,
    world, directive: rec.directive, seed: rec.openingSeed, salt: `${rec.salt}:b${beat}`,
    targetWords: (targetWords || []).filter(Boolean), groundTable, lang: forLang, sceneState: rec.sceneState,
  };
  const anchor = narrator ? N.buildNarratorContinueFrom({ ...args, lead }) : A.buildContinueFrom(args);
  const sceneState = A.extractBeatState({ groundHits: [], groundStatus: "UNCHECKED", stem: anchor, sceneState: rec.sceneState });
  const line = stripMarks(anchor.text);
  const state = {
    ...rec, beatCount: beat, updatedAt: new Date(nowMs).toISOString(), sceneState, lastLine: line,
    form: narrator ? "narrator" : "second-person", lead: lead || null,
  };
  return { line, anchor, mode, state, prev };
}

/**
 * The beat's spoken/displayed spans with the engine line FIRST. Returns a
 * new array; the input spans are not touched. The line is a plain base-
 * language span, so the single-voice SSML renderer treats it like any
 * other English span (no voice logic involved).
 */
export function prependAnchorLine(spans, line, baseTag = "en") {
  const list = Array.isArray(spans) ? spans : [];
  const text = stripMarks(line);
  if (!text) return list.slice();
  if (list[0] && list[0][1] === text) return list.slice();
  return [[baseTag, text], ...list];
}

/**
 * C-Q13 arm B (#1): the ONE place of an anchored beat, for the prompt (city + area + setting).
 * Canned frames resolve through the opening pool; directive frames carry the city only.
 */
export function anchorPlaceOf(r) {
  if (!r || !r.state) return null;
  const lang = r.state.lang;
  const city = OPENING_CITY_BY_LANG[lang] || "";
  const e = (OPENING_SETTINGS_BY_LANG[lang] || []).find((s) => s.id === r.state.frameId);
  if (e) return { id: e.id, city, area: e.area || "", setting: e.setting || "" };
  return { id: String(r.state.frameId || ""), city, area: "", setting: "" };
}

/** Prompt note for the model: what was just spoken + what is already done. */
export function anchorPromptNote(r) {
  if (!r || !r.line) return "";
  const lead = r.state && r.state.lead && r.state.lead.name ? r.state.lead : null;
  // narrator form: completed actions are listed the way the line said them
  // (third person about the lead), never as "you …".
  const done = ((r.state && r.state.sceneState && r.state.sceneState.completedActions) || [])
    .map((c) => (lead ? N.renderAction(c.text, lead, { named: false }) : stripMarks(c.text))).filter(Boolean).slice(-6);
  const who = lead
    ? ` This scene belongs to ${lead.name}: tell what ${lead.name} and the people around ${N.pronounsOf(lead).obj} do, in the third person, as the storyteller. The listener is your audience, not a character in it: never describe the listener doing things ("you're …", "you pick up …").`
    : "";
  return `ENGINE OPENING LINE (already spoken to the listener as this beat's first sentence, before your turns): "${r.line}"${who} Your turns[] continue straight on from that line: do not repeat or paraphrase it${done.length ? `, and do not redo any action already finished in this scene (${done.join("; ")})` : ""}.`;
}
