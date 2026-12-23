import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "k-rancongiciel-preparation",
  "lesson": {
    "intro": "Ransomware makes data unusable and demands payment, often after copying it to threaten publication. The visible attack is the last step of a presence that may have lasted days. This course focuses on what a defender can prepare. It contains no technique for building such software.",
    "sections": [
      {
        "id": "deroule",
        "title": "How an attack unfolds",
        "blocks": [
          {
            "t": "p",
            "text": "The attacker gains **access**: stolen credential, phishing, unpatched exposed service. They settle in, seek privileges, explore the network, **copy data**, destroy or encrypt the backups they can reach, then launch encryption, often at night or on a holiday."
          },
          {
            "t": "def",
            "term": "Double extortion",
            "text": "A combined threat: make data inaccessible and publish the stolen copies."
          },
          {
            "t": "p",
            "text": "Each stage is an **opportunity to stop** the attack. A defence relying on a single barrier loses everything when it gives way."
          },
          {
            "t": "p",
            "text": "This activity is organised: some develop the tool, others sell access, others run the intrusion. A small organisation is a target too, since attacks are often opportunistic."
          }
        ]
      },
      {
        "id": "prevenir",
        "title": "Close doors and segment",
        "blocks": [
          {
            "t": "p",
            "text": "A few measures cover the commonest paths: patch what is exposed to the Internet first, require **multi-factor authentication** on all remote access and administrator accounts, disable what is unused."
          },
          {
            "t": "def",
            "term": "Segmentation",
            "text": "Dividing the network into zones whose exchanges are limited to what is needed."
          },
          {
            "t": "p",
            "text": "Segmentation and least privilege limit **spread**: a compromised computer must not reach every server, and privileged accounts must not be used to read email."
          },
          {
            "t": "table",
            "caption": "Measure and what it slows",
            "head": [
              "Measure",
              "Stage slowed"
            ],
            "rows": [
              [
                "Multi-factor authentication",
                "Initial access"
              ],
              [
                "Separate admin accounts",
                "Privilege escalation"
              ],
              [
                "Segmentation",
                "Spread"
              ],
              [
                "Out-of-reach backup",
                "Destroying recovery"
              ]
            ]
          }
        ]
      },
      {
        "id": "sauvegarder",
        "title": "Backups that survive",
        "blocks": [
          {
            "t": "p",
            "text": "Backups are a prime target. At least one copy must be **out of reach** of a compromised administrator: offline, or immutable for a set period, with accounts separate from the main domain."
          },
          {
            "t": "def",
            "term": "Immutable backup",
            "text": "A copy nobody can modify or delete before a set date."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "An untested backup is a guess",
            "text": "Restore regularly, measure the time needed and check applications restart, directory included."
          },
          {
            "t": "p",
            "text": "Agree with the business on acceptable data loss and recovery time, then the rebuild **order**: identity and network before applications."
          }
        ]
      },
      {
        "id": "detecter",
        "title": "See before encryption",
        "blocks": [
          {
            "t": "p",
            "text": "Signs often precede encryption: logons at unusual hours, new privileged accounts, endpoint protection being disabled, deletion of shadow copies, abnormal outbound volume."
          },
          {
            "t": "def",
            "term": "Shadow copy",
            "text": "A point-in-time image of a volume, used by Windows to restore files."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "A single alert matters",
            "text": "An antivirus removing a suspicious admin tool does not close the case: someone put it there. Find out how it got there."
          }
        ]
      },
      {
        "id": "reagir",
        "title": "Respond and recover",
        "blocks": [
          {
            "t": "p",
            "text": "During an attack: **isolate** affected machines without wiping them, preserve evidence, activate the crisis team, warn authorities and insurer, notify as required. Internal communication tools may be compromised: plan a backup channel."
          },
          {
            "t": "p",
            "text": "**Payment** guarantees neither decryption nor deletion of copies, funds attackers and may raise legal problems. Authorities advise against it. The decision belongs to management, informed by competent advice."
          },
          {
            "t": "example",
            "title": "Rebuild without inviting the intruder back",
            "blocks": [
              {
                "t": "p",
                "text": "A company restores its servers from a clean copy but keeps the same passwords. The attacker returns three days later. Proper recovery changes secrets, closes the entry point and monitors closely before reopening."
              }
            ]
          },
          {
            "t": "p",
            "text": "Practise with a tabletop exercise: one hour around a scenario reveals missing contacts and decisions nobody knows how to take."
          }
        ]
      },
      {
        "id": "prioriser",
        "title": "Where to start with limited means",
        "blocks": [
          {
            "t": "p",
            "text": "Nobody puts everything in place at once. Start from what would be worst: which activities stop without computers, after how long, and which data cannot be recreated. That short list says what to back up first and what to rebuild first."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Turn on the second factor for email and remote access.",
              "Put a copy of essential data out of reach and restore it once.",
              "Patch and reduce what is exposed to the Internet.",
              "Write one page of contacts and first moves, and print it."
            ]
          },
          {
            "t": "p",
            "text": "The printed page looks old-fashioned; it stays readable when servers, email and document shares are unavailable. It says whom to call, how to unplug the network and what must not be wiped."
          },
          {
            "t": "def",
            "term": "Recovery objective",
            "text": "The longest accepted delay to bring an activity back after an incident."
          },
          {
            "t": "p",
            "text": "Review the list every year and after any significant change. A new business application missing from every backup is too often discovered on the day it is needed."
          },
          {
            "t": "p",
            "text": "Finally, tell the people who work with you: recognising a trapped message and knowing whom to report it to costs little and prevents much. An IT provider must also know their role: who steps in, how fast and with which access, itself protected. These points are settled by contract in calm times, not during the crisis, when every hour of discussion is another hour without business and pressure pushes people to accept anything. Also ask the provider how they would warn you if they were attacked themselves: their remote support tools have direct access to your machines, and compromising them would hit all their customers at once. Check that those tools require a second factor and that you can cut access quickly on your side, without waiting for them to answer your call or message during the crisis."
          }
        ]
      },
      {
        "id": "double-extorsion",
        "title": "Data theft and extortion: backups are no longer enough",
        "blocks": [
          {
            "t": "p",
            "text": "Many groups copy data before encrypting, then threaten to publish it. A perfect backup lets you resume business but does not take back data that left. Preparation must therefore also limit what can be stolen and make it possible to know what was."
          },
          {
            "t": "def",
            "term": "Double extortion",
            "text": "the combination of encrypting data and threatening to disclose it."
          },
          {
            "t": "list",
            "items": [
              "Delete or archive offline data that is no longer used.",
              "Restrict access to sensitive shares and review rights.",
              "Watch for unusual outbound volumes and unexpected transfer tools.",
              "Keep enough logs to reconstruct what was accessed."
            ]
          },
          {
            "t": "p",
            "text": "When personal data is involved, a breach may have to be notified to the supervisory authority, in principle within seventy-two hours of becoming aware of it under the GDPR, and individuals informed if the risk is high. Legal counsel and the data protection officer are part of the response team from the start."
          },
          {"t":"p","text":"Prepare messages to customers and partners in advance, without promising what you cannot verify."}
        ]
      },
      {
        "id": "ordre-reprise",
        "title": "Deciding the restart order in advance",
        "blocks": [
          {
            "t": "p",
            "text": "During the crisis, everything seems urgent. The restart order is decided beforehand, with the business, taking dependencies into account: without the directory, no authentication; without DNS, no services; without a backup of the backup server, no catalogue to restore from."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Set up an isolated rebuild network and clean administration workstations.",
              "Restore identity: directory, emergency accounts, second factor.",
              "Restore basic services: DNS, time, logging, backup.",
              "Restore applications by business priority.",
              "Reconnect gradually, watching for the return of malicious activity."
            ]
          },
          {
            "t": "p",
            "text": "The required documents, contacts, procedures and diagrams, must be reachable **outside** the information system: a plan stored on the encrypted server no longer exists. Plan degraded mode too: how to keep serving customers, on paper if need be, for several days."
          }
        ]
      },
      {
        "id": "exercice-table",
        "title": "Rehearsing: the tabletop exercise",
        "blocks": [
          {
            "t": "p",
            "text": "A plan never played contains false assumptions. A tabletop exercise gathers management, IT, communications and legal around a scenario unfolded in stages. Nobody touches the systems: you decide, and discover what is missing."
          },
          {
            "t": "example",
            "title": "Three injects for a one-hour session",
            "blocks": [
              {
                "t": "list",
                "ordered": true,
                "items": [
                  "Monday 6 a.m.: files on the file server are unreadable. Who is called, and who can decide to isolate?",
                  "9 a.m.: online backups are also hit. Which copy remains, and when was it tested?",
                  "2 p.m.: a message announces data publication in five days. Who speaks to customers, and with what certainty?"
                ]
              }
            ]
          },
          {
            "t": "p",
            "text": "Each exercise produces a short list of actions with owner and date. The payment question is addressed calmly there: paying guarantees neither decryption nor non-publication, authorities advise against it, and it may raise legal issues."
          }
        ]
      },
      {
        "id": "detecter-precurseurs",
        "title": "Watching the signs that precede encryption",
        "blocks": [
          {
            "t": "p",
            "text": "Encryption is the last step. Before it, the intruder explores the network, raises privileges, moves around and disables whatever would get in the way. Each of these actions leaves traces a small team can watch without sophisticated tools, provided they know which."
          },
          {
            "t": "list",
            "items": [
              "An account added to an administration group.",
              "Deletion of shadow copies or logs.",
              "Antivirus, backups or databases stopped on several machines.",
              "Unexpected remote access tools appearing.",
              "Administrative logons at unusual times or from unusual workstations."
            ]
          },
          {
            "t": "p",
            "text": "For each sign, decide in advance who is told and what they may do without further approval, for instance isolating a workstation. An alert received on a Saturday that nobody is tasked to answer is the same as no alert. Small organisations can entrust this watch to a provider, checking contractually the hours covered and the response time."
          }
        ]
      },
      {
        "id": "mesurer-preparation",
        "title": "Checking readiness with concrete questions",
        "blocks": [
          {
            "t": "p",
            "text": "Readiness is shown by recent evidence, not intentions. When was the last full restore timed? Who can delete the backups? Which remote accesses exist, and do all require a second factor? How many accounts are administrators? Is the contact list printed?"
          },
          {
            "t": "p",
            "text": "Every “I don’t know” becomes an action with an owner. Review every quarter and after any major change to the information system, since a temporary firewall rule or a forgotten contractor account is enough to reopen a door thought closed."
          },
          {"t":"p","text":"Keep evidence of these checks: dated screenshots, restore reports, account lists. They also help answer a customer’s or insurer’s questions without improvising, and show progress from one quarter to the next."},
          {"t":"p","text":"Finally, name the person who tracks these actions and reports them to management."},
          {"t":"p","text":"Start with the answers about backups and remote access: they weigh the most."},
          {"t":"p","text":"Review them every quarter."}
        ]
      }
    ],
    "useCases": [
      "Review a small organisation’s backups against an attacker.",
      "Prepare a crisis sheet and a backup channel.",
      "Prioritise three measures on a limited budget."
    ],
    "commonMistakes": [
      "Keeping all backups reachable from the domain.",
      "Never testing restoration.",
      "Wiping machines before preserving evidence.",
      "Restoring without closing the entry point."
    ],
    "bestPractices": [
      "Multi-factor on remote access and administrators.",
      "An offline or immutable copy, tested.",
      "Segment and separate accounts.",
      "Write and rehearse the crisis plan."
    ],
    "keyPoints": [
      "Encryption is the end of an intrusion, not its start.",
      "At least one backup out of reach.",
      "Restoration is tested.",
      "Isolate without wiping.",
      "Paying guarantees nothing."
    ]
  },
  "practice": [
    {
      "id": "budget",
      "kind": "case",
      "title": "Three measures on a small budget",
      "context": [
        {
          "t": "p",
          "text": "A twenty-person organisation has remote access without a second factor, backups on a disk plugged into the server and one shared administrator account."
        }
      ],
      "steps": [
        "Rank the risks.",
        "Choose three measures.",
        "Say how to verify them."
      ]
    },
    {
      "id": "crise",
      "kind": "scenario",
      "title": "Monday morning, ransom screens",
      "context": [
        {
          "t": "p",
          "text": "Several servers show a ransom note."
        }
      ],
      "steps": [
        "Give the first five actions.",
        "Say what not to do.",
        "Set the recovery order."
      ]
    },
      {
        "id": "labo-backup-restore",
        "kind": "analysis",
        "title": "Will the backup survive ransomware?",
        "labId": "backup-restore-lab",
        "context": [
          {
            "t": "p",
            "text": "Check whether the described preparation survives the course’s encryption scenario."
          }
        ],
        "steps": [
          "Open the lab and identify the copies the attacker can reach.",
          "List the actions required before any restore."
        ]
      }
  ],
  "resources": [
    {
      "title": "CISA — StopRansomware guide",
      "source": "CISA",
      "url": "https://www.cisa.gov/stopransomware/ransomware-guide"
    },
    {
      "title": "Cybermalveillance.gouv.fr — ransomware (French)",
      "source": "GIP ACYMA",
      "url": "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/rancongiciels-ransomwares"
    },
    {
      "title": "MITRE ATT&CK — data encrypted for impact (T1486)",
      "source": "MITRE",
      "url": "https://attack.mitre.org/techniques/T1486/"
    },
    {
      "title": "NIST SP 800-61 — incident response",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
