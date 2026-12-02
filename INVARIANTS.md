# Language Stream — Non-Negotiable Product & Engineering Invariants (v33)

> **Why this file exists:** Every rule below was earned from direct user feedback. Before ANY change is committed or pushed to `main`, `node verify.mjs` (**31 real runtime invariants**) **MUST** pass with exit code `0`. Never undo or weaken any invariant below without explicit user approval.

---

## 1. Skeleton Key Lightweight JSON Framework & Eyes-Free Single Stream
1. **Single Portable User File (`skeleton-key/v1` — `ls_skeleton_key_v1`):**
   - Stores per-language continuous `level` (`0.0–5.0`), canonical NFD `vocab` (`state`, `exposures`, `confidence`, `needsReview`), and live `stream` checkpoint (`sessionSeq`, `threadSummary`, `activeFocus`, `lastSpokenSnippet`, `stepInArc`, `elapsedSec`, `interruptedAt`, `recentTopics`, `recentOpeners`).
   - Checkpoints automatically on pause, background (`visibilitychange`/`pagehide`), every ~10s during playback, and on beat end; syncs non-destructively with Cloudflare Worker (`GET/PUT /v1/me/user-file` + `state:${userId}`); inspectable/exportable/importable in Setup (`#user-file-card`).
   - **Seamless Interruption & Resume:** short pause resumes in-place at the exact second (never restarting at `0:00`); closing and reopening hours later resumes in the exact same conceptual neighborhood carrying 1 active concept from `stream.activeFocus`.
2. **Eyes-Free Unhurried Pacing — ONLY 2–3 Connected Concepts Per Beat:**
   - Optimized 100% for having AirPods in with your phone in your pocket (NOT staring at a screen).
   - Band 0 & 1 strictly focus on **2–3 genuinely connected concepts** paired via verified `combos` / `pairsWith` and enriched with casual pure-ASCII `hook` ear/usage notes (`1,288` hooks & `432` combos across all 18 languages).
   - **NEVER** rip through 5 random words in 30 seconds and **NEVER** chain `"phrase, vocab 1, phrase, vocab 2, vocab 1"` word-soup!
   - Brand-new Band-0 solo phrases use `{ slow: true, pauseAfter: 750 }` clarity breathing room; casual mental-recall & combo-assembly beats include `{ thinkBefore: 1200–1350, pauseAfter: 650–700 }` real listening silences.
3. **ONE Continuous Audio Player & Real `Simpler` Step-Down:**
   - No lesson tabs, no chapter arrows/dots, no Next skipping, zero dead legacy `TIER_BAND_META` / `tracks-*.js`.
   - `Simpler` (`runSimplerForCurrentBeat`) replays the exact same concepts slower & clearer (nudging `userFile` continuous level `-0.35` and marking `needsReview: true`) without permanently locking `startByLang`.
4. **Ear-Verified Native English Host + 100% Native Target Guide (Zero "Latino Robot" & Zero English Pronouncer on Foreign Words!):**
   - Base English host (`en-US`): **`en-US-Emma:DragonHDOmniLatestNeural`** (female, fallback `en-US-NovaTurboMultilingualNeural`) / **`en-US-Brian:DragonHDOmniLatestNeural`** (male, fallback `en-US-AndrewMultilingualNeural`) with locked `parameters="temperature=0.65;top_p=0.65;cfg_scale=1.3"` — **NEVER** an accented non-English Omni voice (`es-AR-Elena:DragonHDOmni`) speaking English!
   - Target-language spans ALWAYS use the **100% native target voice** (`es-AR-ElenaNeural` / `es-AR-TomasNeural`, `zh-CN-XiaoxiaoNeural` `style="chat"`, `sv-SE-SofieNeural`, etc.) with `<mstts:silence type="Leading-exact" value="${leadMs}ms"/><mstts:silence type="Tailing-exact" value="${tailMs}ms"/>` and gentle `<prosody rate="-5%">` ONLY when `slow: true` on brand-new Band-0 solo intros!
   - Zero `style="calm"`, zero `<prosody pitch=...>`, zero `<break>`, zero `DragonHDLatestNeural` anywhere, single-batch SSML (`maxChars = 2400`) + frame-clean MP3 concatenation + `batchTimings` + LRU URL revocation.
   - `speakVocabPhrase()` uses `buildSingleVoiceSsml()` (never deleted `buildSsml()`).
5. **True 0-to-Fluent Target-Language Immersion Scaling & Strict Comprehensible Input:**
   - Zero unexplained foreign words at Band 0 & Band 1 across ALL 18 languages (`18 × 8 = 144` packs, every chunk with an authentic native `.line`).
   - Strictly increasing target ratio: **Band 0 (10–34%) → Band 1 (20–48%) → Band 2 (42–66%) → Band 3+ (70–95%)**, with `< 15%` cross-beat English boilerplate across 6 beats and zero `"grammar"`, `Sam`/`Maya`/`Leo`/`Clara`, or Pimsleur drills.

## 2. Live AI Companion, Vocab Firewall & Cloud Worker
6. **Canonical Accent-Stripped Vocab Firewall & Accurate Live Counts:**
   - Canonical NFD `normVocabKey` / `normKey` across client, `skeleton-key.js`, and `worker.js`.
   - Rotating idiomatic target-first openers (never locks `tranqui` #1, never comma-smashes concrete nouns).
   - Live tracking: max `+1`/chunk/beat, forward `0..curIdx` scan, word-boundary Latin matching (`"mar"` ≠ `"martes"`/`"tomar"`).
7. **Live AI Skeleton Key Turn JSON & Anti-Ping-Pong Gate:**
   - Uses compact `buildAiPromptSlice(userFile, ...)` (`2–3` focused concepts, `turns[]` with `slow`/`thinkBefore`/`pauseAfter`, `[think]` parsing fallback), rolling memory, sampling diversity, balanced JSON extraction, and zero hardcoded `"Tranqui"`/`"la calle"` parrots.
   - `isPingPongTranslation()` rejects 3-word, comma-chained, and flashcard echoes while accepting flowing multi-sentence & `[think]` turns; static fallbacks are never stamped `isAi: true`.
8. **Cloudflare Worker (`apps/proxy/worker.js`):**
   - Decoupled `cost:${userId}` KV ledger (zero `saveState` inside `/v1/tts` or `/v1/llm/chapter`), zero server-side Pink-Elephant prompt injection, first-class `skeleton-key/v1` `userFile` sync (`GET/PUT /v1/me/user-file` + `mergeUserFile`), DragonHD `\$30/1M` pricing, and `local-kokoro` HTTP `400` guard.

## 3. Player, Mobile PWA, Cost & UI Invariants
9. **Thought-Grouped Live Script, Pause-Weighted Sync & Clear Focus Strip:**
   - `getEntryLayout()` anchored to `batchTimings` + `thinkBefore`/`pauseAfter` weights, diffed DOM updates, `statusToastUntil`, preserved `lastPlayError` in `--rose`, and interactive `phrase · meaning` pills.
10. **Default Speed `1×` & WebKit Rate Persistence** (`RATES = [1, 1.15, 0.85]`, `defaultPlaybackRate`).
11. **Honest Cost Counter (`Lifetime >= Session`) & Live Proven Heatmap** (zero dead `level === 2` gate).
12. **iPhone PWA Polish:** `primeSilentAudio()`, `hashSpans()` in `cacheKeyFor()`, `version.json` auto-update check, `36px+` scrub bar, `16px` mobile inputs, `didInitialScroll`, tappable `<button>` tooltips with detached-node pruning, and zero committed secrets.

---

## Mandatory Pre-Push Release Gate (Every Commit to `main`)

```bash
node verify.mjs
```
All **31 invariants** must pass (exit code `0`) locally, via `.git/hooks/pre-push`, and in GitHub Actions CI before pushing to `main` on both `lodestonemain/stream` and `lodestonemain/lab`.
