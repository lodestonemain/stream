// 01-voice16-prompt-v38.js
// BUILDER v16.9 (voice-16-v49-story-continuity) — Neon Batch-12 ear-test
// ruling @ stream-integration e7a9e17 §1.3. A NEW prompt version that lives
// ALONGSIDE v16.8.3: the pinned active slot (engine-fix
// language-stream/apps/web/voice16-prompt.js, v16.8.3) is untouched and keeps
// serving DATA v0.1.0. v16.9 changes, all relative to v16.8.3:
//   - Consumes the skeleton key's storyThread slice (buildAiPromptSlice()
//     .storyThread: { mode, beatNum, frozen, thread, pivotFrom, directive }).
//     The single "So far: (nothing yet)" / So far: "…lastTail" line is
//     REPLACED by exactly one of:
//       continue_thread → "Story so far (Beat #N — CONTINUE this exact
//                          thread …): Scene | Who's here | Last beats |
//                          Pick up right from: <openHook>"
//       mid_story_pivot → one-shot "Scene pivot — listener just typed …"
//       fresh_open      → "Opening beat (Beat #1) — …"
//     lastTail is no longer rendered (zero passage text crosses beats).
//   - continue_thread suppresses pickFreshOpeningSetting() completely, the
//     canned "Where your listener is" line, the fresh-setting event line,
//     and the used-openers / visited-settings lines (which would order the
//     writer OUT of the very scene it must continue).
//   - sysPrompt gains the Single Continuous Micro-Story Rule (verbatim).
//   - stillFresh: when effectiveNew + dueBack >= 4, pick 0–2 only if they fit
//     this exact beat (was 2–4).
//   - narratorUpdate slimmed to { openerId, scene, cast, beatSummary,
//     openHook } (matches StoryThread 1:1).
//   - Forward arc (Neon amendment @ stream-integration 389db88): when the
//     slice carries storyThread.arc (premise + currentHolder + nextHolder),
//     ONE "Arc: … | This beat (Beat #k, block …): … | Coming up next
//     beat: … — do NOT jump into the next beat yet." line follows the story
//     line (no arc → prompt byte-identical). Plus the arc planner pieces:
//     buildArcPlanPrompt (hybrid call shape), sanitizeArcPlan (aa + engine
//     re-stamp), buildEngineArc (zero-LLM fallback), planStoryArc.
//
// CANONICAL HOME (BUILDER v16.1, Dec 5): this file — language-stream/apps/web/voice16-prompt.js
// in lodestonemain/lab — is the single canonical builder. Copies elsewhere are NOT
// canonical and must be synced FROM here, never edited independently:
//   - ~/workspace/stream-loop/voice16-prompt.js (offline loop's working copy — stale
//     v40-compound until re-synced)
//   - language-stream/bench/runner/voice16-prompt.js on branch bench-suite (FROZEN
//     TESTS v0.1.0 copy — do not touch; re-freeze at TESTS v0.2.0)
//   - ~/workspace/stream-spike/voice16-prompt.js (older spike copy, 378 lines)
// BUILDER v16.1 changes (Neon's voice ruling, Dec 5 — the 0/600 fix):
//   - Voice rewritten IN PLACE to one canonical frame: a friend talking live TO the
//     listener, in the listener's ear, placing THEM in the present moment. The old
//     first-person diary instructions ("talking live into your phone as you go
//     through your day", "Who you are: you live in...", "something from your own
//     life", "your friend somewhere else") are REMOVED, not counterweighted.
//     First person survives only as casual friend asides ("here I'd say...").
//   - contextDirective ({ text, setAt, source } from the skeleton key's session
//     context) is now read by the builder: when present its text IS the scene
//     frame — it overrides the canned opening settings, and the skeleton key's
//     introduce + due picks (new params introducePhrases / duePhrases) are
//     MANDATORY lines, never "optional seeds".
//   - Bracket discipline clause strengthened: ⟦ ⟧ on EVERY target span, whole
//     pocket sentences included; share restated as a floor, never a ceiling.
// BUILDER v16.8.3 changes (Neon's CANARY-7 disposition / v16.8.3 ruling
// @ stream-integration 85cc02b, Dec 5):
//   - sIdx 4–6 (!l2Marked, effectiveNew.length > 0) mandatory-new line gains
//     Neon's EXACT 2–3× reuse-ceiling sentence: "Use each new word 2–3
//     times total outside brackets (once right after its ⟦English⟧ aside,
//     and once or twice more in the following sentences — never just once
//     and never 5+ times)." (NOT "at least twice more" — that risks
//     overshooting j_reuse's 4× cap.) No other render text changes.
// BUILDER v16.8.2 changes (Neon's v16.8.1 canary gloss-check tension ruling
// @ stream-integration 8c6f863, option (a), Dec 5):
//   - Fix 1's sIdx 4–6 (!l2Marked) mandatory-new aside instruction gains ONE
//     sentence: the 3–8 word framed L1 aside must contain the exact
//     assigned L1 meaning word (or its natural inflected form) inside a
//     natural spoken clause (⟦That's a real investment—⟧ una inversión…) —
//     never a bare ⟦word⟧ splice, never a paraphrase omitting the word.
//     (Option (b), loosening the gloss check to accept paraphrases, was
//     rejected.) No other render text changes.
// BUILDER v16.8.1 changes (Neon's DATA v0.1.0 pause-gate cross-family audit
// ruling @ stream-integration be65ce9, Fixes 1–4 builder side, Dec 5):
//   - Fix 1 (C1, sIdx 4–6 / !l2Marked): a new word's ⟦L1⟧ meaning is a
//     natural 3–8 word spoken aside that closes on a dash or comma BEFORE
//     the L2 phrase — never a bare dictionary gloss spliced inside an L2
//     phrase (`Ves un ⟦tyre⟧ neumático`). Full+hasNew's "1–3 word" gloss
//     becomes the 3–8 word aside; lean asides are clause-framed; the
//     mandatory-new line and the !l2Marked checklist carry the rule.
//   - Fix 2 (C2): new optional `openingSeed` rotates the canned opening
//     across ALL OPENING_SETTINGS_BY_LANG entries (callers passing empty
//     usedOpeners always got index 0); a picked opening is located in its
//     OWN city (OPENING_CITY_BY_LANG) — never `${narratorCity} (${area})`
//     (Córdoba (Almagro) / Shanghai (Wuhou) / Uppsala (Södermalm)); the
//     day/time label is omitted when `world` is null OR the typed scene
//     already carries a time cue (morning/evening/night/insomnia/...),
//     and is no longer defaulted to "today afternoon".
//   - Fix 3 (C3, es-AR only): sysPrompt para 2 states consistent
//     Rioplatense voseo across all levels, never mixing tú and vos (glue
//     side: closed-class-glue.js regenerated with vos/sos/tenés/... and
//     without vosotros).
//   - Fix 4 (C4/C6/C8): sIdx 0–1 es-AR/sv-SE forbid bare citation-form
//     infinitives in English finite/imperative slots; lean/full isSimpler
//     names ordinary scene objects in plain L2 instead of ⟦English⟧ noun
//     stubs; sIdx 0–3 L2 pockets stay second-person unless quoting.
// BUILDER v16.8 changes (Neon's DATA v0.1.0 batch-1 halt ruling @ ecb4c1b,
// Step 2, Dec 5): high-band (sIdx 3–6) modes only — sIdx 0–2 renders are
// byte-identical to v16.7 (proven via the 84-render diff check).
//   - Braid sIdx 3 (share >= 0.50) gets its OWN word budget instead of
//     sharing sIdx 2's via voice16MixRule: ~60% L2 (~55–65 L2 words of a
//     ~95-word stretch) via 6–8 whole L2 sentences of 7–10 words,
//     alternating with ~30–40 words of L1 bridging/gloss clauses. Batch-1
//     sIdx 3 rendered at a 35–44% median share against the 48% floor
//     because the shared rule scaffolded sIdx 2's 33–45% budget.
//   - inPlay slice at sIdx >= 3 lifted 18 -> 24 (ruling Step 2.1).
//   - sysPrompt para 3: the !l2Marked copy-paste defect is fixed — at
//     lean/full the "EVERY target span ... all inside ⟦ ⟧" sentence
//     (which described L2 bracketing) is replaced with the ruled L1
//     wording: every L1 word/phrase goes inside ⟦ ⟧, everything outside
//     brackets is L2. The l2Marked text is verbatim.
//   - inPlay, stillFresh, the NONE zero-new guard, and the pre-output
//     checklist are no longer l2Marked-gated off: all four render at
//     sIdx 4–6 with !l2Marked wording (plain L2 outside brackets, L1
//     inside ⟦ ⟧; checklist verifies new 2–4x unbracketed with the
//     ⟦L1 meaning⟧ before hit #1, due >=1x unbracketed, zero L2 inside
//     ⟦ ⟧, zero L1 outside ⟦ ⟧, everyday plain vocabulary).
//   - Full mode (sIdx 6) reconciled with hasNew: with new words, the
//     ONLY L1 allowed is a brief 1–3 word meaning inside ⟦ ⟧ right
//     before each mandatory new word's first appearance; without, zero
//     L1 and zero brackets. (v16.7's "You speak only L2" contradicted
//     mandatory meaning-first introduction.)
//   - isSimpler at lean/full is anchored to the L2 floor (at least
//     max(60%, share-12%) L2, only slightly more brief ⟦L1⟧ support —
//     never flip into mostly L1): batch-1's 14 P6_simpler_recovery rows
//     at sIdx 5 flipped to 85–93% English inside brackets.
//   - The v16.7 focus-role sentence in sysPrompt para 5 is verbatim.
// BUILDER v16.2 changes (Neon's canary-0 forensic rulings, Dec 5 — 5dc7b97):
//   - Braid mix rule: the sentence-only ratio ("about 2 of every 4 sentences")
//     is replaced with explicit WORD-BUDGET scaffolding (~40–50 L2 words of a
//     ~95-word stretch: 4–5 short whole L2 sentences, 6–9 words each, built
//     from known/due/new + everyday Tier-1 glue, alternating with short L1
//     sentences) — the ratio let 4 short L2 + 6 long L1 sentences land at
//     21–32% against a 42% target.
//   - Zero-new guard: when introducePhrases is empty, a "New in this stretch:
//     NONE — introduce ZERO new words" line is ALWAYS emitted and hasNew is
//     passed into voice16MixRule, so weave/braid never ask for new words on
//     an empty toIntroduce (the v16.1 contradiction behind canary-0's
//     P4_fresh_heavy f_dup_new failures).
//   - knownPhrases (inPlay) slice lifted 12 -> 18 for sIdx >= 2 (rich
//     intermediate states carry 25–40 solid words).
//   - Length tidy: "about 90 words (never over 110)" -> "about 95 words
//     (80–110 words)".
//   - Final raw-JSON-only tail line appended to userLines (3/30 canary-0
//     outputs came back as plain prose with no envelope).
// BUILDER v16.6 changes (Neon's weave-canary ruling @ 176e497, Dec 5):
//   - sIdx == 1 weave ONLY (sIdx == 0 and braid+ byte-identical to
//     v16.5.1): the weave mix rule gains the concrete word-budget
//     scaffolding braid got in v16.2 — ~16–22 words of L2 in a ~95-word
//     stretch (~18–22%), reached via 1–2 short grammatical whole-L2
//     sentences (3–5 words each) built from listed words + basic
//     grammar glue ONLY, plus combined 2-word weaves. The scorer's
//     glueWords (CLOSED_CLASS_GLUE[lang]) are now RENDERED at weave
//     with the exact braid no-unlisted-content boundary — v16.5.1's
//     checklist promised "or a ${L2} grammar glue word" while the
//     weave rule never showed the glue (double prompt omission).
//   - Explicit anti-word-salad clause: every multi-word ⟦ ⟧ pocket
//     must be a real, grammatical L2 phrase or short sentence, never
//     a comma-list of disconnected vocab words. (Forcing the old 16%
//     share floor from starved S=4–7 sIdx-1 states collapsed 7 repair
//     attempts into word salad or hammering in the weave canary —
//     two of them false-passes, e.g. ⟦Grupp, risk, alltid.⟧.)
//   - The v16.4 focus cap stays, restated inside the rule as the
//     mechanism: chosen known/fresh (≤3–4, ≤2–3× each) + mandatory
//     new/due woven into the 1–2 mini-pockets reaches the budget
//     without any phrase at 4+× or a 6+ word parade.
//   - wantShare for sIdx 1 stays 0.22 (v38BandToVoice16Mode
//     unchanged); the matching validator floor moved 16% -> 12%
//     in the working scorer (same ruling, TESTS v0.2.0 delta 14).
// BUILDER v16.5.1 changes (Neon's pass-9 closure @ e7c4aed, Dec 5):
//   - CRITICAL GLYPH FIX: the checklist's name-bracket line now uses
//     ⟪ ⟫ (U+27EA/U+27EB) — the pair parseBracketedPassageToSpans
//     actually parses for names. v16.5 shipped it with ⟨ ⟩
//     (U+27E8/U+27E9), which would break TTS and validator name
//     parsing had the model obeyed it.
//   - The frontier-position checklist line is replaced with the
//     OBSERVABLE rule: the prompt intentionally hides frontierOrbit /
//     orbitIndex, so the model cannot check frontier position (asking
//     it to guess what is "below frontier" re-invites sång/dörr/två/
//     里面/后面). The line now reads: "Never guess unlisted everyday
//     ${L2} nouns, verbs, adjectives, locatives, or numbers inside
//     ⟦ ⟧ — keep any unlisted content word in ${L1}."
// BUILDER v16.5 changes (Neon's canary-3 ruling @ 7d47844 + Claude pass 9
// @ e6303c2, Dec 5):
//   - Frontier discipline at braid: the vague "plus everyday Tier-1 glue"
//     wording is replaced with a hard boundary — basic grammar glue ONLY,
//     and NEVER an unlisted content noun/verb/adjective/locative/number
//     inside ⟦ ⟧, however basic it feels or well it fits the scene;
//     unlisted scene detail stays in the base language. (7 of 9 canary-3
//     intermediate upcoming failures were genuine ahead-of-frontier
//     content words the old wording licensed.)
//   - The glue named in the prompt is GENERATED per language from the
//     scorer's CLOSED_CLASS_WORDS (closed-class-glue.js, exported by
//     language-stream/tools/gen-closed-class-glue.py) — never a
//     hand-written English example list: "want" is a content verb in
//     es/sv (querer/vill) but glue (要) in zh, so an English list would
//     license exactly the violations it names (pass 9, Q3).
//   - Pre-output checklist added to userLines, immediately above the
//     raw-JSON tail line (all marked modes): mandatory new ≥2× in ⟦ ⟧
//     with the meaning before hit #1, mandatory due ≥1× in ⟦ ⟧, plus
//     pass 9's three extensions — an ABSENCE scan (every ⟦ ⟧ token is
//     listed or glue), names in ⟪ ⟫ never ⟦ ⟧ (canary-2-026; the rule
//     previously lived only in repair feedback), and a frontier-position
//     check (both canary-3 Swedish failures were frontier violations;
//     replaced by the observable no-guess rule in v16.5.1, @ e7c4aed).
// BUILDER v16.4 changes (Neon's canary-2 forensic rulings, Dec 5 — 75dd903):
//   - q_carousel prompt contradiction removed: stillFresh no longer slices
//     to 6 and no longer commands "use each one again" — obeying v16.3
//     literally put 6-8 discretionary phrases into P4_fresh_heavy beats
//     against the validator's cap of 5 (canary-2 P4: 0/6 first-pass).
//     stillFresh now EXCLUDES dueBack keys (no double-listing), caps at
//     slice(0, effectiveNew.length ? 3 : 4), and the line asks for a
//     selective pick of 2-4 that fit the scene. The validator's
//     q_carousel <= 5 is unchanged (it is pedagogically right).
//   - Weave focus clause: at weave, one added clause caps discretionary
//     known/fresh weaving at 3-4 words beyond the mandatory new/due.
// BUILDER v16.3 changes (Neon's canary-1 forensic rulings, Dec 5 — 9bd813f):
//   - isSimpler effectiveNew: on a simpler-recovery stretch the effective
//     new set is EMPTY everywhere — hasNew (mix rule), the mandatory-new
//     line, and the NONE guard all read effectiveNew = isSimpler ? [] :
//     toIntroduce. In v16.2, isSimpler hid toIntroduce from the mandatory
//     line while voice16MixRule still said "At most 2 things... are new",
//     directly triggering canary-1's P6 failures (rows 016/026: invented
//     "new" words, targets=40, gloss=0).
// Builder fix (voice-16-v40-compound, pass-2 "builder-patch"): learning phrases (1–2 exposures)
// are passed into the prompt with canonical meaning + exposure count; known phrases carry
// meanings + counts too and are woven COMBINED (never "on their own"); the merged used
// openers/settings lists are no longer truncated with .slice(-16) before the fresh-setting
// pick; share is framed as a FLOOR to exceed near known material (pockets welcome), and a
// single bracketed L2 joining word may sit inside L1.
// Drop-in replacement for v38's built-in writer prompt (lodestonemain/stream index.html L4127-L4187)
// plus the bracketed-passage parser for ⟦ ⟧ (vocab) and ⟪ ⟫ (local place/person names),
// plus session-freshness helpers (rotating openers/settings, forward-only scene cursor, "what's new" summary).
//
// Carries 100% of voice-16 (language-stream/key/prompt.mjs):
//   - live second-person friend-in-your-ear narration, present moment, forward motion
//   - meaning-first new words/phrases (never bare swap, even cognates), immediate reuse next clause/sentence
//   - never fall back to L1 for introduced words; vary devices; no colon presentations; no whole-sentence translation
//   - ⟦ ⟧ on every marked word/phrase every single time
//   - ⟪ ⟫ on every local target-language place/person name (spoken in L2, never counted as new/vocab)
//   - syllabus-transparent level guidance mapped cleanly from v38's startTier/goalTier (CEFR / HSK)
//   - ~90 words (never over 110), always ending on a complete sentence
//   - anti-repeat opening rotation consuming usedOpeners[] / usedSettings[] from the user file
//
// Why the tiny 3-field JSON envelope?
// Both v38's postAiJson() (index.html L4005, L4029) and the untouched live Worker /v1/llm/chapter (L326)
// send response_format: { type: "json_object" }. Wrapping voice-16's running text inside "passage"
// keeps full compatibility with the live Worker and BYOK endpoints without changing a single voice-16 rule.

import { CLOSED_CLASS_GLUE } from "./closed-class-glue.js";

export const VOICE16_VERSION = "voice-16-v49-story-continuity";
export const BUILDER_VERSION = "v16.9";

/**
 * The closed-class grammar glue words for a language, generated from the
 * scorer's CLOSED_CLASS_WORDS (see closed-class-glue.js — never hand-edit
 * the sets here). Keyed by the language prefix of forLang ("es-AR" -> "es").
 * Returns [] for languages the scorer has no closed-class set for.
 */
export function voice16GlueWords(forLang) {
  const key = String(forLang || "").split("-")[0];
  const words = CLOSED_CLASS_GLUE[key];
  return Array.isArray(words) ? words : [];
}

export const VOICE16_VARIETY_BY_LANG = {
  "es-AR": "the everyday spoken Spanish of Buenos Aires (Rioplatense)",
  "es-MX": "the everyday spoken Spanish of Mexico City",
  "es-ES": "everyday spoken Madrid Spanish",
  "zh-CN": "everyday spoken Mandarin (Putonghua), written in simplified characters",
  "sv-SE": "everyday spoken Stockholm Swedish",
  "en-US": "everyday American English",
};

// Concrete city settings to rotate session openings (no-directive canned frames).
// Zero scripted sentences: each entry is a bare place + errand anchor. The
// engine speaks `setting` as "You're <setting>." (story-anchor-a1 CANNED_SHAPES).
// Opener rebalance (Ryan ear verdict on v43, Dec 7 2026: "it's saying like
// you're walking down the street but it shouldn't be doing that"):
//   - every entry carries a concrete `purpose` (an errand or reason to be
//     there) and a `category` from OPENING_CATEGORIES;
//   - street/transit/walking settings ("street-transit") are a small minority
//     and no category exceeds one third of a pool (verify.mjs check 38);
//   - aimless walking settings (palermo-side-street, chacarita-train,
//     belgrano-park, colegiales-laundry, chengdu-subway-exit, chengdu-bakery,
//     kungsholmen-waterfront, gamla-stan-bridge) are retired from the pools.
// Cross-session repeat suppression: story-anchor-app.js keeps a per-language
// openingHistory and passes it as usedSettings, so every entry is used once
// before any repeats; pickFreshOpeningSetting's all-used fallback is LRU.
export const OPENING_CATEGORIES = Object.freeze([
  "shop-errand", "food-drink", "home-task", "service-appointment",
  "social-visit", "leisure-activity", "work-study", "street-transit",
]);
// Words that make a setting a street/transit one, whatever its tag says.
export const STREET_TRANSIT_RE = /\b(walk\w*|stroll\w*|wander\w*|dodg\w*|street|sidewalks?|cross(es|ing)?|bridges?|stations?|subway|metro|bus|buses|tram|trains?|platforms?|kiosk|path|puddles?|waterfront|on the way|transit|commut\w*|avenues?|roads?|lanes?|plazas?|squares?|parks?|along|outside|block)\b/i;
export const OPENING_SETTINGS_BY_LANG = {
  "es-AR": [
    { id: "almagro-bookshop", area: "Almagro", category: "shop-errand", purpose: "a cheap dictionary for your Spanish", setting: "hunting for a cheap secondhand dictionary at a bookshop on Avenida Corrientes" },
    { id: "caballito-verduleria", area: "Caballito", category: "shop-errand", purpose: "fruit for a fruit salad", setting: "buying peaches for a fruit salad at a stall near Parque Rivadavia" },
    { id: "san-telmo-hardware", area: "San Telmo", category: "shop-errand", purpose: "a washer to fix the leaking sink", setting: "searching for a sink washer at a tiny hardware shop in San Telmo" },
    { id: "abasto-pharmacy", area: "Abasto", category: "shop-errand", purpose: "collect your prescription", setting: "picking up your prescription at a corner pharmacy in Abasto" },
    { id: "flores-fabric-shop", area: "Flores", category: "shop-errand", purpose: "buttons to mend your coat", setting: "choosing buttons to fix your coat at a fabric shop in Flores" },
    { id: "villa-crespo-bakery", area: "Villa Crespo", category: "food-drink", purpose: "croissants for your coworkers", setting: "ordering a dozen croissants for your coworkers at a bakery in Villa Crespo" },
    { id: "monserrat-pizzeria", area: "Monserrat", category: "food-drink", purpose: "dinner for your friends", setting: "picking up two pizzas for your friends at a pizzeria in Monserrat" },
    { id: "barracas-kitchen", area: "Barracas", category: "home-task", purpose: "stop the kitchen tap dripping", setting: "fixing a dripping tap in your apartment kitchen in Barracas" },
    { id: "colegiales-move-in", area: "Colegiales", category: "home-task", purpose: "settle into the new apartment", setting: "unpacking boxes of dishes in your new apartment in Colegiales" },
    { id: "parque-patricios-balcony", area: "Parque Patricios", category: "home-task", purpose: "save a dying basil plant", setting: "repotting a wilting basil plant on your balcony in Parque Patricios" },
    { id: "recoleta-barbershop", area: "Recoleta", category: "service-appointment", purpose: "a haircut before a wedding", setting: "getting a haircut before a wedding at a barbershop in Recoleta" },
    { id: "balvanera-post-office", area: "Balvanera", category: "service-appointment", purpose: "your sister's birthday parcel", setting: "sending a birthday parcel to your sister from the post office in Balvanera" },
    { id: "belgrano-bank", area: "Belgrano", category: "service-appointment", purpose: "open a bank account", setting: "opening a bank account at a branch on Avenida Cabildo in Belgrano" },
    { id: "san-cristobal-cafe", area: "San Cristóbal", category: "social-visit", purpose: "catch up with a friend", setting: "meeting a friend for coffee at a café in San Cristóbal" },
    { id: "villa-pueyrredon-neighbor", area: "Villa Pueyrredón", category: "social-visit", purpose: "help a neighbor with a heavy mirror", setting: "helping your neighbor hang a heavy mirror in her living room" },
    { id: "villa-ortuzar-grill", area: "Villa Ortúzar", category: "social-visit", purpose: "cook for your friends", setting: "lighting the grill for your friends on a back patio in Villa Ortúzar" },
    { id: "la-boca-tango", area: "La Boca", category: "leisure-activity", purpose: "join a tango class", setting: "signing up for a tango class at a dance hall in La Boca" },
    { id: "chacarita-copy-shop", area: "Chacarita", category: "work-study", purpose: "print your résumé for an interview", setting: "printing your résumé for an interview at a copy shop in Chacarita" },
    { id: "boedo-bus-stop", area: "Boedo", category: "street-transit", purpose: "get to the dentist", setting: "waiting for the bus to the dentist on Avenida San Juan in Boedo" },
    { id: "san-nicolas-newsstand", area: "San Nicolás", category: "street-transit", purpose: "top up your transit card", setting: "topping up your transit card at a street kiosk in San Nicolás" },
  ],
  "zh-CN": [
    { id: "chengdu-breakfast-stall", area: "Wuhou", category: "food-drink", purpose: "breakfast before work", setting: "ordering spicy noodles before work at a breakfast stall in Chengdu" },
    { id: "chengdu-hotpot", area: "Qingyang", category: "food-drink", purpose: "a table for a group dinner", setting: "booking a table for six at a hotpot restaurant in Chengdu" },
    { id: "chengdu-produce-market", area: "Qingyang", category: "shop-errand", purpose: "groceries for dinner", setting: "buying greens and tofu for dinner at a wet market in Chengdu" },
    { id: "chengdu-pharmacy", area: "Jinniu", category: "shop-errand", purpose: "medicine for your roommate", setting: "buying cough medicine for your roommate at a pharmacy in Chengdu" },
    { id: "chengdu-stationery", area: "Chenghua", category: "shop-errand", purpose: "supplies for class", setting: "buying notebooks and pens for class at a stationery shop in Chengdu" },
    { id: "chengdu-phone-repair", area: "Gaoxin", category: "service-appointment", purpose: "fix a cracked phone screen", setting: "getting your cracked phone screen fixed at a repair stall in Chengdu" },
    { id: "chengdu-clinic", area: "Wuhou", category: "service-appointment", purpose: "a checkup", setting: "checking in for a checkup at a neighborhood clinic in Chengdu" },
    { id: "chengdu-apartment-kitchen", area: "Chenghua", category: "home-task", purpose: "dinner for guests", setting: "cooking rice and greens for guests in your apartment kitchen in Chengdu" },
    { id: "chengdu-balcony-laundry", area: "Jinniu", category: "home-task", purpose: "get the laundry up before the rain", setting: "hanging laundry on your apartment balcony before the rain comes" },
    { id: "chengdu-tea-courtyard", area: "Jinjiang", category: "social-visit", purpose: "catch up with an old classmate", setting: "meeting an old classmate for tea at a teahouse in Chengdu" },
    { id: "chengdu-mahjong", area: "Jinjiang", category: "leisure-activity", purpose: "a game with the neighbors", setting: "joining your neighbors for a game of mahjong in a courtyard in Chengdu" },
    { id: "chengdu-scooter-charge", area: "Wuhou", category: "street-transit", purpose: "charge the scooter for the ride home", setting: "wheeling your low-battery scooter to a charging post near your office" },
  ],
  "sv-SE": [
    { id: "sodermalm-bakery", area: "Södermalm", category: "food-drink", purpose: "buns for your coworkers", setting: "buying cardamom buns for your coworkers at a corner bakery in Södermalm" },
    { id: "vasastan-grocery", area: "Vasastan", category: "shop-errand", purpose: "breakfast groceries", setting: "buying apples and milk for breakfast at the grocery store in Vasastan" },
    { id: "hammarby-florist", area: "Hammarby Sjöstad", category: "shop-errand", purpose: "flowers for a birthday", setting: "choosing flowers for a friend's birthday at a florist in Hammarby Sjöstad" },
    { id: "kungsholmen-pharmacy", area: "Kungsholmen", category: "shop-errand", purpose: "allergy medicine", setting: "picking up allergy medicine at the pharmacy on Kungsholmen" },
    { id: "hornstull-bike-shop", area: "Hornstull", category: "service-appointment", purpose: "fix a flat bike tire", setting: "getting a flat bike tire fixed at a repair shop in Hornstull" },
    { id: "norrmalm-post-office", area: "Norrmalm", category: "service-appointment", purpose: "a package for your parents", setting: "sending a package to your parents from the post office in Norrmalm" },
    { id: "solna-laundry-room", area: "Solna", category: "home-task", purpose: "book a laundry time", setting: "booking a laundry time on the board in your basement in Solna" },
    { id: "aspudden-bookshelf", area: "Aspudden", category: "home-task", purpose: "put the new bookshelf together", setting: "assembling a new bookshelf in your apartment in Aspudden" },
    { id: "midsommarkransen-kitchen", area: "Midsommarkransen", category: "home-task", purpose: "dinner for friends", setting: "cooking pea soup for friends in your kitchen in Midsommarkransen" },
    { id: "birkastan-cafe", area: "Birkastan", category: "social-visit", purpose: "catch up with an old friend", setting: "meeting an old friend for coffee at a small café in Birkastan" },
    { id: "gamla-stan-move", area: "Gamla Stan", category: "social-visit", purpose: "help a friend move in", setting: "helping a friend carry boxes up to her new flat in Gamla Stan" },
    { id: "tensta-language-school", area: "Tensta", category: "work-study", purpose: "enroll in a language class", setting: "signing up for a language class at the adult school in Tensta" },
    { id: "liljeholmen-climbing", area: "Liljeholmen", category: "leisure-activity", purpose: "your first climbing lesson", setting: "renting climbing shoes for your first lesson at a gym in Liljeholmen" },
    { id: "ostermalm-tram", area: "Östermalm", category: "street-transit", purpose: "get to a job interview", setting: "waiting for the tram to a job interview in Östermalm" },
  ],
};

// v16.8.1 (Fix 2, C2): the city each canned opening pool actually lives in.
// A picked opening is always located here — never in the caller's
// narratorCity, which produced "Córdoba (Almagro)" / "Uppsala (Södermalm)".
export const OPENING_CITY_BY_LANG = {
  "es-AR": "Buenos Aires",
  "zh-CN": "Chengdu",
  "sv-SE": "Stockholm",
};

// v16.8.1 (Fix 2, C2): a typed scene that already names a time of day
// rules the clock — the builder then omits its own day/time label.
export const TIME_CUE_RE = /\b(morning|mornings|dawn|sunrise|breakfast|noon|midday|lunch|lunchtime|afternoon|evening|evenings|dusk|sunset|dinner|tonight|night|nights|midnight|late|insomnia|sleepless|bedtime|overnight|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i;

/**
 * Pick a fresh opening setting for a session that is NOT in usedSettings / usedOpeners / recentScenes.
 * When all settings in the pool have been visited, returns the least-recently-used one (usedSettings order).
 * v16.8.1: an optional numeric openingSeed (narratorState.openingSeed) selects
 * among the fresh entries instead of sceneNumber, so stateless callers rotate
 * across the WHOLE pool rather than always landing on index 0.
 */
export function pickFreshOpeningSetting(forLang = "es-AR", narratorState = {}) {
  const pool = OPENING_SETTINGS_BY_LANG[forLang] || OPENING_SETTINGS_BY_LANG["es-AR"];
  const seedRaw = Number(narratorState?.openingSeed);
  const pickIdx = Number.isFinite(seedRaw) && seedRaw >= 0
    ? Math.floor(seedRaw)
    : Math.max(0, Number(narratorState?.sceneNumber || 0));
  const used = new Set([
    ...(Array.isArray(narratorState?.usedSettings) ? narratorState.usedSettings : []),
    ...(Array.isArray(narratorState?.usedOpeners) ? narratorState.usedOpeners : []),
    ...(Array.isArray(narratorState?.recentScenes) ? narratorState.recentScenes : []),
  ].map((s) => String(s || "").trim().toLowerCase()).filter(Boolean));

  const fresh = pool.filter((item) => !used.has(item.id.toLowerCase()) && !used.has(item.area.toLowerCase()));
  if (fresh.length) {
    const idx = pickIdx % fresh.length;
    return fresh[idx];
  }
  // All visited: least-recently-used first. An entry's recency is its LAST
  // position in usedSettings (oldest = smallest); entries excluded only via
  // usedOpeners/recentScenes count as oldest. The old rule (any entry but the
  // last 3, picked by seed) could hand back the 4th-most-recent setting; LRU
  // rotates the whole pool before anything repeats. Ties keep pool order.
  const usedSettingsList = (Array.isArray(narratorState?.usedSettings) ? narratorState.usedSettings : [])
    .map((s) => String(s || "").trim().toLowerCase());
  const lastUse = (item) => Math.max(usedSettingsList.lastIndexOf(item.id.toLowerCase()), usedSettingsList.lastIndexOf(item.area.toLowerCase()));
  let best = pool[0];
  for (const item of pool) if (lastUse(item) < lastUse(best)) best = item;
  return best;
}

/**
 * Advance narrator/session freshness state strictly FORWARD in the user file.
 * Persists usedOpeners (cap 24), usedSettings (cap 24), recentScenes (cap 12),
 * monotonic sceneNumber, beatCounter, and lastSessionDelta for the UI "What's new" line.
 */
export function advanceFreshnessState(prevNarrator = {}, update = {}, nowIso = new Date().toISOString()) {
  const prev = (prevNarrator && typeof prevNarrator === "object") ? prevNarrator : {};
  const u = (update && typeof update === "object") ? update : {};
  const dedupPush = (arr, val, maxLen) => {
    const clean = String(val || "").trim();
    const base = Array.isArray(arr) ? arr.map((x) => String(x || "").trim()).filter(Boolean) : [];
    if (!clean) return base.slice(-maxLen);
    return [...base.filter((x) => x.toLowerCase() !== clean.toLowerCase()), clean].slice(-maxLen);
  };

  const prevSceneNum = Math.max(0, Number(prev.sceneNumber || 0));
  const nextSceneNum = u.isSimpler ? Math.max(1, prevSceneNum) : prevSceneNum + 1;
  const prevBeat = Math.max(0, Number(prev.beatCounter || 0));
  const nextBeat = u.isSimpler ? prevBeat : prevBeat + 1;

  const openerId = String(u.openerId || u.currentScene || "").trim();
  const setting = String(u.setting || u.activity || "").trim();
  const prevSetting = String(prev.currentSetting || prev.activity || "").trim();

  return {
    ...prev,
    area: String(u.area || prev.area || "").trim(),
    currentScene: String(u.currentScene || openerId || prev.currentScene || "").trim(),
    currentSetting: setting || prevSetting,
    activity: String(u.activity || setting || prev.activity || "").trim(),
    openThread: String(u.openThread || prev.openThread || "").trim(),
    nextSceneId: String(u.nextSceneId || u.nextScene || "").trim(),
    sceneNumber: nextSceneNum,
    beatCounter: nextBeat,
    usedOpeners: u.isSessionStart && openerId ? dedupPush(prev.usedOpeners, openerId, 24) : (Array.isArray(prev.usedOpeners) ? prev.usedOpeners.slice(-24) : []),
    usedSettings: setting ? dedupPush(prev.usedSettings, u.settingId || openerId || setting, 24) : (Array.isArray(prev.usedSettings) ? prev.usedSettings.slice(-24) : []),
    recentScenes: openerId ? dedupPush(prev.recentScenes, openerId, 12) : (Array.isArray(prev.recentScenes) ? prev.recentScenes.slice(-12) : []),
    lastChangedSummary:
      prevSetting && setting && prevSetting !== setting
        ? `${prevSetting} → ${setting}`
        : (setting || prev.lastChangedSummary || ""),
    lastUpdatedAt: nowIso,
  };
}

/**
 * Compute the compact visible "What's new" proof-of-change line for the player UI:
 *   "New this week: 7 words · Scene #14 · Almagro bookshop → Caballito stall"
 */
export function buildWhatsNewSummary({ narratorState = {}, heardConcepts = {}, forLang = "es-AR", nowMs = Date.now() }) {
  const weekCutoff = nowMs - 7 * 86400 * 1000;
  let newThisWeek = 0;
  let masteredCount = 0;
  for (const c of Object.values(heardConcepts || {})) {
    if (!c || (c.lang && c.lang !== forLang)) continue;
    if (c.status === "known") masteredCount++;
    const ts = Date.parse(c.firstHeardAt || c.lastHeardAt || "");
    if (Number.isFinite(ts) && ts >= weekCutoff) newThisWeek++;
  }
  const sceneNum = Math.max(1, Number(narratorState?.sceneNumber || 1));
  const delta = String(narratorState?.lastChangedSummary || narratorState?.currentSetting || "").trim();
  const parts = [
    `New this week: ${newThisWeek} word${newThisWeek === 1 ? "" : "s"}`,
    `Scene #${sceneNum}`,
    delta ? delta.slice(0, 56) : `${masteredCount} mastered`,
  ];
  return {
    text: parts.join(" · "),
    newThisWeek,
    sceneNumber: sceneNum,
    masteredCount,
    delta,
  };
}

/**
 * Map v38's 0..6 proficiency band (sIdx) to voice-16's 4 modes (weave | braid | lean | full)
 * and target share without changing v38's CEFR / HSK tier labels.
 */
export function v38BandToVoice16Mode(sIdx) {
  const idx = Math.max(0, Math.min(6, Number(sIdx) || 0));
  if (idx <= 1) return { mode: "weave", share: idx === 0 ? 0.08 : 0.22, len: 5, fresh: idx === 0 ? 2 : 3 };
  if (idx <= 3) return { mode: "braid", share: idx === 2 ? 0.42 : 0.58, len: 9, fresh: 2 };
  if (idx <= 5) return { mode: "lean", share: idx === 4 ? 0.78 : 0.90, len: 16, fresh: 3 };
  return { mode: "full", share: 1.0, len: 22, fresh: 3 };
}

export function targetIsMarkedMode(mode) {
  return mode === "weave" || mode === "braid";
}

/**
 * Normalize a phrase entry for the prompt. Accepts a plain string ("mango verde"),
 * a legacy "phrase = meaning" string, or an object { p | phrase, m | meaning,
 * exposures | heard | count }. Returns { p, m, exposures } or null.
 */
export function voice16PhraseEntry(raw) {
  if (raw && typeof raw === "object") {
    const p = String(raw.p ?? raw.phrase ?? "").trim();
    if (!p) return null;
    const m = String(raw.m ?? raw.meaning ?? "").trim();
    const n = Number(raw.exposures ?? raw.heard ?? raw.count);
    return { p, m, exposures: Number.isFinite(n) && n > 0 ? Math.floor(n) : null };
  }
  const s = String(raw || "").trim();
  if (!s) return null;
  const eq = s.indexOf(" = ");
  if (eq > 0) return { p: s.slice(0, eq).trim(), m: s.slice(eq + 3).trim(), exposures: null };
  return { p: s, m: "", exposures: null };
}

/** Render one phrase entry as "⟦phrase⟧ = meaning (heard N×)" (parts omitted when unknown). */
export function voice16PhraseLabel(e) {
  let out = `⟦${e.p}⟧`;
  if (e.m) out += ` = ${e.m}`;
  if (e.exposures != null) out += ` (heard ${e.exposures}×)`;
  return out;
}

export function voice16MixRule({ mode, share, len, fresh, hasNew = true, glueWords = [] }, L1, L2) {
  const pc = Math.round(share * 100);
  if (mode === "weave") {
    if (share >= 0.09) {
      // v16.6 (Neon weave ruling, 176e497): sIdx == 1 ONLY — concrete
      // word-budget scaffolding (the braid treatment, v16.2), the
      // scorer's glue rendered with the braid boundary (v16.5.1's
      // checklist already promised "or a grammar glue word" while the
      // weave rule never showed the glue), and an explicit
      // anti-word-salad clause: forcing the old 16% floor from
      // starved sIdx-1 states made repairs collapse into comma-lists
      // like ⟦Grupp, risk, alltid.⟧ that false-passed. sIdx == 0
      // (share < 0.09) keeps the v16.5.1 text below, byte-identical.
      const glueList = Array.isArray(glueWords) && glueWords.length
        ? ` (the glue words for ${L2} are exactly these: ${glueWords.join(", ")})`
        : "";
      const budget = `Word budget for this stretch: land ~16–22 words of ${L2} in a ~95-word stretch (~18–22% ${L2}). Reach it with 1–2 short grammatical whole ${L2} sentences (3–5 words each, inside ⟦ ⟧) built from your listener's ${hasNew ? "known, due, and new" : "known and due"} words plus basic grammar glue ONLY${glueList} — NEVER put unlisted content nouns, verbs, adjectives, locatives, or numbers inside ⟦ ⟧ even if they feel basic or fit the scene; keep any unlisted scene detail in ${L1} — plus combined 2-word weaves of listed words across the remaining ${L1} sentences. Every multi-word ⟦ ⟧ pocket must be a real, grammatical ${L2} phrase or short sentence — never a comma-list of disconnected vocab words.`;
      const focus = `Keep this stretch focused: beyond your mandatory ${hasNew ? "new/due" : "due"} words, weave in at most 3–4 of the known/fresh words that fit this scene — weaving those chosen words plus the mandatory ${hasNew ? "new/due" : "due"} words into the 1–2 short grammatical ${L2} mini-pockets above (at most 2–3× per phrase) is how you reach the ~16–22 word budget without repeating any phrase 4+ times or parading 6+ words.`;
      if (!hasNew) {
        return `Speak live in ${L1}, introducing NO new ${L2} words in this stretch. ${budget} ${focus} Keep reusing earlier ${L2} words on purpose across your sentences — combined, never on their own — never falling back to ${L1} for any of them and never crowding three unrelated ${L2} items into one sentence. ${L2} lands where you would take a breath anyway. Treat ${pc}% ${L2} as a floor, not a ceiling.`;
      }
      return `Speak live in ${L1}, bringing in two or three new everyday ${L2} words or phrases (not four), each introduced meaning-first in a different way and used again straight away. ${budget} ${focus} Keep reusing both new and earlier ${L2} words on purpose across your sentences so the ${L2} grows steadily, never falling back to ${L1} for any introduced word. ${L2} lands where you would take a breath anyway. Treat ${pc}% ${L2} as a floor, not a ceiling.`;
    }
    if (!hasNew) {
      return `Speak live in ${L1}, introducing NO new ${L2} words in this stretch. Keep reusing earlier ${L2} words on purpose across your sentences — combined, never on their own — never falling back to ${L1} for any of them and never crowding three unrelated ${L2} items into one sentence. ${L2} lands where you would take a breath anyway; a single bracketed ${L2} joining word may sit inside ${L1}. Treat ${pc}% ${L2} as a floor, not a ceiling: every stretch reaches at least that much ${L2}, and short runs of whole ${L2} sentences built only from phrases your listener already knows are welcome pockets that push past it — and every pocket sentence still goes inside ⟦ ⟧, word for word.`;
    }
    return `Speak live in ${L1}, bringing in two everyday ${L2} words meaning-first, using each again straight away, and reusing earlier ${L2} words on purpose whenever they come up.`;
  }
  if (mode === "braid") {
    // v16.2: word-budget scaffolding replaces the sentence-only ratio.
    const newClause = hasNew
      ? `At most ${fresh} things in this stretch are new to your listener.`
      : `NOTHING in this stretch is new to your listener — introduce zero new ${L2} words.`;
    // v16.5: the glue boundary is explicit and the glue itself is the
    // scorer's closed-class set for this language (generated, see
    // voice16GlueWords) — "everyday Tier-1 glue" licensed the model to
    // bracket any content word that felt basic (canary-3 anatomy).
    const glueList = Array.isArray(glueWords) && glueWords.length
      ? ` (the glue words for ${L2} are exactly these: ${glueWords.join(", ")})`
      : "";
    if (share >= 0.50) {
      // v16.8 (Neon ecb4c1b Step 2.1): braid at sIdx 3 (wantShare 0.58)
      // gets its own budget — v16.7 shared sIdx 2's ~40–50-word rule,
      // which scaffolds a 33–45% share against sIdx 3's 48% floor
      // (batch-1 sIdx 3: FP 2/36, medians 35–44%). sIdx 2 (share 0.42)
      // keeps the v16.7 text below, byte-identical.
      return `Write about 60% of the passage in ${L2} (~55–65 words of ${L2} in a ~95-word stretch): 6–8 short whole ${L2} sentences (7–10 words each, each inside ⟦ ⟧) built from your listener's known, due, and new words plus basic grammar glue ONLY${glueList} — NEVER put unlisted content nouns, verbs, adjectives, locatives, or numbers inside ⟦ ⟧ even if they feel basic or fit the scene; keep any unlisted scene detail in ${L1} — alternating with brief ${L1} bridging and gloss clauses (~30–40 words of ${L1}). Common everyday ${L2} gets no ${L1} beside it at all; only a rarer word gets its ${L1} meaning next to it, once. A ${L2} phrase is never followed by its translation. ${newClause} That comes to at least ${pc}% ${L2} — a floor to exceed whenever the material is familiar, never a ceiling.`;
    }
    return `Write roughly HALF the passage in ${L2} (~40–50 words of ${L2} in a ~95-word stretch): 4–5 short whole ${L2} sentences (6–9 words each, each inside ⟦ ⟧) built from your listener's known, due, and new words plus basic grammar glue ONLY${glueList} — NEVER put unlisted content nouns, verbs, adjectives, locatives, or numbers inside ⟦ ⟧ even if they feel basic or fit the scene; keep any unlisted scene detail in ${L1} — alternating with short ${L1} sentences that also weave in bracketed ${L2} words. Common everyday ${L2} gets no ${L1} beside it at all; only a rarer word gets its ${L1} meaning next to it, once. A ${L2} phrase is never followed by its translation. ${newClause} That comes to at least ${pc}% ${L2} — a floor to exceed whenever the material is familiar, never a ceiling.`;
  }
  if (mode === "lean") {
    const m = share > 0.9 ? 5 : share > 0.8 ? 4 : 3;
    // v16.8.1 (Fix 1, C1): the L1 aside is a framed clause beat — it
    // closes on a dash or comma before the L2 resumes, never a bare
    // gloss spliced inside an L2 phrase.
    return `You speak ${L2}, in short clear sentences of up to ${len} words with everyday vocabulary. About once every ${m} sentences you say a few words in ${L1} that carry the thread forward (never a translation of what you just said), then go straight back to ${L2}. Each ${L1} aside is its own spoken beat set off with a dash or comma — never a bare ${L1} word or dictionary gloss dropped inside an ${L2} phrase. That comes to at least ${pc}% ${L2} — a floor to exceed whenever the material is familiar, never a ceiling.`;
  }
  // v16.8 (Neon ecb4c1b Step 2.4): full mode reconciled with mandatory
  // meaning-first introduction — v16.7's flat "You speak only L2"
  // contradicted hasNew (a new word's L1 meaning must be spoken first).
  if (hasNew) {
    // v16.8.1 (Fix 1, C1): the 1–3 word bare gloss became a 3–8 word
    // spoken aside closing on a dash or comma before the L2 phrase.
    return `You speak ${L2}, the way you would to a local friend, unhurried and clear — the ONLY ${L1} allowed is, once before each mandatory new word's first appearance, a natural 3–8 word spoken ${L1} aside inside ⟦ ⟧ that closes on a dash or comma before the ${L2} phrase (zero other ${L1}).`;
  }
  return `You speak only ${L2}, the way you would to a local friend, unhurried and clear — zero ${L1} and zero ⟦ ⟧ brackets.`;
}

/**
 * Drop-in replacement builder for sysPrompt + userPrompt inside v38's callLiveChapterLlm()
 * (lodestonemain/stream index.html L4127-L4170).
 * Consumes usedOpeners[] and usedSettings[] from userFile.languages[lang].narrator so no session
 * ever repeats a previously used starting scene or opening hook.
 * BUILDER v16.1: also consumes contextDirective ({ text, setAt, source } — the skeleton
 * key's standing typed input; its text, when present, IS the scene frame and overrides
 * the canned opening settings) and the skeleton key's mandatory picks (introducePhrases,
 * duePhrases), which are rendered as MANDATORY lines, never optional seeds.
 */
export function buildV38Voice16Prompts({
  baseLabel,          // e.g. "English"
  langLabel,          // e.g. "Spanish"
  forLang,            // e.g. "es-AR", "zh-CN", "sv-SE"
  sIdx,               // 0..6 starting tier index
  startTier,          // { code, label } e.g. { code: "A1", label: "A1 · Foundations" }
  goalTier,           // { code, label } e.g. { code: "B1", label: "B1 · Conversational" }
  narratorName,       // never spoken aloud per voice-16
  narratorWhere,      // e.g. "Buenos Aires (Almagro)"
  narratorCity,       // e.g. "Buenos Aires"
  narratorActivity,   // current forward scene/setting
  narratorFacts = [], // short life facts from rituals/ongoingArcs (offered 1 at a time)
  narratorState = {}, // persisted userFile.languages[lang].narrator
  usedOpeners = [],   // persisted session opener IDs/hooks already used (never repeat!)
  usedSettings = [],  // persisted settings/venues already used
  recentScenes = [],  // recent scene IDs to stay strictly forward past
  knownPhrases = [],  // phrases already known (≥3 exposures): strings or { p, m, exposures } (max 12)
  learningPhrases = [], // phrases heard only 1–2 times: strings or { p, m, exposures } (max 6) — still fresh, cluster these
  introducePhrases = [], // MANDATORY skeleton-key picks to introduce this stretch: [{ p, m }] — never optional
  duePhrases = [],    // MANDATORY skeleton-key due picks to bring back this stretch: [{ p, m }] — never optional
  contextDirective = null, // standing typed input from the skeleton key's session context: string or { text, setAt, source } — when its text is present it IS the scene frame
  freshSeeds = [],    // optional scene-aligned seeds [{ p, m }]
  world,              // { dayName, timeOfDay } — v16.8.1: null/omitted => no day/time label at all
  openingSeed = null, // v16.8.1 (Fix 2): optional integer that rotates the canned opening across the whole pool
  momentDesc,        // listener's current moment (offered on start, resume, and occasionally)
  beatNum = 0,        // monotonic forward beat counter (0 only on brand-new user; >0 resumes forward)
  isSessionStart = false, // true on first passage of a listening session (even when resuming forward!)
  isSimpler = false,
  hasResume = false,
  resumeGap = "",     // e.g. "twenty minutes", "a day"
  lastTail = "",      // trailing ~60 words of previous passage (plain, no brackets)
  prevScene = "",
  storyThread = null, // v16.9: buildAiPromptSlice().storyThread — { mode, beatNum, frozen, thread, pivotFrom, directive }; null => fresh_open
}) {
  const L1 = baseLabel || "English";
  const L2 = langLabel || "Spanish";
  const variety = VOICE16_VARIETY_BY_LANG[forLang] || `everyday spoken ${L2}`;
  const band = v38BandToVoice16Mode(sIdx);
  const l2Marked = targetIsMarkedMode(band.mode);
  const MARKED = l2Marked ? L2 : L1;
  const OTHER = l2Marked ? L1 : L2;
  const namesRule = l2Marked
    ? ` Put every local ${L2} name of a place or person between ⟪ and ⟫ (not ⟦ ⟧) so it is spoken in ${L2} without counting as a new word.`
    : "";

  const mergedUsedOpeners = [...new Set([
    ...(Array.isArray(usedOpeners) ? usedOpeners : []),
    ...(Array.isArray(narratorState?.usedOpeners) ? narratorState.usedOpeners : []),
  ].map((x) => String(x || "").trim()).filter(Boolean))];

  const mergedUsedSettings = [...new Set([
    ...(Array.isArray(usedSettings) ? usedSettings : []),
    ...(Array.isArray(narratorState?.usedSettings) ? narratorState.usedSettings : []),
    ...(Array.isArray(recentScenes) ? recentScenes : []),
    ...(Array.isArray(narratorState?.recentScenes) ? narratorState.recentScenes : []),
  ].map((x) => String(x || "").trim()).filter(Boolean))];
  // NOTE: no .slice(-16) on the merged lists — the FULL used history goes into the
  // fresh-setting pick below, so settings older than 16 entries stay ineligible
  // instead of silently becoming fresh again (spike finding).

  // The listener's typed input, when present, IS the scene frame: it overrides
  // the canned opening settings entirely (no fresh-setting pick, no canned
  // neighborhood) and the whole stretch lives inside it.
  const directiveText = (typeof contextDirective === "string"
    ? contextDirective
    : String(contextDirective?.text || "")).trim();

  // v16.9: continuity mode from the skeleton key's storyThread slice.
  const story = resolveV169Continuity(storyThread, directiveText);
  // v16.9 forward arc (389db88): the slice's projection, re-sanitized.
  const arcView = resolveV169Arc(storyThread && storyThread.arc);
  const continuing = story.mode === "continue_thread";
  const pivoting = story.mode === "mid_story_pivot";

  // Pick a guaranteed fresh opening setting ONLY on a fresh_open beat
  // without a typed directive (v16.9: suppressed completely while a thread
  // continues or pivots; lastTail no longer gates it).
  const pickedFresh = !directiveText && story.mode === "fresh_open"
    ? pickFreshOpeningSetting(forLang, {
        ...narratorState,
        usedOpeners: mergedUsedOpeners,
        usedSettings: mergedUsedSettings,
        ...(openingSeed != null ? { openingSeed } : {}),
      })
    : null;

  const activeSetting = directiveText
    ? directiveText
    : pickedFresh
      ? pickedFresh.setting
      : (narratorActivity || narratorState?.currentSetting || `out in ${narratorCity}`);
  // v16.8.1 (Fix 2): a picked canned opening is located in its own pool
  // city, never the caller's narratorCity (no city/area mashups).
  const activeWhere = pickedFresh
    ? `${OPENING_CITY_BY_LANG[forLang] || narratorCity || "Buenos Aires"} (${pickedFresh.area})`
    : narratorWhere;
  // v16.8.1 (Fix 2): day/time label — omitted when world is absent or the
  // typed scene already carries a time cue; never defaulted.
  const timeLabel = world && (world.dayName || world.timeOfDay) && !(directiveText && TIME_CUE_RE.test(directiveText))
    ? [world.dayName, world.timeOfDay].filter(Boolean).join(" ")
    : "";

  const sysPrompt = [
    `You are a close friend talking live into your listener's ear, in the present moment, walking them through a moment as it unfolds around THEM. Speak TO your listener and place them in the scene from the first sentence — "you step up to the counter", "right in front of you", "your hand on the door" — in short, plain sentences with casual spoken linkers, never written prose, literary scene-setting, past-tense summaries, or stacked adjectives. This is not a diary and not a report of your own day: never narrate your own life as stage direction, never invent a biography for yourself, never walk through your day while your listener watches. First person is allowed only as a brief casual friend aside ("here I'd say...", "I love that one") — a seasoning, never the frame; the moment is always the listener's. Your listener cannot answer, so carry them forward and move on. Time moves forward; never repeat an earlier scene or opener. Rotate fresh everyday settings and opening angles every session — never reuse any listed used opener or setting. Never greet, introduce yourself, quiz, recap, encourage, sign off, or say your name — launch straight in, with your listener already there.`,

    `You are bilingual in ${L1} and ${L2} (${variety}) and know how much ${L2} your listener has. Talking live includes offering your listener how things are said in ${L2}: you may step out for a beat to offer a phrase and dip back in out loud. For every new ${L2} word or phrase, always put the ${L1} meaning first and then the ${L2} word — never say a new ${L2} word before its ${L1} meaning, and never swap one in bare (even a cognate). Right after introducing each new ${L2} word, use that ${L2} word again straight away in the very next clause or sentence. From then on, never go back to the ${L1} word for it: repeat the ${L2} word on purpose whenever that thing comes up in this stretch or later stretches (letting it grow slightly when natural). Mostly give the word plainly and move on — never invent remarks about a word, and do not announce where words are from unless told. Never reuse any device in one stretch: not the same intro pattern, not the same kind of remark, not the same opener. Never translate a whole sentence or use a colon to present a phrase. Keep every ${L2} phrase natural local speech.${forLang === "es-AR" ? " Always use consistent Rioplatense voseo (vos / tenés / podés / sos / mirá) across all levels — never mix tú and vos." : ""}`,

    // v16.8 (Neon ecb4c1b Step 2.2): branched on l2Marked — the l2Marked
    // text is verbatim v16.7; the !l2Marked text replaces the copy-pasted
    // "EVERY target span ... all inside ⟦ ⟧" sentence, which described
    // L2 bracketing while MARKED is L1 at lean/full.
    l2Marked
      ? `This is spoken aloud by a speech engine, so inside "passage" write only the words to be spoken, as plain running sentences. Put every ${MARKED} word or phrase between ⟦ and ⟧ every single time, even one you used before — EVERY target span: single words, joining words, and whole pocket sentences built from phrases your listener already knows, all inside ⟦ ⟧.${namesRule} Everything outside brackets is ${OTHER}. The ${L2} share for this stretch is a floor to exceed near known material, never a ceiling. ${L2} pockets stay in the second person, about your listener ("you"), unless you are explicitly quoting someone's dialogue or making a brief friend aside — never an unframed "I" narrating your listener's own actions.`
      : `This is spoken aloud by a speech engine, so inside "passage" write only the words to be spoken, as plain running sentences. Put every ${L1} word or phrase (brief asides or a new word's ${L1} meaning) between ⟦ and ⟧ every single time. Everything outside brackets is ${L2}. The ${L2} share for this stretch is a floor to exceed near known material, never a ceiling.`,

    `Single Continuous Micro-Story Rule: Hold ONE continuous physical situation across the entire ~95-word stretch — at most 1–2 causally connected moments (so / because / then), never a rapid-fire list of unrelated props or sudden passersby popping in one per sentence. When an assigned word doesn't physically sit in the room (e.g., 'circus clown' or 'illegal' in a bookshop), weave it into the SAME thread via speech, a thought/comparison, a phone message, or a detail of the object already in your listener's hand — NEVER spawn a random new character, animal, or unrelated flyer just to check off a word.`,

    `Stay mid-flow: pick up right where the story so far stops (on an opening beat, launch straight into one grounded moment), run about 95 words (80–110 words), and always finish your last sentence completely with a period (never trail off mid-sentence), leaving the moment moving forward rather than wrapping up.`,

    `Return ONLY valid JSON with this exact minimal shape: {"passage":"<plain running sentences with ⟦...⟧ and ⟪...⟫>","focus":[{"p":"<introduced or reused ${L2} word/phrase, NEVER place/person names>","m":"<short ${L1} meaning>","role":"new|reinforce"}],"narratorUpdate":{"openerId":"<short-unique-scene-slug>","scene":"<place + moment your listener is in, in ${L1}, max 70 characters>","cast":["<each person or animal actively in the scene, in ${L1}, 0–4 items, max 32 characters each>"],"beatSummary":"<ONE ${L1} clause: what happened in this stretch, max 80 characters, no brackets, no quotes, never a copied passage sentence>","openHook":"<the single trailing action or question carrying into the next stretch, in ${L1}, max 80 characters>"}}. In "focus", assign "role":"new" ONLY to the exact assigned new words/phrases listed under "New in this stretch" — never to composite mini-pockets, combined sentences, or known/still-fresh/due words (omit composite mini-pockets from "focus" or mark them "role":"reinforce", and if "New in this stretch" is NONE, use "role":"reinforce" on every item).`,
  ].join("\n\n");

  const includeTheirs = beatNum === 0 || isSessionStart || hasResume || (beatNum % 12 === 6);
  // v16.2: braid+ states carry rich solid pools (25–40 words) — show up to
  // 18 in play there; weave keeps the tighter 12.
  // v16.8 (Neon ecb4c1b Step 2.1): sIdx >= 3 shows up to 24 — the sIdx 3
  // braid budget (~55–65 L2 words) needs the wider pool in view.
  const sIdxNum = Number(sIdx) || 0;
  const inPlay = knownPhrases.map(voice16PhraseEntry).filter(Boolean)
    .slice(0, sIdxNum >= 3 ? 24 : sIdxNum >= 2 ? 18 : 12);
  const toIntroduce = (Array.isArray(introducePhrases) ? introducePhrases : []).map(voice16PhraseEntry).filter(Boolean).slice(0, 6);
  // v16.3: simpler-recovery stretches introduce NOTHING — the effective
  // new set is empty for the mix rule, the mandatory line, and the NONE
  // guard alike, so the prompt can never contradict itself on isSimpler.
  const effectiveNew = isSimpler ? [] : toIntroduce;
  const dueBack = (Array.isArray(duePhrases) ? duePhrases : []).map(voice16PhraseEntry).filter(Boolean).slice(0, 8);
  // v16.4: stillFresh EXCLUDES dueBack keys (a due word is never listed
  // twice) and caps at slice(0, effectiveNew.length ? 3 : 4) — never 6:
  // the v16.3 slice(0, 6) + "use each one again" line commanded 6-8
  // discretionary phrases against the q_carousel cap of 5, a
  // mathematical auto-fail on P4_fresh_heavy (canary-2: 0/6 FP).
  const dueKeys = new Set(dueBack.map((e) => e.p.trim().toLowerCase()));
  const stillFresh = (Array.isArray(learningPhrases) ? learningPhrases : [])
    .map(voice16PhraseEntry).filter(Boolean)
    .filter((e) => !dueKeys.has(e.p.trim().toLowerCase()))
    .slice(0, effectiveNew.length ? 3 : 4);
  const sceneNum = Math.max(1, Number(narratorState?.sceneNumber || 0) + (isSimpler ? 0 : 1));

  let eventLine = "";
  if (isSimpler && !l2Marked) {
    // v16.8 (Neon ecb4c1b Step 2.5): simpler recovery at lean/full stays
    // anchored to the L2 floor — v16.7's "more L1 than a moment ago"
    // flipped batch-1's sIdx 5 P6 rows to 85–93% English. The l2Marked
    // text below is verbatim v16.7.
    eventLine = `Your listener has just lost the thread. Stay with the same moment you were walking them through and say it an easier way: shorter, simpler ${L2} sentences using familiar words, keeping at least ${Math.round(Math.max(0.60, band.share - 0.12) * 100)}% ${L2} (only slightly more brief ⟦${L1}⟧ support — never flip into mostly ${L1}), and mostly ${L2} words they have already heard from you. Use simpler, shorter ${L2} sentences — still name ordinary scene objects in plain ${L2} rather than escaping into ⟦${L1}⟧ noun stubs. Do not translate phrase by phrase and do not comment on doing this. Then keep going.`;
  } else if (isSimpler) {
    eventLine = `Your listener has just lost the thread. Stay with the same moment you were walking them through and say it an easier way: shorter sentences, more ${L1} than a moment ago, and only ${L2} words they have already heard from you. Do not translate phrase by phrase and do not comment on doing this. Then keep going.`;
  } else if (hasResume && resumeGap && !pivoting) {
    eventLine = `Your listener stepped away for ${resumeGap} and is back in your ear. Notice it in a word or two, then carry on FORWARD from where the moment is now (do not restart an earlier scene).`;
  } else if (story.mode === "fresh_open" && (beatNum === 0 || isSessionStart)) {
    eventLine = `You are going live mid-activity in a fresh setting (Scene #${sceneNum}), your listener right there with you. No greeting — launch straight into what is right in front of them.`;
  }

  // v16.5: this language's closed-class glue, generated from the
  // scorer's CLOSED_CLASS_WORDS — rendered into the braid mix rule so
  // the prompt's glue boundary is exactly the scorer's.
  const glueWords = voice16GlueWords(forLang);
  // v16.5 pre-output checklist (Neon 7d47844 + pass-9 extensions):
  // presence of mandatory picks, an absence scan over ⟦ ⟧, the name
  // bracket rule (⟪ ⟫, glyph-fixed in v16.5.1), and the observable
  // no-guess rule in place of a frontier-position check (v16.5.1,
  // @ e7c4aed — the model cannot see orbit positions). Rendered
  // immediately above the raw-JSON tail line, in every marked mode.
  // v16.8 (ecb4c1b Step 2.3): also rendered at lean/full — see the
  // !l2Marked branch below for its polarity-flipped items.
  const checklistItems = [];
  if (l2Marked) {
    if (effectiveNew.length) {
      checklistItems.push(`every MANDATORY new word above appears at least 2× inside ⟦ ⟧, its ${L1} meaning spoken before its first appearance`);
    }
    if (dueBack.length) {
      checklistItems.push(`every MANDATORY due word above appears at least 1× inside ⟦ ⟧`);
    }
    checklistItems.push(`absence scan — every token inside ⟦ ⟧ is one of the listed words above (known, still-fresh, new, due) or a ${L2} grammar glue word, nothing unlisted however basic it feels`);
    if (namesRule) {
      checklistItems.push(`every place or person name sits inside ⟪ ⟫, never ⟦ ⟧`);
    }
    checklistItems.push(`Never guess unlisted everyday ${L2} nouns, verbs, adjectives, locatives, or numbers inside ⟦ ⟧ — keep any unlisted content word in ${L1}`);
  } else {
    // v16.8 (Neon ecb4c1b Step 2.3): the checklist also renders at
    // lean/full, with !l2Marked polarity — v16.7 gated it off entirely,
    // so sIdx 4–6 got no pre-output verification at all.
    if (effectiveNew.length) {
      checklistItems.push(`every MANDATORY new word above appears 2–4× as plain ${L2} outside brackets, its ${L1} meaning inside ⟦ ⟧ spoken before its first appearance`);
      // v16.8.1 (Fix 1, C1)
      checklistItems.push(`no bare ⟦${L1}⟧ gloss spliced inside an ${L2} phrase — every ⟦ ⟧ closes on a dash or comma (or ends its sentence) before the ${L2} resumes`);
    }
    if (dueBack.length) {
      checklistItems.push(`every MANDATORY due word above appears at least 1× as plain ${L2} outside brackets`);
    }
    checklistItems.push(`zero ${L2} inside ⟦ ⟧ — brackets hold ${L1} only (brief asides and new words' meanings)`);
    checklistItems.push(`zero ${L1} outside ⟦ ⟧ — everything outside brackets is ${L2}`);
    checklistItems.push(`everyday plain ${L2} vocabulary only — no obscure or literary jargon`);
  }
  const checklistLine = checklistItems.length
    ? `Final self-check — before returning JSON, verify: ${checklistItems.join("; ")}.`
    : "";

  const userLines = [
    directiveText
      ? `The scene (Scene #${sceneNum}) — set by your listener's own typed words, and it rules the whole stretch: "${directiveText}". ${pivoting ? "Put your listener inside that scene by the second sentence at the latest (see Scene pivot below) and keep every beat there" : "Put your listener inside that scene from the first sentence and keep every beat there"}: the words below are taught inside this scene, never dragged out of it, and the scene never borrows jargon from outside the word lists below.${timeLabel ? ` (${timeLabel}.)` : ""}`
      : continuing
        ? ""
        : `Where your listener is (Scene #${sceneNum}): ${activeSetting} — ${activeWhere}${timeLabel ? `, ${timeLabel}` : ""}. Put them there from the first sentence: what is right in front of them, what their hands are on.${prevScene && !isSimpler ? ` They have already moved past: ${prevScene}.` : ""}`,
    includeTheirs && momentDesc
      ? `Your listener's own moment, where they actually are right now: ${momentDesc}. Let it brush the scene once, in passing${beatNum ? ", and not the way you did before" : ""}.`
      : "",
    mergedUsedOpeners.length && !continuing
      ? `Used session openers — NEVER open on or repeat any of these: ${mergedUsedOpeners.join(", ")}.`
      : "",
    mergedUsedSettings.length && !continuing
      ? `Previously visited scenes/settings — stay strictly FORWARD in new spots, never loop back to: ${mergedUsedSettings.join(", ")}.`
      : "",
    `Syllabus context (for your calibration only — never mention levels, scales, or lessons aloud): listener is at ${startTier?.code || "A1"} heading toward ${goalTier?.code || "B1"} (${band.mode}, at least ${Math.round(band.share * 100)}% ${L2} — a floor to exceed near known material, never a ceiling).`,
    `How you mix: ${voice16MixRule({ ...band, hasNew: effectiveNew.length > 0, glueWords }, L1, L2)}`,
    // v16.8.1 (Fix 4, C4): sIdx 0–1 es-AR / sv-SE — no bare citation-form
    // infinitives in English finite or imperative slots.
    band.mode === "weave" && (forLang === "es-AR" || forLang === "sv-SE")
      ? `Never drop a bare dictionary-form ${L2} infinitive into an English finite or command slot (never "you ⟦${forLang === "es-AR" ? "necesitar" : "vilja"}⟧", "You ⟦${forLang === "es-AR" ? "pasar" : "böra"}⟧", "⟦${forLang === "es-AR" ? "Pensar" : "Tänka"}⟧ ahead"): either give it an English frame that takes an infinitive ("want to ⟦${forLang === "es-AR" ? "decir" : "säga"}⟧", "going to ⟦${forLang === "es-AR" ? "llegar" : "gå"}⟧") or use the real conjugated / command ${L2} form (${forLang === "es-AR" ? "⟦necesitás⟧, ⟦pensá⟧" : "⟦vill⟧, ⟦tänk⟧"}).`
      : "",
    band.mode === "weave" && beatNum % 3 === 0 && !isSimpler
      ? `Once in this stretch you may name your city or country when offering a word (inside ⟪ ⟫).`
      : "",
    // v16.8 (Neon ecb4c1b Step 2.3): inPlay and stillFresh render at
    // lean/full too — v16.7 gated both on l2Marked, so sIdx 4–6 never
    // saw the known/still-fresh pools. The l2Marked texts are verbatim;
    // the !l2Marked inPlay text flips the bracket wording (plain L2
    // outside brackets); the stillFresh text is mode-neutral as-is.
    inPlay.length
      ? (l2Marked
        ? `Your listener already knows: ${inPlay.map(voice16PhraseLabel).join(", ")}. Keep weaving these back in throughout this stretch — COMBINED, not on their own: two known phrases sharing one sentence whenever the moment allows, and sometimes a whole bracketed ${L2} sentence built only from phrases they know. Never explain them again and never fall back to ${L1} for any of them.`
        : `Your listener already knows: ${inPlay.map(voice16PhraseLabel).join(", ")}. Keep weaving these back in throughout this stretch — COMBINED, not on their own: two known phrases sharing one sentence whenever the moment allows, and sometimes a whole plain ${L2} sentence built only from phrases they know (no brackets on ${L2} — brackets hold ${L1} only). Never explain them again and never fall back to ${L1} for any of them.`)
      : "",
    stillFresh.length
      ? (effectiveNew.length + dueBack.length >= 4
        // v16.9 (e7a9e17 §1.3): reduced prop pressure on top of >= 4 mandatory words.
        ? `Still fresh — heard only once or twice: ${stillFresh.map(voice16PhraseLabel).join(", ")}. You already carry ${effectiveNew.length + dueBack.length} mandatory words, so pick only 0–2 of these, and only if they fit this exact story beat naturally — use each chosen one early and once more a few sentences later; leave the rest for a later stretch (never add a new prop or person just to fit one in).`
        : `Still fresh — heard only once or twice, so cluster these: ${stillFresh.map(voice16PhraseLabel).join(", ")}. Pick 2–4 of these that fit this scene — use each chosen one early and once more a few sentences later (leave any that don't fit for the next stretch instead of cramming every word into one beat).`)
      : "",
    // v16.4 weave focus clause (Neon 75dd903): one clause capping
    // discretionary known/fresh weaving at weave, so a beginner beat
    // cannot parade every known word it has.
    band.mode === "weave" && l2Marked && (inPlay.length || stillFresh.length)
      ? `Keep this stretch focused: beyond your mandatory new/due words, weave in at most 3–4 of the known/fresh words above that fit this scene.`
      : "",
    effectiveNew.length
      ? `New in this stretch — MANDATORY picks, chosen for your listener, not suggestions: ${effectiveNew.map(voice16PhraseLabel).join(", ")}. Introduce EVERY one of them, each meaning-first (${L1} meaning spoken first, then the word), each used again straight away in the next clause or sentence${l2Marked ? ", and every use inside ⟦ ⟧" : `. Give each ${L1} meaning as a natural 3–8 word spoken aside that closes on a dash or comma BEFORE the ${L2} phrase starts (⟦Look at that huge tyre—⟧ un neumático enorme…) — NEVER splice a bare ${L1} dictionary gloss inside an ${L2} phrase (never "Ves un ⟦tyre⟧ neumático"). Each aside must include that word's exact assigned ${L1} meaning word (or its natural inflected form) inside a natural spoken clause (⟦That's a real investment—⟧ una inversión…) — never a bare ⟦investment⟧ flashcard splice, and never a paraphrase that leaves the meaning word out. Use each new word 2–3 times total outside brackets (once right after its ⟦English⟧ aside, and once or twice more in the following sentences — never just once and never 5+ times)`}. Do not introduce any other new ${L2} words, and do not invent scene jargon that is not on these lists.`
      : "",
    // v16.2 zero-new guard, v16.3 keyed on effectiveNew: an empty
    // effective new set must still SAY so — in v16.1 the guard line
    // vanished while the mix rule kept asking for new words (canary-0
    // P4_fresh_heavy contradiction), and in v16.2 an isSimpler stretch
    // with a non-empty toIntroduce got NO guard line at all while the
    // mix rule still announced new words (canary-1 P6 contradiction).
    // v16.8 (Neon ecb4c1b Step 2.3): the NONE guard also renders at
    // lean/full (it was l2Marked-gated off) — the text is mode-neutral.
    !effectiveNew.length
      ? `New in this stretch: NONE — introduce ZERO new ${L2} words. Use only the known, still-fresh, and due words listed above (all focus items must use role "reinforce").`
      : "",
    dueBack.length
      ? `Due back in this stretch — MANDATORY: ${dueBack.map(voice16PhraseLabel).join(", ")}. Bring EVERY one back at least once${l2Marked ? ", inside ⟦ ⟧" : ""}, woven into the moment — never re-explain them.`
      : "",
    freshSeeds.length && !isSimpler
      ? `Optional everyday objects/words fitting this band (use only if naturally right in front of your listener; ignore any that do not fit): ${freshSeeds.slice(0, 4).map((c) => `${c.m} → ${c.p}`).join("; ")}.`
      : "",
    eventLine,
    // v16.9 (e7a9e17 §1.3): structured story state replaces the So far line.
    renderV169StoryLine(story, directiveText),
    // v16.9 forward arc (389db88 §1): premise + currentHolder + nextHolder
    // ONLY (~60 tokens); absent arc → no line (fresh_open parity holds).
    arcView ? renderV169ArcLine(arcView, story.beatNum) : "",
    // v16.5: the pre-output checklist sits immediately above the JSON
    // tail line — the last thing read before the envelope is written.
    checklistLine,
    // v16.2: raw-JSON-only tail line (caller also retries once on a
    // parse failure; the CLI has no response_format switch).
    `Return ONLY the single raw JSON object starting with { and ending with }, no prose before or after, no markdown fences.`,
  ].filter(Boolean);

  return {
    sysPrompt,
    userPrompt: userLines.join("\n"),
    mode: band.mode,
    wantShare: band.share,
    pickedFreshSetting: pickedFresh,
    sceneNumber: sceneNum,
    contextDirective: directiveText || null,
    continuity: story.mode,
    storyBeatNum: story.beatNum,
    arcProjected: Boolean(arcView),
    builderVersion: BUILDER_VERSION,
  };
}

// ── v16.9 story-continuity helpers (e7a9e17 §1.2–1.3) ──────────────────────

// Prompt-side clamp mirroring the skeleton key's sanitizeThreadSlot, so a
// caller handing the builder an unsanitized thread can never inject passage
// text, brackets, or quotes into the prompt.
export function v169Slot(str, maxLen = 80) {
  return v169SlotCore(str, maxLen, 80);
}

// Same clamp with the arc's 90-char hard cap (389db88: arc leaves ≤ 90).
export function v169ArcSlot(str, maxLen = 90) {
  return v169SlotCore(str, maxLen, 90);
}

function v169SlotCore(str, maxLen, hardCap) {
  let s = String(str == null ? "" : str).normalize("NFC");
  s = s.replace(/[⟦⟧⟪⟫]/g, " ").replace(/["“”„‟«»‹›「」『』﹁﹂〝〞＂`´]/g, " ");
  s = s.replace(/(^|[^\p{L}])['‘’‛]|['‘’‛](?=[^\p{L}]|$)/gu, "$1 ").replace(/(^|[^\p{L}])['‘’‛]|['‘’‛](?=[^\p{L}]|$)/gu, "$1 ");
  s = s.replace(/\s+/g, " ").trim();
  const cap = Math.min(hardCap, Number(maxLen) || hardCap);
  const cps = Array.from(s);
  return cps.length > cap ? cps.slice(0, cap).join("").trim() : s;
}

/**
 * Normalize the storyThread slice into { mode, beatNum, frozen, thread,
 * pivotFrom }. Degrades safely: a continue/pivot without the state it
 * needs falls back to fresh_open (never a half-rendered story line).
 */
export function resolveV169Continuity(storyThread, directiveText = "") {
  const st = storyThread && typeof storyThread === "object" ? storyThread : null;
  const mode = st && ["fresh_open", "continue_thread", "mid_story_pivot"].includes(st.mode) ? st.mode : "fresh_open";
  const t = st && st.thread && typeof st.thread === "object" ? st.thread : null;
  const thread = t ? {
    beatCount: Math.max(1, Math.floor(Number(t.beatCount) || 1)),
    scene: v169Slot(t.scene, 70),
    cast: (Array.isArray(t.cast) ? t.cast : []).map((c) => v169Slot(c, 32)).filter(Boolean).slice(-4),
    beats: (Array.isArray(t.beats) ? t.beats : []).map((b) => v169Slot(b, 80)).filter(Boolean).slice(-3),
    openHook: v169Slot(t.openHook, 80),
  } : null;
  const pf = st && st.pivotFrom && typeof st.pivotFrom === "object" ? st.pivotFrom : null;
  const pivotFrom = pf ? { scene: v169Slot(pf.scene, 70), openHook: v169Slot(pf.openHook, 80) } : null;
  if (mode === "continue_thread" && thread && (thread.scene || thread.openHook || thread.beats.length)) {
    const frozen = Boolean(st.frozen);
    const n = Math.floor(Number(st.beatNum));
    return { mode, frozen, thread, pivotFrom: null, beatNum: Number.isFinite(n) && n >= 1 ? n : thread.beatCount + (frozen ? 0 : 1) };
  }
  if (mode === "mid_story_pivot" && String(directiveText || "").trim() && pivotFrom && (pivotFrom.scene || pivotFrom.openHook)) {
    return { mode, frozen: false, thread: null, pivotFrom, beatNum: 1 };
  }
  return { mode: "fresh_open", frozen: false, thread: null, pivotFrom: null, beatNum: 1 };
}

export function renderV169StoryLine(story, directiveText = "") {
  if (story.mode === "continue_thread") {
    const t = story.thread;
    const parts = [];
    if (t.scene) parts.push(`Scene: ${t.scene}`);
    parts.push(`Who's here: ${t.cast.length ? t.cast.join(", ") : "just your listener"}`);
    if (t.beats.length) parts.push(`Last beats: ${t.beats.map((b, i) => `${i + 1}) ${b}`).join(" → ")}`);
    if (t.openHook) parts.push(`Pick up right from: ${t.openHook}`);
    const cmd = story.frozen
      ? `Stay on this exact beat — same place, same people, same moment — and say it the easier way described above; do not move the story forward or add anything new.`
      : `Open sentence 1 on the exact next real-time second from that pick-up point — same place, same people — without re-introducing the setting or repeating the last beat.`;
    return `Story so far (Beat #${story.beatNum} — CONTINUE this exact thread, do NOT restart or jump scenes): ${parts.join(" | ")}. ${cmd}`;
  }
  if (story.mode === "mid_story_pivot") {
    const d = v169Slot(directiveText, 80);
    const from = story.pivotFrom;
    return `Scene pivot — listener just typed "${d}" while leaving "${from.scene || "the last scene"}"${from.openHook ? ` (${from.openHook})` : ""}. Step cleanly into "${d}" in at most ONE sentence, then stay 100% inside "${d}".`;
  }
  return `Opening beat (Beat #1) — establish one grounded moment with a clear trailing openHook for the next stretch.`;
}

// ── v16.9 forward story arc (Neon amendment @ stream-integration 389db88) ──
// The skeleton key (integration) locks each beat holder's vocab cluster
// block (planArcClusterBlocks) and owns the arc lifecycle. This builder
// owns the model-facing half:
//   - renderV169ArcLine: projects ONLY arc.premise + currentHolder +
//     nextHolder into the per-beat prompt (~60 tokens), aiming the beat's
//     openHook at the next holder without consuming it;
//   - buildArcPlanPrompt: the tiny JSON arc-plan call (planner 'hybrid'):
//     premise + holders' sceneIntent / place / cast inside the engine's
//     locked blocks (~120 output tokens, amortized over 4 beats);
//   - sanitizeArcPlan: aa-sanitizes the draft and RE-STAMPS cluster +
//     vocabSlots + slotIndex from the engine lock (model-tampered cluster /
//     vocab fields are discarded and reported; reordered slots reject);
//   - buildEngineArc: the zero-LLM fallback (planner 'engine') — holders
//     straight from the locked blocks + a rotated opening setting;
//   - planStoryArc: hybrid when a draft sanitizes, else the engine arc.
// No live generation calls here; the caller runs the plan call and hands
// the result to SK.commitStoryArc(userFile, lang, arc, { lock }).

// The locked S3 25-cluster slug set (DESIGN6 §2.2 / 389db88 §2.1) —
// mirrors skeleton-key.js S3_CLUSTER_IDS (cross-checked in the arc test).
export const ARC_CLUSTER_IDS = Object.freeze([
  "people-family", "body", "health", "food-drink", "home", "clothing", "animals", "nature",
  "weather-seasons", "city-places", "travel", "transport", "work", "money-shopping",
  "school-learning", "media-tech", "communication", "daily-routine", "time-calendar",
  "feelings", "relationships", "sport-play", "arts-music", "mind-ideas", "world-society",
]);
const ARC_CLUSTER_SET = new Set(ARC_CLUSTER_IDS);

// Engine-fallback beat goals per block: compact baseLang intents (≤ 80,
// zero brackets, zero scripted sentences) — a direction for the beat, never
// words. null = unclustered ("general").
export const ARC_CLUSTER_INTENTS = Object.freeze({
  "people-family": "someone's family comes up and you hear a little about them",
  body: "a small physical moment: a tired arm, cold hands, a stretch",
  health: "a small ache or a pharmacy errand slows things down",
  "food-drink": "something to eat or drink comes into the moment",
  home: "the talk turns to home: a room, a chore, something that needs fixing",
  clothing: "a jacket, shoes or a scarf matters for a moment",
  animals: "an animal nearby catches your attention",
  nature: "you notice plants, the light, or the ground under your feet",
  "weather-seasons": "the weather shifts and everyone reacts to it",
  "city-places": "you need to find a place nearby: a street, a building, a door",
  travel: "a plan to get somewhere else comes up",
  transport: "getting there: a bus, a train, a bike, the traffic",
  work: "someone's job or a work task enters the moment",
  "money-shopping": "a price, paying, or choosing what to buy",
  "school-learning": "learning something: a class, a lesson, a mistake to fix",
  "media-tech": "a phone, a screen, a book or a message pulls focus",
  communication: "a conversation turns: asking, explaining, getting the message",
  "daily-routine": "an everyday task gets done step by step",
  "time-calendar": "time matters: what day it is, how late, what comes next",
  feelings: "a feeling surfaces: worry, relief, a laugh",
  relationships: "a friendship or a date comes up between people here",
  "sport-play": "a game or some play breaks out",
  "arts-music": "music, a drawing or a show catches the moment",
  "mind-ideas": "someone thinks it over: deciding, remembering, an idea",
  "world-society": "news or the wider world comes up in passing",
});
const ARC_GENERAL_INTENT = "the moment moves one small step forward";

function arcCluster(c) {
  if (c == null) return null;
  const k = String(c).trim().toLowerCase();
  return ARC_CLUSTER_SET.has(k) ? k : null;
}

// Clamp at a word boundary (no half words in a place label) and drop a
// dangling preposition/article.
function arcWordClamp(str, maxLen) {
  const s = v169ArcSlot(str, 90);
  if (Array.from(s).length <= maxLen) return s;
  const words = s.split(" ");
  const out = [];
  for (const w of words) {
    if (Array.from([...out, w].join(" ")).length > maxLen) break;
    out.push(w);
  }
  while (out.length > 1 && /^(in|at|on|along|near|to|the|a|an|of|from|with|by|for|past|into)$/i.test(out[out.length - 1])) out.pop();
  return out.length ? out.join(" ") : Array.from(s).slice(0, maxLen).join("").trim();
}

function arcCastList(arr) {
  const out = [];
  for (const c of Array.isArray(arr) ? arr : []) {
    const s = v169ArcSlot(c, 32);
    if (s && !out.some((x) => x.toLowerCase() === s.toLowerCase())) out.push(s);
    if (out.length >= 3) break;
  }
  return out;
}

function arcNewId(opts = {}) {
  if (typeof opts.arcId === "string" && opts.arcId.trim()) return v169ArcSlot(opts.arcId, 32);
  const rng = typeof opts.rng === "function" ? opts.rng : Math.random;
  let hex = "";
  for (let i = 0; i < 6; i++) hex += Math.floor(rng() * 16).toString(16);
  return `arc_${hex}`;
}

// Engine-owned holder fields, stamped from the lock (never from a planner).
function arcStampHolder(block, intents, index, lock) {
  const cluster = arcCluster(block.cluster);
  const vs = block.vocabSlots || {};
  const mn = Math.floor(Number(vs.maxNew));
  const h = {
    slotIndex: Math.max(1, Math.floor(Number(block.slotIndex)) || index + 1),
    cluster,
    sceneIntent: intents.sceneIntent,
    place: intents.place,
    cast: intents.cast,
    vocabSlots: {
      targetCluster: cluster,
      maxNew: Number.isFinite(mn) ? Math.max(0, Math.min(2, mn)) : 0,
      reservedIds: (Array.isArray(vs.reservedIds) ? vs.reservedIds : []).map((x) => v169ArcSlot(x, 48)).filter(Boolean).slice(0, 2),
      dueIds: [], // populated strictly at beat start by live dueForReview()
    },
  };
  if (index === 0 && lock.mode === "pivot" && lock.pivotFrom) {
    h.pivotFrom = { scene: v169Slot(lock.pivotFrom.scene, 70), openHook: v169Slot(lock.pivotFrom.openHook, 80) };
  }
  return h;
}

/**
 * Normalize the skeleton key's arc projection (slice.storyThread.arc:
 * { premise, currentHolder, nextHolder, … }) for the per-beat prompt.
 * Reads ONLY premise / currentHolder / nextHolder — any other holder a
 * caller passes is ignored. Returns null when there is no current holder.
 */
export function resolveV169Arc(arcSlice) {
  const a = arcSlice && typeof arcSlice === "object" ? arcSlice : null;
  const cur = a && a.currentHolder && typeof a.currentHolder === "object" ? a.currentHolder : null;
  if (!cur) return null;
  const sceneIntent = v169ArcSlot(cur.sceneIntent, 80);
  if (!sceneIntent) return null;
  const nx = a.nextHolder && typeof a.nextHolder === "object" ? a.nextHolder : null;
  const nextIntent = nx ? v169ArcSlot(nx.sceneIntent, 80) : "";
  return {
    premise: v169ArcSlot(a.premise, 90),
    current: { cluster: arcCluster(cur.cluster), sceneIntent, place: v169ArcSlot(cur.place, 48) },
    next: nextIntent ? { sceneIntent: nextIntent } : null,
  };
}

// 389db88 §1 template: "Arc: <premise> | This beat (Beat #k, block
// <cluster>): <sceneIntent> at <place> | Coming up next beat:
// <nextHolder.sceneIntent> — leave an openHook leading naturally there,
// do NOT jump into the next beat yet."
export function renderV169ArcLine(arc, beatNum = 1) {
  const k = Math.max(1, Math.floor(Number(beatNum)) || 1);
  const parts = [];
  if (arc.premise) parts.push(`Arc: ${arc.premise}`);
  const block = arc.current.cluster ? `, block ${arc.current.cluster}` : "";
  parts.push(`This beat (Beat #${k}${block}): ${arc.current.sceneIntent}${arc.current.place ? ` at ${arc.current.place}` : ""}`);
  if (arc.next) {
    parts.push(`Coming up next beat: ${arc.next.sceneIntent} — leave an openHook leading naturally there, do NOT jump into the next beat yet.`);
    return parts.join(" | ");
  }
  return `${parts.join(" | ")} — end on a clear openHook.`;
}

/**
 * The model-drafted arc-plan call (planner 'hybrid', 389db88 §1 step 2).
 * Input: the engine lock (from SK.storyArcPlanRequest / slice.storyThread
 * .arcPlan.lock) + optional contextDirective + optional current storyThread
 * (refill / pivot) + usedSettings. Output contract: { premise, holders:
 * [{ slotIndex, sceneIntent, place, cast }] } — the model never sees or
 * returns vocab fields; clusters are given as fixed blocks.
 */
export function buildArcPlanPrompt({
  lock, baseLabel = "English", forLang = "es-AR", contextDirective = null, storyThread = null, usedSettings = [],
} = {}) {
  const L1 = baseLabel || "English";
  const blocks = (lock && Array.isArray(lock.blocks) ? lock.blocks : []);
  const directive = v169Slot(typeof contextDirective === "string" ? contextDirective : (contextDirective && contextDirective.text) || "", 80);
  const t = storyThread && typeof storyThread === "object" ? (storyThread.thread || storyThread) : null;
  const mode = lock && lock.mode ? lock.mode : "fresh";
  const sysPrompt = [
    `You plan the next ${blocks.length} beats of ONE continuous everyday mini-story for a spoken ${L1} + language-learning stream. Each beat is ~95 spoken words, told live to the listener in the second person.`,
    `Each beat is bound to a fixed topic block chosen by the engine, in this exact order. Do not reorder, skip, rename or add blocks, and never name vocabulary words — words are chosen later.`,
    `Write in ${L1}. Plain short phrases only: no quotes, no brackets, no dialogue, no full sentences of the story itself. premise ≤ 90 characters; sceneIntent ≤ 80 (what happens in that beat); place ≤ 48 (a concrete spot); cast 0–3 people or animals, ≤ 32 characters each. The beats must flow causally from one to the next in the same small world.`,
    `Return ONLY raw JSON: {"premise":"…","holders":[{"slotIndex":N,"sceneIntent":"…","place":"…","cast":["…"]}]} with exactly ${blocks.length} holders in the given order.`,
  ].join("\n\n");
  const lines = [
    `Blocks: ${blocks.map((b) => `Beat ${b.slotIndex} = ${b.cluster || "everyday (no topic)"}`).join("; ")}.`,
    directive ? `The listener asked for: ${directive}. Every beat lives inside that world.` : "",
    mode === "refill" && lock.prior && lock.prior.premise ? `Story so far (premise): ${v169ArcSlot(lock.prior.premise, 90)}. Continue it — same world, next steps.` : "",
    t && (mode === "refill") ? `Current scene: ${v169Slot(t.scene, 70)}${(t.cast || []).length ? ` | Who's here: ${(t.cast || []).map((c) => v169Slot(c, 32)).join(", ")}` : ""}${t.openHook ? ` | Last hook: ${v169Slot(t.openHook, 80)}` : ""}.` : "",
    mode === "pivot" && lock.pivotFrom ? `Beat ${blocks[0] ? blocks[0].slotIndex : 1} is a pivot: the listener is leaving ${v169Slot(lock.pivotFrom.scene, 70) || "the last scene"}. Its sceneIntent steps out in at most one move and lands fully in ${directive || "the new topic"}; later beats never go back.` : "",
    (Array.isArray(usedSettings) && usedSettings.length && mode !== "refill") ? `Avoid these already-used settings: ${usedSettings.slice(-8).map((x) => v169Slot(x, 40)).join(", ")}.` : "",
  ].filter(Boolean);
  return { sysPrompt, userPrompt: lines.join("\n"), maxTokens: 200, responseShape: "arc_plan_v1", forLang };
}

/**
 * Sanitize a model arc-plan draft (object or raw JSON text) against the
 * engine lock. Returns { ok, arc, rejected, tampered, clusterDriftWarning,
 * sftArcPlanEligible } (opts.onTelemetry(name, data) receives
 * "cluster_drift_warning"):
 *  - every leaf through the aa slot clamp (zero brackets / quotes, ≤ caps);
 *  - cluster, vocabSlots and slotIndex are RE-STAMPED from the lock; any
 *    model-supplied cluster that differs from the lock, any vocab field
 *    (vocabSlots / targetCluster / maxNew / reservedIds / dueIds / words),
 *    and any engine-owned arc field (arcId / planner / plannedAtBeat /
 *    originDirective / pivotFrom) is discarded and listed in `tampered`;
 *  - REJECTS (→ caller uses buildEngineArc) on: non-JSON, holder count ≠
 *    lock, a slotIndex out of the locked order (reordered / skipped
 *    blocks), an empty sceneIntent, or an empty premise on a fresh/pivot.
 */
export function sanitizeArcPlan(draft, lock, opts = {}) {
  const tampered = [];
  const reject = (why) => ({ ok: false, arc: null, rejected: why, tampered, clusterDriftWarning: false, sftArcPlanEligible: false });
  if (!lock || !Array.isArray(lock.blocks) || !lock.blocks.length) return reject("no engine lock");
  let d = draft;
  if (typeof d === "string") {
    const m = d.match(/\{[\s\S]*\}/);
    try { d = JSON.parse(m ? m[0] : d); } catch { return reject("draft is not JSON"); }
  }
  if (!d || typeof d !== "object" || Array.isArray(d)) return reject("draft is not an object");
  for (const k of ["arcId", "planner", "plannedAtBeat", "originDirective", "clusters", "blocks", "pivotFrom"]) {
    if (k in d) tampered.push(k);
  }
  const hs = Array.isArray(d.holders) ? d.holders : null;
  if (!hs || hs.length !== lock.blocks.length) {
    return reject(`holders ${hs ? hs.length : 0} != locked blocks ${lock.blocks.length}`);
  }
  const premise = v169ArcSlot(d.premise, 90);
  if (!premise && lock.mode !== "refill") return reject("empty premise");
  const holders = [];
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    const b = lock.blocks[i];
    if (!h || typeof h !== "object" || Array.isArray(h)) return reject(`holder ${i + 1} not an object`);
    if ("slotIndex" in h && Number(h.slotIndex) !== Number(b.slotIndex)) {
      return reject(`holder ${i + 1} slotIndex ${h.slotIndex} != locked ${b.slotIndex} (reordered/skipped block)`);
    }
    if ("cluster" in h && arcCluster(h.cluster) !== arcCluster(b.cluster)) tampered.push(`holders[${i}].cluster`);
    for (const k of ["vocabSlots", "targetCluster", "maxNew", "reservedIds", "dueIds", "words", "introduce", "pivotFrom"]) {
      if (k in h) tampered.push(`holders[${i}].${k}`);
    }
    const sceneIntent = v169ArcSlot(h.sceneIntent, 80);
    if (!sceneIntent) return reject(`holder ${i + 1} empty sceneIntent`);
    holders.push(arcStampHolder(b, {
      sceneIntent,
      place: arcWordClamp(h.place, 48),
      cast: arcCastList(h.cast),
    }, i, lock));
  }
  // Neon ab66e70 call 4 guard (b): cluster_drift_warning — TELEMETRY ONLY,
  // no behavior change. Fires when the re-stamped draft had a model cluster
  // that disagreed with the lock on >= 2 holders, so CANARY-9 can measure
  // whether multi-cluster drift degrades intent alignment.
  const clusterDriftHolders = tampered.filter((k) => /^holders\[\d+\]\.cluster$/.test(k)).length;
  const clusterDriftWarning = clusterDriftHolders >= 2;
  if (clusterDriftWarning && typeof opts.onTelemetry === "function") {
    try { opts.onTelemetry("cluster_drift_warning", { holders: clusterDriftHolders, tampered: tampered.slice() }); } catch { /* telemetry never breaks planning */ }
  }
  return {
    ok: true,
    arc: {
      arcId: arcNewId(opts),
      premise: premise || v169ArcSlot(lock.prior && lock.prior.premise, 90),
      holders,
      plannedAtBeat: Math.max(0, Math.floor(Number(lock.plannedAtBeat) || 0)),
      originDirective: lock.originDirective ? v169Slot(lock.originDirective, 80) : null,
      planner: "hybrid",
    },
    rejected: null,
    tampered,
    clusterDriftWarning,
    // Neon ab66e70 call 4 guard (a): a draft with ANY tampering
    // (tampered.length > 0) is INELIGIBLE as an sft_arc_plan `chosen` row
    // (retry, or harvest as a negative) — never train the 4B to emit
    // forbidden keys / wrong clusters. The runtime still uses the
    // re-stamped hybrid arc; only the export reads this flag. The export
    // filter itself lands with DATA v0.2.0.
    sftArcPlanEligible: tampered.length === 0,
  };
}

/**
 * Zero-LLM fallback planner (planner 'engine', 389db88 §1 step 3): holders
 * straight from the locked blocks + one rotated opening setting
 * (pickFreshOpeningSetting over usedSettings / openingSeed), identical
 * StoryArc shape. Deterministic for a given lock + opts.
 * opts: { forLang, contextDirective, storyThread, narratorState,
 *         usedSettings, openingSeed, arcId, rng }
 */
export function buildEngineArc(lock, opts = {}) {
  const blocks = lock && Array.isArray(lock.blocks) ? lock.blocks : [];
  const forLang = opts.forLang || "es-AR";
  const directive = v169Slot(typeof opts.contextDirective === "string"
    ? opts.contextDirective : (opts.contextDirective && opts.contextDirective.text) || lock.originDirective || "", 80);
  const t = opts.storyThread && typeof opts.storyThread === "object" ? (opts.storyThread.thread || opts.storyThread) : null;
  const refill = lock.mode === "refill";
  let place;
  let premise;
  if (refill && t && t.scene) {
    place = arcWordClamp(t.scene, 48);
    premise = v169ArcSlot(lock.prior && lock.prior.premise, 90) || `The same afternoon at ${place} keeps moving`;
  } else if (directive) {
    place = arcWordClamp(directive, 48);
    premise = v169ArcSlot(`A small ${directive} story that keeps moving, one moment at a time`, 90);
  } else {
    const ns = opts.narratorState || {};
    const picked = pickFreshOpeningSetting(forLang, {
      ...ns,
      usedSettings: [...(Array.isArray(ns.usedSettings) ? ns.usedSettings : []), ...(Array.isArray(opts.usedSettings) ? opts.usedSettings : [])],
      ...(opts.openingSeed != null ? { openingSeed: opts.openingSeed } : {}),
    });
    place = arcWordClamp(picked.setting, 48);
    premise = v169ArcSlot(`One ongoing errand: ${picked.setting}`, 90);
  }
  const cast = refill && t ? arcCastList(t.cast) : [];
  const holders = blocks.map((b, i) => {
    const goal = ARC_CLUSTER_INTENTS[arcCluster(b.cluster)] || ARC_GENERAL_INTENT;
    const sceneIntent = i === 0 && lock.mode === "pivot"
      ? v169ArcSlot(`Step straight into ${directive || "the new scene"}; ${goal}`, 80)
      : v169ArcSlot(goal, 80);
    return arcStampHolder(b, { sceneIntent, place, cast }, i, lock);
  });
  return {
    arcId: arcNewId(opts),
    premise,
    holders,
    plannedAtBeat: Math.max(0, Math.floor(Number(lock.plannedAtBeat) || 0)),
    originDirective: lock.originDirective ? v169Slot(lock.originDirective, 80) : null,
    planner: "engine",
  };
}

/**
 * Hybrid when a model draft sanitizes cleanly against the lock, else the
 * engine fallback (thermal throttle / offline / planner failure / reject).
 * Returns { arc, planner, rejected, tampered, clusterDriftWarning,
 * sftArcPlanEligible } (eligible only for a clean, untampered hybrid draft).
 */
export function planStoryArc(lock, opts = {}) {
  if (opts.draft != null) {
    const r = sanitizeArcPlan(opts.draft, lock, opts);
    const flags = { clusterDriftWarning: r.clusterDriftWarning, sftArcPlanEligible: r.sftArcPlanEligible };
    if (r.ok) return { arc: r.arc, planner: "hybrid", rejected: null, tampered: r.tampered, ...flags };
    return { arc: buildEngineArc(lock, opts), planner: "engine", rejected: r.rejected, tampered: r.tampered, ...flags };
  }
  return { arc: buildEngineArc(lock, opts), planner: "engine", rejected: null, tampered: [], clusterDriftWarning: false, sftArcPlanEligible: false };
}

/**
 * Drop-in parser for v38's runBeatCall() (index.html L4177):
 * Converts a voice-16 passage containing ⟦ ⟧ (vocab) and ⟪ ⟫ (local place/person names)
 * directly into v38's native span tuples: [loc, text, opts].
 */
export function parseBracketedPassageToSpans(passage, baseTag = "en", forLang = "es-AR", mode = "weave") {
  const raw = String(passage || "").trim();
  if (!raw) return [];
  const l2Marked = targetIsMarkedMode(mode);
  const bTag = baseTag || "en";
  const out = [];

  for (const tok of raw.split(/(⟦[^⟧]*⟧|⟪[^⟫]*⟫)/)) {
    if (!tok || !tok.trim()) continue;
    if ((tok.startsWith("⟦") && tok.endsWith("⟧")) || (tok.startsWith("⟪") && tok.endsWith("⟫"))) {
      const isName = tok.startsWith("⟪");
      const inner = tok.slice(1, -1).trim();
      if (!inner) continue;
      const loc = isName ? forLang : (l2Marked ? forLang : bTag);
      out.push([loc, inner, isName ? { inline: true, isName: true } : { inline: true }]);
    } else {
      const outerLoc = l2Marked ? bTag : forLang;
      const clean = tok.replace(/\s+/g, " ").trim();
      if (!clean) continue;
      const lead = clean.match(/^([,.;:!?—–)\]]+)\s*(.*)$/);
      if (lead && out.length) {
        out[out.length - 1][1] = out[out.length - 1][1] + lead[1];
        const rest = lead[2].trim();
        if (rest) out.push([outerLoc, rest, { inline: true }]);
      } else {
        out.push([outerLoc, clean, { inline: true }]);
      }
    }
  }
  return out;
}
