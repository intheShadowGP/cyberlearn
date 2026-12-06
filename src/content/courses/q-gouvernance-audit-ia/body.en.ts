import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "q-gouvernance-audit-ia",
  "lesson": {
    "intro": "Securing a model is not enough: an organization must know **which AI systems it uses or provides**, for which uses, with which risks, under whose responsibility, and how it reacts when one of them misbehaves. Assistants installed without validation (“shadow AI”), models customized by business teams and agents connected to tools create risks that neither the CISO alone nor the lawyer alone can handle. This course provides the **governance** framework and the **audit** method: frameworks (NIST AI RMF, ISO/IEC 42001), articulation with the AI Act, threat lists (OWASP, MITRE ATLAS), red teaming, monitoring and incidents. Framework versions are dated; those that could not be reread are flagged.",
    "sections": [
      {
        "id": "gouvernance",
        "title": "Why and how to govern AI",
        "blocks": [
          {
            "t": "p",
            "text": "**AI governance** is the set of roles, policies, processes and controls that decide which AI systems can be developed, bought and deployed, under what conditions and under whose responsibility. It replaces neither security nor data protection: it coordinates them and adds AI-specific subjects (bias, explainability, drift, misuse)."
          },
          {
            "t": "def",
            "term": "AI governance",
            "text": "The set of roles, policies, processes and controls that frame the development, acquisition, deployment and monitoring of an organization’s AI systems."
          },
          {
            "t": "table",
            "head": [
              "Role",
              "Contribution"
            ],
            "rows": [
              [
                "**Management**",
                "Risk appetite, policy, trade-offs and resources"
              ],
              [
                "**AI governance lead**",
                "Steers the inventory, validations and reviews"
              ],
              [
                "**System owner**",
                "Answers for the system’s use, performance and risks"
              ],
              [
                "**Security**",
                "Tests, hardening, logging, incident management"
              ],
              [
                "**Data protection and legal**",
                "GDPR, AI Act, contracts, data subject rights"
              ],
              [
                "**Business and users**",
                "Proper use, feedback on errors and drift"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Shadow AI",
            "text": "An AI service used without validation (an online assistant fed with internal data, an agent connected to the mailbox) escapes all controls. Banning it without a replacement offer moves the problem; you need a fast validation path and a list of approved tools."
          }
        ]
      },
      {
        "id": "inventaire",
        "title": "Inventory, classification and validation",
        "blocks": [
          {
            "t": "p",
            "text": "The first deliverable of governance is an **inventory** of AI systems: without it, no risk analysis or regulatory obligation can be steered. Each entry describes the system, its intended use, its owner, the provider and model, the data processed, the organization’s role (provider or deployer), the retained classification and the last review date."
          },
          {
            "t": "table",
            "head": [
              "Field",
              "Example"
            ],
            "rows": [
              [
                "System and intended use",
                "Drafting assistant for customer service"
              ],
              [
                "Owner",
                "Head of customer service"
              ],
              [
                "Provider and model",
                "External provider; language model hosted in the Union"
              ],
              [
                "Data processed",
                "Customer emails, including personal data"
              ],
              [
                "Role (AI Act)",
                "Deployer"
              ],
              [
                "Classification",
                "Transparency (Article 50); to confirm"
              ],
              [
                "Measures",
                "Human review, logging, ban on sensitive data"
              ],
              [
                "Last review",
                "Date and author"
              ]
            ]
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Declare**: any AI project or tool goes through a single entry point.",
              "**Qualify**: use, data, role, AI Act classification, GDPR impact assessment if needed.",
              "**Assess risk** and decide: authorize, authorize with conditions, refuse.",
              "**Validate** with the functions concerned before deployment.",
              "**Monitor** and review at a set interval and at each major change."
            ]
          }
        ]
      },
      {
        "id": "nist-ai-rmf",
        "title": "The NIST AI RMF",
        "blocks": [
          {
            "t": "p",
            "text": "The **NIST AI Risk Management Framework 1.0**, published on **26 January 2023**, is a voluntary framework for managing AI-related risks. It is under revision according to the official page consulted on 6 December 2026. A **Generative AI profile** (NIST AI 600-1) was published on 26 July 2024. The framework is organized into four functions."
          },
          {
            "t": "table",
            "head": [
              "Function",
              "Role",
              "Example practice"
            ],
            "rows": [
              [
                "**Govern**",
                "Culture, policies, responsibilities, risk tolerance",
                "Approved AI policy, assigned roles, training"
              ],
              [
                "**Map**",
                "Context, uses, stakeholders, possible impacts",
                "Use sheet, impact analysis, inventory"
              ],
              [
                "**Measure**",
                "Methods and indicators to evaluate risks and performance",
                "Robustness, bias, reliability and adversarial tests"
              ],
              [
                "**Manage**",
                "Prioritization, treatment, risk monitoring",
                "Treatment plan, monitoring, incident response"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "A framework, not a certification",
            "text": "The NIST AI RMF is voluntary and not certifiable; it describes expected outcomes, not a mandated procedure. It can structure evidence useful for the AI Act without equalling compliance with it. The exact names of the four functions are to be confirmed in the official document."
          }
        ]
      },
      {
        "id": "iso-42001",
        "title": "ISO/IEC 42001 and the AI Act",
        "blocks": [
          {
            "t": "p",
            "text": "**ISO/IEC 42001** is an **AI management system** standard: like the management standards seen in the dedicated course, it requires a scope, policies, a risk and impact analysis, objectives, internal audits, a management review and continual improvement. It is voluntary and certifiable. Its exact edition, date and status could not be reread on the official site at the course’s verification: to confirm before any precise mention."
          },
          {
            "t": "table",
            "head": [
              "Criterion",
              "ISO/IEC 42001",
              "AI Act"
            ],
            "rows": [
              [
                "Nature",
                "Voluntary management standard",
                "Binding European regulation"
              ],
              [
                "Purpose",
                "Organization to manage AI systems",
                "Requirements on systems according to their risk and actors"
              ],
              [
                "Evidence",
                "Certificate from an accredited body",
                "Documentation, conformity assessment, CE marking for high risk"
              ],
              [
                "Scope",
                "Scope chosen by the organization",
                "All actors within the text’s scope"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Do not confuse",
            "text": "Being ISO/IEC 42001-certified does not make an AI system compliant with the AI Act. The standard helps organize governance and produce evidence; it replaces neither classification nor the regulation’s requirements."
          }
        ]
      },
      {
        "id": "audit",
        "title": "Auditing an AI system",
        "blocks": [
          {
            "t": "p",
            "text": "Auditing an AI system compares reality to **criteria** (internal policy, legal requirements, framework) using **evidence**. It differs from a classic IT audit by examining data, models, evaluations and human oversight."
          },
          {
            "t": "table",
            "head": [
              "Area",
              "Audit questions",
              "Evidence"
            ],
            "rows": [
              [
                "Governance",
                "Is an owner designated? Was deployment validated?",
                "Inventory, validation decisions"
              ],
              [
                "Data",
                "Provenance, quality, consent or legal basis, bias",
                "Data sheets, record, analyses"
              ],
              [
                "Model and evaluation",
                "Measured performance, robustness, adversarial tests, known limits",
                "Evaluation reports, test sets"
              ],
              [
                "Security",
                "Prompt injection, data leakage, tool permissions, logs",
                "Test results, configuration"
              ],
              [
                "Human oversight",
                "Who can contest or stop a decision, and how?",
                "Procedures, intervention logs"
              ],
              [
                "Transparency",
                "Are users informed? Are limits documented?",
                "Instructions, displayed messages"
              ],
              [
                "Operations",
                "Drift monitoring, incident handling, updates",
                "Dashboards, procedures, lessons learned"
              ]
            ]
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Scope**: system, perimeter, criteria, period.",
              "**Collect** evidence: documents, interviews, tests, logs.",
              "**Assess** each criterion: compliant, partial, non-compliant, not applicable.",
              "**Write** findings with the criterion, evidence and risk.",
              "**Follow up** corrective actions through to closure."
            ]
          },
          {
            "t": "example",
            "title": "Example: an audit finding",
            "blocks": [
              {
                "t": "p",
                "text": "Criterion: the candidate-screening tool must undergo human oversight (internal requirement and AI Act if high-risk). Evidence: recruiters validate 98% of rankings without consulting the detail and no contestation procedure exists. Finding: oversight in form only. Risk: undetected unfavourable decisions. Action: define review thresholds, a contestation route and monthly sampling."
              }
            ]
          }
        ]
      },
      {
        "id": "red-teaming",
        "title": "AI red teaming and threat lists",
        "blocks": [
          {
            "t": "p",
            "text": "**AI red teaming** consists of testing a system from an adversary’s viewpoint: prompt injection, guardrail bypass, data exfiltration, tool abuse, harmful content generation. It complements classic evaluation tests, as it looks for unexpected behaviours. It must be **authorized, framed and traced**."
          },
          {
            "t": "table",
            "head": [
              "Reference",
              "Use in red teaming"
            ],
            "rows": [
              [
                "**OWASP Top 10 for LLM applications**",
                "List of common risks; the 2025 edition has ten risks, including prompt injection, sensitive information disclosure, data and model poisoning, excessive agency, vector and embedding weaknesses. A 2026 edition is announced on the official site and was not reread"
              ],
              [
                "**MITRE ATLAS**",
                "Knowledge base of adversarial tactics and techniques against AI systems; useful to structure scenarios and reports. Its version could not be confirmed"
              ],
              [
                "**NIST AI RMF (Measure)**",
                "Place of red teaming in risk measurement"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Rules of engagement**: scope, authorized data, people informed, emergency stop.",
              "**Scenarios** linked to risks identified in the inventory.",
              "**Results** recorded with reproducibility, impact and recommendation.",
              "**Follow-up**: fixes, new regression tests, update of the risk register."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "From testing to governance",
            "text": "A red teaming that leads to no decision (fix, usage restriction, formal risk acceptance) is an exercise, not a control."
          },
          {
            "t": "def",
            "term": "AI red teaming",
            "text": "Testing an AI system from an adversary’s viewpoint, in an authorized, framed and traced way, to reveal unexpected or dangerous behaviours."
          }
        ]
      },
      {
        "id": "suivi-incidents",
        "title": "Post-deployment monitoring and AI incidents",
        "blocks": [
          {
            "t": "p",
            "text": "An AI system evolves after deployment: data drift, model change at the provider, new uses, new attacks. **Post-deployment monitoring** measures performance, errors, complaints and misuse. The AI Act requires providers of high-risk systems to monitor after placing on the market and to report serious incidents; exact deadlines are to be reread in the consolidated text."
          },
          {
            "t": "list",
            "items": [
              "**Indicators**: error rate, drift, complaints, refusals, security incidents.",
              "**Alert thresholds** that trigger a review or a stop.",
              "**Change management**: any change of model or provider triggers a reassessment.",
              "**AI incident register**: description, cause, impact, measures, lessons."
            ]
          },
          {
            "t": "table",
            "head": [
              "Incident type",
              "Example",
              "Typical response"
            ],
            "rows": [
              [
                "**Security**",
                "Prompt injection exfiltrating data",
                "Containment, rights revocation, analysis, notification per applicable texts"
              ],
              [
                "**Personal data**",
                "Assistant disclosing customer information",
                "GDPR assessment, breach notification if necessary"
              ],
              [
                "**Performance or bias**",
                "High error rate for a group of people",
                "Suspension, root-cause analysis, fix and reassessment"
              ],
              [
                "**Misuse**",
                "System used outside its intended use",
                "Restriction, informing users, policy review"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "One incident, several texts",
            "text": "An AI incident can trigger the GDPR, NIS2, DORA, the Cyber Resilience Act and the AI Act at once. Prepare a shared decision table with deadlines and recipients."
          }
        ]
      }
    ],
    "useCases": [
      "An AI governance lead sets up the inventory and the validation path for AI tools.",
      "An auditor assesses a candidate-screening system and writes findings linked to criteria and evidence.",
      "An AI security engineer organizes a red teaming exercise and links results to the risk register.",
      "A compliance officer prepares the response to an AI incident involving personal data."
    ],
    "commonMistakes": [
      "Confusing **governance** (deciding, answering, monitoring) with mere **technical security**.",
      "Presenting a **standard** (ISO/IEC 42001) or **framework** (NIST AI RMF) as evidence of **AI Act** compliance.",
      "Forgetting **shadow AI**: not every system in use is in the inventory.",
      "Running a **red teaming** with no rules of engagement or decided follow-up.",
      "Neglecting **post-deployment monitoring**: a system validated one day can drift."
    ],
    "bestPractices": [
      "Keep a **living inventory** with owner, role, classification and review date.",
      "Provide a **fast validation path** to limit shadow AI.",
      "Link each identified risk to a **test**, a **measure** and **evidence**.",
      "Reassess at each **change** of model, provider or use.",
      "Date statements about frameworks and flag **unconfirmed versions**."
    ],
    "keyPoints": [
      "AI governance coordinates security, data, legal and business.",
      "Without an inventory, neither risk nor obligation can be steered.",
      "NIST AI RMF 1.0 (26 January 2023, under revision): govern, map, measure, manage.",
      "ISO/IEC 42001: certifiable management standard, distinct from the AI Act.",
      "Audit: criteria, evidence, findings, follow-up of actions.",
      "Authorized, traced red teaming; post-deployment monitoring and incident register."
    ]
  },
  "practice": [
    {
      "id": "inventaire-ia",
      "kind": "guided",
      "title": "Building inventory lines",
      "context": [
        {
          "t": "p",
          "text": "A company discovers three uses: **(a)** salespeople paste customer emails into a public assistant; **(b)** support uses an agent connected to the mailbox and the ticketing tool; **(c)** the finance team tests an in-house model that predicts late payments."
        }
      ],
      "steps": [
        "For each use, fill in: likely owner, data, main risk, proposed decision.",
        "Say which one is shadow AI.",
        "Propose a governance action for each."
      ]
    },
    {
      "id": "plan-audit",
      "kind": "case",
      "title": "Planning the audit of a customer assistant",
      "context": [
        {
          "t": "p",
          "text": "Your organization runs a customer service AI assistant connected to the knowledge base and order history. It answers customers without human intervention, except on explicit request. You must plan its audit."
        }
      ],
      "steps": [
        "Define the scope and three criteria.",
        "List the evidence to collect and a security test.",
        "Write an example finding."
      ]
    },
    {
      "id": "incident-ia",
      "kind": "analysis",
      "title": "Handling an AI incident",
      "context": [
        {
          "t": "p",
          "text": "On a Thursday, support notices that an AI assistant gave customers delivery information belonging to other customers after a model change at the provider on Tuesday. About 400 conversations are affected."
        }
      ],
      "steps": [
        "Qualify the incident and list the texts to assess.",
        "Describe immediate actions.",
        "Propose three measures to avoid recurrence."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "AI Risk Management Framework",
      "source": "NIST",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    },
    {
      "title": "OWASP Top 10 for LLM applications",
      "source": "OWASP",
      "url": "https://genai.owasp.org/llm-top-10/"
    },
    {
      "title": "Regulation (EU) 2024/1689 (AI Act) — official text",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
    }
  ]
};
