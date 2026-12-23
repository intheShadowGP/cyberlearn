import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "s-dora-resilience",
  "lesson": {
    "intro": "Banks, insurers, investment firms, payment institutions, crypto-asset service providers and other financial players depend entirely on their information systems and digital providers. The DORA regulation (Regulation (EU) 2022/2554) harmonizes **digital operational resilience** requirements for the whole Union financial sector. Unlike NIS2, it is a **regulation**: it applies directly, since **17 January 2025**. This course gives its structure, practical points of attention and how to link it to other texts. Precise figures (reporting deadlines, frequency of certain tests, penalties) must be reread in the official text and its delegated acts: they could not be reread at the course’s last verification.",
    "sections": [
      {
        "id": "cadre",
        "title": "Nature of the text and scope",
        "blocks": [
          {
            "t": "p",
            "text": "DORA is a **regulation**: identical text in all Member States, directly applicable. It covers a broad range of **financial entities** (credit institutions, investment firms, payment and e-money institutions, insurance and reinsurance undertakings, fund managers, crypto-asset service providers, market infrastructures, rating agencies, etc.) as well as the **ICT third-party service providers** serving them. The precise list is in Article 2."
          },
          {
            "t": "table",
            "head": [
              "Date",
              "Fact",
              "Verification status"
            ],
            "rows": [
              [
                "17 January 2025",
                "DORA applies",
                "Verified"
              ],
              [
                "Implementing Regulation (EU) 2024/2956",
                "Templates for the register of information on ICT providers",
                "Verified"
              ],
              [
                "Designation of critical providers",
                "By the European Supervisory Authorities (ESAs)",
                "Verified"
              ],
              [
                "Reporting deadlines, test frequency, penalties",
                "Set by the regulation and its delegated acts",
                "To reread in the official text: not rechecked"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "legal",
            "title": "Lex specialis",
            "text": "For financial entities, DORA is in practice the specific cybersecurity and resilience regime: it applies in priority over NIS2’s general requirements on the same subjects, without exempting from other texts (the GDPR in particular). Always check which text prevails for each obligation."
          },
          {
            "t": "def",
            "term": "Digital operational resilience",
            "text": "An entity’s ability to build, assure and review its operational integrity and reliability by ensuring, directly or indirectly, the ICT services it relies on, so as to keep providing financial services despite disruptions."
          }
        ]
      },
      {
        "id": "piliers",
        "title": "The five pillars of DORA",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Pillar",
              "Purpose",
              "Examples of requirements"
            ],
            "rows": [
              [
                "**ICT risk management**",
                "Governance and risk management framework",
                "Management body responsibility, resilience strategy, asset identification, protection, detection, response, recovery, backups"
              ],
              [
                "**ICT-related incident management**",
                "Process, classification, reporting",
                "Procedure, classification, reports to authorities"
              ],
              [
                "**Digital operational resilience testing**",
                "Periodic testing programme",
                "Vulnerability assessments, scenario tests, advanced threat-led tests for certain entities"
              ],
              [
                "**ICT third-party risk**",
                "Supplier management and oversight of critical providers",
                "Strategy, register of information, contractual clauses, exit strategy"
              ],
              [
                "**Information sharing**",
                "Voluntary exchange of cyber threat intelligence",
                "Sharing arrangements between financial entities"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Management accountability",
            "text": "The management body defines, approves, oversees and is accountable for the ICT risk management framework. As in NIS2, governance is an obligation, not an option: training, budget, review of reports."
          }
        ]
      },
      {
        "id": "risque-tic",
        "title": "Managing ICT risk",
        "blocks": [
          {
            "t": "p",
            "text": "The risk management framework must be **documented, reviewed at least annually** and after each major incident, and cover **identification** of functions and assets, **protection and prevention**, **detection** of anomalous activity, **response and recovery**, **learning** and **communication**. It includes continuity policies (response and recovery plans, tested backups and restoration)."
          },
          {
            "t": "list",
            "items": [
              "**Inventory** of critical or important functions, information assets and dependencies.",
              "**Access control**, encryption, patch management, separation of environments.",
              "Centralized **monitoring** and detection, with alert thresholds.",
              "Continuity and recovery **plans**, regularly tested **backups** and **restores**.",
              "**Lessons learned** after incidents and tests."
            ]
          },
          {
            "t": "example",
            "title": "Example: a bank and a critical function",
            "blocks": [
              {
                "t": "p",
                "text": "A bank identifies its payment system as a **critical function**. It sets recovery objectives, lists its dependencies (host, network, vendor), implements redundancy, tests failover each year and keeps exercise reports, with corrective actions approved by management."
              }
            ]
          }
        ]
      },
      {
        "id": "incidents",
        "title": "ICT-related incidents: classification and reporting",
        "blocks": [
          {
            "t": "p",
            "text": "Entities set up an **incident management process** that detects, records, classifies and handles incidents, then identifies the **major incidents** to report to the competent authority. Classification relies on common criteria (number of clients or transactions affected, duration, geographical spread, data loss, criticality of services, economic impact) specified by delegated acts."
          },
          {
            "t": "table",
            "head": [
              "Stage",
              "Principle"
            ],
            "rows": [
              [
                "**Detection and recording**",
                "Every incident is logged"
              ],
              [
                "**Classification**",
                "Applying the criteria to determine whether the incident is major"
              ],
              [
                "**Initial notification**",
                "Quick, as soon as it is qualified as major"
              ],
              [
                "**Intermediate report**",
                "Update of the situation"
              ],
              [
                "**Final report**",
                "Root-cause analysis and measures taken"
              ],
              [
                "**Informing clients**",
                "When the incident affects their financial interests, with protective measures"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Exact deadlines to reread",
            "text": "The deadlines for each stage and the content of reports are set by the regulation and its delegated acts. They could not be reread on the official site at the course’s last verification: refer to the text in force before writing them into a procedure."
          },
          {
            "t": "p",
            "text": "One incident may also trigger a **GDPR notification** if personal data is involved. Channels, recipients and contents differ: prepare a decision table."
          }
        ]
      },
      {
        "id": "tests",
        "title": "Digital operational resilience testing",
        "blocks": [
          {
            "t": "p",
            "text": "Entities establish a **testing programme** proportionate to their size and risk profile: vulnerability assessments and scans, source code reviews where feasible, network and physical security tests, scenario tests, compatibility tests, performance tests, end-to-end tests and penetration tests. Tests are performed by **independent** parties, internal or external, with follow-up and correction of findings."
          },
          {
            "t": "p",
            "text": "Some entities, identified on impact and maturity criteria, also perform **advanced threat-led penetration testing** (TLPT) on their critical or important functions in production, under scope, tester quality and frequency rules set by the text and its acts. Frequency and criteria must be reread in the regulation."
          },
          {
            "t": "list",
            "items": [
              "**Plan** an annual programme covering critical systems.",
              "**Document** methodology, scope, results and remediation plans.",
              "**Follow** the correction of findings through to closure.",
              "**Also test** continuity and recovery plans."
            ]
          }
        ]
      },
      {
        "id": "tiers",
        "title": "ICT third-party service providers",
        "blocks": [
          {
            "t": "p",
            "text": "Entities remain **fully responsible** for complying with DORA even when they outsource. They adopt a **strategy** on provider risk, assess each provider before contracting, and maintain a **register of information** on all contractual arrangements for ICT services (Article 28, paragraph 3), whose templates are set by Implementing Regulation (EU) 2024/2956."
          },
          {
            "t": "table",
            "head": [
              "Requirement",
              "Practical content"
            ],
            "rows": [
              [
                "**Register of information**",
                "Structured list of arrangements, providers, supported functions, data location and subcontractors"
              ],
              [
                "**Contractual clauses**",
                "Service description, processing locations, service levels, incident assistance, audit and access rights, notification, termination"
              ],
              [
                "**Critical or important functions**",
                "Reinforced clauses, tests, exit plans"
              ],
              [
                "**Exit strategy**",
                "Ability to leave a provider without interrupting services"
              ],
              [
                "**Critical providers**",
                "Designated by the European Supervisory Authorities, which exercise direct oversight"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Purchasing reflex",
            "text": "Every ICT contract must be reread against the DORA grid: audit right, incident notification, sub-processors, location, reversibility. A cloud provider’s standard contract is not always enough: negotiate an amendment."
          },
          {
            "t": "def",
            "term": "Critical third-party provider",
            "text": "ICT service provider designated by the European Supervisory Authorities because of its systemic importance for financial entities, and subject to oversight at European level."
          }
        ]
      },
      {
        "id": "articulation",
        "title": "Articulation with NIS2, the GDPR and standards",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Text",
              "Relation with DORA"
            ],
            "rows": [
              [
                "**NIS2**",
                "DORA is the sector regime for financial entities on the subjects it covers; NIS2’s other requirements remain to be analysed"
              ],
              [
                "**GDPR**",
                "Applies in parallel: notification of a data breach to the data protection authority"
              ],
              [
                "**ISO/IEC 27001 and ISO 22301**",
                "Provide useful evidence (risk management, continuity) without equalling DORA compliance"
              ],
              [
                "**EBA, ESMA, EIOPA**",
                "European supervisory authorities that specify requirements and oversee critical providers"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Method",
            "text": "For an incident or a contract, list the applicable texts, recipient authorities, deadlines and evidence: a single table avoids omissions during a crisis."
          }
        ]
      },
      {
        "id": "scenario-dora",
        "title": "Scenario: an outage at an ICT service provider",
        "blocks": [
          {
            "t": "p",
            "text": "A financial entity’s payment service is interrupted by a provider outage. The approach follows the pillars studied: acknowledge the incident and open the register, assess whether it is major against the applicable classification criteria, inform the competent authorities within the deadlines set by the implementing texts, and inform clients when their financial interests are affected."
          },
          {
            "t": "p",
            "text": "In parallel, activate continuity: degraded mode, alternative solution, communication. After the crisis, lessons learned question the provider register, contract clauses, concentration and the exit plan."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Check the texts",
            "text": "classification thresholds and exact deadlines are in the technical standards adopted under the regulation; consult the version in force before any real decision."
          },
          {"t":"p","text":"Rehearse this sequence before it is needed, with the provider if the contract allows: emergency numbers, information deadlines and the real ability to switch over are hard to discover mid-outage. Record observed gaps and assign each action to an owner."},
          {"t":"p","text":"Finally check that the register of provider agreements is up to date: it shows immediately which functions depend on the failing provider, which are critical or important, and which subcontractors are in the chain. Without it, impact assessment rests on the teams’ memory."},
          {"t":"p","text":"Record the test date."}
        ]
      }
    ],
    "useCases": [
      "A resilience manager runs a bank’s register of information on ICT providers.",
      "A CISO defines the criteria for classifying major incidents and the notification chain.",
      "A buyer rereads cloud contracts against the clauses DORA expects.",
      "An internal auditor evaluates the resilience testing programme and remediation follow-up."
    ],
    "commonMistakes": [
      "Believing **NIS2** or ISO/IEC 27001 are enough for DORA compliance.",
      "Writing **notification deadlines** from memory rather than from the text and delegated acts in force.",
      "Forgetting that **outsourcing** does not transfer responsibility.",
      "Keeping an incomplete **register**: missing subcontractors and data location.",
      "Running **tests** without following remediation through to closure."
    ],
    "bestPractices": [
      "Involve **management** in approving and following the risk management framework.",
      "Link the **register of information** to purchasing: no ICT contract signed outside the register.",
      "Test the **notification chain** end to end in a crisis exercise.",
      "Plan a realistic **exit strategy** for each critical function.",
      "Keep **dated evidence** (minutes, test reports, amendments)."
    ],
    "keyPoints": [
      "DORA is a regulation, applicable since 17 January 2025.",
      "Five pillars: ICT risk, incidents, testing, third parties, information sharing.",
      "The entity remains responsible even when it outsources.",
      "The register of information on ICT providers is mandatory (Article 28, paragraph 3).",
      "Critical providers are designated and overseen at European level.",
      "Exact deadlines and the frequency of advanced tests must be reread in the official text."
    ]
  },
  "practice": [
    {
      "id": "registre-prestataires",
      "kind": "guided",
      "title": "Building register lines",
      "context": [
        {
          "t": "p",
          "text": "A payment company uses: **(a)** a cloud host for its transaction engine, **(b)** an anti-fraud software vendor, **(c)** a premises cleaning company. It prepares its register of information on arrangements relating to ICT services."
        }
      ],
      "steps": [
        "State which of the three are ICT services.",
        "For those in the register, list five pieces of information to fill in.",
        "Say which probably support a critical function and what that changes."
      ]
    },
    {
      "id": "classer-incident",
      "kind": "case",
      "title": "Classifying an incident",
      "context": [
        {
          "t": "p",
          "text": "A payment institution suffers a 3-hour outage of its transaction engine on a Saturday. 15% of payments are refused. No data is lost; the cause is a faulty update of a component supplied by a provider."
        }
      ],
      "steps": [
        "Apply the classification criteria and say whether the incident is probably major.",
        "List the notifications to consider.",
        "Identify the evidence to keep."
      ]
    },
    {
      "id": "lecture-contrat",
      "kind": "analysis",
      "title": "Rereading a cloud provider contract",
      "context": [
        {
          "t": "p",
          "text": "A cloud provider’s standard contract provides: annual audit by independent report only; incident notification “within a reasonable time”; sub-processors changeable without notice; data stored “in the Union or elsewhere”; termination on thirty days with no migration help."
        }
      ],
      "steps": [
        "Spot the clauses insufficient under DORA for a critical function.",
        "Propose an amendment for each.",
        "State what must be documented in the register."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Regulation (EU) 2022/2554 (DORA) — official text",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2022/2554/oj"
    },
    {
      "title": "Digital operational resilience act",
      "source": "European Banking Authority",
      "url": "https://www.eba.europa.eu/"
    },
    {
      "title": "Implementation of DORA in France",
      "source": "Prudential Supervision and Resolution Authority",
      "url": "https://acpr.banque-france.fr/"
    }
  ]
};
