/*
 * data/questions/d4.js — Domain 4, Networking and Cloud Security Concepts (21.3%).
 * Cloud security moved into this domain with the outline effective 1 September 2026.
 * Original questions written against the published objectives. Nothing here is copied or reworded
 * from question dumps, flash-card decks or any source that may reproduce real exam items.
 *
 * Coverage: 4.1 networking fundamentals and threats (16 items), 4.2 network security architecture
 * (13 items), 4.3 cloud security (14 items). Every 4.3 item and every zero trust item under 4.2
 * carries the new-in-2026 tag, because no pre-September-2026 study material the user holds covers
 * that material.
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
    tags: ["new-in-2026"],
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
    tags: ["scenario", "new-in-2026"],
    difficulty: "core"
  },

  /* --- 4.1 Networking fundamentals and network security concepts -------- */
  {
    id: "D4-004",
    domain: 4,
    objectiveRef: "4.1",
    stem: "At which OSI layer does an IP address operate, and which device makes forwarding decisions using it?",
    options: [
      { key: "A", text: "The data link layer, and a switch", explanation: "Incorrect. The data link layer deals with frames on the local link and uses MAC addresses, which is exactly what a switch forwards on." },
      { key: "B", text: "The network layer, and a router", explanation: "Correct. IP addresses are network layer identifiers, and a router is the device that uses them to forward traffic between different networks. Keep this apart from MAC addressing, which stays on the local link." },
      { key: "C", text: "The transport layer, and a firewall", explanation: "Incorrect. The transport layer is where TCP, UDP and port numbers live. A firewall commonly inspects both network and transport information, but IP addressing is not a transport layer function." },
      { key: "D", text: "The physical layer, and a cable", explanation: "Incorrect. The physical layer carries the signal itself, as voltages, light or radio. It has no notion of an address of any kind." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "The OSI and TCP/IP models and IP addressing are named under networking fundamentals.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D4-005",
    domain: 4,
    objectiveRef: "4.1",
    stem: "Which statement correctly contrasts TCP with UDP?",
    options: [
      { key: "A", text: "TCP encrypts the data it carries, while UDP sends it in the clear", explanation: "Incorrect. Neither protocol encrypts anything. Confidentiality comes from a layer above, such as TLS, which is why HTTPS exists at all." },
      { key: "B", text: "TCP is used on local networks and UDP across the internet", explanation: "Incorrect. Both are used everywhere. The choice depends on whether the application needs reliability or speed, not on the distance involved." },
      { key: "C", text: "TCP establishes a connection and retransmits lost data in order, while UDP sends datagrams with no handshake and no retransmission", explanation: "Correct. TCP's three-way handshake, sequencing and retransmission suit web pages, email and file transfer. UDP's lack of overhead suits voice, video and DNS lookups, where a late packet is worth less than a fast one." },
      { key: "D", text: "TCP uses port numbers and UDP does not", explanation: "Incorrect. Both use port numbers to identify the destination service; that is a transport layer feature common to the two." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Common ports and protocols are named under networking fundamentals in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D4-006",
    domain: 4,
    objectiveRef: "4.1",
    stem: "A firewall rule permits inbound traffic to a web server on port 443. Which protocol is being allowed?",
    options: [
      { key: "A", text: "SSH, for remote administration", explanation: "Incorrect. SSH listens on port 22. Opening administrative access to the internet would be a separate and much riskier decision." },
      { key: "B", text: "DNS, for name resolution", explanation: "Incorrect. DNS uses port 53. A web server does not need to answer name queries in order to serve pages." },
      { key: "C", text: "Unencrypted web traffic", explanation: "Incorrect. Plain HTTP uses port 80. Allowing 443 specifically is how encrypted web traffic is permitted." },
      { key: "D", text: "HTTPS, which is HTTP carried inside TLS", explanation: "Correct. Port 443 is the standard port for HTTPS, where TLS wraps HTTP to provide confidentiality and integrity in transit plus proof of the server's identity through its certificate." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Common ports and protocols, and web services, are named under networking fundamentals.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D4-007",
    domain: 4,
    objectiveRef: "4.1",
    stem: "An audit finds network switches still being administered over Telnet on port 23. What is the main risk and the standard remedy?",
    options: [
      { key: "A", text: "Telnet is slow; move administration to a faster protocol", explanation: "Incorrect. Performance is irrelevant for a management session of a few kilobytes. The problem is what anybody on the path can read." },
      { key: "B", text: "Telnet carries credentials and commands in cleartext; replace it with SSH on port 22", explanation: "Correct. Anyone able to capture the traffic reads the administrator password and every command. SSH provides the same interactive administration inside an encrypted channel, which is why it replaced Telnet everywhere that matters." },
      { key: "C", text: "Telnet cannot authenticate users; add a password to the switches", explanation: "Incorrect. Telnet does prompt for credentials. The flaw is that it transmits them unprotected, so adding or strengthening the password changes nothing on the wire." },
      { key: "D", text: "Telnet is only a risk from the internet; block port 23 at the perimeter and continue using it internally", explanation: "Incorrect, and it is the complacent answer. Cleartext administration of switches is readable by anyone who reaches the internal network, which is the situation zero trust and segmentation exist to assume." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Common ports and protocols are named under networking fundamentals in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D4-008",
    domain: 4,
    objectiveRef: "4.1",
    stem: "What does DHCP do for a device joining a network?",
    options: [
      { key: "A", text: "It resolves names to IP addresses", explanation: "Incorrect. That is DNS. DHCP may tell the client which DNS server to ask, but it does not answer name queries itself." },
      { key: "B", text: "It encrypts traffic between the device and the gateway", explanation: "Incorrect. DHCP provides configuration, not protection. Encryption would come from a VPN, from WPA3 on Wi-Fi or from TLS above." },
      { key: "C", text: "It automatically issues the client an IP address, subnet mask, default gateway and DNS server", explanation: "Correct. DHCP supplies the whole basic configuration so a device can simply connect. It is also why a rogue DHCP server is dangerous: whoever answers first can nominate themselves as the gateway or the DNS server." },
      { key: "D", text: "It checks the device's patch level before allowing it on the network", explanation: "Incorrect. Posture checking before admission is network access control, which is a separate control described under network security architecture." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "DNS and DHCP are named under networking fundamentals in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D4-009",
    domain: 4,
    objectiveRef: "4.1",
    stem: "An internal server has an address in a private range and reaches the internet through the organisation's router. Which statement is accurate?",
    options: [
      { key: "A", text: "Private addresses are not routed on the internet, so outbound traffic is translated to a public address, and the server is not directly reachable from outside unless something was configured to allow it", explanation: "Correct. Network address translation rewrites the private source address on the way out. The resulting lack of direct inbound reachability is a useful side effect, not a security control in itself, since an outbound connection from a compromised host still works perfectly well." },
      { key: "B", text: "Private addressing encrypts traffic leaving the network", explanation: "Incorrect. Address translation rewrites headers; it has nothing to do with confidentiality. The payload is exactly as readable as it was before." },
      { key: "C", text: "A private address makes the server immune to attack", explanation: "Incorrect. Phishing, malicious downloads, malware brought in on a device and lateral movement from another internal host all reach a privately addressed server without any inbound connection from the internet." },
      { key: "D", text: "Private addresses can be used on the internet provided no two organisations choose the same one", explanation: "Incorrect. The ranges are reserved for internal use by definition and are not routed across the internet at all, whatever any organisation chooses." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "IP addressing is named under networking fundamentals in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "stretch"
  },
  {
    id: "D4-010",
    domain: 4,
    objectiveRef: "4.1",
    stem: "Which pairing of email protocols to their function is correct?",
    options: [
      { key: "A", text: "SMTP retrieves mail to a client; IMAP transfers it between servers", explanation: "Incorrect. The two roles are reversed, which is the most common confusion in this topic." },
      { key: "B", text: "POP3 transfers mail between servers; SMTP retrieves it to a client", explanation: "Incorrect. POP3 is a retrieval protocol and SMTP is the transfer protocol, so both halves are the wrong way round." },
      { key: "C", text: "HTTPS transfers mail between servers; SMTP retrieves it", explanation: "Incorrect. Webmail is read over HTTPS in a browser, but that is a web interface to a mailbox rather than a mail transfer protocol, and SMTP does not retrieve." },
      { key: "D", text: "SMTP sends and transfers mail between servers; IMAP or POP3 retrieves it to a client", explanation: "Correct. SMTP moves messages toward the recipient's mailbox, while IMAP (which leaves mail on the server and syncs) or POP3 (which typically downloads it) fetches it for reading. None of them authenticates the sender by default, which is why sender spoofing is easy and phishing works." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Web and email services are named under networking fundamentals in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D4-011",
    domain: 4,
    objectiveRef: "4.1",
    stem: "A cafe offers an open Wi-Fi network with no password. What does that mean for a customer's traffic?",
    options: [
      { key: "A", text: "The traffic is protected because each customer gets a different IP address", explanation: "Incorrect. Addressing says nothing about confidentiality. Different addresses on the same radio channel are all equally audible." },
      { key: "B", text: "Nothing is encrypted at the wireless layer, so anyone in range can capture the traffic, and only encryption above it such as HTTPS or a VPN protects the content", explanation: "Correct. An open network encrypts nothing over the air, which is the position an on-path or passive-capture attacker wants. WPA3, or WPA2 as the acceptable older option, would encrypt the link; WEP is broken and should never be used." },
      { key: "C", text: "The traffic is encrypted automatically by the modern Wi-Fi standard", explanation: "Incorrect. Opportunistic encryption exists in newer standards but cannot be assumed, and an open network as described offers no authentication of the access point either." },
      { key: "D", text: "Only the cafe's staff can see the traffic, because they own the equipment", explanation: "Incorrect. Radio does not respect ownership. Anybody within range with ordinary equipment can listen, including from outside the building." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Wi-Fi is named under networking fundamentals, alongside common network threats.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D4-012",
    domain: 4,
    objectiveRef: "4.1",
    stem: "A manager says that because remote staff use a VPN, their laptops are safe. Which correction is accurate?",
    options: [
      { key: "A", text: "A VPN is unnecessary once laptops have full disk encryption", explanation: "Incorrect. Disk encryption protects data at rest on a lost or stolen device. It does nothing for traffic crossing an untrusted network, which is the problem a VPN addresses." },
      { key: "B", text: "A VPN authenticates the user more strongly than a password, so the laptop is trusted", explanation: "Incorrect. A VPN authenticates whoever presents the VPN credentials, which may itself be only a password. It says nothing about the state of the machine." },
      { key: "C", text: "A VPN encrypts traffic in transit, but does not inspect it for malware, prove the device is healthy, or help if the laptop is already compromised", explanation: "Correct. The tunnel protects the path across a network you do not control. A compromised laptop simply carries its compromise inside the tunnel, which is precisely the assumption zero trust removes by checking the device and the request rather than the connection." },
      { key: "D", text: "A VPN replaces the need for endpoint protection because traffic is tunnelled to the office", explanation: "Incorrect, and backwards. Tunnelling an infected device into the corporate network makes endpoint protection and posture checking more important, not less." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "A VPN as an encrypted tunnel over an untrusted network is named under this objective.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D4-013",
    domain: 4,
    objectiveRef: "4.1",
    stem: "A booking site is flooded with junk requests from tens of thousands of compromised home devices worldwide and becomes unreachable. Which description fits, and why is blocking the source difficult?",
    options: [
      { key: "A", text: "A distributed denial of service from a botnet, so there is no single source address to block", explanation: "Correct. A distributed attack arrives from very many hosts at once, which is what makes a single block rule useless. Mitigation means filtering upstream, using a scrubbing service or absorbing the volume with capacity, and it is an availability attack: nothing is read or altered." },
      { key: "B", text: "An on-path attack, because the attacker sits between users and the site", explanation: "Incorrect. An on-path attacker intercepts a conversation to read or change it. Here the conversation is being drowned out rather than intercepted." },
      { key: "C", text: "A spoofing attack, because the requests pretend to be customers", explanation: "Incorrect as the primary description. Source addresses in flood traffic are often spoofed, but the attack is defined by the exhaustion of the service, not by the forged identifier." },
      { key: "D", text: "A worm, because it spread to tens of thousands of devices", explanation: "Incorrect. A worm may well be how the devices were recruited, which is a separate earlier compromise. The attack on the booking site is the flood itself." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Common threats named here include denial of service and distributed denial of service.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D4-014",
    domain: 4,
    objectiveRef: "4.1",
    stem: "An email arrives that appears to come from the finance director's address but originated elsewhere. Which threat does this illustrate?",
    options: [
      { key: "A", text: "Malware, because the message is hostile", explanation: "Incorrect unless the message carries hostile software. Forging the sender is the technique in question; malware is a different category of threat." },
      { key: "B", text: "A denial of service against the mail system", explanation: "Incorrect. A single deceptive message does not affect the availability of the mail service for anyone." },
      { key: "C", text: "An on-path attack on the mail traffic", explanation: "Incorrect. Nobody intercepted a conversation in transit; a new message was injected with a forged identifier." },
      { key: "D", text: "Spoofing, the forging of an identifier to impersonate a trusted source", explanation: "Correct. Spoofing covers a forged email sender, source IP address, MAC address or Wi-Fi network name. Email is particularly exposed because the base protocol does not authenticate the sender, which is why sender authentication records and user reporting both matter." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Spoofing is named among the common network threats in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D4-015",
    domain: 4,
    objectiveRef: "4.1",
    stem: "An attacker positions themselves so that a customer's session to a bank passes through their equipment, where they can read and alter it while both ends believe the conversation is private. What is this, and what defeats it?",
    options: [
      { key: "A", text: "A denial of service; defeated by upstream filtering", explanation: "Incorrect. Nothing is being made unavailable. The session continues to work, which is exactly what makes the attack hard to notice." },
      { key: "B", text: "An on-path (man-in-the-middle) attack; defeated by strong encryption with proper certificate validation", explanation: "Correct. The attacker's advantage is position, so the countermeasure is to make the position worthless: encrypt the session and validate the server's certificate, so intercepted traffic is unreadable and an impostor endpoint is rejected rather than silently accepted." },
      { key: "C", text: "A worm; defeated by patching", explanation: "Incorrect. A worm is self-spreading software. Patching is valuable but it is not what protects a session from interception." },
      { key: "D", text: "Spoofing; defeated by changing the customer's password", explanation: "Incorrect. A forged identifier may be part of how the position was obtained, but a new password crossing the same intercepted path is captured just as the old one was." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "On-path or man-in-the-middle attacks are named among the common network threats.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D4-016",
    domain: 4,
    objectiveRef: "4.1",
    stem: "Overnight, hostile software spreads from one server to two hundred others across the network with nobody opening anything. Which malware category does that behaviour identify?",
    options: [
      { key: "A", text: "A virus", explanation: "Incorrect. A virus attaches to a host file and generally needs a user to run or open something, which is the step the scenario explicitly excludes." },
      { key: "B", text: "A trojan", explanation: "Incorrect. A trojan is hostile software disguised as something the user wants, so it depends on the user choosing to install or run it." },
      { key: "C", text: "A worm", explanation: "Correct. A worm propagates across a network by itself, typically by exploiting a vulnerable service, with no user action required. That self-spreading property is why it is contained with segmentation and patching rather than with user awareness." },
      { key: "D", text: "Spyware", explanation: "Incorrect. Spyware is defined by what it does once present, which is observing the user, rather than by spreading itself between machines." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Malware is named among the common network threats in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "NIST defines the malware categories used here.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D4-017",
    domain: 4,
    objectiveRef: "4.1",
    stem: "What is the practical difference between a MAC address and an IP address?",
    options: [
      { key: "A", text: "A MAC address identifies an interface on the local link and does not cross a router; an IP address identifies a host on a network and is what routing uses", explanation: "Correct. Frames are delivered locally by MAC address, and packets are delivered between networks by IP address. The distinction explains why a switch forwards on one and a router on the other, and it is tested repeatedly in different disguises." },
      { key: "B", text: "A MAC address is assigned by DHCP and an IP address is burned into the hardware", explanation: "Incorrect. These are the wrong way round: the hardware identifier is the MAC address, and DHCP issues the IP configuration." },
      { key: "C", text: "A MAC address is used on wireless networks and an IP address on wired ones", explanation: "Incorrect. Both wired and wireless links use MAC addressing at the link layer and IP addressing above it." },
      { key: "D", text: "A MAC address cannot be changed, so it is a reliable identity for access control", explanation: "Incorrect. A MAC address can be changed in software, which is why MAC filtering is a weak control and why MAC spoofing is listed as a threat." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "The OSI and TCP/IP models and IP addressing are named under networking fundamentals.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D4-018",
    domain: 4,
    objectiveRef: "4.1",
    stem: "Which description of a switch, a router and a firewall is correct?",
    options: [
      { key: "A", text: "A switch connects networks, a router forwards frames locally, a firewall assigns addresses", explanation: "Incorrect. The switch and router roles are swapped, and address assignment is the job of DHCP rather than a firewall." },
      { key: "B", text: "All three forward traffic identically and differ only in speed", explanation: "Incorrect. They operate on different information at different layers, which is precisely why a network needs all three." },
      { key: "C", text: "A switch encrypts local traffic, a router authenticates users, a firewall scans for malware", explanation: "Incorrect. None of those is the defining function. Some firewalls do inspect content, but that is an added capability rather than what makes it a firewall." },
      { key: "D", text: "A switch forwards frames on the local link by MAC address, a router forwards packets between networks by IP address, and a firewall permits or denies traffic according to a policy", explanation: "Correct. The three map onto the layers: link, network, and a policy decision point that usually examines network and transport information, such as source, destination and port, and denies anything the rule base does not explicitly permit." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Networking fundamentals and network security concepts are the scope of this objective.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },

  /* --- 4.2 Network security architecture -------------------------------- */
  {
    id: "D4-019",
    domain: 4,
    objectiveRef: "4.2",
    stem: "An attacker compromises a receptionist's PC, then reaches the payment processing servers from it because every internal machine can speak to every other. Which control was missing?",
    options: [
      { key: "A", text: "A VPN for remote access", explanation: "Incorrect. A VPN protects traffic crossing an untrusted network. The attacker was already inside, so a tunnel would have changed nothing." },
      { key: "B", text: "Segmentation, so that payment systems sit in their own zone with only the flows the business needs permitted", explanation: "Correct. Lateral movement from somewhere unimportant to something valuable is the signature of a flat network. Putting payment processing in its own firewalled zone or VLAN means a compromised reception PC has nothing to talk to." },
      { key: "C", text: "Stronger passwords on the reception PC", explanation: "Incorrect for the question asked. Better credentials might have delayed the first compromise, but the question is why that compromise reached the payment servers." },
      { key: "D", text: "A larger log retention period", explanation: "Incorrect. Longer retention improves the investigation after the event. It prevents no movement at all." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Segmentation with firewall zones and VLANs is named under network security architecture.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D4-020",
    domain: 4,
    objectiveRef: "4.2",
    stem: "What does a VLAN achieve?",
    options: [
      { key: "A", text: "It encrypts traffic between the devices in it", explanation: "Incorrect. A VLAN separates traffic logically; it does not protect its confidentiality. Encryption has to come from a protocol above." },
      { key: "B", text: "It gives each device a public IP address", explanation: "Incorrect. Addressing is a separate matter. A VLAN is about which devices share a broadcast domain, not about which addresses they hold." },
      { key: "C", text: "It separates devices into different logical networks on shared physical switching, so traffic between them must be routed and can therefore be filtered", explanation: "Correct. The same cabling and switches carry several logical networks, and crossing between them requires routing, which gives a natural place to apply a policy. It is the everyday building block of segmentation." },
      { key: "D", text: "It guarantees that devices in different VLANs can never communicate", explanation: "Incorrect. They communicate as soon as routing between them is configured, which is usually the intention. The gain is that the traffic now passes a control point." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "VLANs are named as a segmentation mechanism under network security architecture.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D4-021",
    domain: 4,
    objectiveRef: "4.2",
    stem: "A security team wants to control which individual application servers may speak to which database servers inside the same data centre. Which approach fits?",
    options: [
      { key: "A", text: "Tighten the perimeter firewall rules", explanation: "Incorrect. The perimeter firewall only sees traffic crossing the boundary. Server-to-server traffic inside the data centre never passes it." },
      { key: "B", text: "Deploy a VPN between the application and database tiers", explanation: "Incorrect for this purpose. A tunnel would encrypt the traffic, which may be worthwhile, but it does not decide which server may reach which." },
      { key: "C", text: "Place all the servers in one VLAN so they are easier to manage", explanation: "Incorrect, and it is the opposite of what is wanted. A shared VLAN lets every server reach every other, which is the condition being removed." },
      { key: "D", text: "Micro-segmentation, applying policy around individual workloads", explanation: "Correct. Micro-segmentation sets rules per workload rather than per network zone, which is how east-west traffic between servers is controlled. It is also one of the practical building blocks of a zero trust architecture." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Micro-segmentation is named under network security architecture in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D4-022",
    domain: 4,
    objectiveRef: "4.2",
    stem: "Where should an organisation place a web server that must be reachable from the internet?",
    options: [
      { key: "A", text: "In a DMZ (screened subnet), filtered from both the internet and the internal network", explanation: "Correct. The pattern exists so that compromising a public service gives a foothold in a zone holding nothing else and unable to open arbitrary connections inward. Filtering on both sides is the essential part; a DMZ that can freely reach the inside is not doing its job." },
      { key: "B", text: "On the internal network, protected by the perimeter firewall", explanation: "Incorrect. The server is deliberately exposed to the internet, so compromising it would place the attacker directly among internal systems." },
      { key: "C", text: "On the same segment as the operational technology, which is already tightly controlled", explanation: "Incorrect, and it is the most dangerous option offered. OT is segregated because its availability and safety are critical; an internet-facing service has no business sharing that segment." },
      { key: "D", text: "Outside the organisation's network entirely, with no firewall in front of it", explanation: "Incorrect. Hosting it elsewhere does not remove the need for filtering, patching and monitoring, and removing the firewall abandons the control over what may reach it." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "The DMZ or screened subnet is named under network security architecture.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D4-023",
    domain: 4,
    objectiveRef: "4.2",
    stem: "What does network access control (NAC) do?",
    options: [
      { key: "A", text: "It encrypts all traffic on the local network", explanation: "Incorrect. NAC decides about admission. Whether traffic is encrypted afterwards is a separate question answered by other protocols." },
      { key: "B", text: "It checks a joining device's identity and security posture against policy, then admits it to the right zone, quarantines it or refuses it", explanation: "Correct. Posture means patch level, encryption, endpoint protection and configuration at the moment of connection. NAC is how an unmanaged personal laptop or a visitor's phone is kept off the segment holding production systems." },
      { key: "C", text: "It assigns IP addresses to devices as they connect", explanation: "Incorrect. That is DHCP. NAC may influence which network, and therefore which address range, a device ends up in, but issuing the configuration is not its function." },
      { key: "D", text: "It blocks known malicious websites for every user", explanation: "Incorrect. Filtering outbound web access is a separate control; NAC governs what gets onto the network in the first place." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Network access control is named under network security architecture in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D4-024",
    domain: 4,
    objectiveRef: "4.2",
    stem: "An office installs thirty network cameras that ship with a default administrative password, receive firmware updates rarely, and cannot run any security software. They are plugged into the same network as the finance systems. What should be done?",
    options: [
      { key: "A", text: "Accept the risk, because cameras hold no business data", explanation: "Incorrect. The data on the device is not the risk. A camera with default credentials on a flat network is a foothold inside the perimeter and a candidate for recruitment into a botnet." },
      { key: "B", text: "Install endpoint protection on each camera", explanation: "Incorrect. The scenario states they cannot run it, which is typical of such devices and is exactly why the answer has to be architectural rather than agent-based." },
      { key: "C", text: "Change the default credentials and move the cameras onto their own segment, permitting only the specific flows the video system needs", explanation: "Correct. When a device class cannot be hardened or patched like a computer, you contain it. Changing defaults removes the trivial compromise, and isolating the devices on their own segment means that compromising one reaches neither finance nor anything else of value." },
      { key: "D", text: "Give the cameras public IP addresses so they are managed outside the corporate network", explanation: "Incorrect, and considerably worse. Exposing unpatchable devices with default credentials directly to the internet is how camera botnets are built." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Internet of Things considerations are named under network security architecture.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D4-025",
    domain: 4,
    objectiveRef: "4.2",
    stem: "Why is a factory's operational technology network treated differently from the office network?",
    options: [
      { key: "A", text: "Because operational technology holds more confidential data", explanation: "Incorrect. It usually holds less. Process and control data is rarely the sensitive material; the consequence of interference is what matters." },
      { key: "B", text: "Because operational technology devices are easier to patch than office computers", explanation: "Incorrect, and backwards. They are typically harder: vendor-certified, long-lived and often impossible to restart during production." },
      { key: "C", text: "Because operational technology is not connected to any network", explanation: "Incorrect. Modern industrial systems are networked for monitoring and control, which is precisely why their segregation has to be designed rather than assumed." },
      { key: "D", text: "Because it controls physical processes, so availability and safety come first and an unplanned reboot can stop production or injure somebody", explanation: "Correct. The usual priority order flips, patching waits for a maintenance window, and monitoring is passive rather than intrusive. The architectural answer is strict segmentation from the corporate network with tightly controlled, often one-directional paths." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Operational technology considerations are named under network security architecture.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "stretch"
  },
  {
    id: "D4-026",
    domain: 4,
    objectiveRef: "4.2",
    stem: "Which situation best illustrates defence in depth?",
    options: [
      { key: "A", text: "A phishing email reaches a user, but the attachment is blocked by endpoint protection, the account requires a second factor, and the segment the machine sits in cannot reach the finance systems", explanation: "Correct. Several independent layers each have to fail before the asset is exposed, which is the whole idea. Note that none of them is relied upon alone and each works by a different mechanism, which is what makes them independent rather than merely numerous." },
      { key: "B", text: "A single next-generation firewall inspects all traffic entering and leaving the network", explanation: "Incorrect. However capable, one device inspecting one boundary is a single layer and a single point of failure." },
      { key: "C", text: "Every user is required to change their password every month", explanation: "Incorrect. This is one control, applied repeatedly, and current guidance questions its value in any case." },
      { key: "D", text: "Backups are taken nightly and stored on the same server as the data", explanation: "Incorrect. A backup on the same server shares the fate of the original, so the second copy adds no independent layer at all." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Defence in depth is named under network security architecture in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D4-027",
    domain: 4,
    objectiveRef: "4.2",
    stem: "Which set of assumptions describes a zero trust architecture?",
    options: [
      { key: "A", text: "The internal network is trusted, the internet is not, and the firewall marks the boundary between them", explanation: "Incorrect. That is the traditional perimeter model zero trust was created to replace, and it fails as soon as one device inside the boundary is compromised." },
      { key: "B", text: "A breach is always possible, the network is hostile wherever it is, and every request is authenticated and authorised explicitly on its own merits", explanation: "Correct. Assume breach, treat location as meaningless, and verify explicitly at each request using identity, device state, resource sensitivity and context, granting narrowly and re-evaluating continuously. In practice it is assembled from strong identity with multi-factor authentication, device posture checks, micro-segmentation, encryption and logging." },
      { key: "C", text: "No user is ever granted access to anything without a manager present", explanation: "Incorrect. Zero trust is not an absence of access; it is access granted per request on evidence rather than inherited from a network position." },
      { key: "D", text: "All trust decisions are delegated to the VPN concentrator", explanation: "Incorrect. Concentrating the decision at a tunnel endpoint reproduces the perimeter assumption, since anything that gets through the tunnel is then trusted." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Zero trust means network location grants no implicit trust.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "NIST zero trust architecture guidance anchors this definition.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center (SP 800-207)", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition"],
    difficulty: "core"
  },
  {
    id: "D4-028",
    domain: 4,
    objectiveRef: "4.2",
    stem: "A vendor tells a board that buying its appliance will make the organisation zero trust. What is the correct response?",
    options: [
      { key: "A", text: "Agree, provided the appliance is placed at the perimeter", explanation: "Incorrect. Anything placed at the perimeter and relied upon reinforces the location-based trust that zero trust removes." },
      { key: "B", text: "Agree, because zero trust is defined by continuous traffic inspection", explanation: "Incorrect. Inspection is useful but it is not the definition. Zero trust is about how each access decision is made, not about watching the traffic afterwards." },
      { key: "C", text: "Disagree: zero trust is an architectural approach assembled from identity, device posture, segmentation, encryption and logging, not a product", explanation: "Correct. Individual products contribute, but the change is in how access decisions are made across the estate. Treating it as a purchase is the misconception the topic is most often tested on, and it leaves the implicit trust in place behind a new box." },
      { key: "D", text: "Disagree, because zero trust applies only to cloud environments", explanation: "Incorrect reasoning, even though the conclusion is right. Zero trust applies to internal networks, remote access and cloud alike; it is not scoped to one hosting model." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Zero trust means no implicit trust is granted from network location.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "NIST describes zero trust as an architecture rather than a single product.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center (SP 800-207)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "stretch"
  },
  {
    id: "D4-029",
    domain: 4,
    objectiveRef: "4.2",
    stem: "A team is assembling a training dataset of customer records and support transcripts to build an internal AI model. Where should that dataset live?",
    options: [
      { key: "A", text: "On the general company file share, so every team that might need it can reach it", explanation: "Incorrect. A general share gives the dataset the widest possible audience, which is the opposite of what a concentrated copy of sensitive records needs." },
      { key: "B", text: "On the data scientists' laptops, so the work is faster", explanation: "Incorrect. Copies on endpoints multiply the places a breach can occur, travel outside the building and are rarely encrypted, logged or deleted afterwards." },
      { key: "C", text: "In a public cloud storage bucket with a long, hard-to-guess URL", explanation: "Incorrect. Obscurity is not access control. A link is forwarded, logged, indexed or guessed, and the bucket has no idea who is reading it." },
      { key: "D", text: "In a segmented, protected environment with its own access control, restricted flows, encryption and access logging", explanation: "Correct. The September 2026 outline asks specifically about keeping AI training data in a protected network environment. The dataset is a concentrated copy of exactly the material you most want to keep, so it gets its own segment, only the flows the pipeline needs, encryption at rest and in transit, and a record of who touched it." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Keeping AI training data inside a protected network environment is named under this objective.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "AI material was added across every CC domain in the 2026 update.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["ai", "new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D4-030",
    domain: 4,
    objectiveRef: "4.2",
    stem: "A data scientist working inside the protected training environment wants to upload a sample of the training data to a free online service to test an idea quickly. Which combination of controls addresses this properly?",
    options: [
      { key: "A", text: "Egress filtering that prevents the protected segment from sending data to unapproved destinations, plus a policy and awareness training covering the same action from any other device", explanation: "Correct. The network control stops the convenient route and the policy covers the inconvenient one, because the same upload from a home connection bypasses the segment entirely. Treat sending data to an outside service as an export of that data, regardless of how good the intention was." },
      { key: "B", text: "Nothing, because the data never leaves the organisation when it is only a sample", explanation: "Incorrect. A sample of personal or proprietary records is still those records, and uploading it hands a copy to a third party under whatever terms that service chooses." },
      { key: "C", text: "A VPN on the data scientist's machine, so the upload is encrypted in transit", explanation: "Incorrect, and it misses the point. Encrypting the path protects the data from eavesdroppers while delivering it intact to exactly the destination that should not have it." },
      { key: "D", text: "A faster internal approval process, so the upload can be reviewed within a day", explanation: "Incorrect as the control. Review of a proposed export is sensible, but on its own it is a process with no enforcement behind it, so the first impatient afternoon defeats it." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Keeping AI training data inside a protected network environment is named under this objective.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "AI material was added across every CC domain in the 2026 update.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["ai", "new-in-2026", "scenario"],
    difficulty: "stretch"
  },

  /* --- 4.3 Cloud security ----------------------------------------------- */
  {
    id: "D4-031",
    domain: 4,
    objectiveRef: "4.3",
    stem: "A provider meters storage and compute consumption hourly and bills the customer for what was used. Which essential cloud characteristic is this?",
    options: [
      { key: "A", text: "Resource pooling", explanation: "Incorrect. Resource pooling is the provider serving many customers from shared, multi-tenant infrastructure. Billing is a consequence of measuring that use, not the pooling itself." },
      { key: "B", text: "Measured service", explanation: "Correct. Measured service means usage is metered, monitored and charged according to consumption, which is what turns capacity into an operating cost rather than a capital purchase." },
      { key: "C", text: "Rapid elasticity", explanation: "Incorrect. Elasticity is the ability to scale capacity out and back quickly. Metering is how that changing use is quantified, but the two characteristics are listed separately." },
      { key: "D", text: "Broad network access", explanation: "Incorrect. Broad network access means the service is reachable over the network from standard devices, which says nothing about how it is billed." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "The five essential characteristics are named under cloud security in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The five essential characteristics follow the NIST cloud definition.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center (SP 800-145)", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition"],
    difficulty: "core"
  },
  {
    id: "D4-032",
    domain: 4,
    objectiveRef: "4.3",
    stem: "A retailer's web platform automatically runs forty servers during a sale and four afterwards, without anyone ordering hardware. Which characteristic does that demonstrate?",
    options: [
      { key: "A", text: "Broad network access", explanation: "Incorrect. That characteristic is about the service being reachable over the network from ordinary devices, not about how much capacity is running." },
      { key: "B", text: "Measured service", explanation: "Incorrect, though it is closely related. Metering is how the varying use is billed; the characteristic described is the ability for it to vary at all." },
      { key: "C", text: "Rapid elasticity", explanation: "Correct. Capacity scales out and back quickly so that resources appear effectively unlimited from the customer's side. It is why cloud suits bursty demand, and why a capacity plan becomes a cost plan." },
      { key: "D", text: "Resource pooling", explanation: "Incorrect as the answer to this question. Pooling is what makes the provider able to offer the spare capacity, but the characteristic being demonstrated is the customer's fast scaling." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Rapid elasticity is one of the five essential characteristics named under cloud security.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D4-033",
    domain: 4,
    objectiveRef: "4.3",
    stem: "A development team creates a test database through a web console in minutes, with no request to the provider and no conversation with a human. Which characteristic is this?",
    options: [
      { key: "A", text: "Resource pooling", explanation: "Incorrect. Pooling describes shared multi-tenant infrastructure behind the service, which the team never sees." },
      { key: "B", text: "Measured service", explanation: "Incorrect. The database will certainly be metered, but what the scenario describes is how it was obtained." },
      { key: "C", text: "Rapid elasticity", explanation: "Incorrect. Elasticity is about capacity growing and shrinking with demand, not about provisioning without a human in the way." },
      { key: "D", text: "On-demand self-service", explanation: "Correct. The customer provisions capacity themselves without human interaction with the provider. It is also the characteristic that creates shadow IT, because anyone with a card can stand up infrastructure the security team never hears about, which is why cloud governance starts with knowing what exists." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "On-demand self-service is one of the five essential characteristics named under cloud security.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition"],
    difficulty: "core"
  },
  {
    id: "D4-034",
    domain: 4,
    objectiveRef: "4.3",
    stem: "An organisation runs a virtualisation platform in its own data centre. Teams provision machines themselves from a catalogue, capacity scales automatically, usage is metered and charged back to departments, and it is reachable across the corporate network. Is this cloud?",
    options: [
      { key: "A", text: "Yes, it is a private cloud, because it exhibits the five essential characteristics and serves one organisation exclusively", explanation: "Correct. The deployment model says who the environment is for, not where the hardware sits. Self-service, broad network access, pooling, elasticity and metering are what distinguish cloud from ordinary hosting, and a single-organisation environment with all five is a private cloud whether it is internally or externally hosted." },
      { key: "B", text: "No, because cloud by definition means a third-party provider", explanation: "Incorrect. Private cloud is one of the recognised deployment models precisely because exclusivity of use, not ownership of the building, is what defines it." },
      { key: "C", text: "No, because the hardware is owned rather than rented", explanation: "Incorrect. How the hardware was financed is irrelevant to the definition. Chargeback shows the consumption is metered, which is the characteristic that matters here." },
      { key: "D", text: "Yes, it is a community cloud, because several departments share it", explanation: "Incorrect. A community cloud is shared by distinct organisations with a common concern. Departments of one organisation are still one organisation." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Deployment models named under cloud security are public, private, hybrid and community.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The five essential characteristics and deployment models follow the NIST cloud definition.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center (SP 800-145)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "stretch"
  },
  {
    id: "D4-035",
    domain: 4,
    objectiveRef: "4.3",
    stem: "A firm subscribes to a hosted email and document suite. Staff use it through a browser and the firm manages nothing but its own users and settings. Which service model is this?",
    options: [
      { key: "A", text: "Infrastructure as a service", explanation: "Incorrect. IaaS gives the customer virtual machines, storage and networking to build on, which means owning and patching a guest operating system. Nothing like that is described." },
      { key: "B", text: "Software as a service", explanation: "Correct. SaaS delivers a finished application. The provider owns almost the whole stack, and the customer owns its data, its user accounts and the configuration choices it makes, which is precisely where the firm's responsibility lies." },
      { key: "C", text: "Platform as a service", explanation: "Incorrect. PaaS supplies a runtime or platform on which the customer deploys its own code. The firm is not developing anything; it is consuming a finished product." },
      { key: "D", text: "A private cloud", explanation: "Incorrect. That is a deployment model answering who the environment serves, not a service model answering how much of the stack is rented." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Service models named under cloud security are IaaS, PaaS and SaaS.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition"],
    difficulty: "core"
  },
  {
    id: "D4-036",
    domain: 4,
    objectiveRef: "4.3",
    stem: "A development team deploys its application code to a managed runtime. The provider operates the servers, the operating system and the database engine, and the team never patches any of them. Which service model is in use?",
    options: [
      { key: "A", text: "Software as a service", explanation: "Incorrect. Under SaaS the application itself comes from the provider. Here the customer is writing and deploying the application." },
      { key: "B", text: "Infrastructure as a service", explanation: "Incorrect. Under IaaS the customer would own and patch the guest operating system, which the scenario explicitly places with the provider." },
      { key: "C", text: "Platform as a service", explanation: "Correct. PaaS supplies a managed platform or runtime: the provider owns everything up to and including the operating system and platform software, and the customer owns its code, its configuration and its data. Those three remain the customer's responsibility however managed the platform is." },
      { key: "D", text: "A hybrid cloud", explanation: "Incorrect. Hybrid is a deployment model describing a combination of private and public environments, not how much of the stack the provider runs." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Service models named under cloud security are IaaS, PaaS and SaaS.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition"],
    difficulty: "core"
  },
  {
    id: "D4-037",
    domain: 4,
    objectiveRef: "4.3",
    stem: "A vulnerability is announced in a hosted collaboration application used by thousands of organisations. Under the shared responsibility model for SaaS, who applies the fix, and what remains with the customer?",
    options: [
      { key: "A", text: "The customer patches the application; the provider updates the underlying servers", explanation: "Incorrect. The customer has no access to the application's code or servers under SaaS, so it could not apply such a patch even if it wanted to." },
      { key: "B", text: "Neither party, because the provider's service level agreement transfers the risk to its insurer", explanation: "Incorrect. An SLA sets commitments on service performance, and insurance moves money. Neither patches software nor removes the customer's obligations." },
      { key: "C", text: "The customer, because responsibility for its own data always includes the software holding it", explanation: "Incorrect. Responsibility for the data does not extend to code the customer cannot touch. The boundary follows the service model, not the sensitivity of the data." },
      { key: "D", text: "The provider patches the application, and the customer remains responsible for its data, its accounts and permissions, and its configuration", explanation: "Correct. The provider secures the cloud, meaning the application and the infrastructure it runs on. The customer secures what it puts in the cloud, which is why the useful follow-up question after any announcement is whether its own sharing settings, permissions and sign-in protections are sound." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "The shared security and responsibility model is named under cloud security in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D4-038",
    domain: 4,
    objectiveRef: "4.3",
    stem: "Six regional health authorities jointly fund a cloud environment built to meet the single set of regulatory requirements they all share. Which deployment model is that?",
    options: [
      { key: "A", text: "Community cloud", explanation: "Correct. A community cloud is shared by several organisations with a common concern, such as the same regulatory or mission requirement, so they share the cost of meeting it. It sits between private, which serves one organisation, and public, which serves anybody." },
      { key: "B", text: "Public cloud", explanation: "Incorrect. A public cloud serves many unrelated customers. Here the participants are a defined group with a shared requirement." },
      { key: "C", text: "Private cloud", explanation: "Incorrect. A private cloud is used exclusively by one organisation. Six separate authorities are six organisations." },
      { key: "D", text: "Hybrid cloud", explanation: "Incorrect. Hybrid means combining two deployment models with a path between them, which nothing in the scenario describes." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Deployment models named under cloud security are public, private, hybrid and community.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition"],
    difficulty: "core"
  },
  {
    id: "D4-039",
    domain: 4,
    objectiveRef: "4.3",
    stem: "An insurer keeps policy records in its own private cloud for regulatory reasons but runs its public quotation website in a public cloud, with a controlled link between them. What is this arrangement?",
    options: [
      { key: "A", text: "A community cloud, because two environments are shared", explanation: "Incorrect. A community cloud is shared by several organisations with a common requirement. One organisation using two environments is a different thing." },
      { key: "B", text: "A hybrid cloud, combining private and public with a means for workloads or data to move between them", explanation: "Correct. Hybrid is the deployment model for exactly this pattern: regulated data stays in the private side while variable public-facing load sits in the public side. The link between them is the part that needs the security attention, because it is where the two trust levels meet." },
      { key: "C", text: "Two separate private clouds", explanation: "Incorrect. The quotation site runs on shared infrastructure serving many unrelated customers, which makes it public rather than private." },
      { key: "D", text: "Infrastructure as a service", explanation: "Incorrect. That is a service model describing how much of the stack is rented, not how the environments are deployed and combined." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Deployment models named under cloud security are public, private, hybrid and community.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D4-040",
    domain: 4,
    objectiveRef: "4.3",
    stem: "Why does resource pooling make isolation between tenants a central concern in a public cloud?",
    options: [
      { key: "A", text: "Because customers can see each other's billing information", explanation: "Incorrect. Billing records are per customer. The concern is about the shared infrastructure beneath the services, not about commercial data." },
      { key: "B", text: "Because pooled resources are never encrypted", explanation: "Incorrect. Encryption is available and often enabled by default. Isolation matters whether or not the data is encrypted." },
      { key: "C", text: "Because many unrelated customers are served from the same physical infrastructure, so logical separation is what keeps one tenant out of another's data", explanation: "Correct. Multi-tenancy is what makes cloud economics work, and it means the provider's enforcement of separation between tenants is a core duty on the provider's side of the shared responsibility model. It is also why a flaw in the virtualisation or platform layer is treated so seriously." },
      { key: "D", text: "Because resource pooling requires customers to share user accounts", explanation: "Incorrect. Identity remains per customer. Pooling concerns the underlying compute, storage and network capacity." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Resource pooling is one of the five essential characteristics named under cloud security.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The five essential characteristics follow the NIST cloud definition.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center (SP 800-145)", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition"],
    difficulty: "stretch"
  },
  {
    id: "D4-041",
    domain: 4,
    objectiveRef: "4.3",
    stem: "Which responsibilities stay with the customer in every cloud service model, from IaaS through PaaS to SaaS?",
    options: [
      { key: "A", text: "Patching the operating system and the platform software", explanation: "Incorrect. That boundary moves: the customer patches the guest operating system under IaaS, while the provider owns it under PaaS and SaaS." },
      { key: "B", text: "Physical security of the data centre and the hardware", explanation: "Incorrect. The facility, the hardware and the network fabric are the provider's responsibility in all three models." },
      { key: "C", text: "Isolation between tenants on the shared infrastructure", explanation: "Incorrect. Keeping tenants separate is the provider's duty, since only the provider operates the virtualisation and platform layers where that separation is enforced." },
      { key: "D", text: "Its own data and how it is classified and protected, who holds accounts and what they may do, and the configuration choices it makes", explanation: "Correct. Data, identities and configuration never transfer. That is why the great majority of reported cloud exposures are customer-side configuration or access failures rather than provider breaches, and why accountability to customers and regulators stays with the organisation whatever it outsources." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "The shared security and responsibility model is named under cloud security in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition"],
    difficulty: "core"
  },
  {
    id: "D4-042",
    domain: 4,
    objectiveRef: "4.3",
    stem: "A small company cannot recruit security staff and engages a managed service provider to monitor its systems around the clock. What must it keep in mind?",
    options: [
      { key: "A", text: "The work is outsourced but the accountability is not, so it must define the scope precisely, keep its own visibility and retain the right to audit", explanation: "Correct. This is the same rule risk transfer follows: a contract can move the activity and some of the cost, but the obligation to its customers and its regulator stays with the company. Scope, reporting, escalation paths and audit rights are what make the arrangement verifiable rather than hopeful." },
      { key: "B", text: "Responsibility for incidents now rests entirely with the provider", explanation: "Incorrect. Contracting out monitoring does not move the duty to protect the data, and no regulator accepts a supplier as the answer to a breach notification." },
      { key: "C", text: "It no longer needs an incident response plan, because the provider has one", explanation: "Incorrect. The provider's plan covers the provider's actions. The company still has to decide, communicate and recover, which is its own plan's job." },
      { key: "D", text: "Managed providers remove the need for logging, since they watch the systems directly", explanation: "Incorrect, and backwards. The provider's monitoring depends on the logs the company's systems produce, so logging becomes more important rather than less." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Managed service providers are named under cloud security in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D4-043",
    domain: 4,
    objectiveRef: "4.3",
    stem: "What does a service level agreement actually give a cloud customer?",
    options: [
      { key: "A", text: "A guarantee that the service will never be unavailable", explanation: "Incorrect. No SLA promises perfection. It states a target, usually a percentage of a measured period, which by definition allows some unavailability." },
      { key: "B", text: "Measurable commitments on matters such as availability, support response and recovery, with stated remedies, usually service credits, when a target is missed", explanation: "Correct. It makes the provider's performance assessable and gives a contractual consequence for falling short. Read what is excluded, note that credits rarely approach the value of the business lost, and match the targets against the recovery objectives the organisation has set for itself." },
      { key: "C", text: "A transfer of responsibility for the customer's data to the provider", explanation: "Incorrect. Nothing in an SLA moves the ownership of the data or the customer's duty to classify, protect and manage access to it." },
      { key: "D", text: "Compensation for all business losses caused by an outage", explanation: "Incorrect. Remedies are normally capped service credits rather than consequential loss, which is exactly why an SLA manages the relationship and does not by itself protect the business." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Service level agreements are named under cloud security in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["new-in-2026", "definition"],
    difficulty: "core"
  },

  /* --- Manager's answer drill: BEST / MOST / FIRST ------------------------
   * Several options in each of these items are technically defensible. The reasoningRule field
   * names the rung of the ordering ladder on exam.html that decides between them. */
  {
    id: "D4-044",
    domain: 4,
    objectiveRef: "4.2",
    stem:
      "Monitoring shows a workstation on the office network scanning hundreds of internal hosts and attempting logins against file servers. What should the responder do FIRST?",
    options: [
      {
        key: "A",
        text: "Isolate the workstation from the network.",
        explanation:
          "Correct. The machine is actively moving laterally, so every minute it stays connected widens the incident. Isolation stops the spread, keeps the system powered and intact for analysis, and is squarely within a responder's authority."
      },
      {
        key: "B",
        text: "Power the workstation off to stop the activity.",
        explanation:
          "Incorrect. Powering off also stops the activity, and destroys the memory contents, the live network connections and the running processes that tell you what the malware is and whether it reached anywhere else. Isolate rather than shut down."
      },
      {
        key: "C",
        text: "Reimage the workstation from the standard build.",
        explanation:
          "Incorrect. Reimaging is eradication and recovery, and it is where this will probably end. Doing it first destroys the evidence and leaves you unable to say which accounts were used, what was taken, or whether a second machine is doing the same thing."
      },
      {
        key: "D",
        text: "Block the scanned file servers' ports at the firewall.",
        explanation:
          "Incorrect. This reaches for a perimeter control to stop east-west traffic inside the same zone, which the firewall mostly never sees, and it degrades service for every legitimate user while the compromised host keeps going."
      }
    ],
    answer: "A",
    reasoningRule:
      "Containment comes before eradication and recovery. Prefer the containment action that preserves evidence: isolate, do not power off, and do not rebuild until you know the scope.",
    sourceNotes: [
      {
        claim: "Segmentation limits lateral movement; containment precedes eradication and recovery.",
        url: "https://csrc.nist.gov/publications",
        label: "NIST Computer Security Resource Center",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D4-045",
    domain: 4,
    objectiveRef: "4.3",
    stem:
      "A researcher reports that a cloud storage bucket holding customer invoices is readable by anyone on the internet. What should the cloud team do FIRST?",
    options: [
      {
        key: "A",
        text: "Remove the public access so the data stops being exposed.",
        explanation:
          "Correct. The exposure is live and every minute of it is more copies made. Restricting the permission takes one change, stops the bleeding, and does not prevent anything that follows: the access logs, the notification decision and the root-cause work all still happen, against a scope that has stopped growing."
      },
      {
        key: "B",
        text: "Review the access logs to work out who downloaded the invoices.",
        explanation:
          "Incorrect as the first action, and essential as the second. The logs determine the notification obligation, but they take time to analyse and the bucket is open for all of it. Containment first, analysis immediately after."
      },
      {
        key: "C",
        text: "Raise a change request to correct the bucket policy at the next release.",
        explanation:
          "Incorrect. Change control exists to manage risk, not to outrank it. Every change process has an emergency path precisely for a live data exposure, and waiting for a release window here would be using the process as an excuse."
      },
      {
        key: "D",
        text: "Ask the cloud provider to confirm whether the exposure was their fault.",
        explanation:
          "Incorrect. Under the shared responsibility model the customer owns their data, their access configuration and their permissions, so a publicly readable bucket is a customer-side setting. Asking the provider misdirects the first minutes of the response."
      }
    ],
    answer: "A",
    reasoningRule:
      "Stop the exposure first, then investigate. Containment outranks analysis, notification and root cause, and an emergency change path exists so that process never becomes the reason data stayed public.",
    sourceNotes: [
      {
        claim: "Under the shared responsibility model the customer secures their data, accounts and configuration.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D4-046",
    domain: 4,
    objectiveRef: "4.1",
    stem:
      "Sales staff routinely work from hotel and airport networks and reach internal systems from there. Which control BEST protects their traffic in transit?",
    options: [
      {
        key: "A",
        text: "Require a VPN for all remote connections, enforced by policy and by device configuration.",
        explanation:
          "Correct. A VPN builds an encrypted tunnel across the untrusted network, so an eavesdropper on the hotel Wi-Fi sees ciphertext. Enforcing it in both policy and configuration is what makes it the control rather than the suggestion, and transit protection is exactly what the question asks about."
      },
      {
        key: "B",
        text: "Tell staff to avoid public Wi-Fi and use their phone's connection instead.",
        explanation:
          "Incorrect. Advice without enforcement fails the first time the mobile signal is poor, and a mobile network is another network someone else operates. It also leaves the traffic unencrypted, which was the actual problem."
      },
      {
        key: "C",
        text: "Require multi-factor authentication on all the internal systems they reach.",
        explanation:
          "Incorrect for this question, and worth doing anyway. Multi-factor authentication limits what a stolen credential is worth; it does nothing to stop the session itself being read or altered in transit."
      },
      {
        key: "D",
        text: "Enable full-disk encryption on the laptops.",
        explanation:
          "Incorrect. Disk encryption protects data at rest on a lost or stolen laptop. It is a different control for a different risk and has no effect on traffic crossing a hostile network."
      }
    ],
    answer: "A",
    reasoningRule:
      "Match the control to the stated risk, and prefer the one that is enforced over the one that is advised. Read what the question asks: traffic in transit is encryption on the path, not authentication or storage.",
    sourceNotes: [
      {
        claim: "A VPN is an encrypted tunnel protecting traffic across an untrusted network.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D4-047",
    domain: 4,
    objectiveRef: "4.2",
    stem:
      "A vendor releases a security patch for the controllers running a production line. The line is mid-shift and a controller reboot halts it. Which action is BEST?",
    options: [
      {
        key: "A",
        text: "Schedule the patch through change management for the next maintenance window, with compensating controls until then.",
        explanation:
          "Correct. In operational technology, safety and availability come first, and an unplanned halt can injure someone or ruin a batch. The professional answer is to plan the change, keep the risk visible, and reduce it meanwhile by tightening the segment and watching it closely."
      },
      {
        key: "B",
        text: "Apply the patch now, because an unpatched controller is a known vulnerability.",
        explanation:
          "Incorrect, and it is the instinct the question is testing. Patching promptly is right for corporate IT; on a running line it stops a physical process without authorisation and can create a safety event, which outranks the vulnerability."
      },
      {
        key: "C",
        text: "Disconnect the controllers from the network until the patch can be applied.",
        explanation:
          "Incorrect. The controllers need their network path to run the line, so disconnecting them causes the outage you were avoiding. Isolation is for an incident in progress, not for a vulnerability advisory."
      },
      {
        key: "D",
        text: "Accept the risk permanently, since operational technology cannot be patched during production.",
        explanation:
          "Incorrect. Production ends, maintenance windows exist, and permanent acceptance of a vendor security patch is a decision for the risk owner on the record, not a default for anything inconvenient."
      }
    ],
    answer: "A",
    reasoningRule:
      "Safety and availability lead in operational technology, and change control is the authorised route. Where an action must be deferred, the complete answer always names the compensating control that covers the gap.",
    sourceNotes: [
      {
        claim: "Operational technology prioritises safety and availability, with patching constrained by production.",
        url: "https://csrc.nist.gov/publications",
        label: "NIST Computer Security Resource Center",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "stretch"
  },
  {
    id: "D4-048",
    domain: 4,
    objectiveRef: "4.3",
    stem:
      "A managed security service provider failed to escalate an alert that turned out to be a real intrusion. What should the customer organisation do FIRST?",
    options: [
      {
        key: "A",
        text: "Respond to the intrusion under its own incident response plan.",
        explanation:
          "Correct. There is an active intrusion and the organisation is accountable for the outcome regardless of who was watching the screen. The contractual conversation is necessary and it is not urgent; the response is."
      },
      {
        key: "B",
        text: "Review the service level agreement to establish whether the escalation was in scope.",
        explanation:
          "Incorrect as the first action. This determines the remedy and whether the scope needs rewriting, both of which matter once the incident is closed. Reading a contract while an attacker is inside is the wrong order."
      },
      {
        key: "C",
        text: "Terminate the contract and move the monitoring to a different provider.",
        explanation:
          "Incorrect. Changing provider mid-incident removes what monitoring you have at the worst possible moment, and the decision needs evidence this is systemic rather than a single miss."
      },
      {
        key: "D",
        text: "Require the provider to lead the investigation, since the failure was theirs.",
        explanation:
          "Incorrect. Outsourcing the work never outsources the accountability. The provider should be instructed and involved, but the organisation's own plan and its own people own the response and the notification obligations."
      }
    ],
    answer: "A",
    reasoningRule:
      "Handle the live incident before the commercial consequence, and remember that accountability never transfers to a provider. Contracts, service level agreements and provider changes are post-incident work.",
    sourceNotes: [
      {
        claim: "Managed service providers and service level agreements do not transfer accountability to the provider.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "stretch"
  }
]);
