# Brief addendum — answers from the user (28 Dec 2026)

This file amends the original workflow brief. Where it conflicts with the brief, this file wins.
Every agent in this run must read it before planning or writing content.

## 1. Available study time: ~44 hours

The user says they can study "essentially 44 hours straight" between now and the exam on
30 December 2026.

Consequences for the plan:

- Depth is affordable. Aim for a substantial bank rather than a token one. The planner should
  size the question count against the authoring budget and state the number it commits to.
- Build a **study schedule** feature into the site: a plan that splits roughly 44 hours across
  the five domains in proportion to the exam weights (24 / 17.3 / 20 / 21.3 / 17.3), with
  explicit sleep and break blocks, not a continuous block. Treat the 44 hours as an upper bound
  on availability, not as a target to fill without rest. Surface the schedule on the home screen
  with a countdown to the exam.

## 2. The user has NO access to the official ISC2 course

They logged in to https://isc2.obrizum.io/org/cc and found no course enrolled.

This is the biggest change to the brief. The site can no longer assume prior instruction.

- The site must **teach the material from zero**, not merely drill it. Each domain needs a
  readable concept explainer written for someone who has not seen the topic before, with plain
  definitions of every term the objectives name, before any practice questions.
- Structure per domain: concept explainer → worked example or scenario → practice questions →
  domain checkpoint quiz. This is the DataCamp pattern from the original brief, and it is now
  mandatory rather than desirable.
- Explainers carry the same per-option explanation discipline: define terms where they are first
  used, never assume a forward reference.
- Where a topic is new in the September 2026 outline (the Security Governance domain, AI topics
  across all domains, threat intelligence, threat frameworks, data masking, sanitization,
  quantum-resistant cryptography), the explainer matters more than usual because no secondary
  study material the user holds covers it.

## 3. The l1nq.com short link is dropped

The user confirmed there is nothing useful behind https://l1nq.com/9g8l98u. Do not fetch or
reference it. Replace that coverage with your own web research into current ISC2 CC material.

Research guidance, in order of preference:

1. isc2.org pages — the exam outline, the August 2026 "inside the updated ISC2 CC exam" post,
   and ISC2 AI guidance posts. Note that
   https://www.isc2.org/Certifications/CC/Certification-Exam-Outline returns HTTP 403 to
   automated fetching; use web search snippets, and secondary sources that quote the outline,
   to reconstruct the subtopic list.
2. Reputable secondary study guides published after 1 September 2026, cross-checked against each
   other. Discard anything describing the old weights (26 / 10 / 22 / 24 / 18). *Corrected on
   2026-12-28: this line originally read 26 / 10 / 13 / 24 / 27, which no published outline matches;
   see README, "The 1 September 2026 outline change".*
3. Vendor-neutral primary references for the underlying concepts (NIST publications for risk,
   incident response and zero trust; RFCs for networking) where a definition needs an
   authoritative anchor.

Mark any subtopic the research could not confirm as uncertain in the site's source notes rather
than presenting a guess as fact.

## Rules that carry over unchanged

- Original questions only. No copying or rewording items from the dump repository, Quizlet, or
  any source that may reproduce real exam content.
- No more than 30 consecutive words quoted from any single source. Attribute factual claims with
  inline links. Note where content was rephrased for licensing compliance.
- Static site, no build step: HTML + Tailwind CDN + vanilla JS, works on GitHub Pages and Vercel.
- WCAG AA contrast, full keyboard operation, screen-reader-announced feedback, respect
  prefers-reduced-motion and prefers-reduced-transparency.
- Sounds and effects welcome, mutable, preference persisted in localStorage.
- Flag the user's pre-September-2026 sources (QCSP lectures, 2022 Quizlet deck) as stale.
