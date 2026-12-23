import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "o-cycle-vie-acces",
  "lesson": {
    "intro": "Access piles up easily and is rarely removed. Across role changes a person ends up able to do far more than their job requires, and accounts outlive their owner. This course shows how to organise the access lifecycle so that every right has a reason, an owner and a review date.",
    "sections": [
      {
        "id": "cycle",
        "title": "Joiner, mover, leaver",
        "blocks": [
          {
            "t": "p",
            "text": "People often speak of the **JML** cycle (joiner, mover, leaver). The source of truth is usually the human resources system or, for contractors, the contract: the business event must trigger the technical action, not an email sent when someone remembers."
          },
          {
            "t": "def",
            "term": "Source of truth",
            "text": "The reference system stating who is present, in which job and until when; others align with it."
          },
          {
            "t": "p",
            "text": "The move is the most neglected step. The new job’s rights are added and the old ones forgotten: this is **privilege creep**. Good practice recomputes rights from the new role, with a short, dated transition period if one is needed."
          },
          {
            "t": "def",
            "term": "Privilege creep",
            "text": "The gradual stacking of rights that are no longer needed, across projects and role changes."
          }
        ]
      },
      {
        "id": "depart",
        "title": "Getting a departure right",
        "blocks": [
          {
            "t": "p",
            "text": "On departure the priority is to **cut access** at the right moment, and only then tidy up. Disabling an account is immediate and reversible; deleting it too early may destroy useful data or traces."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Disable the main account and close open sessions.",
              "Revoke tokens, access keys, certificates and registered devices.",
              "Change shared secrets the person knew.",
              "Transfer ownership of data, scheduled jobs and services.",
              "Recover equipment and record each action with its date."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Disabling does not close everything",
            "text": "An open session, an application token or a local account on an online service may keep working after disabling in the directory. They must be handled explicitly."
          },
          {
            "t": "example",
            "title": "An immediate departure",
            "blocks": [
              {
                "t": "p",
                "text": "Someone leaves in a conflicted context. The cut-off is prepared in advance and executed at the time agreed with human resources; administrator and remote access come first."
              }
            ]
          }
        ]
      },
      {
        "id": "roles",
        "title": "Roles, not copies",
        "blocks": [
          {
            "t": "p",
            "text": "“Give them the same rights as their colleague” also copies every exception that colleague accumulated. Instead define **roles** matching job functions, then assign people to roles."
          },
          {
            "t": "def",
            "term": "RBAC",
            "text": "Role-based access control: permissions are attached to a role and people receive roles."
          },
          {
            "t": "table",
            "caption": "Example role matrix",
            "head": [
              "Role",
              "Billing",
              "Customer accounts",
              "Administration"
            ],
            "rows": [
              [
                "Support",
                "Read",
                "Read and edit",
                "None"
              ],
              [
                "Accounting",
                "Read and edit",
                "Read",
                "None"
              ],
              [
                "Operations",
                "None",
                "None",
                "On request"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Too many roles become as unmanageable as none. Start with a few broad basic roles, add specific ones when a real, lasting need appears, and retire those no longer used."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Least privilege",
            "text": "Grant only what the task requires, for as long as it requires it."
          }
        ]
      },
      {
        "id": "demandes",
        "title": "Request, approve, separate",
        "blocks": [
          {
            "t": "p",
            "text": "An access request states the need, scope and duration. Approval comes from someone able to judge: the manager confirms the need, the **resource owner** accepts the risk. The requester never approves their own request."
          },
          {
            "t": "def",
            "term": "Separation of duties",
            "text": "A split preventing one person from carrying out a sensitive operation end to end, such as creating a supplier then paying it."
          },
          {
            "t": "p",
            "text": "When the team is too small to separate, compensate: after-the-fact check by another person, logs the person cannot alter, thresholds requiring a second validation."
          },
          {
            "t": "p",
            "text": "Elevated access is best made **temporary**: granted on request for a few hours, it does not exist the rest of the time and leaves a clear trace of its use."
          }
        ]
      },
      {
        "id": "comptes",
        "title": "Service, shared and orphan accounts",
        "blocks": [
          {
            "t": "p",
            "text": "Not every account belongs to a person. **Service accounts** serve applications and automated jobs. They appear in no human resources process and often outlive their creator."
          },
          {
            "t": "def",
            "term": "Orphan account",
            "text": "An active account nobody is responsible for any longer."
          },
          {
            "t": "list",
            "items": [
              "Each non-human account has a named owner and a described purpose.",
              "Interactive login is forbidden when not needed.",
              "Secrets are kept in a vault and rotated.",
              "Shared accounts are avoided, since they prevent attributing an action."
            ]
          },
          {
            "t": "p",
            "text": "An emergency account, used only when everything else is unavailable, is legitimate if separately protected, monitored on every use and tested periodically."
          }
        ]
      },
      {
        "id": "revues",
        "title": "Reviews that decide",
        "blocks": [
          {
            "t": "p",
            "text": "A periodic review has rights confirmed by those accountable for them. A thousand cryptic lines get approved wholesale: show business labels, last known use and deviations from the role, and start with the most sensitive access."
          },
          {
            "t": "p",
            "text": "Each line ends in a decision: keep with justification, remove or correct. Decided removals must then be **executed and verified**; review evidence includes the list examined, the decisions, dates and execution check."
          },
          {
            "t": "def",
            "term": "Recertification",
            "text": "Periodic confirmation by an identified owner that an access is still needed."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Measure",
            "text": "Track the delay between a departure and cut-off, the number of ownerless accounts and the share of access removed in reviews: a review that never removes anything deserves a look."
          }
        ]
      },
      {
        "id": "journal",
        "title": "Keeping a trace so you can answer",
        "blocks": [
          {
            "t": "p",
            "text": "Six months after the facts you must be able to answer three questions: who held this right, who granted it and why. Without a trace of requests and approvals the only answer is the current state of the directory, which says nothing about the past or the reasons."
          },
          {
            "t": "p",
            "text": "Logs of grants and removals are kept out of reach of those they describe: an administrator must not be able to erase the trace of their own additions. An alert on additions to a very sensitive group allows reaction without waiting for the next review."
          },
          {
            "t": "def",
            "term": "Traceability",
            "text": "The ability to reconstruct who did what, when and with which authorisation, from reliable records."
          },
          {
            "t": "p",
            "text": "These records hold data about people: set a retention period, restrict who reads them and explain their purpose. Tracing for security does not permit unlimited monitoring."
          }
        ]
      },
      {
        "id": "source-autorite",
        "title": "A source of authority and automated provisioning",
        "blocks": [
          {
            "t": "p",
            "text": "Accounts should not be born from an informal email request. A **source of authority**, most often the HR system for employees, declares who is present, in which department and until when. The directory and the applications derive accounts from it."
          },
          {
            "t": "def",
            "term": "Provisioning",
            "text": "automated creation, change and deactivation of accounts and rights in applications from a reference system."
          },
          {
            "t": "p",
            "text": "Standards such as **SCIM** let an identity provider create and deactivate accounts in online services. Exceptions remain: contractors, interns, partner accounts, which do not always appear in HR. Give them an internal sponsor and a **mandatory end date**, explicitly extended if needed."
          },
          {
            "t": "p",
            "text": "Automation is only reliable if verified. Regularly reconcile the accounts existing in each application with the source: every unmatched account is examined, and a failing provisioning flow raises an alert rather than staying silent."
          }
        ]
      },
      {
        "id": "desactiver-vraiment",
        "title": "Disabling does not always cut access",
        "blocks": [
          {
            "t": "p",
            "text": "Disabling the account in the central directory prevents new sign-ins, but several accesses can survive. An open web session or a refresh token sometimes stays valid; an application with its own account database ignores the directory; an API key or personal SSH key depends on no password."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Disable the account and revoke sessions and tokens.",
              "Remove SSH keys, API keys and personal certificates.",
              "Handle applications outside single sign-on one by one.",
              "Change shared secrets the person knew.",
              "Recover equipment and wipe work data from personal devices according to the agreed rules."
            ]
          },
          {
            "t": "p",
            "text": "Permanent deletion comes later: first keep the disabled account as long as needed for data handover and traceability obligations, then delete it. An identifier must not be reassigned to another person, or logs become confused."
          },
          {"t":"p","text":"Periodically test the result with a fictitious account: create it, make it leave, then check application by application that no sign-in remains possible. This simple test finds more holes than a document audit."},
          {"t":"p","text":"Note the applications failing the test and fix them before the next sensitive departure, starting with those giving access to the most critical data."}
        ]
      },
      {
        "id": "mesurer-revue",
        "title": "Measuring the quality of the lifecycle",
        "blocks": [
          {
            "t": "p",
            "text": "A few simple measures tell whether the process works: time between departure and effective deactivation, number of ownerless accounts, share of accesses removed during reviews, number of accounts inactive for ninety days. A review that never removes anything usually signals a rubber stamp."
          },
          {
            "t": "p",
            "text": "To help reviewers, present rights in understandable terms, highlight what is unusual compared with colleagues in the same function, and require a decision access by access. The most sensitive accesses are reviewed more often than the others."
          },
          {
            "t": "example",
            "title": "A badly handled transfer",
            "blocks": [
              {
                "t": "p",
                "text": "A buyer joins accounting and receives new rights without losing the old ones. She can now create a supplier and pay its invoice. A transfer should be treated as a departure followed by an arrival, with a short, explicitly dated overlap if the handover requires it."
              }
            ]
          },
          {"t":"p","text":"Share these measures with business managers, who alone can judge whether an access is still needed. A degrading indicator, such as ever later deactivations, often signals a process change in HR or a provisioning flow that failed without alert. Set a numeric target and review it yearly."},
          {"t":"p","text":"Compare these measures across departments to spot failing local processes, without turning it into a punitive ranking. Help struggling departments understand where delay arises, often between the departure decision and its entry into the reference system."},
          {"t":"p","text":"Review each measure’s definition with teams, so figures are computed the same way everywhere and stay comparable year to year, with no dispute over their origin."},
          {"t":"p","text":"Also publish that definition."}
        ]
      }
    ],
    "useCases": [
      "Prepare the list of actions to execute on a departure.",
      "Replace rights copied from a colleague with described roles.",
      "Prepare a quarterly access review of a sensitive application."
    ],
    "commonMistakes": [
      "Adding the new job’s rights without removing the old ones.",
      "Disabling the directory account and forgetting online services and tokens.",
      "Sharing one administrator account among several people.",
      "Approving a review wholesale without reading it."
    ],
    "bestPractices": [
      "Trigger actions from a source of truth.",
      "Assign documented roles and temporary access for privileges.",
      "Name an owner for each account and resource.",
      "Check that decided removals actually happened."
    ],
    "keyPoints": [
      "Moves create privilege creep if nothing is removed.",
      "On departure, cut first, delete later.",
      "Roles beat copying a colleague’s rights.",
      "Nobody approves their own request.",
      "A review ends in executed decisions."
    ]
  },
  "practice": [
    {
      "id": "depart-technicien",
      "kind": "scenario",
      "title": "An administrator leaves",
      "context": [
        {
          "t": "p",
          "text": "A system administrator ends their contract on Friday. They know the router password, hold a cloud access key and created scheduled jobs."
        }
      ],
      "steps": [
        "List the actions in order.",
        "Spot what would survive disabling the account.",
        "State what evidence to keep."
      ]
    },
    {
      "id": "revue-compta",
      "kind": "case",
      "title": "Prepare an access review",
      "context": [
        {
          "t": "p",
          "text": "The payment tool has 40 users, 6 of whom can both create a payee and approve a transfer."
        }
      ],
      "steps": [
        "Identify the main risk.",
        "Choose the information to show the reviewer.",
        "Propose decisions and follow-up."
      ]
    },
      {
        "id": "labo-access-review",
        "kind": "analysis",
        "title": "Quarterly access review",
        "labId": "access-review-lab",
        "context": [
          {
            "t": "p",
            "text": "Run a review from two sources that disagree."
          }
        ],
        "steps": [
          "Open the lab and reconcile both files.",
          "Write the decision for each account."
        ]
      }
  ],
  "resources": [
    {
      "title": "NIST SP 800-53 Rev. 5 — security controls (AC family)",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
    },
    {
      "title": "NIST — role based access control",
      "source": "NIST",
      "url": "https://csrc.nist.gov/projects/role-based-access-control"
    },
    {
      "title": "OWASP cheat sheet: authorization",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
