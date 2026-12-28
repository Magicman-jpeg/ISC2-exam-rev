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
  },
  {
    id: "D1-004",
    domain: 1,
    objectiveRef: "1.1",
    stem: "An employee signs in to the payroll system with a password and a code from their phone, the system then checks that their job role may view salary records, and the record they open is written to an audit log. Which sequence names those three steps?",
    options: [
      { key: "A", text: "Authorization, authentication, accounting", explanation: "Incorrect. Authorization cannot come first: the system has to know who the user is before it can decide what that user may do." },
      { key: "B", text: "Authentication, accounting, authorization", explanation: "Incorrect. The order of the last two is reversed. The access decision is made before the action happens; the log entry describes the action afterwards." },
      { key: "C", text: "Accounting, authentication, authorization", explanation: "Incorrect. Accounting records actions that have already taken place, so it cannot precede the sign-in it is recording." },
      { key: "D", text: "Authentication, authorization, accounting", explanation: "Correct. Proving the identity is authentication, checking what that identity may do is authorization, and recording what it actually did is accounting. AAA always runs in that order." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Authentication, authorization and accounting are information assurance concepts in Domain 1.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-005",
    domain: 1,
    objectiveRef: "1.1",
    stem: "A contractor types their username into a login page and stops there, having entered nothing else. Which concept describes what has happened so far?",
    options: [
      { key: "A", text: "Authentication", explanation: "Incorrect. Authentication is the step that proves the claim, using something known, held or inherent. Nothing has been proven by typing a name." },
      { key: "B", text: "Identification", explanation: "Correct. Identification is the unproven claim of an identity. It is why a username alone grants nothing until a factor is supplied and verified." },
      { key: "C", text: "Authorization", explanation: "Incorrect. Authorization decides what a verified identity may do, so it happens after authentication succeeds." },
      { key: "D", text: "Non-repudiation", explanation: "Incorrect. Non-repudiation is the assurance that someone cannot deny an action, which needs strong proof of identity and a protected record of the action." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Identification precedes authentication, authorization and accounting.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-006",
    domain: 1,
    objectiveRef: "1.1",
    stem: "An auditor recalculates the hash of an approved year-end spreadsheet and gets a different value from the one recorded at approval. The file opens normally and everyone who needs it can reach it. Which part of the CIA triad has failed?",
    options: [
      { key: "A", text: "Availability", explanation: "Incorrect. Availability is about authorised users reaching the information when needed, and the scenario says they can." },
      { key: "B", text: "Confidentiality", explanation: "Incorrect. Nothing indicates the file was disclosed to anyone unauthorised; the problem is the content, not the audience." },
      { key: "C", text: "Integrity", explanation: "Correct. A changed hash means the content has changed since approval. Integrity is the assurance that data is accurate and altered only by authorised action, and a hash is how that change is detected." },
      { key: "D", text: "Privacy", explanation: "Incorrect. Privacy concerns the rights of people whose personal data is held. A year-end spreadsheet changing value is an accuracy problem, not a personal data one." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "A hash detects unauthorised change, which is the integrity property of the triad.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D1-007",
    domain: 1,
    objectiveRef: "1.1",
    stem: "A flood of junk traffic makes a university's enrolment portal unreachable for six hours during enrolment week. No data is read, changed or stolen. Which part of the CIA triad has failed?",
    options: [
      { key: "A", text: "Confidentiality", explanation: "Incorrect. Confidentiality fails when information reaches someone not authorised to see it, and the scenario states nothing was read." },
      { key: "B", text: "Integrity", explanation: "Incorrect. Integrity fails when data is altered without authorisation, and the scenario states nothing was changed." },
      { key: "C", text: "Non-repudiation", explanation: "Incorrect. Non-repudiation concerns proving who performed an action so they cannot deny it, which is unrelated to a service being unreachable." },
      { key: "D", text: "Availability", explanation: "Correct. Authorised students could not reach a service they were entitled to use, at the time they needed it. That is exactly what availability means, and it is why denial-of-service attacks are worth defending against even though they steal nothing." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Availability means authorised users can reach systems and data when they are entitled to.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D1-008",
    domain: 1,
    objectiveRef: "1.1",
    stem: "A company wants to be able to prove, months later, that a particular manager approved a specific purchase order electronically. Which measure most directly supports that?",
    options: [
      { key: "A", text: "Encrypting the purchase order while it travels across the network", explanation: "Incorrect. Encryption in transit protects confidentiality between the two endpoints. It says nothing about who approved the order." },
      { key: "B", text: "A digital signature created with a private key only that manager holds", explanation: "Correct. A digital signature ties the approval to a key only one person controls and breaks if the document is altered, which is what makes a later denial implausible. That is non-repudiation." },
      { key: "C", text: "Approving through a shared departmental account used by all managers", explanation: "Incorrect. A shared account is the classic destroyer of non-repudiation: the log can prove only that somebody in the department approved it." },
      { key: "D", text: "Backing up the purchase order system every night", explanation: "Incorrect. Backups support availability and recovery. A preserved copy of an unsigned approval still cannot prove who gave it." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Non-repudiation is assurance that an actor cannot deny an action, supported by proof of origin.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D1-009",
    domain: 1,
    objectiveRef: "1.1",
    stem: "A retailer encrypts its marketing database, restricts access to three staff and logs every query. It also collects each customer's date of birth, household income and religion, which it has never used, and keeps the records forever. Which statement is most accurate?",
    options: [
      { key: "A", text: "Confidentiality is well handled but privacy is not, because data is collected beyond any stated purpose and kept indefinitely", explanation: "Correct. Privacy constrains what you may collect, why, and for how long, as well as who sees it. Perfectly protecting data you had no business collecting is still a privacy failure." },
      { key: "B", text: "Both confidentiality and privacy are satisfied, because the data is encrypted and access-controlled", explanation: "Incorrect. Encryption and access control address confidentiality only. They do not create a purpose for the collection or a limit on retention." },
      { key: "C", text: "Privacy is satisfied but confidentiality is not, because three staff is too many", explanation: "Incorrect. This has it backwards, and a small set of named, logged users is a reasonable confidentiality posture rather than a failure." },
      { key: "D", text: "Neither matters, because the customers agreed to the terms and conditions when they registered", explanation: "Incorrect. A blanket consent does not make unlimited collection and indefinite retention appropriate, and sensitive categories such as religion attract stronger expectations rather than weaker ones." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Privacy concerns what personal data may be collected and retained, not only who can read it.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D1-010",
    domain: 1,
    objectiveRef: "1.1",
    stem: "Which option best describes personally identifiable information (PII)?",
    options: [
      { key: "A", text: "Any information a company considers commercially sensitive", explanation: "Incorrect. That describes confidential business information. It may well need protecting, but it is not personal data unless it identifies a person." },
      { key: "B", text: "Only government-issued identifiers such as a passport or national insurance number", explanation: "Incorrect. Those are examples of PII, not the definition. Restricting the term to official identifiers leaves out most of the personal data an organisation holds." },
      { key: "C", text: "Information that identifies a specific person on its own or when combined with other data held", explanation: "Correct. The combination clause matters: a postcode and a birth date identify nobody alone but can single out one person together, which is why PII is judged in context rather than field by field." },
      { key: "D", text: "Any data stored about customers, since customers are people", explanation: "Incorrect. Aggregate or properly anonymised customer data that cannot be traced back to an individual is not PII, which is the whole point of anonymising it." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "PII identifies an individual directly or when linked with other available information.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-011",
    domain: 1,
    objectiveRef: "1.1",
    stem: "To tighten confidentiality, a hospital proposes that every access to a patient record must first be approved by a duty manager. The emergency department objects. What is the strongest security argument against the proposal as written?",
    options: [
      { key: "A", text: "It would reduce integrity, because manual approval introduces transcription errors", explanation: "Incorrect. Nothing is being retyped; the approval gates reading rather than changing the record, so integrity is not the property at stake." },
      { key: "B", text: "It would weaken availability for clinicians who need the record immediately, so the balance between the triad properties has been lost", explanation: "Correct. The three properties trade off against each other, and a control that protects confidentiality by delaying urgent care is a poor bargain. The usual resolution is emergency access that is granted immediately and reviewed afterwards." },
      { key: "C", text: "It would remove accountability, because the duty manager becomes responsible instead of the clinician", explanation: "Incorrect. Logs would still record both the requester and the approver, so accountability is arguably increased rather than removed." },
      { key: "D", text: "It is unnecessary, because confidentiality in healthcare is covered by law rather than by controls", explanation: "Incorrect. Legal obligations are a reason for controls, not a substitute for them, so this does not argue against the proposal on security grounds." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Confidentiality, integrity and availability are balanced against one another, not maximised individually.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D1-012",
    domain: 1,
    objectiveRef: "1.1",
    stem: "A developer pastes a table of live customer names, addresses and order values into a free public AI chatbot to get a summary. The chatbot is not breached and nothing is deleted. How should this be classified?",
    options: [
      { key: "A", text: "Nothing of concern, because the data was not lost and no attacker was involved", explanation: "Incorrect. Loss of control over information is the harm, and it does not require an attacker. The data is now held by a third party under terms the organisation never agreed." },
      { key: "B", text: "An availability incident, because the data now exists in two places", explanation: "Incorrect. Availability concerns authorised users being able to reach data. Duplicating it elsewhere does not impair that." },
      { key: "C", text: "A confidentiality incident, because customer data left the organisation's control and went to a third party with no agreement covering it", explanation: "Correct. Treat a public AI assistant as someone else's computer: once the data is submitted, retention, use for training and onward access are governed by the provider, not by your policy." },
      { key: "D", text: "An integrity incident, because the AI summary may contain mistakes", explanation: "Incorrect. An inaccurate summary is a separate quality problem and would not change the customer records themselves. The disclosure happened the moment the data was submitted." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Keeping data confidential when it is placed into AI tools is part of the 2026 information assurance objective.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["new-in-2026", "ai", "scenario"],
    difficulty: "core"
  },
  {
    id: "D1-013",
    domain: 1,
    objectiveRef: "1.1",
    stem: "Staff across several teams have started using assorted public AI assistants for work tasks. Which response is most likely to protect confidentiality in practice?",
    options: [
      { key: "A", text: "Block every AI site at the firewall and say nothing further", explanation: "Incorrect. A prohibition with no sanctioned alternative moves the activity to personal phones and home laptops, where there is no visibility at all. The exposure gets worse, not better." },
      { key: "B", text: "Encrypt all company laptops so AI tools cannot read local files", explanation: "Incorrect. Full-disk encryption protects a lost or stolen device. It does nothing about text a logged-in user chooses to type or paste into a website." },
      { key: "C", text: "Rely on each employee's judgement about which data is sensitive", explanation: "Incorrect. Judgement varies, pressure is real and nobody knows the retention terms of a free service. Without a written rule the organisation has no standard to enforce." },
      { key: "D", text: "Approve a specific tool with a contract covering data handling, publish what may and may not be entered, and train staff on the rule", explanation: "Correct. It gives people a usable route that keeps data inside an agreement, makes the boundary explicit, and is enforceable. Governance that offers a sanctioned path is the version staff actually follow." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "AI topics appear across the CC domains in the 2026 update, including safe handling of data in AI tools.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["new-in-2026", "ai", "scenario"],
    difficulty: "core"
  },
  {
    id: "D1-014",
    domain: 1,
    objectiveRef: "1.1",
    stem: "Four practices are in place on a server. Which one most weakens the organisation's ability to attribute an action to a person?",
    options: [
      { key: "A", text: "All five administrators sign in with the same root account", explanation: "Correct. Accounting can only record the account that acted, so a shared account reduces every entry to somebody in the team. Individual accounts are the prerequisite for attribution and therefore for non-repudiation." },
      { key: "B", text: "Logs are forwarded to a separate server that administrators cannot edit", explanation: "Incorrect. That strengthens attribution, because it stops someone covering their tracks by rewriting the record of what they did." },
      { key: "C", text: "Administrators must use multi-factor authentication", explanation: "Incorrect. Stronger authentication makes the identity in the log more trustworthy, which supports attribution rather than weakening it." },
      { key: "D", text: "The server's clock is synchronised with a network time source", explanation: "Incorrect. Accurate, consistent timestamps are what let events from different systems be lined up, so this also helps." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Accounting records what an identity did, which requires individual rather than shared accounts.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D1-015",
    domain: 1,
    objectiveRef: "1.2",
    stem: "A web server is missing a security update that the vendor released two months ago. In risk management terms, the missing update is an example of what?",
    options: [
      { key: "A", text: "A threat", explanation: "Incorrect. A threat is something that could cause harm, such as the criminal group that wants to exploit the flaw. The gap in the server is what they would use, not the thing itself." },
      { key: "B", text: "A vulnerability", explanation: "Correct. A vulnerability is a weakness that a threat could exploit. Patch status is the textbook example, which is why unpatched critical systems make such a useful risk indicator." },
      { key: "C", text: "An impact", explanation: "Incorrect. Impact is the size of the harm if the exploitation succeeds, measured in money, downtime or other consequences." },
      { key: "D", text: "A risk appetite", explanation: "Incorrect. Risk appetite is how much risk leadership is willing to take overall. It is a decision about tolerance for exposure, not a technical weakness." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Domain 1 covers assets, threats, vulnerabilities, likelihood and impact.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-016",
    domain: 1,
    objectiveRef: "1.2",
    stem: "A criminal group that encrypts an organisation's files and demands payment to release them is best described as which element of risk?",
    options: [
      { key: "A", text: "A vulnerability", explanation: "Incorrect. A vulnerability is the weakness the group would take advantage of, such as an exposed remote access service or an employee who clicks a link." },
      { key: "B", text: "A residual risk", explanation: "Incorrect. Residual risk is the exposure that remains after controls have been applied. It describes a level of risk, not an actor." },
      { key: "C", text: "A threat", explanation: "Correct. A threat is any actor or circumstance with the potential to harm an asset, and this is a deliberate threat with a named motivation. The group behind it is the threat actor." },
      { key: "D", text: "An asset", explanation: "Incorrect. The asset is the thing of value being protected, which here is the data and the systems that hold it." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Threats are circumstances or actors with potential to harm an asset.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-017",
    domain: 1,
    objectiveRef: "1.2",
    stem: "Which statement best describes how risk is judged in practice?",
    options: [
      { key: "A", text: "By counting how many vulnerabilities a system has", explanation: "Incorrect. A count treats every weakness as equal. A weakness no threat is interested in, on a system of no value, produces very little risk." },
      { key: "B", text: "By the cost of the control needed to remove it", explanation: "Incorrect. Control cost is an input to the treatment decision, after the risk has been assessed. Assessment comes first, otherwise expensive-to-fix risks look bigger than they are." },
      { key: "C", text: "By how recently the threat appeared in the news", explanation: "Incorrect. Prominence drives attention rather than exposure. A risk assessment exists precisely to replace that instinct with a consistent ranking." },
      { key: "D", text: "By combining how likely an event is with how much harm it would do", explanation: "Correct. Likelihood combined with impact is the standard judgement, which is why a rare catastrophe and a frequent nuisance can rank similarly and why both get ranked at all." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Risk assessment weighs likelihood against impact to rank exposures.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-018",
    domain: 1,
    objectiveRef: "1.2",
    stem: "A clinic calculates that each hour its booking system is offline costs about 8,000 in lost appointments and overtime. Which element of risk has it quantified?",
    options: [
      { key: "A", text: "Likelihood", explanation: "Incorrect. Likelihood is how probable the outage is, which would be expressed as a frequency or a probability rather than a cost." },
      { key: "B", text: "Vulnerability", explanation: "Incorrect. The vulnerability is the weakness that allows the outage, such as a single power feed or an unsupported server." },
      { key: "C", text: "Risk tolerance", explanation: "Incorrect. Tolerance is the amount of variation the clinic will accept before acting, for example an agreement that more than two hours of downtime triggers escalation." },
      { key: "D", text: "Impact", explanation: "Correct. Impact is the size of the harm if the event occurs, and expressing it per hour is what later lets the business set a recovery time objective it can defend." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Impact measures the harm an event would cause to an asset or function.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D1-019",
    domain: 1,
    objectiveRef: "1.2",
    stem: "A team with no loss history meets for an afternoon and places each risk in a low, medium or high band on a grid, based on the experience of the people in the room. Which kind of assessment is that?",
    options: [
      { key: "A", text: "Qualitative", explanation: "Correct. Qualitative assessment ranks risk with descriptive bands and informed judgement. It is quick, needs no loss data and is usually the first pass an organisation can actually complete." },
      { key: "B", text: "Quantitative", explanation: "Incorrect. A quantitative assessment attaches monetary values and expected frequencies, which this team does not have." },
      { key: "C", text: "A business impact analysis", explanation: "Incorrect. A BIA is a continuity exercise that ranks business functions by the cost of their loss over time and sets recovery targets. It is related but narrower." },
      { key: "D", text: "An audit", explanation: "Incorrect. An audit independently tests whether controls exist and work as described. It does not rank future exposure." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Domain 1 covers risk assessment carried out qualitatively and quantitatively.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-020",
    domain: 1,
    objectiveRef: "1.2",
    stem: "An insurer estimates that a particular loss would cost 40,000 each time it happened and that it should be expected roughly twice a year, giving 80,000 of expected loss per year. What has the insurer produced, and what is it most useful for?",
    options: [
      { key: "A", text: "A qualitative assessment, useful for ranking risks quickly when no data exists", explanation: "Incorrect. Numbers for loss size and frequency are the defining feature of a quantitative assessment; qualitative work uses descriptive bands instead." },
      { key: "B", text: "A quantitative assessment, useful for comparing the exposure directly with the cost of a control", explanation: "Correct. Expressing exposure in money per year puts it in the same units as the proposed control, which is what lets someone say the 25,000 control is worth buying and the 150,000 one is not." },
      { key: "C", text: "A risk appetite statement, useful for telling staff which risks to escalate", explanation: "Incorrect. An appetite statement expresses how much risk leadership is willing to take. It is a position, not a calculation." },
      { key: "D", text: "A control baseline, useful for configuring systems consistently", explanation: "Incorrect. A baseline is a minimum agreed configuration. It has nothing to do with estimating losses." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Quantitative risk assessment expresses exposure in monetary terms and expected frequency.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D1-021",
    domain: 1,
    objectiveRef: "1.2",
    stem: "After review, a company records in its risk register that a low-impact risk will be carried as it stands, with the finance director named as the person who signed that decision. Which treatment is this?",
    options: [
      { key: "A", text: "Risk mitigation", explanation: "Incorrect. Mitigation means adding controls to lower likelihood or impact, and nothing is being added here." },
      { key: "B", text: "Risk transfer", explanation: "Incorrect. Transfer shifts the financial consequence to another party, typically by insurance or contract." },
      { key: "C", text: "Risk acceptance", explanation: "Correct. Acceptance is a deliberate, documented decision to carry the exposure, taken by someone with the authority to carry it. The signature is what separates acceptance from simply ignoring the risk." },
      { key: "D", text: "Risk avoidance", explanation: "Incorrect. Avoidance means not undertaking the activity, so the exposure never arises at all." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Risk can be accepted, avoided, mitigated or transferred and shared.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-022",
    domain: 1,
    objectiveRef: "1.2",
    stem: "A firm moves its customer records to a cloud provider and buys cyber insurance. A regulator later asks who is answerable for protecting those records. What is the correct answer?",
    options: [
      { key: "A", text: "The cloud provider, because it now operates the systems", explanation: "Incorrect. The provider is responsible for what its contract and the shared responsibility model say it operates, but the obligation to protect the records does not move with the servers." },
      { key: "B", text: "The insurer, because the risk has been transferred to it", explanation: "Incorrect. Insurance transfers financial consequence, not duty. A payout does not satisfy a regulator or a customer." },
      { key: "C", text: "Nobody, because risk has been both transferred and outsourced", explanation: "Incorrect. Risk treatment never leaves an exposure unowned; if it appears to, the register is wrong." },
      { key: "D", text: "The firm, because accountability stays with the organisation even when the work and the financial consequence are shared", explanation: "Correct. Transfer and outsourcing move activity and money, never accountability. That is why third-party risk management, contract terms and provider assurance exist as controls in their own right." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Transferring or outsourcing a risk does not transfer accountability for the outcome.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D1-023",
    domain: 1,
    objectiveRef: "1.2",
    stem: "After a wave of attempts to log in with passwords stolen from other websites, a retailer keeps its customer accounts but makes multi-factor authentication mandatory. Which treatment has it chosen?",
    options: [
      { key: "A", text: "Risk transfer", explanation: "Incorrect. Nothing has been moved to another party; the retailer still bears the consequences of a compromised account." },
      { key: "B", text: "Risk avoidance", explanation: "Incorrect. Avoidance would mean no longer offering customer accounts, which the retailer has not done." },
      { key: "C", text: "Risk acceptance", explanation: "Incorrect. Acceptance means carrying the exposure without further treatment, and a new mandatory control is further treatment." },
      { key: "D", text: "Risk mitigation", explanation: "Correct. The activity continues and a control is added that lowers the likelihood of the attack succeeding. Reducing likelihood or impact while keeping the activity is mitigation." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Mitigation reduces likelihood or impact while the activity continues.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D1-024",
    domain: 1,
    objectiveRef: "1.2",
    stem: "A board states that the company will take moderate risks to enter new markets but will take essentially no risk with patient safety data. Which concept is the board expressing?",
    options: [
      { key: "A", text: "Risk tolerance", explanation: "Incorrect, though it is close. Tolerance is the measurable variation accepted on a specific risk, such as a threshold that triggers escalation. This statement is broader and sets direction." },
      { key: "B", text: "Risk avoidance", explanation: "Incorrect. Avoidance is a treatment applied to a specific risk. A general statement of willingness is not itself a treatment." },
      { key: "C", text: "Residual risk", explanation: "Incorrect. Residual risk is what remains after controls are applied, which is measured rather than declared." },
      { key: "D", text: "Risk appetite", explanation: "Correct. Appetite is the amount and type of risk leadership is willing to take in pursuit of objectives, and it legitimately differs by category. It is set at board level and is what policy and tolerance thresholds are derived from." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Risk appetite and risk tolerance are distinct concepts within the Domain 1 risk objective.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-025",
    domain: 1,
    objectiveRef: "1.2",
    stem: "A standard states that critical patches are applied within 14 days and that if any critical patch is still outstanding after 20 days it must be escalated to the head of IT. What does the 20-day figure represent?",
    options: [
      { key: "A", text: "The risk appetite, because it states how much risk the organisation will take", explanation: "Incorrect. Appetite is the broad, strategic willingness to take risk. A specific escalation point is far narrower than that." },
      { key: "B", text: "The impact, because late patching causes harm", explanation: "Incorrect. Impact is the magnitude of harm if exploitation occurs, which is not what a number of days measures." },
      { key: "C", text: "The threshold at which the organisation's risk tolerance is exceeded and action is required", explanation: "Correct. Tolerance is the acceptable variation around a target before someone must act, and agreeing the trigger in advance is what stops it being argued about during a crisis." },
      { key: "D", text: "The maximum tolerable downtime for the patched system", explanation: "Incorrect. Maximum tolerable downtime is a continuity figure for how long a function can be unavailable, unrelated to patch timeliness." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Risk tolerance is the acceptable variation on a specific risk before action is required.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D1-026",
    domain: 1,
    objectiveRef: "1.2",
    stem: "A company applies every control it can justify to a risk and some exposure still remains. What is that remaining exposure called, and what should happen to it?",
    options: [
      { key: "A", text: "Inherent risk, which must be removed before the system goes live", explanation: "Incorrect. Inherent risk is the level before controls are applied, and no amount of control removes risk entirely, so an absolute bar would stop every system going live." },
      { key: "B", text: "Residual risk, which should be recorded and formally accepted by an authorised owner", explanation: "Correct. Residual risk is what is left after treatment. Writing it down and having someone with the authority accept it turns an unspoken gap into a decision the organisation can defend." },
      { key: "C", text: "Residual risk, which should be transferred to the insurer automatically", explanation: "Incorrect in its second half. The term is right, but transfer is one treatment option that has to be chosen and purchased, not a default destination." },
      { key: "D", text: "Secondary risk, which only auditors are responsible for tracking", explanation: "Incorrect. Auditors test and report; they never own the risk. The risk owner in the business owns it." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Residual risk is what remains after controls and must be accepted by an authorised owner.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-027",
    domain: 1,
    objectiveRef: "1.2",
    stem: "A lender is about to launch an AI model that recommends credit limits to its staff. Which step matters most from a risk management point of view before go-live?",
    options: [
      { key: "A", text: "Publish the model's accuracy figure on the company intranet", explanation: "Incorrect. An accuracy number with no owner, no threshold and no decision attached is a statistic, not a risk control." },
      { key: "B", text: "Rely on the vendor's assurance that the model has been tested", explanation: "Incorrect. Vendor assurance is an input to due diligence, not a substitute for the lender's own assessment, and accountability for the lending decision stays with the lender." },
      { key: "C", text: "Enter the model in the risk register with a named owner, and define what happens when its output is wrong and who reviews it before action", explanation: "Correct. An AI system is a new asset introducing familiar risk, so it gets the familiar treatment: identified, owned, assessed, with human review and a defined failure path. That is also what makes accountability answerable afterwards." },
      { key: "D", text: "Prohibit the model until regulators publish AI-specific rules", explanation: "Incorrect. That is avoidance by default rather than a decision, and waiting for a rule that may be years away forgoes the benefit without assessing the actual risk." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Risk introduced by the use of AI is named in the 2026 Domain 1 risk management objective.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["new-in-2026", "ai", "scenario"],
    difficulty: "stretch"
  },
  {
    id: "D1-028",
    domain: 1,
    objectiveRef: "1.3",
    stem: "An organisation runs mandatory annual security training and requires new staff to pass a background check. Which type of control are these?",
    options: [
      { key: "A", text: "Technical controls", explanation: "Incorrect. Technical controls are implemented in hardware or software, such as firewalls, encryption or access control lists. Training and screening are neither." },
      { key: "B", text: "Administrative controls", explanation: "Correct. Administrative, sometimes called managerial, controls operate through people and process: policy, training, screening, access reviews and separation of duties." },
      { key: "C", text: "Physical controls", explanation: "Incorrect. Physical controls act in the real world, such as locks, fences, guards and badge readers." },
      { key: "D", text: "Compensating controls", explanation: "Incorrect. Compensating is a control function describing a stand-in for an infeasible control, not a type. Training and screening are deployed on their own merits." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Control types are technical, administrative and physical.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-029",
    domain: 1,
    objectiveRef: "1.3",
    stem: "Full-disk encryption on company laptops is best classified as which type and function of control?",
    options: [
      { key: "A", text: "Physical and detective", explanation: "Incorrect on both counts. Encryption is software, not a barrier in the physical world, and it does not notice or report anything." },
      { key: "B", text: "Administrative and deterrent", explanation: "Incorrect. The policy requiring encryption is administrative, but the encryption itself is implemented in software, and it does not work by discouraging a would-be thief." },
      { key: "C", text: "Technical and preventive", explanation: "Correct. It is implemented in software, which makes it technical, and it stops data being read from a lost or stolen device, which makes it preventive." },
      { key: "D", text: "Technical and corrective", explanation: "Incorrect in its second half. The type is right, but a corrective control restores operation after an event, such as a restore from backup. Encryption acts before anything happens." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Control type and control function are assessed separately in Domain 1.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-030",
    domain: 1,
    objectiveRef: "1.3",
    stem: "A data centre installs concrete bollards in front of its entrance so a vehicle cannot be driven into the lobby. How is this control classified?",
    options: [
      { key: "A", text: "Physical and preventive", explanation: "Correct. It is a barrier in the physical world and it stops the event rather than detecting or recording it, so it is physical in type and preventive in function." },
      { key: "B", text: "Physical and detective", explanation: "Incorrect in its second half. A bollard does not report anything; a camera watching the same entrance would be the detective control." },
      { key: "C", text: "Technical and preventive", explanation: "Incorrect in its first half. Nothing here is implemented in hardware or software, so it is not a technical control." },
      { key: "D", text: "Administrative and deterrent", explanation: "Incorrect. A policy forbidding vehicles near the entrance would be administrative and deterrent; the concrete that makes it impossible is neither." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Physical controls include barriers, locks, fences and similar real-world safeguards.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-031",
    domain: 1,
    objectiveRef: "1.3",
    stem: "Which of these is acting as a preventive control?",
    options: [
      { key: "A", text: "A weekly report of failed login attempts", explanation: "Incorrect. A report tells you something happened after the fact, which is the detective function." },
      { key: "B", text: "A sign warning that the premises are monitored", explanation: "Incorrect. A sign works by discouraging an attempt, which is the deterrent function. It blocks nothing physically." },
      { key: "C", text: "Restoring a file server from last night's backup", explanation: "Incorrect. Restoring is corrective: it puts things right after an event rather than stopping the event." },
      { key: "D", text: "A firewall rule that denies inbound database connections from the internet", explanation: "Correct. The rule stops the unwanted connection from being made at all, which is the definition of preventive." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Control functions include preventive, detective, corrective, deterrent and compensating.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-032",
    domain: 1,
    objectiveRef: "1.3",
    stem: "An analyst reviews authentication logs each morning and investigates any account with an unusual pattern of access. Which control function is that?",
    options: [
      { key: "A", text: "Preventive", explanation: "Incorrect. Reviewing yesterday's logs cannot stop yesterday's event. Blocking the access at the time would have been preventive." },
      { key: "B", text: "Deterrent", explanation: "Incorrect, with one caveat: if staff know reviews happen, there is a deterrent side effect, but the function of the review itself is to find things." },
      { key: "C", text: "Compensating", explanation: "Incorrect. A compensating control substitutes for a control that cannot be implemented. Nothing in the scenario says a control was infeasible." },
      { key: "D", text: "Detective", explanation: "Correct. Detective controls identify that something has happened or is happening. Log review, intrusion detection and audit all sit here, and they are the reason an organisation knows about an incident at all." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Detective controls identify that an event has occurred or is occurring.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-033",
    domain: 1,
    objectiveRef: "1.3",
    stem: "Following a ransomware outbreak, a company rebuilds the affected servers, restores the data from offline backups and applies the patch that closed the entry point. Which control function do these actions perform?",
    options: [
      { key: "A", text: "Preventive", explanation: "Incorrect, with a nuance worth noting: the patch will prevent the next attempt through that route, but in the context of this incident the action is recovery, which is corrective." },
      { key: "B", text: "Detective", explanation: "Incorrect. Detection is what told them the outbreak was happening; these actions are the response to that detection." },
      { key: "C", text: "Deterrent", explanation: "Incorrect. A deterrent discourages an attacker from trying. Work done after a successful attack does not discourage that attack." },
      { key: "D", text: "Corrective", explanation: "Correct. Corrective controls act after an event to restore normal operation and close the gap that allowed it. Rebuilding, restoring and patching are the standard examples." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Corrective controls restore systems and operations after an incident.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D1-034",
    domain: 1,
    objectiveRef: "1.3",
    stem: "A warehouse posts clear signage at its perimeter stating that the site is patrolled and that intruders will be prosecuted. Which control function is the signage mainly performing?",
    options: [
      { key: "A", text: "Detective", explanation: "Incorrect. The sign cannot observe or report anything; the patrol it advertises is what detects." },
      { key: "B", text: "Deterrent", explanation: "Correct. A deterrent works on a person's decision to attempt the act, by making the attempt look costly or likely to fail. Signage, visible cameras and published sanctions all work this way." },
      { key: "C", text: "Corrective", explanation: "Incorrect. Nothing is being restored or put right; no event has occurred." },
      { key: "D", text: "Compensating", explanation: "Incorrect. Signage is not standing in for an infeasible control; it is a cheap control chosen on its own merits." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Deterrent controls discourage an attacker from attempting an action.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-035",
    domain: 1,
    objectiveRef: "1.3",
    stem: "A vendor application cannot support multi-factor authentication. The organisation restricts access to it so that it can only be reached from a hardened jump host that requires MFA and records every session. What is this arrangement?",
    options: [
      { key: "A", text: "A corrective control, because it fixes the application's weakness", explanation: "Incorrect. Nothing about the application has been fixed, and corrective controls act after an incident to restore operation." },
      { key: "B", text: "A deterrent control, because attackers will look for easier targets", explanation: "Incorrect. The arrangement raises the difficulty technically rather than relying on discouraging anyone, and the attacker may never know it exists." },
      { key: "C", text: "A compensating control, because the required protection is achieved by another route when the intended control cannot be applied", explanation: "Correct. That is the definition. The required outcome, strong authentication in front of the application, is delivered by the jump host instead, and the session recording provides the accountability the application cannot." },
      { key: "D", text: "An administrative control, because a policy mandates the jump host", explanation: "Incorrect. The policy is administrative, but the question asks about the arrangement itself, and the question of function still needs answering." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "A compensating control provides comparable protection when the intended control is not feasible.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D1-036",
    domain: 1,
    objectiveRef: "1.3",
    stem: "A prominently mounted camera at a building entrance is signposted and also records footage that security staff review after an incident. Which pair of functions does it serve?",
    options: [
      { key: "A", text: "Preventive and corrective", explanation: "Incorrect. A camera physically prevents nothing, and it does not restore anything after an event." },
      { key: "B", text: "Deterrent and detective", explanation: "Correct. Because it is visible and signposted it discourages the attempt, and because it records and is reviewed it identifies what happened. The same device can serve more than one function, which is why exam scenarios describe how a control is used rather than naming the equipment." },
      { key: "C", text: "Detective and compensating", explanation: "Incorrect in its second half. Nothing suggests the camera substitutes for an infeasible control; it is doing its own job." },
      { key: "D", text: "Deterrent only, because the recording is not examined in real time", explanation: "Incorrect. Detection does not have to be immediate. Reviewed footage still identifies that an event occurred, which is detective." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "One control can serve several functions depending on how it is deployed and used.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D1-037",
    domain: 1,
    objectiveRef: "1.3",
    stem: "A small business protects its entire network with one well-configured firewall and nothing else. What is the most important weakness of that design?",
    options: [
      { key: "A", text: "Firewalls are administrative controls, so a technical control is still needed", explanation: "Incorrect. A firewall is a technical control. The classification is wrong, and classification is not the design problem here anyway." },
      { key: "B", text: "The business should replace the firewall with intrusion detection instead", explanation: "Incorrect. Swapping a preventive control for a detective one leaves it just as unlayered, and now nothing blocks the traffic." },
      { key: "C", text: "Firewalls cannot be audited, so there is no accountability", explanation: "Incorrect. Firewall rules and logs are routinely reviewed and audited, so this is simply untrue." },
      { key: "D", text: "A single control means one failure, misconfiguration or bypass exposes everything, because there is no defence in depth", explanation: "Correct. Layering independent controls is what makes any single failure survivable. The quality of the one control is not the issue; its loneliness is." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Defence in depth layers independent controls so one failure does not expose the asset.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D1-038",
    domain: 1,
    objectiveRef: "1.4",
    stem: "Which canon comes first in the ISC2 Code of Ethics?",
    options: [
      { key: "A", text: "Provide diligent and competent service to principals", explanation: "Incorrect. This is the third canon. Service to your employer or client is a real duty but it is subordinate to the two canons above it." },
      { key: "B", text: "Protect society, the common good, necessary public trust and confidence, and the infrastructure", explanation: "Correct. It is the first canon, and the order is what resolves conflicts: when duty to the public collides with duty to a client, the public comes first." },
      { key: "C", text: "Advance and protect the profession", explanation: "Incorrect. This is the fourth and last canon." },
      { key: "D", text: "Act honourably, honestly, justly, responsibly and legally", explanation: "Incorrect. This is the second canon, immediately after protection of society." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "ISC2 publishes four Code of Ethics canons, beginning with protection of society and the infrastructure.", url: "https://www.isc2.org/Ethics", label: "ISC2 Code of Ethics", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-039",
    domain: 1,
    objectiveRef: "1.4",
    stem: "A certified practitioner finds a flaw in a client's public website that is exposing other customers' data. The client instructs them to say nothing and to leave the flaw unfixed for two quarters because of a product launch. What should the practitioner do?",
    options: [
      { key: "A", text: "Comply, because the client is the principal and the practitioner owes them diligent service", explanation: "Incorrect. Service to principals is canon three, and it does not override the protection of society and public trust in canon one when members of the public are being exposed." },
      { key: "B", text: "Publish the details immediately so that affected customers can protect themselves", explanation: "Incorrect. Immediate public disclosure of an unfixed flaw increases the exposure it is meant to address and bypasses the escalation the practitioner has not yet attempted." },
      { key: "C", text: "Keep the finding confidential while pressing for a prompt fix and escalating inside the client organisation, refusing to misrepresent the position", explanation: "Correct. It honours confidentiality to the client while putting the public first, as the canon order requires, and it keeps the practitioner honest. Escalation inside the organisation is the proportionate next step before anything more drastic." },
      { key: "D", text: "Resign quietly and take no further action", explanation: "Incorrect. Walking away leaves the public exposed and nobody informed, so it satisfies neither the first nor the second canon." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "The canons are applied in order, so duty to society precedes duty to principals.", url: "https://www.isc2.org/Ethics", label: "ISC2 Code of Ethics", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D1-040",
    domain: 1,
    objectiveRef: "1.4",
    stem: "Which action most directly breaches the canon requiring a practitioner to act honourably, honestly, justly, responsibly and legally?",
    options: [
      { key: "A", text: "Signing a report stating that testing was performed when it was not", explanation: "Correct. Certifying work that was never done is dishonest on its face, and it also misleads everyone who relies on the report, which is why it breaches this canon directly." },
      { key: "B", text: "Disagreeing publicly with another practitioner's technical conclusion", explanation: "Incorrect. Honest professional disagreement, argued on the evidence, is normal and breaches nothing." },
      { key: "C", text: "Declining work that falls outside your competence", explanation: "Incorrect. Turning down work you are not competent to do is exactly what the code expects, since competent service is itself a duty." },
      { key: "D", text: "Reporting a security flaw to the vendor rather than to the press", explanation: "Incorrect. Responsible disclosure to the party able to fix the problem is good practice, not a breach." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "The second canon requires acting honourably, honestly, justly, responsibly and legally.", url: "https://www.isc2.org/Ethics", label: "ISC2 Code of Ethics", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-041",
    domain: 1,
    objectiveRef: "1.4",
    stem: "A practitioner mentors newcomers, states their qualifications accurately and discourages colleagues from claiming certifications they do not hold. Which canon are these behaviours most closely aligned with?",
    options: [
      { key: "A", text: "Protect society, the common good and the infrastructure", explanation: "Incorrect. That canon concerns public safety and trust in the systems people depend on, which is broader than professional conduct among practitioners." },
      { key: "B", text: "Provide diligent and competent service to principals", explanation: "Incorrect. That canon is about the quality of work delivered to an employer or client." },
      { key: "C", text: "Advance and protect the profession", explanation: "Correct. Mentoring, accurate representation of credentials and challenging misrepresentation all maintain the standing and credibility of the profession, which is the fourth canon." },
      { key: "D", text: "Act honourably, honestly, justly, responsibly and legally", explanation: "Incorrect, although honesty overlaps here. The distinguishing theme in the scenario is the health of the profession rather than the practitioner's own conduct in a transaction." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "The fourth canon is to advance and protect the profession.", url: "https://www.isc2.org/Ethics", label: "ISC2 Code of Ethics", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-042",
    domain: 1,
    objectiveRef: "1.4",
    stem: "A document states that all laptops must use AES-256 full-disk encryption, managed by the approved encryption product, with recovery keys escrowed in the IT key store. Which kind of document is this?",
    options: [
      { key: "A", text: "A policy", explanation: "Incorrect. A policy states intent at a high level, such as that company data on portable devices must be protected against loss or theft. It avoids naming products and settings so it does not need rewriting when they change." },
      { key: "B", text: "A regulation", explanation: "Incorrect. A regulation is issued by a government agency or regulator under the authority of a law. This is an internal document." },
      { key: "C", text: "A guideline", explanation: "Incorrect. A guideline is advisory. The word must, plus a named algorithm, makes this mandatory." },
      { key: "D", text: "A standard", explanation: "Correct. A standard is the mandatory specification of how the policy is met, naming specific technologies, algorithms, versions or settings. Algorithm and product names are the giveaway." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Domain 1 distinguishes policies, procedures, standards, regulations and laws.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-043",
    domain: 1,
    objectiveRef: "1.4",
    stem: "The IT team keeps a numbered list of steps that must be followed, in order, to revoke the access of an employee who has left: disable the account, revoke tokens, collect the laptop, transfer the mailbox, record completion. What is this document?",
    options: [
      { key: "A", text: "A procedure", explanation: "Correct. A procedure gives step-by-step instructions so a task is performed consistently by whoever picks it up. Ordered, concrete steps are the signature." },
      { key: "B", text: "A policy", explanation: "Incorrect. A policy would state that access must be removed promptly when employment ends and who is accountable, without listing the steps." },
      { key: "C", text: "A standard", explanation: "Incorrect. A standard specifies what must be used or achieved, for example that revocation completes within four hours. It is not a sequence of tasks." },
      { key: "D", text: "A baseline", explanation: "Incorrect. A baseline is the minimum agreed configuration or protection level a system must meet, not a list of actions for a person to perform." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Procedures provide step-by-step instructions implementing a policy or standard.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-044",
    domain: 1,
    objectiveRef: "1.4",
    stem: "Which statement correctly distinguishes a law from a regulation?",
    options: [
      { key: "A", text: "A law applies to companies and a regulation applies only to individuals", explanation: "Incorrect. Both can bind organisations and individuals; the audience is not what separates them." },
      { key: "B", text: "A law is enacted by a legislature, while a regulation is issued by an agency or regulator under the authority of a law, and both are binding", explanation: "Correct. The difference is the source and the mechanism, not the force. A firm can be penalised for breaching either, which is why both constrain internal policy." },
      { key: "C", text: "A regulation is advisory guidance that an organisation may choose to adopt", explanation: "Incorrect. That describes a guideline or a voluntary framework. Regulations are mandatory for the organisations in scope." },
      { key: "D", text: "A law applies internationally and a regulation applies only within one company", explanation: "Incorrect. Laws are generally bounded by jurisdiction, and a rule applying only inside one company is a policy." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Laws come from legislatures; regulations are issued by agencies under statutory authority.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-045",
    domain: 1,
    objectiveRef: "1.4",
    stem: "A security team publishes a document recommending that developers prefer a particular logging library, while noting that other libraries are acceptable if they meet the logging standard. What is that document?",
    options: [
      { key: "A", text: "A standard, because it names a specific library", explanation: "Incorrect. Naming a technology is typical of a standard, but a standard is mandatory. This document explicitly allows alternatives." },
      { key: "B", text: "A procedure, because it tells developers what to use", explanation: "Incorrect. A procedure is an ordered set of steps for performing a task, not a recommendation about tooling." },
      { key: "C", text: "A guideline, because it recommends good practice without making it mandatory", explanation: "Correct. Guidelines are advisory and leave room for judgement, which is exactly what the escape clause signals." },
      { key: "D", text: "A policy, because it is published by the security team", explanation: "Incorrect. Who publishes a document does not determine its kind, and a policy is a mandatory statement of intent approved by leadership." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Guidelines are recommended, non-mandatory practice, unlike policies and standards.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-046",
    domain: 1,
    objectiveRef: "1.4",
    stem: "Before signing with a payroll provider, a company reviews the provider's security certifications, interviews its security lead, checks its breach history and tests its stated backup claims. What is the company exercising?",
    options: [
      { key: "A", text: "Due care", explanation: "Incorrect, and this is the pairing most often confused. Due care is taking the reasonable protective action; the investigation that informs it is the other half of the pair." },
      { key: "B", text: "Separation of duties", explanation: "Incorrect. Separation of duties splits a sensitive task between people so no single person can complete it alone. It is unrelated to supplier assessment." },
      { key: "C", text: "Risk transfer", explanation: "Incorrect. Transfer would be moving the financial consequence to another party, for example through insurance or an indemnity clause." },
      { key: "D", text: "Due diligence", explanation: "Correct. Due diligence is the investigation, verification and ongoing monitoring that informs a decision. A useful hook: diligence is finding out, care is doing something about it." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Domain 1 distinguishes due care from due diligence.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D1-047",
    domain: 1,
    objectiveRef: "1.4",
    stem: "Acting on what it learned about a supplier, the same company writes encryption and breach-notification clauses into the contract, assigns an owner to review the supplier annually, and acts on the first review's findings. Which concept does this illustrate?",
    options: [
      { key: "A", text: "Due diligence, because the annual review gathers information", explanation: "Incorrect, though there is diligence inside it. The defining act here is taking protective steps, not gathering the information that justified them." },
      { key: "B", text: "Risk avoidance, because the clauses remove the risk", explanation: "Incorrect. Contract clauses do not remove the exposure; avoidance would mean not using the supplier at all." },
      { key: "C", text: "Due care, because the organisation is taking the reasonable protective steps a prudent organisation would take and following through on them", explanation: "Correct. Due care is acting responsibly on what you know, and the follow-through matters: care that stops at signature is paperwork rather than protection." },
      { key: "D", text: "Compliance, because the contract is a legal document", explanation: "Incorrect. Compliance is demonstrating that external obligations are met. A privately negotiated clause is a control the company chose." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Due care is taking reasonable protective action; due diligence is the investigation that informs it.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D1-048",
    domain: 1,
    objectiveRef: "1.4",
    stem: "A sales team wants to start using an AI note-taker that joins client calls, transcribes them and stores summaries with the vendor. Which step should governance take first?",
    options: [
      { key: "A", text: "Decide and document whether the tool is approved, what client data may go into it, who is accountable, and how participant consent is obtained", explanation: "Correct. Approval, permitted data, accountability and consent are governance decisions that have to exist before the first call is recorded, because recording a client without consent cannot be undone afterwards." },
      { key: "B", text: "Let the sales team trial it and review the arrangement at the end of the quarter", explanation: "Incorrect. A quarter of recorded client conversations would already be held by a third party under terms nobody read, so the review would arrive long after the decision really mattered." },
      { key: "C", text: "Ask the vendor to confirm that the tool is secure", explanation: "Incorrect. A vendor statement is one input to due diligence. It settles neither what data may be entered nor who is accountable for the outcome." },
      { key: "D", text: "Ban all recording tools permanently", explanation: "Incorrect. A blanket ban with no assessment forgoes the benefit without weighing the risk, and bans without a sanctioned alternative tend to push the activity out of sight." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Privacy and AI governance are named in the 2026 Domain 1 governance and ethics objective.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["new-in-2026", "ai", "scenario"],
    difficulty: "stretch"
  },

  /* --- Manager's answer drill: BEST / MOST / FIRST ------------------------
   * Several options in each of these items are technically defensible. The reasoningRule field
   * names the rung of the ordering ladder on exam.html that decides between them. */
  {
    id: "D1-049",
    domain: 1,
    objectiveRef: "1.4",
    stem:
      "While tidying a shared project folder, an analyst finds a spreadsheet containing the live passwords for three service accounts. What should the analyst do FIRST?",
    options: [
      {
        key: "A",
        text: "Report the exposure through the organisation's defined reporting process.",
        explanation:
          "Correct. The analyst found something they do not own. Reporting it starts the authorised process, puts the decision with the people accountable for those accounts, and creates the record that anything done next depends on. It also takes seconds, so it costs nothing to do first."
      },
      {
        key: "B",
        text: "Delete the spreadsheet so nobody else can read it.",
        explanation:
          "Incorrect. Deleting it destroys the evidence of how long the file was there and who opened it, and does nothing about copies, backups or the passwords themselves, which are still valid. Acting unilaterally on someone else's asset is the improvisation the process exists to prevent."
      },
      {
        key: "C",
        text: "Change the three passwords immediately.",
        explanation:
          "Incorrect, and tempting because it is the real fix. The analyst is probably not authorised to rotate those credentials, and changing a service account password without warning breaks whatever depends on it. The rotation does need to happen; it happens as part of the response, not instead of raising it."
      },
      {
        key: "D",
        text: "Message the colleague who owns the folder and ask them to sort it out.",
        explanation:
          "Incorrect. A private message keeps the incident inside an informal channel with no record, no timeline and no guarantee anyone acts. It may be a courteous second step; it is not the reporting step."
      }
    ],
    answer: "A",
    reasoningRule:
      "Authorised process and escalation outrank the technical fix. When the question describes something you found rather than something you own, reporting it beats fixing it yourself.",
    sourceNotes: [
      {
        claim: "The ISC2 Code of Ethics requires acting honourably and providing diligent service to principals.",
        url: "https://www.isc2.org/Ethics",
        label: "ISC2 Code of Ethics",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D1-050",
    domain: 1,
    objectiveRef: "1.2",
    stem:
      "A vulnerability scan flags a critical flaw on a payment server during the busiest trading hours of the year. The patch requires a reboot. Which action is BEST?",
    options: [
      {
        key: "A",
        text: "Raise the finding to the system owner with the risk and the options, so the treatment decision is theirs.",
        explanation:
          "Correct. Choosing between patching now, patching in a window, or compensating with another control is a risk treatment decision, and risk treatment belongs to the owner of the asset, not to whoever ran the scan. Presenting the risk and the options is the whole job here."
      },
      {
        key: "B",
        text: "Apply the patch at once, because the flaw is rated critical.",
        explanation:
          "Incorrect. A critical rating describes the vulnerability, not the business impact of a reboot during peak trading. Rebooting a payment server unannounced converts a possible loss of confidentiality into a certain loss of availability, and does it without authorisation."
      },
      {
        key: "C",
        text: "Take the server off the network until it can be patched safely.",
        explanation:
          "Incorrect. Isolation is a containment action for an incident in progress. Nothing here says the flaw is being exploited, so isolating the server causes the outage you were trying to avoid, with the same authorisation problem as patching."
      },
      {
        key: "D",
        text: "Record it as an accepted risk and close the finding.",
        explanation:
          "Incorrect. Acceptance is a legitimate treatment, but only the risk owner may accept it, only within the organisation's risk tolerance, and only with the acceptance documented. An analyst closing their own finding is not acceptance; it is the finding disappearing."
      }
    ],
    answer: "A",
    reasoningRule:
      "Policy over improvisation, and the decision sits with whoever is accountable. Risk treatment \u2014 accept, avoid, mitigate or transfer \u2014 is the asset owner's call, so the right first move is to put the decision in front of them.",
    sourceNotes: [
      {
        claim: "Risk treatment options are to accept, avoid, mitigate or transfer the risk.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D1-051",
    domain: 1,
    objectiveRef: "1.3",
    stem:
      "An analyst is halfway through collecting evidence from a compromised workstation in the server room when the building fire alarm sounds. What should the analyst do FIRST?",
    options: [
      {
        key: "A",
        text: "Leave the equipment and evacuate by the nearest route.",
        explanation:
          "Correct. Human life and safety sit above everything else in security, with no exceptions and no trade-offs. Evidence, availability and confidentiality are all recoverable; a person is not. Evacuating is also the documented procedure, so it is both the safe answer and the compliant one."
      },
      {
        key: "B",
        text: "Finish copying the volatile memory first, because it is lost once the machine powers down.",
        explanation:
          "Incorrect, and it is the trap. The reasoning about volatile evidence is correct and it does not matter. No evidence justifies staying in a building that may be on fire, and an answer that weighs an investigation against a person's safety is wrong however well argued."
      },
      {
        key: "C",
        text: "Shut the workstation down cleanly and lock the server room on the way out.",
        explanation:
          "Incorrect. It sounds responsible, but a clean shutdown and a locking routine add minutes inside the hazard for no safety benefit, and locking up can obstruct the fire service. Physical security controls are designed to fail open for life safety precisely so nobody has to make this choice."
      },
      {
        key: "D",
        text: "Call the security operations centre to report that evidence collection was interrupted.",
        explanation:
          "Incorrect. The notification matters and belongs after evacuation, from the assembly point. Making a phone call before leaving is simply standing in a hazard while talking about it."
      }
    ],
    answer: "A",
    reasoningRule:
      "Human life and safety come before every other consideration. When any option protects a person and another protects data, evidence or uptime, the person wins without further analysis.",
    sourceNotes: [
      {
        claim: "Physical controls and life safety are part of the security controls objective in Domain 1.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D1-052",
    domain: 1,
    objectiveRef: "1.4",
    stem:
      "A project is a day from launch when the manager asks an analyst to disable logging on the new service, just for the launch weekend, so the team can meet its performance target. Which response is BEST?",
    options: [
      {
        key: "A",
        text: "Decline the request as written and escalate it as a documented exception for the risk owner to decide.",
        explanation:
          "Correct. The analyst does not have to win the argument or refuse outright: the exception process exists exactly for a request that conflicts with policy but has a business reason. Escalating puts the decision with the person who can carry the risk, and documents it either way."
      },
      {
        key: "B",
        text: "Disable logging for the weekend and switch it back on afterwards, noting it in the handover.",
        explanation:
          "Incorrect. This is improvisation around a control at the moment attack surface is highest, and a note in a handover is not an authorisation. It also removes the only record of what happened during the window you most need a record of."
      },
      {
        key: "C",
        text: "Refuse, and say nothing further because the policy is clear.",
        explanation:
          "Incorrect. The refusal is right and stopping there is not. An unescalated refusal leaves a real performance problem unsolved, invites somebody less careful to do it anyway, and leaves no record that the request was ever made."
      },
      {
        key: "D",
        text: "Comply, because the manager is accountable for the service and it is their decision to make.",
        explanation:
          "Incorrect. Accountability for the service does not make an instruction compliant with policy, and the ISC2 canons oblige a member to act honourably and to protect society and the common good, which includes not quietly weakening a control because they were asked to."
      }
    ],
    answer: "A",
    reasoningRule:
      "Policy over improvisation, resolved through escalation. The right answer is almost never to quietly comply or to quietly refuse: it is to route the conflict to the authority that can accept the risk, in writing.",
    sourceNotes: [
      {
        claim: "The canons require protecting society, acting honourably, serving principals diligently and advancing the profession.",
        url: "https://www.isc2.org/Ethics",
        label: "ISC2 Code of Ethics",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "stretch"
  },
  {
    id: "D1-053",
    domain: 1,
    objectiveRef: "1.1",
    stem:
      "Staff have begun pasting extracts of customer contracts into a free public AI assistant to summarise them. Which action addresses the problem MOST directly?",
    options: [
      {
        key: "A",
        text: "Publish an acceptable-use rule for AI tools, train staff on it, and provide an approved tool that meets it.",
        explanation:
          "Correct. The behaviour is people solving a real problem with the only tool they had. A rule that says what may be put into which tool, training so people know it, and a sanctioned alternative so they are not choosing between the rule and their work, is what actually changes the behaviour."
      },
      {
        key: "B",
        text: "Block the assistant's website at the network firewall.",
        explanation:
          "Incorrect as the main answer, though it is a reasonable supporting control. A network block stops nothing from a phone or a home connection, and staff still need contracts summarised, so the usual result is that the same data goes into a different service you have not blocked yet."
      },
      {
        key: "C",
        text: "Discipline the staff who used it.",
        explanation:
          "Incorrect. Punishing people for breaking a rule that was never published is unjust and it teaches the rest of the organisation to hide what they are doing, which is the opposite of the reporting culture security depends on."
      },
      {
        key: "D",
        text: "Encrypt the contract repository so the files cannot be read without a key.",
        explanation:
          "Incorrect. Encryption at rest protects files from someone who should not have them. These are staff who are authorised to read the contracts and are copying the plaintext out, so the control never engages."
      }
    ],
    answer: "A",
    reasoningRule:
      "Policy, training and a sanctioned path outrank a technical block when the root cause is human behaviour. Ask what the person was trying to achieve: if the control leaves that need unmet, it will be worked around.",
    sourceNotes: [
      {
        claim: "AI material, including keeping data confidential when using AI tools, was added across the CC domains in 2026.",
        url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam",
        label: "ISC2 Insights, August 2026",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026", "ai", "scenario", "managers-answer"],
    difficulty: "core"
  }
]);
