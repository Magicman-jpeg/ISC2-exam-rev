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
    tags: ["new-in-2026", "scenario", "uncertain-numbering"],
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
  },
  {
    id: "D2-004",
    domain: 2,
    objectiveRef: "2.1",
    stem: "Why would an organisation adopt a published governance, risk and compliance framework instead of writing its own control set from scratch?",
    options: [
      { key: "A", text: "Because adopting a framework removes the need for internal policies", explanation: "Incorrect. A framework states control objectives; the organisation still has to express them as its own policies and standards and assign owners." },
      { key: "B", text: "Because a framework replaces the need for a risk assessment", explanation: "Incorrect. Frameworks are tailored using a risk assessment, which decides which controls matter for this organisation's size, sector and exposure." },
      { key: "C", text: "Because frameworks are legally binding and therefore guarantee compliance", explanation: "Incorrect. Frameworks are voluntary unless a contract or regulator requires one, and following a framework does not by itself prove compliance with any particular law." },
      { key: "D", text: "Because it provides a structured, externally recognised set of control objectives that can be tailored and mapped to several obligations at once", explanation: "Correct. Recognition matters when customers and auditors ask what you follow, and the mapping is what stops the same requirement being implemented separately for each regulator." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Planning GRC includes frameworks and supporting tools in the new governance domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D2-005",
    domain: 2,
    objectiveRef: "2.1",
    stem: "A company passes every control test in its annual compliance audit. Which conclusion is best supported?",
    options: [
      { key: "A", text: "The company is secure, because the controls were independently tested", explanation: "Incorrect. The audit tested a defined scope at a point in time against somebody else's minimum. Risks outside that scope are untouched by the result." },
      { key: "B", text: "The company no longer needs a risk programme, because compliance covers it", explanation: "Incorrect. Compliance addresses obligations that exist in rules; plenty of serious risks are named in no regulation at all." },
      { key: "C", text: "The company met the external requirements in scope on the date it was measured, which is a floor rather than proof of security", explanation: "Correct. Compliance is the minimum demonstrable standard, and treating it as the whole programme is how organisations end up compliant and breached in the same quarter." },
      { key: "D", text: "The audit result transfers responsibility for any future breach to the auditor", explanation: "Incorrect. Auditors test and report; accountability for the controls and for any breach stays with the organisation." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Compliance demonstrates that external obligations are met and is distinct from security outcomes.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D2-006",
    domain: 2,
    objectiveRef: "2.1",
    stem: "An engineering team cannot meet an encryption standard for one legacy system before the deadline. What is the correct governance route?",
    options: [
      { key: "A", text: "Raise a documented, time-limited exception, approved at the right level, with compensating measures and a review date", explanation: "Correct. An exception process turns an unmet requirement into a visible, owned and temporary decision, which is what lets leadership see the real control position instead of a tidy fiction." },
      { key: "B", text: "Quietly mark the system as compliant and fix it later", explanation: "Incorrect. That falsifies the control record, so the organisation loses sight of a real exposure and anyone relying on the record is misled." },
      { key: "C", text: "Rewrite the standard so that the legacy system becomes compliant", explanation: "Incorrect. Lowering the bar for everyone to accommodate one system weakens the whole estate; the exception mechanism exists so the standard can stay intact." },
      { key: "D", text: "Remove the system from the asset inventory until it is fixed", explanation: "Incorrect. An unrecorded asset is an unprotected and unmonitored one, which makes the position worse rather than better." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Governance planning covers how exceptions to policy are approved, owned and reviewed.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "stretch"
  },
  {
    id: "D2-007",
    domain: 2,
    objectiveRef: "2.1",
    stem: "A company proposes that its internal auditor should also maintain the risk register and own the remediation plan, to save headcount. What is the main objection?",
    options: [
      { key: "A", text: "Auditors are not qualified to understand risk registers", explanation: "Incorrect. Auditors routinely read and test registers; capability is not the problem." },
      { key: "B", text: "The register would then be updated too frequently", explanation: "Incorrect. A living register is a healthy one; update frequency is not the concern." },
      { key: "C", text: "It destroys independence, because the auditor would be testing and reporting on work they own", explanation: "Correct. Independent assurance only means something when the person testing has no stake in the result. Keeping risk owners, control owners and auditors separate is a structural control, not a staffing preference." },
      { key: "D", text: "Risk registers must by law be maintained by the finance department", explanation: "Incorrect. No general rule assigns the register to finance; ownership sits with the business areas that own the risks." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Independent audit requires separation from ownership of the controls being tested.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "stretch"
  },
  {
    id: "D2-008",
    domain: 2,
    objectiveRef: "2.1",
    stem: "Three separate obligations that apply to a company each require customer data to be encrypted at rest. What is the efficient GRC approach?",
    options: [
      { key: "A", text: "Implement three separate encryption solutions so each obligation has its own evidence", explanation: "Incorrect. Three implementations of the same requirement triple the cost and the failure modes while adding no protection." },
      { key: "B", text: "Satisfy only the strictest obligation and ignore the other two", explanation: "Incorrect. Meeting the strictest requirement will usually satisfy the others, but that has to be shown deliberately; ignoring them means nobody has checked whether they really are subsumed." },
      { key: "C", text: "Implement one control and map it to all three obligations, collecting the evidence once", explanation: "Correct. Control mapping is the core of GRC bookkeeping: implement once, evidence once, demonstrate to each obligation separately. It also means a change to the control is reviewed against every obligation it serves." },
      { key: "D", text: "Ask each regulator to agree a joint position before implementing anything", explanation: "Incorrect. Regulators do not coordinate on an organisation's behalf, and the requirement to protect the data applies in the meantime." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Mapping one control to several obligations is a standard compliance practice.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["new-in-2026"],
    difficulty: "stretch"
  },
  {
    id: "D2-009",
    domain: 2,
    objectiveRef: "2.1",
    stem: "In a GRC programme, what is the difference between a risk owner and a control owner?",
    options: [
      { key: "A", text: "The risk owner is accountable for the exposure and the treatment decision; the control owner is accountable for a specific safeguard operating as designed", explanation: "Correct. One person decides what the organisation does about the exposure and lives with the consequence; the other keeps a particular control working and evidences it. A single risk may depend on several control owners." },
      { key: "B", text: "They are different names for the same role in different frameworks", explanation: "Incorrect. Collapsing them hides the gap where a risk is treated by controls nobody is keeping alive." },
      { key: "C", text: "The risk owner is always in the security team and the control owner is always in IT", explanation: "Incorrect. Risk ownership belongs to the business area that carries the consequence, and control ownership sits wherever the control operates, including HR, facilities or finance." },
      { key: "D", text: "The control owner accepts residual risk on behalf of the organisation", explanation: "Incorrect. Accepting residual risk is the risk owner's decision, taken at a level with authority to carry it." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "GRC planning assigns accountability for risks and for the controls that treat them.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition"],
    difficulty: "core"
  },
  {
    id: "D2-010",
    domain: 2,
    objectiveRef: "2.1",
    stem: "A governance team discovers that several departments have already bought AI subscriptions without telling anyone. What should the team do first?",
    options: [
      { key: "A", text: "Cancel every subscription immediately and investigate afterwards", explanation: "Incorrect. Cutting off tools people now depend on, before anyone knows what they are used for, invites workarounds on personal accounts where there is no visibility at all." },
      { key: "B", text: "Build an inventory of which AI tools are in use, for what data and by whom, then bring them under policy with named owners", explanation: "Correct. Governance cannot direct what it cannot see, so the inventory comes first: it turns an unknown into a register entry with an owner, and it tells you which tools to approve, replace or retire." },
      { key: "C", text: "Write an AI policy and publish it without reference to current usage", explanation: "Incorrect. A policy written in ignorance of actual practice will be unenforceable and widely breached on the day it is published." },
      { key: "D", text: "Wait for the next annual audit to raise it as a finding", explanation: "Incorrect. Deferring a known exposure to an audit cycle leaves company data flowing to third parties for months, and the governance team already has the information an auditor would use." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "AI material appears across the CC domains in the 2026 update, including governance of AI use.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["new-in-2026", "ai", "scenario"],
    difficulty: "core"
  },
  {
    id: "D2-011",
    domain: 2,
    objectiveRef: "2.2",
    stem: "What does a business impact analysis (BIA) produce, and who should decide its conclusions?",
    options: [
      { key: "A", text: "A list of technical vulnerabilities, decided by the security team", explanation: "Incorrect. That is the output of a vulnerability assessment. A BIA looks at business functions and the cost of losing them, not at individual weaknesses." },
      { key: "B", text: "A ranking of business functions by the cost of their loss over time, with recovery priorities and targets set by the business", explanation: "Correct. The BIA identifies the mission-essential functions and how quickly each must return, and it is the business that decides, because only the business knows what an hour of each outage costs. IT then designs to those targets." },
      { key: "C", text: "A recovery plan for each server, decided by the infrastructure team", explanation: "Incorrect. Server-level recovery steps come later, derived from the business priorities. Starting with servers means recovering the loudest system rather than the most important one." },
      { key: "D", text: "An insurance valuation of the organisation's assets, decided by the insurer", explanation: "Incorrect. A valuation supports a policy premium. It does not tell you which function must be back within four hours." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "A business impact analysis identifies essential functions and sets recovery priorities.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center (contingency planning)", freshness: "current" },
      { claim: "Business continuity sits in the governance domain; the subdomain number is unconfirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["new-in-2026", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D2-012",
    domain: 2,
    objectiveRef: "2.2",
    stem: "A manufacturer's plan states that the order-entry system must be usable again within three hours of any failure. Which figure is that, and what does it drive?",
    options: [
      { key: "A", text: "The recovery point objective, which drives how often backups are taken", explanation: "Incorrect. The recovery point objective is about how much data may be lost, expressed as a span of time. Three hours of downtime is a different measurement." },
      { key: "B", text: "The service level agreement, which transfers the risk to the supplier", explanation: "Incorrect. An agreement may contain the target, but naming the figure is not the same as meeting it, and the consequence of a missed target still lands on the manufacturer." },
      { key: "C", text: "The maximum tolerable downtime, which is the same thing as the recovery time objective", explanation: "Incorrect. They are related but not the same: the maximum tolerable downtime is the outer survivable limit, and the recovery time objective is set inside it with room for verification and handback." },
      { key: "D", text: "The recovery time objective, which drives the recovery capability, including the kind of alternate site chosen", explanation: "Correct. The recovery time objective is how fast the function must be back, so it decides whether a hot, warm or cold capability is needed. A three-hour target rules out a cold site immediately." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "The recovery time objective states how quickly a function must be restored after disruption.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D2-013",
    domain: 2,
    objectiveRef: "2.2",
    stem: "A business says that if its dispatch system is down for more than 48 hours, contracts will be lost and the company will not recover. Its recovery plan targets restoration in 36 hours. Which statement is correct?",
    options: [
      { key: "A", text: "48 hours is the maximum tolerable downtime, and the 36-hour recovery target must fit inside it with time for verification", explanation: "Correct. The maximum tolerable downtime is the hard ceiling beyond which the damage is unrecoverable, and the recovery time objective is deliberately set below it, because the service also has to be checked and handed back before the ceiling arrives." },
      { key: "B", text: "48 hours is the recovery point objective, so backups must run every 48 hours", explanation: "Incorrect. The recovery point objective measures tolerable data loss, not tolerable downtime, and a 48-hour backup interval would be an unusually weak target." },
      { key: "C", text: "36 hours is the maximum tolerable downtime, because that is the plan's target", explanation: "Incorrect. The ceiling is set by the business consequence, not by the plan. A plan cannot redefine the point at which the company fails." },
      { key: "D", text: "The two figures are interchangeable as long as both are documented", explanation: "Incorrect. Confusing them is how organisations build a plan that completes just after the business has already failed." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Maximum tolerable downtime is the outer limit of outage a function can survive.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center (contingency planning)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario", "uncertain-numbering"],
    difficulty: "stretch"
  },
  {
    id: "D2-014",
    domain: 2,
    objectiveRef: "2.2",
    stem: "A company takes a full backup each Sunday and a differential backup every other night. On Thursday morning a server fails. What is needed to restore it?",
    options: [
      { key: "A", text: "Sunday's full backup plus every differential taken since Sunday, in order", explanation: "Incorrect. That describes restoring from incremental backups. A differential already contains everything changed since the full backup, so the intermediate ones are redundant." },
      { key: "B", text: "Sunday's full backup plus Wednesday night's differential", explanation: "Correct. A differential holds everything changed since the last full backup, so two pieces restore the server: the full plus the most recent differential. That is the trade-off for differentials growing larger each night." },
      { key: "C", text: "Wednesday night's differential alone", explanation: "Incorrect. A differential contains only what changed since Sunday, so the unchanged majority of the data is not in it." },
      { key: "D", text: "Sunday's full backup alone, because differentials are only for archiving", explanation: "Incorrect. That would discard three days of changes, and differentials exist precisely to avoid that." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "A differential backup copies all changes since the last full backup; an incremental copies changes since the last backup of any type.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["new-in-2026", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D2-015",
    domain: 2,
    objectiveRef: "2.2",
    stem: "Ransomware encrypts a company's file servers and also every backup on the network share the servers could reach. Which practice would most likely have preserved a usable restore point?",
    options: [
      { key: "A", text: "Taking backups more frequently to the same network share", explanation: "Incorrect. More frequent copies in the same reachable place are simply more copies for the ransomware to encrypt." },
      { key: "B", text: "Encrypting the backups at rest", explanation: "Incorrect. Encrypting backups protects their confidentiality if they are stolen. It does nothing to stop them being encrypted again or deleted by an attacker with access." },
      { key: "C", text: "Storing the backup catalogue on a separate server", explanation: "Incorrect. A catalogue is an index. Protecting the index while the data it points at is encrypted leaves nothing to restore." },
      { key: "D", text: "Keeping at least one copy offline or immutable, so it cannot be altered from the production network", explanation: "Correct. Modern ransomware deliberately hunts reachable backups, so the surviving copy has to be out of reach: offline media, or storage that cannot be overwritten within its retention period. A restore test proves it works." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Continuity strategy covers backup types and restore readiness, including protection of backup copies.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D2-016",
    domain: 2,
    objectiveRef: "2.2",
    stem: "A business function has a recovery time objective of four hours. Which recovery site arrangement is the most appropriate?",
    options: [
      { key: "A", text: "A cold site, because it is the most economical option", explanation: "Incorrect. A cold site is space and power with equipment still to be procured and built, which is measured in weeks. Cost cannot buy back a missed four-hour target." },
      { key: "B", text: "A hot site, which is fully equipped with current data and can take over within minutes to hours", explanation: "Correct. Only a hot capability reliably meets a four-hour target, because the equipment is running and the data is already current. It is the most expensive option, and that cost is the price of the target the business set." },
      { key: "C", text: "A warm site, because data can be restored quickly once staff arrive", explanation: "Incorrect. A warm site needs data restored and configuration finished, typically hours to days, which puts a four-hour target at serious risk." },
      { key: "D", text: "No alternate site, as long as backups are taken hourly", explanation: "Incorrect. Hourly backups address data loss, not the absence of anywhere to run the restored systems." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Recovery sites are classified as hot, warm or cold by how ready they are to take over.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center (contingency planning)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D2-017",
    domain: 2,
    objectiveRef: "2.2",
    stem: "Which description matches a cold site?",
    options: [
      { key: "A", text: "A facility with space, power and connectivity but little or no equipment, needing weeks to become operational", explanation: "Correct. A cold site is the shell: cheapest to hold, and only suitable where the recovery time objective is measured in weeks rather than hours." },
      { key: "B", text: "A facility that mirrors production and holds current data, ready in minutes", explanation: "Incorrect. That is a hot site, at the opposite end of the cost and readiness scale." },
      { key: "C", text: "A facility with hardware in place that needs data restored and configuration completed", explanation: "Incorrect. That is a warm site, the middle option." },
      { key: "D", text: "A cloud region kept permanently synchronised with production", explanation: "Incorrect. Continuous synchronisation is a hot arrangement regardless of whether it is in a data centre or a cloud region." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "A cold site provides space and utilities, with equipment and data still to be supplied.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D2-018",
    domain: 2,
    objectiveRef: "2.2",
    stem: "After a data centre outage, a recovery team must bring back a directory service used for sign-in, a customer-facing portal, the database the portal queries, and an internal expenses system that can wait a week. What is the correct restoration order?",
    options: [
      { key: "A", text: "Portal, database, directory service, expenses", explanation: "Incorrect. Starting with the portal means it comes up unable to authenticate anyone or read any data, so the time spent is wasted." },
      { key: "B", text: "Expenses first, because it is the simplest to restore", explanation: "Incorrect. Restoring the easiest system first feels productive and delays everything the business actually needs, and the plan already says expenses can wait a week." },
      { key: "C", text: "Directory service, database, portal, expenses", explanation: "Correct. Restoration follows dependencies and then business priority: sign-in first because everything needs it, then the database, then the portal that queries it, with the low-priority system last." },
      { key: "D", text: "All four simultaneously, to minimise total downtime", explanation: "Incorrect. Parallel restoration with limited staff and bandwidth usually extends the outage for the critical systems, and dependencies still have to resolve in order." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Restoration ordering and failover follow system dependencies and business priority.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario", "uncertain-numbering"],
    difficulty: "stretch"
  },
  {
    id: "D2-019",
    domain: 2,
    objectiveRef: "2.2",
    stem: "A continuity manager has budget for one exercise and wants to find out whether the plan's assumptions, contacts and decision points still hold. Which exercise fits best, and why?",
    options: [
      { key: "A", text: "A full interruption test, because only a real failover proves anything", explanation: "Incorrect. A full interruption test gives the strongest evidence but carries real risk of causing the outage it simulates, and it needs business sign-off. It is not the first exercise to run." },
      { key: "B", text: "No exercise, because the plan was approved by the board this year", explanation: "Incorrect. Approval is not evidence that the plan works. An untested plan is an assumption with a cover page." },
      { key: "C", text: "An external audit of the plan document", explanation: "Incorrect. An audit checks that a plan exists and meets a standard. It does not reveal how the team behaves when the scenario is put in front of them." },
      { key: "D", text: "A tabletop exercise, because walking the scenario through in a room surfaces stale contacts, missing decisions and untested assumptions cheaply", explanation: "Correct. Tabletop exercises touch no production systems and reliably find the plan's paper problems, such as an escalation contact who left last year. They are the usual first step before more disruptive testing." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Tabletop exercises test continuity plans through discussion without touching production systems.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center (contingency planning)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D2-020",
    domain: 2,
    objectiveRef: "2.2",
    stem: "A storm closes a company's head office for a week. Staff work from home, calls divert to mobiles, and paper-based processes keep orders moving while the office network is rebuilt. Which activity is which?",
    options: [
      { key: "A", text: "Keeping orders moving is business continuity; rebuilding the office network is disaster recovery", explanation: "Correct. Business continuity keeps essential functions running during the disruption, by whatever means, including people and process. Disaster recovery restores the technology. Both are running at once here, which is normal." },
      { key: "B", text: "Both activities are disaster recovery, because a storm is a disaster", explanation: "Incorrect. The trigger does not decide the discipline. Diverting calls and using paper processes is continuity of the business function, not restoration of technology." },
      { key: "C", text: "Both activities are incident response, because the company is responding to an incident", explanation: "Incorrect. Incident response addresses security events such as intrusion or malware, and is covered in the security operations domain. No attacker is involved here." },
      { key: "D", text: "Keeping orders moving is disaster recovery; rebuilding the network is business continuity", explanation: "Incorrect. This reverses the two. Technology restoration is the recovery half; keeping the business functioning is the continuity half." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Business continuity keeps functions running; disaster recovery restores technology after disruption.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D2-021",
    domain: 2,
    objectiveRef: "2.2",
    stem: "An intruder is found to have been inside a company's network for three weeks, reading email but breaking nothing. Which plan primarily governs the organisation's response?",
    options: [
      { key: "A", text: "The business continuity plan, because the business must keep operating", explanation: "Incorrect. Nothing has stopped operating, so there is no continuity trigger. Continuity may be invoked later if containment takes systems offline." },
      { key: "B", text: "The disaster recovery plan, because systems have been compromised", explanation: "Incorrect. Disaster recovery restores technology after a disruptive event. Nothing needs restoring yet, and rebuilding before the intrusion is understood destroys the evidence." },
      { key: "C", text: "The incident response plan, which covers detection and analysis, containment, eradication, recovery and post-incident activity", explanation: "Correct. This is a security incident, so incident response leads, and it is the discipline the exam places in the security operations domain rather than in governance. Continuity and recovery plans support it only if the response causes an outage." },
      { key: "D", text: "The risk register, because the risk has now materialised", explanation: "Incorrect. The register records exposure and treatment decisions. It is updated after the event; it does not direct the response." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Incident response is a separate discipline from business continuity and disaster recovery.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario", "uncertain-numbering"],
    difficulty: "stretch"
  },
  {
    id: "D2-022",
    domain: 2,
    objectiveRef: "2.3",
    stem: "An employee receives a phone call from someone claiming to be from the bank's fraud department, who asks them to read out a code just sent to their phone. What is the attack, and what is the rule staff should follow?",
    options: [
      { key: "A", text: "Smishing; staff should reply to the text message asking for confirmation", explanation: "Incorrect. The attack arrived by voice, so it is vishing, and replying to a message supplied by an attacker confirms nothing except that the number is live." },
      { key: "B", text: "Vishing; staff should never read out an authentication code, and should hang up and call back on a number they look up themselves", explanation: "Correct. Vishing is phishing by voice call. A one-time code is a second authentication factor, so reading it aloud hands the account over, and verification has to use a number the employee finds independently." },
      { key: "C", text: "Vishing; staff should read out the code only if the caller already knows the account number", explanation: "Incorrect in its second half. Attackers routinely hold account numbers from earlier breaches, so knowledge of one proves nothing." },
      { key: "D", text: "A legitimate fraud check, because banks do call customers about suspicious activity", explanation: "Incorrect. Banks do call, which is exactly why the trick works, but a genuine fraud team never needs the customer to read back a one-time code." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Security awareness training covers phishing, smishing and vishing.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D2-023",
    domain: 2,
    objectiveRef: "2.3",
    stem: "A long-standing supplier emails to say its bank details have changed and asks for the next invoice to be paid to the new account. Which control most reliably prevents payment fraud here?",
    options: [
      { key: "A", text: "Checking that the email address matches the one on previous correspondence", explanation: "Incorrect. It is a sensible check, but a compromised mailbox sends from the genuine address, so a match proves nothing by itself." },
      { key: "B", text: "Paying a small test amount first to see whether it clears", explanation: "Incorrect. A fraudulent account accepts a small payment happily, so the test confirms only that the account exists." },
      { key: "C", text: "Requiring bank-detail changes to be verified by calling a contact already on file and approved by a second person", explanation: "Correct. Out-of-band verification plus a second approver defeats the attack whether the request came from a spoofed address or from the supplier's own hacked mailbox. The standing rule means nobody has to judge how convincing the email looks." },
      { key: "D", text: "Scanning the email and its attachment for malware", explanation: "Incorrect. Business email compromise of this kind usually carries no malware at all; the payload is the instruction." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Awareness training addresses social engineering and fraudulent payment requests.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "stretch"
  },
  {
    id: "D2-024",
    domain: 2,
    objectiveRef: "2.3",
    stem: "A message reads: the chief executive needs this gift card purchase completed in the next ten minutes, before the board call, and asks you not to discuss it with anyone. Which social engineering levers are being used?",
    options: [
      { key: "A", text: "Authority and urgency, reinforced by isolating the target from colleagues", explanation: "Correct. Seniority supplies the authority, the deadline supplies the urgency, and the instruction not to discuss it removes the one thing most likely to break the spell: asking somebody else. Naming the levers is how you notice the pattern under an unfamiliar story." },
      { key: "B", text: "Technical exploitation of an email vulnerability", explanation: "Incorrect. Nothing technical is being exploited; the whole attack runs on the recipient's decision-making." },
      { key: "C", text: "Tailgating and impersonation at a physical entrance", explanation: "Incorrect. Those are physical techniques, and this attack arrives as a message." },
      { key: "D", text: "Scarcity alone, because gift cards are in limited supply", explanation: "Incorrect. Scarcity is a real lever in other scams, but it is not what is being applied here." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Social engineering commonly exploits authority, urgency, fear and helpfulness.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D2-025",
    domain: 2,
    objectiveRef: "2.3",
    stem: "Which combination of password practices should awareness training promote?",
    options: [
      { key: "A", text: "Short complex passwords changed every 30 days, written in a notebook kept in a locked drawer", explanation: "Incorrect. Frequent forced rotation of short strings pushes people towards predictable variations, and the notebook does not scale to the number of accounts a modern employee holds." },
      { key: "B", text: "One strong password reused everywhere, protected by multi-factor authentication on the main account", explanation: "Incorrect. Reuse means a single breached website unlocks every other account, and multi-factor authentication on one service does not protect the rest." },
      { key: "C", text: "Long unique passphrases, generated and stored in a password manager, with multi-factor authentication enabled wherever it is offered", explanation: "Correct. Length beats symbol substitution, uniqueness contains the damage of any one breach, a manager makes uniqueness practical, and the second factor protects the account even after a password leaks." },
      { key: "D", text: "Passwords shared within a team so that work can continue when someone is away", explanation: "Incorrect. Shared credentials destroy accountability and survive staff departures. Delegated access or a shared mailbox with individual logins solves the cover problem properly." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Password protection practice is part of the security awareness objective.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D2-026",
    domain: 2,
    objectiveRef: "2.3",
    stem: "An employee clicks a phishing link, realises within a minute what they have done, and reports it. Which response best supports the organisation's security?",
    options: [
      { key: "A", text: "Take no action, since reporting shows the employee already understands the risk", explanation: "Incorrect. Reporting does not undo the click. The credentials or session may already be compromised, so containment still has to happen." },
      { key: "B", text: "Issue a formal warning, so the employee takes security more seriously next time", explanation: "Incorrect. Punishment teaches staff to hide mistakes, and a hidden click gives the attacker hours or days instead of minutes. Blame buys silence, which is what the attacker wants." },
      { key: "C", text: "Publish the employee's name internally as a deterrent to others", explanation: "Incorrect. Public shaming destroys the reporting culture across the whole organisation, and it punishes someone for falling for a fake designed to be convincing." },
      { key: "D", text: "Thank the employee for the fast report, contain the account, and use the case anonymously to improve training", explanation: "Correct. The fast report is the most valuable thing that happened, because it is what lets the team contain the compromise in minutes. Rewarding it keeps the next report coming." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Building a culture where staff report suspicious activity is part of this objective.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D2-027",
    domain: 2,
    objectiveRef: "2.3",
    stem: "Awareness material at a company still teaches staff to spot phishing by looking for poor spelling and clumsy grammar. Why does that advice need updating, and what should replace it?",
    options: [
      { key: "A", text: "It does not need updating, because attackers rarely proofread their messages", explanation: "Incorrect. Generated text is fluent by default now, so the absence of errors tells a reader nothing about whether a message is genuine." },
      { key: "B", text: "Staff should forward anything suspicious to colleagues to get a second opinion", explanation: "Incorrect. Circulating a live phishing message widens the exposure. Reporting it to the security team is the route that gets it analysed and blocked." },
      { key: "C", text: "Staff should instead check whether the message was sent outside working hours", explanation: "Incorrect. Timing is weak evidence in either direction, and plenty of legitimate email arrives at odd hours in a distributed business." },
      { key: "D", text: "Generative AI produces fluent, well-targeted messages, so staff should verify the request itself through a channel they choose rather than judging the writing", explanation: "Correct. Language quality has stopped being a signal, which leaves the request as the thing to test: was it expected, does it ask for credentials, money or urgency, and does it survive a call to a number you looked up yourself." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "ISC2 flags AI-related awareness among the 2026 additions to the CC exam.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["new-in-2026", "ai", "scenario"],
    difficulty: "core"
  },
  {
    id: "D2-028",
    domain: 2,
    objectiveRef: "2.3",
    stem: "A finance officer receives a video call in which a person who looks and sounds exactly like the chief financial officer authorises an urgent transfer. What should awareness training have established for this situation?",
    options: [
      { key: "A", text: "That recognising a familiar face and voice is sufficient authorisation for an urgent transfer", explanation: "Incorrect. Cloned voice and synthesised video are now cheap, so recognition has stopped being evidence of identity." },
      { key: "B", text: "That transfers above a threshold always require procedural verification, such as a call back on a known internal number and a second approver, regardless of who appears to be asking", explanation: "Correct. The defence has to be procedural rather than perceptual, because a convincing fake cannot be detected by looking harder. A standing rule also protects the employee: following it is never insubordination." },
      { key: "C", text: "That staff should ask the caller a personal question only the real executive would know", explanation: "Incorrect. Personal details are widely available or inferable, and the pressure of the call is a poor environment for improvised authentication." },
      { key: "D", text: "That video calls should be recorded so the fraud can be proven afterwards", explanation: "Incorrect. A recording may help an investigation, but the money will already have gone. The point is to stop the transfer, not to document it." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "AI-assisted impersonation is part of the awareness material added in the 2026 update.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["new-in-2026", "ai", "scenario"],
    difficulty: "stretch"
  },
  {
    id: "D2-029",
    domain: 2,
    objectiveRef: "2.3",
    stem: "A company runs the same annual awareness module for everyone. Which change would most improve its effect?",
    options: [
      { key: "A", text: "Make the annual module longer and more detailed", explanation: "Incorrect. Length is not the constraint. A longer single session delivered once a year is still generic and still mostly forgotten by the time it matters." },
      { key: "B", text: "Add role-based training for the groups with specific exposure, and shorter reinforcement through the year", explanation: "Correct. Finance needs payment fraud, developers need secure coding, administrators need privileged access and executives need targeted attacks. Spacing shorter reinforcement through the year also beats one annual session for retention." },
      { key: "C", text: "Replace the module with a signed acknowledgement that staff have read the security policy", explanation: "Incorrect. A signature records attendance of a kind. It changes no behaviour at the moment a convincing message arrives." },
      { key: "D", text: "Test staff with simulated phishing and publish a league table of who clicked", explanation: "Incorrect. Simulations are useful as teaching and measurement, but a public league table suppresses reporting, which is the behaviour worth most to the organisation." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "The awareness objective covers the purpose and importance of training staff.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D2-030",
    domain: 2,
    objectiveRef: "2.4",
    stem: "Which of these is a key risk indicator rather than an ordinary metric?",
    options: [
      { key: "A", text: "The number of security incidents recorded last quarter", explanation: "Incorrect. That is a historical metric. It describes what already happened rather than warning about what is building up." },
      { key: "B", text: "The number of staff who completed training last year", explanation: "Incorrect. That is an activity metric. Completion counts measure attendance, not exposure or behaviour." },
      { key: "C", text: "The number of internet-facing systems with an unpatched critical vulnerability, with a threshold that triggers escalation", explanation: "Correct. It moves before the loss does and it has a defined trigger, which is what makes an indicator a key risk indicator rather than a chart. Rising exposure prompts action before the exploit arrives." },
      { key: "D", text: "The total amount spent on security tooling this year", explanation: "Incorrect. Spend is an input. It says nothing about whether exposure is rising or falling." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Measuring effectiveness covers key metrics and key risk indicators.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition"],
    difficulty: "core"
  },
  {
    id: "D2-031",
    domain: 2,
    objectiveRef: "2.4",
    stem: "A security team publishes a chart of privileged accounts without multi-factor authentication. The number has risen for three months and nobody has acted. What is missing?",
    options: [
      { key: "A", text: "A threshold that defines when action is required, and a named owner responsible for taking it", explanation: "Correct. An indicator without a trigger level and an accountable owner is decoration. Agreeing the threshold in advance is also what stops the response being negotiated while the exposure grows." },
      { key: "B", text: "A more visually appealing chart so executives notice the trend", explanation: "Incorrect. Presentation is not the blocker: the trend is already visible and has been ignored for three months." },
      { key: "C", text: "A comparison against other companies in the same industry", explanation: "Incorrect. Benchmarks are interesting context, but no benchmark tells this organisation when its own exposure has become unacceptable." },
      { key: "D", text: "Automatic enforcement, so the indicator becomes unnecessary", explanation: "Incorrect. Enforcing multi-factor authentication would be a fine control, but the question is about why the measurement produced no action, and measurement still needs a threshold and an owner afterwards." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Key risk indicators are defined with thresholds that trigger a response.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "stretch"
  },
  {
    id: "D2-032",
    domain: 2,
    objectiveRef: "2.4",
    stem: "A quarterly security report to the board leads with 1.2 million blocked phishing emails and zero breaches. Why is that a weak basis for a board decision?",
    options: [
      { key: "A", text: "Because the figures are too large for a board to interpret", explanation: "Incorrect. Boards handle large numbers routinely. The problem is what the numbers mean, not their size." },
      { key: "B", text: "Because both numbers measure activity and absence rather than outcome, and zero breaches cannot distinguish effective controls from poor detection", explanation: "Correct. Blocked volume rises when attackers get busier, so it is unreadable as a safety signal, and a nil return may mean nothing happened or that nothing was noticed. Neither number tells a board what to decide." },
      { key: "C", text: "Because blocked emails should be reported monthly rather than quarterly", explanation: "Incorrect. Reporting the same uninformative figure more often does not make it informative." },
      { key: "D", text: "Because the security team should report only incidents, never prevention", explanation: "Incorrect. Prevention is worth reporting; it just has to be expressed as coverage and outcome, such as detection and response times with their trend." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Effectiveness measurement distinguishes activity counts from outcome-based metrics.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "stretch"
  },
  {
    id: "D2-033",
    domain: 2,
    objectiveRef: "2.4",
    stem: "Which reporting format suits which audience?",
    options: [
      { key: "A", text: "A live dashboard for the operational team, a periodic scorecard against targets for a steering group, and a short plain-language report of exposure and decisions for the board", explanation: "Correct. Each audience acts on a different time horizon, so each needs a different level of detail. Sending raw alert counts to a board, or an annual summary to an operations team, fails both of them." },
      { key: "B", text: "The same raw alert feed for every audience, so that everyone sees identical facts", explanation: "Incorrect. Identical data is not identical usefulness. A board cannot act on an alert feed, and operations cannot run on a quarterly summary." },
      { key: "C", text: "A board report full of technical detail, so that directors can verify the work themselves", explanation: "Incorrect. Directors are accountable for direction and resourcing, not for verifying configurations, and detail crowds out the decision they are being asked to make." },
      { key: "D", text: "An annual report only, so that trends are not distorted by short-term variation", explanation: "Incorrect. Annual-only reporting leaves eleven months in which a rising exposure goes unmentioned." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "This objective covers dashboards, scorecards and reports for cybersecurity effectiveness.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026"],
    difficulty: "core"
  },
  {
    id: "D2-034",
    domain: 2,
    objectiveRef: "2.4",
    stem: "A report states that 40 servers are missing endpoint monitoring. What should be added for the figure to support a decision?",
    options: [
      { key: "A", text: "The denominator and the trend, so the reader knows what share of the estate that is and whether it is improving", explanation: "Correct. Forty out of 50 is an emergency and forty out of 5,000 is housekeeping, and the direction of travel decides whether anything needs to change. A bare count supports no decision at all." },
      { key: "B", text: "The brand of monitoring software in use", explanation: "Incorrect. Product detail belongs in the operational record, and it does not change the size or direction of the gap." },
      { key: "C", text: "The number of alerts the monitored servers produced", explanation: "Incorrect. Alert volume from the covered servers says nothing about the servers that are not covered." },
      { key: "D", text: "An apology from the infrastructure team", explanation: "Incorrect. Measurement exists to direct effort. Treating it as a disciplinary instrument makes the next report less honest." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Coverage metrics require a denominator and a trend to be interpretable.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D2-035",
    domain: 2,
    objectiveRef: "2.4",
    stem: "An organisation wants a key risk indicator for its growing use of AI tools. Which candidate works best as a KRI?",
    options: [
      { key: "A", text: "The number of AI-generated documents produced each month", explanation: "Incorrect. That measures adoption, not exposure. Heavy use of an approved tool under a clear data rule is not a risk." },
      { key: "B", text: "The number of AI tools in use outside the approved list, measured monthly against an agreed threshold", explanation: "Correct. Unapproved AI use is data leaving the organisation under terms nobody agreed, and the count rises before any incident does, which is what makes it a leading indicator rather than a post-mortem statistic." },
      { key: "C", text: "The total cost of AI subscriptions", explanation: "Incorrect. Spend is a finance measure. An expensive approved tool may be low risk and a free unapproved one high risk." },
      { key: "D", text: "The number of staff who have read the AI policy", explanation: "Incorrect. That is an activity metric about training completion, and reading a policy does not indicate whether exposure is growing." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "AI-specific key risk indicators are named in the 2026 measurement objective.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["new-in-2026", "ai", "scenario"],
    difficulty: "stretch"
  },

  /* --- Manager's answer drill: BEST / MOST / FIRST ------------------------
   * Several options in each of these items are technically defensible. The reasoningRule field
   * names the rung of the ordering ladder on exam.html that decides between them. */
  {
    id: "D2-036",
    domain: 2,
    objectiveRef: "2.2",
    stem:
      "Ransomware encrypts a finance file server at 10am on a working day. The organisation has a tested disaster recovery plan and a warm recovery site. What should the responder do FIRST?",
    options: [
      {
        key: "A",
        text: "Isolate the affected server from the network.",
        explanation:
          "Correct. Ransomware spreads while you decide. Disconnecting the server stops the encryption reaching file shares, backups and the rest of the estate, and it is reversible, cheap and within the responder's authority. Everything else on this list is better done against a scope that has stopped growing."
      },
      {
        key: "B",
        text: "Declare a disaster and fail over to the warm site.",
        explanation:
          "Incorrect as the first action. Declaring a disaster is a formal decision with cost and disruption attached, it belongs to a named authority in the plan, and failing over before containment can replicate the infection into your recovery environment. It may well be the second or third step."
      },
      {
        key: "C",
        text: "Begin restoring the encrypted files from last night's backup.",
        explanation:
          "Incorrect. Restoring onto a machine that is still compromised and still connected re-encrypts the restored data and may expose the backup system to the same malware. Recovery comes after containment and eradication, never before."
      },
      {
        key: "D",
        text: "Notify the regulator that customer data may have been affected.",
        explanation:
          "Incorrect as the first action. Notification is a real obligation on a defined clock, but it is made by the people the plan names, on facts you do not yet have, and nothing about making it first reduces the damage."
      }
    ],
    answer: "A",
    reasoningRule:
      "Contain and limit the scope before anything else except life safety. Containment is reversible and stops the damage growing; declaration, recovery and notification all depend on knowing how far it spread.",
    sourceNotes: [
      {
        claim: "Domain 2 covers business continuity and disaster recovery, including recovery sites and restoration.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026", "scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D2-037",
    domain: 2,
    objectiveRef: "2.3",
    stem:
      "An employee opens an email that asks them to confirm their password through a link, realises it looks wrong, and has not clicked anything. What should the employee do FIRST?",
    options: [
      {
        key: "A",
        text: "Report the message through the organisation's phishing reporting channel.",
        explanation:
          "Correct. One report lets the security team find every other copy in the organisation, block the sender and warn the people who did click. The reporting culture is the control here, and it only works if reporting happens before the evidence is destroyed."
      },
      {
        key: "B",
        text: "Delete the message and empty the deleted items folder.",
        explanation:
          "Incorrect. Deleting protects this one mailbox and loses the only artefact the security team needs to protect the other three hundred. It also leaves the organisation unaware that the campaign is running at all."
      },
      {
        key: "C",
        text: "Reply to the sender asking them to confirm who they are.",
        explanation:
          "Incorrect. Replying confirms the mailbox is live and monitored, which is valuable to the sender, and an attacker will happily confirm any identity you suggest. Never negotiate with the message; report it."
      },
      {
        key: "D",
        text: "Change their password immediately as a precaution.",
        explanation:
          "Incorrect as the first action. Nothing was clicked and no credential was entered, so there is nothing to rotate; changing it is a harmless but irrelevant action that delays the report. It would be the right move if a password had actually been typed into the linked page."
      }
    ],
    answer: "A",
    reasoningRule:
      "Follow the authorised process: report it so the organisation can act, rather than solving it privately in your own mailbox. Reporting preserves evidence; deleting destroys it.",
    sourceNotes: [
      {
        claim: "Security awareness training covers phishing, social engineering and the importance of reporting.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026", "scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D2-038",
    domain: 2,
    objectiveRef: "2.2",
    stem:
      "An organisation backs up nightly, keeps copies offsite, and has never restored from them. Which action MOST improves its recovery readiness?",
    options: [
      {
        key: "A",
        text: "Perform a documented restore test against the stated recovery time objective.",
        explanation:
          "Correct. An untested backup is an assumption, not a control: media fails, jobs silently skip files, and nobody knows how long a restore takes until they time one. A documented test converts the assumption into evidence and tells you whether the recovery time objective is achievable."
      },
      {
        key: "B",
        text: "Increase the backup frequency from nightly to every four hours.",
        explanation:
          "Incorrect. More frequent backups shrink the recovery point objective, which is how much data you lose. That is a different problem from not knowing whether any of the copies can be restored at all, and it multiplies the untested copies."
      },
      {
        key: "C",
        text: "Add a second offsite location for the copies.",
        explanation:
          "Incorrect. Geographic redundancy protects the copies from a site-wide loss and is worth having. It still tells you nothing about whether the data in them is usable."
      },
      {
        key: "D",
        text: "Encrypt the backup media.",
        explanation:
          "Incorrect. Encryption protects the confidentiality of backups in transit and storage, which matters, but it addresses a different risk and, done without testing the key handling, is a new way for a restore to fail."
      }
    ],
    answer: "A",
    reasoningRule:
      "Verified process beats more technology. When a question describes a control that has never been tested, the highest-value action is almost always to test it and document the result.",
    sourceNotes: [
      {
        claim: "Backup types, restore readiness, RTO and RPO are part of the continuity objective.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026", "scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D2-039",
    domain: 2,
    objectiveRef: "2.4",
    stem:
      "A security dashboard shows the proportion of servers patched within policy falling for the third month running. What should the security manager do FIRST?",
    options: [
      {
        key: "A",
        text: "Report the trend to the risk owner with what it means for the organisation's exposure.",
        explanation:
          "Correct. A key risk indicator exists to trigger a decision by somebody accountable. Three consecutive months is a trend, not noise, and the manager's job is to put it in front of the owner in business terms so a decision is made on the record."
      },
      {
        key: "B",
        text: "Investigate the measurement itself, in case the dashboard is counting wrongly.",
        explanation:
          "Incorrect as the first action, though checking the metric is good practice and should run alongside. Delaying escalation until the number is perfect is how a known trend goes unreported for a fourth month."
      },
      {
        key: "C",
        text: "Tighten the patching deadline in the policy so the target is more demanding.",
        explanation:
          "Incorrect. The organisation is already missing the existing deadline. Making the target harder changes the number on the dashboard and nothing in reality, and it is a policy change made without the owner's decision."
      },
      {
        key: "D",
        text: "Start patching the overdue servers personally to bring the figure back up.",
        explanation:
          "Incorrect. It treats three months of systemic drift as a backlog to be cleared by hand, hides the underlying cause by fixing the symptom, and takes the manager out of the role the situation actually needs."
      }
    ],
    answer: "A",
    reasoningRule:
      "Escalate to the accountable owner before acting. Metrics and key risk indicators are decision triggers, so the correct response to one moving the wrong way is to make sure the decision gets made, not to quietly absorb it.",
    sourceNotes: [
      {
        claim: "Measuring cybersecurity effectiveness covers key metrics, key risk indicators and reporting.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026", "scenario", "managers-answer"],
    difficulty: "stretch"
  },
  {
    id: "D2-040",
    domain: 2,
    objectiveRef: "2.1",
    stem:
      "New legislation will apply to an organisation's industry in nine months. Which action should the governance team take FIRST?",
    options: [
      {
        key: "A",
        text: "Assess the new requirements against what the organisation already does, and record the gaps.",
        explanation:
          "Correct. A gap assessment is the only action that tells you how much of the work is already done, which obligations are genuinely new, and therefore what the plan, the budget and the priorities should be. Every other sensible step depends on its output."
      },
      {
        key: "B",
        text: "Buy a compliance platform that advertises support for the new legislation.",
        explanation:
          "Incorrect. Buying a tool before knowing the gap is paying to automate requirements you may already meet, and no product makes an organisation compliant by itself. Tooling is a means of meeting obligations you have already identified."
      },
      {
        key: "C",
        text: "Appoint an external auditor to certify the organisation against the legislation.",
        explanation:
          "Incorrect, and badly sequenced. An audit measures how well you meet requirements you have already implemented. Auditing before the gap work means paying to be told you have gaps."
      },
      {
        key: "D",
        text: "Rewrite the information security policy to quote the new legislation.",
        explanation:
          "Incorrect. The policy probably will need updating, but drafting text before you know which controls change produces a document that describes obligations nobody has implemented, which is worse than silence."
      }
    ],
    answer: "A",
    reasoningRule:
      "Understand the obligation before you act on it. Governance, risk and compliance work starts with assessing where you stand against the requirement; tools, audits and policy text are downstream of that answer.",
    sourceNotes: [
      {
        claim: "Domain 2 covers planning governance, risk and compliance, including frameworks and tools.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026", "scenario", "managers-answer"],
    difficulty: "core"
  }
]);
