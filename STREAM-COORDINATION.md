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
| (3) | Re-land only the v39 parts that matter (no repeated openers, forward-only progression, Live AI + Vocab Firewall) on top of locked ONE-voice audio path | **IN FLIGHT (Next)** | — | Ready to start on `110cbf0` |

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

### Item (3) — Selective Re-Land of v39 Freshness & Live AI (In Flight / Next)
- **Scope (strictly on top of locked v41 ONE-`<voice>` audio path; zero audio/SSML regression):**
  - No repeated openers (`OPENING_SETTINGS_BY_LANG` + LRU `pickFreshOpeningSetting` keyed on `settingId`, Palermo excluded for `es-AR`, separate `openerScenes` tracking).
  - Forward-only narrator progression (`advanceFreshnessState` monotonic `sceneNumber`/`beatCounter`, non-destructive `mergeNarratorIntoProfile`, remote narrator merge preserving freshness fields, `"What's new"` summary line).
  - Live AI + Vocab Firewall improvements (keeping anti-chop beat length & Check #38 100% green; zero vocab list edits).
