// story-anchor-a1.js — ENGINE CONTINUATION ANCHOR (continueFrom).
// anchor-v1 (a1.0) per the Ryan-approved dual-CTO writer ruling (Neon
// thin-serializer spec + Claude-Main ad6eed7); anchor-v2 = story-anchor-a1.1
// per SCRUTINY15 §2 (option b). The ENGINE owns the scene; the model only
// continues from the line the engine hands it, and that line is SPOKEN as
// the beat's first sentence on EVERY beat.
//
//   fresh_open / mid_story_pivot  -> a concrete 1-2 clause situational STEM
//       (~8-18 words, English, zero greeting, zero target words) that locks
//       place + physical action from the currentHolder.  (kind "stem")
//   continue_thread, same holder  -> an ENGINE-COMPOSED continuation line
//       (buildContinuationStem), rebuilt every beat from story state
//       (placeShort / cast + carried object + an unused contAction from
//       scene-ground-terms-a1.json).  (kind "contStem")
//       a1.1: the verbatim-lastTail anchor of a1.0 is REMOVED. No code path
//       uses the model's last sentence as an anchor (CANARY-10: it named the
//       place/cast in 2/49 beats and let drift compound).
//   continue_thread, holder moved -> a stem (treated as an arc pivot).
//       Engine-planned arcs keep one place/cast across holders, so this
//       path is a guard, not the normal case.
//
// Story state between beats (sceneState) is updated ONLY from the
// grounding check's language-independent term-id hits (extractBeatState);
// the engine never parses free L2 text.
//
// "Same holder" = same place + cast (the scene holder), not the same
// slotIndex: engine arcs advance slotIndex every beat inside one scene.
//
// Arc planning is ENGINE-ONLY (the model arc-planner call is removed):
// planAnchoredArc() runs v16.9's deterministic buildEngineArc (the existing
// fallback path) and stamps every holder with the engine's scene frame
// (place + cast). After each beat the engine writes the story state itself
// (engineNarratorUpdate -> SK.commitStoryBeat); the model writes none.
//
// Engine code reused from story-v169 (arc projection / consumption / pivot
// passed CANARY-9): buildEngineArc, pickFreshOpeningSetting and the opening
// pools. None of v16.9's PROMPT slice is used (retired, does not merge).
import {
  buildEngineArc,
  pickFreshOpeningSetting,
  OPENING_CITY_BY_LANG,
  TIME_CUE_RE,
} from "./voice16-prompt-v169.js?v=56";

// a1.2 (anchor-v3): anti-rewind. sceneState.completedActions records every
// action the engine line has already spoken in this thread (the opening
// stem's action + each continuation action); the composer never re-issues
// one and never steps back to an earlier contAction. See "a1.2 anti-rewind".
export const ANCHOR_VERSION = "story-anchor-a1.2";

// Deterministic scene frames for typed directives. place: where the scene
// is locked (<= 48 chars); cast: <= 2 roles; actions: physical present-
// progressive clauses WITHOUT the place (the stem adds it). Matched by the
// longest key contained in the lowercased directive.
export const SCENE_FRAMES = Object.freeze({
  "barber": { place: "the corner barbershop", cast: ["the barber"], actions: ["hanging up your jacket while the barber sweeps the floor", "taking the next seat as the barber shakes out a cape"] },
  "bakery": { place: "the neighborhood bakery", cast: ["the baker"], actions: ["waiting at the glass counter while the baker slides out a tray", "pointing at the rolls as the baker opens a paper bag"] },
  "pharmacy": { place: "the corner pharmacy", cast: ["the pharmacist"], actions: ["handing your prescription across the counter to the pharmacist", "waiting by the counter while the pharmacist checks a shelf"] },
  "babysitter": { place: "your neighbor's living room", cast: ["a small kid"], actions: ["sitting on the rug with a small kid and a box of blocks", "picking up toys while a small kid tugs your sleeve"] },
  "homework": { place: "the kitchen table at home", cast: [], actions: ["opening your notebook next to a cold cup of tea", "sharpening a pencil over a page of homework"] },
  "rehearsal": { place: "the rehearsal room", cast: ["the band"], actions: ["tuning your guitar while the band sets up", "setting up your music stand next to the drummer"] },
  "library book": { place: "the library front desk", cast: ["the librarian"], actions: ["sliding a library book across the desk to the librarian", "digging your library card out while the librarian waits"] },
  "public librar": { place: "the public library reading room", cast: ["the librarian"], actions: ["pulling a chair up to a long wooden table", "carrying a stack of books past the librarian's desk"] },
  "puppy": { place: "the small park by your building", cast: ["your puppy"], actions: ["holding a treat while your puppy sits on the grass", "untangling the leash as your puppy chases a leaf"] },
  "bookshelf": { place: "your living room floor", cast: [], actions: ["kneeling among bookshelf boards and a bag of screws", "holding a side panel steady with one knee"] },
  "surprise party": { place: "your friend's kitchen", cast: ["your friend"], actions: ["writing a guest list on a napkin with your friend", "hiding a bag of balloons while your friend watches the door"] },
  "night bus": { place: "the back seat of the night bus", cast: ["the driver"], actions: ["holding the rail as the night bus pulls away", "wiping the fogged window with your sleeve"] },
  "market stall": { place: "the market stall", cast: ["the stall owner"], actions: ["stacking crates while the stall owner counts change", "picking through a box of tomatoes as the stall owner calls out prices"] },
  "kitchen": { place: "your kitchen by the rainy window", cast: [], actions: ["filling the kettle at the sink", "wiping the counter while rain taps the glass"] },
  "garden": { place: "the back garden", cast: [], actions: ["kneeling in the soil with a trowel in your hand", "dragging the hose between the flower beds"] },
  "bookshop": { place: "a quiet corner of the bookshop", cast: ["the bookseller"], actions: ["pulling a worn paperback off the bottom shelf", "sitting on a step stool with a book open on your knees"] },
  "harbor": { place: "the harbor wall", cast: [], actions: ["leaning on the cold railing as the gulls circle", "watching a fishing boat tie up below you"] },
  "classroom": { place: "the empty classroom", cast: ["the teacher"], actions: ["wiping chalk dust off your desk", "pinning a poster to the board while the teacher stacks chairs"] },
  "cycling": { place: "a busy bike lane downtown", cast: [], actions: ["stopping at a red light, one foot on the curb", "pedaling past a row of parked delivery vans"] },
  "grandparent": { place: "your grandparents' kitchen", cast: ["your grandmother"], actions: ["rolling up your sleeves while your grandmother sets out a big bowl", "cracking eggs into a bowl as your grandmother watches"] },
  "winter cloth": { place: "a clothing shop", cast: ["the shop assistant"], actions: ["pulling on a thick wool coat by the mirror", "trying on gloves while the shop assistant holds your bag"] },
  "pet care": { place: "the vet's waiting room", cast: ["your dog"], actions: ["holding your dog's leash short on a plastic chair", "filling in a form while your dog sniffs the floor"] },
  "instrument": { place: "the music teacher's studio", cast: ["the teacher"], actions: ["opening a violin case on the piano bench", "adjusting the music stand while the teacher tunes up"] },
  "apartment": { place: "an empty rental apartment", cast: ["the agent"], actions: ["opening a cupboard while the agent reads notes", "checking a window latch as the agent waits"] },
  "basketball": { place: "the outdoor basketball court", cast: ["a tall guy"], actions: ["catching a loose basketball as a tall guy jogs over", "lacing your sneakers on the bench by the court"] },
  "dentist": { place: "the dentist's waiting room", cast: ["the receptionist"], actions: ["signing in at the desk while the receptionist hands you a form", "flipping through an old magazine on a plastic chair"] },
  "bike chain": { place: "the bike rack outside your building", cast: [], actions: ["crouching by your bike with oil on your fingers", "lifting the back wheel to turn the pedal by hand"] },
  "thunderstorm": { place: "a shop awning down the street", cast: [], actions: ["ducking under the awning as thunder rolls overhead", "shaking rain off your sleeves as the sky goes dark"] },
  "juggl": { place: "the park lawn", cast: [], actions: ["tossing three small balls on the grass", "picking up a dropped ball for the third time"] },
  "birthday cake": { place: "your kitchen counter", cast: [], actions: ["cracking eggs into a mixing bowl", "measuring flour into a bowl with a big spoon"] },
  "lost cat": { place: "your building's stairwell", cast: ["a small grey cat"], actions: ["crouching as a small grey cat stares back", "holding out your hand to a small grey cat"] },
  "laundromat": { place: "the laundromat", cast: [], actions: ["loading wet clothes into a big dryer", "feeding coins into a washing machine"] },
  "flat tire": { place: "the side of the road", cast: [], actions: ["kneeling by your bike's flat tire", "pressing the soft back tire with your thumb"] },
});

const FRESH_SHAPES = [
  (a, p, t) => `You're ${a} at ${p}${t ? `, ${t}` : ""}.`,
  (a, p, t) => t ? `${cap(t)}, you're at ${p}, ${a}.` : null,
  (a, p) => `Right now you're at ${p}, ${a}.`,
  (a, p) => `At ${p}, you're ${a}.`,
  (a, p, t) => `You're at ${p}${t ? ` ${t}` : ""}, ${a}.`,
  (a, p) => `Here you are at ${p}, ${a}.`,
];
const PIVOT_SHAPES = [
  (a, p) => `Now you're at ${p}, ${a}.`,
  (a, p) => `Next thing, you're ${a} at ${p}.`,
  (a, p) => `A bit later you're at ${p}, ${a}.`,
  (a, p) => `Then you're at ${p}, ${a}.`,
  (a, p) => `Moments later you're ${a} at ${p}.`,
  (a, p) => `Now you're ${a} at ${p}.`,
];
// Canned (no-directive) openings: the pool setting already carries place +
// action ("dodging puddles on a quiet side street in Palermo").
const CANNED_SHAPES = [
  (s, t) => `You're ${s}${t ? `, ${t}` : ""}.`,
  (s) => `Right now you're ${s}.`,
  (s, t) => t ? `${cap(t)}, you're ${s}.` : null,
];

const TIME_PHRASE = {
  "early morning": "early this morning", morning: "this morning", midday: "around midday",
  afternoon: "this afternoon", "late afternoon": "late this afternoon",
  evening: "this evening", night: "tonight",
};
const GREETING_RX = /\b(hi|hello|hey|welcome|good (morning|afternoon|evening)|hola|hej|你好)\b/i;

function wordClamp(s, n) {
  const out = [];
  for (const w of String(s || "").trim().split(/\s+/)) {
    if ([...out, w].join(" ").length > n) break;
    out.push(w);
  }
  return out.join(" ") || String(s || "").slice(0, n);
}
function cap(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }
function wordCount(s) { return String(s || "").replace(/[⟪⟫]/g, "").split(/\s+/).filter(Boolean).length; }
function hashSeed(str) {
  let h = 2166136261;
  for (const ch of String(str)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return h;
}

export function frameForDirective(directive) {
  const d = String(directive || "").toLowerCase();
  if (!d) return null;
  let best = null;
  for (const key of Object.keys(SCENE_FRAMES)) {
    if (d.includes(key) && (!best || key.length > best.length)) best = key;
  }
  if (best) return { id: best.replace(/\s+/g, "-"), ...SCENE_FRAMES[best] };
  // Unknown typed directive: generic, still concrete-ish. Flagged so the
  // scorecard can count how often the table did not cover the input.
  const what = d.replace(/^(a|an|the)\s+/, "").slice(0, 40);
  return { id: "generic", generic: true, place: `the middle of ${what}`, cast: [], actions: ["right in it, hands already busy", "taking it in, one thing at a time"] };
}

function timePhrase(world, directive) {
  if (directive && TIME_CUE_RE.test(directive)) return "";
  const t = world && world.timeOfDay ? String(world.timeOfDay).toLowerCase() : "";
  return TIME_PHRASE[t] || "";
}

/**
 * Engine scene frame for a holder-locking beat. Returns
 * { id, place, cast, action, areaName|null, canned, generic }.
 */
export function sceneFrame({ forLang = "es-AR", directive = "", openingSeed = 0, salt = "", groundTable = null } = {}) {
  const f = frameForDirective(directive);
  const h = hashSeed(`${openingSeed}:${salt}:${directive}`);
  const gf = (id) => (groundTable && groundTable.frames && groundTable.frames[id]) || null;
  if (f) {
    const g = gf(f.id);
    return { ...f, placeShort: (g && g.placeShort) || f.place, action: f.actions[h % f.actions.length], canned: false };
  }
  const picked = pickFreshOpeningSetting(forLang, { openingSeed });
  // a1.1 (SCRUTINY15 §0/§2.2.5): the canned pool `setting` is place + action
  // ("picking fruit at a corner stall near Parque Rivadavia"); clamping it to
  // 48 chars for the holder clipped the place ("…near Parque"). The holder
  // place is now the table's place-only placeShort (<= 48, names in ⟪ ⟫);
  // `setting` is kept only for the fresh-open stem, which is unchanged.
  const g = gf(picked.id);
  const placeShort = (g && g.placeShort) || "";
  return {
    id: picked.id, place: placeShort ? placeShort.replace(/[⟪⟫]/g, "") : picked.setting,
    placeShort: placeShort || picked.setting, setting: picked.setting,
    cast: [], action: null, canned: true,
    areaName: picked.area, city: OPENING_CITY_BY_LANG[forLang] || "", generic: false,
  };
}

function bracketNames(stem, names) {
  let out = stem;
  for (const n of names.filter(Boolean).sort((a, b) => b.length - a.length)) {
    out = out.replace(new RegExp(`(?<![⟪\\w])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w⟫])`), `⟪${n}⟫`);
  }
  return out;
}

/** true when the stem contains any target-language word of this beat. */
export function stemHasTargetWord(stem, targetWords = []) {
  const toks = new Set(String(stem).toLowerCase().replace(/[⟪⟫.,]/g, " ").split(/\s+/).filter(Boolean));
  return targetWords.some((w) => {
    const p = String(w || "").toLowerCase().trim();
    if (!p) return false;
    if (/[一-鿿]/.test(p)) return String(stem).includes(p);
    return p.split(/\s+/).every((x) => toks.has(x));
  });
}

/**
 * Situational stem for fresh_open / pivot. Deterministic by (seed, salt).
 * Constraints (asserted in anchor-a1-test.mjs): 8-18 words, English, no
 * greeting, no ⟦ ⟧ (zero target words), ends with a period.
 */
export function buildStem({ mode = "fresh_open", frame, world = null, directive = "", seed = 0, salt = "", targetWords = [] }) {
  const t = mode === "fresh_open" ? timePhrase(world, directive) : "";
  const shapes = frame.canned ? CANNED_SHAPES : (mode === "fresh_open" ? FRESH_SHAPES : PIVOT_SHAPES);
  const start = hashSeed(`${seed}:${salt}:${mode}`) % shapes.length;
  const cands = [];
  const actions = frame.canned ? [null] : [frame.action, ...(frame.actions || []).filter((x) => x !== frame.action)];
  for (const act of actions) {
    for (let i = 0; i < shapes.length; i++) {
      const shape = shapes[(start + i) % shapes.length];
      for (const tt of [t, ""]) {
        const s = frame.canned ? shape(frame.setting || frame.place, tt) : shape(act, frame.place, tt);
        if (s) cands.push(s);
      }
    }
  }
  const ok = (s) => {
    const n = wordCount(s);
    return n >= 8 && n <= 18 && !GREETING_RX.test(s) && !stemHasTargetWord(s, targetWords);
  };
  let stem = cands.find(ok) || cands.find((s) => wordCount(s) <= 18) || cands[0];
  // canned pool settings embed local names (Parque Rivadavia, Avenida San
  // Juan): every Capitalized run (allowing "de") is a name -> ⟪ ⟫.
  const names = frame.canned
    ? [frame.areaName, frame.city, ...(String(frame.setting || frame.place).match(/[A-ZÁÉÍÓÚÑÅÄÖ][\wáéíóúñåäö]+(?:\s+(?:de\s+)?[A-ZÁÉÍÓÚÑÅÄÖ][\wáéíóúñåäö]+)*/g) || [])]
    : [];
  stem = bracketNames(stem, names);
  return stem;
}

function holderKey(h) {
  if (!h) return "";
  return `${String(h.place || "").toLowerCase()}|${(h.cast || []).map((c) => String(c).toLowerCase()).join(",")}`;
}

// ── a1.1 continuation line (SCRUTINY15 §2.2) ─────────────────────────────
// Six shapes; {placeShort} keeps its ⟪ ⟫ names. null = shape needs a field
// this frame/state doesn't have.
export const CONT_SHAPES = [
  ({ place, action }) => (place ? `Still at ${place}, ${action}.` : null),                        // S0
  ({ place, action }) => (place ? `At ${place}, ${action}.` : null),                              // S1
  ({ place, action }) => (place ? `${cap(action)}, right there at ${place}.` : null),             // S2
  ({ cast, action }) => (cast ? `${cap(cast)} is still close by, and ${action}.` : null),         // S3
  ({ carry, action }) => (carry ? `The ${carry} is still there, and ${action}.` : null),          // S4
  ({ place, action }) => (place ? `A moment later at ${place}, ${action}.` : null),               // S5
];
const CONT_MIN_WORDS = 8, CONT_MAX_WORDS = 16, CONT_MAX_CHARS = 110;

function groundFrame(groundTable, frameId) {
  return (groundTable && groundTable.frames && groundTable.frames[frameId]) || null;
}
function termLabel(term) {
  const s = term && Array.isArray(term.en) && term.en[0];
  return s ? String(s).replace(/\*/g, "").trim() : "";
}
const plainName = (s) => String(s || "").replace(/[⟪⟫]/g, "");
const mentions = (text, what) => !!what && new RegExp(`\\b${plainName(what).replace(/^(the|a|an|your)\s+/i, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(plainName(text));

/** Fresh per-scene state: called when a fresh_open / pivot locks a new frame. */
export function initSceneState({ frame, groundTable = null } = {}) {
  const g = groundFrame(groundTable, frame && frame.id);
  return {
    frameId: (frame && frame.id) || null,
    placeShort: (g && g.placeShort) || (frame && (frame.placeShort || frame.place)) || "",
    cast: ((frame && frame.cast) || []).slice(0, 2),
    sceneBeat: 0, usedActionIdx: [], lastShapeIdx: null, carryTermId: null, lastGround: null,
    // a1.2: actions already spoken by the engine line in this thread.
    // Entries: { src: "stem"|"cont"|"adv", step, idx, adv, text, beat }.
    completedActions: [],
  };
}

// ── a1.2 anti-rewind (CANARY-11 scorecard §2: ~30/49 continuation beats
// replayed a finished action) ─────────────────────────────────────────────
// Cause [fact, outputs-canary11.json]: the a1.1 composer picked a contAction
// from a SEEDED START, so a later step could be spoken before an earlier one
// (barber b2 "holds a hand mirror up" -> b3 "turns your chair toward the
// mirror"), the opening stem's own action was never recorded (basketball
// stem "lacing your sneakers" -> b4 "you retie a sneaker"), and once all
// four contActions were used the LRU rule re-issued the oldest one.
// a1.2 rule: contActions are read as an ordered sequence of steps. The
// composer issues only an action that is (1) not already completed in this
// thread (same action by actionKey, incl. "again"/re- variants) and (2) at
// a step AFTER the furthest completed step. When the sequence is used up it
// advances with a consequence / new-action line (ADVANCE_ACTIONS), each at
// most once per thread. It never falls back to a completed action.
const ACTION_STOP = new Set(("a an the your you you're my his her their its it at on in into onto of to " +
  "from with by for over under up down out off behind across toward towards while as and then again " +
  "still is are this that there here one some just now").split(" "));
export function stemWord(w) {
  let s = String(w || "").toLowerCase().replace(/[^a-z]/g, "");
  if (s.length > 5 && /ing$/.test(s)) s = s.slice(0, -3);
  else if (s.length > 4 && /ed$/.test(s)) s = s.slice(0, -2);
  else if (/(sh|ch|x|ss|z)es$/.test(s)) s = s.slice(0, -2);
  else if (s.length > 4 && /ies$/.test(s)) s = `${s.slice(0, -3)}y`;
  else if (s.length > 3 && /[^s]s$/.test(s)) s = s.slice(0, -1);
  return s.replace(/e$/, "");
}
function ctxTokens(names) {
  return new Set((names || []).flatMap((n) => plainName(n).toLowerCase().split(/[^a-z']+/))
    .filter((t) => t && !ACTION_STOP.has(t)).map(stemWord));
}
/**
 * Language-independent identity of an English engine action clause:
 * { verb, toks, again }. Place / cast words (ctxNames) are not part of the
 * identity, so "the barber reaches…" and "reaching…" compare on what is done.
 */
export function actionKey(text, ctxNames = []) {
  const ctx = ctxTokens(ctxNames);
  const raw = plainName(text).toLowerCase().split(/[^a-z']+/).filter(Boolean);
  // Verb position: "you V…" / "V-ing…" -> the verb leads; "the X Vs…" /
  // "rain Vs…" -> the first -s word within 4 tokens; subject words before
  // the verb are not part of the action identity.
  const is3s = (t) => /[^s]s$/.test(t) && t.length > 3;
  let v = 0;
  if (raw[0] === "you") v = 1;
  else if (/ing$/.test(raw[0] || "")) v = 0;
  else {
    const j = raw.slice(1, 5).findIndex(is3s);
    v = j >= 0 ? j + 1 : 0;
  }
  const keep = (t) => !ACTION_STOP.has(t);
  const norm = (arr) => arr.filter(keep).map(stemWord).filter((t) => t.length > 1 && !ctx.has(t));
  const verb = raw[v] ? stemWord(raw[v]) : "";
  const toks = norm(raw.slice(v));
  return { verb, toks: [...new Set(toks)], again: raw.includes("again") || raw.includes("twice") };
}
/** true when two action keys name the same action (a replay / rewind). */
export function sameAction(a, b) {
  if (!a || !b || !a.toks.length || !b.toks.length) return false;
  const A = new Set(a.toks), B = new Set(b.toks);
  const inter = [...A].filter((t) => B.has(t)).length;
  if (inter / (A.size + B.size - inter) >= 0.5) return true;
  const verbEq = !!a.verb && !!b.verb && (a.verb === b.verb || a.verb === `re${b.verb}` || b.verb === `re${a.verb}`);
  if (!verbEq) return false;
  if (a.again || b.again) return true;
  return [...A].some((t) => t !== a.verb && t !== b.verb && B.has(t));
}
// Consequence / new-action clauses for when the ordered steps are used up.
// Short (<= 6 words) so the CONT shapes fit even long places; each used at most once per
// thread. [guess] wording: templated, needs the same ear-check as S0/S1.
export const ADVANCE_ACTIONS = [
  () => "something new catches your eye",
  () => "that step done, you look up",
  () => "you check the time",
  ({ cast }) => (cast ? `${cast} nods, all done` : null),
  ({ carry }) => (carry ? `you shift the ${carry}` : null),
  () => "you take a slow breath",
];

/** Completed-action entries with their key, resolving idx-only records. */
function completedWithKeys(st, actions, ctxNames) {
  return (Array.isArray(st.completedActions) ? st.completedActions : []).map((c) => {
    const text = c.text || (c.src === "cont" && Number.isInteger(c.idx) ? actions[c.idx] : "") || "";
    return { ...c, key: actionKey(text, ctxNames) };
  });
}

/**
 * Actions the next continuation line may issue, in order: forward steps
 * (not completed, after the furthest completed step), then unused advance
 * lines. Exported for tests / telemetry.
 * -> [{ kind: "step"|"adv", idx, adv, action }]
 */
export function allowedNextActions({ frame, groundTable = null, sceneState = null, seed = 0, salt = "" } = {}) {
  const g = groundFrame(groundTable, frame && frame.id);
  const st = sceneState || initSceneState({ frame, groundTable });
  const actions = (g && g.contActions && g.contActions.length) ? g.contActions : ((frame && frame.actions) || []);
  const place = st.placeShort || (g && g.placeShort) || (frame && (frame.placeShort || frame.place)) || "";
  const cast = (st.cast && st.cast[0]) || ((frame && frame.cast) || [])[0] || "";
  const ctxNames = [place, ...(st.cast || []), ...((frame && frame.cast) || [])];
  const done = completedWithKeys(st, actions, ctxNames);
  // usedActionIdx (a1.1 field) is also history: a state written by a1.1
  // code without completedActions still never steps back.
  const steps = [...done.filter((d) => Number.isInteger(d.step)).map((d) => d.step),
    ...((Array.isArray(st.usedActionIdx) ? st.usedActionIdx : []))];
  const maxStep = steps.length ? Math.max(...steps) : -1;
  const isDone = (text) => { const k = actionKey(text, ctxNames); return done.some((d) => sameAction(d.key, k)); };
  const out = [];
  actions.forEach((a, j) => { if (j > maxStep && !isDone(a)) out.push({ kind: "step", idx: j, adv: null, action: a }); });
  const carryTerm = st.carryTermId && g ? (g.terms || []).find((t) => t.id === st.carryTermId) : null;
  const carry = carryTerm ? termLabel(carryTerm) : "";
  const usedAdv = new Set(done.filter((d) => d.src === "adv").map((d) => d.adv));
  const n = ADVANCE_ACTIONS.length;
  const start = hashSeed(`${seed}:${salt}:adv`) % n;
  for (let i = 0; i < n; i++) {
    const k = (start + i) % n;
    if (usedAdv.has(k)) continue;
    const a = ADVANCE_ACTIONS[k]({ cast, carry });
    if (a && !isDone(a)) out.push({ kind: "adv", idx: null, adv: k, action: a });
  }
  return out;
}

/**
 * Engine-composed continuation line for a same-holder continue_thread beat.
 * Deterministic by (seed, salt, sceneState). Never reads model text.
 * a1.2: the action is the first ALLOWED next action (allowedNextActions):
 * never one already completed in this thread, never an earlier step.
 * -> { text, shapeIdx, actionIdx, advanceIdx, action, step, carryTermId }
 */
export function buildContinuationStem({ frame, groundTable = null, lang = "es-AR", sceneState = null, seed = 0, salt = "", targetWords = [] } = {}) {
  void lang; // the line is English at every band (spoken engine text)
  const g = groundFrame(groundTable, frame && frame.id);
  const st = sceneState || initSceneState({ frame, groundTable });
  const place = st.placeShort || (g && g.placeShort) || (frame && (frame.placeShort || frame.place)) || "";
  const cast = (st.cast && st.cast[0]) || ((frame && frame.cast) || [])[0] || "";
  // 1. candidate actions, in order (a1.2: replaces seeded-start + LRU).
  const cands = allowedNextActions({ frame, groundTable, sceneState: st, seed, salt });
  // 2. carried object (label = first en surface, * removed).
  const carryTerm = st.carryTermId && g ? (g.terms || []).find((t) => t.id === st.carryTermId) : null;
  const carry = carryTerm ? termLabel(carryTerm) : "";
  // 4. constraints (buildStem's ok() + §2.2.4).
  const castSurf = [cast, ...(st.cast || [])].filter(Boolean);
  const ok = (s) => {
    if (!s) return false;
    const w = wordCount(s);
    return w >= CONT_MIN_WORDS && w <= CONT_MAX_WORDS && s.length <= CONT_MAX_CHARS
      && (s.includes(place) && !!place || castSurf.some((c) => mentions(s, c)))
      && !stemHasTargetWord(s, targetWords) && !GREETING_RX.test(s) && /\.$/.test(s)
      && !/[⟦⟧]/.test(s) && !/[一-鿿]/.test(s);
  };
  const result = (c, text, shapeIdx, extra = {}) => ({
    text, shapeIdx, actionIdx: c ? c.idx : null, advanceIdx: c ? c.adv : null,
    action: c ? c.action : null, step: c && c.kind === "step" ? c.idx : null,
    carryTermId: carry && !extra.fallback ? st.carryTermId : null, ...(extra.fallback ? { fallback: true } : {}),
  });
  // 3. shapes from a seeded start; skip the previous shape and shapes whose
  // slot is already spoken by the action (no "The barber…, and the barber…").
  // The first candidate that fits any shape wins; later candidates are only
  // reached when an earlier one cannot be said (length / target word) —
  // moving forward, never back.
  const start = hashSeed(`${seed}:${salt}:cont`) % CONT_SHAPES.length;
  for (const c of cands) {
    for (let i = 0; i < CONT_SHAPES.length; i++) {
      const shapeIdx = (start + i) % CONT_SHAPES.length;
      if (shapeIdx === st.lastShapeIdx) continue;
      if (shapeIdx === 3 && mentions(c.action, cast)) continue;
      if (shapeIdx === 4 && mentions(c.action, carry)) continue;
      const text = CONT_SHAPES[shapeIdx]({ place, cast, carry, action: c.action });
      if (ok(text)) return result(c, text, shapeIdx);
    }
  }
  // fallback: S0 with the shortest allowed action (still never a completed
  // one); none fits / none allowed -> a non-action line (issues no action).
  const s0 = (a) => CONT_SHAPES[0]({ place: place || "the same spot", action: a });
  const c = cands.slice().sort((x, y) => wordCount(s0(x.action)) - wordCount(s0(y.action)))[0] || null;
  if (c && wordCount(s0(c.action)) <= CONT_MAX_WORDS) return result(c, s0(c.action), 0, { fallback: true });
  return result(null, s0("the moment keeps moving"), 0, { fallback: true });
}

/** completedActions entry for a spoken engine line (null = no action). */
function completedEntry(stem, beat) {
  if (!stem) return null;
  if (stem.kind === "stem") {
    return stem.action ? { src: "stem", step: null, idx: null, adv: null, text: String(stem.action), beat } : null;
  }
  if (stem.kind !== "contStem") return null;
  if (Number.isInteger(stem.advanceIdx)) {
    return { src: "adv", step: null, idx: null, adv: stem.advanceIdx, text: stem.action ? String(stem.action) : null, beat };
  }
  if (Number.isInteger(stem.actionIdx)) {
    return { src: "cont", step: stem.actionIdx, idx: stem.actionIdx, adv: null, text: stem.action ? String(stem.action) : null, beat };
  }
  return null;
}

/**
 * sceneState' after a beat, from the grounding check's term-id hits ONLY
 * (language-independent; the engine never parses free L2 text).
 * groundStatus !== "PASS" -> carryTermId is NOT updated from this beat.
 * dropped beat -> only sceneBeat advances.
 */
export function extractBeatState({ groundHits = [], groundStatus = "FAIL", groundDistinct = 0, stem = null, sceneState, dropped = false } = {}) {
  const st = { ...sceneState, usedActionIdx: [...((sceneState && sceneState.usedActionIdx) || [])],
    completedActions: [...((sceneState && sceneState.completedActions) || [])] };
  st.sceneBeat = (st.sceneBeat || 0) + 1;
  if (dropped) return st; // a dropped beat was never heard: nothing completed
  if (stem && Number.isInteger(stem.actionIdx) && stem.kind === "contStem") st.usedActionIdx.push(stem.actionIdx);
  // a1.2: the engine line was spoken, so its action is now completed in this
  // thread (whatever the grounding result: the listener heard it).
  const done = completedEntry(stem, st.sceneBeat);
  if (done) st.completedActions.push(done);
  if (stem && Number.isInteger(stem.shapeIdx) && stem.kind === "contStem") st.lastShapeIdx = stem.shapeIdx;
  if (groundStatus === "PASS") {
    const hits = [...groundHits].map((h, i) => ({ ...h, _i: i }))
      .sort((a, b) => ((a.origSentence ?? a.sentence ?? 0) - (b.origSentence ?? b.sentence ?? 0)) || a._i - b._i);
    const props = hits.filter((h) => h.kind === "prop");
    const pick = props.find((h) => !h.inStem) || props[0];
    if (pick) st.carryTermId = pick.id;
  }
  st.lastGround = { status: groundStatus, distinct: groundDistinct };
  return st;
}

/**
 * continueFrom anchor for one beat.
 * Returns { kind: "stem"|"contStem", text, place, cast, sceneIntent, frameId
 *           [, shapeIdx, actionIdx, carryTermId] }.
 * a1.1: there is NO lastTail kind; prevPassage is not an input.
 */
export function buildContinueFrom({ mode, currentHolder, prevHolder = null, frame, world = null, directive = "", seed = 0, salt = "", targetWords = [], groundTable = null, lang = "es-AR", sceneState = null }) {
  const place = (currentHolder && currentHolder.place) || frame.place;
  const cast = (currentHolder && currentHolder.cast) || frame.cast || [];
  const base = { place, cast, sceneIntent: (currentHolder && currentHolder.sceneIntent) || "", frameId: frame.id };
  const same = mode === "continue_thread" && (!prevHolder || holderKey(prevHolder) === holderKey(currentHolder));
  if (same) {
    const c = buildContinuationStem({ frame, groundTable, lang, sceneState, seed, salt, targetWords });
    return { kind: "contStem", ...base, ...c };
  }
  const stemMode = mode === "fresh_open" ? "fresh_open" : "pivot";
  const text = buildStem({ mode: stemMode, frame, world, directive, seed, salt, targetWords });
  return { kind: "stem", text, ...base, action: stemAction(frame, text) };
}

/** a1.2: which frame action (or canned setting) the stem text speaks. */
export function stemAction(frame, text) {
  if (!frame) return null;
  const plain = plainName(text);
  const cands = frame.canned ? [frame.setting || frame.place] : (frame.actions || []);
  return cands.find((a) => a && plain.includes(plainName(a))) || null;
}

/**
 * Engine-only arc (model arc-planner removed): v16.9 buildEngineArc, then
 * every holder is stamped with the engine frame's place + cast so the
 * whole arc stays inside one anchored scene.
 */
export function planAnchoredArc(lock, { frame, forLang, contextDirective = null, storyThread = null, openingSeed = 0 } = {}) {
  const arc = buildEngineArc(lock, { forLang, contextDirective, storyThread, openingSeed });
  const place = wordClamp(frame.place, 48);
  for (const h of arc.holders) {
    h.place = place;
    h.cast = (frame.cast || []).slice(0, 2);
  }
  return { arc, planner: "engine", rejected: null, tampered: [], clusterDriftWarning: false, sftArcPlanEligible: false };
}

/** Thread state the ENGINE writes after each beat (model writes none). */
export function engineNarratorUpdate({ anchor, currentHolder, nextHolder = null, beatNum = 1, nextLine = "" }) {
  const clamp = (s, n) => { const a = Array.from(String(s || "").replace(/[⟦⟧⟪⟫]/g, "").trim()); return a.length > n ? a.slice(0, n).join("").replace(/\s+\S*$/, "") : a.join(""); };
  const place = anchor.place || (currentHolder && currentHolder.place) || "";
  return {
    openerId: clamp(`${anchor.frameId || "scene"}-b${beatNum}`, 40),
    scene: clamp(place, 70),
    cast: (anchor.cast || []).slice(0, 2).map((c) => clamp(c, 32)),
    // a1.2: the beat log of the stored thread records the action the engine
    // line completed ("Beat 3 done: the barber reaches for the clippers").
    beatSummary: clamp(anchor.action ? `Beat ${beatNum} done: ${anchor.action}` : `Beat ${beatNum} at ${place}`, 80),
    // a1.1: openHook = the NEXT engine continuation line (SCRUTINY15 §2.3.6),
    // replacing the near-empty "Still at X, the moment keeps moving".
    openHook: clamp(nextLine || `Still at ${place}`, 80),
  };
}
