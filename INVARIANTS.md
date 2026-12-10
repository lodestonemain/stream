# Language Stream — Non-Negotiable Product & Engineering Invariants (v47)

> **Why this file exists:** Every rule below was earned from direct user feedback. Before ANY change is committed or pushed to `main`, `node verify.mjs` (**74 checks: 1, 1b, 1c, 1d, 2–49, 41b, 41c, 41d, 41e, 41f, 41g, 41h, 41i, 41j, 41k, 41l, 41m, 41n, 41o, 41p, 41q, 41r, 41s, 41t, 41u, 41v, 41w**; full list in §6) **MUST** pass with exit code `0`. Never undo or weaken any invariant below without explicit user approval.

---

## 1. Zero-Mad-Lib Human Voice, 18 Per-Language Worlds & Skeleton Key v2 Framework
1. **Zero Mad-Libs (`phrase-moments.js`) & Zero Flashcard Drills:**
   - Every single one of the **483 unique concepts** across all 1,723 chunks in all 18 languages has **2 bespoke human first-person intros** + **1 grammatically airtight recall question** in `phrase-moments.js` (`window.LS_PHRASE_MOMENTS`).
   - **NEVER** jam raw dictionary glosses into broken template slots (`"Pull back see you soon first"`, `"Almost forgot about a quick break today"`, `"Honestly with no rush comes up nonstop"`), and **NEVER** emit flashcard `"Street-speed pass"` word lists!
2. **18 Distinct Per-Language Cultural Worlds & Friend Personas (`narrator-world.js` v35):**
   - Each of the 18 languages has a distinct named local friend persona (`PERSONAS`: Nico in Palermo, Freja in Södermalm, Kenji in Shimokitazawa, etc.) + **3 exclusive culturally-native scenes per language (54 local scenes)** + 24 universal scenes = **78 connected scenes** (173 validated non-self handoffs).
   - **Zero `"Oh hey, good timing"` opener tic** across all 78 scenes AND removed from the Live AI prompt.
   - **Beat 0** opens in target language + a culturally local interrupted moment; **Beat 1+** follows `narrator.nextSceneId` with **ZERO re-greeting**, **ZERO reset**, and **ZERO immediate repeat of Beat 0's chunks**.
   - **ZERO Weird Endings or Teacher Copy:** Every beat ends with an open forward life handoff (`narratorUpdate.openThread`) — never `"I'm right here"`, `"no rush at all"`, `"easy pace around"`, `"keep X close for casual chat"`, or `"goodbye"` — enforced statically in `verify.mjs` AND at runtime on Live AI via `hasLessonCliche()`.
3. **Single Portable User File (`skeleton-key/v2` — `ls_skeleton_key_v1`, 100% backwards-compatible with `v1`):**
   - Stores per-language continuous `level` (`0.0–5.0`), canonical NFD `vocab`, live `stream` checkpoint (`sessionSeq`, `threadSummary`, `activeFocus`, `lastBeatChunks`, `lastSpokenSnippet`, `stepInArc`, `elapsedSec`, `interruptedAt`, `recentTopics`, `recentOpeners`), AND persistent `narrator` state (`personaName`, `city`, `area`, `currentScene`, `activity`, `openThread`, `nextSceneId`, `recentScenes`, `lifeLog`).
   - Checkpoints automatically on pause, background (`visibilitychange`/`pagehide`), every ~10s during playback, and on beat end; syncs non-destructively with Cloudflare Worker (`GET/PUT /v1/me/user-file` + `mergeNarratorState`).
4. **Eyes-Free Unhurried Pacing — ONLY 2–3 Connected Concepts Per Beat (Zero Robotic Double-Echoes):**
   - Band 0 & 1 strictly focus on **2–3 genuinely connected concepts** (`1,288` friend hooks, `432` verified combos, `483` bespoke phrase moments).
   - Brand-new solo phrases use `{ slow: true, pauseAfter: 750 }`; casual mental-recall & combo-assembly beats include `{ thinkBefore: 1200–1350, pauseAfter: 650–700 }` real listening silences.
5. **ONE Continuous Audio Player & Real `Simpler` Step-Down:**
   - No lesson tabs, no chapter arrows/dots, no Next skipping, zero dead legacy `TIER_BAND_META` / `tracks-*.js`, early 55% `prefetchAhead`.
   - `Simpler` (`runSimplerForCurrentBeat`) replays the exact same concepts slower & clearer without permanently locking `startByLang`.
6. **Ear-Verified Native English Host + 100% Native Target Guide (Zero "Latino Robot" & Zero English Pronouncer on Foreign Words!):**
   - Base English host (`en-US`): **`en-US-Emma:DragonHDOmniLatestNeural`** (female, fallback `en-US-NovaTurboMultilingualNeural`) / **`en-US-Brian:DragonHDOmniLatestNeural`** (male, fallback `en-US-AndrewMultilingualNeural`) with `parameters="temperature=0.65;top_p=0.65;cfg_scale=1.3"`.
   - Target-language spans ALWAYS use the **100% native target voice** with `<mstts:silence type="Leading-exact" .../>` and `<prosody rate="-5%">` ONLY when `slow: true`.
   - Zero `style="calm"`, zero `<prosody pitch=...>`, zero `<break>`, zero `DragonHDLatestNeural` anywhere, single-batch SSML (`maxChars = 2400`) + frame-clean MP3 concatenation + `batchTimings` + LRU URL revocation.
7. **True 0-to-Fluent Target-Language Immersion Scaling & Strict Comprehensible Input:**
   - **Band 0 across ALL 18 languages:** strictly 0 unexplained foreign words.
   - **Band 1 across ALL 18 languages:** every target utterance is strictly explained OR the introduced phrase's own verified authentic `.line` sentence in context.
   - **No percent steps (v49, Ryan Dec 9 10:27 PM, supersedes the old band ratio envelopes):** the learner record governs the mix. Known words and phrases stay in the target language; English bridges the unknown or gives a brief in-flow gloss. No target-language floor, target, curve, band percentage or share-based rejection/regeneration exists on the Live AI writer, draft validator, air guard or Standard fallback; the measured share is a passive diagnostic only. `< 15%` cross-beat English boilerplate across 6 beats still holds.

## 2. Live AI Companion, Vocab Firewall & Dual-LLM Cloud Worker
8. **Canonical Accent-Stripped Vocab Firewall & Accurate Live Counts:**
   - Canonical NFD `normVocabKey` / `normKey` across client, `skeleton-key.js`, and `worker.js`; rotating idiomatic target-first openers; max `+1`/chunk/beat, word-boundary Latin matching.
9. **Live AI Interrupted Narrator Turn JSON, Anti-Ping-Pong, `hasLessonCliche()` & Honest Cloud Status:**
   - Uses compact `buildAiPromptSlice(userFile, ...)` carrying distinct `persona`, `lifeLog`, `narrator` scene/openThread, and allows unbounded fresh local vocab progression filtered through the Vocab Firewall.
   - `isValidAiPartSpans()` enforces BOTH `isPingPongTranslation()` AND `hasLessonCliche()` (with targeted retry); `/health` checks `hasLlm || hasOpenRouter || hasOpenAi` and surfaces an honest notice if Cloud AI key is unconfigured.
10. **Cloudflare Worker (`apps/proxy/worker.js`):**
    - Decoupled `cost:${userId}` KV ledger (zero `saveState` inside `/v1/tts` or `/v1/llm/chapter`), dual-LLM support (`OPENROUTER_API_KEY` primary + `OPENAI_API_KEY` fallback, reported via `hasLlm`/`hasOpenRouter`/`hasOpenAi` on `/health`), zero server-side Pink-Elephant prompt injection, `skeleton-key/v2` `userFile` + `narrator.lifeLog`/`personaName` sync (`v1` backwards-compatible), DragonHD `\$30/1M` pricing, and `local-kokoro` HTTP `400` guard.

## 3. Player, Mobile PWA, Cost & UI Invariants
11. **Thought-Grouped Live Script, Pause-Weighted Sync & Clear Focus Strip.**
12. **Default Speed `1×` & WebKit Rate Persistence** (`RATES = [1, 1.15, 0.85]`, `defaultPlaybackRate`).
13. **Honest Cost Counter (`Lifetime >= Session`) & Live Proven Heatmap.**
14. **iPhone PWA Polish:** `primeSilentAudio()`, `hashSpans()`, `version.json` auto-update check, `36px+` scrub bar, `16px` mobile inputs, `didInitialScroll`, tappable `<button>` tooltips with detached-node pruning, and zero committed secrets.
15. **Relaxed Meandering Stream & Native-Target ONE-`<voice>` Multilingual Prosody (`meander-scenes.js` + `skeleton-key.js` + `index.html` v38):** 17 continuous sensory meandering scenes × 18 native language packs (4,320 inline phrases, 918 quotes, 1,836 native flow lines) rewritten with 40–50% pure sensory breathing room, 6–8 sticky hero words reused organically without re-translation, varied code-switch entries (target-first + echo, mid-clause drop-in, spoken quotes, 1 spontaneous human aside with zero textbook clichés). Rendered through an ear-verified **Native-Target Multilingual/Indic Voice Roster** (`TARGET_MULTILINGUAL_VOICES`: `es-MX-Dalia/Jorge`, `es-ES-Ximena/Tristan`, `fr-FR-Vivienne/Remy`, `de-DE-Seraphina/Florian`, `it-IT-Isabella/Giuseppe`, `pt-BR-Thalita/Macerio`, `zh-CN-Xiaoxiao/Yunyi`, `ja-JP-Masaru`, `ko-KR-Hyunsu`, `en-IN-AartiIndic/ArjunIndic`) inside **ONE single unbroken `<voice>` element** per continuous meandering paragraph with inline `<lang xml:lang="en-US">` + `<lang xml:lang="${multiLoc}">` — ZERO American accent on foreign words, ZERO voice-switch whiplash, and ZERO cold-start `<voice>` splice chops!

16. **Continuous ONE-`<voice>` Listening Lockdown (`v41`, Check #38 — Anti-v39 Regression Gate):**
    - **HARD BAN** on two-speaker splitting (`ES_AR_SSML_MODE`, `NATIVE_ES_AR_VOICES`, or alternating English host + non-multilingual target `<voice>` tags like `en-US-AvaMultilingualNeural` ↔ `es-AR-ElenaNeural`), which caused v39's "crazy pause" + voice-seam regression (Azure injects ~350–750ms default utterance boundary silence at every untrimmed `<voice>` transition).
    - **Single-batch continuity:** `splitSpanBatches()` counts actual `<voice>` blocks (not raw inline span count), keeping every beat `<= 2400` chars in **1 single HTTP TTS batch** (0 mid-beat MP3 stitch seams; eliminated 48/72 needless 2-batch splits across 18 langs × 4 bands).
    - **Defense-in-depth:** `buildSingleVoiceSsml()` strips leaked writer markers (`⟦⟧⟪⟫`, `[think]`, `[pause]`, `--`) and attaches all bare Latin/CJK/quote punctuation spans onto the preceding `</lang>` so future writer/freshness changes cannot re-introduce chop or seams.
    - Enforced across **all 18 languages × 4 bands (72 real beats)**, both genders, all 3 fallback tiers, and adversarial high-frequency inline writer stress fixtures in `verify.mjs` Check #38.

---

## 4. Live AI: One First-Person Mind, Silent Engine Scene State & Rioplatense SPEAK Feed (verify Check #41)
- **The Live AI path Ryan hears is one alive first-person mind (CEO Dec 9 2026; v49-alive).** It is in one present place with one simple want, the syllabus is silent, and the learner record (never a percentage) decides what is said in the target language. The runtime guards block: quiz / madlib / word reveals; reflective-essay openers; a third-person lead opener or second-person guided narration (light company like "stick with me" stays); spoken syllabus, lesson, level, grammar or coaching talk and dictionary glosses; and a lead target never said (natural inflected / article forms count as said). They let through fillers, self-corrections, wondering what a sign says, light company and phrase-level code-switching. A fallback that fails these bars never airs. A fresh Live AI session starts mid-moment and continues only from beats the listener actually heard. Language-learning scene rows are gone from the opening pools; the TTS instruction asks for one person thinking out loud (no recall pauses). The trilingual bridge mix is the listener's own setting, said in the prompt as a plain lean with no number and nothing gated on it.
- **Standard-engine anchor line (history, not the Live AI voice).** The Standard scaffold path still composes its engine line in the third person about a lead, never the listener: `story-anchor-app.js` defaults to `form: "narrator"`; every composed opening/continuation/pivot line passes the G20 §2.1 leak detector with 0 hits. `story-anchor-a1.js` stays byte-pinned (`c7cf97a0`). Lead names never equal the language's narrator persona name or a banned placeholder (Sam/Maya/Leo/Clara).
- **One mind, one job in the Live AI prompt (v49 alive improv, supersedes the v45 third-person seam).** The Live AI writer improvises as one continuous first-person mind, already in the engine's present place with the engine's simple want; the listener is company, never the actor, never instructed or quizzed. The engine line is not spoken on Live AI beats (its scene state only carries place continuity); no level, arc, syllabus JSON, persona-host or frame data is sent to the model; 2 new target words (3 at sIdx ≥ 3), preferring the scene's own theme. The hard bars (quiz / essay / point of view / silent syllabus / target word) are enforced by the draft validator and runtime guards, not loaded into the prose brief.
- **Scene state follows what was heard.** Regenerate and non-typed world changes re-open a fresh scene (openingHistory kept); a typed topic stays a `mid_story_pivot` that keeps the lead; a scaffold fallback beat is never prefixed with the engine line and its anchor commit is rolled back; Beat-0 persona/area/narrator update follow the engine scene.
- **SPEAK feed only at the TTS boundary.** `speak-feed-es-ar.js` is applied once inside `buildSingleVoiceSsml`; display spans are never mutated; zh-CN/sv-SE SSML is byte-identical with or without it; a missing module is loud (`LS_SPEAK_FEED_STATUS = "missing"`, warn, toast). Full gate contract and the named bypass sites are in §5 (checks 1, 1b, 1c).
- **Cache coherence.** Every classic script, the module entry, `story-anchor-narrator.js` and the ground table carry `?v=<APP_VERSION>`. v49 C-1: so does every other relative ES-module edge (app/narrator/a1 → `voice16-prompt-v169.js`, app/narrator → `story-anchor-a1.js`), one URL per module. The only bare edge is voice16 → `closed-class-glue.js`, allowlisted while the glue stays blob-pinned at `811ccf90`. `story-anchor-a1.js` stays pinned at `c7cf97a0` apart from its voice16 `?v=` (Check 41(a)/(g)).

## 5. es-AR SPEAK Feed at the TTS Boundary Only (`speak-feed-es-ar.js`, verify.mjs checks 1 + 1b + 1c; ported from lab integration @4a309db4, G24 P1-1)
- The page loads exactly the ordered `REQUIRED_SCRIPTS` allowlist in `verify.mjs` (check 1), whatever the quoting of `src`. `speak-feed-es-ar.js` is a named entry and loads before `buildSingleVoiceSsml` is defined. A new script means a deliberate allowlist edit, not a count bump.
- `globalThis.LS_SPEAK_FEED_ES_AR.speakFeedSpans` must exist. `buildSingleVoiceSsml` calls it **exactly once** per build, on the caller's spans, and returns a new array: es-AR spans are respelled (hay→ai, ahí→aí, ella→esha …), display spans are never mutated, and `speakFeed*` is called nowhere else on the page. Outside the builder, the only allowed reference is the startup `typeof` load guard, so an alias or destructure (`const { speakFeedSpans } = …`) fails too (check 1b, run against the real module and the real builder).
- **Named TTS call sites that bypass the feed** (`SPEAK_FEED_BYPASS_SITES` in verify.mjs; SCRUTINY-19 §2(b)):
  - **#4** `index.html` `synthBatch`, `ttsMode === "openai-tts"`: plain text joined from raw spans → `api.openai.com/v1/audio/speech`. Exempt by design: it carries `openAiTtsInstructions(...)` (Rioplatense delivery prompt).
  - **#5** `index.html` `speakVocabPhrase`, OpenAI branch: `cleanPhrase` → `audio/speech`. Exempt by design, same instructions.
  - **#6** lab `apps/server/src/render/azure-renderer.ts` `AzureRenderer.ssml()`: `es` spans default to **es-AR** (`AZURE_SPEECH_ES_LOCALE ?? 'es-AR'`), and `s.text` goes to Azure un-respelled. **Unwired, open (F2-5).** (Server is not part of this mirror.)
  - **#7** lab `apps/server/src/render/{kokoro,piper,worker}-renderer.ts` via `TtsWorkerRenderer`: `es` spans go to the local Kokoro (`ef_dora`) / Piper worker un-respelled. **Unwired, open (F2-5).**
- Check 1b fails if the OpenAI `audio/speech` fetch count differs from the 2 named sites, if the string `audio/speech` appears anywhere else in the page (a URL constant counts as a new sink), or if either site loses `openAiTtsInstructions(...)`. Wiring a site means updating this list and `SPEAK_FEED_BYPASS_SITES` in the same commit. (A URL built by string concatenation would still escape; that is a known limit of a static gate.)
- **Module load failure is loud, never silent (F2-3, check 1c).** If `speak-feed-es-ar.js` 404s, throws or is CSP-blocked, the builder keeps the soft fallback (raw spans still play), but the app warns: `console.warn` once per page load, `globalThis.LS_SPEAK_FEED_STATUS = "missing"` (`"ok"` when loaded), and a red status toast ("Rioplatense pronunciation module failed to load …") whenever es-AR audio is built without the feed, throttled to once a minute. Non-es-AR streams raise no toast. Check 1c runs the real load guard and the real builder with the module absent and present.
- Regression proof: `node v45-build/g24-p1-mutations.mjs` applies each SCRUTINY-19 escape (S-a, S-b, 3× F2-3, plus extras) to a scratch copy and requires verify to fail on the named check.

## 6. v47 Fallback Body Invariants & the Full `verify.mjs` Check List (74 checks)
- **No listener-as-actor second person in the offline fallback body.** Beat-opening sentences (Check 42), the T1b opening span before the first taught target span (fallback opens and `midStreamEntries`, quoted fallbacks, `phrase-moments.js` intros and recalls; Check 48 S-1..S-6) carry 0 second-person hits. The only allowed exceptions are the R19b exact 6 lines (S-5). Recall frames and `resumeOpens` frames rotate within their caps (S-7, S-8).
- **Slot-fill agreement** stays at or under the committed baseline, with no new hits (Check 43). **Scene time of day** never contradicts the English time words (Check 44), and tod is a hard filter on the scene pick (Check 45).
- **No repeated ≥4-word English frame** across beats 0–2 of one session (Check 46). **At most one closing move per beat**, counted per English span (Check 47).
- Dynamic acceptance runs outside verify with `tools/fallback-acceptance.mjs` (`HARNESS_VERSION fallback-acceptance-8`: the T1–T4b matrix plus the T1b F0–F4 opening-span fixtures, `--t1b-part` / `--t1b-combine`).

`node verify.mjs` runs these 74 checks, in this file order (Check 43 runs before 42; labels are append-only):

| # | Check |
|---|---|
| 1 | Inline JS syntax valid, exactly the `REQUIRED_SCRIPTS` allowlisted versioned scripts in order, cacheKeyFor & version.json consistent |
| 1b | es-AR TTS input passes through `LS_SPEAK_FEED_ES_AR.speakFeedSpans` exactly once in `buildSingleVoiceSsml`; display spans untouched |
| 1c | speak-feed module missing → visible warning (red toast + console.warn + `LS_SPEAK_FEED_STATUS='missing'`); display spans untouched |
| 1d | rubric #1/#10 SSML boundaries: 0 same-`<lang>` seams, 0 `<lang>` opening on punctuation, names/asides in their own language, Conflict 24 feed, non-EN default language ONE `<voice>`, payload hygiene (§7) |
| 2 | Default playback speed is strictly 1× & persists across beats on Safari/WebKit |
| 3 | Native-target multilingual voices + TRUE ONE-`<voice>` unbroken meandering SSML |
| 4 | Live script uses cached thought-grouped layout anchored to batchTimings & pause-weighted sync |
| 5 | Live vocab heard counts (max +1/beat, word-boundary Latin, unclipped list, 36px+ scrub bar) |
| 6 | Hover + mobile tap tooltips wired for yellow/!, imp, Know buttons & detached-node cleanup |
| 7 | 1-tap AI mode toggle, doAuth pill refresh & honest fallback (never stamps fallback as isAi:true) |
| 8 | Join key label says 'Join key (for beta only)' (no 'invite code') |
| 9 | ONE single continuous audio player (no Pimsleur tabs/arrows/dots, no dead TIER_BAND_META or tracks-*.js) |
| 10 | Real-time day/time/activity context, natural customNote grammar & genEpoch race guard |
| 11 | Live AI uses Skeleton Key Turn JSON, compact User-File slice, sampling diversity & zero hardcoded parrots |
| 12 | Validator rejects 10-sec stubs & duplicates while accepting flowing multi-sentence & [think] beats |
| 13 | Vocab-awareness skips known/3x+ words including unaccented variants across 6 beats |
| 14 | Zero unexplained foreign words at Band 0 & 1 across all 18 languages |
| 15 | Client-side Vocab Firewall blocks LLM Pink-Elephant leak of known/3x+ words |
| 16 | Zero Pimsleur drills, zero Sam/Maya/Leo/Clara, zero lesson/mad-lib/weird-ending clichés across all modules |
| 17 | Companion opens in target language, speaks into the day/time/moment & continues seamlessly |
| 18 | Zero committed API keys, Bearer tokens, or private secrets in repo |
| 19 | Beat 0 opens in target language with rotating idiomatic openers |
| 20 | Anti-ping-pong validator catches 3-word, comma-chained & flashcard echoes while passing all 4 bands |
| 21 | No percent steps: learner record governs the language mix, share is passive & < 15% English boilerplate across 6 beats |
| 22 | Zero deleted buildSsml() calls & zero Google -Standard-A/B voices |
| 23 | Pause/Resume preserves currentTime, hashSpans prevents stale blobCache & lastPlayError persists |
| 24 | Real Simpler button replays same words/theme simpler without permanently overwriting startByLang |
| 25 | Single-batch SSML (maxChars=2400) & frame-clean MP3 stitch |
| 26 | Cost counter enforces Lifetime >= Session & Proven Heatmap has zero dead level===2 gate |
| 27 | iOS autoplay primeSilentAudio, mobile 16px inputs, pageshow guard & version.json auto-update |
| 28 | Cloudflare Worker (worker.js): decoupled cost KV, zero Pink-Elephant injection, clean vocab merge & local-kokoro guard ¹ |
| 29 | Skeleton Key User File (skeleton-key/v2): narrator state, v1 upgrade, adaptive level & 2h resume |
| 30 | Eyes-free meandering pacing: silky inline weaves, zero colon-flashcards, zero word-soup or 'for to' slips |
| 31 | Cloudflare Worker persists skeleton-key userFile (GET/PUT /v1/me/user-file + mergeUserFile) ¹ |
| 32 | Interrupted Narrator Life Stream: 18 cities, valid scene graph, continuous Beat 0→1→2 open handoff & zero re-greeting |
| 33 | Runtime hasLessonCliche() rejects lesson/weird-ending copy while passing real narrator beats |
| 34 | Cloudflare Worker supports skeleton-key/v2 narrator+lifeLog sync & dual-LLM ¹ |
| 35 | Zero-Mad-Lib Phrase Moments: 100% coverage of all 1,723 chunks across 18 langs & zero broken Band 0/1 mad-libs |
| 36 | 18 Per-Language Cultural Worlds: distinct personas, 54 local scenes, zero cross-lang clones & persistent lifeLog |
| 37 | Meandering Stream: 17 scenes × 18 langs, relaxed organic drop-ins, zero textbook bonus clichés & ONE-`<voice>` SSML |
| 38 | Listening seam & pause guard: 18 langs × 4 bands + high-freq writer stress test stay 1-`<voice>`, 1-speaker, 1-batch |
| 39 | Freshness & forward-only progression: LRU openers, zero Palermo, monotonic counters, non-destructive merges & What's New line |
| 40 | Opening pools: no setting category > 1/3 of a language pool, street/transit <= 1/6, purpose + ground frame, inline pool mirrors module pool |
| 41 | v45 bundle: 0 listener-as-actor engine lines, first-person Live AI prompt seam, C.2/C.3/Beat-0 parity, SPEAK feed at the TTS step only, ?v= module graph |
| 41b | v49-alive guard: alive first-person improv airs; 3P/2P leads, anchor frames, spoken syllabus, drills, glosses, quiz, essay block |
| 41c | v49-alive writer residues: continuity only from heard beats, 1P target retry, no language-learning scenes, no recall-pause TTS, bridge mix without numbers |
| 41d | v49-alive G2 real-prose fixes: run-on 1P turns and sparse asides are not pingpong (drills still caught), English homographs stay in the English voice, 3P narration past the opener blocks, own-errand "lesson" airs |
| 41e | v49-alive learner record: whole known record gathered, scene-fitting phrases first, rich records visible (not 24), known+needsReview is MET (index + skeleton-key), qualitative wide-record line with no numbers |
| 41f | v49-alive/v50 Live fallback: no word-then-gloss recital, a failed Live beat skips in every base (no stored prose), Live-session Standard beats never air at the speak step, thread picked up only from Live AI beats |
| 41g | v49-alive essay opener (G4 regression): "In the <adj> [, adj] [light/glow/hush… noun] of…" literary leads block by the essay bar; first-person "In the …" thoughts (no "of", or a concrete place before "of") air |
| 41h | v49-alive narration POV (G8 fix): target-language first-person minds and capitalised English scenery air; past-tense, dialogue-opened, "They …" and target-language-only third-person stories block on pov |
| 41i | v49-alive/v50 skip dead-air: a Live beat that cannot be made (any base) is retried silently in the same slot (bounded backoff), then playback stops cleanly with an on-screen Retry; no spoken notice, no old or stored beat aired, an air-guard-blocked slot is evicted instead of re-guarded forever |
| 41l | v49-alive G9 P0 #1-3 (non-English base, healthy sessions): a gate refresh (key verify) never orphans an in-flight beat 0; Live AI off mid-play stops cleanly when the aired beat ends (0 calls, gate card); a new language/base/Regenerate is never swallowed by a stale beat-0 generation (exactly 1 call, stale beat discarded); English base unchanged |
| 41j | v49-alive guard FP polish (C2): literal "I'm right here in/by …", a "no rush at all" gloss right after the target line, "阿姨跟我说…" and English "résumé"/"ticket" air or stay English; host sign-offs, clause-initial "跟我说：…" drills and light/colour essay leads ("In the soft amber of …") still block |
| 41m | v49-alive F2: CJK-base beats are not short by raw length; non-English-base, pro-drop, named-aside and 老实说 first-person minds air; non-English-base, es->en-US, cast-narration and 她说 stories block; English targets match contractions |
| 41k | Stored bookshop meander scene retired (no book(store\|shop) scene id, pack key, next[], drift target or skeleton-key map key); every unreachable ground frame is marked retired |
| 41n | v49-alive no percent steps: no percent, share-table, share-gate, floor, band->share or curve literal in any runtime-loaded JS (every index.html script + the ES-module graph it imports; line-start comments are not literals); replaces 41c's single voice16 pattern |
| 41o | v49 non-English base: regional base spans survive normLoc, boot prune uses each bucket's base, English asides speak English, queue items keep their base |
| 41p | v50 ear fixes (Ryan v49 verdict): Live never airs stored scaffold/Standard prose (gate beat 0, skip on failure, guard origin fault, cached audio, Simpler slows only); Standard with Live off superseded by 41q (v51 gate); a version change purges generated chapters and keeps queue topics; a new session clears the active anchor scene (openingHistory kept) and the packet carries no persisted thread/scene, continuity only from beats heard this session; known/met packet 128/24; sustained full-sentence alternation is a draft fault (structure only, no mix number) |
| 41q | v51 AI gate + packet (Ryan v50 screenshot): stored Standard prose is never the default/sample/fallback in any mode — the stream is the live first-person mind or an honest gate with no Live labels; credentials auto-on at boot and on late cloud health (pre-health gate rebuilt in place), explicit off respected; one tap Connect AI (key drawer) or Turn on AI, Play on the gate never dead; packet carries one coherent first-person situation or just the city (typed topic wins), never a place label/fragment, weekday, clock or time-of-day stamp; physically coherent moment, no greeting/stock phrase, target language wherever the record supports, no percent |
| 41r | v52 UI strip (Neon ruling, Ryan Dec 10; v51 gate policy wins): main is language/AI pill/speed/Setup, honest AI banner (off or not connected plays nothing, one tap to Connect/Turn on), vocab at top expanded capped 6 just-heard first + show-all, transcript + hairline, sticky Play/Simpler; no day/time, Live Companion, scene title/description, chips, topic, meta/route, levels/costs on main; Setup overlay keeps topic steer, distinct queue-a-topic, history, progress/costs, vocab import/flashcards, keys, account/sync, languages, user file, reload |
| 41s | v53 Connecting fix (Ryan Dec 10 screenshot): no network wait unbounded — cloud health 6 s (hang/failure rerenders gate/banner/pill, never blocks a saved key), key verify 8 s with no provider body, one LLM call 40 s, one Play episode 80 s shared by draft, corrections and silent retries, then a clean Retry with no stored prose; in-progress is a disabled "Connecting…" transport derived at render (toasts clear themselves); quiet main-screen version label rendered from `APP_VERSION`; speak-step guard: a Simpler replay keeps its origin (same bars) and a non-AI beat with AI off/no key is blocked, not cleared |
| 41t | v54 TTS timeout (the v53 caveat): voice synthesis never hangs — one TTS call 45 s (a slow HD batch still lands) inside ONE 60 s job deadline shared by every batch and voice-fallback attempt of a beat, a vocab phrase 15 s; Worker, direct Azure and OpenAI, audio-body hang included; failure settles to Play + Retry in plain words (no raw status/body, no stored prose), inflight/cache unpoisoned so Retry retries, next-beat prefetch failure silent, Pause during synthesis wins, silent-loop/ended advance untouched |
| 41u | v55 no ping-pong (Ryan's real v54 verdict, Dec 10 2026): the writer packet and span contract switch inside sentences and never sort thoughts by language (unfinished-turn JSON shape, inline on any turn that is not a whole sentence, no whole-thought/whole-sentence steering); finished sentences are rebuilt across spans with the inline flag ignored, and a base/non-base triad either way round (or three flips outnumbering same-language adjacencies) faults on the draft and at the speak step, while mixed, advanced, beginner, short-exclamation, dialogue, Mandarin, Swedish and non-English-base beats air; bounded correction inside the v53 episode, failure blocks with no stored prose; counts of sentence shapes only, no percent |
| 41v | v56 AI error reason (Ryan's desktop v55 screenshot, Dec 10 2026: generic "AI Error", no beat): the safe cause computed at generation travels through beat 0, next, upgrade and the air guard into the retry state and banner in plain words with the numeric code only (key refused, credits, rate limited, model/request refused, provider unavailable, network, timeout, unusable/truncated reply, named draft fault incl. alternating sentences, missed target, no target) — never a key, provider body or stack; stale errors clear when Retry/generation starts; a refused key/model or empty target pool stops promptly and a 402/429 cooldown keeps its reason on Retry; empty/truncated/non-JSON/error-in-200 replies get one shorter-JSON retry inside the episode deadline (never on a refusal); corrections see the bounded rejected draft in memory only, never persisted or aired; empty targets widen the same picker once, then stop before a paid call; detector, stripped UI and version label unchanged, no percent |
| 41w | v57 scaffold hotfix (GV56 audit, Dec 10 2026): the Live target-picker guard reads the real `window.LS_SCAFFOLD_ENGINE` (v56 typo'd it `LS_SCAFF_ENGINE`, throwing before every AI call); regression loads the real scaffold scripts and executes the real `pickFreshForCompanion`, widen-once bounded, and neither `ensureNextChapterExists` caller treats truthy `{aiReason}` as success |
| 43 | Slot-fill agreement lint: classes A/B/C/D at or under baseline, no new hits (T2a/T2b) |
| 42 | Fallback body: 0 listener-as-actor 2P in companion beat-opening sentences (T1) |
| 44 | scene.tods ⊆ allowedTods(timeWord) for every English time word (T3a lint) |
| 45 | Scene pick: tod is a hard filter when ≥1 candidate matches (T3a) |
| 46 | No repeated >=4-word English frame across beats 0-2 of a session (T4a-A1 frame repeat) |
| 47 | At most one closing move per beat, counted per English span (T4b-A1, frozen CLOSE) |
| 48 | T1b static 0-2P: fallback opens/mids, quoted fallbacks, phrase-moments intros+recalls (R19b exact 6) + recall/resume rotation caps (S-1..S-8) |
| 49 | Fixture F2: 6-beat morning chains, 0/120 per language revisit a scene, repeat an English sentence or repeat a Band-1 quote frame; sceneTimeAudit ok 720/720 |

¹ Checks 28, 31 and 34 read `../proxy/worker.js`. Where that file is absent (an app-only checkout), they return early and count as passed.

## 7. Language-Span Boundaries & SSML Payload Hygiene (rubric #1 / #10, verify.mjs check 1d; ported from lab rubric1-10 @c24e708e)
- **One `<lang>` per stretch of one language.** Inside the ONE `<voice>`, consecutive same-language pieces continue the same `<lang>` element (a non-isolated span's `pauseAfter`/`inline` render nothing). 0 `</lang><lang xml:lang="same">` seams.
- **No `<lang>` opens on a closing mark.** A `,` `.` `;` `:` `!` `?` `…` `)` `]` `”` `’` `»` `。` `，` … that opens a span is peeled onto the clause that just ended, right after the previous `</lang>`. A lone period after an already-ended sentence is dropped. This composes with the v48.1 D4a `sayTg` join: the fullwidth `，？！` stays out of `[en]` spans in the display text, and the SSML builder sets it right after the English `</lang>`, so neither a fullwidth mark inside an English `<lang>` nor a punctuation-opened `<lang>` is emitted.
- **Pockets are spoken in their own language (TTS copy only, display untouched).** `⟪name⟫` or a non-English `⟦pocket⟧` inside a base span → its own inline target `<lang>` (script must fit: CJK only for zh/ja/ko). An English `⟦aside⟧` inside a target span → its own inline base `<lang>`. Isolated/slow spans are never split. For es-AR the classifier is the feed's own `isEnglishAside`, so a pocket is never both respelled and moved to English.
- **SPEAK feed bracket scope = RUBRIC Conflict 24 (speak-feed 1.1.0).** `speakFeedSpans` respells `⟪names⟫` and Spanish `⟦pockets⟧` (in es-AR spans, and as pockets inside other spans of a list that carries es-AR speech); English `⟦asides⟧` stay as written. A list with no es-AR span is returned byte-identical (zh-CN/sv-SE unchanged). Flat-text `speakSpanish`/`speakFeedText` keep the old protection. Also: NFC first, lone letters never respelled (`línea H`), `sc+e/i → s`, closed `LOANWORD_KEEP` list.
- **Non-English default language.** With a native-family roster voice for the base (es-* → es-MX-Dalia/Jorge, zh-* → zh-CN-Xiaoxiao/Yunyi, fr-FR → Vivienne/Remy …), the primary tier is ONE `<voice>`, 0 `<mstts:silence>`, base spans under the multilingual locale (es-AR → es-MX). Proxy-roster bases (sv-SE/nl/ru/tr → de-DE, ar → fr-FR, hi → en-IN, ja/ko female → zh-CN) and the fallback tiers keep the legacy native-voice path (open ear gate). `splitSpanBatches` sizes non-English-base batches the legacy way so every tier stays ≤ 40 `<voice>`.
- **Payload hygiene.** Text is NFC; XML-1.0-illegal control chars and zero-width/soft-hyphen chars are stripped before escaping.
- Counter: `node tools/ssml-boundary-count.mjs [appDir]` (756 real beats). This is text/SSML structure only; it proves nothing about rendered audio.

## Mandatory Pre-Push Release Gate (Every Commit to `main`)

```bash
node verify.mjs
```
All **74 checks** (1, 1b, 1c, 1d, 2–49, 41b, 41c, 41d, 41e, 41f, 41g, 41h, 41i, 41j, 41k, 41l, 41m, 41n, 41o, 41p, 41q, 41r, 41s, 41t, 41u, 41v, 41w; §6) must pass (exit code `0`) locally, via `.git/hooks/pre-push`, and in GitHub Actions CI before pushing to `main` on both `lodestonemain/stream` and `lodestonemain/lab`.
