# Language Stream — Non-Negotiable Product & Engineering Invariants

> **Why this file exists:** Every rule below was earned from direct user feedback. Before ANY change is committed or pushed to `main`, `node verify.mjs` **MUST** pass with exit code `0`. Never undo or weaken any invariant below without explicit user approval.

---

## 1. Voice, Tone & Pedagogical Core
1. **Direct-to-You Companion (NEVER 3rd-person stories):** The host always talks directly to `"you"` like a grounded, calm human friend into a mic — never narrating fictional stories about Sam, Maya, Leo, or Clara.
2. **Normal-Person Chill Voices (NEVER infomercial / news-anchor voices):**
   - English host MUST use `en-US-EmmaMultilingualNeural` / `en-US-BrianMultilingualNeural` (never DragonHD Ava/Andrew infomercial tone).
   - Mandarin MUST use `zh-CN-XiaoxiaoNeural` / `zh-CN-YunxiNeural` with `<mstts:express-as style="chat">` (never news-anchor `Yunyang`).
   - Zero hype cheerleading (`"Awesome!!"`, `"Amazing job!!"`), almost zero exclamation marks.
3. **Strict Comprehensible Input at Starting Levels (`0` / `A1` / `HSK1` / `N5` / `TOPIK1`):**
   - Introduce ~6 useful thematic words ONE BY ONE with explicit native-language meanings (`"X means Y"`) BEFORE and AFTER saying each word, plus 1 chill plain-English sentence pattern note.
   - **Zero mystery words:** Never speak an unexplained target word or untranslated wall of foreign sentences at Band 0 or Band 1.
4. **Fresh ~10-Minute 3-Part Lesson Every Open:**
   - One focused ~10-minute session ("Today's Lesson") split into 3 distinct, substantial parts (~3–3.5 min each): `1 · Intro` → `2 · Scenario` → `3 · Flow`.
   - No cluttered static "Chapters" book chrome or busy percentage badges (`75% English` / `60% English` / `45% English`).
   - Randomize theme selection (`sessionSeed` + `recentThemesByLang`) so reopening the app gives a fresh lesson instead of repeating the same track.

## 2. Live AI Mode Architecture (Zero Stubs, Zero Cloned Parts, Zero Pink-Elephant Leaks)
5. **Plan + 3 Parallel Distinct Part Calls (NEVER single-shot 126-span JSON):**
   - Step 1 generates a compact lesson plan (theme, `patternTip`, `scenarioPremise`, 10 candidate chunks).
   - Step 2 runs 3 focused parallel calls (`Part 0 Intro`, `Part 1 Scenario`, `Part 2 Flow`) — each outputting `30–42` distinct spans.
6. **NEVER Clone `Part 0` into `Part 1` or `Part 2`:**
   - Every AI part is validated for minimum length (`>= 18` spans and `>= 550` spoken chars) AND cross-part distinctness (`!partsTooSimilar(a, b)` — head spans must differ and overlap `< 65%`).
   - Any failing part gets a targeted single retry, and if it still fails, a deterministic **part-specific** backstop (`compileLessonPart` for 2-lang or `buildThreeLangPartBackstop` for 3-lang) using the AI's own theme & verified chunks.
   - `pruneTinySavedChapters()` automatically purges any legacy/broken short or duplicate-part cached AI chapters from `localStorage` on boot.
7. **Hard Client-Side Vocab Firewall (Standard AND Live AI):**
   - Any word with `status === "known"` OR `count >= 3` (e.g., `tranqui` at `7×!`, `hoy`/`dale` at `3×!`) is **strictly skipped** in both Standard scaffold lessons AND Live AI lessons (scrubbed programmatically in JS after the AI Plan call so small models cannot leak banned words via the Pink-Elephant effect).
   - `mergeRemotePayload()` re-compiles Today's Lesson once Cloud vocab finishes syncing (when not currently playing).
8. **Honest 3-Language Companion Mode:**
   - Never repeat the exact same sentence mechanically in 3 languages.
   - 3-language mode cleanly requires Live AI (never silently plays broken/unsynced static tracks).

## 3. Player & UI Invariants
9. **Live Script Always Visible While Playing:**
   - `renderCurrentSpan()` + `loadedmetadata` / `playing` / `timeupdate` listeners keep the live transcript visible and synced at all times (never blank on `NaN` duration or cleared on `renderDeck()`).
10. **Default Speed is Always `1×`:**
    - `RATES = [1, 1.15, 0.85]`, `rateIdx = 0`, base SSML rate `0%`, and `applyProficiency()` must never override `rateIdx`.
11. **Real-Time Vocab Progress & Unclipped Vocab List:**
    - Heard counts increment live as spans play (`recordLiveHeardSpan`), highlight with `.live-hit`, and bubble newly heard words to the top.
    - No `max-height` 7-line cutoff on `.history-list`.
    - Visible, scrubbable audio progress bar with live elapsed/duration readout.
12. **Hover & Mobile-Tap Tooltips on Badges:**
    - Yellow `3×!` / `7×!` badges, `1×` counts, `imp` tags, and the `?` legend button all open `#ls-tooltip` on desktop hover and mobile tap.
13. **1-Tap AI Mode Switch:**
    - Top bar `#ai-mode-btn` (`AI: Off` ↔ `✦ AI On`), Setup `#ai-mode-seg`, and 1-field `#ai-quick-modal` Quick-Connect sheet.
14. **Beta Join Key & Security Hygiene:**
    - Label says `Join key (for beta only)` (no "invite code" wording), value `508507` configured on Worker.
    - **Zero secrets/API keys/tokens** ever committed to git.
    - Always bump `?v=NN` cache-busters across all script tags on every release.

---

## Mandatory Pre-Push Release Gate (Every Commit to `main`)

```bash
cd /home/antigravity/lodestonemain/stream
node verify.mjs
```

1. `node verify.mjs` **MUST** exit `0` with all checks passing.
2. Mirror updated files to `/home/antigravity/lodestonemain/lab/language-stream/apps/web/` (`index.html` → `argentinian-stream.html`, all other files 1:1).
3. Commit and push directly to `main` on BOTH `lodestonemain/stream` and `lodestonemain/lab`.
4. Verify GitHub Pages deployment status is `built` and live HTML serves the new `?v=NN`.
