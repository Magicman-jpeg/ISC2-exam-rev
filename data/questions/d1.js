/*
 * data/questions/d1.js — Domain 1, Security Principles (24% of the exam).
 *
 * Original questions written against the published objectives. Nothing here is copied or reworded
 * from question dumps, flash-card decks or any source that may reproduce real exam items.
 */
CC_BANK.register("d1", [
  {
    id: "D1-001",
    domain: 1,
    objectiveRef: "1.1",
    stem:
      "A hospital's appointment system is online and the records in it are accurate, but a nurse who is not on the patient's care team can open any record in the building. Which part of the CIA triad is failing?",
    options: [
      {
        key: "A",
        text: "Confidentiality",
        explanation:
          "Correct. Confidentiality means information is only available to those authorised to see it. The records are intact and reachable, but they are readable by someone with no business need, so the failure is confidentiality."
      },
      {
        key: "B",
        text: "Integrity",
        explanation:
          "Incorrect. Integrity is about data staying accurate and unaltered except by authorised change. The question states the records are accurate, so integrity is holding."
      },
      {
        key: "C",
        text: "Availability",
        explanation:
          "Incorrect. Availability is about authorised users being able to reach the system when they need it. The system is online and reachable, so availability is holding."
      },
      {
        key: "D",
        text: "Non-repudiation",
        explanation:
          "Incorrect. Non-repudiation means someone cannot credibly deny an action they took, which is about proof of origin rather than who may read a record. It is a separate concept from the triad."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Confidentiality, integrity and availability are the information assurance concepts in Domain 1.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D1-002",
    domain: 1,
    objectiveRef: "1.2",
    stem:
      "A small retailer decides not to sell its own branded insurance, because the compliance burden is larger than the business wants to carry. In risk management terms, which treatment has it chosen?",
    options: [
      {
        key: "A",
        text: "Risk mitigation",
        explanation:
          "Incorrect. Mitigation means keeping the activity but adding controls to reduce the likelihood or the impact. The retailer is not adding controls; it is dropping the activity."
      },
      {
        key: "B",
        text: "Risk avoidance",
        explanation:
          "Correct. Avoidance means not doing the risky activity at all, so the risk never arises. Declining to enter the line of business removes the exposure rather than reducing or sharing it."
      },
      {
        key: "C",
        text: "Risk transfer",
        explanation:
          "Incorrect. Transfer (or sharing) moves the financial consequence to another party, typically through insurance or a contract, while the activity still goes ahead."
      },
      {
        key: "D",
        text: "Risk acceptance",
        explanation:
          "Incorrect. Acceptance means going ahead with the activity and knowingly carrying the residual risk without further treatment."
      }
    ],
    answer: "B",
    sourceNotes: [
      {
        claim: "Risk treatment options are to accept, avoid, mitigate, or transfer and share risk.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      },
      {
        claim: "NIST publications are the vendor-neutral reference for risk management terminology.",
        url: "https://csrc.nist.gov/publications",
        label: "NIST Computer Security Resource Center",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D1-003",
    domain: 1,
    objectiveRef: "1.3",
    stem:
      "An organisation cannot patch an old machine that runs its production line, so it puts the machine on an isolated network segment and monitors the traffic in and out. How is that isolation best classified?",
    options: [
      {
        key: "A",
        text: "A compensating control",
        explanation:
          "Correct. A compensating control is put in place when the intended control cannot be applied, and it provides a comparable level of protection by another route. Patching is impossible, so segmentation stands in for it."
      },
      {
        key: "B",
        text: "A deterrent control",
        explanation:
          "Incorrect. A deterrent discourages someone from attempting an attack, like warning signage or visible cameras. Network isolation does not rely on discouraging anybody."
      },
      {
        key: "C",
        text: "A corrective control",
        explanation:
          "Incorrect. A corrective control acts after an incident to restore the system, such as restoring from backup or removing malware. The isolation here is in place before anything happens."
      },
      {
        key: "D",
        text: "A physical control",
        explanation:
          "Incorrect. Physical refers to the category of the control, not its function, and a network segment is implemented in technology rather than in doors, locks or fences."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Domain 1 covers control types and control functions, including compensating controls.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  }
]);
