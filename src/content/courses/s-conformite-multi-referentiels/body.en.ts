import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "s-conformite-multi-referentiels",
  "lesson": {
    "intro": "A real organization does not face one text at a time. A health software vendor hosted in the cloud must at least articulate the GDPR, the health data hosting framework, cloud security requirements, the Cyber Resilience Act for its product, and sometimes NIS2 and the AI Act. This course teaches how to **map** requirements, tell what is a legal text and what is a voluntary certification, **share** evidence and build a dated compliance plan. It also covers three texts with strong practical impact: HDS, SecNumCloud and the Data Act, as well as eIDAS 2.0. Points that could not be reread on official sources are flagged and must be rechecked.",
    "sections": [
      {
        "id": "cartographie",
        "title": "Mapping: legal, certification, qualification, framework",
        "blocks": [
          {
            "t": "p",
            "text": "Before handling requirements, each text must be classified by nature: this determines who is bound, how it is proven and what is at stake."
          },
          {
            "t": "table",
            "head": [
              "Item",
              "Nature",
              "Who is bound?",
              "Evidence"
            ],
            "rows": [
              [
                "GDPR, DORA, AI Act, CRA, Data Act, eIDAS",
                "Regulations: directly applicable law",
                "Actors within the text’s scope",
                "Documentation, registers, authority inspections"
              ],
              [
                "NIS2, product liability directive",
                "Directives: effects through national laws",
                "According to the transposition law",
                "According to national law"
              ],
              [
                "ISO/IEC 27001, ISO 22301",
                "Voluntary, certifiable standards",
                "Whoever commits to them or has them imposed by a customer",
                "Certificate from an accredited body"
              ],
              [
                "HDS",
                "Certification required by French law to host certain health data",
                "The hosts concerned",
                "Certificate from an accredited body"
              ],
              [
                "SecNumCloud",
                "ANSSI framework, with qualification",
                "Voluntary, or required by a customer, tender or rule",
                "Qualification issued after evaluation"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "The vocabulary trap",
            "text": "Saying “SecNumCloud-compliant” or “HDS-certified” without specifying scope, date and body proves nothing. Likewise, never say a framework is “mandatory” without citing the text or contract that imposes it."
          },
          {
            "t": "def",
            "term": "Qualification",
            "text": "Recognition granted to a product or service after assessing its conformity with a framework, for example ANSSI’s for cloud offers."
          }
        ]
      },
      {
        "id": "hds",
        "title": "HDS: health data hosting",
        "blocks": [
          {
            "t": "p",
            "text": "In France, hosting personal health data collected during prevention, diagnosis, care or social and medico-social follow-up, on behalf of the controller, in principle requires a health data host (HDS) **certification**, issued by an accredited certification body against a framework. This requirement rests on the Public Health Code."
          },
          {
            "t": "list",
            "items": [
              "**Who is concerned**: hosts (hosting companies, cloud providers, vendors that themselves host their customers’ data).",
              "**Who is not, by this fact alone**: the health establishment keeping its own data in its own system.",
              "**Evidence**: HDS certificate, with its activity scope and dates.",
              "**Complement**: the GDPR applies in parallel (processing, security, rights, breaches)."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "To check at each use",
            "text": "The exact content of the framework, its version, certifiable activities and deadlines could not be reread on the digital health agency’s official site at the course’s verification. Read the framework in force and the host’s certificate before any commitment."
          },
          {
            "t": "example",
            "title": "Example: a patient record vendor",
            "blocks": [
              {
                "t": "p",
                "text": "A vendor sells online patient record software and hosts the data with a cloud provider. It must check that the provider is HDS-certified for the activities concerned, that the GDPR processing contract is signed and that its own possible hosting activity is covered. A certificate obtained for another activity is not enough."
              }
            ]
          }
        ]
      },
      {
        "id": "secnumcloud",
        "title": "SecNumCloud: qualifying cloud providers",
        "blocks": [
          {
            "t": "p",
            "text": "SecNumCloud is a **framework** from the national information systems security agency describing security requirements for cloud computing service providers. A provider can obtain a **qualification** after evaluation by an assessment centre. The framework notably covers operations security, data protection, subcontractor management and requirements to protect against the application of laws from outside the Union, depending on the version in force."
          },
          {
            "t": "table",
            "head": [
              "Question",
              "Cautious answer"
            ],
            "rows": [
              [
                "Is it mandatory?",
                "Not for all: required by certain customers, public tenders or sector rules, to check in the applicable text or contract"
              ],
              [
                "Is it an ISO standard?",
                "No: it is a national framework with a qualification procedure"
              ],
              [
                "Does it equal GDPR compliance?",
                "No: it provides security guarantees without exempting from GDPR obligations"
              ],
              [
                "What to read before relying on a qualification?",
                "The precise scope of qualified offers, the framework version and the qualification date"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Unconfirmed version",
            "text": "The framework’s version number, its current requirements and the list of qualified providers could not be reread on the agency’s official site at the course’s verification. Consult the official source before citing a precise requirement."
          }
        ]
      },
      {
        "id": "eidas",
        "title": "eIDAS 2.0 and the European Digital Identity Wallet",
        "blocks": [
          {
            "t": "p",
            "text": "Regulation (EU) 2024/1183, known as **eIDAS 2.0**, amends the framework for electronic identification and trust services. It entered into force on **20 May 2024** and provides for a **European Digital Identity Wallet** that each Member State must offer its citizens and residents no later than **24 months after the entry into force of the corresponding implementing acts**. The date of these implementing acts was not confirmed at the course’s verification."
          },
          {
            "t": "list",
            "items": [
              "**Identity wallet**: lets people store and present identity attestations and electronic attestations of attributes, with the person controlling what they share.",
              "**Trust services**: signatures, seals, timestamps, electronic registered delivery, website authentication; their qualified provision requires a conformity assessment.",
              "**Acceptance**: certain organizations will have to accept the wallet in their services, under the conditions set by the regulation."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "For an architect",
            "text": "Treat the wallet as a source of verifiable identity and attributes: minimize the data requested, validate signatures, log presentations and provide a fallback for people with no wallet."
          }
        ]
      },
      {
        "id": "data-act",
        "title": "Data Act: data access and provider switching",
        "blocks": [
          {
            "t": "p",
            "text": "Regulation (EU) 2023/2854, the **Data Act**, has applied since **12 September 2025**. It organizes access to data generated by connected products and related services, fairness rules in business-to-business contracts, exceptional access by public bodies in case of exceptional need, interoperability requirements and **switching between data processing service providers** (cloud)."
          },
          {
            "t": "table",
            "head": [
              "Switching rule",
              "Content"
            ],
            "rows": [
              [
                "Customer notice",
                "At most two months"
              ],
              [
                "Transition period",
                "At least 30 days"
              ],
              [
                "Customer data retrieval",
                "At least 30 days"
              ],
              [
                "Switching charges",
                "Removed from 12 January 2027"
              ]
            ]
          },
          {
            "t": "p",
            "text": "For a customer, this means negotiating **reversible** contracts: export formats, assistance, retention period after termination. For a provider, it means equipping export and migration. For a connected-product manufacturer, it means designing user access to their data from the start."
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Link with security",
            "text": "Reversibility requirements must not weaken security: bulk data export must be authenticated, logged and protected, and deletion of data after transfer must be demonstrable."
          }
        ]
      },
      {
        "id": "frise",
        "title": "The 2024–2028 deadline timeline (verified 6 December 2026)",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Date",
              "Deadline",
              "Status"
            ],
            "rows": [
              [
                "13 December 2024",
                "Regulation (EU) 2023/988 on general product safety applies",
                "Verified"
              ],
              [
                "17 January 2025",
                "DORA applies",
                "Verified"
              ],
              [
                "2 February 2025",
                "AI Act: prohibited practices and AI literacy",
                "Verified"
              ],
              [
                "2 August 2025",
                "AI Act: general-purpose AI models",
                "Verified"
              ],
              [
                "12 September 2025",
                "Data Act applies",
                "Verified"
              ],
              [
                "2 August 2026",
                "AI Act: transparency (Article 50), with a transitional regime until 2 December 2026",
                "Verified"
              ],
              [
                "11 September 2026",
                "Cyber Resilience Act: notifications",
                "Consistent secondary sources"
              ],
              [
                "2 December 2026",
                "AI Act: new prohibition applies; end of Article 50 transitional regime",
                "Verified"
              ],
              [
                "9 December 2026",
                "Transposition of Directive (EU) 2024/2853 on liability for defective products",
                "Verified"
              ],
              [
                "12 January 2027",
                "Data Act: end of switching charges",
                "Verified"
              ],
              [
                "2 December 2027",
                "AI Act: Annex III high-risk systems",
                "Verified"
              ],
              [
                "11 December 2027",
                "Cyber Resilience Act: most other obligations",
                "Consistent secondary sources"
              ],
              [
                "2 August 2028",
                "AI Act: Annex I regulated products",
                "Verified"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "NIS2 in France",
            "text": "The status of the French NIS2 transposition law could not be confirmed: the timeline therefore contains no national date. Check the status on Légifrance before planning."
          }
        ]
      },
      {
        "id": "matrice-preuves",
        "title": "Correspondence matrix and shared evidence",
        "blocks": [
          {
            "t": "p",
            "text": "One measure feeds several requirements. The **matrix** links each requirement (article or clause) to a measure, an owner, evidence and a review date. The goal is to “prove once, reuse everywhere”, without presuming that evidence is valid for another text."
          },
          {
            "t": "table",
            "head": [
              "Measure",
              "GDPR",
              "NIS2",
              "DORA",
              "CRA",
              "ISO/IEC 27001",
              "Evidence"
            ],
            "rows": [
              [
                "Incident handling and notification",
                "Art. 33–34",
                "Art. 23",
                "Major incidents",
                "Art. 14",
                "Clause 8, organizational controls",
                "Procedure, exercise, register"
              ],
              [
                "Supplier management",
                "Art. 28",
                "Art. 21",
                "Register and contracts",
                "Components",
                "Supplier controls",
                "Register, contracts, assessments"
              ],
              [
                "Backups and continuity",
                "Art. 32",
                "Art. 21",
                "Tests, recovery",
                "Availability",
                "Continuity",
                "Exercise reports"
              ],
              [
                "Governance",
                "Accountability",
                "Art. 20",
                "Management body",
                "Manufacturer’s management",
                "Clause 5",
                "Minutes, approved policy"
              ],
              [
                "Vulnerability management",
                "Art. 32",
                "Art. 21",
                "Tests",
                "Annex I, SBOM",
                "Technological controls",
                "Patch logs, reports"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Sharing is not assimilating",
            "text": "Evidence may serve several texts, but each text keeps its definitions, deadlines and recipients. Keep a “specificities” column in the matrix."
          },
          {
            "t": "def",
            "term": "Compliance matrix",
            "text": "A table linking each requirement (article or clause) to a measure, an owner, evidence and a review date, to steer compliance with several texts."
          }
        ]
      },
      {
        "id": "audit-plan",
        "title": "Compliance audit and implementation plan",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Define the scope**: entities, products, services, data, countries.",
              "**Map the texts** and their status (in force, applicable, being transposed) with the verification date.",
              "**Measure the gap** by requirement: compliant, partial, non-compliant, not applicable, with evidence.",
              "**Prioritize** by deadline, risk and effort; handle first what already applies.",
              "**Plan** actions, owners, budgets and milestones.",
              "**Audit** regularly: annual internal audit, management review, follow-up of gaps.",
              "**Monitor**: follow regulatory changes and date each update."
            ]
          },
          {
            "t": "example",
            "title": "Example: prioritization for a health vendor",
            "blocks": [
              {
                "t": "p",
                "text": "Priority 1: GDPR and HDS hosting, already enforceable and high impact. Priority 2: preparing CRA notification, applicable since 11 September 2026. Priority 3: tracking NIS2 depending on the state of the law. Priority 4: AI Act if the product embeds AI, with the December 2027 deadline to be reconfirmed."
              }
            ]
          }
        ]
      }
    ],
    "useCases": [
      "A compliance officer builds the requirements matrix of a cloud health vendor.",
      "A buyer checks a cloud provider’s HDS certificates and qualifications before contracting.",
      "An architect prepares the integration of a digital identity wallet into an online public service.",
      "A chief technology officer renegotiates a cloud contract to include the Data Act’s switching rules."
    ],
    "commonMistakes": [
      "Presenting a **voluntary framework** as a legal obligation, or the opposite.",
      "Citing a **certificate** without checking its scope, date and body.",
      "Assuming **evidence** is valid for all texts without checking their specificities.",
      "Ignoring **deadlines already applicable** to focus on future ones.",
      "Forgetting that **compliance is dated**: a text or version may have changed."
    ],
    "bestPractices": [
      "Keep a **living matrix** of requirements, measures and evidence, with owner and review date.",
      "Classify each text by **nature** (regulation, directive, standard, certification, qualification).",
      "Handle first what is **applicable today**, then plan the rest.",
      "Require **readable certificates**: scope, dates, body, framework version.",
      "Provide **reversibility** and exit in every digital services contract."
    ],
    "keyPoints": [
      "Distinguish regulation, directive, standard, certification, qualification and framework.",
      "HDS: certification for health data hosting; check scope and framework version.",
      "SecNumCloud: ANSSI framework and qualification, not mandatory for all.",
      "eIDAS 2.0: digital identity wallet; date of implementing acts to confirm.",
      "Data Act: applicable since 12 September 2025; switching charges removed on 12 January 2027.",
      "Matrix and timeline: prove once, date, handle the applicable first."
    ]
  },
  "practice": [
    {
      "id": "classer-elements",
      "kind": "guided",
      "title": "Classifying eight items by nature",
      "context": [
        {
          "t": "p",
          "text": "Classify each as regulation, directive, standard, certification, qualification or framework: GDPR, NIS2, ISO/IEC 27001, HDS certificate, SecNumCloud (the document), a provider’s SecNumCloud qualification, Data Act, ISO 22301."
        }
      ],
      "steps": [
        "Fill in the nature of each item.",
        "Indicate who is bound and what evidence is expected.",
        "Say which are voluntary by default."
      ]
    },
    {
      "id": "contrat-cloud",
      "kind": "case",
      "title": "Revising a cloud contract with the Data Act",
      "context": [
        {
          "t": "p",
          "text": "A cloud services contract provides: six-month termination notice, data retrieval possible for ten days after the end, exit fees of EUR 15,000, proprietary export formats."
        }
      ],
      "steps": [
        "Spot the clauses incompatible with the switching rules.",
        "Propose compliant clauses.",
        "State what depends on the date."
      ]
    },
    {
      "id": "plan-priorise",
      "kind": "analysis",
      "title": "Prioritizing a compliance plan",
      "context": [
        {
          "t": "p",
          "text": "A 150-employee vendor sells patient record software with an AI triage-support feature, hosted with a cloud provider. It has no ISO 27001 certification, no incident notification procedure and no SBOM."
        }
      ],
      "steps": [
        "List the texts that probably apply and their status.",
        "Propose the priority order.",
        "State the evidence to produce first."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Regulation (EU) 2023/2854 (Data Act) — official text",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2023/2854/oj"
    },
    {
      "title": "Regulation (EU) 2024/1183 (eIDAS 2.0) — official text",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2024/1183/oj"
    },
    {
      "title": "Health data hosting",
      "source": "Digital Health Agency",
      "url": "https://esante.gouv.fr/"
    },
    {
      "title": "Frameworks and qualifications",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/"
    }
  ]
};
