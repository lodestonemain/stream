# Language Stream — Non-Negotiable Product & Engineering Invariants (v35)

> **Why this file exists:** Every rule below was earned from direct user feedback. Before ANY change is committed or pushed to `main`, `node verify.mjs` (**36 real runtime invariants**) **MUST** pass with exit code `0`. Never undo or weaken any invariant below without explicit user approval.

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
   - Strictly increasing target ratio: **Band 0 (10–34%) → Band 1 (20–48%) → Band 2 (42–66%) → Band 3+ (70–95%)**, with `< 15%` cross-beat English boilerplate across 6 beats.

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

## Mandatory Pre-Push Release Gate (Every Commit to `main`)

```bash
node verify.mjs
```
All **38 invariants** must pass (exit code `0`) locally, via `.git/hooks/pre-push`, and in GitHub Actions CI before pushing to `main` on both `lodestonemain/stream` and `lodestonemain/lab`.
