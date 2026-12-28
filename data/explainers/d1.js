/*
 * data/explainers/d1.js — Domain 1: Security Principles.
 *
 * Teach-from-zero explainers, one entry per objective in data/outline.js. The shape is documented
 * at the top of assets/js/learn.js: concept (paragraphs), terms, workedExample { scenario,
 * reasoning } and sources [{ claim (<=30 words), url, label, freshness }].
 *
 * All prose here is ORIGINAL. Nothing is copied or reworded from question dumps, flash-card decks,
 * the ISC2 course or any study guide; the sources entries attribute the factual claims (the outline
 * scope, the ethics canons, the risk vocabulary) and each claim stays well under 30 words.
 */
CC_EXPLAINERS.register("d1", {
  /* 1.1 Security concepts of information assurance */
  "1.1": {
    concept: [
      "Information assurance is the job of keeping information trustworthy: readable only by the right people, correct when you read it, and there when you need it. Everything else in this certification is a technique for achieving one of those three outcomes, so learn them first and keep mapping new topics back to them.",
      "The three outcomes are usually written as the CIA triad. Confidentiality means only authorised people and systems can see the information. Integrity means the information is accurate and has not been changed except by someone allowed to change it. Availability means authorised people can reach it when they are entitled to. Exam questions very often describe an incident and ask which of the three broke, so practise naming the one that failed and saying why the other two still held.",
      "The three pull against each other, which is why security is a balancing act rather than a maximisation problem. Locking a database so tightly that the night shift cannot open it protects confidentiality by destroying availability. A business decides where the balance sits; a practitioner implements and explains the trade-off.",
      "Next to the triad sits AAA: authentication, authorization and accounting. These answer three different questions in a fixed order. Who are you (authentication)? What are you allowed to do (authorization)? What did you actually do (accounting)? Identification comes before all three: it is the claim of an identity, such as typing a username, with nothing yet proving it.",
      "Non-repudiation is the assurance that someone cannot credibly deny an action they took. It is built from the other pieces: strong authentication proves who acted, accounting records what they did, and integrity protection stops the record being edited afterwards. A digital signature is the classic example, because only the holder of the private key could have produced it.",
      "Privacy is about personal information specifically, and about the rights the person it describes has over it: being told what is collected, why, how long it is kept and who it is shared with. Confidentiality is a control outcome you can achieve with encryption and access control; privacy is an obligation that also constrains what you are allowed to collect in the first place. Keeping personal data perfectly confidential while collecting far more of it than you need is still a privacy failure.",
      "The September 2026 outline pulls AI into this objective. Treat any public AI assistant as somebody else's computer: text pasted into it leaves your control, so pasting customer records or unreleased source code into a consumer chatbot is a confidentiality incident even when nothing is hacked and nothing is lost. The safe pattern is an approved tool with a contract and a data handling rule behind it, and training that tells staff which tool that is."
    ],
    terms: [
      { term: "Information assurance", definition: "The practice of keeping information confidential, accurate and available, and being able to show that it is." },
      { term: "Confidentiality", definition: "Information is disclosed only to people, processes or systems that are authorised to see it." },
      { term: "Integrity", definition: "Information stays complete and accurate, and changes only through authorised action. A hash or checksum detects a breach of integrity." },
      { term: "Availability", definition: "Authorised users can reach the information or service when they are entitled to, within an agreed level of performance." },
      { term: "Identification", definition: "Claiming an identity, for example by typing a username or presenting a badge number. Nothing has been proven yet." },
      { term: "Authentication", definition: "Proving the claimed identity, by something you know, something you have or something you are." },
      { term: "Authorization", definition: "Deciding what an authenticated identity may do: which data it may read, change or delete." },
      { term: "Accounting (accountability)", definition: "Recording what an identity did, so activity can be reconstructed and attributed later. Logs and audit trails are the mechanism." },
      { term: "Non-repudiation", definition: "Assurance that a person cannot credibly deny having taken an action, because the proof of origin stands up independently." },
      { term: "Privacy", definition: "The rights a person holds over information about them, including being told what is collected, why, and with whom it is shared." },
      { term: "Personally identifiable information (PII)", definition: "Information that identifies a specific person on its own or when combined with other data held." },
      { term: "Sensitive personal information", definition: "Personal data that carries extra legal protection, such as health, biometric, financial or similar categories, and so needs stronger handling rules." }
    ],
    workedExample: {
      scenario: "A logistics firm stores delivery addresses in a database. On Monday a courier edits a delivery note and the audit log records the change under a shared team login called depot-north. On Tuesday the courier denies having made the edit and the firm cannot prove otherwise.",
      reasoning: "Walk the concepts in order. Confidentiality is intact: no unauthorised person saw the data. Integrity is intact in the narrow sense, because the change was made through the application by someone allowed to use it. Availability is intact: the system worked. What failed is non-repudiation, and it failed because of the shared account. The shared login means authentication proved only that somebody at depot-north signed in, so accounting could not attribute the action to a person. The fix is not more encryption but individual accounts, which restores the chain identification, authentication, authorization, accounting, and with it the ability to say who did what."
    },
    sources: [
      { claim: "Domain 1 covers the CIA triad, authentication, authorization, accounting, non-repudiation and privacy.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "AI topics were added across the CC domains in the 2026 update.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" },
      { claim: "NIST defines the security and privacy vocabulary used here.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ]
  },

  /* 1.2 Risk management */
  "1.2": {
    concept: [
      "Risk management is how an organisation decides which problems are worth spending money on. The vocabulary is small and the exam tests it precisely, so get the five building blocks exact before anything else: asset, threat, vulnerability, likelihood and impact.",
      "An asset is anything of value worth protecting: data, a system, a building, a reputation, a person. A threat is something that could cause harm to an asset, such as a criminal group, a careless insider, a fire or a power cut. A vulnerability is a weakness that a threat could use, such as an unpatched server or a door that does not latch. Likelihood is how probable it is that the threat uses the weakness, and impact is how badly it would hurt if it did.",
      "Risk is the combination: a threat that has no matching vulnerability, or a vulnerability that no threat is interested in, produces very little risk. That is why risk is usually judged as likelihood multiplied by impact rather than by counting weaknesses.",
      "Identifying risk means building and maintaining a list of these combinations, normally in a risk register, with an owner for each entry. Assessing risk means ranking them. A qualitative assessment uses judgement and descriptive bands such as low, medium and high, often placed on a heat map; it is fast and works where no good numbers exist. A quantitative assessment puts money and frequency on the entry, for example the cost of a single loss multiplied by how often that loss is expected per year; it is harder to produce but it compares directly against the cost of a control. Most real programmes are qualitative first and quantitative only where the decision is expensive.",
      "Once ranked, every risk gets one of four treatments. Mitigate (also called reduce) means keeping the activity but adding controls that lower the likelihood or the impact. Avoid means not doing the risky activity at all, so the exposure disappears. Transfer (or share) means moving the financial consequence to someone else, typically through insurance or a contract, while the activity continues. Accept means going ahead and knowingly carrying the consequence, with a named person recording that decision. Beware the trap in all four: outsourcing moves work and money, but accountability stays with you.",
      "Whatever you do, some risk is left over. Inherent risk is the exposure before controls, residual risk is what remains after them, and the organisation accepts the residual or treats it again. Risk appetite is the broad amount and kind of risk leadership is willing to take in pursuit of its goals, set at board level and stated in policy. Risk tolerance is the narrower, measurable variation it will put up with on a specific risk before someone must act. Appetite is the strategy; tolerance is the threshold that trips the alarm.",
      "AI shows up here as a source of new risk rather than as a new kind of risk management. The questions are the familiar ones asked about an unfamiliar asset: what data goes into the model, who can see the outputs, what happens when the output is confidently wrong, and who is accountable for a decision the model made. An AI tool belongs in the risk register, with an owner, like any other system."
    ],
    terms: [
      { term: "Asset", definition: "Anything of value to the organisation that is worth protecting: data, systems, facilities, people, reputation." },
      { term: "Threat", definition: "Any circumstance or actor with the potential to harm an asset. Threats can be deliberate, accidental or environmental." },
      { term: "Threat actor", definition: "The person or group behind a deliberate threat, described by capability and motivation rather than by name." },
      { term: "Vulnerability", definition: "A weakness in a system, process or control that a threat could exploit." },
      { term: "Likelihood", definition: "How probable it is that a given threat exploits a given vulnerability, over a stated period." },
      { term: "Impact", definition: "The size of the harm if that happens, measured in money, downtime, safety, legal exposure or reputation." },
      { term: "Risk", definition: "The effect of uncertainty on objectives, judged in practice as likelihood combined with impact." },
      { term: "Inherent risk", definition: "The level of risk present before any control is applied." },
      { term: "Residual risk", definition: "The level of risk that remains after controls are applied. Someone must accept it explicitly." },
      { term: "Risk assessment", definition: "The process of identifying risks and ranking them so limited resources go to the largest ones first." },
      { term: "Qualitative assessment", definition: "Ranking risk with descriptive bands such as low, medium and high, based on informed judgement." },
      { term: "Quantitative assessment", definition: "Ranking risk with numbers, typically expected loss per event and expected events per year, so it compares with control cost." },
      { term: "Risk mitigation (reduction)", definition: "Keeping the activity and adding controls that reduce likelihood, impact or both." },
      { term: "Risk avoidance", definition: "Choosing not to undertake the risky activity, removing the exposure entirely." },
      { term: "Risk transfer (sharing)", definition: "Shifting the financial consequence to another party, for example by insurance or contract. Accountability does not transfer." },
      { term: "Risk acceptance", definition: "A documented decision to carry a risk as it stands, taken by someone with the authority to carry it." },
      { term: "Risk appetite", definition: "The amount and type of risk leadership is willing to take overall, in pursuit of its objectives." },
      { term: "Risk tolerance", definition: "The acceptable variation around a specific risk or objective before action is required. Narrower and more measurable than appetite." },
      { term: "Risk register", definition: "The living record of identified risks with their assessment, chosen treatment, owner and current status." }
    ],
    workedExample: {
      scenario: "An online shop runs a customer database on a server that cannot be patched until the vendor ships an update in three months. A known weakness in that software is being exploited across the internet. The business will not take the shop offline, and a breach would cost an estimated 250,000 in fines and remediation.",
      reasoning: "Name the parts first: the asset is the customer database, the threat is the criminal groups exploiting the flaw, the vulnerability is the unpatched software, likelihood is high because exploitation is widespread, and impact is high because of the fine. Avoidance is off the table since the business will not stop trading. Acceptance is hard to defend at this likelihood and impact. Transfer through cyber insurance moves part of the money but none of the obligation and none of the downtime. So the answer is mitigate, and because the intended control (patching) is unavailable, the mitigation is a compensating one: put the server behind restricted network access, add monitoring for exploitation attempts, and reduce what the server holds. Record the leftover exposure as residual risk with a named owner, and close it when the patch lands."
    },
    sources: [
      { claim: "Domain 1 covers risk identification and assessment, and the accept, avoid, mitigate and transfer treatments.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "NIST risk management publications are the vendor-neutral anchor for this vocabulary.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ]
  },

  /* 1.3 Security controls — subdomain title wording unconfirmed, see uncertaintyNote in data/outline.js */
  "1.3": {
    concept: [
      "A control is any safeguard put in place to reduce risk. The exam asks about controls in two independent ways, and keeping the two apart is most of the work: what the control is made of (its type) and what it does for you (its function). A single control has one type and one or more functions, so a question that offers you a type when it asked for a function is offering you a wrong answer.",
      "There are three types. Technical controls, sometimes called logical controls, are implemented in hardware or software: firewalls, encryption, access control lists, multi-factor authentication, antivirus. Administrative controls, sometimes called managerial controls, are implemented in people and process: policies, standards, background checks, training, separation of duties, access reviews. Physical controls act in the real world: locks, fences, badge readers, bollards, guards, cameras, server-room doors.",
      "There are five functions. A preventive control stops an unwanted event happening at all, like a locked door or a firewall rule that denies traffic. A detective control notices that something happened or is happening, like log review, intrusion detection or a camera recording. A corrective control fixes things after the fact and restores normal operation, like restoring from backup, removing malware or applying the patch that closes the hole. A deterrent control discourages someone from trying, which works on human decision-making rather than on technology: visible cameras, warning signage, published sanctions. A compensating control is the stand-in used when the control you wanted cannot be applied, providing comparable protection by another route.",
      "The same object can serve two functions depending on how it is used, which is where exam scenarios get their difficulty. A camera that is prominently signposted at the entrance deters; the same camera's recording detects; the footage used to rebuild what happened supports a corrective response. Read the scenario for the effect the organisation is after, not for the piece of equipment named.",
      "Controls are layered on purpose. Defence in depth means not relying on any single control, so that one failure is survivable: the door lock, the badge reader, the camera and the guard all protect the same server room, and the firewall, the patch and the monitoring all protect the same server. When a question asks what is wrong with a design that has one strong control, the answer is usually that it has only one."
    ],
    terms: [
      { term: "Security control", definition: "A safeguard or countermeasure applied to reduce risk to an asset to an acceptable level." },
      { term: "Technical (logical) control", definition: "A control implemented in hardware or software: encryption, firewalls, access control lists, MFA, antivirus." },
      { term: "Administrative (managerial) control", definition: "A control implemented through people and process: policy, standards, training, screening, access review, separation of duties." },
      { term: "Physical control", definition: "A control acting in the physical world: locks, fences, bollards, badge readers, guards, cameras, mantraps." },
      { term: "Preventive control", definition: "Stops an unwanted event before it happens. A locked door, a deny rule, mandatory MFA." },
      { term: "Detective control", definition: "Identifies that an event happened or is happening. Log monitoring, intrusion detection, audit, camera recording." },
      { term: "Corrective control", definition: "Restores normal operation after an event. Restoring a backup, removing malware, patching the exploited flaw." },
      { term: "Deterrent control", definition: "Discourages someone from attempting an attack by making the attempt look unattractive. Signage, visible cameras, stated sanctions." },
      { term: "Compensating control", definition: "An alternative safeguard used when the intended control is not feasible, giving comparable protection by other means." },
      { term: "Defence in depth", definition: "Layering multiple independent controls so no single failure exposes the asset." }
    ],
    workedExample: {
      scenario: "A finance team wants to stop fraudulent supplier payments. It writes a rule that a payment over 10,000 needs a second approver, configures the payment system to enforce it, reviews all large payments monthly, and puts a notice in the staff handbook saying that payment fraud leads to dismissal and prosecution.",
      reasoning: "Four controls, so classify each on both axes. The rule itself is administrative and preventive: it is a policy that stops single-handed payments. The system configuration enforcing it is technical and preventive: the same intent, implemented in software, which is why type and function are separate questions. The monthly review is administrative and detective: it catches what slipped through rather than blocking it. The handbook notice is administrative and deterrent: it changes what a tempted employee decides to do. Nothing here is corrective, so if the scenario then asks how the firm recovers money already paid out, the honest answer is that no corrective control exists yet."
    },
    sources: [
      { claim: "Domain 1 covers control types and control functions, including compensating controls.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The subdomain number 1.3 is corroborated by a secondary guide; exact ISC2 title wording is unconfirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" },
      { claim: "NIST control catalogues group safeguards into technical, operational and management families.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ]
  },

  /* 1.4 Governance elements, ethics and policy — subdomain title wording unconfirmed, see data/outline.js */
  "1.4": {
    concept: [
      "Governance is how an organisation sets direction and holds people accountable for following it. It is not the same as management: governance decides what must be true and who answers for it, management arranges the work that makes it true. In security, the governance output you meet most often is a stack of written documents, and the exam expects you to tell them apart.",
      "A law is a rule set by a legislature and enforced by the state, with penalties for breaking it. A regulation is a rule issued by a government agency or regulator under the authority of a law, and is equally binding on the organisations it covers. A policy is the organisation's own high-level statement of intent, approved by senior leadership, saying what must happen and why; it is mandatory internally and usually short and technology-neutral. A standard is a mandatory specification of how the policy is met, naming the particular technology, setting and version. A procedure is the step-by-step instruction for carrying out a task, written so it can be followed consistently by different people. A guideline is advice: recommended practice that is not mandatory.",
      "Remember the hierarchy as external before internal, and intent before implementation. Laws and regulations come from outside and constrain the policy. The policy states the requirement. Standards and procedures implement it. Guidelines suggest. A question describing a document that says minimum fourteen characters with a password manager approved by IT is describing a standard, not a policy, however it is labelled in the scenario.",
      "Due care and due diligence are the pair of words most often swapped in exam options. Due care is doing the reasonable thing to protect the organisation and the people it serves: acting responsibly, taking the step a prudent person would take. Due diligence is the ongoing homework behind it: investigating, verifying, monitoring and reviewing so your care is informed. A memory hook that holds up: diligence is finding out, care is doing something about it. Checking a supplier's security posture before signing is due diligence; requiring encryption in the contract and then verifying it is due care.",
      "The ISC2 Code of Ethics has a preamble and four canons, and the order matters because the canons are applied in order when they conflict. First: protect society, the common good, necessary public trust and confidence, and the infrastructure. Second: act honourably, honestly, justly, responsibly and legally. Third: provide diligent and competent service to principals. Fourth: advance and protect the profession. Every certification holder agrees to the code, and a complaint can cost the certification.",
      "Apply the canons in order and the ethics scenarios become answerable. If a client asks you to hide a breach that endangers the public, canon one (society) outranks canon three (service to your principal), so you do not hide it. If a tempting shortcut is illegal, canon two settles it. If the choice is between quietly fixing something and making the profession look good, canon three outranks canon four.",
      "Privacy and AI governance close the objective. Privacy governance means written rules for personal data: what may be collected, the stated purpose it is used for, how long it is kept, who it may be shared with and the rights of the people it describes. AI governance applies the same machinery to AI systems: which tools are approved, what data may be put into them, whether a human reviews output before it is acted on, and who is accountable for the outcome. Both are governance problems, so the answer to all of them is a documented, approved, enforced rule and a named owner, not a new piece of software."
    ],
    terms: [
      { term: "Governance", definition: "The structures and decisions by which an organisation sets direction, assigns accountability and oversees that direction being followed." },
      { term: "Law", definition: "A rule enacted by a legislature and enforced by the state, carrying legal penalties." },
      { term: "Regulation", definition: "A binding rule issued by a government agency or regulator under the authority of a law." },
      { term: "Policy", definition: "The organisation's own mandatory high-level statement of what must happen and why, approved by senior leadership." },
      { term: "Standard", definition: "A mandatory specification of how a policy requirement is met, naming specific technologies, configurations or thresholds." },
      { term: "Procedure", definition: "Step-by-step instructions for performing a task consistently, implementing a standard or policy." },
      { term: "Guideline", definition: "Recommended, non-mandatory advice on good practice where discretion is allowed." },
      { term: "Baseline", definition: "The minimum agreed configuration or protection level that a system must meet before it is used." },
      { term: "Due care", definition: "Taking the reasonable actions a prudent person would take to protect the organisation and the people it serves." },
      { term: "Due diligence", definition: "The ongoing investigation, verification and monitoring that informs due care: finding out before and while you act." },
      { term: "ISC2 Code of Ethics canon 1", definition: "Protect society, the common good, necessary public trust and confidence, and the infrastructure." },
      { term: "ISC2 Code of Ethics canon 2", definition: "Act honourably, honestly, justly, responsibly and legally." },
      { term: "ISC2 Code of Ethics canon 3", definition: "Provide diligent and competent service to principals (employers and clients)." },
      { term: "ISC2 Code of Ethics canon 4", definition: "Advance and protect the profession." },
      { term: "Privacy governance", definition: "Documented, enforced rules for collecting, using, retaining, sharing and deleting personal data, with an accountable owner." },
      { term: "AI governance", definition: "The same discipline applied to AI systems: approved tools, permitted input data, human review of output, and named accountability for decisions." }
    ],
    workedExample: {
      scenario: "A consultant finds that a client's customer portal exposes other customers' order history. The client asks the consultant to say nothing publicly, delay the fix for two quarters because of a product launch, and sign an updated report stating that no significant issues were found.",
      reasoning: "Separate the three requests and run them through the canons in order. Keeping the finding confidential while the client fixes it is ordinary professional practice and offends nothing. Delaying the fix for two quarters leaves members of the public exposed, which runs into canon one, protection of society and public trust, and canon one outranks service to the client in canon three. Signing a report the consultant knows to be false fails canon two directly, since it is neither honest nor honourable, and it would also damage the standing of the profession under canon four. So the consultant may agree to confidentiality during remediation, must press for a timely fix and escalate within the client, and must refuse to sign. Note the governance reading too: the reason this became a judgement call is that the client has no documented vulnerability-disclosure policy setting remediation deadlines in advance."
    },
    sources: [
      { claim: "ISC2 publishes the Code of Ethics preamble and its four canons, applied in order.", url: "https://www.isc2.org/Ethics", label: "ISC2 Code of Ethics", freshness: "current" },
      { claim: "Domain 1 covers governance elements, policies, procedures, standards, regulations and laws.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The 2026 update adds AI governance and privacy material to the CC exam.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ]
  }
});
