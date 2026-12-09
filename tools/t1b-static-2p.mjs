#!/usr/bin/env node
// v47 T1b static 0-2P assertion (G73e P2-1 + T1b-S4, Neon R19b/R19d; CTO 2026-12-09 00:07 sidecar;
// G73g P2-2/P2-3/P2-4 in #8e). Folded into verify.mjs as Check 48 via runT1bStatic(); the CLI is kept for
// evidence runs.
//
// Asserts hasSecondPerson (frozen detector, story-anchor-narrator.js) is false for:
//   S-1  skeleton-key.js FALLBACK_LIFE_SCENES interruptOpens + resumeOpens (all scenes)
//   S-2  skeleton-key.js SAFE_QUOTED_INTROS + FALLBACK_CASUAL_RECALL_BRIDGES (with {gloss} unfilled)
//   S-3  phrase-moments.js every intro line, except the EXACT 6-line R19b literal-gloss allowlist
//   S-4  phrase-moments.js every recall prompt
//   S-5  the exact R19b allowlist is present and byte-identical
//   S-6  skeleton-key.js FALLBACK_LIFE_SCENES midStreamEntries (G73g P2-4; promoted from report-only in #8e).
//        Reachable: without narrator-world.js they lead the beat 1-2 opening span (738/15,120 pre-#8e, --no-world).
// Rotation caps (G73g R2 ear rulings; not 2P checks):
//   S-7  recalls: "how do/does/would (a) local(s)" <= 25% and "local(s)" <= 55% of all recall prompts (P2-2)
//   S-8  resumeOpens: "Back at it" opens <= 5 of all resumeOpens, and resumeOpens[0] uses >= 5 distinct frames (P2-3)
//   node tools/t1b-static-2p.mjs [--json]      exit 0 = all PASS
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath, pathToFileURL } from "node:url";

const DEFAULT_APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Neon R19b: these 6 intro lines cite the taught English gloss "thank you" in narrator first person.
// Exact-text allowlist (never a regex). Any edit to one of them drops it out of the allowlist.
export const R19B_ALLOWLIST = [
  "When someone really comes through for me, I give them a huge thank you with:",
  "A plain thanks isn't enough today - for a huge thank you, friends here say:",
  "Cashier slides my mug across the counter at {coffeeSpot} and I smile, thank you:",
  "Handed a warm bag of fruit at the stall, I look up and say thank you:",
  "Shopkeeper threw in an extra sweet roll for free, so I beamed thank you very much:",
  "Local walked two blocks just to show me the way - that deserves thank you very much:",
];
export const HDL_RE = /\bhow (?:do locals|does a local|would a local)\b/i;
export const LOCAL_RE = /\blocals?\b/i;

/** Extract `const NAME = <literal>;` from source and evaluate the literal in an empty context. */
export function literal(code, name) {
  const at = code.indexOf(`const ${name} = `);
  if (at < 0) throw new Error(`${name} not found`);
  let i = code.indexOf("=", at) + 1;
  while (/\s/.test(code[i])) i++;
  const open = code[i], close = open === "[" ? "]" : "}";
  let depth = 0, inStr = null, j = i;
  for (; j < code.length; j++) {
    const c = code[j];
    if (inStr) { if (c === "\\") j++; else if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'" || c === "`") inStr = c;
    else if (c === open) depth++;
    else if (c === close && --depth === 0) break;
  }
  return vm.runInNewContext(`(${code.slice(i, j + 1)})`, Object.create(null), { timeout: 2000 });
}

/** Run S-1..S-8 over an app dir. `hasSecondPerson` is injected so verify.mjs and the CLI share one detector. */
export function runT1bStatic(hasSecondPerson, app = DEFAULT_APP) {
  const src = (f) => fs.readFileSync(path.join(app, f), "utf8");
  const sk = src("skeleton-key.js"), pmSrc = src("phrase-moments.js");
  const scenes = literal(sk, "FALLBACK_LIFE_SCENES");
  const MOMENTS = literal(pmSrc, "MOMENTS");
  const checks = [];
  const check = (id, items) => {
    const hits = items.filter((x) => hasSecondPerson(x.text));
    checks.push({ id, scanned: items.length, hits: hits.length, pass: hits.length === 0 && items.length > 0, sample: hits.slice(0, 8) });
  };

  const opens = [], mids = [], resumes = [], resume0 = [];
  for (const sc of scenes) {
    for (const k of ["interruptOpens", "resumeOpens"]) (sc[k] || []).forEach((t, i) => opens.push({ where: `${sc.id}/${k}[${i}]`, text: t }));
    (sc.resumeOpens || []).forEach((t, i) => { resumes.push(t); if (i === 0) resume0.push(t); });
    (sc.midStreamEntries || []).forEach((t, i) => mids.push({ where: `${sc.id}/midStreamEntries[${i}]`, text: t }));
  }
  check("S-1 FALLBACK_LIFE_SCENES interruptOpens+resumeOpens", opens);
  check("S-2 SAFE_QUOTED_INTROS+FALLBACK_CASUAL_RECALL_BRIDGES", [
    ...literal(sk, "SAFE_QUOTED_INTROS").map((t, i) => ({ where: `SAFE_QUOTED_INTROS[${i}]`, text: t })),
    ...literal(sk, "FALLBACK_CASUAL_RECALL_BRIDGES").map((t, i) => ({ where: `FALLBACK_CASUAL_RECALL_BRIDGES[${i}]`, text: t })),
  ]);
  const allow = new Set(R19B_ALLOWLIST), intros = [], recalls = [];
  let allowSeen = 0;
  for (const [key, m] of Object.entries(MOMENTS)) {
    (m.intro || []).forEach((t, i) => { if (allow.has(t)) allowSeen++; else intros.push({ where: `${key}.intro[${i}]`, text: t }); });
    if (typeof m.recall === "string") recalls.push({ where: `${key}.recall`, text: m.recall });
  }
  check("S-3 phrase-moments intro (excl. exact R19b 6)", intros);
  check("S-4 phrase-moments recall", recalls);
  checks.push({ id: "S-5 R19b allowlist exact (6 present, byte-identical)", scanned: allowSeen, hits: 0, pass: allowSeen === R19B_ALLOWLIST.length });
  check("S-6 FALLBACK_LIFE_SCENES midStreamEntries", mids);

  const hdl = recalls.filter((x) => HDL_RE.test(x.text)).length, loc = recalls.filter((x) => LOCAL_RE.test(x.text)).length;
  checks.push({ id: `S-7 recall rotation: how-do-locals ${hdl}/${recalls.length} (<=25%), local(s) ${loc}/${recalls.length} (<=55%)`,
    scanned: recalls.length, hits: 0, pass: recalls.length > 0 && hdl <= 0.25 * recalls.length && loc <= 0.55 * recalls.length });
  // Frame = text before the first " - " (with any "here in {x}" tail dropped).
  const frame = (t) => t.split(" - ")[0].replace(/ here in \{[a-z]+\}$/, "");
  const backAtIt = resumes.filter((t) => /^Back at it\b/.test(t)).length, frames0 = new Set(resume0.map(frame)).size;
  checks.push({ id: `S-8 resumeOpens rotation: "Back at it" ${backAtIt}/${resumes.length} (<=5), resumeOpens[0] frames ${frames0} (>=5)`,
    scanned: resumes.length, hits: 0, pass: resumes.length > 0 && backAtIt <= 5 && frames0 >= 5 });

  return { tool: "t1b-static-2p-2", concepts: Object.keys(MOMENTS).length, checks, ok: checks.every((c) => c.pass) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { hasSecondPerson } = await import(pathToFileURL(path.join(DEFAULT_APP, "story-anchor-narrator.js")).href);
  const out = runT1bStatic(hasSecondPerson);
  if (process.argv.includes("--json")) console.log(JSON.stringify(out, null, 1));
  else {
    for (const c of out.checks) console.log(`${c.pass ? "PASS" : "FAIL"}  ${c.id}: ${c.hits}/${c.scanned}${c.id.startsWith("S-7") || c.id.startsWith("S-8") || c.id.startsWith("S-5") ? "" : " 2P"}`);
    console.log(out.ok ? "T1B STATIC 0-2P: ALL PASS" : "T1B STATIC 0-2P: FAIL");
  }
  process.exit(out.ok ? 0 : 1);
}
