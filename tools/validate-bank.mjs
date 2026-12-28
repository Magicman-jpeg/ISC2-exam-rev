#!/usr/bin/env node
/*
 * tools/validate-bank.mjs — schema validator for the question bank.
 *
 * The bank files are browser <script> data files (CC_BANK.register("dN", [...])), so this script
 * loads each one in a Function wrapper with a CC_BANK shim and validates the real data the site
 * ships. No dependencies; run with: node tools/validate-bank.mjs
 *
 * Exits 0 and prints per-domain plus total counts when everything passes.
 * Exits 1 after printing one line per violation, each naming the offending item id.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const QUESTIONS_DIR = join(ROOT, "data", "questions");

const ID_PATTERN = /^D[1-5]-\d{3}$/;
const ALLOWED_FRESHNESS = ["current", "pre-2026-outline", "unverified"];
const ALLOWED_TAGS = [
  "new-in-2026",
  "ai",
  "scenario",
  "definition",
  "uncertain-numbering",
  "managers-answer"
];
const ALLOWED_DIFFICULTY = ["core", "stretch"];
const MAX_CLAIM_WORDS = 30;
/* docs/EXAM-DAY-ADDENDUM.md R1: the BEST / MOST / FIRST drill ships with at least this many items. */
const MIN_MANAGERS_ANSWER_ITEMS = 25;
/* plan.md A1 floor: every domain must stay drillable and the bank must fill a weighted mock draw. */
const MIN_ITEMS_PER_DOMAIN = 30;
const MIN_TOTAL_ITEMS = 150;

const violations = [];

function fail(where, message) {
  violations.push(`${where}: ${message}`);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function wordCount(value) {
  return String(value).trim().split(/\s+/).filter(Boolean).length;
}

/* --- Load data/outline.js --------------------------------------------- */

function loadOutline() {
  const src = readFileSync(join(ROOT, "data", "outline.js"), "utf8");
  // eslint-disable-next-line no-new-func
  const outline = new Function(`${src}\n;return CC_OUTLINE;`)();
  const refs = new Set();
  for (const domain of outline) {
    for (const objective of domain.objectives) refs.add(objective.id);
  }
  return { outline, refs };
}

/* --- Load data/questions/*.js behind a CC_BANK shim --------------------- */

function loadBank() {
  const registered = [];
  const files = readdirSync(QUESTIONS_DIR)
    .filter((name) => name.endsWith(".js"))
    .sort();

  for (const file of files) {
    const src = readFileSync(join(QUESTIONS_DIR, file), "utf8");
    const calls = [];
    const shim = {
      register(domainKey, items) {
        calls.push({ domainKey, items });
      }
    };
    // eslint-disable-next-line no-new-func
    new Function("CC_BANK", src)(shim);

    if (calls.length !== 1) {
      fail(`data/questions/${file}`, `expected exactly one CC_BANK.register call, found ${calls.length}`);
    }
    for (const call of calls) {
      const expectedKey = file.replace(/\.js$/, "");
      if (call.domainKey !== expectedKey) {
        fail(`data/questions/${file}`, `registers "${call.domainKey}" but the file name implies "${expectedKey}"`);
      }
      if (!Array.isArray(call.items)) {
        fail(`data/questions/${file}`, "the registered value is not an array of items");
        continue;
      }
      registered.push({ file, domainKey: call.domainKey, items: call.items });
    }
  }
  return registered;
}

/* --- Item rules (plan.md section C) ------------------------------------- */

function validateItem(item, where, refs, seenIds) {
  if (item === null || typeof item !== "object" || Array.isArray(item)) {
    fail(where, "item is not an object");
    return;
  }

  const id = item.id;
  const label = isNonEmptyString(id) ? id : `${where} (item with no usable id)`;

  if (!isNonEmptyString(id) || !ID_PATTERN.test(id)) {
    fail(where, `id ${JSON.stringify(id)} does not match /^D[1-5]-\\d{3}$/`);
  } else if (seenIds.has(id)) {
    fail(label, "duplicate id");
  } else {
    seenIds.add(id);
  }

  if (!Number.isInteger(item.domain) || item.domain < 1 || item.domain > 5) {
    fail(label, `domain ${JSON.stringify(item.domain)} is not an integer 1-5`);
  } else if (isNonEmptyString(id) && ID_PATTERN.test(id) && Number(id[1]) !== item.domain) {
    fail(label, `domain ${item.domain} does not match the id prefix D${id[1]}`);
  }

  if (!isNonEmptyString(item.objectiveRef)) {
    fail(label, "objectiveRef is missing or empty");
  } else if (!refs.has(item.objectiveRef)) {
    fail(label, `objectiveRef "${item.objectiveRef}" is not an objective id in data/outline.js`);
  }

  if (!isNonEmptyString(item.stem)) {
    fail(label, "stem is missing or empty");
  }

  if (!Array.isArray(item.options) || item.options.length < 4 || item.options.length > 5) {
    fail(label, `options must be an array of 4 or 5 entries, found ${Array.isArray(item.options) ? item.options.length : typeof item.options}`);
  } else {
    const keys = new Set();
    for (const option of item.options) {
      if (option === null || typeof option !== "object") {
        fail(label, "an option is not an object");
        continue;
      }
      if (!isNonEmptyString(option.key)) {
        fail(label, "an option has a missing or empty key");
      } else if (keys.has(option.key)) {
        fail(label, `duplicate option key "${option.key}"`);
      } else {
        keys.add(option.key);
      }
      if (!isNonEmptyString(option.text)) {
        fail(label, `option "${option.key}" has no text`);
      }
      if (!isNonEmptyString(option.explanation)) {
        fail(label, `option "${option.key}" has no explanation (every option, including the correct one, must explain itself)`);
      }
    }
    if (!isNonEmptyString(item.answer)) {
      fail(label, "answer is missing or empty");
    } else if (!keys.has(item.answer)) {
      fail(label, `answer "${item.answer}" does not match any option key`);
    }
  }

  if (!Array.isArray(item.sourceNotes) || item.sourceNotes.length < 1) {
    fail(label, "sourceNotes must have at least one entry");
  } else {
    for (const note of item.sourceNotes) {
      if (note === null || typeof note !== "object") {
        fail(label, "a sourceNotes entry is not an object");
        continue;
      }
      if (!isNonEmptyString(note.url)) {
        fail(label, "a sourceNotes entry has no url");
      }
      if (!ALLOWED_FRESHNESS.includes(note.freshness)) {
        fail(label, `sourceNotes freshness ${JSON.stringify(note.freshness)} is not one of ${ALLOWED_FRESHNESS.join(", ")}`);
      }
      if (!isNonEmptyString(note.claim)) {
        fail(label, "a sourceNotes entry has no claim");
      } else if (wordCount(note.claim) > MAX_CLAIM_WORDS) {
        fail(label, `sourceNotes claim is ${wordCount(note.claim)} words, over the ${MAX_CLAIM_WORDS}-word licensing limit`);
      }
      if (!isNonEmptyString(note.label)) {
        fail(label, "a sourceNotes entry has no label");
      }
    }
  }

  if (item.tags !== undefined) {
    if (!Array.isArray(item.tags)) {
      fail(label, "tags must be an array when present");
    } else {
      for (const tag of item.tags) {
        if (!ALLOWED_TAGS.includes(tag)) {
          fail(label, `tag ${JSON.stringify(tag)} is not one of ${ALLOWED_TAGS.join(", ")}`);
        }
      }
    }
  }

  if (!ALLOWED_DIFFICULTY.includes(item.difficulty)) {
    fail(label, `difficulty ${JSON.stringify(item.difficulty)} is not one of ${ALLOWED_DIFFICULTY.join(", ")}`);
  }

  /* A manager's-answer item must name the reasoning rule, not just mark the answer (R1). */
  if (Array.isArray(item.tags) && item.tags.includes("managers-answer")) {
    if (!isNonEmptyString(item.reasoningRule)) {
      fail(label, 'tagged "managers-answer" but has no reasoningRule naming why this answer outranks the others');
    }
    if (isNonEmptyString(item.stem) && !/\b(BEST|MOST|FIRST)\b/.test(item.stem)) {
      fail(label, 'tagged "managers-answer" but the stem does not ask for the BEST, MOST or FIRST action');
    }
  } else if (item.reasoningRule !== undefined) {
    fail(label, 'has a reasoningRule but is not tagged "managers-answer"');
  }
}

/* --- Run ---------------------------------------------------------------- */

function main() {
  const { refs } = loadOutline();
  const registered = loadBank();
  const seenIds = new Set();
  const perDomain = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let managersAnswer = 0;

  for (const entry of registered) {
    entry.items.forEach((item, index) => {
      validateItem(item, `data/questions/${entry.file}[${index}]`, refs, seenIds);
      if (Number.isInteger(item?.domain) && perDomain[item.domain] !== undefined) {
        perDomain[item.domain] += 1;
      }
      if (Array.isArray(item?.tags) && item.tags.includes("managers-answer")) managersAnswer += 1;
    });
  }

  /* The per-domain floor and the total floor are enforced, not merely reported: deleting most of a
   * domain used to leave tools/check.sh green. */
  let bankTotal = 0;
  for (const n of [1, 2, 3, 4, 5]) {
    bankTotal += perDomain[n];
    if (perDomain[n] < MIN_ITEMS_PER_DOMAIN) {
      fail(
        `domain ${n}`,
        `has only ${perDomain[n]} items; every domain needs at least ${MIN_ITEMS_PER_DOMAIN} (data/questions/d${n}.js)`
      );
    }
  }
  if (bankTotal < MIN_TOTAL_ITEMS) {
    fail("bank", `has only ${bankTotal} items in total; at least ${MIN_TOTAL_ITEMS} are required`);
  }

  if (managersAnswer < MIN_MANAGERS_ANSWER_ITEMS) {
    fail(
      "bank",
      `only ${managersAnswer} items are tagged "managers-answer"; the BEST/MOST/FIRST drill needs at least ${MIN_MANAGERS_ANSWER_ITEMS}`
    );
  }

  if (violations.length > 0) {
    for (const line of violations) console.error(line);
    console.error(`\n${violations.length} violation(s) found.`);
    process.exit(1);
  }

  let total = 0;
  for (const n of [1, 2, 3, 4, 5]) {
    console.log(`Domain ${n}: ${perDomain[n]} items`);
    total += perDomain[n];
  }
  console.log(`Total: ${total} items`);
  console.log(`Manager's answer drill (BEST / MOST / FIRST): ${managersAnswer} items`);
  process.exit(0);
}

main();
