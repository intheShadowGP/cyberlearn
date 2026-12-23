import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "m-crise-cyber-resilience",
  "lesson": {
    "intro": "A security incident becomes a **crisis** when its effects exceed ordinary handling capacity: activity stopped, data exposed, media or regulatory pressure, decisions to make without complete information. Technical teams generally know how to contain a compromised machine; a crisis requires something else: **governance**, **management decisions**, **communication**, **managing exhaustion** and **rebuild** over days or weeks. This course focuses on that dimension, complementing the incident response and continuity courses. It stresses one point: **in a crisis, you only manage well what you prepared and rehearsed beforehand**.",
    "sections": [
      {
        "id": "incident-crise",
        "title": "From incident to crisis: criteria and escalation",
        "blocks": [
          {
            "t": "p",
            "text": "An **incident** is handled by regular processes; a **crisis** requires exceptional organization because the situation threatens the survival of the activity, people’s safety, reputation or compliance. **Escalation criteria** must be defined in advance, otherwise the decision to trigger the crisis comes too late or not at all."
          },
          {
            "t": "table",
            "head": [
              "Situation",
              "Incident",
              "Crisis"
            ],
            "rows": [
              [
                "Infected workstation, quickly contained",
                "Yes",
                "No"
              ],
              [
                "Encryption of business servers, production stopped",
                "Yes",
                "Yes, probable"
              ],
              [
                "Personal data leak, media informed",
                "Yes",
                "Yes"
              ],
              [
                "Attack on a critical supplier, effects still unknown",
                "Yes",
                "To be assessed quickly"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Cyber-origin crisis",
            "text": "Situation in which an attack or IT incident exceeds ordinary handling capacity and threatens the activity, people, data or reputation, requiring exceptional governance and management decisions."
          },
          {
            "t": "list",
            "items": [
              "**Objective criteria**: critical services unavailable, estimated duration, sensitive data affected, notification obligation, public visibility.",
              "**Right to trigger**: several people (CISO, CIO, on-call) can activate the cell without waiting for hierarchical agreement.",
              "**Levels**: alert, partial mobilization, full crisis, with predefined consequences."
            ]
          }
        ]
      },
      {
        "id": "organisation",
        "title": "Organizing the crisis cell",
        "blocks": [
          {
            "t": "p",
            "text": "The crisis cell separates **decision**, **technical steering**, **communication** and **support** to avoid the same people doing everything. It meets on a fixed **cadence** and relies on tools **outside the affected information system**, since email or the directory may be compromised."
          },
          {
            "t": "table",
            "head": [
              "Role",
              "Mission"
            ],
            "rows": [
              [
                "Crisis director",
                "Decides, arbitrates, reports to governance"
              ],
              [
                "Technical lead",
                "Coordinates investigation, containment, recovery"
              ],
              [
                "Communication lead",
                "Prepares internal and external messages"
              ],
              [
                "Legal and data protection",
                "Assesses notifications, contracts, liability"
              ],
              [
                "Business units",
                "Prioritize services to restore, activate degraded modes"
              ],
              [
                "Secretary and traceability",
                "Keeps the log of decisions and facts"
              ],
              [
                "Human resources and logistics",
                "Relief, rest, welcoming reinforcements"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Cadence**: short fixed-time meetings (for example every two to four hours at the start), constant agenda: facts, hypotheses, decisions, actions, next milestones.",
              "**Fallback tools**: independent communication and documentation means, offline copy of contacts, procedures and plans.",
              "**Relief**: plan rotating teams, the crisis lasts; exhaustion degrades decisions.",
              "**Log**: each decision, its author, time and reasons, essential afterwards (insurance, justice, lessons learned)."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Do not use the compromised system",
            "text": "If an attacker has access to email or the directory, they read your exchanges. Plan alternative channels and an offline directory before the crisis."
          }
        ]
      },
      {
        "id": "decision",
        "title": "Deciding under uncertainty",
        "blocks": [
          {
            "t": "p",
            "text": "In a crisis, information is **incomplete, late and sometimes contradictory**. Waiting for certainty means deciding too late; deciding without a frame leads to costly errors. The method is to **separate facts, hypotheses and unknowns**, formulate **options** with their consequences, and **own a decision, reversible or not**, at a given moment."
          },
          {
            "t": "table",
            "head": [
              "Step",
              "Question"
            ],
            "rows": [
              [
                "Situation",
                "What is known for sure, what is assumed, what is unknown?"
              ],
              [
                "Options",
                "Which actions are possible? Which effects, deadlines, costs?"
              ],
              [
                "Risk",
                "What is at risk if we act, if we wait?"
              ],
              [
                "Decision",
                "Who decides, until when, with which review criterion?"
              ],
              [
                "Trace",
                "Where is the decision recorded?"
              ]
            ]
          },
          {
            "t": "example",
            "title": "Example: isolate or keep a service?",
            "blocks": [
              {
                "t": "p",
                "text": "A production server may be compromised; isolating it cuts a service that generates revenue. Facts: alerts on the server. Hypothesis: lateral movement under way. Option A: isolate now, immediate loss of service. Option B: monitor for a few hours, risk of spread. Management chooses A for the most sensitive scope, with a manual degraded mode planned, and sets a review in two hours. The decision and its reasons are recorded."
              }
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Hard decisions in advance",
            "text": "The hardest trade-offs (paying a ransom or not, cutting the Internet, stopping production) are discussed before the crisis: criteria, authorized people, legal and insurance advice. Deciding them under pressure is riskier."
          }
        ]
      },
      {
        "id": "communication",
        "title": "Crisis communication and notifications",
        "blocks": [
          {
            "t": "p",
            "text": "Communication is part of the response: it protects people, maintains trust and meets obligations. It must be **coherent** (a single version of the facts), **honest** (no promises that cannot be kept, no minimization), **sober** and adapted to each audience."
          },
          {
            "t": "table",
            "head": [
              "Audience",
              "Need",
              "Precaution"
            ],
            "rows": [
              [
                "Employees",
                "Know what to do, what not to do, where to get information",
                "Independent channel, simple instructions, no speculation"
              ],
              [
                "Management and board",
                "Clear view of stakes and decisions",
                "Facts, hypotheses, options, do not hide uncertainty"
              ],
              [
                "Customers and partners",
                "Impact, measures, next updates",
                "Do not reveal exploitable details"
              ],
              [
                "Authorities and regulators",
                "Notifications within applicable deadlines",
                "Check applicable texts with legal"
              ],
              [
                "Media and public",
                "Clear, brief position",
                "Single spokesperson, do not speculate about the attacker"
              ],
              [
                "Insurer, response providers",
                "Information to activate coverage",
                "Follow contract procedures"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Single spokesperson** and messages validated by the cell.",
              "**Prepared talking points** in advance for probable scenarios, to adapt to facts.",
              "**Regulatory notifications** (data protection, NIS2, DORA, sector): decide who prepares them, who sends them, with which content, from when deadlines run. Exact deadlines must be reread in the texts in force.",
              "**Do not announce** a cause or a culprit before confirmation."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Multiple obligations",
            "text": "A single crisis may trigger several notifications (data protection authority, cybersecurity authority, sector regulator, customers, insurer) with distinct deadlines. A tracking grid avoids omissions."
          }
        ]
      },
      {
        "id": "reprise",
        "title": "Degraded mode, recovery and rebuild",
        "blocks": [
          {
            "t": "p",
            "text": "You must distinguish **keeping running** (degraded mode, manual procedures), **recovering** (restoring essential services on a clean base) and **rebuilding** (regaining a trusted and more robust system). Restarting too fast without eradicating the attacker exposes you to reinfection."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Degraded mode**: activate manual or fallback procedures already prepared by business units.",
              "**Prioritize** services to restore according to business impact and dependencies (directory and identities before dependent applications).",
              "**Rebuild on a clean base**: verified (uncompromised) backups, reinstalled or rebuilt systems, renewed secrets and accounts.",
              "**Validate before return to service**: tests, reinforced monitoring, recovery decision criteria.",
              "**Monitor for reinfection**: reinforced detection for several weeks."
            ]
          },
          {
            "t": "table",
            "head": [
              "Risk",
              "Measure"
            ],
            "rows": [
              [
                "Encrypted or altered backups",
                "Verify integrity and date before restoring, offline or immutable backups"
              ],
              [
                "Reinfection",
                "Full eradication, renewal of secrets, monitoring"
              ],
              [
                "Services restarted in disorder",
                "Recovery order justified by dependencies"
              ],
              [
                "Team exhaustion",
                "Rotation, rest, reinforcements"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Restoring does not mean going back to identical",
            "text": "Restoring a vulnerable system as it was replays the attack. Rebuilding fixes the causes (access, configurations, exploited vulnerabilities)."
          }
        ]
      },
      {
        "id": "sortie-rex",
        "title": "Exiting the crisis and lessons learned",
        "blocks": [
          {
            "t": "p",
            "text": "**Exiting the crisis** is decided explicitly: criteria (services restored, threat contained, notifications made), switch to remediation project steering, closing the cell and informing stakeholders. The **lessons-learned review** is held with hindsight, without seeking a culprit."
          },
          {
            "t": "def",
            "term": "Lessons-learned review (RETEX)",
            "text": "Structured analysis, after the crisis, of what happened, what worked and what failed, resulting in a tracked and dated action plan."
          },
          {
            "t": "list",
            "items": [
              "**Timeline** reconstructed from the decision log.",
              "**Analysis**: detection, decision, communication, recovery, coordination.",
              "**Action plan** with owners and deadlines, followed in management review.",
              "**Capitalization**: update of plans, directories, procedures, exercises.",
              "**Support** for people affected."
            ]
          }
        ]
      },
      {
        "id": "exercices",
        "title": "Training: crisis exercises",
        "blocks": [
          {
            "t": "p",
            "text": "A crisis plan never exercised is a hypothesis. Exercises range from a **simple plan review** to a **simulation in near-real conditions**. They test **decisions**, not only tools."
          },
          {
            "t": "table",
            "head": [
              "Type",
              "Objective",
              "Indicative duration"
            ],
            "rows": [
              [
                "Tabletop review",
                "Discuss a scenario, spot procedure gaps",
                "A few hours"
              ],
              [
                "Communication exercise",
                "Test messages, notifications, spokesperson",
                "Half a day"
              ],
              [
                "Crisis simulation",
                "Test the cell over time, with injects",
                "One day"
              ],
              [
                "Technical exercise",
                "Test restoration and rebuild",
                "Variable"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Realistic scenarios** adapted to the organization (ransomware, data leak, supplier attack).",
              "**Injects**: events injected during the exercise (a journalist calls, a new scope is discovered).",
              "**Observers** and evaluation grid.",
              "**Fictional and controlled**: an exercise is never run on real systems without a frame and agreement.",
              "**Action plan** after each exercise, as after a real crisis."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Involve management",
            "text": "An exercise that does not involve those who will really decide does not test governance. Plan short but regular sessions."
          }
        ]
      },
      {
        "id": "journal-decisions",
        "title": "Keeping the decision log",
        "blocks": [
          {
            "t": "p",
            "text": "Under pressure, memory rebuilds events. A designated person records every piece of information received, its source, every decision, its author, the time and the assumptions of the moment."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "07:40  info   supervision : partages chiffrés sur SRV-FIC (source : astreinte)\n07:55  decision  isoler le VLAN serveurs — décideur : DSI — hypothèse : propagation en cours\n08:10  action  isolement effectif, vérifié par test de connectivité"
          },
          {
            "t": "p",
            "text": "The log serves during the crisis, to relay teams, then afterwards for lessons learned, insurance and possible proceedings. It is kept outside affected systems. Decisions are judged with the information available when they were made, not with what is known later."
          },
          {"t":"p","text":"Also name a deputy: the person keeping the log cannot stay awake for days, and the relief must continue in the same format without a gap."},
          {"t":"p","text":"Test this format during exercises: a log nobody has ever kept will be kept badly on the day. Have a paper version ready to fill in."},
          {"t":"p","text":"Number the entries to avoid duplicates."},
          {"t":"p","text":"Timestamp each one."}
        ]
      }
    ],
    "useCases": [
      "A CISO and a CEO define the crisis escalation criteria and the composition of the cell.",
      "A communication manager prepares messages and a notification grid before any incident.",
      "A continuity manager designs a simulation exercise with injects for a fictional company.",
      "A response team plans the rebuild in an order justified by dependencies."
    ],
    "commonMistakes": [
      "Using the **compromised email** to coordinate the crisis.",
      "Confusing **restoration** and **rebuild**: restarting on a base not cleaned.",
      "Waiting for **certainty** before any decision, or deciding without recording or reviewing.",
      "Communicating **several versions** of the facts or announcing an unconfirmed cause.",
      "Neglecting **exhaustion** and team relief."
    ],
    "bestPractices": [
      "Define in advance escalation criteria, roles, cadence, fallback tools and hard trade-offs.",
      "Separate facts, hypotheses and unknowns; keep a decision log.",
      "Have a single spokesperson and a notification grid.",
      "Recover in a justified order, on a clean base, with reinforced monitoring.",
      "Train regularly, involve management and follow the lessons-learned actions."
    ],
    "keyPoints": [
      "A crisis exceeds ordinary handling capacity; escalation criteria are set beforehand.",
      "The cell separates decision, technical, communication and support; it relies on tools outside the system.",
      "You decide under uncertainty with options, deadlines and a trace.",
      "Communication is coherent, honest, with a single spokesperson; notifications are tracked in a grid.",
      "Keeping running, recovering and rebuilding are three distinct stages; do not restart on a compromised base.",
      "Lessons learned and exercises make the organization better."
    ]
  },
  "practice": [
    {
      "id": "bascule-crise",
      "kind": "case",
      "title": "Deciding whether to trigger the crisis",
      "context": [
        {
          "t": "p",
          "text": "Fictional retail company. Monday 7:00: tills and warehouse no longer work, files are encrypted on several servers, a ransom message appears. A journalist calls at 9:00 to ask whether customer data leaked."
        }
      ],
      "steps": [
        "Say whether the situation is an incident or a crisis and justify.",
        "List the cell’s first actions.",
        "State the coordination channels to use."
      ]
    },
    {
      "id": "ordre-reprise",
      "kind": "analysis",
      "title": "Justifying the recovery order of services",
      "context": [
        {
          "t": "p",
          "text": "After containment, services to restore: (1) identity directory, (2) point-of-sale system, (3) email, (4) warehouse (picking software), (5) showcase website, (6) accounting. Warehouse and point of sale depend on the directory. The most recent backups may have been encrypted."
        }
      ],
      "steps": [
        "Propose a recovery order with justification.",
        "State the checks before each return to service.",
        "Say what must be renewed."
      ]
    },
    {
      "id": "conception-exercice",
      "kind": "guided",
      "title": "Designing a simulation exercise",
      "context": [
        {
          "t": "p",
          "text": "You are preparing a half-day exercise for the crisis cell of a fictional 300-employee company, around a ransomware scenario."
        }
      ],
      "steps": [
        "Define three objectives.",
        "Propose four injects.",
        "Describe the debrief."
      ]
    },
      {
        "id": "labo-crise",
        "kind": "analysis",
        "title": "Deciding during a simulated crisis",
        "labId": "crisis-simulation-lab",
        "context": [
          {
            "t": "p",
            "text": "Test your crisis organisation on a fictitious ransomware case."
          }
        ],
        "steps": [
          "Open the lab and play the injects.",
          "For each decision note the missing information.",
          "Produce a lessons-learned with dated actions."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "National Cybersecurity Agency of France — publications and guides",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/"
    },
    {
      "title": "European Union Agency for Cybersecurity",
      "source": "ENISA",
      "url": "https://www.enisa.europa.eu/"
    },
    {
      "title": "Computer Security Incident Handling Guide (SP 800-61 family)",
      "source": "NIST",
      "url": "https://csrc.nist.gov/"
    }
  ]
};
