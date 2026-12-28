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

/* --- 8. A mock that ran out of time records only what was answered ---------------------------- */

/* The failure this pins down: a paper that times out at question 90 used to push all 125 items into
 * the review queue and the per-domain counters, so 35 questions the candidate never saw counted as
 * mistakes. Unreached items must still score as not-correct on the 1000-point scale. mock.js is a
 * browser IIFE, so it runs here against a minimal document stub and its own storage backing. */

const stubEl = {
  innerHTML: "",
  textContent: "",
  className: "",
  querySelector: () => stubEl,
  querySelectorAll: () => [],
  addEventListener: () => {},
  setAttribute: () => {},
  getAttribute: () => null,
  focus: () => {}
};
const stubDocument = { getElementById: () => stubEl, addEventListener: () => {} };

const mockBacking = new Map();
const mockStoreWindow = {
  localStorage: {
    getItem: (k) => (mockBacking.has(k) ? mockBacking.get(k) : null),
    setItem: (k, v) => mockBacking.set(k, String(v)),
    removeItem: (k) => mockBacking.delete(k)
  }
};
const mockStore = new Function("window", `${storageSrc}\n;return CC_STORE;`)(mockStoreWindow);

const progressWindow = { CC_STORE: mockStore, CC_OUTLINE, CC_BANK };
const progressSrc = readFileSync(join(ROOT, "assets/js/progress.js"), "utf8");
const CC_PROGRESS = new Function(
  "window",
  "document",
  `${progressSrc}\n;return CC_PROGRESS;`
)(progressWindow, stubDocument);

const mockWindow = {
  location: { search: "", pathname: "/mock.html" },
  CC_OUTLINE,
  CC_BANK,
  CC_PROGRESS,
  setInterval: () => 0,
  clearInterval: () => {}
};
const CC_MOCK = new Function(
  "window",
  "document",
  "CC_BANK",
  "CC_STORE",
  `${mockSrc}\n;return window.CC_MOCK;`
)(mockWindow, stubDocument, CC_BANK, mockStore);

CC_MOCK.init();

const form = CC_BANK.sample(WEIGHTS, 125);
const REACHED = 90;
const expectedWrong = [];

CC_MOCK.state.items = form;
CC_MOCK.state.answers = {};
CC_MOCK.state.index = 0;
CC_MOCK.state.phase = "running";
CC_MOCK.state.endsAt = Date.now() + 1000;

form.slice(0, REACHED).forEach((item, i) => {
  const wrong = item.options.find((o) => o.key !== item.answer);
  const key = i % 3 === 0 ? wrong.key : item.answer;
  CC_MOCK.state.answers[item.id] = key;
  if (key !== item.answer) expectedWrong.push(item.id);
});

const unreachedIds = form.slice(REACHED).map((item) => item.id);
const mockResult = CC_MOCK.score();
CC_MOCK.submit(true);

if (mockResult.total !== form.length) {
  fail("mock timeout", `scored ${mockResult.total} items, not the whole ${form.length}-item form`);
}
if (mockResult.answered !== REACHED) fail("mock timeout", `counted ${mockResult.answered} answered, not ${REACHED}`);
if (mockResult.unreached.length !== form.length - REACHED) {
  fail("mock timeout", `counted ${mockResult.unreached.length} unreached items, not ${form.length - REACHED}`);
}
if (mockResult.missed.length !== expectedWrong.length) {
  fail("mock timeout", `listed ${mockResult.missed.length} missed items, not the ${expectedWrong.length} answered wrongly`);
}

/* The scale: unreached items are not-correct, so the score is out of the full form. */
const expectedScaled = Math.round(((REACHED - expectedWrong.length) / form.length) * 1000);
if (mockResult.scaled !== expectedScaled) {
  fail("mock timeout", `scaled score ${mockResult.scaled} does not treat unreached items as not-correct (expected ${expectedScaled})`);
}

/* The review queue: answered-and-wrong only. */
const queued = mockStore.missedIds().slice().sort();
const expectedQueue = expectedWrong.slice().sort();
if (queued.join(",") !== expectedQueue.join(",")) {
  const strays = queued.filter((id) => !expectedWrong.includes(id));
  fail(
    "mock timeout",
    `the review queue holds ${queued.length} ids, expected ${expectedQueue.length}` +
      (strays.length ? `; ${strays.length} were never answered, e.g. ${strays[0]}` : "")
  );
}

/* The progress counters: one entry per answered item, nothing for an unreached one. */
const mockProgress = mockStore.get("progress");
const recordedIds = Object.keys(mockProgress.items || {});
if (recordedIds.length !== REACHED) {
  fail("mock timeout", `per-item progress holds ${recordedIds.length} items, not the ${REACHED} answered`);
}
for (const id of unreachedIds) {
  if (mockProgress.items[id]) {
    fail("mock timeout", `${id} was never reached but has a progress entry`);
    break;
  }
}
const answeredPerDomain = [1, 2, 3, 4, 5].reduce(
  (sum, n) => sum + ((mockProgress.domains || {})[String(n)] || { answered: 0 }).answered,
  0
);
if (answeredPerDomain !== REACHED) {
  fail("mock timeout", `per-domain counters total ${answeredPerDomain} answers, not the ${REACHED} answered`);
}

/* Hearts stay out of mock mode, so a paper cannot be shortened or coloured by a run of misses. */
if (CC_PROGRESS.state().hearts !== CC_PROGRESS.MAX_HEARTS) {
  fail("mock timeout", `a mock spent hearts (${CC_PROGRESS.state().hearts} left); a full paper must not touch them`);
}
if (CC_PROGRESS.state().xp <= 0) {
  fail("mock timeout", "a mock awarded no XP, so progress.js is not wired into the paper");
}
ok(
  `mock timed out at ${REACHED} of ${form.length}: ${expectedWrong.length} wrong answers queued for review, ` +
    `${form.length - REACHED} unreached items excluded from the queue and the counters but scored as not-correct ` +
    `(${mockResult.scaled}/1000), hearts untouched`
);

/* --- 9. Every design token in use is declared ------------------------------------------------- */

/* Inline styles in the pages and the JS templates read var(--cc-*) tokens. A token renamed or
 * dropped from app.css fails silently in the browser (the property just resets), so every name
 * referenced anywhere must be declared in the light :root block, which is the base theme. */
const appCss = readFileSync(join(ROOT, "assets/css/app.css"), "utf8");
const rootBlock = appCss.match(/(?:^|\n)\s*:root\s*\{([^}]*)\}/);
if (!rootBlock) {
  fail("assets/css/app.css", "has no plain :root { … } token block");
} else {
  const declared = new Set([...rootBlock[1].matchAll(/(--cc-[\w-]+)\s*:/g)].map((m) => m[1]));
  const tokenSources = [
    ...PAGES,
    ...readdirSync(join(ROOT, "assets/js")).filter((n) => n.endsWith(".js")).map((n) => `assets/js/${n}`),
    "assets/css/app.css"
  ];
  const referenced = new Set();
  for (const rel of tokenSources) {
    for (const m of readFileSync(join(ROOT, rel), "utf8").matchAll(/var\(\s*(--cc-[\w-]+)/g)) {
      referenced.add(m[1]);
      if (!declared.has(m[1])) fail(rel, `uses var(${m[1]}), which the light :root block of app.css does not declare`);
    }
  }
  ok(`design tokens: ${referenced.size} var(--cc-*) names referenced across ${tokenSources.length} files, all declared in :root`);
}

/* --- 10. The footer privacy note states the four facts ---------------------------------------- */

/* docs/design/REDESIGN-ADDENDUM.md section 6. "local storage" is spelled as two words because
 * tools/storage-keys.mjs rejects the API identifier anywhere outside storage.js. */
const chromeSrc = readFileSync(join(ROOT, "assets/js/chrome.js"), "utf8");
const PRIVACY_FACTS = ["cc-footer", "<details", "<summary>Privacy</summary>", "local storage", "server", "cookies", "cdn.tailwindcss.com"];
for (const fact of PRIVACY_FACTS) {
  if (!chromeSrc.includes(fact)) fail("assets/js/chrome.js", `the footer privacy note no longer contains "${fact}"`);
}
ok("footer privacy note: local storage only, nothing sent to a server, no cookies, Tailwind from cdn.tailwindcss.com");

/* --- 11. Page scripts are deferred and bootstraps wait for DOMContentLoaded -------------------- */

/* Only Tailwind, storage.js and theme.js may block parsing (theme.js sets data-theme before the
 * first paint). Every other local script is deferred, and each inline bootstrap runs on
 * DOMContentLoaded, which fires after the deferred scripts have run in order. */
const HEAD_SYNC = ["assets/js/storage.js", "assets/js/theme.js"];
let deferredCount = 0;
for (const page of PAGES) {
  const html = readFileSync(join(ROOT, page), "utf8");
  const [head, body = ""] = html.split("</head>");
  const headLocal = [...head.matchAll(/<script\s+src="([^"]+)"([^>]*)>/g)].filter((m) => !/^https?:/.test(m[1]));
  if (headLocal.map((m) => m[1]).join(",") !== HEAD_SYNC.join(",")) {
    fail(page, `<head> local scripts are [${headLocal.map((m) => m[1]).join(", ")}], expected [${HEAD_SYNC.join(", ")}]`);
  }
  for (const m of headLocal) {
    if (/\b(defer|async)\b/.test(m[2])) fail(page, `${m[1]} must stay synchronous in <head>`);
  }
  for (const m of body.matchAll(/<script\s+src="([^"]+)"([^>]*)>/g)) {
    if (/^https?:/.test(m[1])) continue;
    if (!/\bdefer\b/.test(m[2])) fail(page, `<script src="${m[1]}"> at the end of <body> is not deferred`);
    else deferredCount++;
  }
  const bootstraps = inlineScripts(body);
  if (bootstraps.length === 0) fail(page, "has no inline bootstrap");
  for (const inline of bootstraps) {
    if (!inline.includes("DOMContentLoaded")) fail(page, "an inline bootstrap does not wait for DOMContentLoaded");
  }
}
ok(`${PAGES.length} pages: ${deferredCount} body scripts deferred, bootstraps run on DOMContentLoaded, only storage.js and theme.js block in <head>`);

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
