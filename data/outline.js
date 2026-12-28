/*
 * data/outline.js — the ISC2 CC exam outline effective 1 September 2026, as data.
 *
 * Domain names and weights are taken from the ISC2 CC certification exam outline page
 * (https://www.isc2.org/Certifications/CC/Certification-Exam-Outline) and corroborated by
 * ISC2's August 2026 post (https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam),
 * open-exam-prep (https://open-exam-prep.com/study-guides/isc2-cc) and
 * techjacksolutions (https://techjacksolutions.com/it-certifications/isc2/cc/).
 * Wording here is our own; nothing is reproduced from those pages beyond short factual labels.
 *
 * Every objective carries `confidence`. Where research could not confirm the subdomain number or
 * the exact scope, confidence is "uncertain" and `uncertaintyNote` says what is unconfirmed.
 * `tools/validate-bank.mjs` checks every question's objectiveRef against the ids below.
 *
 * Loaded by a <script> tag in the browser (global CC_OUTLINE) and by the validator in Node.
 */
const CC_OUTLINE = [
  {
    id: "d1",
    number: 1,
    title: "Security Principles",
    weight: 24,
    newIn2026: false,
    objectives: [
      {
        id: "1.1",
        title: "Security concepts of information assurance",
        subtopics: [
          "Confidentiality, integrity and availability (the CIA triad)",
          "Authentication, authorization and accounting (AAA)",
          "Non-repudiation",
          "Privacy",
          "Keeping data confidential when it is put into AI tools"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: ["ai"]
      },
      {
        id: "1.2",
        title: "Risk management",
        subtopics: [
          "Assets, threats, vulnerabilities, likelihood and impact",
          "Risk identification and risk assessment (qualitative and quantitative)",
          "Risk treatment: accept, avoid, mitigate, transfer or share",
          "Risk tolerance and risk appetite",
          "Risk introduced by the use of AI"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: ["ai"]
      },
      {
        id: "1.3",
        title: "Security controls",
        subtopics: [
          "Control types: technical, administrative, physical",
          "Control functions: preventive, detective, corrective, deterrent, compensating"
        ],
        confidence: "uncertain",
        uncertaintyNote:
          "The subdomain number 1.3 is corroborated by open-exam-prep, but the exact ISC2 wording of the subdomain title could not be confirmed (the official outline page blocks automated fetching).",
        tags: []
      },
      {
        id: "1.4",
        title: "Governance elements, ethics and policy",
        subtopics: [
          "The ISC2 Code of Ethics canons, in order",
          "Policies, procedures, standards, regulations and laws, and how they differ",
          "Due care and due diligence",
          "Privacy and AI governance"
        ],
        confidence: "uncertain",
        uncertaintyNote:
          "The subdomain number 1.4 is corroborated by open-exam-prep, but the exact ISC2 wording of the subdomain title could not be confirmed.",
        tags: ["ai"]
      }
    ]
  },
  {
    id: "d2",
    number: 2,
    title: "Security Governance",
    weight: 17.3,
    newIn2026: true,
    objectives: [
      {
        id: "2.1",
        title: "Plan governance, risk and compliance (GRC)",
        subtopics: [
          "What GRC is and why an organisation plans it",
          "GRC frameworks and the tools that support them"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: ["new-in-2026"]
      },
      {
        id: "2.2",
        title: "Business continuity (BC) and disaster recovery (DR)",
        subtopics: [
          "Business impact analysis and mission-essential functions",
          "Recovery time objective (RTO), recovery point objective (RPO) and maximum tolerable downtime (MTD)",
          "Continuity strategy, backup types and restore readiness",
          "Recovery sites: hot, warm and cold",
          "Restoration ordering, failover and redundancy",
          "Tabletop exercises and continuity communications"
        ],
        confidence: "uncertain",
        uncertaintyNote:
          "Business continuity and disaster recovery sit in Domain 2 according to open-exam-prep, but the subdomain number 2.2 could not be confirmed. Study the topic, not the number.",
        tags: ["new-in-2026"]
      },
      {
        id: "2.3",
        title: "Security awareness training",
        subtopics: [
          "Why awareness training exists and what it is meant to change",
          "Phishing, smishing and vishing",
          "Social engineering",
          "Password protection practice",
          "Building a culture where staff report suspicious activity",
          "Awareness of AI-specific risks such as pasting work data into public AI services"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: ["new-in-2026", "ai"]
      },
      {
        id: "2.4",
        title: "Measure cybersecurity effectiveness",
        subtopics: [
          "Key metrics and key risk indicators (KRIs)",
          "Dashboards, scorecards and reports",
          "KRIs specific to the use of AI"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: ["new-in-2026", "ai"]
      }
    ]
  },
  {
    id: "d3",
    number: 3,
    title: "Identity and Access Management (IAM) Concepts",
    weight: 20,
    newIn2026: false,
    objectives: [
      {
        id: "3.1",
        title: "Identity life cycle management",
        subtopics: [
          "Defining a role, then provisioning access to it",
          "Periodic access review and recertification",
          "Deprovisioning, and the joiner / mover / leaver sequence",
          "Service accounts and AI bots managed through the same life cycle as human users"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: ["ai"]
      },
      {
        id: "3.2",
        title: "Logical access controls",
        subtopics: [
          "Least privilege, separation of duties and need to know",
          "Access control models: DAC, MAC, RBAC, ABAC and rule-based",
          "Authentication factors and multi-factor authentication (two passwords are still one factor)",
          "Password practice",
          "Single sign-on and federation",
          "Privileged access"
        ],
        confidence: "uncertain",
        uncertaintyNote:
          "Least privilege, separation of duties and the access control models are confirmed under 3.2. Multi-factor authentication and single sign-on are named in the outline, but the subdomain they sit under could not be confirmed.",
        tags: []
      },
      {
        id: "3.3",
        title: "Physical access controls",
        subtopics: [
          "Badges, locks, fences, guards and CCTV",
          "Mantraps and visitor management",
          "Tailgating",
          "Crime prevention through environmental design (CPTED) and layered facilities",
          "Monitoring and entry logs"
        ],
        confidence: "uncertain",
        uncertaintyNote:
          "The grouping of physical access controls as its own subdomain is confirmed; the number 3.3 is inferred from the ordering rather than confirmed.",
        tags: []
      }
    ]
  },
  {
    id: "d4",
    number: 4,
    title: "Networking and Cloud Security Concepts",
    weight: 21.3,
    newIn2026: false,
    objectives: [
      {
        id: "4.1",
        title: "Networking fundamentals and network security concepts",
        subtopics: [
          "The OSI and TCP/IP models",
          "IP addressing, common ports and protocols",
          "DNS, DHCP, web and email services, Wi-Fi",
          "Common threats: denial of service, on-path (man-in-the-middle), malware, spoofing",
          "A VPN as an encrypted tunnel over an untrusted network"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: []
      },
      {
        id: "4.2",
        title: "Network security architecture",
        subtopics: [
          "Segmentation with firewall zones, VLANs and micro-segmentation",
          "The DMZ (screened subnet)",
          "Network access control (NAC)",
          "Internet of Things (IoT) and operational technology (OT) considerations",
          "Defence in depth",
          "Zero trust: network location grants no implicit trust",
          "Keeping AI training data inside a protected network environment"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: ["ai"]
      },
      {
        id: "4.3",
        title: "Cloud security",
        subtopics: [
          "The five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service",
          "Service models: IaaS, PaaS, SaaS",
          "Deployment models: public, private, hybrid, community",
          "The shared responsibility model",
          "Managed service providers",
          "Service level agreements"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: []
      }
    ]
  },
  {
    id: "d5",
    number: 5,
    title: "Security Operations and Incident Response",
    weight: 17.3,
    newIn2026: false,
    objectives: [
      {
        id: "5.1",
        title: "Data security and data handling",
        subtopics: [
          "Classification and labelling",
          "Handling rules and retention",
          "Data masking",
          "Sanitization and destruction",
          "Encryption basics: symmetric, asymmetric and hashing",
          "Quantum-resistant cryptography",
          "Work data leaking into public AI services"
        ],
        confidence: "uncertain",
        uncertaintyNote:
          "Classification, labelling, masking and sanitization are confirmed under 5.1. Quantum-resistant cryptography is confirmed as new in Domain 5, but the subdomain it belongs to could not be confirmed.",
        tags: ["new-in-2026", "ai"]
      },
      {
        id: "5.2",
        title: "Security operations",
        subtopics: [
          "Logging and monitoring of security events",
          "Security information and event management (SIEM)",
          "Security event triage: incident use cases, prioritization and correlation",
          "Threat actors and their motivations",
          "Cyber threat intelligence",
          "Threat frameworks and what they are used for"
        ],
        confidence: "uncertain",
        uncertaintyNote:
          "The subdomain number 5.2 is confirmed, but the specific threat frameworks the outline names could not be confirmed. Learn what a threat framework is for rather than memorising named stages.",
        tags: ["new-in-2026"]
      },
      {
        id: "5.3",
        title: "Incident response (IR)",
        subtopics: [
          "Why an organisation plans incident response",
          "The life cycle: preparation; detection and analysis; containment, eradication and recovery; post-incident activity",
          "The incident response plan (IRP) and the data handling policy that implements it",
          "Incident response team roles",
          "How incident response differs from business continuity and from disaster recovery"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: []
      },
      {
        id: "5.4",
        title: "Asset protection",
        subtopics: [
          "Asset life cycle management, including end-of-life software and devices",
          "Configuration management and change management",
          "Documented baselines and secure defaults",
          "Patching"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: []
      },
      {
        id: "5.5",
        title: "Security testing",
        subtopics: [
          "Security readiness testing: red, blue and purple teaming",
          "Application testing: vulnerability scanning, static analysis, dynamic analysis, threat modeling",
          "Physical penetration testing: phishing, tailgating, impersonation"
        ],
        confidence: "confirmed",
        uncertaintyNote: "",
        tags: []
      }
    ]
  }
];

/* Exam mechanics, from the ISC2 CC exam outline page: 100-125 adaptive items, 2 hours,
 * pass mark 700 out of 1000, multiple choice plus advanced item types. */
const CC_EXAM_MECHANICS = {
  items: "100-125 (adaptive)",
  durationMinutes: 120,
  passScore: 700,
  maxScore: 1000,
  outlineEffective: "1 September 2026"
};

/* A top-level `const` in a classic script is a global lexical binding, not a property of window,
 * so the page scripts (chrome.js, quiz.js, learn.js, mock.js) could not see it as window.CC_OUTLINE.
 * Export it explicitly. The Node validator loads this file without a window and ignores this block. */
if (typeof window !== "undefined") {
  window.CC_OUTLINE = CC_OUTLINE;
  window.CC_EXAM_MECHANICS = CC_EXAM_MECHANICS;
}
