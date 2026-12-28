/*
 * data/questions/d4.js — Domain 4, Networking and Cloud Security Concepts (21.3%).
 * Cloud security moved into this domain with the outline effective 1 September 2026.
 * Original questions written against the published objectives.
 */
CC_BANK.register("d4", [
  {
    id: "D4-001",
    domain: 4,
    objectiveRef: "4.1",
    stem:
      "A user types a company web address and reaches an attacker's server instead, while the address bar still shows the expected name. The traffic itself was never altered in transit. Which service was most likely abused?",
    options: [
      {
        key: "A",
        text: "DNS, which resolved the name to the wrong address",
        explanation:
          "Correct. DNS turns a name into an IP address. If the answer is poisoned or the record is tampered with, the browser dials the attacker's address while still displaying the name the user typed."
      },
      {
        key: "B",
        text: "DHCP, which assigns addresses to clients",
        explanation:
          "Incorrect as the direct cause. DHCP hands a client its own IP configuration on joining a network. A rogue DHCP server is a real attack, but the symptom described is name resolution going to the wrong host."
      },
      {
        key: "C",
        text: "A denial of service against the web server",
        explanation:
          "Incorrect. A denial of service attacks availability: the user would see a slow or unreachable site, not a working site belonging to someone else."
      },
      {
        key: "D",
        text: "An on-path attack modifying the packets",
        explanation:
          "Incorrect given the detail supplied. An on-path (man-in-the-middle) attacker sits in the traffic flow and can read or change it, but the question states the traffic in transit was not altered."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Networking fundamentals cover DNS, DHCP and common threats such as denial of service and on-path attacks.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D4-002",
    domain: 4,
    objectiveRef: "4.2",
    stem:
      "An architect states that a workstation inside the office network must authenticate and be authorised for every internal service it reaches, exactly as a laptop in a coffee shop would. Which principle is being applied?",
    options: [
      {
        key: "A",
        text: "Zero trust, where network location grants no implicit trust",
        explanation:
          "Correct. Zero trust removes the assumption that being inside the perimeter makes a device trustworthy. Every request is authenticated and authorised on its own merits, wherever it comes from."
      },
      {
        key: "B",
        text: "Defence in depth, because several controls are layered",
        explanation:
          "Incorrect for this statement. Defence in depth is about stacking independent layers so one failure is not fatal. It is compatible with zero trust but says nothing about ignoring network location."
      },
      {
        key: "C",
        text: "A DMZ, placing public services between two firewalls",
        explanation:
          "Incorrect. A DMZ, or screened subnet, is a zone that holds internet-facing services away from the internal network. It still relies on the inside being treated as more trusted."
      },
      {
        key: "D",
        text: "Network access control, admitting only compliant devices",
        explanation:
          "Incorrect as the principle named. NAC checks a device's posture when it joins the network, which is one mechanism that can support zero trust rather than the principle itself."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Network security architecture covers zero trust, defence in depth, segmentation and network access control.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      },
      {
        claim: "NIST is the vendor-neutral reference for the zero trust architecture definition.",
        url: "https://csrc.nist.gov/publications",
        label: "NIST Computer Security Resource Center",
        freshness: "current"
      }
    ],
    tags: [],
    difficulty: "core"
  },
  {
    id: "D4-003",
    domain: 4,
    objectiveRef: "4.3",
    stem:
      "A company rents virtual machines from a cloud provider and installs its own operating systems and applications on them. Under the shared responsibility model, who patches the guest operating system?",
    options: [
      {
        key: "A",
        text: "The customer, because this is infrastructure as a service (IaaS)",
        explanation:
          "Correct. In IaaS the provider is responsible for the physical facility, hardware and virtualisation layer, and the customer owns everything from the guest operating system upwards, including its patches."
      },
      {
        key: "B",
        text: "The provider, because it owns the hardware the machines run on",
        explanation:
          "Incorrect. Owning the hardware makes the provider responsible for the facility and the hypervisor. The guest operating system the customer installed is above that boundary."
      },
      {
        key: "C",
        text: "The provider, because patching is always part of a service level agreement",
        explanation:
          "Incorrect. An SLA sets measurable commitments such as availability and support response. It does not move the responsibility boundary unless a managed service is explicitly bought."
      },
      {
        key: "D",
        text: "Neither, because rapid elasticity replaces machines before patches matter",
        explanation:
          "Incorrect. Rapid elasticity means capacity can grow and shrink on demand. Replacing instances can be a patching strategy, but someone still has to supply a patched image."
      }
    ],
    answer: "A",
    sourceNotes: [
      {
        claim: "Cloud security covers service models, deployment models and the shared responsibility model.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario"],
    difficulty: "core"
  }
]);
