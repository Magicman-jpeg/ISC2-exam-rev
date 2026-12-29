---
name: isc2-cc-study-site
description: Build or extend the ISC2 Certified in Cybersecurity (CC) study site. Use for "ISC2 CC", "CC exam revision", "add questions", "extend the quiz bank", "study site".
---

# ISC2 CC study site

Live site: https://magicman-jpeg.github.io/ISC2-exam-rev/
Repo: https://github.com/Magicman-jpeg/ISC2-exam-rev

## Stack

Static HTML, Tailwind via CDN, vanilla JavaScript. No build step.

## Repo layout

- Pages: `index.html`, `quiz.html`, `learn.html`, `mock.html`, `exam.html`, `selfcheck.html`, `sources.html`
- `assets/js/`, `assets/css/app.css`
- `data/questions/` (d1 to d5), `data/explainers/`, `data/outline.js`, `data/sources.js`
- `tools/`: `check.sh`, `validate-bank.mjs`, `smoke.mjs`, `contrast.mjs`, `storage-keys.mjs`

Run `./tools/check.sh` before every commit.

## Question item schema

Each item has: domain, objective reference, stem, options (each with its own explanation), exactly one correct key, tags, source note.

## Counts

225 items: D1 53, D2 40, D3 45, D4 48, D5 39. Plus 25 manager's-answer drill items.

## Exam facts

| Fact | Provenance |
| --- | --- |
| CC exam outline effective 1 Sep 2026 | Official ISC2 pages |
| Five domains and weights: Security Principles 24%, Security Governance 17.3%, IAM Concepts 20%, Networking and Cloud Security 21.3%, Security Operations and Incident Response 17.3% | Official ISC2 pages |
| Adaptive, 100 to 125 items, 2 hours | Official ISC2 pages |
| Pass mark 700 out of 1000 | Official ISC2 pages |
| Ending early does not mean failure | Secondary sources, consistent with adaptive testing |
| Roughly 20 unscored beta items | Candidate anecdote and hearsay. Label as unconfirmed |

ISC2 pages return 403 to the fetcher in the sandbox. Treat anything not confirmed from an official page as secondary and label it.

## Adding content

Follow `steering/content-integrity.md`: original questions, per-option explanations, source links, validator passes. Keep localStorage keys stable (`storage-keys.mjs`). Follow `skills/bryl-duolingo-design/SKILL.md` for UI.
