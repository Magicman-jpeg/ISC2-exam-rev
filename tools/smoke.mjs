#!/usr/bin/env node
/*
 * tools/smoke.mjs — cross-page integration checks for the seams between the feature areas.
 *
 * WHY THIS EXISTS. The site is verified by hand in a browser (see README, "Verifying"), but the
 * failures that actually happen when five separate pieces of work meet are mechanical: a page
 * loading its scripts in the wrong order, an inline bootstrap calling a global nothing on that page
 * defines, a <script src> pointing at a file that was renamed, or a bank invariant the quiz and the
 * mock both rely on. Those are all checkable without a browser, so they are checked here rather
 * than trusted to a manual click-through.
 *
 * No dependencies, no DOM. Run with: node tools/smoke.mjs
 * Exits 0 when every check passes; exits 1 after printing one line per failure.
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const failures = [];
const notes = [];

function fail(where, message) {
  failures.push(`${where}: ${message}`);
}

function ok(message) {
  notes.push(message);
}

/* --- 1. Every page's scripts exist, and every global it bootstraps is defined ---------------- */

const PAGES = readdirSync(ROOT).filter((name) => name.endsWith(".html")).sort();

/* Globals a page may use without loading anything: browser built-ins. */
const BUILT_INS = new Set(["document", "window", "console", "URLSearchParams", "location"]);

function scriptSources(html) {
  return [...html.matchAll(/<script\s+src="([^"]+)"/g)].map((m) => m[1]);
}

function inlineScripts(html) {
  return [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
}

/* Identifiers a file introduces into the global scope: `var CC_X =`, `global.CC_X =`,
 * `window.x =`, `const CC_X =` (the data files use const plus a window assignment). */
function globalsDefinedBy(source) {
  const found = new Set();
  for (const m of source.matchAll(/^\s*(?:var|const|let)\s+([A-Za-z_$][\w$]*)\s*=/gm)) {
    found.add(m[1]);
  }
  for (const m of source.matchAll(/\b(?:global|window)\.([A-Za-z_$][\w$]*)\s*=/g)) {
    found.add(m[1]);
  }
  return found;
}

/* Identifiers an inline bootstrap reads, ignoring property access and string contents. */
function globalsUsedBy(source) {
  const stripped = source.replace(/"[^"]*"|'[^']*'|\/\*[\s\S]*?\*\//g, " ");
  const used = new Set();
  for (const m of stripped.matchAll(/(^|[^.\w$])([A-Z][A-Z0-9_]{2,}|render[A-Za-z]+)\b/g)) {
    used.add(m[2]);
  }
  return used;
}

for (const page of PAGES) {
  const html = readFileSync(join(ROOT, page), "utf8");
  const defined = new Set(BUILT_INS);

  for (const src of scriptSources(html)) {
    if (/^https?:/.test(src)) continue;
    const path = join(ROOT, src);
    if (!existsSync(path)) {
      fail(page, `<script src="${src}"> does not exist`);
      continue;
    }
    for (const name of globalsDefinedBy(readFileSync(path, "utf8"))) defined.add(name);
  }

  for (const inline of inlineScripts(html)) {
    for (const name of globalsUsedBy(inline)) {
      if (!defined.has(name)) {
        fail(page, `the inline bootstrap uses ${name}, which no script loaded before it defines`);
      }
    }
  }

  /* Every page carries the non-dismissible staleness chrome and a skip link. */
  if (!html.includes('id="cc-chrome"')) fail(page, "has no #cc-chrome mount for the staleness banner");
  if (!html.includes("cc-skip-link")) fail(page, "has no skip link");
}
ok(`${PAGES.length} pages: script sources resolve, bootstrap globals are defined, chrome mounts present`);

/* --- 2. Load the bank the way the browser does ----------------------------------------------- */

function loadGlobalConst(relPath, name) {
  const src = readFileSync(join(ROOT, relPath), "utf8");
  return new Function(`${src}\n;return ${name};`)();
}

const CC_OUTLINE = loadGlobalConst("data/outline.js", "CC_OUTLINE");
const bankSrc = readFileSync(join(ROOT, "assets/js/bank.js"), "utf8");
const CC_BANK = new Function(`${bankSrc}\n;return CC_BANK;`)();
for (const n of [1, 2, 3, 4, 5]) {
  const src = readFileSync(join(ROOT, `data/questions/d${n}.js`), "utf8");
  new Function("CC_BANK", src)(CC_BANK);
}

/* --- 3. A quiz can start in each of the five domains, fully explained ------------------------- */

for (const domain of CC_OUTLINE) {
  const items = CC_BANK.byDomain(domain.number);
  if (items.length === 0) {
    fail(`domain ${domain.number}`, "has no items, so a quiz cannot start");
    continue;
  }
  for (const item of items) {
    const unexplained = item.options.filter((o) => !o.explanation || !o.explanation.trim());
    if (unexplained.length > 0) {
      fail(item.id, `${unexplained.length} option(s) have no explanation`);
    }
    if (!item.options.some((o) => o.key === item.answer)) {
      fail(item.id, `answer "${item.answer}" matches no option`);
    }
  }
  /* The objectives the learn flow links to must all be reachable from the bank. */
  for (const objective of domain.objectives) {
    if (CC_BANK.byObjective(objective.id).length === 0) {
      fail(`objective ${objective.id}`, "has no practice items, but learn.html offers a practice link");
    }
  }
}
ok(`all five domains have items; every option in all ${CC_BANK.counts().total} items carries an explanation`);

/* --- 4. The mock exam can draw a full weighted form ------------------------------------------- */

const WEIGHTS = { 1: 24, 2: 17.3, 3: 20, 4: 21.3, 5: 17.3 };
const drawn = CC_BANK.sample(WEIGHTS, 125);
if (drawn.length !== 125) {
  fail("mock", `CC_BANK.sample drew ${drawn.length} items, not the full 125-item form`);
}
if (new Set(drawn.map((i) => i.id)).size !== drawn.length) {
  fail("mock", "the drawn form repeats an item");
}
const drawnPerDomain = {};
for (const item of drawn) drawnPerDomain[item.domain] = (drawnPerDomain[item.domain] || 0) + 1;
for (const n of [1, 2, 3, 4, 5]) {
  if (!drawnPerDomain[n]) fail("mock", `domain ${n} is absent from the draw, so the breakdown has an empty row`);
}
ok(
  `mock draws ${drawn.length} unique items weighted ` +
    [1, 2, 3, 4, 5].map((n) => `D${n}:${drawnPerDomain[n]}`).join(" ")
);

/* The scale and the pass mark are read from the module rather than re-stated here. */
const mockSrc = readFileSync(join(ROOT, "assets/js/mock.js"), "utf8");
if (!/var PASS_SCORE = 700;/.test(mockSrc)) fail("assets/js/mock.js", "the pass mark is no longer 700");
if (!/var MAX_SCORE = 1000;/.test(mockSrc)) fail("assets/js/mock.js", "the scale is no longer out of 1000");
ok("mock scoring constants: 700 pass mark on a 1000-point scale");

/* --- 5. The manager's answer drill is reachable and rule-explained ---------------------------- */

const managers = CC_BANK.byTag("managers-answer");
if (managers.length < 25) fail("drill", `only ${managers.length} BEST/MOST/FIRST items, 25 required`);
for (const item of managers) {
  if (!item.reasoningRule || !item.reasoningRule.trim()) {
    fail(item.id, "is in the drill but names no reasoning rule");
  }
}
if (new Set(managers.map((i) => i.domain)).size !== 5) {
  fail("drill", "the drill does not cover all five domains");
}
ok(`manager's answer drill: ${managers.length} items across all five domains, each naming its rule`);

/* --- 6. Preferences and the missed queue survive a reload ------------------------------------- */

/* A localStorage stand-in. storage.js is reloaded over the same backing object to simulate the
 * reload, which is the behaviour the PROOF OF DONE asks for: mute, reload, still muted. */
const backing = new Map();
const fakeWindow = {
  localStorage: {
    getItem: (k) => (backing.has(k) ? backing.get(k) : null),
    setItem: (k, v) => backing.set(k, String(v)),
    removeItem: (k) => backing.delete(k)
  }
};
const storageSrc = readFileSync(join(ROOT, "assets/js/storage.js"), "utf8");
function freshStore() {
  return new Function("window", `${storageSrc}\n;return CC_STORE;`)(fakeWindow);
}

let store = freshStore();
if (store.get("prefs").sound !== true) fail("prefs", "sound is not ON by default");
store.update("prefs", (p) => {
  p.sound = false;
  return p;
});
store = freshStore(); /* the reload */
if (store.get("prefs").sound !== false) fail("prefs", "a sound-off preference did not survive a reload");
ok("sound preference: ON by default, and a mute survives a reload");

const probe = CC_BANK.byDomain(1)[0];
store.recordAnswer(probe, false);
if (store.missedIds().indexOf(probe.id) === -1) fail("missed queue", "a wrong answer did not enter the queue");
store.recordAnswer(probe, true);
if (store.missedIds().indexOf(probe.id) === -1) {
  fail("missed queue", "one correct answer retired the item; it should take two in a row");
}
store.recordAnswer(probe, true);
if (store.missedIds().indexOf(probe.id) !== -1) {
  fail("missed queue", "the item did not retire after two consecutive correct answers");
}
ok("missed queue: enters on a wrong answer, retires only after two consecutive correct answers");

/* --- 7. The self-check walks every objective bullet -------------------------------------------- */

const bulletCount = CC_OUTLINE.reduce(
  (sum, d) => sum + d.objectives.reduce((s, o) => s + (o.subtopics || []).length, 0),
  0
);
if (bulletCount === 0) fail("self-check", "data/outline.js exposes no subtopic bullets to self-rate");
if (!readFileSync(join(ROOT, "assets/js/selfcheck.js"), "utf8").includes("HEAVIEST")) {
  fail("self-check", "no longer points the final review at the heaviest domains");
}
ok(`self-check: ${bulletCount} objective bullets to rate, heaviest domains highlighted`);

/* --- Report ------------------------------------------------------------------------------------ */

for (const note of notes) console.log(`ok  ${note}`);
if (failures.length > 0) {
  console.error("");
  for (const line of failures) console.error(line);
  console.error(`\n${failures.length} integration failure(s).`);
  process.exit(1);
}
console.log(`\n${notes.length} integration checks passed.`);
process.exit(0);
