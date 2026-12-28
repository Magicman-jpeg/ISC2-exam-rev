# Addendum 2 — exam-technique requirements (28 Dec 2026)

Source: a first-hand account from a candidate who passed the CC exam, plus last-48-hours
guidance, both supplied by the user. Treat this as **candidate anecdote, not official ISC2
fact**. Anything in this file that is presented to the learner must be labelled as reported
candidate experience, not as a guarantee about exam behaviour. Do not reproduce the account
verbatim in the site; summarise it.

The strongest signal in it is about *how questions are answered*, which the current build does
not teach at all. That is the gap to close.

## R1 — "Manager's answer" drill module (highest priority)

The account reports stumbling on BEST / MOST / FIRST phrasing on exam day, and the last-48-hours
guidance says the same thing: ISC2 generally rewards the policy or process choice over the
immediate technical fix.

Build a dedicated practice module for this, reachable from the home screen:

- Scenario items where several options are technically correct but only one is the correct
  *first* or *best* action. The distractors must be plausible technical fixes, not nonsense.
- Each item's explanation must name the reasoning rule, not just the answer: why a process,
  policy, escalation, or people-safety answer outranks the hands-on fix here.
- Teach the ordering heuristics explicitly in the explainer: human life and safety first;
  then containment and scope limitation; then authorised process, escalation and documentation;
  then the technical remediation; and follow policy over improvisation.
- Teach option elimination as a method: discard clearly wrong options first and reason between
  what remains. Make this a short explainer, not just advice in a footer.
- A minimum of 25 items here. These may be drawn from existing bank items re-pointed into this
  mode where they already have BEST/MOST/FIRST phrasing, plus new ones as needed.

## R2 — Adaptive-exam behaviour explainer

Report plainly, as reported-not-guaranteed, that:

- The exam is adaptive, 100-125 items in 2 hours.
- **Ending early does not mean failure.** The account and the guidance both stress this; it is
  the single most useful anxiety-reducer available and must be prominent, not buried.
- The candidate reports being served 124 items, and reports hearing that roughly 20 were
  unscored beta items. Mark the beta-item figure clearly as hearsay with no official
  confirmation.
- At least one drag-and-drop / matching item type was reported. The site cannot realistically
  replicate the exam's interaction, but it should tell the learner this item type exists so it
  is not a surprise. A simple matching exercise would be a bonus, not a requirement.

## R3 — Weight the final-hours review correctly

The last-48-hours guidance says to stop collecting new material and work the official outline
line by line, being able to explain every bullet in one sentence.

- Add a **"one sentence per bullet" self-check** mode: walk the objective list, let the learner
  self-rate whether they can explain each bullet, and track which bullets are unrated or weak.
  This is the closest thing to the recommended final-hours activity.
- The study schedule's final review block must concentrate on the three heaviest domains:
  Security Principles (24%), Networking and Cloud (21.3%), IAM (20%).

## R4 — High-yield topic emphasis

The account names the topics that paid off. Audit the bank and explainers for coverage of each,
and fill any thin spots:

- PKI and cryptography: symmetric vs asymmetric, public and private key roles, digital
  signatures, key management, hashing. Reported as a heavy study area.
- Security governance and ethics (already D2, verify ethics specifically is covered - the ISC2
  Code of Ethics canons).
- Risk management strategy: avoid, mitigate, transfer, accept.
- Access control models MAC, DAC, RBAC **and** control classifications: preventive, detective,
  corrective, plus physical, administrative, technical. The account flags that some popular
  video material skips the basics here, so the explainer must not assume them.
- BC / DR / IR: planning fundamentals, RTO and RPO specifically, and the incident response
  lifecycle phases.
- OSI model taught layer by layer, and for each layer: its primary function, the hardware or
  devices that operate there, and the core protocols. That four-part framing is what the account
  credits; use it as the explainer's structure.
- Named protocols with their ports and purpose: FTP, RDP, HTTP/HTTPS, SSH, DNS.

## R5 — Honest resource notes on the sources page

Record, attributed as one candidate's opinion rather than as fact:

- The official ISC2 self-paced course was the backbone of that candidate's study. Note that the
  user of this site has no access to it, which is why these explainers exist.
- The widely recommended Prabh Nair YouTube playlist: reported as hard to follow because of
  pace and because it skips basics such as RBAC and MAC. State this neutrally as one person's
  experience, not as a criticism of the author's expertise.
- Mike Chapple's LinkedIn Learning material and its four practice tests: reported as clearer and
  more in depth, and reviewing the wrong answers from those tests on the morning of the exam was
  reported as helpful. Note that it needs a paid LinkedIn Learning subscription.
- Generative AI tools used to generate focused single-topic quizzes were reported as an
  effective way to drill a weak area. That is essentially what this site automates.

## R6 — Rest guidance

The account reports sleeping only 3-4 hours before the exam and explicitly advises resting
properly. The schedule already includes sleep blocks; make the rationale visible rather than
silent, and keep it to one short line. Do not lecture the learner.

## Unchanged

All content-integrity, accessibility, static-stack and licensing rules from the original brief
and from docs/BRIEF-ADDENDUM.md still apply. New items are original work. No more than 30
consecutive words from any single source, including from the candidate account summarised here.
