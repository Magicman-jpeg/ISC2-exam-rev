/*
 * data/questions/d3.js — Domain 3, Identity and Access Management (IAM) Concepts (20%).
 * Original questions written against the published objectives.
 */
CC_BANK.register("d3", [
  {
    id: "D3-001",
    domain: 3,
    objectiveRef: "3.1",
    stem:
      "An analyst moves from the finance team to the marketing team. Two months later they can still approve finance invoices as well as publish marketing content. Which identity life cycle step was skipped?",
    options: [
      {
        key: "A",
        text: "Removing the access the previous role needed when the person changed roles",
        explanation:
          "Correct. In the joiner / mover / leaver sequence, a mover gains the new role's access and loses the old role's access. Skipping the removal half leaves accumulated rights, often called privilege creep."
      },
      {
        key: "B",
        text: "Deprovisioning, because the account should have been deleted",
        explanation:
          "Incorrect. Deprovisioning applies to a leaver. The person is still employed, so the account must continue to exist with the correct, narrower set of rights."
      },
      {
        key: "C",
        text: "Provisioning, because the marketing access was granted",
        explanation:
          "Incorrect. Provisioning is the step that worked: the marketing rights were granted as intended. The failure is in what was not taken away."
      },
      {
        key: "D",
        text: "Identity proofing, because the person's identity was never confirmed",
        explanation:
          "Incorrect. Identity proofing establishes who someone is when their identity is first created, which already happened when they joined the organisation."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Identity life cycle management covers provisioning, access review and deprovisioning.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D3-002",
    domain: 3,
    objectiveRef: "3.2",
    stem:
      "A system asks for a password and then for the answer to a memorable question before letting anyone in. Does that count as multi-factor authentication?",
    options: [
      {
        key: "A",
        text: "No, because both checks are things the user knows, so it is one factor asked twice",
        explanation:
          "Correct. The factors are something you know, something you have and something you are. A password and a memorable answer are both knowledge, so the login uses a single factor twice rather than two factors."
      },
      {
        key: "B",
        text: "Yes, because two separate credentials are required",
        explanation:
          "Incorrect. Multi-factor authentication needs credentials from different categories, not merely two credentials. Counting credentials is the classic trap in this topic."
      },
      {
        key: "C",
        text: "Yes, because the second question is knowledge only the real user holds",
        explanation:
          "Incorrect. Exclusive knowledge is exactly what a password already claims to be, so the second question adds nothing from a new category and is often easier to research or guess."
      },
      {
        key: "D",
        text: "No, because multi-factor authentication always requires a biometric check",
        explanation:
          "Incorrect reasoning, even though the verdict is right. A one-time code from a token or an app is something you have and satisfies a second factor without any biometric."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Authentication factors and multi-factor authentication are named in the IAM domain.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      },
      {
        claim: "The subdomain that multi-factor authentication sits under could not be confirmed.",
        url: "https://open-exam-prep.com/study-guides/isc2-cc",
        label: "open-exam-prep CC study guide (numbering unconfirmed)",
        freshness: "unverified"
      }
    ],
    tags: ["uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D3-003",
    domain: 3,
    objectiveRef: "3.3",
    stem:
      "A contractor badges into a data centre and a second person slips through the door behind them without presenting a badge. Which physical control is designed to stop exactly this?",
    options: [
      {
        key: "A",
        text: "A mantrap, which admits one person at a time between two interlocking doors",
        explanation:
          "Correct. The behaviour is tailgating, and a mantrap (access control vestibule) is the control built for it: the outer door must close before the inner one opens, so only one authenticated person passes."
      },
      {
        key: "B",
        text: "CCTV covering the entrance",
        explanation:
          "Incorrect. Cameras are detective: they record that it happened and help the investigation, but they do not stop the second person getting in."
      },
      {
        key: "C",
        text: "A visitor log at the reception desk",
        explanation:
          "Incorrect. A log records who was expected and who signed in. Someone following another person through a door never reaches the desk, so the log never sees them."
      },
      {
        key: "D",
        text: "Perimeter fencing around the site",
        explanation:
          "Incorrect. Fencing works at the outer boundary and shapes how people approach the building. It has no effect on who passes through an internal door."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Physical access controls include badges, mantraps, visitor management and tailgating.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  }
]);
