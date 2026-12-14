import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "s-ai-act-haut-risque-dossier",
  "lesson": {
    "intro": "Knowing that a system is high-risk is not enough: you must provide **proof of compliance**, that is, build a file that a body, an authority or a customer can examine. This course is the operational sequel to the classification course: it follows the natural order of a file (risks, data, documentation, logs, transparency, human oversight, robustness and cybersecurity, quality, conformity assessment, monitoring) and indicates for each requirement **what to do**, **who answers for it** and **which evidence to produce**. Requirements are described from the structure of Regulation (EU) 2024/1689; the consolidated text, implementing acts and harmonised standards must be reread at the date of use, since the 2026 omnibus changed the timeline and was not read in full.",
    "sections": [
      {
        "id": "cadrage-calendrier",
        "title": "Confirming classification and dating deadlines",
        "blocks": [
          {
            "t": "p",
            "text": "Before starting a file, confirm the two points that set its scope: **is the system high-risk?** (safety component of an Annex I product subject to third-party assessment, or use in an Annex III area) and **what is the organization’s role?** (provider, deployer, importer, distributor). The compliance file is above all the **provider’s** matter; the deployer has its own use obligations."
          },
          {
            "t": "table",
            "head": [
              "Item",
              "Deadline retained as of 14 December 2026",
              "Verification status"
            ],
            "rows": [
              [
                "Annex III high-risk systems",
                "2 December 2027 (postponed from 2 August 2026)",
                "Verified on 6 December 2026"
              ],
              [
                "Annex I regulated products",
                "2 August 2028 (postponed from 2 August 2027)",
                "Verified on 6 December 2026"
              ],
              [
                "Requirements of Articles 9 to 15 and provider obligations",
                "Content of the original regulation",
                "Not reread in the consolidated text: to confirm"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "A system can leave high risk, with evidence",
            "text": "An Annex III system may not be considered high-risk if it poses no significant risk to health, safety or fundamental rights, for example for a narrow procedural task. The provider must then **document its assessment** before placing on the market; profiling of natural persons remains high-risk."
          },
          {
            "t": "def",
            "term": "Compliance file",
            "text": "Structured set of documents and evidence demonstrating that a system meets the applicable requirements: classification, risk management, data, technical documentation, logs, human oversight, robustness, quality, assessment, declaration."
          }
        ]
      },
      {
        "id": "risques-donnees",
        "title": "Risk management and data governance (Articles 9 and 10)",
        "blocks": [
          {
            "t": "p",
            "text": "The **risk management system** is a continuous process over the whole lifecycle: identify and analyse known and reasonably foreseeable risks to health, safety and fundamental rights, estimate and evaluate them, adopt risk management measures, test the system and verify residual risk. It takes into account the intended purpose and reasonably foreseeable misuse."
          },
          {
            "t": "table",
            "head": [
              "Step",
              "Deliverable",
              "Evidence"
            ],
            "rows": [
              [
                "Identify",
                "Risk register by intended use and by group of people",
                "Dated, versioned register"
              ],
              [
                "Evaluate",
                "Severity, probability, detectability",
                "Documented scoring grid"
              ],
              [
                "Treat",
                "Design, control and information measures",
                "Treatment plan with owners"
              ],
              [
                "Test",
                "Performance, robustness, bias tests",
                "Reports and test sets"
              ],
              [
                "Reassess",
                "Review at each change and after an incident",
                "Review minutes"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Article 10 requires **data governance** for training, validation and test sets: design choices, origin and purpose of collection, preparation (annotation, cleaning), assumptions, examination of possible bias, detection and correction measures, identified gaps. Sets must be relevant, sufficiently representative and, as far as possible, free of errors and complete with regard to the intended use."
          },
          {
            "t": "list",
            "items": [
              "**Data sheet** per set: source, date, licence or legal basis, composition, limits, people concerned.",
              "**Bias analysis**: groups concerned, metrics, results, corrections.",
              "**Traceability** between dataset version, model version and evaluation results.",
              "**GDPR articulation**: legal basis, minimization, security, DPIA (dedicated course)."
            ]
          }
        ]
      },
      {
        "id": "documentation-journaux",
        "title": "Technical documentation and logs (Articles 11 and 12)",
        "blocks": [
          {
            "t": "p",
            "text": "The **technical documentation** must demonstrate compliance and allow authorities to assess the system; it is drawn up **before** placing on the market and kept up to date. Its minimum content is detailed in an annex of the regulation; in practice, plan at least the following sections."
          },
          {
            "t": "table",
            "head": [
              "Technical file section",
              "Content"
            ],
            "rows": [
              [
                "General description",
                "Intended purpose, version, interactions with other systems, user interface"
              ],
              [
                "Development",
                "Architecture, design choices, data (see data sheets), validation and tests"
              ],
              [
                "Human oversight",
                "Human control measures and their limits"
              ],
              [
                "Performance",
                "Accuracy, robustness, cybersecurity, metrics and thresholds"
              ],
              [
                "Risk management",
                "Summary of the risk management system"
              ],
              [
                "Changes",
                "Changes during the lifecycle"
              ],
              [
                "Standards and specifications",
                "Harmonised standards or other solutions applied"
              ],
              [
                "Post-market monitoring",
                "Monitoring plan"
              ],
              [
                "Declaration of conformity",
                "Copy of the declaration"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Article 12 requires **automatic logging** of events throughout the system’s lifetime, so as to ensure a level of **traceability** suited to the intended purpose: risk situations, substantial modifications, post-market monitoring and operation monitoring by the deployer. Providers and deployers keep logs under their control for an appropriate period, whose minimum is set by the regulation and must be reread."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Useful logs, safe logs",
            "text": "Log what allows reconstructing a decision (model version, relevant inputs, outputs, human intervention), applying minimization: logs contain personal data and must themselves be protected."
          }
        ]
      },
      {
        "id": "transparence-supervision",
        "title": "Transparency and human oversight (Articles 13 and 14)",
        "blocks": [
          {
            "t": "p",
            "text": "Article 13 requires the system to be designed so that deployers can **interpret its outputs** and use it appropriately: **instructions for use** describing the provider’s identity, characteristics, performance and its limits, risk circumstances, human oversight measures, expected lifetime, maintenance and logs."
          },
          {
            "t": "p",
            "text": "Article 14 requires a design allowing **effective human oversight** during use: understanding the system’s capacities and limits, remaining aware of the risk of **over-reliance** on its outputs, interpreting results correctly, **deciding not to use** an output or contesting it, and **interrupting** the system (stop button or equivalent procedure)."
          },
          {
            "t": "table",
            "head": [
              "Requirement",
              "Measure",
              "Evidence"
            ],
            "rows": [
              [
                "Interpret outputs",
                "Confidence indicators, explanations suited to the use",
                "Instructions, interface screenshots"
              ],
              [
                "Avoid over-reliance",
                "Training, alert messages, control sampling",
                "Training plan, review results"
              ],
              [
                "Be able to contest or ignore",
                "Contestation procedure, no blocking of the human decision",
                "Procedure, intervention logs"
              ],
              [
                "Be able to interrupt",
                "Safe system stop",
                "Documented stop test"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Formal oversight",
            "text": "An operator who mechanically approves hundreds of decisions does not exercise effective oversight. Design must make review possible (time, information, authority) and evidence must show that it takes place."
          }
        ]
      },
      {
        "id": "robustesse-securite",
        "title": "Accuracy, robustness and cybersecurity (Article 15)",
        "blocks": [
          {
            "t": "p",
            "text": "Article 15 requires an appropriate level of **accuracy**, **robustness** and **cybersecurity**, consistent throughout the lifecycle, with metrics declared in the instructions. Robustness targets resilience to errors, faults and inconsistencies; cybersecurity resilience to attempts of alteration by third parties, including AI-specific attacks."
          },
          {
            "t": "table",
            "head": [
              "AI-specific threat",
              "Test or control",
              "Evidence"
            ],
            "rows": [
              [
                "Training data poisoning",
                "Provenance, anomaly detection, dataset audit",
                "Data audit report"
              ],
              [
                "Adversarial examples (evasion)",
                "Adversarial tests on modified inputs",
                "Robustness report, before and after metrics"
              ],
              [
                "Model extraction or inversion",
                "Access limitation, repeated-query tests",
                "Configuration, test results"
              ],
              [
                "Drift after deployment",
                "Monitoring of performance and input data",
                "Dashboards, alert thresholds"
              ],
              [
                "Harmful feedback loops",
                "Analysis of outputs that become inputs",
                "Documented analysis"
              ]
            ]
          },
          {
            "t": "p",
            "text": "AI security courses (prompt injection, poisoning, red teaming) provide the tests; the file must **link** each requirement to a real, dated test, with the system version."
          }
        ]
      },
      {
        "id": "qualite-evaluation",
        "title": "Quality system, conformity assessment and marking (Articles 17, 43, 47 to 49)",
        "blocks": [
          {
            "t": "p",
            "text": "Providers set up a documented **quality management system** (Article 17): regulatory compliance strategy, design and control procedures, review, test and validation, data management, risk management, post-market monitoring, serious incident reporting, communication with authorities and documentation retention, along with responsibilities."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Conformity assessment**: depending on the case, a procedure based on **internal control** by the provider or a procedure with a **notified body**. For Annex I products, the product’s procedure applies.",
              "**EU declaration of conformity** (Article 47): document signed by the provider, kept available to authorities.",
              "**CE marking** (Article 48) affixed visibly, before placing on the market.",
              "**Registration** (Article 49) of the system in the planned European database.",
              "**New assessment** in case of substantial modification."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Harmonised standards",
            "text": "Compliance with harmonised standards published in the Official Journal may give a presumption of conformity with the requirements they cover. Their availability and timetable were not verified in this session: to check when building the file."
          },
          {
            "t": "def",
            "term": "Conformity assessment",
            "text": "Procedure by which the provider (through internal control) or a notified body demonstrates that a system meets the applicable requirements before it is placed on the market."
          }
        ]
      },
      {
        "id": "surveillance-incidents",
        "title": "Post-market monitoring and serious incidents",
        "blocks": [
          {
            "t": "p",
            "text": "The provider sets up a **post-market monitoring system** proportionate to the risks: active and systematic collection and analysis of data on the system’s performance throughout its lifetime (deployer feedback, logs, complaints, incidents), to assess continued compliance and feed risk management. A **monitoring plan** is part of the technical documentation."
          },
          {
            "t": "p",
            "text": "**Serious incidents** (for example serious harm to health, serious disruption of critical infrastructure, breach of fundamental rights) are reported to market surveillance authorities, with deadlines set by the regulation: **to reread in the consolidated text before writing them into a procedure**. Providers investigate, assess the risk and take corrective measures."
          },
          {
            "t": "table",
            "head": [
              "Element",
              "Content",
              "Evidence"
            ],
            "rows": [
              [
                "Monitoring plan",
                "Indicators, sources, frequency, thresholds, owners",
                "Versioned document"
              ],
              [
                "Incident register",
                "Description, cause, impact, notification, correction",
                "Register"
              ],
              [
                "Deployer feedback",
                "Reporting channel and handling",
                "Procedure, statistics"
              ],
              [
                "File update",
                "Revision of the risk management system",
                "History of revisions"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "One incident, several texts",
            "text": "An AI incident affecting personal data may also fall under the GDPR (72 hours), NIS2, DORA or the Cyber Resilience Act depending on the entity and product. Prepare a shared decision table with deadlines and recipients."
          }
        ]
      },
      {
        "id": "dossier-plan",
        "title": "Building the file and the action plan",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Frame**: intended purpose, classification, role, applicable deadline (dated).",
              "**Inventory gaps** by requirement (9 to 15, 17), with existing evidence.",
              "**Prioritize**: blocking requirements first (oversight, data, risks), then documentation and registration.",
              "**Produce evidence**: tests, reports, instructions, procedures, logs, training.",
              "**Assess conformity** under the applicable procedure and draw up the declaration.",
              "**Put into service** with marking, registration and monitoring plan.",
              "**Maintain**: review at each modification, after an incident and at a set interval."
            ]
          },
          {
            "t": "example",
            "title": "Example: table of contents of a file",
            "blocks": [
              {
                "t": "p",
                "text": "0 Framing and classification — 1 Risk management — 2 Data (sheets, bias) — 3 Technical documentation — 4 Logging — 5 Instructions and human oversight — 6 Accuracy, robustness, cybersecurity (test reports) — 7 Quality system — 8 Conformity assessment and declaration — 9 Post-market monitoring and incidents. Each chapter states the system version, the date and the owner."
              }
            ]
          }
        ]
      }
    ],
    "useCases": [
      "A compliance officer prepares the file of a candidate pre-screening system.",
      "A quality engineer writes the procedures of an AI vendor’s quality management system.",
      "An auditor checks that evidence exists for each requirement of Articles 9 to 15.",
      "A product manager plans post-market monitoring and the incident channel."
    ],
    "commonMistakes": [
      "Confusing **classification** with **compliance**: knowing the system is high-risk produces no evidence.",
      "Documenting **after the fact**: the file must exist before placing on the market.",
      "Filling in sections with no **real, dated, versioned tests**.",
      "Providing for a **human oversight** that nobody has the time or ability to exercise.",
      "Forgetting to **update** the file after a substantial modification or an incident."
    ],
    "bestPractices": [
      "Link each **requirement** to a measure, an owner, a test and evidence.",
      "Version **data, model, instructions and file** together.",
      "Test **human oversight** (time, information, stop authority).",
      "Plan a **monitoring plan** with thresholds and owners from design.",
      "Date and review **deadlines** at each change of the text."
    ],
    "keyPoints": [
      "The compliance file is above all the provider’s matter.",
      "Annex III: deadline postponed to 2 December 2027; Annex I: 2 August 2028 (2026 omnibus).",
      "Articles 9 to 15: risks, data, documentation, logs, transparency, oversight, robustness and cybersecurity.",
      "Quality system, conformity assessment, EU declaration, CE marking, registration.",
      "Post-market monitoring and serious incidents: deadlines to reread in the consolidated text.",
      "Each requirement is proven by a real, dated, versioned test."
    ]
  },
  "practice": [
    {
      "id": "dossier-fictif",
      "kind": "guided",
      "title": "Building the table of contents of a fictional compliance file",
      "context": [
        {
          "t": "p",
          "text": "Your company publishes a consumer credit scoring system. You are the provider. The system is deployed by banks. You have a historical training set and an overall performance report, with no analysis by group of people."
        }
      ],
      "steps": [
        "Confirm the classification and the deadline.",
        "For six requirements, state the likely gap and the evidence to produce.",
        "Propose a priority order."
      ]
    },
    {
      "id": "matrice-exigences",
      "kind": "case",
      "title": "Linking requirements, measures and evidence",
      "context": [
        {
          "t": "p",
          "text": "An auditor asks you, for a candidate screening system, to show how the human oversight requirement (Article 14) is met. The system displays a ranking and the recruiter can modify or ignore the decision."
        }
      ],
      "steps": [
        "List four design or organizational measures.",
        "For each, give evidence.",
        "Identify a risk of formal oversight."
      ]
    },
    {
      "id": "plan-surveillance",
      "kind": "analysis",
      "title": "Building a post-market monitoring plan",
      "context": [
        {
          "t": "p",
          "text": "Your candidate pre-screening system is deployed at twelve customers. Six months after going live, a customer reports that the rejection rate of applications from people over 50 has increased with no change to the system."
        }
      ],
      "steps": [
        "State the indicators and thresholds of a monitoring plan.",
        "Describe the approach for this report.",
        "Say when to notify the authorities."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Regulation (EU) 2024/1689 (AI Act) — official text",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
    },
    {
      "title": "Regulatory framework for artificial intelligence",
      "source": "European Commission",
      "url": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"
    },
    {
      "title": "Artificial intelligence: resources and recommendations",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/intelligence-artificielle"
    }
  ]
};
