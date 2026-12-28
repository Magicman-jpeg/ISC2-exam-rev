#!/usr/bin/env node
/*
 * tools/storage-keys.mjs — the localStorage key and stored-shape guard.
 *
 * WHY THIS EXISTS. The user's progress, streak, XP, missed-question queue and preferences live in
 * localStorage under cc.v1.*. A restyle must not rename, add or restructure any of those keys, or a
 * deploy silently resets someone's study state. This check pins the key set to the one main used
 * at 83ef15d, and pins the stored shape so a blob written by main reads back unchanged.
 *
 *   1. Static: only assets/js/storage.js may mention localStorage / sessionStorage / indexedDB /
 *      document.cookie (comments stripped). The union of string keys passed to .get/.set/.update/
 *      .clear on CC_STORE or store(), plus storage.js's own calls and DEFAULTS keys, must equal
 *      EXPECTED, and PREFIX must be "cc.v1.".
 *   2. Dynamic: storage.js, progress.js and sound.js (and theme.js once it exists) run over a
 *      recording fake localStorage; every key touched must be cc.v1.<EXPECTED> or cc.v1.probe.
 *   3. Main comparison: the static extraction rerun on the files of 83ef15d gives the same set.
 *   4. Shape fixture: main-shaped blobs read back field-for-field identical; the only permitted new
 *      field is the additive optional prefs.theme.
 *
 * No dependencies. Run with: node tools/storage-keys.mjs — exits 0 on success, 1 on any failure.
 */
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = "83ef15d";
const EXPECTED = ["prefs", "progress", "missed", "streak", "selfcheck"];
const PREFIX = "cc.v1.";
const TRANSIENT = ["probe"];
/* Fields a newer build may add to a main-shaped blob, per key. Nothing else may appear. */
const ADDITIVE = { prefs: ["theme"] };
const STORAGE_FILE = "assets/js/storage.js";

const failures = [];
const notes = [];
const fail = (where, message) => failures.push(`${where}: ${message}`);
const ok = (message) => notes.push(message);

/* --- Source helpers ---------------------------------------------------------------------------- */

/* Remove // and /* *\/ comments outside string and template literals. */
function stripComments(src) {
  let out = "";
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    const n = src[i + 1];
    if (c === '"' || c === "'" || c === "`") {
      let j = i + 1;
      while (j < src.length && src[j] !== c) j += src[j] === "\\" ? 2 : 1;
      out += src.slice(i, j + 1);
      i = j + 1;
    } else if (c === "/" && n === "/") {
      while (i < src.length && src[i] !== "\n") i++;
    } else if (c === "/" && n === "*") {
      const end = src.indexOf("*/", i + 2);
      i = end === -1 ? src.length : end + 2;
      out += " ";
    } else {
      out += c;
      i++;
    }
  }
  return out;
}

function inlineScripts(html) {
  return [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
}

const STORAGE_API = /\b(localStorage|sessionStorage|indexedDB|document\s*\.\s*cookie)\b/;
const ACCESSOR = /\b(?:CC_STORE|store\(\s*\))\s*\.\s*(get|set|update|clear)\s*\(\s*([^,)]*)/g;
const BARE_CALL = /(^|[^.\w$])(get|set|update|clear)\s*\(\s*(["'])([^"']+)\3/g;

/* Evaluate storage.js against a window with no localStorage, to read its DEFAULTS and PREFIX. */
function storageConstants(src) {
  const store = new Function("window", `${src}\n;return CC_STORE;`)({});
  return { prefix: store.PREFIX, defaults: Object.keys(store.DEFAULTS || {}) };
}

/*
 * Static extraction over a list of { path, text } files. Returns the key set and records failures
 * (prefixed with `label`) for storage APIs outside storage.js and for non-literal keys.
 */
function extractKeys(files, label) {
  const keys = new Set();
  let storageSrc = null;
  for (const { path, text } of files) {
    const chunks = path.endsWith(".html") ? inlineScripts(text) : [text];
    for (const chunk of chunks) {
      const code = stripComments(chunk);
      if (path !== STORAGE_FILE && STORAGE_API.test(code)) {
        fail(`${label} ${path}`, `mentions ${code.match(STORAGE_API)[1]}; only ${STORAGE_FILE} may touch storage`);
      }
      for (const m of code.matchAll(ACCESSOR)) {
        const arg = m[2].trim();
        const literal = arg.match(/^(["'])([^"']*)\1$/);
        if (literal) keys.add(literal[2]);
        else fail(`${label} ${path}`, `.${m[1]}(${arg}) uses a non-literal key, which this check cannot verify`);
      }
      if (path === STORAGE_FILE) {
        for (const m of code.matchAll(BARE_CALL)) keys.add(m[4]);
      }
    }
    if (path === STORAGE_FILE) storageSrc = text;
  }
  if (storageSrc === null) {
    fail(label, `${STORAGE_FILE} is missing`);
    return { keys, prefix: null };
  }
  const { prefix, defaults } = storageConstants(storageSrc);
  for (const k of defaults) keys.add(k);
  return { keys, prefix };
}

function isScanned(path) {
  if (path.endsWith(".html")) return !path.includes("/");
  if (!path.endsWith(".js")) return false;
  return /^assets\/js\/[^/]+\.js$/.test(path) || path.startsWith("data/");
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(relative(ROOT, full).split("\\").join("/"));
  }
  return out;
}

function sameSet(a, b) {
  return a.size === b.size && [...a].every((k) => b.has(k));
}
const show = (set) => [...set].sort().join(", ");
const expectedSet = new Set(EXPECTED);

/* --- 1. Static scan of the working tree -------------------------------------------------------- */

const treeFiles = [
  ...readdirSync(ROOT).filter((n) => n.endsWith(".html")),
  ...walk(join(ROOT, "assets/js")),
  ...walk(join(ROOT, "data"))
]
  .filter(isScanned)
  .sort()
  .map((path) => ({ path, text: readFileSync(join(ROOT, path), "utf8") }));

const tree = extractKeys(treeFiles, "tree");
if (tree.prefix !== PREFIX) fail("tree", `storage PREFIX is ${JSON.stringify(tree.prefix)}, not "${PREFIX}"`);
if (!sameSet(tree.keys, expectedSet)) {
  fail("tree", `keys are {${show(tree.keys)}}, expected {${show(expectedSet)}}`);
}
ok(`static: ${treeFiles.length} files, prefix ${tree.prefix}, keys ${show(tree.keys)}; storage APIs only in ${STORAGE_FILE}`);

/* --- 2. Dynamic run over a recording localStorage ---------------------------------------------- */

function recordingStorage(seed) {
  const backing = new Map(Object.entries(seed || {}));
  const touched = new Set();
  return {
    backing,
    touched,
    api: {
      getItem: (k) => (touched.add(k), backing.has(k) ? backing.get(k) : null),
      setItem: (k, v) => (touched.add(k), backing.set(k, String(v))),
      removeItem: (k) => (touched.add(k), backing.delete(k)),
      key: (i) => [...backing.keys()][i] ?? null,
      get length() {
        return backing.size;
      },
      clear: () => {
        touched.add("*clear*");
        backing.clear();
      }
    }
  };
}

const stubEl = {
  innerHTML: "",
  textContent: "",
  className: "",
  querySelector: () => stubEl,
  querySelectorAll: () => [],
  addEventListener: () => {},
  setAttribute: () => {},
  removeAttribute: () => {},
  getAttribute: () => null,
  focus: () => {}
};
const stubDocument = {
  getElementById: () => stubEl,
  addEventListener: () => {},
  documentElement: stubEl
};

const read = (rel) => readFileSync(join(ROOT, rel), "utf8");
const storageSrc = read(STORAGE_FILE);
const loadStore = (win) => new Function("window", `${storageSrc}\n;return CC_STORE;`)(win);

const rec = recordingStorage();
const dynWindow = {
  localStorage: rec.api,
  matchMedia: () => ({ matches: false, addEventListener: () => {}, addListener: () => {} })
};
const S = loadStore(dynWindow);
dynWindow.CC_STORE = S;

for (const key of EXPECTED) {
  const value = S.get(key);
  S.set(key, value);
  S.update(key, (v) => v);
}
const probeItem = { id: "D1-001", domain: 1 };
S.recordAnswer(probeItem, false);
S.recordAnswer(probeItem, true);
S.missedIds();

const loadModule = (rel, name) =>
  new Function("window", "document", `${read(rel)}\n;return ${name};`)(dynWindow, stubDocument);

const CC_PROGRESS = loadModule("assets/js/progress.js", "CC_PROGRESS");
CC_PROGRESS.recordAnswer(probeItem, true);
CC_PROGRESS.recordAnswer(probeItem, false);
CC_PROGRESS.state();

const CC_SOUND = loadModule("assets/js/sound.js", "CC_SOUND");
CC_SOUND.setEnabled(false);
CC_SOUND.setEnabled(true);

const exercised = ["storage", "progress", "sound"];
if (existsSync(join(ROOT, "assets/js/theme.js"))) {
  const CC_THEME = loadModule("assets/js/theme.js", "CC_THEME");
  if (CC_THEME && typeof CC_THEME.set === "function") {
    for (const t of ["dark", "light", "system"]) CC_THEME.set(t);
  }
  exercised.push("theme");
}

const allowed = new Set([...EXPECTED, ...TRANSIENT].map((k) => PREFIX + k));
const strays = [...rec.touched].filter((k) => !allowed.has(k));
if (strays.length) fail("dynamic", `touched keys outside cc.v1.{${EXPECTED.join(",")},probe}: ${strays.join(", ")}`);
ok(`dynamic: ${exercised.join(", ")} touched only ${[...rec.touched].sort().join(", ")}`);

/* --- 3. Same key set as main at 83ef15d -------------------------------------------------------- */

function git(args) {
  return execFileSync("git", ["-C", ROOT, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 << 20 });
}

let baseAvailable = true;
try {
  git(["cat-file", "-e", `${BASE}^{commit}`]);
} catch {
  baseAvailable = false;
}
if (baseAvailable) {
  const baseFiles = git(["ls-tree", "-r", "--name-only", BASE])
    .split("\n")
    .filter(Boolean)
    .filter(isScanned)
    .map((path) => ({ path, text: git(["show", `${BASE}:${path}`]) }));
  const base = extractKeys(baseFiles, BASE);
  if (base.prefix !== tree.prefix) fail(BASE, `prefix was ${base.prefix}, the tree uses ${tree.prefix}`);
  if (!sameSet(base.keys, tree.keys)) fail(BASE, `keys were {${show(base.keys)}}, the tree uses {${show(tree.keys)}}`);
  else ok(`key set matches ${BASE} (${baseFiles.length} files scanned there)`);
} else {
  ok(`skip: ${BASE} not available`);
}

/* --- 4. A store written by main reads back unchanged ------------------------------------------- */

const FIXTURE = {
  prefs: { sound: false, reducedEffects: true },
  streak: { days: 3, lastStudyDate: "2026-12-27", xp: 120, hearts: 2, run: 1 },
  progress: {
    items: { "D1-001": { seen: 4, correct: 3, wrong: 1, lastCorrect: true } },
    domains: { 1: { answered: 4, correct: 3 } }
  },
  missed: { "D2-003": { streak: 1, addedAt: 1766793600000 } },
  selfcheck: { "1.1::0": "shaky" }
};

const seeded = recordingStorage(
  Object.fromEntries(Object.entries(FIXTURE).map(([k, v]) => [PREFIX + k, JSON.stringify(v)]))
);
const before = new Map(seeded.backing);
const reloaded = loadStore({ localStorage: seeded.api });

for (const [key, original] of Object.entries(FIXTURE)) {
  const value = reloaded.get(key);
  for (const field of Object.keys(original)) {
    if (JSON.stringify(value[field]) !== JSON.stringify(original[field])) {
      fail(`shape ${key}`, `field ${field} read back as ${JSON.stringify(value[field])}, written as ${JSON.stringify(original[field])}`);
    }
  }
  const extra = Object.keys(value).filter((f) => !(f in original) && !(ADDITIVE[key] || []).includes(f));
  if (extra.length) fail(`shape ${key}`, `a main-written blob gained field(s) ${extra.join(", ")}`);
}
for (const [k, v] of before) {
  if (seeded.backing.get(k) !== v) fail("shape", `reading ${k} rewrote the stored value`);
}
ok(`shape: main-shaped ${Object.keys(FIXTURE).join(", ")} read back field-for-field; additive fields allowed: prefs.theme`);

/* Choosing a theme over main-written prefs adds prefs.theme and keeps every other field. */
if (existsSync(join(ROOT, "assets/js/theme.js"))) {
  const themeWindow = { localStorage: seeded.api, CC_STORE: reloaded };
  const T = new Function("window", "document", `${read("assets/js/theme.js")}\n;return CC_THEME;`)(themeWindow, stubDocument);
  T.set("dark");
  const prefs = JSON.parse(seeded.backing.get(PREFIX + "prefs"));
  const expected = { ...FIXTURE.prefs, theme: "dark" };
  if (JSON.stringify(prefs) !== JSON.stringify(expected)) {
    fail("shape prefs", `CC_THEME.set("dark") stored ${JSON.stringify(prefs)}, expected ${JSON.stringify(expected)}`);
  } else if (T.get() !== "dark") {
    fail("shape prefs", `CC_THEME.get() returned ${T.get()} after set("dark")`);
  } else {
    ok(`shape: CC_THEME.set("dark") over main prefs stored ${JSON.stringify(prefs)}`);
  }
}

/* --- Report ------------------------------------------------------------------------------------ */

for (const note of notes) console.log(`ok  ${note}`);
if (failures.length) {
  console.error("");
  for (const line of failures) console.error(line);
  console.error(`\n${failures.length} storage-key failure(s).`);
  process.exit(1);
}
console.log(`\nlocalStorage keys: ${EXPECTED.map((k) => PREFIX + k).join(", ")} (+ transient ${PREFIX}probe); all checks passed.`);
process.exit(0);
