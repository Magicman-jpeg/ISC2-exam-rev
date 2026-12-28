/*
 * data/questions/d3.js — Domain 3, Identity and Access Management (IAM) Concepts (20%).
 *
 * Original questions written against the published objectives. Nothing here is copied or reworded
 * from question dumps, flash-card decks or any source that may reproduce real exam items.
 *
 * Coverage: 3.1 identity life cycle (13 items), 3.2 logical access controls (18 items),
 * 3.3 physical access controls (9 items). Items that depend on the unconfirmed placement of
 * multi-factor authentication and single sign-on, and every 3.3 item (the subdomain number is
 * inferred), carry the uncertain-numbering tag and are written so they stand without the number.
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
  },

  /* --- 3.1 Identity life cycle management ------------------------------- */
  {
    id: "D3-004",
    domain: 3,
    objectiveRef: "3.1",
    stem: "A developer resigned six months ago. Their account is still enabled, still in the production support group, and the authentication log shows two sign-ins last month that nobody can account for. Which life cycle failure is this, and what is the first action?",
    options: [
      { key: "A", text: "An access review failure; schedule the next quarterly review early", explanation: "Incorrect as the primary failure. The review should have caught it as a second line of defence, but the account should never have survived the leaver's last day in the first place, and a future review does nothing about sign-ins that already happened." },
      { key: "B", text: "A provisioning failure; re-create the account with narrower rights", explanation: "Incorrect. Provisioning worked correctly while the developer was employed. Re-creating the account would grant access to somebody who no longer has any business need for it." },
      { key: "C", text: "A deprovisioning failure; disable the account immediately and raise an incident for the sign-ins", explanation: "Correct. A leaver's access should be switched off on departure. Disable rather than delete so the logs and any owned data survive for investigation, and unexplained sign-ins by a departed employee's account are a potential incident, not a tidying job." },
      { key: "D", text: "A deprovisioning failure; delete the account at once so it cannot be used again", explanation: "Incorrect in its second half. Disabling stops the access just as effectively and instantly, while deletion can destroy group membership evidence, break ownership of files and remove the trail the investigation needs." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Deprovisioning is part of identity life cycle management in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D3-005",
    domain: 3,
    objectiveRef: "3.1",
    stem: "What is the purpose of a periodic access review (recertification)?",
    options: [
      { key: "A", text: "To confirm that users remember their passwords and have not written them down", explanation: "Incorrect. That is a password hygiene and awareness matter. An access review examines permissions, not credentials." },
      { key: "B", text: "To have managers or data owners confirm or revoke the access each person currently holds", explanation: "Correct. The review puts each person's rights in front of someone who knows the job and makes them attest that the access is still needed, which is how accumulated and orphaned access gets removed." },
      { key: "C", text: "To test whether the access control system is still working as designed", explanation: "Incorrect. Testing that the mechanism enforces its rules is a security testing activity. The review questions whether the rules themselves still match the business." },
      { key: "D", text: "To record which users have signed in recently so dormant accounts can be reported", explanation: "Incorrect, though related. A dormancy report is one useful input to a review, but the review is the decision step in which someone accountable confirms or removes the rights." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Periodic access review and recertification sit under identity life cycle management.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D3-006",
    domain: 3,
    objectiveRef: "3.1",
    stem: "A new nurse starts on Monday. HR records the hire, and the identity system creates an account and grants the standard set of rights that the nurse role was defined to need. What is this step called?",
    options: [
      { key: "A", text: "Identity proofing", explanation: "Incorrect. Identity proofing is the earlier, one-time step of establishing that the person really is who they claim to be, using evidence such as documents and HR checks." },
      { key: "B", text: "Recertification", explanation: "Incorrect. Recertification is the periodic confirmation that existing access is still appropriate, which happens repeatedly after the account exists." },
      { key: "C", text: "Authentication", explanation: "Incorrect. Authentication is proving the identity at sign-in. The nurse has not signed in yet; the account and its rights are being created." },
      { key: "D", text: "Provisioning", explanation: "Correct. Provisioning is creating the account and granting the access a defined role requires. Driving it from the HR record is what makes the joiner step reliable rather than dependent on somebody remembering." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Provisioning access to a defined role is part of identity life cycle management.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D3-007",
    domain: 3,
    objectiveRef: "3.1",
    stem: "A nightly job copies a database to backup storage using its own account. Which description of a service account is accurate?",
    options: [
      { key: "A", text: "It is exempt from access review because no person uses it", explanation: "Incorrect, and this is the common failure. A service account holds real rights, so it belongs in the review like any other account, with its owner asked whether the job and its permissions are still needed." },
      { key: "B", text: "It is an account used by a program rather than a person, and it needs a named human owner, least privilege and managed credentials", explanation: "Correct. Nobody signs in as it interactively, but someone must be accountable for it, its rights should cover only what the job does, and its credentials belong in a managed secret store rather than in a script or a spreadsheet." },
      { key: "C", text: "It should be shared with administrators so they can run the job by hand if it fails", explanation: "Incorrect. Sharing it destroys accountability, because an action by the account can no longer be attributed to a person. Administrators should use their own privileged accounts to intervene." },
      { key: "D", text: "It should be granted administrator rights so that it never fails because of a permission problem", explanation: "Incorrect. Over-granting to avoid troubleshooting is how service accounts become the most valuable target on the network. Grant exactly the rights the task needs and fix permission errors specifically." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Service accounts are managed through the same life cycle as human users.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D3-008",
    domain: 3,
    objectiveRef: "3.1",
    stem: "A team pilots an AI assistant that reads the service desk queue and updates tickets automatically. How should the assistant's access be handled?",
    options: [
      { key: "A", text: "It needs no identity of its own because it acts on behalf of the whole team", explanation: "Incorrect. Something that reads and changes records is an actor making requests, so without its own identity nothing it does can be attributed, authorised narrowly or switched off independently." },
      { key: "B", text: "It should use the service desk manager's account so its actions are approved by default", explanation: "Incorrect. Borrowing a person's credentials means every automated action is logged as that person, which destroys accountability and gives the assistant the whole of a manager's access." },
      { key: "C", text: "It gets its own identity with a named owner, only the ticket permissions it needs, and inclusion in the access review, and it is deprovisioned when the pilot ends", explanation: "Correct. Non-human identities go through the same life cycle as people. Giving the assistant its own scoped identity keeps its actions attributable, limits what a flaw or a prompt-injection abuse could reach, and makes ending the pilot a deliberate step." },
      { key: "D", text: "It should be given read access to everything so it has enough context to be useful", explanation: "Incorrect. Breadth of context does not justify breadth of access; least privilege applies to automation exactly as it applies to staff, and a wide-reading assistant is a concentrated disclosure risk." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "AI bots are managed through the same identity life cycle as human users.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "AI topics were added across the CC domains in the 2026 update.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["ai", "new-in-2026", "scenario"],
    difficulty: "core"
  },
  {
    id: "D3-009",
    domain: 3,
    objectiveRef: "3.1",
    stem: "An automation engineer has an AI agent running in production under the credentials of a domain administrator account, because that was quickest to configure. What is the strongest objection?",
    options: [
      { key: "A", text: "The agent may consume too much of the administrator's password lifetime and force frequent resets", explanation: "Incorrect. Credential rotation mechanics are an operational inconvenience, not the security problem. The objection is about what the agent can reach and who is answerable for it." },
      { key: "B", text: "Domain administrator credentials cannot legally be used by software", explanation: "Incorrect. There is no such general rule, and inventing a legal prohibition avoids the real issue, which is accountability and the size of the privilege being handed over." },
      { key: "C", text: "The agent will be slower because administrator accounts are monitored more closely", explanation: "Incorrect. Monitoring overhead is not a meaningful cost here, and reducing monitoring would make the situation worse rather than better." },
      { key: "D", text: "Its actions are indistinguishable from the administrator's in the logs, and it holds far more privilege than its task requires", explanation: "Correct. Two principles fail at once: accountability, because nothing the agent does can be separated from what a person did, and least privilege, because a task-scoped automation is wielding rights over the whole domain. It needs its own identity with only the permissions its task needs." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Service accounts and AI bots are managed through the same identity life cycle as people.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "AI material was added across every CC domain in the 2026 update.", url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam", label: "ISC2 Insights, August 2026", freshness: "current" }
    ],
    tags: ["ai", "new-in-2026", "scenario"],
    difficulty: "stretch"
  },
  {
    id: "D3-010",
    domain: 3,
    objectiveRef: "3.1",
    stem: "Which term describes rights accumulating on an account as its owner moves between roles and projects, so that the person ends up with far more access than their current job needs?",
    options: [
      { key: "A", text: "Privilege escalation", explanation: "Incorrect. Privilege escalation is an attacker gaining higher rights than they were granted, usually by exploiting a flaw. Here the extra rights were handed over legitimately and never withdrawn." },
      { key: "B", text: "Privilege creep", explanation: "Correct. Each move adds access and almost nothing removes it, so entitlements drift upward over a career. The access review exists to reverse that drift, and the mover step exists to prevent it." },
      { key: "C", text: "Separation of duties", explanation: "Incorrect. Separation of duties is a design principle that splits a sensitive task between people. It is one of the things privilege creep can quietly undermine, not the name for the drift." },
      { key: "D", text: "Account dormancy", explanation: "Incorrect. A dormant account is an enabled account nobody has used for a long time. That is a different risk from an actively used account carrying too many rights." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Access review exists so that access matches the person's current role.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D3-011",
    domain: 3,
    objectiveRef: "3.1",
    stem: "An employee is being dismissed at 14:00 for misconduct. When should their system access be removed?",
    options: [
      { key: "A", text: "Coordinated with the meeting itself, so access is disabled as the conversation takes place", explanation: "Correct. For a dismissal the trigger is the event, not the end of the pay period. Someone who learns they are leaving and still holds access is the highest-risk window in the whole life cycle, so HR and IT coordinate the timing to the hour." },
      { key: "B", text: "At the end of the month, with the rest of that month's leavers", explanation: "Incorrect. Batch processing leaves a dismissed employee with working credentials for days or weeks, which is exactly when data theft and sabotage occur." },
      { key: "C", text: "After the exit interview and the return of equipment, whenever that is completed", explanation: "Incorrect. Equipment return and access removal are separate tasks and must not be chained. Logical access can be disabled instantly and should not wait on a laptop being posted back." },
      { key: "D", text: "Only once the account has been archived and deleted, to avoid losing data", explanation: "Incorrect. Deletion is a later, careful step after data ownership is transferred and retention rules are met. Disabling comes first precisely because it is immediate and reversible." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Deprovisioning and the leaver step are part of identity life cycle management.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D3-012",
    domain: 3,
    objectiveRef: "3.1",
    stem: "During a quarterly review, a manager finds that one of their staff can export the full customer list, and neither the manager nor the employee can explain why. What should the review conclude?",
    options: [
      { key: "A", text: "Leave the access in place until someone proves it is being misused", explanation: "Incorrect. This reverses the burden of proof. Access is justified by a current business need, so unexplained rights are removed and restored on request, not retained until harm appears." },
      { key: "B", text: "Transfer the access to the manager, who is more senior and therefore more trustworthy", explanation: "Incorrect. Seniority is not a business need, and moving an unjustified right to a more privileged account makes the exposure worse rather than better." },
      { key: "C", text: "Revoke the access and record the decision, restoring it only if a business need is established", explanation: "Correct. Recertification works by removing anything nobody can justify. Recording the decision gives the audit trail, and a documented route back means a genuine need can be met without leaving unexplained rights in place meanwhile." },
      { key: "D", text: "Ask the employee to avoid using the export function in future", explanation: "Incorrect. A request not to use access is not a control. Anything that can be done by accident, by a mistake, or by whoever compromises that account is still possible." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Access review is the step where current entitlements are confirmed or revoked.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D3-013",
    domain: 3,
    objectiveRef: "3.1",
    stem: "A manager raises a request reading: give the new starter the same access as Priya, who does the same job. Why is this a poor way to provision?",
    options: [
      { key: "A", text: "Because two people must never hold identical permissions", explanation: "Incorrect. People doing the same job normally should hold the same permissions; that is the point of defining a role. The problem is using a colleague's account as the definition." },
      { key: "B", text: "Because the new starter has not completed identity proofing", explanation: "Incorrect. Proofing is a separate prerequisite and nothing in the request suggests it was skipped. The flaw lies in how the access set is being decided." },
      { key: "C", text: "Because access must always be requested by the employee rather than their manager", explanation: "Incorrect. Manager-raised requests are normal and desirable, since the manager knows the job. Who asks is not the issue; what is being copied is." },
      { key: "D", text: "Because Priya's access reflects her whole history, so copying it copies accumulated rights the role never needed", explanation: "Correct. Priya has probably picked up extra entitlements from past projects and cover arrangements. Cloning spreads that privilege creep to every future starter. Provisioning should grant a defined role set, which is why role definition comes before provisioning." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Defining a role precedes provisioning access to it in the identity life cycle.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D3-014",
    domain: 3,
    objectiveRef: "3.1",
    stem: "What is an orphaned account?",
    options: [
      { key: "A", text: "An account that has been disabled but not yet deleted", explanation: "Incorrect. A disabled account is a controlled state at the end of the life cycle; it grants nothing. The problem being named is an account that still works and has no owner." },
      { key: "B", text: "An active account whose owner has left or can no longer be identified, so nobody is accountable for it", explanation: "Correct. It still authenticates and still carries rights, but no manager claims it and no review challenges it, which makes it attractive to an attacker and invisible to the people who would notice misuse." },
      { key: "C", text: "A second account belonging to an administrator for privileged work", explanation: "Incorrect. A separate administrative account is good practice: it has a clear owner and exists deliberately to keep privileged activity apart from daily work." },
      { key: "D", text: "An account created for a program rather than a person", explanation: "Incorrect. That describes a service account, which is legitimate when it has a named human owner. A service account without an owner becomes orphaned, which is the overlap people confuse." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Access review and deprovisioning exist to catch accounts with no valid owner.", url: "https://csrc.nist.gov/glossary", label: "NIST CSRC glossary", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D3-015",
    domain: 3,
    objectiveRef: "3.1",
    stem: "A consultancy is engaged for a twelve-week project and its staff need access to a project file store. Which provisioning approach best fits the identity life cycle?",
    options: [
      { key: "A", text: "Give them standard employee accounts so they are treated the same as everybody else", explanation: "Incorrect. Contractors are not employees and the difference matters operationally: their badge, their account and their rights should be visibly distinct so reviews and reception can tell them apart." },
      { key: "B", text: "Let the project team share one generic consultant login to keep administration simple", explanation: "Incorrect. A shared login removes attribution, so no action can be traced to a person, and it cannot be withdrawn from one individual who leaves the engagement early." },
      { key: "C", text: "Create individual accounts with an expiry date matching the contract end, scoped to the project store, and include them in the access review", explanation: "Correct. An end date set at creation makes deprovisioning automatic rather than dependent on memory, individual accounts preserve accountability, and scoping to the project store applies least privilege to an external party." },
      { key: "D", text: "Create individual accounts with no expiry and remove them when the client confirms the work is finished", explanation: "Incorrect. This is how contractor accounts become orphaned. Confirmations arrive late or never, and an account without an expiry survives on the assumption somebody will remember it." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Provisioning, access review and deprovisioning make up the identity life cycle.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },

  /* --- 3.2 Logical access controls -------------------------------------- */
  {
    id: "D3-016",
    domain: 3,
    objectiveRef: "3.2",
    stem: "A junior analyst needs to read two reports in the finance system. The administrator grants them the finance administrator role because it is a single click. Which principle is breached?",
    options: [
      { key: "A", text: "Separation of duties", explanation: "Incorrect. Separation of duties concerns splitting a sensitive transaction between people. Nothing here says one person can now complete a whole sensitive process alone; the problem is the sheer size of the grant." },
      { key: "B", text: "Non-repudiation", explanation: "Incorrect. Non-repudiation is about being unable to deny an action. The analyst has their own account, so actions remain attributable; they are simply able to do far too much." },
      { key: "C", text: "Default deny", explanation: "Incorrect. Default deny describes refusing anything not explicitly permitted. The access here was explicitly permitted, which is why the issue is how much was permitted." },
      { key: "D", text: "Least privilege", explanation: "Correct. Least privilege grants the minimum access the task requires, and reading two reports does not require administrative rights over the system. Convenience for the administrator has expanded what any compromise of that account could reach." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Least privilege is a logical access control principle in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D3-017",
    domain: 3,
    objectiveRef: "3.2",
    stem: "In a small purchasing team, one clerk can create a supplier record, raise a payment to it and approve that payment. Which control would most directly address the risk?",
    options: [
      { key: "A", text: "Least privilege, by reducing the clerk's access to read-only", explanation: "Incorrect. Read-only access would stop the clerk doing their job. The need is not less access overall but a boundary between the stages of one sensitive process." },
      { key: "B", text: "Separation of duties, so no one person can complete the whole payment chain", explanation: "Correct. Splitting creation, raising and approval across different people means fraud requires collusion rather than a single decision, which is exactly what separation of duties is designed to force." },
      { key: "C", text: "Need to know, by limiting which supplier records the clerk can see", explanation: "Incorrect. Restricting visibility does not prevent the clerk from completing all three steps on a supplier they can see, which is the risk described." },
      { key: "D", text: "Stronger authentication, by adding multi-factor authentication to the finance system", explanation: "Incorrect for this risk. Multi-factor authentication proves the clerk is who they claim to be. It is valuable, but it confirms the identity of the very person who is authorised to do all three things." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Separation of duties is a logical access control principle in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D3-018",
    domain: 3,
    objectiveRef: "3.2",
    stem: "An investigator holds a clearance that covers the whole of a sensitive case archive but is assigned to only one case. Policy still restricts them to the files for that case. Which principle is being applied?",
    options: [
      { key: "A", text: "Separation of duties", explanation: "Incorrect. No sensitive task is being split between people here; a single person's visibility is being narrowed to what their current work requires." },
      { key: "B", text: "Mandatory access control", explanation: "Incorrect as the principle named. Labels and clearances are the mechanism that could enforce this, but the clearance already permits the whole archive, so a further rule is doing the narrowing." },
      { key: "C", text: "Need to know", explanation: "Correct. Need to know asks whether this specific information is required for the task in hand, not whether the person's clearance or grade would permit it in general. It is the tighter test that sits on top of least privilege." },
      { key: "D", text: "Default deny", explanation: "Incorrect. Default deny is the fail-closed posture of a rule set. It explains why unlisted access is refused, not why a cleared person is limited to their own case." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Need to know is named alongside least privilege and separation of duties.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D3-019",
    domain: 3,
    objectiveRef: "3.2",
    stem: "On a shared drive, each person can decide who may read the documents they created. Which access control model is in use?",
    options: [
      { key: "A", text: "Discretionary access control (DAC)", explanation: "Correct. In DAC the owner of a resource decides who gets access, which is how ordinary file permissions behave. It is flexible and it scales badly, because permissions sprawl wherever owners are generous or careless." },
      { key: "B", text: "Mandatory access control (MAC)", explanation: "Incorrect. Under MAC the system decides from labels and clearances and users cannot override it, which is the opposite of owners choosing." },
      { key: "C", text: "Role-based access control (RBAC)", explanation: "Incorrect. RBAC attaches permissions to job roles and places people into them, so access follows the role rather than an owner's choice." },
      { key: "D", text: "Attribute-based access control (ABAC)", explanation: "Incorrect. ABAC computes decisions from attributes such as department, device, time or location. No such rule is described; the creator simply chooses." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "The access control models named in this domain include DAC, MAC, RBAC, ABAC and rule-based.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D3-020",
    domain: 3,
    objectiveRef: "3.2",
    stem: "A system labels every document with a sensitivity level, gives every user a clearance, and allows no user, including the document's author, to share a document with someone whose clearance is lower. Which model is this?",
    options: [
      { key: "A", text: "Discretionary access control (DAC)", explanation: "Incorrect. DAC would let the author decide who may read their document, and here even the author cannot override the label." },
      { key: "B", text: "Role-based access control (RBAC)", explanation: "Incorrect. RBAC grants by job role. The decision described is made by comparing a label with a clearance, not by asking which role the user holds." },
      { key: "C", text: "Rule-based access control", explanation: "Incorrect, although it is close enough to be the tempting answer. Rule-based control applies uniform rules regardless of identity; here the decision depends on the individual subject's clearance relative to the object's label." },
      { key: "D", text: "Mandatory access control (MAC)", explanation: "Correct. MAC takes the decision away from owners: the system enforces the comparison of label and clearance and no user can override or delegate it. It is the model to choose when a question stresses classification, clearances and users being unable to share." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Mandatory access control is one of the models named under logical access controls.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D3-021",
    domain: 3,
    objectiveRef: "3.2",
    stem: "A retailer with high staff turnover wants provisioning for its 400 shop assistants to be a single, repeatable step. Which model fits best?",
    options: [
      { key: "A", text: "Discretionary access control, letting each store manager grant what they think is needed", explanation: "Incorrect. Delegating the decision to 40 managers produces 40 different interpretations, which is the sprawl that makes access reviews unmanageable." },
      { key: "B", text: "Role-based access control, with a shop assistant role carrying the whole permission set", explanation: "Correct. RBAC turns a joiner into one role assignment and a leaver into its removal, which is exactly what high turnover needs. The permissions are defined once for the role and inherited by everyone in it." },
      { key: "C", text: "Mandatory access control, with labels on every till and stock record", explanation: "Incorrect. Label-and-clearance enforcement is heavy machinery designed for classified material, and it does nothing to simplify repeatedly onboarding people into the same job." },
      { key: "D", text: "Rule-based access control, with a rule permitting till access during opening hours", explanation: "Incorrect as the primary model. An hours rule is a useful addition, but it says nothing about which 400 people get which permissions in the first place." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Role-based access control is one of the models named under logical access controls.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D3-022",
    domain: 3,
    objectiveRef: "3.2",
    stem: "A policy states that a payroll clerk may open payroll records only from a managed company device, on the corporate network, between 08:00 and 18:00. Which model expresses this?",
    options: [
      { key: "A", text: "Role-based access control", explanation: "Incorrect on its own. The clerk's role is one input, but RBAC decides from role membership alone and has nothing to say about device, network or time of day." },
      { key: "B", text: "Discretionary access control", explanation: "Incorrect. No resource owner is choosing who may have access; a central policy is evaluating the circumstances of each request." },
      { key: "C", text: "Attribute-based access control (ABAC)", explanation: "Correct. ABAC combines attributes of the subject, the resource, the action and the environment, which is how device state, network location and time of day enter the decision. It is the most expressive of the models and the hardest to administer." },
      { key: "D", text: "Mandatory access control", explanation: "Incorrect. MAC compares a sensitivity label with a clearance. There is no labelling scheme here, only conditions attached to the request." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Attribute-based access control is one of the models named under logical access controls.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D3-023",
    domain: 3,
    objectiveRef: "3.2",
    stem: "A firewall permits inbound traffic on port 443 to the web servers and denies everything else, for every source, regardless of who is connecting. Which model does that rule base illustrate?",
    options: [
      { key: "A", text: "Rule-based access control", explanation: "Correct. The same explicit rules apply to everybody, with the decision depending on the characteristics of the request rather than on the identity behind it. A firewall rule base and an out-of-hours lockout are the standard examples." },
      { key: "B", text: "Attribute-based access control", explanation: "Incorrect. ABAC would weigh attributes of the particular subject, such as their department or device, alongside the request. This rule set does not know or care who the subject is." },
      { key: "C", text: "Discretionary access control", explanation: "Incorrect. There is no resource owner granting access at their discretion; a central rule set is doing the deciding." },
      { key: "D", text: "Role-based access control", explanation: "Incorrect. No roles are involved. A rule that applies identically to all sources is the opposite of granting by job role." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Rule-based access control is one of the models named under logical access controls.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D3-024",
    domain: 3,
    objectiveRef: "3.2",
    stem: "A hospital group employs thousands of clinical staff in a small number of well-defined jobs: nurse, consultant, pharmacist, radiographer. Administrators spend most of their time on joiners and leavers. Which model should the group standardise on?",
    options: [
      { key: "A", text: "Discretionary, so that ward managers control access to their own ward's records", explanation: "Incorrect. Owner-chosen access in a clinical setting produces inconsistent permissions and makes it impossible to state what a nurse can see, which is the first question an auditor or a regulator asks." },
      { key: "B", text: "Mandatory, so that patient records carry labels and staff carry clearances", explanation: "Incorrect. Clinical access depends on care relationships rather than a hierarchy of secrecy levels, and label-and-clearance enforcement does nothing to reduce the joiner and leaver workload." },
      { key: "C", text: "Attribute-based, so that each request is evaluated against the full context", explanation: "Incorrect as the standard. ABAC is powerful and is worth layering over the top for conditions such as device or location, but defining and maintaining attribute policies for thousands of staff is far more work than the problem described needs." },
      { key: "D", text: "Role-based, with a permission set defined once per clinical job", explanation: "Correct. A small number of well-defined jobs is precisely the situation RBAC was made for: define the set once, and joiners, movers and leavers become role membership changes, which is what collapses the administrative load the group is complaining about." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "The access control models named in this domain include DAC, MAC, RBAC, ABAC and rule-based.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "stretch"
  },
  {
    id: "D3-025",
    domain: 3,
    objectiveRef: "3.2",
    stem: "A government department handles material at several classification levels and must guarantee that no user, however senior, can pass a classified document to someone without the matching clearance. Which model meets that requirement?",
    options: [
      { key: "A", text: "Discretionary access control", explanation: "Incorrect. DAC places the decision with the owner of the document, which is exactly the discretion the requirement forbids." },
      { key: "B", text: "Mandatory access control", explanation: "Correct. MAC enforces the comparison of the document's label with the subject's clearance in the system itself, so no user can delegate, share or override it. That non-overridable property is the whole reason classified environments use it." },
      { key: "C", text: "Role-based access control", explanation: "Incorrect. A role could be granted broad access to classified material, and nothing in RBAC prevents a role holder from sharing a document with a colleague who lacks clearance." },
      { key: "D", text: "Attribute-based access control", explanation: "Incorrect for this guarantee. Attributes could encode clearance and be enforced centrally, but the model that is defined by removing the user's discretion over classified material is mandatory access control." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Mandatory access control is one of the models named under logical access controls.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D3-026",
    domain: 3,
    objectiveRef: "3.2",
    stem: "Which pairing gives genuine multi-factor authentication?",
    options: [
      { key: "A", text: "A password and the name of the user's first school", explanation: "Incorrect. Both are something you know, so this is one factor requested twice. Memorable answers are also frequently discoverable from public information." },
      { key: "B", text: "A password and a longer password on a second screen", explanation: "Incorrect. Length changes the strength of a knowledge factor, not its category. Two knowledge checks remain a single factor." },
      { key: "C", text: "A fingerprint and a PIN", explanation: "Correct. A fingerprint is something you are and a PIN is something you know, so the two come from different categories. An attacker needs to defeat two unrelated kinds of evidence rather than steal one secret twice." },
      { key: "D", text: "A smart card and a hardware token kept in the same wallet", explanation: "Incorrect. Both are something you have, so they belong to one category, and keeping them together means a single theft takes both." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Authentication factors and multi-factor authentication are named in the IAM domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The subdomain that multi-factor authentication sits under could not be confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["definition", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D3-027",
    domain: 3,
    objectiveRef: "3.2",
    stem: "An organisation introduces single sign-on so that one authentication grants access to all its applications. Which statement best describes the security effect?",
    options: [
      { key: "A", text: "It reduces the number of passwords to steal and centralises enforcement, but concentrates risk in one account that must carry the strongest authentication", explanation: "Correct. Fewer credentials means fewer places to phish and one place to enforce multi-factor authentication and to switch access off. The trade-off is that compromising that one sign-in reaches everything, which is why it needs the strongest protection available." },
      { key: "B", text: "It removes the need for multi-factor authentication, because users authenticate only once", explanation: "Incorrect, and it is the dangerous reading. Authenticating once to reach everything is precisely the argument for multi-factor authentication on that single point, not against it." },
      { key: "C", text: "It weakens security overall and should be avoided wherever possible", explanation: "Incorrect. Password reuse and unmanaged per-application accounts are usually worse. The concentration of risk is managed rather than a reason to reject the approach." },
      { key: "D", text: "It means each application no longer has to authorise the user, because the sign-on already did", explanation: "Incorrect. Single sign-on handles authentication. Each application still decides what the authenticated user may do, which is authorization and remains the application's responsibility." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Single sign-on and federation are named in the IAM domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The subdomain that single sign-on sits under could not be confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D3-028",
    domain: 3,
    objectiveRef: "3.2",
    stem: "A supplier's engineers need to use a customer's support portal. The customer wants no passwords for supplier staff in its own directory, and wants access to end automatically when an engineer leaves the supplier. What should it implement?",
    options: [
      { key: "A", text: "Single sign-on across the customer's own applications", explanation: "Incorrect. Single sign-on simplifies authentication for the customer's own users. It does not address accounts for people employed by another organisation." },
      { key: "B", text: "A shared supplier account with a rotating password", explanation: "Incorrect. A shared account has no attribution, and a rotating password still has to be distributed to whoever currently works for the supplier, which is the problem it was meant to solve." },
      { key: "C", text: "Guest accounts in the customer's directory, reviewed quarterly", explanation: "Incorrect for the stated requirement. It does create local credentials the customer must manage, and quarterly review means a departed engineer can retain access for up to three months." },
      { key: "D", text: "Federation, so engineers authenticate at the supplier's identity provider and the portal trusts that assertion", explanation: "Correct. Federation extends trust across the organisational boundary: the supplier authenticates its own people, the portal relies on the assertion, and nothing exists in the customer's directory to forget about. When the supplier deprovisions an engineer, the assertion stops coming, so access ends at source." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Federation is named in the IAM domain alongside single sign-on.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The subdomain that federation sits under could not be confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["scenario", "uncertain-numbering"],
    difficulty: "stretch"
  },
  {
    id: "D3-029",
    domain: 3,
    objectiveRef: "3.2",
    stem: "A systems administrator reads email, browses the web and administers servers, all from one account that holds domain administrator rights. What is the standard remedy?",
    options: [
      { key: "A", text: "Require a longer password on that account and change it monthly", explanation: "Incorrect. Credential strength is not the weakness. One malicious attachment opened in that session runs with domain administrator rights whatever the password looks like." },
      { key: "B", text: "Give the administrator a standard account for daily work and a separate privileged account used only for administration, with multi-factor authentication on it", explanation: "Correct. Separating the identities means routine activity, where phishing and web-borne malware arrive, carries no privilege, and the privileged account is used deliberately for a narrow purpose. Adding time-limited checkout from a vault and session logging strengthens it further." },
      { key: "C", text: "Move the administrator's mailbox to a different mail server", explanation: "Incorrect. Relocating the mailbox does nothing about the privilege attached to the session in which it is read." },
      { key: "D", text: "Remove the administrator's internet access entirely", explanation: "Incorrect as the remedy. It is disproportionate, unworkable in practice, and still leaves email and every other everyday activity running with full privilege." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Privileged access is named under logical access controls in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" }
    ],
    tags: ["scenario"],
    difficulty: "core"
  },
  {
    id: "D3-030",
    domain: 3,
    objectiveRef: "3.2",
    stem: "Which password practice reflects current guidance?",
    options: [
      { key: "A", text: "Force a change every 30 days and require three character classes", explanation: "Incorrect. Frequent forced rotation with complexity formulas pushes people into predictable patterns and written notes. Current guidance drops routine expiry and changes passwords on evidence of compromise." },
      { key: "B", text: "Allow one strong password to be reused across services so it is easier to remember", explanation: "Incorrect. Reuse means one breached service hands an attacker the credential for all the others, which is how credential-stuffing attacks succeed." },
      { key: "C", text: "Use a long passphrase, unique per service, held in a password manager, checked against known-breached lists, with multi-factor authentication on important accounts", explanation: "Correct. Length resists guessing better than complexity rules, uniqueness contains the damage of any one breach, a manager makes uniqueness realistic, breach checking removes passwords already known to attackers, and the second factor covers the case where the password is stolen anyway." },
      { key: "D", text: "Share a team password for shared mailboxes, recorded in a team document", explanation: "Incorrect. Shared credentials destroy accountability, and a password in a shared document spreads with that document. Shared mailboxes should be delegated to individual accounts instead." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "Password practice is named under logical access controls in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "NIST digital identity guidance anchors current password practice.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },
  {
    id: "D3-031",
    domain: 3,
    objectiveRef: "3.2",
    stem: "An attacker phishes an employee's password and tries to sign in. The attempt fails because the service also requires a code from an authenticator app on the employee's phone. Which factor category defeated the attack?",
    options: [
      { key: "A", text: "Something you have", explanation: "Correct. The authenticator app runs on a device the employee possesses, so the attacker holds only the knowledge factor and cannot produce the second piece of evidence. Hardware security keys are stronger still, because they also resist an attacker who relays a code in real time." },
      { key: "B", text: "Something you know", explanation: "Incorrect. The knowledge factor is the one the attacker successfully stole. It is why the login got as far as the second prompt." },
      { key: "C", text: "Something you are", explanation: "Incorrect. No biometric was involved. Unlocking the phone may use one, but the evidence the service checked was a code from a device." },
      { key: "D", text: "Somewhere you are", explanation: "Incorrect. Location is sometimes used as a supporting signal, but nothing in the scenario says the sign-in was judged on where it came from." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Authentication factors and multi-factor authentication are named in the IAM domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The subdomain that multi-factor authentication sits under could not be confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["scenario", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D3-032",
    domain: 3,
    objectiveRef: "3.2",
    stem: "An access policy ends with a rule that refuses any request not matched by an earlier rule. Why is that final rule important?",
    options: [
      { key: "A", text: "It speeds up evaluation by stopping the system checking further rules", explanation: "Incorrect. Any performance effect is incidental. The rule exists for what happens to requests nobody anticipated, not for how quickly they are processed." },
      { key: "B", text: "It allows administrators to skip documenting the rules above it", explanation: "Incorrect. A default deny makes documentation more valuable, not less, because every permitted flow must now be stated explicitly to work at all." },
      { key: "C", text: "It guarantees that no legitimate request is ever refused", explanation: "Incorrect, and it is the opposite of what happens. A default deny will refuse legitimate requests that nobody thought to permit, which is an acceptable price for failing closed." },
      { key: "D", text: "It makes the policy fail closed, so a gap in the rules denies access rather than granting it", explanation: "Correct. Default deny, sometimes called implicit deny, means anything not explicitly permitted is refused. Without it, an unforeseen request falls through to an allow, and a missing rule becomes an open door." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "NIST access control guidance anchors the default-deny posture described here.", url: "https://csrc.nist.gov/publications", label: "NIST Computer Security Resource Center", freshness: "current" }
    ],
    tags: ["definition"],
    difficulty: "core"
  },

  /* --- 3.3 Physical access controls ------------------------------------- */
  {
    id: "D3-033",
    domain: 3,
    objectiveRef: "3.3",
    stem: "An employee reports that their building access badge was stolen on the train this morning. What is the most important immediate action?",
    options: [
      { key: "A", text: "Change the employee's system password in case the badge carried their credentials", explanation: "Incorrect. A proximity badge is a physical credential, and nothing suggests the account password is affected. The urgency is that a working key to the building is in a stranger's hands." },
      { key: "B", text: "Revoke the badge in the access control system and issue a replacement", explanation: "Correct. A badge is a something-you-have credential, so revoking it is the equivalent of changing a lock, and in a central system it takes effect at every door at once. Issue the replacement afterwards so the employee can still work." },
      { key: "C", text: "Review the camera footage from the station to identify the thief", explanation: "Incorrect as the immediate action. Investigation may follow, but it does nothing to stop the badge being used at your doors in the meantime." },
      { key: "D", text: "Ask reception to watch for anyone using that badge number", explanation: "Incorrect. A human watch is a weak detective measure that depends on attention, shift handover and recognising a number. The system can simply refuse the badge." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Badges and locks are named among the physical access controls in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The number 3.3 for physical access controls is inferred from secondary guides, not confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["scenario", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D3-034",
    domain: 3,
    objectiveRef: "3.3",
    stem: "An office is redesigned with low planting instead of tall hedges, lighting that removes shadows from the car park, a single obvious visitor route to a staffed reception, and windows overlooking the approach. Which concept does this illustrate?",
    options: [
      { key: "A", text: "Defence in depth", explanation: "Incorrect as the specific name. The design is compatible with layering, but nothing described is a series of successive barriers; the space itself is being shaped so misbehaviour is conspicuous." },
      { key: "B", text: "Separation of duties", explanation: "Incorrect. Separation of duties divides a sensitive task between people. It is a logical and procedural control, not an approach to the design of a physical space." },
      { key: "C", text: "Crime prevention through environmental design (CPTED)", explanation: "Correct. CPTED shapes layout, lighting, sightlines and landscaping so that legitimate use is natural and misuse is difficult and visible. It is largely deterrent and it is cheapest when designed in rather than added later." },
      { key: "D", text: "Network access control", explanation: "Incorrect. Network access control admits or quarantines devices joining a network. The scenario is entirely about the physical environment." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "CPTED and layered facilities are named among the physical access controls in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The number 3.3 for physical access controls is inferred from secondary guides, not confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["definition", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D3-035",
    domain: 3,
    objectiveRef: "3.3",
    stem: "By control function, what is a camera recording a server room door?",
    options: [
      { key: "A", text: "Primarily detective, and deterrent where it is visible", explanation: "Correct. The camera records what happened, which is detective, and supports an investigation afterwards. A visible camera also discourages some attempts, which is deterrence, but it cannot stop anybody walking through the door." },
      { key: "B", text: "Preventive, because it stops unauthorised entry", explanation: "Incorrect. Nothing about a camera physically prevents entry. Treating recording as prevention is the mistake this question exists to catch." },
      { key: "C", text: "Corrective, because it restores the situation after an incident", explanation: "Incorrect. Corrective controls put things right, such as restoring from backup or repairing a door. Footage informs that work but does not perform it." },
      { key: "D", text: "Compensating, because it replaces the need for a lock", explanation: "Incorrect. A compensating control stands in for an infeasible control and must give comparable protection. Recording an intrusion is not comparable to preventing it." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "CCTV and monitoring are named among the physical access controls in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The number 3.3 for physical access controls is inferred from secondary guides, not confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["definition", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D3-036",
    domain: 3,
    objectiveRef: "3.3",
    stem: "An auditor visits a site for one day and needs to reach the records room. Which visitor management arrangement is appropriate?",
    options: [
      { key: "A", text: "Issue a spare staff badge for the day so the auditor can move freely", explanation: "Incorrect. A staff badge makes the auditor indistinguishable from an employee, grants whatever that badge opens, and removes any prompt for staff to ask who they are." },
      { key: "B", text: "Record the auditor's name in a book and let them find their own way", explanation: "Incorrect. A signature establishes almost nothing: the identity is unverified, the movements are unsupervised and nobody knows whether the visitor has left." },
      { key: "C", text: "Let the hosting manager vouch for the auditor verbally at each door", explanation: "Incorrect. Vouching at each door leaves no record, varies with whoever is present and fails the moment the manager is in a meeting." },
      { key: "D", text: "Pre-register the visit, verify identity at reception, issue a visibly different time-limited badge, escort them in the records room and sign them out on departure", explanation: "Correct. Visitor management is this whole sequence. Pre-registration means the visit is expected, identity checking means the person is who they claim to be, a distinct badge means every member of staff can see at a glance that this is a visitor, escorting applies to sensitive areas, and the sign-out tells you the site is clear." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Visitor management is named among the physical access controls in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The number 3.3 for physical access controls is inferred from secondary guides, not confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["scenario", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D3-037",
    domain: 3,
    objectiveRef: "3.3",
    stem: "What does a security guard provide that a badge reader and a camera cannot?",
    options: [
      { key: "A", text: "A permanent record of every entry and exit", explanation: "Incorrect. The record is exactly what the electronic controls do better: a reader logs every badge at every door reliably, while a guard's notes are partial and inconsistent." },
      { key: "B", text: "Judgement, so that unforeseen situations, refusals and emergencies are handled on the spot", explanation: "Correct. A guard can question an unconvincing story, refuse entry, intervene in an emergency and respond to circumstances nobody wrote a rule for. That flexibility is the reason to employ one, and it comes at a cost no other physical control approaches." },
      { key: "C", text: "Guaranteed consistency, because a person applies the same rule every time", explanation: "Incorrect, and it is backwards. Automated controls are the consistent ones; people get tired, distracted and socially pressured, which is why social engineering works on guards." },
      { key: "D", text: "Prevention of tailgating without any additional equipment", explanation: "Incorrect. A guard watching a busy entrance misses people, which is why anti-tailgating relies on turnstiles or interlocking doors that physically admit one person at a time." }
    ],
    answer: "B",
    sourceNotes: [
      { claim: "Guards are named among the physical access controls in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The number 3.3 for physical access controls is inferred from secondary guides, not confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["definition", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D3-038",
    domain: 3,
    objectiveRef: "3.3",
    stem: "A data centre has a fenced perimeter, a staffed lobby, a badge-controlled floor, an interlocking door into the hall and locked cabinets around each rack. What does this arrangement demonstrate?",
    options: [
      { key: "A", text: "Separation of duties applied to a building", explanation: "Incorrect. Separation of duties divides one sensitive task between people. Nothing here splits a task; successive boundaries are being crossed by the same person." },
      { key: "B", text: "Compensating controls, each standing in for a missing one", explanation: "Incorrect. A compensating control substitutes for a control that cannot be implemented. Each layer here is a genuine control in its own right, not a substitute for something absent." },
      { key: "C", text: "Layered physical defence, so no single bypass reaches the equipment", explanation: "Correct. This is defence in depth expressed in concrete and steel: perimeter, building, floor, room, rack. Someone who tailgates through the lobby still faces the floor reader, the vestibule and the cabinet lock, and each layer is independent of the others." },
      { key: "D", text: "Need to know applied to physical space", explanation: "Incorrect as the name for the pattern. Who is permitted into which area is indeed decided by business need, but the question describes the series of barriers rather than the basis for granting access." }
    ],
    answer: "C",
    sourceNotes: [
      { claim: "CPTED and layered facilities are named among the physical access controls in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The number 3.3 for physical access controls is inferred from secondary guides, not confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["scenario", "uncertain-numbering"],
    difficulty: "core"
  },
  {
    id: "D3-039",
    domain: 3,
    objectiveRef: "3.3",
    stem: "Why does a security team reconcile badge entry logs against system sign-in records?",
    options: [
      { key: "A", text: "To detect contradictions, such as an account signing in from inside the building when its owner never badged in", explanation: "Correct. Entry logs are the physical equivalent of accounting, and comparing them with logical activity surfaces impossible combinations that point to shared credentials, a cloned badge or a stolen session. Like any detective control, it only works if somebody actually reviews it." },
      { key: "B", text: "To calculate how long each employee spends in the office", explanation: "Incorrect. Attendance monitoring is a human resources use of the same data, not a security purpose, and presenting it as one invites a privacy objection." },
      { key: "C", text: "To prevent tailgating at the main entrance", explanation: "Incorrect. Reconciliation happens after the fact and cannot prevent anything. Tailgating is prevented by admitting one person per authorisation at the door." },
      { key: "D", text: "To decide which doors need stronger locks", explanation: "Incorrect. That is a risk assessment judgement about the value behind each door, which the logs inform only indirectly." }
    ],
    answer: "A",
    sourceNotes: [
      { claim: "Monitoring and entry logs are named among the physical access controls in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The number 3.3 for physical access controls is inferred from secondary guides, not confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["scenario", "uncertain-numbering"],
    difficulty: "stretch"
  },
  {
    id: "D3-040",
    domain: 3,
    objectiveRef: "3.3",
    stem: "Cleaners regularly wedge the badge-controlled comms room door open while they work along the corridor. What is the best characterisation and fix?",
    options: [
      { key: "A", text: "The badge reader is faulty and should be replaced", explanation: "Incorrect. The reader is working; it is simply being bypassed. Replacing functioning equipment does nothing about a door held open mechanically." },
      { key: "B", text: "The room needs a camera so the team can see who enters while it is open", explanation: "Incorrect. A camera records the stream of people entering an open room. It restores none of the prevention the wedge removed." },
      { key: "C", text: "Cleaners should be given badge access to the room so they have no reason to wedge it", explanation: "Incorrect. Granting access to the comms room breaches least privilege, since cleaning the corridor does not require entry, and it legitimises an open door instead of closing it." },
      { key: "D", text: "A working preventive control is being bypassed; fit a held-open alarm and cover the behaviour in awareness training", explanation: "Correct. The exam rewards noticing that the control was present and defeated rather than absent. A door contact that alarms when the door is held open restores the control immediately and cheaply, and the training explains why a propped door matters so the behaviour does not simply move to the next door." }
    ],
    answer: "D",
    sourceNotes: [
      { claim: "Locks, monitoring and entry logs are named among the physical access controls in this domain.", url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline", label: "ISC2 CC exam outline (effective 1 September 2026)", freshness: "current" },
      { claim: "The number 3.3 for physical access controls is inferred from secondary guides, not confirmed.", url: "https://open-exam-prep.com/study-guides/isc2-cc", label: "open-exam-prep CC study guide (numbering unconfirmed)", freshness: "unverified" }
    ],
    tags: ["scenario", "uncertain-numbering"],
    difficulty: "stretch"
  },

  /* --- Manager's answer drill: BEST / MOST / FIRST ------------------------
   * Several options in each of these items are technically defensible. The reasoningRule field
   * names the rung of the ordering ladder on exam.html that decides between them. */
  {
    id: "D3-041",
    domain: 3,
    objectiveRef: "3.1",
    stem:
      "An access review finds that a developer who left the company six weeks ago still has an active account with access to source code. What should the administrator do FIRST?",
    options: [
      {
        key: "A",
        text: "Disable the account, following the organisation's leaver procedure.",
        explanation:
          "Correct. The account is an open door that should have been shut six weeks ago, and disabling is the authorised, reversible step the leaver procedure already specifies. It stops the exposure immediately while preserving the account, its group memberships and its logs for the review that follows."
      },
      {
        key: "B",
        text: "Delete the account so it cannot be re-enabled.",
        explanation:
          "Incorrect. Deletion destroys the group memberships, the audit trail and sometimes the data the account owned, all of which the follow-up investigation needs. Deprovisioning disables first and deletes later, after retention requirements are satisfied."
      },
      {
        key: "C",
        text: "Review the account's activity logs for the past six weeks before touching it.",
        explanation:
          "Incorrect as the first action, and the log review genuinely matters. It takes hours or days, and the account stays usable for every one of them. Disable takes seconds and does not hinder the review afterwards."
      },
      {
        key: "D",
        text: "Raise a ticket with human resources to confirm the person has really left.",
        explanation:
          "Incorrect. The access review has already established the leaving date. Waiting for a confirmation you already hold keeps the exposure open for the sake of a formality, and the leaver procedure authorises the administrator to act on it."
      }
    ],
    answer: "A",
    reasoningRule:
      "Contain the exposure using the authorised, reversible step. Disable before delete, always: it closes the access now and keeps the evidence for the investigation that follows.",
    sourceNotes: [
      {
        claim: "Identity life cycle management covers provisioning, access review and deprovisioning.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D3-042",
    domain: 3,
    objectiveRef: "3.2",
    stem:
      "A developer needs administrative rights on a production database for two days to diagnose a performance fault. Which approach is BEST?",
    options: [
      {
        key: "A",
        text: "Grant time-bound privileged access through the approval process, scoped to what the diagnosis needs and logged.",
        explanation:
          "Correct. The business need is real, so the answer is not to refuse: it is to meet the need with the narrowest, shortest, most accountable grant available. Approval, scope, an expiry and logging are what separate privileged access management from simply handing over the keys."
      },
      {
        key: "B",
        text: "Add the developer to the database administrators group and remove them when the work is finished.",
        explanation:
          "Incorrect. A standing group membership with a manual removal is how permanent privilege is created: the removal depends on somebody remembering, and the grant is far wider than the diagnosis requires. This is the privilege creep that access reviews keep finding."
      },
      {
        key: "C",
        text: "Let the developer use the shared database administrator account for the two days.",
        explanation:
          "Incorrect. A shared account destroys accountability, because nothing in the logs can tell the developer's actions from anyone else's, and that defeats non-repudiation. Privileged actions must be attributable to a person."
      },
      {
        key: "D",
        text: "Refuse, and ask the developer to reproduce the fault in the test environment instead.",
        explanation:
          "Incorrect as the best answer, though it is the right instinct and worth trying. Some production faults depend on production data volume or load and cannot be reproduced, and a blanket refusal that leaves a production problem undiagnosed is how people end up working around the control entirely."
      }
    ],
    answer: "A",
    reasoningRule:
      "When a legitimate need conflicts with least privilege, the answer is the narrowest authorised grant, not a refusal and not a wide one. Time-bound, scoped, approved and logged is the pattern.",
    sourceNotes: [
      {
        claim: "Logical access controls cover least privilege, privileged access and the access control models.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D3-043",
    domain: 3,
    objectiveRef: "3.3",
    stem:
      "An employee badges into a secure floor and a stranger carrying boxes follows them through the door before it closes. What should the employee do FIRST?",
    options: [
      {
        key: "A",
        text: "Report the entry to security straight away so they can locate and verify the person.",
        explanation:
          "Correct. Tailgating is defeated by the report, not by the challenge. Security can find the person on camera, verify whether they are an expected contractor, and escort them if not, all without the employee putting themselves in front of a stranger whose intentions are unknown."
      },
      {
        key: "B",
        text: "Physically stop the stranger and demand to see their badge.",
        explanation:
          "Incorrect. Challenging politely is encouraged in many organisations, but physically blocking an unknown person risks a confrontation, and no asset on that floor is worth an employee's safety. Awareness training that tells staff to intervene physically is training them badly."
      },
      {
        key: "C",
        text: "Make a note of it and raise it at the next team meeting as an awareness issue.",
        explanation:
          "Incorrect. The person is inside the controlled area now. A delayed report is an observation about a control weakness, which is useful, but it does nothing about the unverified individual currently on the floor."
      },
      {
        key: "D",
        text: "Hold the door open and ask the stranger to badge in behind them.",
        explanation:
          "Incorrect. This defeats the point of the control: the door is already open, so the second badge read proves nothing about whether the person was admitted. Each person passes the control on their own badge or they do not pass it."
      }
    ],
    answer: "A",
    reasoningRule:
      "Personal safety first, then the authorised process. Report rather than confront: security staff are trained and equipped for the verification, and an employee is not.",
    sourceNotes: [
      {
        claim: "Physical access controls cover badges, visitor management, monitoring and tailgating.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "core"
  },
  {
    id: "D3-044",
    domain: 3,
    objectiveRef: "3.2",
    stem:
      "An audit finds that the password for a service account running a payroll integration is known to five members of staff and has not changed in three years. Which action is MOST appropriate?",
    options: [
      {
        key: "A",
        text: "Bring the account under managed privileged access with an owner, rotation and no shared knowledge of the credential.",
        explanation:
          "Correct. The problem is not the age of one password, it is that a privileged credential sits outside any lifecycle: no owner, no rotation, no accountability for use. Managing it addresses all three at once and stops the situation recurring next year."
      },
      {
        key: "B",
        text: "Change the password and give the new one to the same five people.",
        explanation:
          "Incorrect. It resets the clock and leaves every structural problem in place: five people can still act indistinguishably as the account, and in three years an auditor will write the same finding again."
      },
      {
        key: "C",
        text: "Require multi-factor authentication on the service account.",
        explanation:
          "Incorrect. A service account authenticates unattended, so a factor that needs a human to approve it will break the payroll integration. Non-human identities are controlled through managed secrets, scoping and monitoring rather than through interactive factors."
      },
      {
        key: "D",
        text: "Replace the service account with each staff member's personal account.",
        explanation:
          "Incorrect. The integration runs unattended and must not depend on an individual who may leave or change role, which is exactly why service accounts exist. The fix is to manage the non-human identity properly, not to abolish it."
      }
    ],
    answer: "A",
    reasoningRule:
      "Fix the process, not the instance. When a finding describes a control that was never applied to a class of thing, the best answer brings that class into the lifecycle rather than patching this one occurrence.",
    sourceNotes: [
      {
        claim: "Service accounts and AI bots are managed through the same identity life cycle as human users.",
        url: "https://www.isc2.org/Certifications/CC/Certification-Exam-Outline",
        label: "ISC2 CC exam outline (effective 1 September 2026)",
        freshness: "current"
      }
    ],
    tags: ["scenario", "managers-answer"],
    difficulty: "stretch"
  },
  {
    id: "D3-045",
    domain: 3,
    objectiveRef: "3.1",
    stem:
      "A team has connected an AI assistant to the customer records system using an API key one engineer created on their own account. What should the identity team do FIRST?",
    options: [
      {
        key: "A",
        text: "Register the integration as an owned identity in the normal life cycle, with its own credential and scoped access.",
        explanation:
          "Correct. The integration is a non-human identity operating with no owner, no review and no access scope of its own, and it inherits the privileges of whichever engineer made the key. Registering it is what puts it inside provisioning, review and deprovisioning like any other account."
      },
      {
        key: "B",
        text: "Revoke the API key immediately and leave the integration broken until it is approved.",
        explanation:
          "Incorrect as the first action. Revocation is a containment step, and it would be right if the integration were known to be abusing its access or handling data it must not touch. Here the fault is governance, so breaking a working business process before anyone has assessed it is a disproportionate first move."
      },
      {
        key: "C",
        text: "Ask the engineer to rename the key so it is clear what it is used for.",
        explanation:
          "Incorrect. A clearer label documents the problem without changing anything: the credential still belongs to a person, still carries their privileges, and still disappears or lingers when they change role."
      },
      {
        key: "D",
        text: "Add the AI assistant's network address to the allow list for the records system.",
        explanation:
          "Incorrect. Network-level permission is not identity. Allow-listing confirms where the traffic comes from and says nothing about who the integration is, what it may do, or who is accountable for it."
      }
    ],
    answer: "A",
    reasoningRule:
      "Put the thing inside the authorised process before optimising it. Service accounts and AI integrations go through the same joiner-mover-leaver life cycle as people, so the first fix is an owner and a scope, not a label or an allow list.",
    sourceNotes: [
      {
        claim: "AI material was added across the CC domains with the outline effective September 2026.",
        url: "https://www.isc2.org/insights/2026/08/inside-the-updated-isc2-cc-exam",
        label: "ISC2 Insights, August 2026",
        freshness: "current"
      }
    ],
    tags: ["new-in-2026", "ai", "scenario", "managers-answer"],
    difficulty: "stretch"
  }
]);
