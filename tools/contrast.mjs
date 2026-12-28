#!/usr/bin/env node
/*
 * tools/contrast.mjs — WCAG 2.x contrast of every text-on-background token pairing, both themes.
 *
 * Reads the three token blocks of assets/css/app.css: the light `:root { … }`, the explicit dark
 * `:root[data-theme="dark"] { … }` and the OS-following dark block inside
 * `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { … } }`.
 * Fails when:
 *   - the two dark blocks differ, or a light colour token has no dark value;
 *   - any pair in PAIRS is below its minimum (4.5:1 text, 3:1 non-text) in either theme;
 *   - a text-like token (see TEXT_PREFIXES) is declared but appears in no pair as a foreground,
 *     so a new text colour cannot skip this check.
 *
 * No dependencies. Run with: node tools/contrast.mjs  (exit 0 pass, 1 fail)
 */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CSS = readFileSync(join(ROOT, "assets/css/app.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

const TEXT = 4.5;
const NON_TEXT = 3;

const BACKGROUNDS = ["--cc-bg", "--cc-surface", "--cc-surface-raised"];
const PAIRS = [
  ...["--cc-text", "--cc-text-muted", "--cc-text-faint", "--cc-accent", "--cc-correct", "--cc-incorrect"].flatMap(
    (fg) => BACKGROUNDS.map((bg) => [fg, bg, TEXT])
  ),
  ["--cc-accent-ink", "--cc-accent", TEXT],
  ["--cc-notice-ink", "--cc-notice-bg", TEXT],
  ["--cc-focus", "--cc-bg", NON_TEXT],
  ["--cc-focus", "--cc-surface", NON_TEXT],
  ["--cc-btn-lip", "--cc-bg", NON_TEXT]
];

const TEXT_PREFIXES = ["--cc-text", "--cc-accent", "--cc-correct", "--cc-incorrect", "--cc-notice-ink", "--cc-on-"];

const failures = [];
const fail = (msg) => failures.push(msg);

function block(re, label) {
  const m = CSS.match(re);
  if (!m) {
    fail(`app.css: no ${label} token block found`);
    return new Map();
  }
  const decls = new Map();
  for (const part of m[1].split(";")) {
    const i = part.indexOf(":");
    if (i < 0) continue;
    const name = part.slice(0, i).trim();
    const value = part.slice(i + 1).trim();
    if (name) decls.set(name, value);
  }
  return decls;
}

const light = block(/(?:^|\n)\s*:root\s*\{([^}]*)\}/, "light :root");
const darkExplicit = block(/:root\[data-theme="dark"\]\s*\{([^}]*)\}/, 'dark :root[data-theme="dark"]');
const darkSystem = block(
  /@media\s*\(\s*prefers-color-scheme:\s*dark\s*\)\s*\{\s*:root:not\(\[data-theme="light"\]\)\s*\{([^}]*)\}/,
  "dark prefers-color-scheme"
);

/* --- The two dark copies must be identical ---------------------------------------------------- */

for (const [name, value] of darkExplicit) {
  if (darkSystem.get(name) !== value) {
    fail(`dark blocks differ at ${name}: explicit "${value}", system "${darkSystem.get(name)}"`);
  }
}
for (const name of darkSystem.keys()) {
  if (!darkExplicit.has(name)) fail(`dark blocks differ: ${name} is only in the system block`);
}

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const isToken = (name) => name.startsWith("--cc-");

for (const [name, value] of light) {
  if (isToken(name) && HEX.test(value) && !darkExplicit.has(name)) fail(`${name} has a light value but no dark value`);
}

/* --- Every text-like token is covered ---------------------------------------------------------- */

const foregrounds = new Set(PAIRS.map(([fg]) => fg));
const declared = new Set([...light.keys(), ...darkExplicit.keys()].filter(isToken));
for (const name of declared) {
  if (TEXT_PREFIXES.some((p) => name.startsWith(p)) && !foregrounds.has(name)) {
    fail(`${name} looks like a text colour but is in no contrast pair; add it to PAIRS`);
  }
}

/* --- Ratios ------------------------------------------------------------------------------------ */

function luminance(hex) {
  let h = hex.slice(1);
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const rows = [];
for (const [theme, tokens] of [["light", light], ["dark", darkExplicit]]) {
  for (const [fg, bg, min] of PAIRS) {
    const f = tokens.get(fg);
    const b = tokens.get(bg);
    if (!f || !b || !HEX.test(f) || !HEX.test(b)) {
      fail(`${theme}: ${fg} on ${bg} cannot be computed (values "${f}", "${b}"; hex colours required)`);
      continue;
    }
    const r = ratio(f, b);
    const pass = r >= min;
    rows.push({ theme, fg, bg, f, b, r, min, pass });
    if (!pass) fail(`${theme}: ${fg} ${f} on ${bg} ${b} is ${r.toFixed(2)}:1, needs ${min}:1`);
  }
}

/* --- Report ------------------------------------------------------------------------------------ */

const pad = (s, n) => String(s).padEnd(n);
console.log(`${pad("theme", 6)} ${pad("foreground", 18)} ${pad("background", 20)} ${pad("ratio", 8)} ${pad("min", 4)} result`);
for (const row of rows) {
  console.log(
    `${pad(row.theme, 6)} ${pad(row.fg, 18)} ${pad(row.bg, 20)} ${pad(row.r.toFixed(2) + ":1", 8)} ${pad(row.min, 4)} ${row.pass ? "ok" : "FAIL"}  ${row.f} on ${row.b}`
  );
}

if (failures.length) {
  console.error(`\n${failures.length} contrast check failure(s):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`\n${rows.length} pairings (${PAIRS.length} per theme) meet WCAG AA; dark blocks identical (${darkExplicit.size} declarations)`);
