# ISC2 CC revision site

A static revision site for the ISC2 **Certified in Cybersecurity (CC)** exam, built against the
certification exam outline **effective 1 September 2026**
([ISC2 CC exam outline](https://www.isc2.org/Certifications/CC/Certification-Exam-Outline)).

It teaches each domain from zero, then drills it: a concept explainer with every term defined, a
worked example, practice questions where **every option is explained** — the correct one and all the
wrong ones — a domain checkpoint, and a timed mock exam scored out of 1000 against the 700 pass mark.
There is no account, no backend and no runtime network call: all progress lives in your browser's
local storage.

- **200 original questions**: Domain 1 48, Domain 2 35, Domain 3 40, Domain 4 43, Domain 5 34.
- Exam countdown to **30 December 2026** and a study plan that splits the available hours across the
  five domains by their official weights, with sleep and breaks scheduled explicitly.
- A **missed-question review queue**: a wrong answer joins it, and leaves only after you answer that
  question correctly twice in a row.
- XP, a daily streak and non-punitive hearts; WebAudio feedback cues with a persisted mute toggle.
- Keyboard-operable quiz (1–5 to choose, Enter to submit then advance), visible focus, verdicts
  announced through an `aria-live` region, and `prefers-reduced-motion` / `prefers-reduced-transparency`
  respected.

## Run it

```sh
python3 -m http.server 8000     # from the repo root
# then open http://localhost:8000/
```

It also works opened straight from the filesystem (`file://index.html`) and on any static host —
GitHub Pages or Vercel serve the repo root with no configuration. There is **no build step**, no
bundler and no package manifest: Tailwind arrives from its CDN and everything else is vanilla
ES2020.

## Layout

```
index.html        home: countdown, domain path, progress, review queue, study schedule
learn.html        explainer -> worked example -> practice -> checkpoint, per domain
quiz.html         practice: ?domain=N | ?objective=N.M | ?mode=missed | &limit=N
mock.html         125 items at the official weights, 120 minutes, scored /1000
sources.html      every source with a freshness badge, and the unconfirmed subtopics
assets/css/app.css   palette, focus visibility, motion and transparency preferences
assets/js/
  chrome.js       staleness banner + header nav + the sound-toggle mount point
  bank.js         CC_BANK: register / byDomain / byObjective / byIds / sample / shuffle
  storage.js      the only code that touches localStorage (cc.v1.* keys)
  quiz.js         the quiz engine, keyboard handling and per-option reveal
  mock.js         the timed mock, scoring and the per-domain breakdown
  learn.js        CC_EXPLAINERS + the learn page renderer
  progress.js     XP, daily streak, hearts, per-objective completion, review-queue entry
  sound.js        WebAudio cues and the persisted mute toggle
  schedule.js     the exam countdown and the study plan
data/
  outline.js      the five domains, their weights and objectives, with confidence flags
  sources.js      every source, with freshness and how it was used
  questions/dN.js one CC_BANK.register("dN", [...]) call per domain — the question bank
  explainers/dN.js one CC_EXPLAINERS.register("dN", {...}) call per domain
tools/
  validate-bank.mjs  schema validator for the question bank
  check.sh           node --check over all JS and data, then the validator
```

Question banks are `.js` rather than `.json` on purpose: `fetch()` of a JSON file fails under
`file://` in Chrome and Firefox, which would break the "works as static files" requirement. Each bank
file contains exactly one `CC_BANK.register("dN", [ ...JSON item literals... ])` call, loaded by a
`<script>` tag in the browser and by the validator in Node behind a `CC_BANK` shim, so there is one
copy of the data and no build step.

## Adding questions

Edit **`data/questions/dN.js` only** — never the application code — then run the validator.

```jsonc
{
  "id": "D5-035",                 // unique; /^D[1-5]-\d{3}$/, prefix must match "domain"
  "domain": 5,
  "objectiveRef": "5.2",          // must be an objective id in data/outline.js
  "stem": "...",                  // keep it short; no copied exam wording
  "options": [                    // 4 or 5, unique keys, EVERY option explained
    { "key": "A", "text": "...", "explanation": "Correct. ..." },
    { "key": "B", "text": "...", "explanation": "Incorrect. ... because ..." },
    { "key": "C", "text": "...", "explanation": "Incorrect. ..." },
    { "key": "D", "text": "...", "explanation": "Incorrect. ..." }
  ],
  "answer": "A",
  "sourceNotes": [                // at least one; claim <= 30 words
    { "claim": "...", "url": "https://...", "label": "...", "freshness": "current" }
  ],
  "tags": ["new-in-2026"],        // new-in-2026 | ai | scenario | definition | uncertain-numbering
  "difficulty": "core"            // core | stretch
}
```

Conventions the existing bank follows and new items should keep:

- The correct option's explanation starts with `Correct.`, every other with `Incorrect.`, and each
  says *specifically* why.
- Options are rendered in file order and never shuffled, so spread the correct key across A–D.
- `freshness` is `current` | `pre-2026-outline` | `unverified`; anything written before
  1 September 2026 is not `current`.
- Explainers live in `data/explainers/dN.js`, keyed by objective id, in the shape documented at the
  top of `assets/js/learn.js`.

## Verification

```sh
node tools/validate-bank.mjs   # bank schema; prints per-domain and total counts; exits 1 on any violation
./tools/check.sh               # node --check over assets/js and data, then the validator
```

The validator enforces unique ids, the id/domain match, an `objectiveRef` that exists in
`data/outline.js`, a non-empty stem, 4–5 options with unique keys, **a non-empty explanation on every
option including the correct one**, exactly one answer matching an option key, at least one
`sourceNotes` entry with a url, label and allowed freshness, the 30-word claim limit, and the allowed
tag and difficulty values. To prove it bites, blank one option's `explanation` and run it: it exits
non-zero naming the item and the option, then restore the file.

By hand, with the site served, walk the same list the brief asks for: start a quiz in each of the
five domains; answer one wrongly and confirm an explanation appears for the correct option **and**
every wrong option; complete the mock and check the /1000 score against the 700 line with its
per-domain breakdown; toggle sound off and reload to confirm it stays off; and drive a whole question
with the keyboard only.

## Content integrity (non-negotiable)

Every question and every line of explainer prose on this site is **original**, written against the
published exam objectives. Nothing is copied or reworded from question dumps, flash-card decks, the
official course, or any source that may reproduce real exam items — the dump repository in the
original brief was deliberately never opened, and it is listed on `sources.html` as
`excluded-by-integrity-rule`. Material from real exams breaches the ISC2 candidate agreement, and
memorised answers do not survive an adaptive exam.

No more than **30 consecutive words** are reproduced from any single web source anywhere on the site;
the validator enforces that limit on every `sourceNotes.claim`. Factual claims are attributed inline
with a link and a freshness badge. Where a source's wording could not be used, the content was
rephrased in our own words for licensing compliance, which is stated on `sources.html`.

## The 1 September 2026 outline change, and which sources are stale

The CC outline changed on 1 September 2026: a new **Security Governance** domain, new weights
(24 / 17.3 / 20 / 21.3 / 17.3), cloud security moved into the networking domain, and AI material
across every domain. Anything published before that date describes a different exam, so the site
carries the warning in three places — a non-dismissible one-line banner at the top of every page, a
per-source freshness badge on `sources.html`, and a "New in the Sept 2026 outline" tag on the affected
objectives and questions.

Stale among the sources in the original brief: the **QCSP lecture series** (four videos) and the
**2022 Quizlet deck**, both `pre-2026-outline`. They teach the old weights, have no governance
domain, no cloud security in Domain 4, and nothing on threat intelligence, threat frameworks, data
masking, sanitization or quantum-resistant cryptography. Use them for the unchanged fundamentals
only. The official outline page and `open-exam-prep` both return HTTP 403 to automated fetching, so
the subtopic detail here was reconstructed from search snippets and cross-checked; every objective
the research could not confirm carries `confidence: "uncertain"` in `data/outline.js` and is listed
on `sources.html` rather than presented as fact.

## Deferred to v2

**Interval-based spaced repetition** (SM-2, Leitner boxes, "due tomorrow" scheduling) is deliberately
not here. With the exam 48 hours away when this was built, any scheduler whose shortest interval is a
day offers at most one review before the exam, so the date-keyed store and due-set UI would cost more
than they return. What a two-day cram actually needs is immediate re-exposure, which is why v1 ships
the **missed-question queue** instead: a wrong answer enters `cc.v1.missed`, the home screen shows
"Review mistakes (N)", `quiz.html?mode=missed` drills them, and an item retires only after two
consecutive correct answers. If the site outlives this sitting, proper intervals are the first thing
to add, and the per-item history in `cc.v1.progress` is already the data a scheduler would need.

**True adaptive testing** is also deferred. The real exam is computerized adaptive testing: it
chooses each question from how the previous ones were answered and reports a scaled score, which is
why candidates see different numbers of questions. Reproducing that needs an item-response model and
a calibrated difficulty parameter per item, and calibration needs response data from many candidates,
which a single-user static site cannot gather. The mock is therefore a fixed 125-item form at the
official weights, scaled linearly to 1000 — `mock.html` says so on the page, so the number is read as
a progress signal rather than a prediction.
