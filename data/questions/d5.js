/*
 * data/questions/d5.js — Domain 5, Security Operations and Incident Response (17.3%).
 * Threat intelligence, threat actors, threat frameworks, data masking, sanitization and
 * quantum-resistant cryptography are new in the outline effective 1 September 2026.
 *
 * All 34 items are ORIGINAL questions written against the published objectives in
 * data/outline.js. Nothing is copied or reworded from question dumps, flash-card decks, the
 * official course or any study guide; sourceNotes attribute the factual claim behind each item
 * and every claim stays well under the 30-word licensing limit.
 *
 * Coverage: 5.1 = 9, 5.2 = 8, 5.3 = 8, 5.4 = 4, 5.5 = 5.
 * Four items (D5-022, D5-023, D5-024, D5-025) exist specifically to separate incident response
 * from business continuity and disaster recovery.
 * Options are rendered in file order and never shuffled, so the correct key is spread deliberately:
 * A 8 / B 8 / C 10 / D 8.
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
  },
  {
    id: "D5-004",
    domain: 5,
    objectiveRef: "5.1",
    stem:
      "A hospital sorts its record sets into restricted, internal and public tiers according to how much harm disclosure of each set would cause. What is this activity called?",
    options: [
      {
        key: "A",
        text: "Data retention",
        explanation:
          "Incorrect. Retention decides how long data is kept and when it is disposed of. It is a separate decision from how sensitive the data is."
      },
      {
        key: "B",
        text: "Data classification",
        explanation:
          "Correct. Classification assigns data to a sensitivity tier based on the impact of its disclosure, loss or alteration, and the tier then drives the handling rules that apply to it."
      },
      {
        key: "C",
        text: "Data labelling",
        explanation:
          "Incorrect, though closely related. Labelling is marking the data with the tier it was assigned. The decision about which tier it belongs in is classification; labelling communicates that decision."
      },
      {
        key: "D",
        text: "Data sanitization",
        explanation:
          "Incorrect. Sanitization is the removal of data from media so it cannot be reconstructed, which happens at the end of the data's life."
      }
    ],
    answer: "B",
    sourceNotes: [
      {
        claim: "Classification and labelling sit under data security and data handling in Domain 5.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["definition", "new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D5-005",
    domain: 5,
    objectiveRef: "5.1",
    stem:
      "An organisation has a published classification scheme, but exported spreadsheets arrive with no marking of any kind, so staff treat them all the same way. Which control is missing?",
    options: [
      {
        key: "A",
        text: "A retention schedule for the exports",
        explanation:
          "Incorrect. A retention schedule would say how long to keep the exports. It would not tell the person holding one today how sensitive it is."
      },
      {
        key: "B",
        text: "Encryption of the exports at rest",
        explanation:
          "Incorrect for the problem described. Encryption protects the file from someone without the key; it does not tell an authorised reader which handling rules apply."
      },
      {
        key: "C",
        text: "Labelling of the exported data",
        explanation:
          "Correct. A label carries the classification with the data. Without it the scheme exists only on paper, because the person handling the file cannot see which rules apply to it."
      },
      {
        key: "D",
        text: "Masking of the sensitive columns",
        explanation:
          "Incorrect as the first fix. Masking may be right for some exports, but the gap here is that no export states its sensitivity, so staff cannot tell which ones need protecting."
      }
    ],
    answer: "C",
    sourceNotes: [
      {
        claim: "Labelling communicates a data set's classification so handling rules can be applied.",
        url: "https://csrc.nist.gov/glossary",
        label: "NIST CSRC glossary",
        freshness: "current"
      }
    ],
    tags: ["scenario", "new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D5-006",
    domain: 5,
    objectiveRef: "5.1",
    stem:
      "Regulation obliges a firm to keep transaction records for seven years, and its privacy obligations oblige it not to keep personal data longer than needed. Which instrument reconciles the two?",
    options: [
      {
        key: "A",
        text: "The classification scheme, which already states the sensitivity of the records",
        explanation:
          "Incorrect. Sensitivity and lifespan are different questions. Knowing a record is restricted says nothing about when it must be destroyed."
      },
      {
        key: "B",
        text: "The incident response plan, which covers data handling",
        explanation:
          "Incorrect. The incident response plan's data handling policy governs evidence and incident records, not the routine lifespan of business records."
      },
      {
        key: "C",
        text: "Masking the personal fields after seven years",
        explanation:
          "Incorrect in its second half. Masking can reduce exposure, but the obligation is to stop holding the personal data once the retention period ends, not to keep a disguised copy indefinitely."
      },
      {
        key: "D",
        text: "A retention schedule that sets a keep-until date per record type and a disposal step",
        explanation:
          "Correct. A retention schedule states how long each record type is kept and what happens at the end, which satisfies the keep-it obligation and the do-not-keep-it-longer obligation together."
      }
    ],
    answer: "D",
    sourceNotes: [
      {
        claim: "Handling rules and retention are part of Domain 5 data handling.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "new-in-2026"],
    difficulty: "stretch"
  },
  {
    id: "D5-007",
    domain: 5,
    objectiveRef: "5.1",
    stem:
      "Fifty laptops holding restricted data are being retired and resold. A technician deletes the files and quick-formats each drive. Why is that insufficient?",
    options: [
      {
        key: "A",
        text: "Because the drives were never classified, so the data's sensitivity is unknown",
        explanation:
          "Incorrect. The question states the data is restricted, so the sensitivity is known. The problem is what deletion actually does to the data."
      },
      {
        key: "B",
        text: "Because deleting and formatting leave recoverable data, so the drives need sanitization or destruction appropriate to the media",
        explanation:
          "Correct. Deletion removes the pointer, not the content, and a quick format does little more. Overwriting, cryptographic erase, degaussing of magnetic media or physical destruction is what makes recovery infeasible."
      },
      {
        key: "C",
        text: "Because the laptops should have been encrypted when they were first issued",
        explanation:
          "Incorrect as the answer, though the advice is good. Full-disk encryption makes a later cryptographic erase easy, but it does not fix drives that are being released unsanitized today."
      },
      {
        key: "D",
        text: "Because retired assets must always be physically destroyed and never resold",
        explanation:
          "Incorrect. Policy chooses a method proportionate to the data's sensitivity and whether the media leaves organisational control. Verified sanitization can allow safe reuse; destruction is one option, not the only one."
      }
    ],
    answer: "B",
    sourceNotes: [
      {
        claim: "NIST guidance on media sanitization distinguishes clearing, purging and destroying media.",
        url: "https://csrc.nist.gov/publications",
        label: "NIST Computer Security Resource Center (SP 800-88 media sanitization)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D5-008",
    domain: 5,
    objectiveRef: "5.1",
    stem:
      "Two organisations that have never exchanged a secret need to set up an encrypted channel over the internet. Which approach solves the key distribution problem?",
    options: [
      {
        key: "A",
        text: "Each side hashes its data before sending it",
        explanation:
          "Incorrect. Hashing is one-way: the receiver could not recover the message. A hash supports integrity checking, not confidential exchange."
      },
      {
        key: "B",
        text: "Both sides agree a symmetric key over email and then encrypt with it",
        explanation:
          "Incorrect. The symmetric key would cross the same untrusted network in cleartext, so anyone who reads that email holds the key. This is exactly the problem that needs solving."
      },
      {
        key: "C",
        text: "Use asymmetric cryptography to authenticate and establish a shared symmetric key, then encrypt the traffic with that key",
        explanation:
          "Correct. Asymmetric key pairs let each side use a freely published public key without a pre-shared secret, which is how a session key is established; fast symmetric encryption then protects the bulk traffic."
      },
      {
        key: "D",
        text: "Use symmetric cryptography alone, because it is stronger than asymmetric cryptography",
        explanation:
          "Incorrect. Symmetric encryption is faster, not inherently stronger, and its weakness here is distribution: both parties must already share the key."
      }
    ],
    answer: "C",
    sourceNotes: [
      {
        claim: "Encryption basics in Domain 5 cover symmetric and asymmetric cryptography and hashing.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D5-009",
    domain: 5,
    objectiveRef: "5.1",
    stem:
      "A download page publishes a fixed-length value next to each file so that anyone can confirm the file they received has not been altered. Which technique is in use?",
    options: [
      {
        key: "A",
        text: "Symmetric encryption, which protects the file in transit",
        explanation:
          "Incorrect. Encryption would make the file unreadable without the key. The published value is a check that anybody can run on a readable file."
      },
      {
        key: "B",
        text: "Data masking, which substitutes safe values",
        explanation:
          "Incorrect. Masking replaces sensitive content in a data set. It plays no part in verifying that a downloaded file is unchanged."
      },
      {
        key: "C",
        text: "Classification, which records the file's sensitivity",
        explanation:
          "Incorrect. Classification states how sensitive the content is. It gives no way of detecting that the content changed."
      },
      {
        key: "D",
        text: "Hashing, because any change to the file produces a different digest",
        explanation:
          "Correct. A hash function turns any input into a fixed-length digest; changing one bit changes the digest, so comparing the published digest with your own detects tampering or corruption. It serves integrity, not confidentiality."
      }
    ],
    answer: "D",
    sourceNotes: [
      {
        claim: "A hash function maps data to a fixed-length value used to verify integrity.",
        url: "https://csrc.nist.gov/glossary",
        label: "NIST CSRC glossary",
        freshness: "current"
      }
    ],
    tags: ["definition", "new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D5-010",
    domain: 5,
    objectiveRef: "5.1",
    stem:
      "An intelligence agency copies encrypted traffic today that it cannot read, intending to decrypt it once a sufficiently capable quantum computer exists. Which defence addresses this specific risk?",
    options: [
      {
        key: "A",
        text: "Migrating to quantum-resistant algorithms now, because data stolen today must stay confidential for years",
        explanation:
          "Correct. The harvest-now, decrypt-later problem means data with a long confidentiality lifetime is already at risk, so organisations adopt algorithms believed to resist quantum attack before such machines arrive."
      },
      {
        key: "B",
        text: "Hashing the traffic as well as encrypting it",
        explanation:
          "Incorrect. A hash detects alteration; it does nothing about a stored copy of ciphertext being decrypted later."
      },
      {
        key: "C",
        text: "Shortening the retention period for the plaintext records",
        explanation:
          "Incorrect for this risk. Deleting your own copy does not affect the attacker's stored copy of the intercepted traffic."
      },
      {
        key: "D",
        text: "Nothing, because the traffic is already encrypted with a strong algorithm",
        explanation:
          "Incorrect. Strength against today's computers is the assumption the attack targets. Quantum algorithms threaten the widely used public-key methods specifically, which is why a migration path is needed."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "NIST has standardised post-quantum algorithms intended to resist attack by future quantum computers.",
        url: "https://csrc.nist.gov/projects/post-quantum-cryptography",
        label: "NIST post-quantum cryptography project",
        freshness: "current"
      },
      {
        claim: "Quantum-resistant cryptography is new in Domain 5; its subdomain could not be confirmed.",
        url: "https://open-exam-prep.com/study-guides/isc2-cc",
        label: "open-exam-prep CC study guide (numbering unconfirmed)",
        freshness: "unverified"
      }
    ],
    tags: ["new-in-2026", "uncertain-numbering", "scenario"],
    difficulty: "stretch"
  },
  {
    id: "D5-011",
    domain: 5,
    objectiveRef: "5.1",
    stem:
      "To save time, an account manager pastes a signed customer contract into a free public AI assistant and asks it for a summary. What is the primary security concern?",
    options: [
      {
        key: "A",
        text: "The summary may contain factual errors",
        explanation:
          "Incorrect as the primary concern. Inaccuracy is a quality problem that the manager can check. The disclosure of the contract cannot be undone."
      },
      {
        key: "B",
        text: "The assistant may be slower than reading the contract",
        explanation:
          "Incorrect. Efficiency is not a security concern and is not what the policy exists to prevent."
      },
      {
        key: "C",
        text: "Restricted customer data has left organisational control and entered a service with its own retention and training terms",
        explanation:
          "Correct. Pasting the contract is an unauthorised disclosure: the data now sits in a third-party service that may retain it or use it, and neither the customer nor the contract's confidentiality clause permitted that."
      },
      {
        key: "D",
        text: "The contract was never classified, so no rule applies",
        explanation:
          "Incorrect. A missing label does not make a customer contract public, and classification schemes normally set a default tier precisely so unlabelled material is still handled carefully."
      }
    ],
    answer: "C",
    sourceNotes: [
      {
        claim: "AI material was added across the CC domains in 2026, including work data entering public AI services.",
        url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam",
        label: "ISC2 Insights, August 2026",
        freshness: "current"
      }
    ],
    tags: ["ai", "new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D5-012",
    domain: 5,
    objectiveRef: "5.2",
    stem:
      "A failed login on a VPN, a password change on a domain controller and a large upload from a workstation are separately unremarkable, but together they describe one attack. Which capability is designed to see that?",
    options: [
      {
        key: "A",
        text: "A vulnerability scanner",
        explanation:
          "Incorrect. A scanner reports weaknesses that could be exploited. It does not watch live events across systems."
      },
      {
        key: "B",
        text: "A SIEM, which aggregates logs from many sources and correlates events into one picture",
        explanation:
          "Correct. Security information and event management collects log data from across the estate and correlates it, so a sequence that looks harmless on each device individually can be recognised as a single chain."
      },
      {
        key: "C",
        text: "A data retention schedule",
        explanation:
          "Incorrect. A retention schedule governs how long records are kept. It may decide how far back you can look, but it performs no analysis."
      },
      {
        key: "D",
        text: "A business impact analysis",
        explanation:
          "Incorrect. A business impact analysis ranks functions by the consequence of their loss, as continuity planning input. It does not process security events."
      }
    ],
    answer: "B",
    sourceNotes: [
      {
        claim: "Security operations covers logging and monitoring, SIEM and event correlation.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D5-013",
    domain: 5,
    objectiveRef: "5.2",
    stem:
      "After gaining administrator rights on a server, an attacker clears its local event log. The investigation still reconstructs what happened. What most likely made that possible?",
    options: [
      {
        key: "A",
        text: "The server's logs were classified as restricted",
        explanation:
          "Incorrect. A classification states how sensitive the logs are. It does not prevent an administrator on that host from erasing them."
      },
      {
        key: "B",
        text: "The log files were masked before the attack",
        explanation:
          "Incorrect. Masking substitutes sensitive values in data sets. It neither preserves nor protects a log from deletion."
      },
      {
        key: "C",
        text: "The attacker's own actions were hashed",
        explanation:
          "Incorrect as stated. Hashing a log can prove it was not altered, but it cannot recover a log that has been wiped from the only place it was stored."
      },
      {
        key: "D",
        text: "Logs were forwarded in near real time to a central store the server's administrator cannot modify",
        explanation:
          "Correct. Centralised, append-only log collection means the copy that matters is already off the host, so clearing the local log destroys nothing of evidential value. This is why log forwarding is a baseline operations control."
      }
    ],
    answer: "D",
    sourceNotes: [
      {
        claim: "Centralised log collection protects log integrity and supports investigation after a compromise.",
        url: "https://csrc.nist.gov/publications",
        label: "NIST Computer Security Resource Center (log management guidance)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "new-in-2026"],
    difficulty: "stretch"
  },
  {
    id: "D5-014",
    domain: 5,
    objectiveRef: "5.2",
    stem:
      "An analyst starts a shift with 600 open alerts. Which approach to triage fits the objective of security event triage best?",
    options: [
      {
        key: "A",
        text: "Work strictly oldest first so nothing is left waiting",
        explanation:
          "Incorrect. Queue order ignores consequence: a three-minute-old alert on a payment system outranks a week-old alert on a test machine."
      },
      {
        key: "B",
        text: "Close every alert that a previous shift has seen before, then look at the rest",
        explanation:
          "Incorrect. Recurrence is not innocence. A repeated alert may be a long-running compromise, and bulk-closing by familiarity is how real detections get buried."
      },
      {
        key: "C",
        text: "Rank alerts by the value of the affected asset and the credibility of the indicator, correlating related alerts into single cases",
        explanation:
          "Correct. Triage prioritises by potential impact and likelihood that the alert is real, and groups related alerts into one case so an attack is investigated once rather than six times."
      },
      {
        key: "D",
        text: "Escalate all 600 to the incident response team so nothing is missed",
        explanation:
          "Incorrect. Escalating everything is the same as escalating nothing: it exhausts the responders and delays the alerts that matter. Triage exists to decide what becomes an incident."
      }
    ],
    answer: "C",
    sourceNotes: [
      {
        claim: "Security event triage covers incident use cases, prioritization and correlation.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D5-015",
    domain: 5,
    objectiveRef: "5.2",
    stem:
      "A database administrator who has just been refused a promotion copies a customer table to a personal drive on the last day of employment. Which threat actor category is this?",
    options: [
      {
        key: "A",
        text: "An insider threat, motivated by grievance and using legitimate access",
        explanation:
          "Correct. An insider already holds authorised access, so no perimeter is crossed and no exploit is needed. Grievance and personal gain are the common motivations, which is why leaver processes and monitoring of bulk access exist."
      },
      {
        key: "B",
        text: "A hacktivist, motivated by a cause",
        explanation:
          "Incorrect. A hacktivist acts to advance a political or social cause, usually publicly. Nothing here points to a cause rather than a personal grievance."
      },
      {
        key: "C",
        text: "A nation-state actor, motivated by espionage",
        explanation:
          "Incorrect. A nation-state actor is state-sponsored, well resourced and pursues strategic intelligence over long periods. A departing employee taking data is not that profile."
      },
      {
        key: "D",
        text: "A script kiddie, motivated by curiosity",
        explanation:
          "Incorrect. The term describes someone with little skill running tools written by others. This person used authorised access, not a borrowed exploit."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Threat actors and their motivations are named in the Domain 5 security operations objective.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D5-016",
    domain: 5,
    objectiveRef: "5.2",
    stem:
      "Investigators find an intruder who entered a defence supplier's network eleven months ago, moved slowly, took only design documents, and never attempted extortion. Which actor profile does this match?",
    options: [
      {
        key: "A",
        text: "An organised criminal group seeking money",
        explanation:
          "Incorrect. Criminal groups monetise access quickly through extortion, fraud or resale. Eleven quiet months with no demand is the opposite behaviour."
      },
      {
        key: "B",
        text: "A state-sponsored actor pursuing espionage, which explains the long dwell time and the choice of data",
        explanation:
          "Correct. Patience, strong operational discipline and theft of strategic material rather than monetisable data are the hallmarks of a well-funded espionage actor. Motivation explains the behaviour, which is the point of studying actor categories."
      },
      {
        key: "C",
        text: "A hacktivist making a political point",
        explanation:
          "Incorrect. Hacktivism depends on publicity: defacement, leaks or disruption that gets noticed. Silence defeats the purpose."
      },
      {
        key: "D",
        text: "An unskilled attacker experimenting with public tools",
        explanation:
          "Incorrect. Remaining undetected for nearly a year inside a defence supplier requires capability and tradecraft well beyond running a downloaded tool."
      }
    ],
    answer: "B",
    sourceNotes: [
      {
        claim: "Threat actor categories are distinguished by capability, resources and motivation.",
        url: "https://csrc.nist.gov/glossary",
        label: "NIST CSRC glossary",
        freshness: "current"
      }
    ],
    tags: ["scenario", "new-in-2026"],
    difficulty: "stretch"
  },
  {
    id: "D5-017",
    domain: 5,
    objectiveRef: "5.2",
    stem:
      "A security team adopts a published threat framework. What does a threat framework give them?",
    options: [
      {
        key: "A",
        text: "A guarantee that detections mapped to it will catch any attack",
        explanation:
          "Incorrect. No catalogue of known adversary behaviour can promise coverage of what an attacker does next. A framework organises knowledge; it does not guarantee detection."
      },
      {
        key: "B",
        text: "A legally binding compliance standard the organisation can be audited against",
        explanation:
          "Incorrect. Threat frameworks are reference models, not regulation. Compliance obligations come from law, contracts and control standards."
      },
      {
        key: "C",
        text: "A replacement for incident response planning",
        explanation:
          "Incorrect. A framework helps describe and analyse adversary behaviour. It says nothing about who declares an incident, who is called, or how evidence is handled."
      },
      {
        key: "D",
        text: "A shared, structured vocabulary for adversary behaviour, so intelligence, detections and coverage gaps can be described consistently",
        explanation:
          "Correct. The value is a common structure: teams describe observed behaviour in the same terms, map detections onto it, and see where coverage is thin. Learn that purpose rather than memorising any one framework's stage names."
      }
    ],
    answer: "D",
    sourceNotes: [
      {
        claim: "Threat frameworks are named in the Domain 5 security operations objective.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      },
      {
        claim: "Which frameworks the outline names could not be confirmed, so no stage names are asserted here.",
        url: "https://open-exam-prep.com/study-guides/isc2-cc",
        label: "open-exam-prep CC study guide (scope unconfirmed)",
        freshness: "unverified"
      }
    ],
    tags: ["definition", "new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D5-018",
    domain: 5,
    objectiveRef: "5.2",
    stem:
      "One detection rule produces 400 alerts a day and roughly two of them are real. Analysts have started ignoring it. What is the appropriate response?",
    options: [
      {
        key: "A",
        text: "Disable logging from the affected systems to reduce the volume",
        explanation:
          "Incorrect, and harmful. Turning off the log destroys the record investigators need later. The noise is in the rule, not in the existence of the data."
      },
      {
        key: "B",
        text: "Accept the noise, because a detection that fires often is a strong detection",
        explanation:
          "Incorrect. Frequency is not quality. A rule whose output is ignored provides no detection at all, which is worse than having no rule, because it creates false assurance."
      },
      {
        key: "C",
        text: "Tune the rule against a known-good baseline so it fires on the behaviour that matters, and track its false-positive rate",
        explanation:
          "Correct. Tuning keeps the visibility while restoring usable signal: narrow the rule to the conditions that distinguish real activity, measure the result, and keep the underlying logs for correlation and investigation."
      },
      {
        key: "D",
        text: "Escalate every one of the 400 alerts to the incident response team",
        explanation:
          "Incorrect. That moves the noise to a smaller, more expensive team and delays genuine incidents. Triage and tuning exist precisely to prevent it."
      }
    ],
    answer: "C",
    sourceNotes: [
      {
        claim: "Monitoring and event triage in Domain 5 include prioritization and the quality of detections.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "new-in-2026"],
    difficulty: "stretch"
  },
  {
    id: "D5-019",
    domain: 5,
    objectiveRef: "5.3",
    stem:
      "A company has an incident response team but no written plan. During an intrusion, nobody is sure who may shut down a production system or who speaks to the regulator. Which document closes that gap?",
    options: [
      {
        key: "A",
        text: "The business impact analysis",
        explanation:
          "Incorrect. A business impact analysis ranks business functions by the consequence of losing them. It is continuity input and names no incident decision-makers."
      },
      {
        key: "B",
        text: "The incident response plan, which defines roles, decision authority, contacts, escalation and evidence handling before an incident happens",
        explanation:
          "Correct. The plan is prepared in advance so these questions are already answered: who declares an incident, who may authorise disruptive action, who notifies regulators and customers, and how evidence and incident data are handled."
      },
      {
        key: "C",
        text: "The disaster recovery plan",
        explanation:
          "Incorrect. A disaster recovery plan sets out how technology services are restored after a disruptive event. It does not govern investigation or notification during an attack."
      },
      {
        key: "D",
        text: "The data classification scheme",
        explanation:
          "Incorrect. The classification scheme states how sensitive each data set is. It is useful during an incident but confers no authority on anyone."
      }
    ],
    answer: "B",
    sourceNotes: [
      {
        claim: "The incident response plan and its data handling policy sit under the Domain 5 incident response objective.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D5-020",
    domain: 5,
    objectiveRef: "5.3",
    stem:
      "Midway through a confirmed breach, an engineer posts technical details to a public forum to ask for help. Which part of the incident response plan should have prevented this?",
    options: [
      {
        key: "A",
        text: "The recovery time objective for the affected service",
        explanation:
          "Incorrect. A recovery time objective states how quickly a service must be restored. It says nothing about what may be disclosed while an incident is live."
      },
      {
        key: "B",
        text: "The containment procedure for the affected server",
        explanation:
          "Incorrect. Containment limits the technical spread of the incident. It does not govern what responders may say outside the organisation."
      },
      {
        key: "C",
        text: "The team roles and the data handling policy, which set a single communications channel and rules for incident information",
        explanation:
          "Correct. Incident data is itself sensitive. The plan names who communicates externally and classifies incident information, so technical staff do not disclose indicators, architecture or evidence while the attacker is still watching."
      },
      {
        key: "D",
        text: "The post-incident review, which would have identified the mistake",
        explanation:
          "Incorrect in its timing. The review happens after recovery and would indeed record the lesson, but the control that prevents the disclosure is a role and policy defined in advance."
      }
    ],
    answer: "C",
    sourceNotes: [
      {
        claim: "Incident response team roles and the data handling policy are part of the incident response objective.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D5-021",
    domain: 5,
    objectiveRef: "5.3",
    stem:
      "Service has been restored after an incident and the malware is gone. Which activity belongs to the final phase of the life cycle, and why does it matter?",
    options: [
      {
        key: "A",
        text: "Isolating the affected hosts, so the problem cannot return",
        explanation:
          "Incorrect. Isolation is containment, performed while the incident is live. By this point containment and eradication are complete."
      },
      {
        key: "B",
        text: "Restoring from backup, to bring the service back",
        explanation:
          "Incorrect. Restoration is part of recovery, which the question states has already happened."
      },
      {
        key: "C",
        text: "Writing the detection rule that first alerted the team",
        explanation:
          "Incorrect in its sequence. Building detections is preparation. The review may ask for a new rule, but the existing one was written before the incident."
      },
      {
        key: "D",
        text: "A post-incident review that records what happened, what was slow or missing, and feeds concrete improvements back into preparation",
        explanation:
          "Correct. Post-incident activity closes the loop: without the review the organisation pays for the incident twice, once in damage and again by repeating it. Its output is changes to plans, controls, detections and training."
      }
    ],
    answer: "D",
    sourceNotes: [
      {
        claim: "Post-incident activity is the final phase of the incident response life cycle and feeds preparation.",
        url: "https://csrc.nist.gov/publications",
        label: "NIST Computer Security Resource Center (incident handling guidance)",
        freshness: "current"
      }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D5-022",
    domain: 5,
    objectiveRef: "5.3",
    stem:
      "A burst water main floods a data centre overnight. There is no attacker and no malicious activity, but two services are offline and must be brought up at the alternate site. Which plan governs the response?",
    options: [
      {
        key: "A",
        text: "The disaster recovery plan, because the task is restoring technology services after a disruptive event",
        explanation:
          "Correct. Disaster recovery covers the restoration of IT services after disruption, whatever the cause. Nothing adversarial happened, so there is no incident to investigate, contain or eradicate."
      },
      {
        key: "B",
        text: "The incident response plan, because any unplanned outage is a security incident",
        explanation:
          "Incorrect. An incident involves an actual or suspected compromise of confidentiality, integrity or availability through a security event. A burst pipe is an operational disaster, not an attack."
      },
      {
        key: "C",
        text: "The incident response plan, because evidence must be collected for the insurer",
        explanation:
          "Incorrect. Documentation for an insurance claim is a business process. It does not turn a plumbing failure into a security incident or invoke the response team."
      },
      {
        key: "D",
        text: "The business impact analysis, because it lists the affected services",
        explanation:
          "Incorrect. The business impact analysis is an input that tells you which services matter most and how fast they must return. It is not the plan you execute."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Distinguishing incident response from business continuity and disaster recovery is part of the Domain 5 objective.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D5-023",
    domain: 5,
    objectiveRef: "5.3",
    stem:
      "A phishing message harvests a finance clerk's credentials and the account is used to change a supplier's bank details. No system is down and every service is running normally. Which plan is activated?",
    options: [
      {
        key: "A",
        text: "The business continuity plan, because payments are a mission-essential function",
        explanation:
          "Incorrect. Continuity planning is for keeping essential functions running when something stops them. Payments are still running; the problem is that they are running on tampered data."
      },
      {
        key: "B",
        text: "The incident response plan, because a security event has compromised an account and the integrity of supplier data",
        explanation:
          "Correct. There is a confirmed compromise to detect, analyse, contain, eradicate and review, even with no outage at all. Incident response is about the compromise; continuity and recovery are about availability."
      },
      {
        key: "C",
        text: "The disaster recovery plan, because the supplier record must be restored from backup",
        explanation:
          "Incorrect in its reasoning. Restoring one record may be part of the recovery step inside the incident, but disaster recovery governs restoring disrupted technology services, and nothing is disrupted."
      },
      {
        key: "D",
        text: "No plan, because the loss is financial rather than technical",
        explanation:
          "Incorrect. A credential compromise and unauthorised change is squarely an incident, and the financial consequence is one of the reasons it must be reported quickly rather than handled quietly."
      }
    ],
    answer: "B",
    sourceNotes: [
      {
        claim: "An incident is an event that actually or potentially compromises confidentiality, integrity or availability.",
        url: "https://csrc.nist.gov/glossary",
        label: "NIST CSRC glossary",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D5-024",
    domain: 5,
    objectiveRef: "5.3",
    stem:
      "Which statement correctly separates incident response, business continuity and disaster recovery?",
    options: [
      {
        key: "A",
        text: "They are three names for the same plan, used in different industries",
        explanation:
          "Incorrect. They have different triggers, different owners and different success measures, which is exactly why the outline asks you to distinguish them."
      },
      {
        key: "B",
        text: "Incident response handles outages, business continuity handles attacks, and disaster recovery handles audits",
        explanation:
          "Incorrect on all three counts. Incident response handles compromises rather than outages in general, continuity handles keeping the business running, and recovery is not an audit activity."
      },
      {
        key: "C",
        text: "Incident response deals with a security compromise; business continuity keeps essential functions running during disruption; disaster recovery restores technology services after it",
        explanation:
          "Correct. Response asks what happened and how we stop it, continuity asks how the business keeps working meanwhile, and recovery asks how the systems come back. A serious incident can invoke all three at once."
      },
      {
        key: "D",
        text: "Disaster recovery always runs first, then business continuity, then incident response",
        explanation:
          "Incorrect. There is no fixed order across the three. Which of them runs, and when, depends on whether there is a compromise, a loss of function, or both."
      }
    ],
    answer: "C",
    sourceNotes: [
      {
        claim: "Business continuity and disaster recovery sit in the governance domain; incident response is Domain 5.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D5-025",
    domain: 5,
    objectiveRef: "5.3",
    stem:
      "Ransomware encrypts a manufacturer's order system. The plant switches to paper order forms, responders investigate the intrusion, and the platform team rebuilds the servers from backup. How should the three activities be labelled?",
    options: [
      {
        key: "A",
        text: "All three are incident response, because they were triggered by the ransomware",
        explanation:
          "Incorrect. A shared trigger does not merge the disciplines. Taking orders on paper is not an investigative or containment action."
      },
      {
        key: "B",
        text: "The paper forms are disaster recovery and the rebuild is business continuity",
        explanation:
          "Incorrect: the two are swapped. A manual workaround keeps the function running, which is continuity; rebuilding the technology is recovery."
      },
      {
        key: "C",
        text: "Only the investigation counts, because the other two are ordinary operations",
        explanation:
          "Incorrect. Both the workaround and the rebuild are planned responses with their own objectives, owners and targets, and the recovery is measured against the agreed recovery time objective."
      },
      {
        key: "D",
        text: "The paper forms are business continuity, the rebuild is disaster recovery, and the investigation and containment are incident response",
        explanation:
          "Correct. Continuity keeps the mission-essential function going by another means, recovery restores the technology within its recovery objectives, and response handles the compromise itself. In a serious incident they run in parallel under one coordinating structure."
      }
    ],
    answer: "D",
    sourceNotes: [
      {
        claim: "Distinguishing incident response from business continuity and disaster recovery is part of the Domain 5 objective.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D5-026",
    domain: 5,
    objectiveRef: "5.4",
    stem:
      "An application server runs an operating system whose vendor support ended last year, so no further security fixes will be issued. The application cannot be moved for six months. What does asset life cycle management require?",
    options: [
      {
        key: "A",
        text: "Nothing, because the system has not been breached",
        explanation:
          "Incorrect. End of life means newly discovered flaws will never be fixed, so exposure only grows. Waiting for a breach is the absence of a decision, not an acceptable one."
      },
      {
        key: "B",
        text: "A documented end-of-life decision: a replacement date, compensating controls such as isolation and tighter monitoring until then, and formal acceptance of the residual risk by the owner",
        explanation:
          "Correct. The life cycle ends with planned retirement or replacement. Where that cannot happen immediately, the exposure is reduced by compensating controls and the remaining risk is accepted explicitly by someone with the authority to accept it."
      },
      {
        key: "C",
        text: "Reclassifying the data on the server to a lower sensitivity tier",
        explanation:
          "Incorrect. Lowering the label does not lower the real sensitivity of the data; it only weakens the handling rules that protect it."
      },
      {
        key: "D",
        text: "Running a penetration test to prove the server is still safe",
        explanation:
          "Incorrect. A test reports the state on the day it ran, and an unpatchable system becomes vulnerable again with the next disclosure. Testing informs the decision; it does not substitute for it."
      }
    ],
    answer: "B",
    sourceNotes: [
      {
        claim: "Asset protection covers the asset life cycle, including end-of-life software and devices.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D5-027",
    domain: 5,
    objectiveRef: "5.4",
    stem:
      "How do configuration management and change management differ?",
    options: [
      {
        key: "A",
        text: "Configuration management applies to hardware and change management applies to software",
        explanation:
          "Incorrect. Both apply to anything under control, hardware, software, cloud resources and documentation alike. The split is not by asset type."
      },
      {
        key: "B",
        text: "Change management records the approved settings and configuration management approves alterations to them",
        explanation:
          "Incorrect: the two definitions are swapped. Recording the settings is configuration management; approving alterations is change management."
      },
      {
        key: "C",
        text: "Configuration management establishes and maintains the known, documented state of systems; change management is the process by which any alteration to that state is requested, assessed, approved and recorded",
        explanation:
          "Correct. One keeps the truth about how things are set up, the other controls how that truth is allowed to change. Together they are why an unexplained configuration difference is an investigable finding."
      },
      {
        key: "D",
        text: "They are the same process, renamed in cloud environments",
        explanation:
          "Incorrect. They are complementary but distinct, and both exist in cloud environments, where configuration drift is detected by comparison with a defined baseline."
      }
    ],
    answer: "C",
    sourceNotes: [
      {
        claim: "Configuration management and change management are named in the Domain 5 asset protection objective.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D5-028",
    domain: 5,
    objectiveRef: "5.4",
    stem:
      "A batch of new network switches is installed straight out of the box, keeping the vendor's factory settings. Which control was skipped?",
    options: [
      {
        key: "A",
        text: "Applying a secure baseline: changing default credentials, disabling unneeded services and recording the hardened configuration",
        explanation:
          "Correct. Factory defaults are published and are among the first things an attacker tries. A documented baseline states the hardened state every device of that type must reach before it goes into service."
      },
      {
        key: "B",
        text: "Classifying the switches according to the data that crosses them",
        explanation:
          "Incorrect. Classification applies to data, and knowing how sensitive the traffic is would not change a default password."
      },
      {
        key: "C",
        text: "Sanitizing the switches before installation",
        explanation:
          "Incorrect. Sanitization removes data from media that is leaving service. These devices are entering service."
      },
      {
        key: "D",
        text: "Masking the management interface addresses",
        explanation:
          "Incorrect. Masking is a data handling technique for sensitive field values, not a way to harden a device, and an obscured address is not an access control."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Documented baselines and secure defaults are part of the Domain 5 asset protection objective.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D5-029",
    domain: 5,
    objectiveRef: "5.4",
    stem:
      "A vendor releases a fix for a flaw that is being actively exploited on the internet, affecting an internet-facing system. The normal patch cycle runs monthly. What should happen?",
    options: [
      {
        key: "A",
        text: "Wait for the monthly window, because the change process must be followed consistently",
        explanation:
          "Incorrect. Consistency is not the goal; controlled change is. A mature process already contains a faster route for exactly this situation."
      },
      {
        key: "B",
        text: "Apply the patch directly to production without any record, because speed matters most",
        explanation:
          "Incorrect. Undocumented production changes break the configuration baseline and leave nobody able to explain or reverse what was done."
      },
      {
        key: "C",
        text: "Remove the system from the internet permanently instead of patching it",
        explanation:
          "Incorrect as a general answer. Taking a service offline may be a legitimate temporary containment measure, but it does not fix the flaw and usually stops the business function the system exists for."
      },
      {
        key: "D",
        text: "Raise an emergency change: brief testing where feasible, documented approval, a rollback plan, then prompt deployment and an updated baseline",
        explanation:
          "Correct. Emergency change paths exist so an actively exploited flaw can be fixed in hours rather than weeks while retaining approval, a way back and an accurate record of the resulting configuration."
      }
    ],
    answer: "D",
    sourceNotes: [
      {
        claim: "Patching and change management are both named in the Domain 5 asset protection objective.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D5-030",
    domain: 5,
    objectiveRef: "5.5",
    stem:
      "During an exercise, the attacking testers and the defenders sit together, share each technique as it is attempted and tune detections on the spot. What is this arrangement called?",
    options: [
      {
        key: "A",
        text: "Red teaming",
        explanation:
          "Incorrect. A red team attacks, usually without telling the defenders, to test how the organisation copes with a realistic adversary."
      },
      {
        key: "B",
        text: "Purple teaming",
        explanation:
          "Correct. Purple teaming deliberately collapses the gap between attack and defence so that every technique attempted immediately improves detection and response. It trades surprise for learning speed."
      },
      {
        key: "C",
        text: "Blue teaming",
        explanation:
          "Incorrect. The blue team is the defensive side: monitoring, detection and response. Here the blue team is one of the two parties in the room, not the arrangement itself."
      },
      {
        key: "D",
        text: "A tabletop exercise",
        explanation:
          "Incorrect. A tabletop is a discussion-based walkthrough of a scenario with no techniques actually executed against systems."
      }
    ],
    answer: "B",
    sourceNotes: [
      {
        claim: "Security readiness testing in Domain 5 covers red, blue and purple teaming.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D5-031",
    domain: 5,
    objectiveRef: "5.5",
    stem:
      "A manager asks why the quarterly vulnerability scan is not enough and why a penetration test is also commissioned. What is the strongest answer?",
    options: [
      {
        key: "A",
        text: "A penetration test covers more hosts than a scan",
        explanation:
          "Incorrect. Scanning usually covers far more of the estate; a test is deliberately scoped and deeper rather than broader."
      },
      {
        key: "B",
        text: "A scan requires permission while a penetration test does not",
        explanation:
          "Incorrect, and backwards in spirit. Testing without written authorisation is unlawful; a penetration test needs a signed scope and rules of engagement more than a scan does."
      },
      {
        key: "C",
        text: "A scan identifies and reports known weaknesses, while a test attempts to exploit and chain them to show what an attacker could actually reach",
        explanation:
          "Correct. The scan answers what might be wrong, the test answers what that would really cost you. Chaining several individually modest findings into real access is the thing a scanner cannot demonstrate."
      },
      {
        key: "D",
        text: "A penetration test removes the need to patch the findings a scan produced",
        explanation:
          "Incorrect. Neither activity fixes anything. Both produce findings that still have to be remediated and verified."
      }
    ],
    answer: "C",
    sourceNotes: [
      {
        claim: "Application testing in Domain 5 includes vulnerability scanning alongside other test types.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D5-032",
    domain: 5,
    objectiveRef: "5.5",
    stem:
      "A team reviews an application's source code with an automated tool before the build, and separately exercises the running application through its web interface. Which pair of techniques is that?",
    options: [
      {
        key: "A",
        text: "Threat modeling, then a tabletop exercise",
        explanation:
          "Incorrect. Threat modeling is a design-time analysis of what could go wrong, and a tabletop is a discussion exercise. Neither involves tools examining code or a live application."
      },
      {
        key: "B",
        text: "Red teaming, then blue teaming",
        explanation:
          "Incorrect. Those terms describe adversarial and defensive roles in a readiness exercise, not analysis of one application's code and behaviour."
      },
      {
        key: "C",
        text: "Dynamic analysis, then static analysis",
        explanation:
          "Incorrect: the order is reversed. Reading the code without running it is the static technique; exercising the running application is the dynamic one."
      },
      {
        key: "D",
        text: "Static analysis, then dynamic analysis",
        explanation:
          "Correct. Static analysis inspects code without executing it and can point at the exact line, while dynamic analysis tests the running application and finds the runtime and configuration faults the code alone does not reveal. They are complementary."
      }
    ],
    answer: "D",
    sourceNotes: [
      {
        claim: "Application testing in Domain 5 covers static analysis, dynamic analysis and threat modeling.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D5-033",
    domain: 5,
    objectiveRef: "5.5",
    stem:
      "A team designing a new payments feature maps out who might attack it, what they would target and which controls would stop them, before any code is written. What is this?",
    options: [
      {
        key: "A",
        text: "Threat modeling, which finds design weaknesses at the cheapest point to fix them",
        explanation:
          "Correct. Threat modeling is a structured look at a design: what is being protected, who would want it, how they would come at it and what prevents them. Design flaws found here cost a conversation rather than a rebuild."
      },
      {
        key: "B",
        text: "A vulnerability scan of the planned environment",
        explanation:
          "Incorrect. A scan needs something deployed to examine, and it reports known weaknesses in what exists rather than flaws in a design."
      },
      {
        key: "C",
        text: "Dynamic analysis of the feature",
        explanation:
          "Incorrect. Dynamic analysis requires a running application. Nothing has been built yet."
      },
      {
        key: "D",
        text: "A physical penetration test of the payments area",
        explanation:
          "Incorrect. Physical testing probes the premises and the people in them, not the design of a software feature."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Threat modeling is named under application testing in the Domain 5 security testing objective.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D5-034",
    domain: 5,
    objectiveRef: "5.5",
    stem:
      "With written authorisation, a tester arrives carrying boxes, says they are the lift engineer, follows a staff member through a badge-controlled door and reaches the server room unchallenged. What was tested?",
    options: [
      {
        key: "A",
        text: "The badge reader's firmware",
        explanation:
          "Incorrect. The reader was never attacked. It worked exactly as designed for the employee who opened the door."
      },
      {
        key: "B",
        text: "The organisation's vulnerability management process",
        explanation:
          "Incorrect. Vulnerability management finds and fixes technical weaknesses in systems. No system weakness was involved here."
      },
      {
        key: "C",
        text: "Physical penetration testing, exercising impersonation and tailgating against people and premises",
        explanation:
          "Correct. The target is the human and physical layer: whether staff challenge an unknown visitor, whether tailgating through a controlled door is tolerated, and whether escorts and visitor records are enforced. Written authorisation is what separates this from a crime."
      },
      {
        key: "D",
        text: "Static analysis of the access control system",
        explanation:
          "Incorrect. Static analysis inspects source code without executing it, which has nothing to do with walking through a door behind somebody."
      }
    ],
    answer: "C",
    sourceNotes: [
      {
        claim: "Physical penetration testing in Domain 5 covers phishing, tailgating and impersonation.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },

  /* --- Manager's answer drill: BEST / MOST / FIRST ------------------------
   * Several options in each of these items are technically defensible. The reasoningRule field
   * names the rung of the ordering ladder on exam.html that decides between them. */
  {
    id: "D5-035",
    domain: 5,
    objectiveRef: "5.3",
    stem:
      "An analyst confirms that a web server has been compromised. The organisation has an incident response plan naming an incident response lead. What should the analyst do FIRST?",
    options: [
      {
        key: "A",
        text: "Notify the incident response lead so the plan is formally activated.",
        explanation:
          "Correct. The analyst has confirmed an incident, and the plan already says who decides what happens next, who talks to the business, and who contacts the regulator. Activating it is one message and it puts every subsequent action on an authorised footing."
      },
      {
        key: "B",
        text: "Power the server down to stop any further damage.",
        explanation:
          "Incorrect. Shutting down destroys memory, live connections and running processes, which is often the only evidence of how the attacker got in and where else they went. If containment is urgent, isolate the server from the network instead and keep it running."
      },
      {
        key: "C",
        text: "Start collecting a forensic image of the disk.",
        explanation:
          "Incorrect as the first action. Evidence collection is part of the detection and analysis phase and has to happen, but it takes hours and should be done under the plan's direction, with the handling and chain-of-custody rules the plan sets."
      },
      {
        key: "D",
        text: "Email the business owner to warn them the service may need to be taken offline.",
        explanation:
          "Incorrect. Communications during an incident run through the channels and the people the plan names, for consistency and for legal reasons. Informal warnings to individual stakeholders fragment the response before it has started."
      }
    ],
    answer: "A",
    reasoningRule:
      "Activate the authorised process. Once an incident is confirmed, the plan and the person it names decide the sequence, so notifying them outranks unilateral technical action \u2014 and never power off when you can isolate.",
    sourceNotes: [
      {
        claim: "The incident response plan defines roles and the phases of preparation, detection, containment, eradication and recovery.",
        url: "https://csrc.nist.gov/publications",
        label: "NIST Computer Security Resource Center",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D5-036",
    domain: 5,
    objectiveRef: "5.3",
    stem:
      "During a confirmed intrusion, a systems administrator offers to rebuild the affected server immediately so the business can keep trading. Which response is BEST?",
    options: [
      {
        key: "A",
        text: "Hold the rebuild until containment and evidence collection are complete, and bring the business need to the incident lead.",
        explanation:
          "Correct. The administrator's motive is sound and the sequence is wrong. Rebuilding destroys the evidence that tells you how the attacker got in, so the same hole is rebuilt with the server. The business need is real and belongs to the incident lead, who can authorise a temporary service elsewhere."
      },
      {
        key: "B",
        text: "Let the rebuild proceed, because restoring service is the priority during an incident.",
        explanation:
          "Incorrect. Recovery is the third phase for a reason: a server rebuilt before the root cause is known is usually recompromised within days, and the investigation can no longer explain what was taken or notify the right people."
      },
      {
        key: "C",
        text: "Let the rebuild proceed but keep a copy of the server's log files first.",
        explanation:
          "Incorrect, though it is the closest wrong answer. Logs on a compromised host may have been altered or cleared by the attacker, and they omit memory, running processes and file system artefacts. Partial evidence collected outside the plan is not a substitute for the sequence."
      },
      {
        key: "D",
        text: "Refuse the rebuild and tell the administrator the business will have to wait.",
        explanation:
          "Incorrect. Holding the rebuild is right; ending the conversation there is not. Someone must own the business impact, which means routing it to the incident lead rather than leaving the trading problem unanswered by whoever happens to be on the call."
      }
    ],
    answer: "A",
    reasoningRule:
      "Containment and analysis before eradication and recovery, with the business impact escalated rather than absorbed. A technically correct action in the wrong phase is still the wrong action.",
    sourceNotes: [
      {
        claim: "The response life cycle runs preparation, detection and analysis, containment, eradication and recovery, then post-incident activity.",
        url: "https://csrc.nist.gov/publications",
        label: "NIST Computer Security Resource Center",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "stretch"
  },
  {
    id: "D5-037",
    domain: 5,
    objectiveRef: "5.1",
    stem:
      "An employee finds an unlabelled USB drive in the car park and brings it to the service desk. What should the service desk do FIRST?",
    options: [
      {
        key: "A",
        text: "Hand it to the security team unopened, as the data handling policy requires.",
        explanation:
          "Correct. An unknown device is a potential attack delivered by hand, and it may also hold somebody's classified data. The policy already says where found media goes, and handing it over is the authorised action that keeps both possibilities intact for someone equipped to deal with them."
      },
      {
        key: "B",
        text: "Plug it into an isolated workstation to see whose it is.",
        explanation:
          "Incorrect, and the most popular wrong answer. Dropping prepared media where staff will find it is a standard physical social-engineering test, and an isolated workstation still gets compromised, can still be reached by the payload, and does not stay isolated for long."
      },
      {
        key: "C",
        text: "Dispose of it through the secure destruction process.",
        explanation:
          "Incorrect. Destroying it loses the evidence of a possible targeted attack and any chance of returning genuinely lost data to its owner. Sanitization and destruction are what happens to media at end of life, under decision, not to media that has just arrived unexplained."
      },
      {
        key: "D",
        text: "Keep it in the lost property drawer in case somebody claims it.",
        explanation:
          "Incorrect. It treats a possible attack vector and a possible data breach as a lost umbrella, with no classification, no owner and no record, and it leaves the drive available for the next person to plug in."
      }
    ],
    answer: "A",
    reasoningRule:
      "Follow the handling policy and escalate rather than investigating yourself. Unknown media is both a threat and possibly someone's protected data, so the safe move is to pass it intact to the people authorised to examine it.",
    sourceNotes: [
      {
        claim: "Data handling covers classification, labelling, handling rules, sanitization and destruction.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D5-038",
    domain: 5,
    objectiveRef: "5.2",
    stem:
      "A security information and event management platform raises four hundred alerts overnight and the analyst on shift can examine perhaps thirty. Which approach is BEST?",
    options: [
      {
        key: "A",
        text: "Triage the alerts against the documented prioritisation criteria and work the highest-priority ones first.",
        explanation:
          "Correct. Triage is the discipline for exactly this situation: the incident use cases and prioritisation criteria already say which combinations of asset value, credibility and potential impact come first, so the analyst spends the shift on the alerts most likely to matter and can show why."
      },
      {
        key: "B",
        text: "Work through the alerts newest first, so nothing recent is missed.",
        explanation:
          "Incorrect. Arrival time is not a measure of importance. Ordering by timestamp guarantees that a critical alert at 11pm is examined after ninety routine ones from 4am, and it cannot be defended afterwards."
      },
      {
        key: "C",
        text: "Raise every alert as an incident so none of them is left unreviewed.",
        explanation:
          "Incorrect. Declaring four hundred incidents consumes the response capability on noise and devalues the word, which means the genuine one is buried among them. Alert volume is managed by triage and by tuning, not by escalating everything."
      },
      {
        key: "D",
        text: "Suppress the alert rules producing the highest volume so the queue becomes manageable.",
        explanation:
          "Incorrect as an immediate response, though tuning noisy rules is a legitimate and necessary task. Suppressing a rule before anyone has triaged what it is reporting can silence the detection that mattered, and it is a change that needs review rather than a quick fix on shift."
      }
    ],
    answer: "A",
    reasoningRule:
      "Use the documented prioritisation rather than an ad hoc ordering. When volume exceeds capacity, the defensible answer is the process the organisation agreed in advance, not newest-first and not escalate-everything.",
    sourceNotes: [
      {
        claim: "Security operations covers logging, monitoring, SIEM and security event triage with prioritisation and correlation.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026", "scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D5-039",
    domain: 5,
    objectiveRef: "5.5",
    stem:
      "Midway through an authorised penetration test, the tester discovers a flaw that is already being exploited by someone else. What should the tester do FIRST?",
    options: [
      {
        key: "A",
        text: "Stop and notify the client's named contact immediately, as the rules of engagement require.",
        explanation:
          "Correct. The rules of engagement for any authorised test define the stop conditions and the escalation path, and finding an intrusion in progress is the clearest one there is. The client has an incident, not a test finding, and only they can activate their response."
      },
      {
        key: "B",
        text: "Continue the test and include the finding in the final report.",
        explanation:
          "Incorrect. A report delivered next week describes an attacker who had another week inside. Deferring notification of an active compromise to a deliverable is both operationally and ethically wrong."
      },
      {
        key: "C",
        text: "Close the vulnerability so the other attacker loses access.",
        explanation:
          "Incorrect. The tester is authorised to find weaknesses, not to change production systems, and an unannounced fix destroys evidence, may break the service, and interferes with an incident response the client has not yet begun."
      },
      {
        key: "D",
        text: "Collect evidence of the other attacker's activity to strengthen the finding.",
        explanation:
          "Incorrect as the first action. The client's own responders will need evidence, gathered under their plan and their chain-of-custody rules. Time spent collecting it first is time the client does not know they are compromised."
      }
    ],
    answer: "A",
    reasoningRule:
      "Escalate under the authorisation you were given. Testing authority is narrow and explicit, so when a test uncovers a live incident the correct action is the stop-and-notify condition the rules of engagement already define.",
    sourceNotes: [
      {
        claim: "Security testing covers readiness testing, application testing and physical penetration testing.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "stretch"
  }
]);
