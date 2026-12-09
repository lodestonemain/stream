// Language Stream — es-AR SPEAK-feed transform (Rioplatense pronunciation prep)
// Zero-dependency browser/Node UMD module exporting:
//   window.LS_SPEAK_FEED_ES_AR = {
//     VERSION, isEsAR,
//     speakWord,          // one Spanish word  -> respelled word
//     speakSpanish,       // one Spanish span's text -> SPEAK text (skips ⟦⟧/⟪⟫)
//     speakFeedSpans,     // [[lang, say, opts?], ...] -> NEW array; only es-AR spans change
//     speakFeedText,      // unsegmented mixed EN/ES passage -> SPEAK text (fallback)
//     isSpanishSentence, isSpanishOrthography
//   }
//
// Source: CTO rulings approved by Ryan (stream-integration, Dec 6) — "PERMANENT
// Rioplatense pronunciation prep". The voice gets a dialect-respelled feed;
// the DISPLAY text is NEVER changed. Every function here is pure: it returns
// new strings/arrays and never mutates its input.
//
// Rules, applied per Spanish word, in this order:
//   (a) silent h dropped:  hay→ai, ahí→aí, hombro→ombro, deshacer→desacer.
//       `ch` is kept. (h + ie/ue onsets — hielo, hueso — are only stripped of
//       the h; no extra y/gü respelling.)
//   (b) Rioplatense sheísmo: ll→sh (ella→esha, allí→ashí, calle→cashe);
//       consonantal y (y before a vowel) → sh (yo→sho, ya→sha, yendo→shendo,
//       playa→plasha). Word-final y after a vowel is the vowel i, respelled
//       as i (hay→ai, muy→mui, hoy→oi). The conjunction `y` is untouched.
//   (c) seseo: ce/ci (incl. cé/cí) → se/si, z → s (entonces→entonses,
//       vez→ves, acción→acsión).
//   (d) voseo forms pass through: no stress, accent or form change is ever
//       made (tenés, mirá, querés, sabés, vos stay as written; only rules
//       a–c touch their letters, e.g. hacés→asés). Stress is the voice's job.
//   (e) NEVER inside ⟦…⟧ or ⟪…⟫ (asides/glosses/names), NEVER on English.
//   Case is kept: Ella→Esha, Hay→Ai, LLAMA→SHAMA.
//
// Where segmentation comes from:
//   * PREFERRED — speakFeedSpans(spans): the builder's turnsToSpans() output
//     ([lang, say, opts]). Only spans whose lang is es-AR are transformed;
//     every other span (English scaffolding, other dialects) is copied as-is.
//   * FALLBACK — speakFeedText(text), for call sites that only have one flat
//     mixed passage (e.g. the batch-12 XTTS test feed es.txt).
//     LIMITATIONS of the fallback (documented, by design):
//       1. The passage is split into sentences on . ! ? (… and newlines).
//          A sentence is treated as Spanish only if it has more Spanish
//          markers (function words, á é í ó ú ñ ü ¿ ¡) than English function
//          words. Ties and unknowns stay English, i.e. untouched.
//       2. Spanish words embedded in an English-dominant sentence
//          ("…a wing, ala.") are NOT transformed. Code-switching inside one
//          sentence needs real segmentation — use speakFeedSpans.
//       3. Inside a Spanish sentence, a token is transformed only if it
//          matches Spanish orthography (letters a–z + áéíóúüñ, no k/w, no
//          th/ph/ck, not starting with sh). Loanwords like "show", "wifi",
//          "okay", "thriller" pass through untouched. Loanwords that look
//          Spanish (e.g. "hobby" has no k/w but "shopping" starts with sh;
//          "hotel" is Spanish anyway) are transformed by the rules — a
//          runtime override map is the place to fix any that sound wrong.
//   Both paths leave ⟦…⟧/⟪⟫ content byte-identical.
//
// OPEN QUESTION (flagged, not decided here): PRONUNCIATION-FIXES.md Stage 1.3
// says that in weave/braid modes ⟦…⟧ marks L2 (Spanish) target words. The
// ruling says never transform inside ⟦⟧, so in those modes target words are
// spoken without the dialect respelling. Changing that needs a CTO call.
(function (root) {
  "use strict";

  const VERSION = "speak-feed-es-ar/1.0.0";
  const BRACKET_RE = /(⟦[^⟧]*⟧|⟪[^⟫]*⟫)/u;
  const WORD_RE = /[\p{L}\p{M}]+/gu;
  const VOWEL = "aeiouáéíóúü";

  const ES_MARKERS = new Set((
    "el la los las un una unos unas y o pero que qué de del al en con por para " +
    "es está están son estoy soy hay muy ya yo vos tu tú su sus mi mis te se lo le les nos " +
    "esto esta este estos estas eso esa ese aquí ahí allí acá allá así entonces " +
    "también tiene tengo tenés no sí más menos como cómo cuando dónde donde porque " +
    "mirá vamos dale bueno ella él ellos ellas creo hace hacer ves voy vas va " +
    "hola gracias sobre todo nada algo"
  ).split(" "));
  const EN_MARKERS = new Set((
    "the an and or but of in on at to from with by for is are was were be been " +
    "it its it's there there's here you you're your yours i i'm my we our they " +
    "their she his her this that these those then than so if when what which who " +
    "see says say said shows show jumps up down man small print has have had do does " +
    "not just like into over out cover thing wing cat"
  ).split(" "));

  function isEsAR(lang) {
    return /^es[-_]ar$/i.test(String(lang || "").trim());
  }

  function isSpanishOrthography(tok) {
    if (!/^[a-zñáéíóúü]+$/i.test(tok)) return false;
    return !/[kw]|th|ph|ck|^sh/i.test(tok);
  }

  function applyCase(src, out) {
    if (src.length > 1 && src === src.toUpperCase() && src !== src.toLowerCase()) {
      return out.toUpperCase();
    }
    if (src[0] !== src[0].toLowerCase()) {
      return out.charAt(0).toUpperCase() + out.slice(1);
    }
    return out;
  }

  // Rules a–c on one word. Non-Spanish-orthography tokens are returned as-is.
  function speakWord(word) {
    const src = String(word);
    if (!src || !isSpanishOrthography(src)) return src;
    let w = src.toLowerCase();
    // (a) silent h — keep the h of `ch`.
    w = w.replace(/(^|[^c])h/g, "$1");
    // (b) ll → sh; consonantal y (before a vowel) → sh; final vowel+y → i.
    w = w.replace(/ll/g, "sh");
    w = w.replace(new RegExp("y(?=[" + VOWEL + "])", "g"), "sh");
    w = w.replace(new RegExp("([" + VOWEL + "])y$"), "$1i");
    // (c) seseo.
    w = w.replace(/c([eéií])/g, "s$1");
    w = w.replace(/z/g, "s");
    return applyCase(src, w);
  }

  function mapUnbracketed(text, fn) {
    return String(text)
      .split(BRACKET_RE)
      .map((part) => (BRACKET_RE.test(part) && /^[⟦⟪]/.test(part) ? part : fn(part)))
      .join("");
  }

  // One Spanish span → SPEAK text. Bracket asides stay byte-identical.
  function speakSpanish(text) {
    return mapUnbracketed(text, (chunk) => chunk.replace(WORD_RE, (w) => speakWord(w)));
  }

  // PREFERRED API. Returns a new spans array; input is never mutated.
  function speakFeedSpans(spans, opts) {
    const target = (opts && opts.lang) || "es-AR";
    if (!Array.isArray(spans)) return [];
    return spans.map((sp) => {
      if (!Array.isArray(sp)) return sp;
      const copy = sp.slice();
      if (copy[2] && typeof copy[2] === "object") copy[2] = Object.assign({}, copy[2]);
      const lang = String(copy[0] || "");
      if (isEsAR(lang) && isEsAR(target) && typeof copy[1] === "string") {
        copy[1] = speakSpanish(copy[1]);
      }
      return copy;
    });
  }

  function isSpanishSentence(sentence) {
    const plain = String(sentence).replace(/⟦[^⟧]*⟧|⟪[^⟫]*⟫/gu, " ");
    let es = /[¿¡]/.test(plain) ? 1 : 0;
    let en = 0;
    for (const m of plain.toLowerCase().matchAll(/[\p{L}']+/gu)) {
      const t = m[0];
      if (EN_MARKERS.has(t)) en++;
      else if (ES_MARKERS.has(t) || /[áéíóúñü]/.test(t)) es++;
    }
    return es > en;
  }

  // FALLBACK API for flat mixed passages (see LIMITATIONS above).
  function speakFeedText(text) {
    const parts = String(text).split(/((?:⟦[^⟧]*⟧|⟪[^⟫]*⟫|[^.!?…\n⟦⟪])*(?:[.!?…]+|\n|$))/u);
    return parts
      .map((s) => (s && isSpanishSentence(s) ? speakSpanish(s) : s))
      .join("");
  }

  const api = {
    VERSION,
    isEsAR,
    isSpanishOrthography,
    isSpanishSentence,
    speakWord,
    speakSpanish,
    speakFeedSpans,
    speakFeedText,
  };

  if (root && typeof root === "object") root.LS_SPEAK_FEED_ES_AR = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
