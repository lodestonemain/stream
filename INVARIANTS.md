# Language Stream — Non-Negotiable Product & Engineering Invariants

> **Why this file exists:** Every rule below was earned from direct user feedback. Before ANY change is committed or pushed to `main`, `node verify.mjs` **MUST** pass with exit code `0`. Never undo or weaken any invariant below without explicit user approval.

---

## 1. The Live Companion Core (NOT a Pimsleur Tape!)
1. **ONE Continuous Audio Player — Playing or Paused:**
   - No lesson switching, no `1 · Intro / 2 · Scenario / 3 · Flow` tabs, no chapter arrows (`‹ ›`), no chapter dots, no multi-card swipe deck, no `Next ›` tape skipping.
   - One person talking to you continuously: Beat `N` silently prefetches Beat `N+1` (both text & audio) so the conversation flows infinitely with zero gaps until you pause.
2. **Open Immediately in the Target Language Using What You Know (In YOUR World Right Now):**
   - Beat 0 MUST open immediately in the target language (`spans[0][0] === lang`, NEVER 15 seconds of pure English small talk first!), greeting you using words you ALREADY know from `heardConcepts` (without re-teaching or lecturing them) — or a warm 1-word target greeting immediately translated if you have 0 words yet.
   - `getWorldContext()` reads real device day of week (`Monday`…`Sunday`), local time of day (`early morning`, `morning`, `midday`, `afternoon`, `evening`, `night`), and the `"Right now"` context bar (1-tap activity chips + optional freeform note, ready for future Meta glasses / visual context).
   - Beat 1+ continues mid-conversation using rolling `lastThought` memory without ever re-greeting or resetting.
3. **Zero Pimsleur Drills & Zero 3rd-Person Stories:**
   - NEVER use drill phrasing (`"Number one..."`, `"Number four means..."`, `"Let's do an ear check"`, `"Before we jump into our scenario"`, `"Solid work today"`, `"Lesson 2"`).
   - NEVER invent 3rd-person stories about fictional characters (`Sam`, `Maya`, `Leo`, `Clara`). Talk directly to `"you"` like a real human friend beside you.
4. **Same-Person Native-Target + Omni-Base Voice (NEVER English Pronouncer on Foreign Words!):**
   - Every target-language span MUST ALWAYS use the **100% native target voice** (`es-AR-ElenaNeural` / `es-AR-TomasNeural` for authentic Rioplatense `"la plasha"` / `"la cashe"`, `zh-CN-XiaoxiaoNeural` / `zh-CN-YunxiNeural` `style="chat"`, `sv-SE-SofieNeural` / `sv-SE-MattiasNeural`, etc.) — **NEVER** an `en-US-*` voice reading foreign words!
   - Base-language (`en-US`) spans use **the exact same person's `:DragonHDOmniLatestNeural` voice** (e.g. `es-AR-Elena:DragonHDOmniLatestNeural` with `<lang xml:lang="en-US">`) so it is ONE human companion speaking both languages authentically.
   - NEVER wrap foreign `<lang>` tags inside `<mstts:express-as style="calm">`, NEVER use `<prosody pitch="...">` DSP warping, and NEVER insert artificial `<break time="...">` cuts.
   - Optional BYOK OpenAI `gpt-4o-mini-tts` (`coral`/`ash`) supported cleanly.
5. **Strict Comprehensible Input at Starting Levels (`0` / `A1` / `HSK1` / `N5` / `TOPIK1`):**
   - Every new word woven into conversation has its natural meaning right beside it in plain English — **zero unexplained foreign words** at Band 0 and Band 1 across all 18 languages.
   - Gradually shifts from majority base language (Band 0/1) → balanced mix (Band 2) → fluent target-language companionship (Band 3+).

## 2. Live AI Companion & Vocab Firewall
6. **Hard Client-Side Vocab Firewall (Standard AND Live AI):**
   - Any word with `status === "known"` OR `count >= 3` (e.g., `tranqui` at `7×!`, `hoy`/`dale` at `3×!`) is **strictly skipped** in both Standard companion beats AND Live AI beats (scrubbed programmatically in JS so small models cannot leak banned words via the Pink-Elephant effect).
   - `mergeRemotePayload()` refreshes Beat 0 once Cloud vocab finishes syncing (when not playing).
7. **Anti-Stub, Anti-Duplicate & Anti-Ping-Pong Validation (Underlying Inline `<t>...</t>` JSON):**
   - Live AI uses flowing conversational `thoughts[]` with inline `<t>...</t>` (and `<b2>...</b2>`) tags parsed by `parseTaggedThoughtsToSpans()` — NEVER alternating `[["es-AR","..."],["en","..."]]` parallel translation pairs!
   - NEVER say one sentence in one language and then say or translate that exact same sentence in the other language, and NEVER emit flashcard echoes (`"Yeah, X is just Y. Again, X is Y. Put X and Y together"`).
   - `isPingPongTranslation()` runs automatically inside `isValidAiPartSpans()` (rejecting ping-pong drafts + triggering retry) AND inside `pruneTinySavedChapters()` (purging stale ping-pong chapters from `localStorage`).
   - Every AI beat must have `>= 18` spans, `>= 550` spoken chars, `< 65%` overlap with the previous beat (`!partsTooSimilar`), and pass `!isPingPongTranslation()`.
8. **Honest 3-Language Companion Mode:**
   - Never repeat the exact same sentence mechanically in 3 languages.
   - 3-language mode cleanly requires Live AI (never silently plays broken/unsynced static tracks).

## 3. Player & UI Invariants
9. **Live Script Always Visible While Playing:**
   - `renderCurrentSpan()` + `loadedmetadata` / `playing` / `timeupdate` listeners keep the live transcript visible and synced at all times.
10. **Default Speed is Always `1×`:**
    - `RATES = [1, 1.15, 0.85]`, `rateIdx = 0`, base SSML rate `0%`, and `applyProficiency()` must never override `rateIdx`.
11. **Real-Time Vocab Progress & Unclipped Vocab List:**
    - Heard counts increment live as spans play (`recordLiveHeardSpan`), highlight with `.live-hit`, and bubble newly heard words to the top.
    - No `max-height: 310px` 7-line cutoff on `.history-list`.
    - Visible, scrubbable progress bar with live elapsed/duration readout.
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
