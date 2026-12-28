/*
 * data/questions/d5.js — Domain 5, Security Operations and Incident Response (17.3%).
 * Threat intelligence, data masking, sanitization and quantum-resistant cryptography are new in
 * the outline effective 1 September 2026.
 * Original questions written against the published objectives.
 */
CC_BANK.register("d5", [
  {
    id: "D5-001",
    domain: 5,
    objectiveRef: "5.1",
    stem:
      "A test environment needs realistic customer records, but testers must never see real card numbers. The records must keep their shape so the application still behaves normally. Which data handling technique fits?",
    options: [
      {
        key: "A",
        text: "Data masking, replacing the real values with realistic substitutes",
        explanation:
          "Correct. Masking keeps the format and usefulness of a field while removing the sensitive value, so an application and its tests work normally without exposing real customer data."
      },
      {
        key: "B",
        text: "Sanitization of the test database",
        explanation:
          "Incorrect for this need. Sanitization removes data from media so it cannot be recovered, which is what you do at the end of a system's life, not to produce usable test records."
      },
      {
        key: "C",
        text: "Hashing every card number",
        explanation:
          "Incorrect. A hash is a one-way fixed-length value. It protects the original, but the result no longer looks like a card number, so format-dependent application logic breaks."
      },
      {
        key: "D",
        text: "Classifying the records as public",
        explanation:
          "Incorrect, and dangerous. Classification records how sensitive data is; relabelling customer data as public changes the paperwork while leaving the real values exposed."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Data handling in Domain 5 covers classification, labelling, masking, sanitization and retention.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D5-002",
    domain: 5,
    objectiveRef: "5.2",
    stem:
      "A security team subscribes to a feed describing the tooling and behaviour of groups currently attacking their industry, and uses it to decide which detections to write first. What is the team using?",
    options: [
      {
        key: "A",
        text: "Cyber threat intelligence",
        explanation:
          "Correct. Threat intelligence is processed information about adversaries and their behaviour, used to make decisions. Here it is prioritising which detections to build, which is intelligence driving action."
      },
      {
        key: "B",
        text: "A SIEM",
        explanation:
          "Incorrect. Security information and event management collects and correlates log data from across the estate. It is where detections run; it is not the knowledge of who is attacking the sector."
      },
      {
        key: "C",
        text: "Event triage",
        explanation:
          "Incorrect. Triage is the work of sorting alerts that have already fired by priority and investigating them, which happens after detections exist."
      },
      {
        key: "D",
        text: "A business impact analysis",
        explanation:
          "Incorrect. A business impact analysis identifies which functions matter most and how long they can be down. It informs continuity planning rather than adversary-driven detection work."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Security operations covers logging, SIEM, event triage, threat actors and cyber threat intelligence.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      },
      {
        claim: "The specific threat frameworks the outline names could not be confirmed.",
        url: "https://open-exam-prep.com/study-guides/isc2-cc",
        label: "open-exam-prep CC study guide (scope unconfirmed)",
        freshness: "unverified"
      }
    ],
    tags: ["new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D5-003",
    domain: 5,
    objectiveRef: "5.3",
    stem:
      "Ransomware is spreading through a file server. The response team disconnects the server from the network before removing the malware and restoring the files. Which phase of the incident response life cycle is the disconnection?",
    options: [
      {
        key: "A",
        text: "Containment, limiting the damage before eradication and recovery",
        explanation:
          "Correct. Containment stops the incident spreading while the team works. It comes before eradication (removing the cause) and recovery (returning the service to normal) in the same phase group."
      },
      {
        key: "B",
        text: "Detection and analysis, because the team confirmed the infection",
        explanation:
          "Incorrect. Detection and analysis is how the team learned there was an incident and what it is. Pulling the cable is an action taken on the back of that finding."
      },
      {
        key: "C",
        text: "Preparation, because the runbook said to disconnect",
        explanation:
          "Incorrect. Preparation is the work done before any incident: plans, runbooks, tooling and training. Following the runbook during an incident is not the preparation phase."
      },
      {
        key: "D",
        text: "Post-incident activity, because lessons are recorded as the team works",
        explanation:
          "Incorrect. Post-incident activity happens after recovery: the review, the lessons learned and the improvements fed back into preparation."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "The incident response life cycle runs preparation; detection and analysis; containment, eradication and recovery; post-incident activity.",
        url: "https://csrc.nist.gov/publications",
        label: "NIST Computer Security Resource Center (incident handling guidance)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  }
]);
