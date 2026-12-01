# Language Stream — Non-Negotiable Product & Engineering Invariants (v32)

> **Why this file exists:** Every rule below was earned from direct user feedback. Before ANY change is committed or pushed to `main`, `node verify.mjs` (**28 real runtime invariants**) **MUST** pass with exit code `0`. Never undo or weaken any invariant below without explicit user approval.

---

## 1. The Live Companion Core (NOT a Pimsleur Tape!)
1. **ONE Continuous Audio Player — Playing or Paused:**
   - No lesson switching, no `1 · Intro / 2 · Scenario / 3 · Flow` tabs, no chapter arrows (`‹ ›`), no chapter dots, no multi-card swipe deck, no `Next ›` tape skipping, zero dead legacy `TIER_BAND_META` / `tracks-*.js`.
   - **Pause → Resume MUST preserve position (`currentTime`)** without reassigning `player.src`, restarting at `0:00`, or double-counting vocab.
   - **Real `Simpler` step-down (`runSimplerForCurrentBeat`):** replays the **exact same words/concepts** you were just listening to one level simpler (stacking back, back, back, and slowing gently at Band 0) without permanently overwriting your Setup `startByLang`.
2. **Open Immediately in the Target Language with Rotating Idiomatic Openers (In YOUR World Right Now):**
   - Beat 0 opens immediately in the target language (`spans[0][0] === lang`), rotating across idiomatic time-of-day greetings and conversational known words — **NEVER** locking `tranqui` #1 forever and **NEVER** comma-smashing concrete nouns (`"¡Buenas! El barco, la cuenta."`).
   - `getWorldContext()` + `formatMomentPhrase()` handle gerunds (`"walking the dog"`), prepositions (`"at the coffee shop"`), and bare nouns/clauses (`"coffee shop"`, `"I just woke up"`) grammatically, and activity-match themes (`coffee → cafe-work`, `cooking → evening-home`, `walking → weather-outdoors`, etc.).
   - `genEpoch` discards stale prefetches whenever context, language, level, or AI mode changes.
3. **Zero Pimsleur Drills, Zero 3rd-Person Stories & Zero Grammar Lectures:**
   - NEVER use drill phrasing, fictional 3rd-person stories (`Sam`, `Maya`, `Leo`, `Clara`), or spoken `"Quick little grammar note:"` / `"Quick little pattern:"` lectures anywhere in `scaffold-engine.js`, `themes-db.js`, `lexicon-db.js`, or `curriculum.js`.
4. **Ear-Verified Candidate D Voice Architecture (Same-Person Native-Target + Locked Omni-Base):**
   - Target-language spans ALWAYS use the **100% native target voice** (`es-AR-ElenaNeural` / `es-AR-TomasNeural` for real Rioplatense *"la cashe"* / *"la plasha"*, `zh-CN-XiaoxiaoNeural` `style="chat"`, etc.) with `<mstts:silence type="Leading-exact" value="0ms"/><mstts:silence type="Tailing-exact" value="80ms"/>` inside `<voice>` — **NEVER** an `en-US-*` or `:DragonHDOmni` voice pronouncing foreign words!
   - Base-language spans use the **exact same person's `:DragonHDOmniLatestNeural` voice** with locked stability params (`parameters="temperature=0.6;top_p=0.6;cfg_scale=1.35"`), stripping `(?:Multilingual)?Neural$` cleanly.
   - Zero `style="calm"`, zero `<prosody pitch=...>`, zero `<break>`, zero `DragonHDLatestNeural` in `index.html` or `curriculum.js`, zero mid-clause 1-word `<voice>` cuts.
   - Single-batch synthesis by default (`maxChars = 2400`, sentence-boundary safe) + frame-clean MP3 concatenation stripping ID3v2.4+footer, ID3v1, and `Xing`/`Info`/`VBRI` frames on ALL slices (`idx === 0` included) + exact `batchTimings` + `blobCache` LRU URL revocation.
   - `speakVocabPhrase()` uses `buildSingleVoiceSsml()` (never deleted `buildSsml()`).
5. **True 0-to-Fluent Target-Language Immersion Scaling & Comprehensible Input:**
   - Strict zero unexplained foreign words at Band 0 & Band 1 across ALL 18 languages (`18 × 8 = 144` theme packs, every chunk with an authentic native `.line`).
   - Real monotonic target-language ratio scaling: **Band 0 (18–35%) → Band 1 (30–48%) → Band 2 (45–65%) → Band 3+ (72–95%)**, with `< 15%` cross-beat English boilerplate across 6 consecutive beats.

## 2. Live AI Companion, Vocab Firewall & Cloud Worker
6. **Canonical Accent-Stripped Vocab Firewall (Client + Engine + Worker):**
   - Single canonical NFD accent-stripping, punctuation-stripping `normVocabKey` / `normPhraseKey` across `index.html`, `scaffold-engine.js`, and `worker.js` (unaccented `"un cafe"` / `"manana"` / `"tenes ganas"` 100% block accented counterparts; both `|` and `::` keys supported).
   - Live exposure tracking enforces **max `+1` per chunk per beat**, scans forward `0..curIdx` so backgrounded/locked iOS `timeupdate` never misses brief spans, and uses word-boundary matching for Latin scripts (`"mar"` never matches `"martes"`/`"tomar"`).
   - Non-destructive Cloud sync (`mergeRemotePayload` & `worker.js` `mergeHeardConcepts`): `Math.max(count)`, preserves `meaning`, resolves `status` by `statusUpdatedAt` (sticky `known`), never splits phrases on commas, and persists explicit `"auto"` in `startByLang`.
7. **Anti-Stub, Anti-Duplicate, Anti-Ping-Pong & Honest Fallback:**
   - Live AI uses flowing `thoughts[]` with `<t>...</t>` (and `<b2>...</b2>`) tags, `collectRollingMemory()`, sampling diversity (`temperature: 0.9`, `presence_penalty`), balanced JSON extraction, and ZERO hardcoded `"Tranqui"` or `"la calle / el viento"` examples in `sysPrompt`.
   - `isValidAiPartSpans()` accepts rich multi-sentence Candidate-D turns (`spans.length >= 6 && chars >= 480`) while `isPingPongTranslation()` rejects 3-word sentence ping-pong, comma-chained parallel translations, and flashcard echoes.
   - Static fallbacks are **NEVER** stamped `isAi: true` — fallback status is surfaced honestly.
8. **Cloudflare Worker KV Isolation & Honest Billing (`apps/proxy/worker.js`):**
   - Cost tracking lives in its own decoupled KV key `cost:${userId}` — `/v1/tts` and `/v1/llm/chapter` **NEVER** call `saveState()` on `state:${userId}` (eliminating KV lost-update races).
   - Zero server-side `wellHeard` Pink-Elephant prompt injection.
   - DragonHD / DragonHDOmni billed accurately at `\$30/1M` chars; `X-TTS-Engine: local-kokoro` rejected with HTTP `400`.

## 3. Player, Mobile PWA, Cost & UI Invariants
9. **Thought-Grouped Live Script & Clear "What I'm Learning & Why" Strip:**
   - `renderCurrentSpan()` renders full spoken thoughts via cached `getEntryLayout()` anchored to `batchTimings` with inline target highlights and diffed DOM updates (respecting `statusToastUntil` and preserving `lastPlayError` visibly in `--rose`).
   - Focus words display as interactive `phrase · meaning` pills inside the player card alongside `themeWhy`.
10. **Default Speed `1×` & WebKit Rate Persistence:**
    - `RATES = [1, 1.15, 0.85]`, `rateIdx = 0`, `defaultPlaybackRate` + `loadedmetadata`/`playing` re-apply.
11. **Honest Cost Counter (`Lifetime >= Session`) & Live Proven Heatmap:**
    - `applyServerCostSnapshot()` writes to `costByDevice.server` without wiping local BYOK device spend.
    - `computeProvenProfile()` has zero dead `level === 2` (`chTracksMarinate`) gates.
12. **iPhone PWA & Mobile Polish:**
    - `primeSilentAudio()` fires synchronously before async LLM fetches; `hashSpans(spans)` in `cacheKeyFor()` prevents stale audio; `version.json` (`cache: "no-store"`) alerts iPhone PWA to new releases; scrubbable `36px+` progress bar; `16px` mobile inputs; `didInitialScroll` guard; tappable `<button>` tooltips with detached-node pruning; zero committed secrets.

---

## Mandatory Pre-Push Release Gate (Every Commit to `main`)

```bash
node verify.mjs
```
All **28 invariants** must pass (exit code `0`) locally, via `.git/hooks/pre-push`, and in GitHub Actions CI before pushing to `main` on both `lodestonemain/stream` and `lodestonemain/lab`.
