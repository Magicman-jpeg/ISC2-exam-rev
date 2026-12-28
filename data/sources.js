/*
 * data/sources.js — every source this site was built from or deliberately refused to use.
 *
 * freshness: "current"           — published on or after the 1 September 2026 outline change
 *            "pre-2026-outline"  — predates it, so parts of it are now wrong
 *            "unverified"        — could not be fetched or cross-checked
 *
 * use:       "built-from"  — content here was grounded in it (rephrased, never copied)
 *            "reference"   — background reading, cross-checked against other sources
 *            "stale"       — the user's own material, kept listed but flagged
 *            "excluded-by-integrity-rule"
 *            "not-used"
 *
 * Rendered by sources.html. No source is quoted beyond short factual labels; all prose on this
 * site is original, rephrased for licensing compliance.
 */
const CC_SOURCES = [
  {
    title: "ISC2 — Certified in Cybersecurity certification exam outline",
    url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
    kind: "Official outline",
    freshness: "current",
    use: "built-from",
    note:
      "The authority for domain names, weights and exam mechanics. The page blocks automated fetching, so the subtopic detail in this site was reconstructed from search snippets of it plus post-September-2026 secondary guides; anything that could not be confirmed is marked uncertain."
  },
  {
    title: "ISC2 Insights — inside the updated ISC2 CC exam (August 2026)",
    url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam",
    kind: "Official post",
    freshness: "current",
    use: "built-from",
    note:
      "ISC2's own description of what changed on 1 September 2026: the new Security Governance domain, the new weights, and AI material appearing across every domain."
  },
  {
    title: "open-exam-prep — ISC2 CC study guide",
    url: "https://open-exam-prep.com/study-guides/isc2-cc",
    kind: "Secondary study guide",
    freshness: "unverified",
    use: "reference",
    note:
      "The only source found that cites subdomain numbers for the new outline. Returns HTTP 403 to automated fetching, so it was read through search snippets only and its numbering is treated as corroboration, not proof."
  },
  {
    title: "TechJack Solutions — ISC2 CC overview",
    url: "https://techjacksolutions.com/it-certifications/isc2/cc/",
    kind: "Secondary study guide",
    freshness: "unverified",
    use: "reference",
    note:
      "Used to cross-check the domain list and weights. Not relied on alone for any claim on this site."
  },
  {
    title: "NIST Computer Security Resource Center publications",
    url: "https://csrc.nist.gov/publications",
    kind: "Primary reference",
    freshness: "current",
    use: "reference",
    note:
      "Vendor-neutral anchor for definitions of risk management, incident response and zero trust where an objective needed an authoritative source."
  },
  {
    title: "NIST Computer Security Resource Center glossary",
    url: "https://csrc.nist.gov/glossary",
    kind: "Primary reference",
    freshness: "current",
    use: "reference",
    note:
      "Used for the vendor-neutral wording of terms such as incident, indicator of compromise, hashing and threat actor. Definitions on this site are our own paraphrase, not quotations."
  },
  {
    title: "NIST post-quantum cryptography project",
    url: "https://csrc.nist.gov/projects/post-quantum-cryptography",
    kind: "Primary reference",
    freshness: "current",
    use: "reference",
    note:
      "The anchor for the quantum-resistant cryptography material that is new in Domain 5: standardised algorithms intended to resist attack by future quantum computers."
  },
  {
    title: "ISC2 Code of Ethics",
    url: "https://www.isc2.org/Ethics",
    kind: "Official page",
    freshness: "current",
    use: "built-from",
    note:
      "The authority for the four canons and their order, cited by the Domain 1 ethics items and explainer. The canons are paraphrased here rather than reproduced."
  },
  {
    title: "QCSP ISC2 CC lecture series — part 1",
    url: "https://youtu.be/h_ZK0MbJhTY",
    kind: "Video lecture (your own source)",
    freshness: "pre-2026-outline",
    use: "stale",
    note:
      "Recorded against the previous outline: old weights (26 / 10 / 22 / 24 / 18), no Security Governance domain, no cloud security in Domain 4, and no threat intelligence or quantum-resistant cryptography."
  },
  {
    title: "QCSP ISC2 CC lecture series — part 2",
    url: "https://youtu.be/EnJXgBby4tM",
    kind: "Video lecture (your own source)",
    freshness: "pre-2026-outline",
    use: "stale",
    note:
      "Recorded against the previous outline: old weights (26 / 10 / 22 / 24 / 18), no Security Governance domain, no cloud security in Domain 4, and no threat intelligence or quantum-resistant cryptography."
  },
  {
    title: "QCSP ISC2 CC lecture series — part 3",
    url: "https://youtu.be/5uR1igWZXUc",
    kind: "Video lecture (your own source)",
    freshness: "pre-2026-outline",
    use: "stale",
    note:
      "Recorded against the previous outline: old weights (26 / 10 / 22 / 24 / 18), no Security Governance domain, no cloud security in Domain 4, and no threat intelligence or quantum-resistant cryptography."
  },
  {
    title: "QCSP ISC2 CC lecture series — part 4",
    url: "https://youtu.be/9yq6Jqxuvn8",
    kind: "Video lecture (your own source)",
    freshness: "pre-2026-outline",
    use: "stale",
    note:
      "Recorded against the previous outline: old weights (26 / 10 / 22 / 24 / 18), no Security Governance domain, no cloud security in Domain 4, and no threat intelligence or quantum-resistant cryptography."
  },
  {
    title: "Quizlet — ISC2 CC exam prep flash cards (2022 deck)",
    url: "https://quizlet.com/779965480/isc2-certified-in-cybersecurity-exam-prep-flash-cards/",
    kind: "Flash cards (your own source)",
    freshness: "pre-2026-outline",
    use: "stale",
    note:
      "A 2022 deck, four years older than the current outline: old weights (26 / 10 / 22 / 24 / 18), no Security Governance domain, no cloud security in Domain 4, and no threat intelligence or quantum-resistant cryptography. Nothing from this deck was used to write any question here."
  },
  {
    title: "ISC2-CC-Dump-Questions-Study-Material (GitHub)",
    url: "https://github.com/AyemunHossain/ISC2-CC-Dump-Questions-Study-Material",
    kind: "Question dump",
    freshness: "unverified",
    use: "excluded-by-integrity-rule",
    note:
      "Deliberately not opened, copied or reworded. Material that may reproduce real exam items breaches the ISC2 candidate agreement, and memorising dumps does not survive an adaptive exam. Every question on this site is original."
  },
  {
    title: "ISC2 self-paced course (Obrizum)",
    url: "https://isc2.obrizum.io/org/cc",
    kind: "Official course",
    freshness: "current",
    use: "not-used",
    note:
      "Login-walled, and you confirmed no course is enrolled on your account. Not scraped. This site therefore teaches each domain from zero rather than assuming the course."
  },
  {
    title: "Shared Google Doc study notes",
    url: "https://docs.google.com/document/d/1kjE5hPiyvaUJelo0E_60FmAAsfAf8tvbjJq-z5BbnPo/edit",
    kind: "Shared document",
    freshness: "unverified",
    use: "not-used",
    note: "Login-walled and not scraped. Its provenance and date are unknown, so nothing here depends on it."
  }
];

/* Same reason as data/outline.js: expose the lexical const to the page scripts as window.CC_SOURCES. */
if (typeof window !== "undefined") {
  window.CC_SOURCES = CC_SOURCES;
}
