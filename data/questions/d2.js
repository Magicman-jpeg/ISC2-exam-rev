/*
 * data/questions/d2.js — Domain 2, Security Governance (17.3% of the exam).
 *
 * This whole domain is new in the outline effective 1 September 2026, so every item is tagged
 * new-in-2026: your pre-September-2026 study material does not cover it.
 * Original questions written against the published objectives.
 */
CC_BANK.register("d2", [
  {
    id: "D2-001",
    domain: 2,
    objectiveRef: "2.1",
    stem:
      "A company has security policies, a risk register and an annual audit, but each is owned by a different team and none of them refers to the others. Which governance, risk and compliance (GRC) problem does that describe?",
    options: [
      {
        key: "A",
        text: "The three activities are not coordinated, so the same issue is handled three times or not at all",
        explanation:
          "Correct. GRC exists to join governance (direction and accountability), risk (what could go wrong) and compliance (what rules demand) into one coordinated programme, so decisions are made once and tracked in one place."
      },
      {
        key: "B",
        text: "The company has too many controls and should remove some",
        explanation:
          "Incorrect. Nothing in the scenario says any control is redundant or excessive. The problem is coordination between the three activities, not the number of controls."
      },
      {
        key: "C",
        text: "Risk cannot be measured unless an external auditor owns the risk register",
        explanation:
          "Incorrect. A risk register is an internal management tool. External auditors test what the organisation claims; they do not need to own the register for risk to be measurable."
      },
      {
        key: "D",
        text: "Compliance replaces the need for a risk programme",
        explanation:
          "Incorrect. Compliance shows that external rules are met, which is a floor rather than a complete picture. Risks that no regulation names still need managing."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Planning governance, risk and compliance is an objective in the new Security Governance domain.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      },
      {
        claim: "ISC2 describes the governance domain added to the CC exam in 2026.",
        url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam",
        label: "ISC2 Insights, August 2026",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D2-002",
    domain: 2,
    objectiveRef: "2.2",
    stem:
      "A payroll system is backed up every six hours. After a failure, the business says it can live with losing at most one hour of payroll data. Which planning figure does the one hour state, and is the current backup schedule good enough?",
    options: [
      {
        key: "A",
        text: "The recovery point objective (RPO), and the six-hourly backups do not meet it",
        explanation:
          "Correct. The RPO is the maximum amount of data, measured as a span of time, the business is willing to lose. A six-hour backup interval can lose up to six hours of data, so it misses a one-hour RPO."
      },
      {
        key: "B",
        text: "The recovery time objective (RTO), and the six-hourly backups meet it",
        explanation:
          "Incorrect. The RTO is how long the business can tolerate the system being unavailable, not how much data it can lose. The scenario says nothing about acceptable downtime."
      },
      {
        key: "C",
        text: "The maximum tolerable downtime (MTD), and the backup schedule is irrelevant to it",
        explanation:
          "Incorrect. The MTD is the outer limit of downtime the business can survive, which again measures time without the service rather than lost data."
      },
      {
        key: "D",
        text: "The recovery point objective (RPO), and the six-hourly backups meet it comfortably",
        explanation:
          "Incorrect in its second half. The figure is indeed the RPO, but backing up every six hours risks losing up to six hours of data, which is well outside a one-hour target."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Business continuity and disaster recovery, including RTO and RPO, sit in the governance domain.",
        url: "https://open-exam-prep.com/study-guides/isc2-cc",
        label: "open-exam-prep CC study guide (subdomain numbering unconfirmed)",
        freshness: "unverified"
      },
      {
        claim: "NIST publications anchor the contingency planning definitions used here.",
        url: "https://csrc.nist.gov/publications",
        label: "NIST Computer Security Resource Center",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D2-003",
    domain: 2,
    objectiveRef: "2.3",
    stem:
      "An employee receives a text message claiming to be from the IT helpdesk, asking them to confirm their password at a link. What is this, and what should the awareness programme have taught them to do?",
    options: [
      {
        key: "A",
        text: "Smishing; report it to the security team and do not use the link",
        explanation:
          "Correct. Smishing is phishing delivered by SMS or messaging app. Awareness training aims at a reporting culture: the user neither clicks nor quietly deletes, because a report lets the team warn everybody else."
      },
      {
        key: "B",
        text: "Vishing; call the number back to verify the request",
        explanation:
          "Incorrect. Vishing is voice phishing, carried out over a phone call. Calling back a number supplied by the attacker also verifies nothing, because the attacker answers."
      },
      {
        key: "C",
        text: "Smishing; change the password at the link to be safe",
        explanation:
          "Incorrect in its second half. The channel is correctly identified, but entering or changing a credential at a link from an unverified message hands it straight to the attacker."
      },
      {
        key: "D",
        text: "A legitimate helpdesk process, because IT does sometimes need to confirm accounts",
        explanation:
          "Incorrect. A helpdesk never needs a user's password, so a request to confirm one is a reliable sign of an attack regardless of how the message is worded."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Security awareness training covers phishing, smishing, vishing and social engineering.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "core"
  }
]);
