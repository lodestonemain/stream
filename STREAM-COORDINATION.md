# Language Stream — Coordination Log (`lodestonemain/stream`)

> Executive progress ledger for Ryan (CEO), Muse, and engineering agents. Every landed work-order item is logged here with its commit SHA, gate status, and what remains in flight.
>
> **Active Policy:** Vocab is **frozen at v0.4.1** — zero hours on vocab lists.

---

## Work Order Status

| # | Work Order Item | Status | Commit(s) | Gate |
|---|---|---|---|---|
| (1) | Fix broken `main` gate after v40 revert (`version.json` 40 vs `APP_VERSION` 38) | **DONE** | `c164f67` | 37/37 PASS (CI green: run `47606164273`) |
| (2) | Diagnose v39 "crazy pause" / voice-seam regression + lock down continuous ONE-voice playback + add listening checks | **DONE** | `110cbf0` | 38/38 PASS (`v41`) |
| (3) | Re-land only the v39 parts that matter (no repeated openers, forward-only progression, Live AI + Vocab Firewall) on top of locked ONE-voice audio path | **DONE** | `4996c86` | 39/39 PASS (`v42`, zero audio/SSML diff) |

---

## Landed Reports

### Item (1) — Fix Broken `main` Gate (`c164f67`, `v40`)
- **Problem:** Commit `63ce43c` reverted `index.html` and `verify.mjs` back to v38 (`APP_VERSION = 38`, `?v=38`, `v38|` cache keys) while bumping `version.json` to `{"v":40}` so cached v39 PWAs would refresh. That broke `verify.mjs` Check #1 (1/37 failed on `main` CI) and caused live clients to see a permanent `Update v40 ↻` mismatch (`40 > 38`).
- **Fix:** Aligned `index.html` (`APP_VERSION = 40`, all 8 `?v=40` script tags, `cacheKeyFor` prefix `v40|`, `#app-ver-tag` `v40`) and `verify.mjs` to **40** rather than downgrading `version.json` (preserving `40 > 39` PWA auto-update for any client still cached on v39).
- **Verification:** `node verify.mjs` passed 37/37 locally; GitHub Actions `Verify Language Stream Invariants` went **GREEN** on `c164f67` (run `47606164273`).

---

### Item (2) — v39 Regression Diagnosis + Continuous ONE-Voice Lockdown (`110cbf0`, `v41`)

#### Root Cause Diagnosis: Why v39 (`3a8eecd`) Had "Crazy Pauses" & Voice Seams
Auditing `git diff ec0f7b2..3a8eecd` and replaying v39's SSML renderer on real `es-AR` beats reproduced the failure deterministically:
1. **Primary cause — Two-speaker `<voice>`-switching replaced ONE-`<voice>` on `es-AR`:**
   - v39 introduced `ES_AR_SSML_MODE = "native-es-ar"` with `EN_HOST_VOICES` (`en-US-AvaMultilingualNeural` / `Andrew`) + `NATIVE_ES_AR_VOICES` (`es-AR-ElenaNeural` / `Tomas`), disabling `canSinglePersonMulti` for `es-AR`.
   - Every single inline Spanish word or `⟪place name⟫` emitted a brand-new `<voice>` tag with a **different speaker timbre** — turning a 1-`<voice>` v38 beat into **35 `<voice>` tags (Band 0) / 41 `<voice>` tags (Band 1)**, and turning a 90-word voice-16 passage into **12 `<voice>` tags / 11 mid-sentence speaker switches**.
2. **Why it caused "crazy pauses" (the zero-silence paradox):**
   - v39 stripped all `<mstts:silence>` tags assuming "no silence markup = zero silence." In Azure Speech SSML, **every `<voice>` boundary starts a new neural utterance** with Azure's default leading + trailing sentence silence (~350–750ms combined). Removing `Leading-exact` / `Tailing-exact` while multiplying `<voice>` tags 35–41× injected a half-second+ freeze and voice swap before and after every inline word.
3. **Compounding causes:**
   - v39's `splitSpanBatches()` split longer beats into multiple HTTP TTS batches when `voicesOf() > 40`, adding MP3 concatenation seams; and `isValidAiPartSpans()` lowered the beat floor from 480 -> 240 chars (`~90` word cap), increasing inter-beat `<audio>` transitions 3–4×.
   - **Why CI didn't catch it:** v39 rewrote `verify.mjs` Check #3 to *assert* the two-voice `es-AR-ElenaNeural` + `en-US-AvaMultilingualNeural` split instead of the ONE-`<voice>` invariant, and `verify.mjs` had no 18-language real-beat or high-frequency inline-writer listening audit.

#### What Was Locked Down in `110cbf0` (`v41`)
- **Single-batch continuity (`splitSpanBatches` in `index.html`):** Replaced the legacy `cur.length >= 28` span-count split (which had been splitting **48 of 72 real beats** into 2 MP3-stitched HTTP batches even under 2,400 chars) with voice-block-aware batching. All **72/72 real beats (18 langs × 4 bands)** now compile into **1 single HTTP TTS batch, 1 `<voice>` tag, 1 speaker, 0 mid-beat MP3 seams**.
- **SSML defense-in-depth (`buildSingleVoiceSsml` in `index.html`):** Preserved v38's ear-verified native-target multilingual ONE-`<voice>` path (`es-MX-Dalia/Jorge`, `fr-FR-Vivienne/Remy`, `zh-CN-Xiaoxiao/Yunyi`, etc.), hardened with automatic stripping of writer brackets (`⟦⟧⟪⟫`) and bare-punctuation attachment across Latin/CJK/quotes so future writer changes cannot leak tokens or create punctuation hiccups.
- **New `verify.mjs` Check #38 (Listening Seam & Pause Guard) + `INVARIANTS.md` #16:**
  - Hard static ban on `ES_AR_SSML_MODE` / `NATIVE_ES_AR_VOICES`.
  - Audits **all 18 languages × 4 bands (72 real beats)**, both genders (`pair-f`/`pair-m`), and all 3 fallback tiers (`primary`, `tier2`, `safe`) end-to-end through `splitSpanBatches()` + `buildSingleVoiceSsml()`: enforces strictly **1 `<voice>`**, **1 unique Multilingual/Indic speaker**, **1 batch (<= 2400 chars)**, zero `<break>`, zero raw `xml:lang="es-AR"`, zero bare punctuation `<lang>` tags, zero missing Latin spaces across `</lang><lang>`, and zero leaked markers.
  - Includes an **adversarial high-frequency inline writer stress test** (the exact 12-span `es-AR` fixture where v39 emitted 12 `<voice>` tags / 2 speakers, plus `zh-CN`, `sv-SE`, `hi-IN`). Confirmed empirically that Check #38 fails immediately on v39 (`3a8eecd`) and passes 38/38 on `v41`.
- **PWA cache-bust:** Bumped `version.json`, `APP_VERSION`, `?v=41`, and `cacheKeyFor` (`v41|`) cleanly in sync so devices pick up single-batch audio automatically.

---

### Item (3) — Freshness & Forward-Only Progression Re-Land (`4996c86`, `v42`)
- **Commit:** `4996c86` (`v42: re-land freshness & forward-only narrator progression on locked v41 ONE-voice audio path + Check #39 guard`).
- **Audio/SSML audit:** **ZERO audio/SSML lines touched** (`buildSingleVoiceSsml`, `splitSpanBatches`, `TARGET_MULTILINGUAL_VOICES`, `COMPANION_OMNI_VOICES`, and Check #38 completely untouched).
- **What landed on top of `v41`:**
  - **No repeated openers & zero Palermo (`es-AR`):** Added `OPENING_SETTINGS_BY_LANG` (`es-AR` 11 barrios excluding Palermo, `zh-CN` 6 Chengdu anchors, `sv-SE` 6 Stockholm anchors), LRU `pickFreshOpeningSetting()` keyed on `settingId`, `LS_NARRATOR_WORLD.getPersona` non-Palermo wrapper, Beat 0 fresh-setting selection with separate `openerScenes` tracking in `chaptersForBand()`, and Live AI Beat 0 setting anchor + Palermo ritual/arc filtering.
  - **Forward-only narrator progression:** Added `advanceFreshnessState()` (monotonic `sceneNumber` & `beatCounter`, `isSimpler` non-increment, `usedOpeners`/`usedSettings` cap 24, `recentScenes` newest-first cap 10, separate `openerScenes` cap 6, compact `lastChangedSummary`), non-destructive `mergeNarratorIntoProfile()` (`...cur` preservation), monotonic `mergeRemoteUserFile()` freshness merge, and playback-start commit (`ch._freshnessApplied`).
  - **Visible `"What's new"` proof-of-change UI line:** Added `buildWhatsNewSummary()` (strictly counting valid 7-day `firstHeardAt`, never falling back to `lastHeardAt`) + `renderWhatsNewLine()` + `#whats-new-line` inside the active player card, synced on render, play-start, and `saveUserFile()`.
  - **New `verify.mjs` Check #39 + PWA v42 sync:** Added Check #39 testing LRU rotation, zero Palermo, monotonic counters, `isSimpler` non-increment, non-destructive merges, strict 7-day `firstHeardAt`, and UI/Live-AI/Beat-0 wiring; synced `version.json` (`42`), `APP_VERSION`, `?v=42`, `v42|` cache key, and `.github/workflows/verify.yml`.
- **Gate status:** `node verify.mjs` → **ALL 39/39 INVARIANTS PASSED ✓** (including Check #38 listening seam/pause guard and new Check #39 freshness guard).

---

## Executive Rulings (CTO/COO)

### Ruling #1 — Post CANARY-9: Kill the Rulebook Writer, Anchor Scenes in the Engine, Train Continuation Pairs (`2026-12-05` — **CEO APPROVED**)
- **Approval & Retirement:** Ryan approved the full package: thin serializer, engine Continuation Anchor, **`v16.9` story prompt retired**, and **arc-planning rows dropped**.
- **Trigger:** CANARY-9 FAILED — coherence **46%** vs **90%** bar. Arc planning, consumption, and pivots all worked, but prose ignored `currentHolder`'s planned scene/place in ~half of beats (`holderDiscipline 38/76`), and adding the story prompt slice regressed fresh-open first-pass quality vs `v16.8.3`.
- **Diagnosis confirmed (Muse's read, CEO-approved):** The `v16.x` prompt is overloaded. Every stacked prose rule (story scene, asides, reuse ceilings, voseo) taxes the others. Discipline must leave the prompt and move into **engine construction** and **training data**.
- **Ruling:**
  1. **(a) Keep a prompt-builder "writer"? YES — as a thin state serializer only; kill the rulebook writer.**
     - Strip the prompt down to 4 items max (~250 system tokens): **(1)** output contract (`⟦L2⟧` / `⟪name⟫` markup, minimal JSON envelope, length target), **(2)** dialect + level/L2 share, **(3)** active state (short in-play vocab list + engine's `continueFrom` anchor), and **(4)** a 2–3 sentence voice baseline.
     - **Evict from the prompt:** all stacked negative rule lists, micro-policing (aside caps, reuse ceilings, device bans), and multi-line story-arc essays (`v16.9` story prompt retired). Anything enforceable by construction lives in the engine; everything stylistic (voseo, aside cadence, reuse rhythm, scene-following) moves into training data.
     - Pre-fine-tune (current API models), rely on the thin serializer + deterministic engine checks/retries for hard invariants — never re-stack prompt rules. Post-fine-tune (`DATA v0.2.0+`), the writer reduces to a pure structured header + continuation stem.
  2. **(b) Engine-anchored scenes? YES — lock scene/place by construction.**
     - **Engine fixes (deterministic):**
       - `currentHolder` lifecycle (scene/place selection, forward progression, pivots, no repeated openers/settings).
       - **Literal Continuation Anchor (`continueFrom`):** on fresh open or arc pivot, the engine emits a short, grounded **1–2 clause situational stem** (~8–18 words, zero greeting, zero Mad-Lib vocab slots) locking place + immediate physical action; on same-holder continuation, the verbatim `lastTail` of the prior beat *is* the anchor. The model continues directly from that stem (prefill or strict verbatim continuation) instead of obeying a prose instruction about where to be.
       - Vocab eligibility/firewall (vocab frozen at `v0.4.1`) and hard runtime/audio invariants (ONE-`<voice>` SSML, single-batch, length, bracket hygiene).
     - **Model owns (generative):** immediate sensory noticing, micro-action inside the anchored moment, natural spoken L1/L2 weave and voice (voseo, cadence, organic asides), choosing which concrete objects/words fit naturally, and leaving an open forward trail for the next beat's tail.
  3. **(c) Impact on Next Builder Round (`CANARY-10`) & `DATA v0.2.0`:**
     - **Next Builder Round (`CANARY-10` on `anchor-v1`):**
       - **STOP** prompt-tuning `v16.x` (`v16.8.3` is the ceiling for prose-rule prompting; `v16.9` retired).
       - Claude builds the anchored stack (thin serializer + engine Continuation Anchor stems; arc-planning rows dropped) and generates the same **18 chains** on `anchor-v1`.
       - **Cross-family blind gate:** Gemini grades the 18 `anchor-v1` chains blind on the within/across coherence rubric (preventing single-vendor self-grading). Gate bar: **`holderDiscipline >= 90%`**, **coherence `>= 90%`**, **zero fresh-open regression vs `v16.8.3`**.
     - **`DATA v0.2.0`:**
       - **Schema lock first:** Do not freeze or bulk-generate `DATA v0.2.0` until `anchor-v1` / `CANARY-10` locks the exact thin-header + `continueFrom` anchor schema — runtime and training formats must match 1:1.
       - **Continuation pairs, not rule-essays:** Every example is `[thin state header + engine anchor stem] -> [seamless continuation prose]`, covering all three transitions: **(i)** fresh-open anchored, **(ii)** same-holder `lastTail` continuation, and **(iii)** pivot-anchored holder handoff.
       - **Data IS the rulebook:** Gate every candidate training pair through the exact `holderDiscipline`, coherence, voseo, reuse-ceiling, bracket-syntax, and zero-slop validators *before* admitting it to `DATA v0.2.0`.

---

## Cross-Family Blind Grading Reports

### CANARY-11 — Gemini Blind Cross-Family Leg (`lodestonemain/lab` branch `anchor-v2` @ `f998e6f`)
- **Date:** `2026-12-06` (fulfills owed cross-family leg from CANARY-9/10/11).
- **Blind Protocol Verified:**
  - Source: `origin/anchor-v2:language-stream/datagen/canary/outputs-canary11.json` (same 18 chains, 76 beats = 18 fresh opens + 49 continuations + 9 mid-story pivots).
  - Prompt & rubric: exact `GRADER_SYS` verbatim from `canary9_score.py` and `grader_prompt()` over bracket-stripped `spoken` beats from `canary11_score.py`, shuffled with `random.Random("canary11:blind")` and opaque `chain-xxxxxx` IDs.
  - Strict isolation: 18 completely independent Gemini grader subagents (1 call per chain, zero file/tool access, zero metadata). Neither the grader subagents nor the coordinator viewed `CANARY-11-SCORECARD.md`, `grades-canary11.json`, or `canary11-summary.json` until after all 18 Gemini grades were scored and locked.
- **Verdict:** **CONFIRMED FAIL (Unanimous Cross-Family)** — Gemini independently **FAILS all three rubric legs** (`within`, `across`, and `zero scores <= 2`), confirming Claude Opus's FAIL verdict with **zero cross-family leniency rescue** (Gemini is stricter than Claude on continuation `across` by `-0.387` and flags `42` low scores vs Claude's `27`).

#### Headline Rubric Comparison (Gemini Blind vs Claude Opus Self-Family)

| Rubric Leg | Bar | Gemini (Blind Cross-Family) | Claude Opus (Self-Family) | Delta (Gem − Cla) | Cross-Family Agreement |
|---|---|---|---|---|---|
| `within` (n=76) | `>= 4.0` | **3.158** — **FAIL** | 3.171 — FAIL | `-0.013` | `r = 0.594` · exact `38/76` · within ±1 `71/76` (93.4%) |
| `across` all (n=58) | `>= 4.2` | **2.914** — **FAIL** | 3.224 — FAIL | `-0.310` | `r = 0.788` · exact `40/58` · within ±1 `54/58` (93.1%) |
| `across` continuation-only (n=49) | report | **2.633** | 3.020 | `-0.387` | Both confirm continuations are the core failure |
| `across` pivot-only (n=9) | report | **4.444** | 4.333 | `+0.111` | Both confirm pivots clear the bar cleanly |
| `scores <= 2` (within + across) | `0` | **42** (`17 within` [7 ones, 10 twos] + `25 across` [1 one, 24 twos]) — **FAIL** | 27 — FAIL | `+15` | Both fail hard |

#### Breakdown by Language (Gemini Blind)
| Language | Within Mean | Across Mean | Scores `<= 2` |
|---|---:|---:|---:|
| `es-AR` | 3.440 | 3.105 | 9 |
| `sv-SE` | 3.320 | 3.053 | 12 |
| `zh-CN` | 2.731 | 2.600 | 21 |

#### Per-Chain Gemini Blind Grades (18 Chains, 76 Beats)

| Chain ID | Lang | sIdx | Kind | Within (per beat) | Within Mean | Across (b2..bk) | Across Mean | Min |
|---|---|---:|---|---|---:|---|---:|---:|
| `c11-esAR-s0-arc` | `es-AR` | 0 | cont | `[4, 4, 4, 4]` | 4.000 | `[3, 2, 3]` | 2.667 | 2 |
| `c11-esAR-s1-pivot` | `es-AR` | 1 | pivot | `[3, 3, 3, 3]` | 3.000 | `[4, 5, 2]` | 3.667 | 2 |
| `c11-esAR-s3-arc` | `es-AR` | 3 | cont | `[3, 2, 2, 3]` | 2.500 | `[3, 3, 3]` | 3.000 | 2 |
| `c11-esAR-s4-pivot` | `es-AR` | 4 | pivot | `[2, 3, 4, 4, 4]` | 3.400 | `[3, 3, 5, 2]` | 3.250 | 2 |
| `c11-esAR-s5-arc` | `es-AR` | 5 | cont | `[4, 4, 3, 5]` | 4.000 | `[2, 2, 2]` | 2.000 | 2 |
| `c11-esAR-s6-pivot` | `es-AR` | 6 | pivot | `[3, 4, 4, 4]` | 3.750 | `[3, 5, 4]` | 4.000 | 3 |
| `c11-svSE-s0-arc` | `sv-SE` | 0 | cont | `[4, 4, 3, 4]` | 3.750 | `[3, 3, 3]` | 3.000 | 3 |
| `c11-svSE-s1-pivot` | `sv-SE` | 1 | pivot | `[3, 4, 4, 3]` | 3.500 | `[4, 5, 4]` | 4.333 | 3 |
| `c11-svSE-s3-arc` | `sv-SE` | 3 | cont | `[3, 1, 1, 1]` | 1.500 | `[2, 2, 2]` | 2.000 | 1 |
| `c11-svSE-s4-pivot` | `sv-SE` | 4 | pivot | `[4, 5, 3, 4, 2]` | 3.600 | `[4, 2, 5, 3]` | 3.500 | 2 |
| `c11-svSE-s5-arc` | `sv-SE` | 5 | cont | `[4, 3, 3, 5]` | 3.750 | `[3, 2, 2]` | 2.333 | 2 |
| `c11-svSE-s6-pivot` | `sv-SE` | 6 | pivot | `[4, 4, 4, 3]` | 3.750 | `[2, 5, 2]` | 3.000 | 2 |
| `c11-zhCN-s0-pivot` | `zh-CN` | 0 | pivot | `[4, 3, 4, 2, 5]` | 3.600 | `[2, 3, 5, 3]` | 3.250 | 2 |
| `c11-zhCN-s1-arc` | `zh-CN` | 1 | cont | `[3, 3, 4, 2]` | 3.000 | `[2, 2, 1]` | 1.667 | 1 |
| `c11-zhCN-s3-pivot` | `zh-CN` | 3 | pivot | `[1, 2, 1, 3]` | 1.750 | `[4, 3, 3]` | 3.333 | 1 |
| `c11-zhCN-s4-arc` | `zh-CN` | 4 | cont | `[3, 2, 1, 4]` | 2.500 | `[3, 2, 2]` | 2.333 | 1 |
| `c11-zhCN-s5-pivot` | `zh-CN` | 5 | pivot | `[3, 1, 3, 3, 2]` | 2.400 | `[2, 2, 2, 2]` | 2.000 | 1 |
| `c11-zhCN-s6-arc` | `zh-CN` | 6 | cont | `[4, 3, 3, 2]` | 3.000 | `[4, 3, 2]` | 3.000 | 2 |

#### Cross-Family Root-Cause Diagnosis (Why CANARY-11 Failed Both Graders)
1. **`contStem` without `lastTail` causes systematic timeline rewinds (`across_cont = 2.633` vs `across_pivot = 4.444`):** Dropping `lastTail` and injecting generic `"Still at <place>..."` / `"At <place>..."` stems keeps the location locked (`holderDiscipline 73/76`) but erases completed actions from the prior beat — causing repeated resets (re-waiting for a tram already boarded in `c11-svSE-s6-pivot`, teleporting back inside the pharmacy after walking out into the cold in `c11-zhCN-s1-arc`, re-tying a barber cape after the haircut finished in `c11-esAR-s0-arc`, re-entering dentist intake after the door opened in `c11-esAR-s4-pivot`, turning a bike into a car in `c11-svSE-s6-pivot`).
2. **Forced-vocab prop carousels crush `within` coherence (`3.158`, worst in `zh-CN` at `2.731` and `s3` bands):** Packing 4–5 unrelated target words into ~95 words without semantic filtering produces surreal jumps (e.g., `c11-svSE-s3-arc` jumping from baking to Pentecost/Muslim friend/Christmas-in-October/cat; `c11-zhCN-s3-pivot` night-bus garden/milk/paragraph/eating-pig; `c11-zhCN-s5-pivot` garden trowel + retired judge hospital + vomit-prank birthday cake).
3. **Implication for next build:** Restoring prior-beat continuity state (literal `lastTail` or compact completed-action carry) on `continue_thread` AND tightening target-word topical coherence / count per 95-word beat are required before any CANARY-12 or `DATA v0.2.0` freeze.


## v47 SHIP — Dec 9, 2026, 4:22 PM ET (Ryan direct CEO order)
- Ryan ordered v47 live in production, waiving the panel ship gate ("just put it live in production im the only one using the app", Dec 9, 4:18 PM ET). Ryan is the final judge; the order is recorded here as the ship approval.
- Deployed: staged patch fleet/staged/v47-3d6bda22/deploy.patch (SHA-256 7700ba0c, verified) onto b6d6616; commit a283320; live version.json verified {"v":47} by coordinator curl at 4:23 PM ET.
- Contents: rubric items 26 + 13/14 + Band-1 frames + remediation-3 (all four Session 29 J1 defect classes at 0/7,560 beats, verify 51/51). Session 29 graded this line 82/100 vs v46 live control 44/100. Known open: two rem3 template defects from the widened ear check — remediation-4 in flight, ships as the next wave.
