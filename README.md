# ISC2 CC revision site

A static revision site for the ISC2 **Certified in Cybersecurity (CC)** exam, built against the
certification exam outline **effective 1 September 2026**
([ISC2 CC exam outline](https://www.isc2.org/Certifications/CC/Certification-Exam-Outline)).

It teaches each domain from zero, then drills it: a concept explainer with every term defined, a
worked example, practice questions where **every option is explained** — the correct one and all the
wrong ones — a domain checkpoint, and a timed mock exam scored out of 1000 against the 700 pass mark.
There is no account, no backend and no runtime network call: all progress lives in your browser's
local storage.

- **225 original questions**: Domain 1 53, Domain 2 40, Domain 3 45, Domain 4 48, Domain 5 39.
- An **exam technique** page: how ISC2 words BEST / MOST / FIRST questions, the ordering rule that
  decides between two options that both work, option elimination as a method, and how the adaptive
  exam behaves — including that ending early does not mean failure. It feeds a **25-item
  "manager's answer" drill** (`quiz.html?mode=managers`) whose feedback names the reasoning rule
  rather than only marking the answer.
- A **one-sentence-per-bullet self-check**: walk all 91 objective bullets and rate whether you can
  explain each one, with a filter for the shaky and unrated.
- Exam countdown to **30 December 2026** and a study plan that splits the available hours across the
  five domains by their official weights, with sleep and breaks scheduled explicitly.
- A **missed-question review queue**: a wrong answer joins it, and leaves only after you answer that
  question correctly twice in a row.
- XP, a daily streak and non-punitive hearts (a mock earns XP and streak but spends no hearts: a full
  paper always runs to its own end); WebAudio feedback cues with a persisted mute toggle, and an
  **Effects on/off** toggle in the sidebar (or the Menu dialog on small screens). Effects off hides
  the home-page halftone and turns off the entrance stagger, the theme crossfade, the set-complete
  celebration, the XP bump and the button press transition, without changing OS settings.
- Light, dark and system themes, chosen in the same place and remembered in your browser.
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
quiz.html         practice: ?domain=N | ?objective=N.M | ?mode=missed | ?mode=managers | &limit=N
exam.html         exam technique: BEST/MOST/FIRST, the ordering ladder, option elimination, adaptive behaviour
selfcheck.html    one sentence per objective bullet: ?domain=N | ?filter=weak
mock.html         125 items at the official weights, 120 minutes, scored /1000
sources.html      every source with a freshness badge, and the unconfirmed subtopics
assets/css/app.css   design tokens (light/dark), fonts, components, focus, motion and transparency preferences
assets/fonts/     self-hosted Geist, Geist Mono, Geist Pixel Square, Source Serif 4 (woff2) + their OFL licences
assets/js/
  theme.js        CC_THEME: light / dark / system, applied in <head> before first paint (prefs.theme)
  icons.js        CC_ICONS: inline SVG icons (check, cross, heart, flame, bolt, menu, sound...)
  chrome.js       staleness banner, top bar + Menu dialog, sidebar nav, theme/effects/sound toggles, privacy footer
  bank.js         CC_BANK: register / byDomain / byObjective / byTag / byIds / sample / shuffle
  storage.js      the only code that touches localStorage (cc.v1.* keys)
  quiz.js         the quiz engine, keyboard handling and per-option reveal
  mock.js         the timed mock, scoring and the per-domain breakdown
  learn.js        CC_EXPLAINERS + the learn page renderer
  progress.js     XP, daily streak, hearts, per-objective completion, review-queue entry
  sound.js        WebAudio cues and the persisted mute toggle
  schedule.js     the exam countdown and the study plan
  selfcheck.js    the one-sentence-per-bullet self-rating (cc.v1.selfcheck)
data/
  outline.js      the five domains, their weights and objectives, with confidence flags
  sources.js      every source, with freshness and how it was used
  questions/dN.js one CC_BANK.register("dN", [...]) call per domain — the question bank
  explainers/dN.js one CC_EXPLAINERS.register("dN", {...}) call per domain
tools/
  validate-bank.mjs  schema validator for the question bank
  smoke.mjs          cross-page integration checks (script order, globals, draws, storage)
  contrast.mjs       WCAG AA contrast of every text-on-background token pairing, both themes
  storage-keys.mjs   localStorage key set and stored shapes must match main at 83ef15d
  check.sh           node --check, contrast, the validator, the smoke checks, then the storage-keys check
docs/
  design/bryl-minimal-SKILL.md   the bryl-minimal design language (MIT, Bryl Lim), verbatim
  design/REDESIGN-ADDENDUM.md    restraint caps and scope limits for the restyle
  BRIEF-ADDENDUM.md     the user's answers that amend the original brief
  EXAM-DAY-ADDENDUM.md  exam-technique requirements from a candidate's first-hand account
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
  "tags": ["new-in-2026"],        // new-in-2026 | ai | scenario | definition | uncertain-numbering | managers-answer
  "difficulty": "core"            // core | stretch
}
```

An item tagged **`managers-answer`** joins the BEST / MOST / FIRST drill and has two extra
obligations the validator enforces: its stem must actually ask for the `BEST`, `MOST` or `FIRST`
action in capitals, and it must carry a `reasoningRule` string naming why that answer outranks the
others (the quiz shows it under the verdict and links to the ordering ladder on `exam.html`). Write
the distractors as plausible technical fixes, not as nonsense: the point of the drill is that more
than one option works.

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
node tools/smoke.mjs           # cross-page integration checks
node tools/contrast.mjs        # WCAG AA contrast for every token pairing in light and dark
node tools/storage-keys.mjs    # localStorage keys and shapes unchanged from main at 83ef15d
./tools/check.sh               # all of the above: node --check, contrast, validator, smoke, storage keys
```

`tools/contrast.mjs` reads the token blocks in `assets/css/app.css` and computes the WCAG ratio of
every text-on-background pairing in both themes, including the feedback green and red. Body text
must reach 4.5:1; the focus ring and the button lip must reach 3:1. It also fails if the two dark
blocks (explicit `data-theme="dark"` and system dark) differ, or a light token has no dark value.

`tools/storage-keys.mjs` scans every page and script for storage access and fails if any key
outside `cc.v1.prefs`, `cc.v1.progress`, `cc.v1.missed`, `cc.v1.streak`, `cc.v1.selfcheck` (and the
transient `cc.v1.probe`) appears, if code other than `storage.js` touches browser storage, or if the
key set differs from the one on `main` at 83ef15d. It also runs the storage, progress, sound and
theme modules against a recording store and reads back a prefs object written by main field for
field.

The validator enforces unique ids, the id/domain match, an `objectiveRef` that exists in
`data/outline.js`, a non-empty stem, 4–5 options with unique keys, **a non-empty explanation on every
option including the correct one**, exactly one answer matching an option key, at least one
`sourceNotes` entry with a url, label and allowed freshness, the 30-word claim limit, the allowed
tag and difficulty values, and the size floors: **at least 30 items per domain and 150 in total**,
naming the offending domain and its file when one falls short. To prove it bites, blank one option's `explanation` and run it: it exits
non-zero naming the item and the option, then restore the file.

`tools/smoke.mjs` covers what breaks when separately built pieces meet, and nothing else: every
`<script src>` on every page resolves, every global an inline bootstrap calls is defined by a script
loaded before it, all five domains have items and every objective the learn page links to has
practice, the mock can draw a full unique 125-item form at the official weights with all five domains
represented, the 700/1000 constants are still in place, the drill has its 25 rule-explained items
across all five domains, the sound preference defaults ON and survives a reload, an item enters
the missed queue on a wrong answer and retires only after two correct ones, and a mock that runs out
of time at question 90 queues only the questions actually answered wrongly — the 35 unreached items
stay out of the review queue and the per-domain counters, score as not-correct on the 1000-point
scale, and spend no hearts. To prove it bites, delete
one `<script src>` line from a page and run it. It does **not** check rendering, layout or focus
order (token contrast is covered by `tools/contrast.mjs`) — those still need the browser walk below.

By hand, with the site served, walk the same list the brief asks for: start a quiz in each of the
five domains; answer one wrongly and confirm an explanation appears for the correct option **and**
every wrong option; complete the mock and check the /1000 score against the 700 line with its
per-domain breakdown; toggle sound off and reload to confirm it stays off; and drive a whole question
with the keyboard only. Also open `exam.html`, start the manager's answer drill and confirm the
reasoning rule appears under the verdict, and open `selfcheck.html`, rate a bullet and reload to
confirm the rating persisted.

## Design

The visual layer follows **bryl-minimal** by Bryl Lim (MIT), saved at
`docs/design/bryl-minimal-SKILL.md`: a monochrome token ramp with light, dark and system themes,
Geist / Geist Mono / Geist Pixel Square / Source Serif 4, hairline borders, the 16 / 12 / 8 / 6
radius ladder, soft negative-spread shadows, one halftone accent, a fade-up entrance and a 14 rem
sidebar at 1024 px and wider. `docs/design/REDESIGN-ADDENDUM.md` caps it.

The interaction layer borrows from the Duolingo skills (HKTITAN/duolingo) in bryl terms: the home
page is an ordered domain path with progress bars and a "Quick 10" lesson per domain, each answer
gets a bottom feedback sheet, buttons are ink-filled with a bottom lip that depresses on press, a
completed set shows a short celebration, and XP, streak and hearts sit in one strip. Hearts never
block study.

Deliberate deviations from bryl-minimal:

| bryl rule | What the site does | Why |
|---|---|---|
| No accent colour | One green and one red, for answer feedback only, always with an icon and a text label | WCAG 1.4.1; feedback needs a second channel |
| Gray 400 for tertiary text | Not used for text in light (`#a3a3a3` on white is 2.52:1) | WCAG AA |
| Gray 500 `#737373` for secondary text | `#6b6b6b` in light (`#737373` is 4.35:1 on gray-100) | WCAG AA on every fill |
| Numbered "01 —" section headers | Only real numbers: "Domain 1", objective "1.2" | Addendum §1 |
| Mono uppercase micro-labels everywhere | Only for metadata: timers, counts, tags, question position | Addendum §1 |
| Halftone in one or two places per page | Once, on the home page only; never on quiz, learn or mock | Addendum §1 |
| Lowercase page titles | Authored casing kept | Titles contain ISC2, CC, BEST, MOST, FIRST |
| Circular view-transition theme reveal | Plain 500 ms crossfade | Optional in the spec; least code |
| "↗" on external links | Not added | Screen readers read it as noise; links already open in a new tab |
| Understated primary button | Ink fill with a pressed bottom-edge lip | Duolingo press feedback translated into ink |
| Google Fonts | Self-hosted woff2 | Fewer network dependencies; no visitor IPs sent to Google |

The feedback colours and their computed contrast (on bg / surface / surface-raised):

| Theme | Correct | Incorrect |
|---|---|---|
| Light | `#15803d`: 5.02 / 4.81 / 4.60 | `#b91c1c`: 6.47 / 6.20 / 5.93 |
| Dark | `#4ade80`: 11.21 / 10.17 / 9.53 | `#f87171`: 7.06 / 6.40 / 6.01 |

**Stored data.** The theme choice is saved as one additive optional field, `prefs.theme`
(`"light" | "dark" | "system"`, default `"system"`), inside the existing `cc.v1.prefs` key. No key
was added, renamed or restructured, and a prefs object written before the restyle reads back
unchanged.

**Fonts.** Geist, Geist Mono and Geist Pixel Square (Vercel, `vercel/geist-font`) and Source Serif 4
(Adobe, `adobe-fonts/source-serif`) are all under the SIL Open Font License 1.1. The licence texts
ship next to the files in `assets/fonts/` (`Geist-OFL.txt`, `SourceSerif4-OFL.md`). All use
`font-display: swap` with system fallbacks.

**Privacy.** The footer note states that progress stays in your browser's local storage, nothing is
sent to any server, no cookies are set, and Tailwind loads from its CDN.

## Reported candidate experience, kept separate from fact

`exam.html` describes how the exam behaves on the day, and some rows on `sources.html` describe study
resources. Both come from **one candidate's first-hand account of passing the CC exam**, supplied by
the user and summarised in `docs/EXAM-DAY-ADDENDUM.md`. It is never reproduced verbatim, and every
claim from it is badged on the page as a candidate account or as unconfirmed hearsay — including the
reported 124 items served and the claim that roughly 20 items are unscored trial questions, which no
ISC2 statement we could find confirms. The three mechanics that *are* official — 100 to 125 items,
2 hours, 700 out of 1000 to pass — are badged separately and linked to the outline. Keep that
separation when editing those pages: if ISC2 does not say it, the site does not state it as fact.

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

The **previous** weights were **26 / 10 / 22 / 24 / 18** (Security Principles; BC, DR & IR Concepts;
Access Controls Concepts; Network Security; Security Operations), confirmed against the
[ISC2 CC exam outline page](https://www.isc2.org/certifications/cc/cc-certification-exam-outline) and
a secondary [CC study guide](https://certstud.com/certifications/isc2/cc/study-guide); the
26 / 10 / 13 / 24 / 27 figures that `docs/BRIEF-ADDENDUM.md` carried matched no published outline and
were corrected there on 2026-12-28. Content from both sources was rephrased for licensing compliance.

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
