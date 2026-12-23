import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "s-normes-management",
  "lesson": {
    "intro": "Management standards do not say which technology to buy: they describe a **way of organizing** to manage security durably. An ISO/IEC 27001-certified organization has set up an information security management system (ISMS): a defined scope, assessed risks, selected and justified controls, audits and continual improvement. These standards are voluntary, but customers require them, they reassure partners and serve as evidence of diligence against legal texts. This course details their structure and how they complement each other, never presenting them as automatic legal compliance.",
    "sections": [
      {
        "id": "logique-smsi",
        "title": "The logic of a management system",
        "blocks": [
          {
            "t": "p",
            "text": "A **management system** is a set of policies, processes and responsibilities that achieves objectives in a repeatable way. ISO management standards share a common structure, which makes them easy to combine: context of the organization, leadership, planning, support, operation, performance evaluation, improvement. The progress cycle is often summarized as **plan, do, check, act**."
          },
          {
            "t": "table",
            "head": [
              "Step",
              "In an ISMS"
            ],
            "rows": [
              [
                "**Plan**",
                "Define the scope, assess risks, choose controls, set objectives"
              ],
              [
                "**Do**",
                "Implement the controls and processes"
              ],
              [
                "**Check**",
                "Measure, audit internally, review by management"
              ],
              [
                "**Act**",
                "Correct nonconformities, improve"
              ]
            ]
          },
          {
            "t": "def",
            "term": "ISMS",
            "text": "Information security management system: organizational framework that defines, implements, monitors and improves information security according to the organization’s risks."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Management ≠ technology",
            "text": "The standard requires management to be involved, roles to be assigned and decisions to be traced. A firewall with no policy or review is a tool; a firewall steered by an ISMS is a managed control."
          }
        ]
      },
      {
        "id": "iso-27001",
        "title": "ISO/IEC 27001: the certifiable requirements",
        "blocks": [
          {
            "t": "p",
            "text": "**ISO/IEC 27001** defines the requirements of an ISMS. Its clauses 4 to 10 are mandatory to claim conformity: context, interested parties and scope (clause 4); leadership and policy (5); planning, risk assessment and treatment, objectives (6); resources, competence, awareness, communication, documented information (7); operation (8); performance evaluation, internal audit, management review (9); improvement, nonconformities and corrective actions (10). **Annex A** lists reference controls from which the organization selects those that answer its risks."
          },
          {
            "t": "table",
            "head": [
              "Clause",
              "Content",
              "Typical evidence"
            ],
            "rows": [
              [
                "4 Context",
                "Issues, interested parties, scope",
                "Scope document"
              ],
              [
                "5 Leadership",
                "Management commitment, policy, roles",
                "Signed policy, organization chart"
              ],
              [
                "6 Planning",
                "Risks, opportunities, objectives, risk treatment",
                "Risk method, treatment plan, statement of applicability"
              ],
              [
                "7 Support",
                "Resources, competence, awareness, documents",
                "Training records, procedures"
              ],
              [
                "8 Operation",
                "Running processes and risk treatment",
                "Execution records"
              ],
              [
                "9 Evaluation",
                "Indicators, internal audit, management review",
                "Reports, minutes"
              ],
              [
                "10 Improvement",
                "Nonconformities, corrective actions",
                "Action register"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Version to remember",
            "text": "The reference version is ISO/IEC 27001:2022, published in October 2022, with a 2024 amendment on taking climate change into account. Certificates issued under the 2013 edition had to migrate to the 2022 edition before 31 October 2025. These elements could not be reread on ISO’s official site at the course’s last verification: reconfirm the edition in force with the standards body."
          }
        ]
      },
      {
        "id": "iso-27002",
        "title": "ISO/IEC 27002: the catalogue of controls",
        "blocks": [
          {
            "t": "p",
            "text": "**ISO/IEC 27002** is not certifiable: it is a good-practice guide that describes, for each control, its purpose, implementation guidance and attributes. The 2022 edition groups **93 controls** into four themes, aligned with Annex A of ISO/IEC 27001:2022."
          },
          {
            "t": "table",
            "head": [
              "Theme",
              "Number of controls",
              "Examples"
            ],
            "rows": [
              [
                "**Organizational**",
                "37",
                "Policies, roles, threat intelligence, supplier management, incident management, continuity"
              ],
              [
                "**People**",
                "8",
                "Candidate screening, awareness, disciplinary process, remote working"
              ],
              [
                "**Physical**",
                "14",
                "Security perimeters, physical access, monitoring, equipment protection"
              ],
              [
                "**Technological**",
                "34",
                "Authentication, access rights, encryption, backups, logging, secure development"
              ]
            ]
          },
          {
            "t": "p",
            "text": "For each control, the organization decides whether to **apply or exclude it**, and justifies this in the **statement of applicability** (SoA). A control excluded without justification is a nonconformity; a control added because risks demand it is perfectly possible: Annex A is not exhaustive."
          },
          {
            "t": "example",
            "title": "Example: justifying the exclusion of a control",
            "blocks": [
              {
                "t": "p",
                "text": "A company with no in-house development excludes secure development controls from the SoA, stating that its software is purchased and that control relies on supplier selection and management. The justification is written, dated and approved: this is what an auditor will check."
              }
            ]
          }
        ]
      },
      {
        "id": "iso-27005",
        "title": "ISO/IEC 27005 and risk management",
        "blocks": [
          {
            "t": "p",
            "text": "ISO/IEC 27001 requires assessing and treating risks but **does not prescribe a single method**. **ISO/IEC 27005** provides guidelines for information security risk management: establishing context, identifying, analysing and evaluating risks, treating, communicating and monitoring them. Methods in practice: EBIOS Risk Manager (ANSSI, widely used in France), ISO 31000 as a general framework, or a documented in-house method."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Establish the context**: evaluation criteria, acceptance thresholds.",
              "**Identify** assets, threats, vulnerabilities and consequences.",
              "**Analyse and evaluate**: likelihood and impact, risk level.",
              "**Treat**: reduce, accept, avoid, transfer.",
              "**Validate residual risk** by the risk owner.",
              "**Monitor** and review at planned intervals."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Consistency",
            "text": "The method may vary, but it must produce **comparable and repeatable** results from one assessment to another. The auditor checks that the treatment plan answers the assessed risks, not that the method has a particular name."
          }
        ]
      },
      {
        "id": "iso-22301",
        "title": "ISO 22301: business continuity",
        "blocks": [
          {
            "t": "p",
            "text": "**ISO 22301** specifies the requirements of a business continuity management system (BCMS): being able to continue or resume critical activities after a disruption. It relies on a **business impact analysis** (BIA) that determines priority activities, the maximum tolerable downtime and the acceptable data loss, then on strategies, plans, exercises and continual improvement."
          },
          {
            "t": "table",
            "head": [
              "Notion",
              "Short definition"
            ],
            "rows": [
              [
                "**BIA**",
                "Business impact analysis: which activities are critical and what an interruption costs"
              ],
              [
                "**RTO**",
                "Maximum tolerable downtime before recovery"
              ],
              [
                "**RPO**",
                "Maximum tolerable data loss, expressed as time"
              ],
              [
                "**Continuity plan**",
                "Procedures to continue critical activities"
              ],
              [
                "**Recovery plan**",
                "Procedures to restore systems and services"
              ],
              [
                "**Exercise**",
                "Realistic test proving the plan works"
              ]
            ]
          },
          {
            "t": "p",
            "text": "The reference version is ISO 22301:2019, with a 2024 amendment. It complements ISO/IEC 27001 (which covers continuity of information security) without replacing it, and echoes in texts such as DORA and NIS2, which also require continuity and recovery capabilities."
          },
          {
            "t": "def",
            "term": "RTO and RPO",
            "text": "The RTO is the maximum tolerable downtime; the RPO is the maximum tolerable data loss, expressed as time."
          }
        ]
      },
      {
        "id": "certification",
        "title": "Certification: how it unfolds and the role of accreditation",
        "blocks": [
          {
            "t": "p",
            "text": "An organization that wants to be certified chooses a **certification body**, itself **accredited** (in France by the COFRAC, or by an equivalent body in another country) against a standard that sets the requirements for bodies certifying ISMSs. The audit follows principles described in ISO 19011."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Preparation**: scope, risk assessment, statement of applicability, internal audit and management review already carried out.",
              "**Stage 1 audit**: review of documents and readiness.",
              "**Stage 2 audit**: on-site verification of implementation.",
              "**Handling nonconformities**: major and minor, action plan.",
              "**Certification decision** by the body, for a **three-year** cycle.",
              "**Surveillance audits** each year and a **recertification audit** at the end of the cycle."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "What certification is not",
            "text": "It attests that an ISMS on a **given scope** meets the standard. It guarantees neither the absence of incidents, nor compliance with the GDPR, NIS2 or DORA, nor the quality of controls outside the scope. Always read the **certificate**: scope, statement of applicability, dates, body."
          }
        ]
      },
      {
        "id": "lien-reglementation",
        "title": "Standards and regulation: how to link them",
        "blocks": [
          {
            "t": "p",
            "text": "Legal texts require results (managing risks, notifying, ensuring continuity); standards describe **how to organize** to achieve them. A mature ISMS eases compliance, because it already provides policies, risk analysis, incident management, supplier management and management review. But legal requirements must be **mapped** and each verified."
          },
          {
            "t": "table",
            "head": [
              "Legal requirement",
              "What the ISMS provides",
              "What remains to be checked"
            ],
            "rows": [
              [
                "GDPR (Article 32, security)",
                "Controls and risk analysis",
                "Legal bases, rights, record, notification, transfers"
              ],
              [
                "NIS2 (risk-management measures)",
                "Policies, incident management, suppliers, continuity",
                "Entity qualification, notification deadlines, management accountability"
              ],
              [
                "DORA (operational resilience)",
                "ICT risk management, continuity, testing",
                "Register of providers, advanced testing, major incident reporting"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Auditor’s reflex",
            "text": "A standard is a means, not an obligation. When a legal text is at stake, you show the **article**, the **control** that answers it and the **evidence**."
          }
        ]
      },
      {
        "id": "exercice-choix",
        "title": "Scenario: which standard for which question?",
        "blocks": [
          {
            "t": "p",
            "text": "A customer asks for proof that security is managed: ISO/IEC 27001 certification answers, over a scope that must be read. A team wants to implement a control: ISO/IEC 27002 guides. A manager wants to structure risk analysis: ISO/IEC 27005, or a method such as EBIOS RM. Management worries about business stoppage: ISO 22301."
          },
          {
            "t": "p",
            "text": "Always check the edition in force and the certificate’s scope: a certification limited to one service says nothing about the others."
          },
          {"t":"p","text":"Finally ask who certified and whether the body is accredited."},
          {"t":"p","text":"Also read the statement of applicability when the customer shares it: it shows the controls retained and the justified exclusions."},
          {"t":"p","text":"Note the certificate’s expiry date."},
          {"t":"p","text":"Check the scope too."}
        ]
      }
    ],
    "useCases": [
      "A CISO prepares the ISO/IEC 27001 certification of the cloud scope required by a major customer.",
      "An internal auditor checks the statement of applicability and the consistency between risks and controls.",
      "A continuity manager conducts a business impact analysis and sets recovery objectives.",
      "A consultant aligns an existing ISMS with new legal requirements by mapping gaps."
    ],
    "commonMistakes": [
      "Defining too narrow a **scope** to obtain the certificate more easily, then presenting it as valid for the whole organization.",
      "Copy-pasting the **93 controls** into the statement of applicability without justifying them.",
      "Confusing **ISO/IEC 27001** (requirements, certifiable) with **ISO/IEC 27002** (guide, not certifiable).",
      "Treating the **certificate** as evidence of legal compliance.",
      "Neglecting **internal audits** and **management review**, which are nevertheless required."
    ],
    "bestPractices": [
      "Define a **scope** consistent with activities and customer expectations.",
      "Document the **risk method** and keep dated results.",
      "Justify each **inclusion and exclusion** in the statement of applicability.",
      "Test **continuity** through realistic exercises and draw actions from them.",
      "Update the **mapping** between standards and legal texts at each regulatory change."
    ],
    "keyPoints": [
      "A management standard describes how to organize, not which technology to buy.",
      "ISO/IEC 27001: certifiable requirements; ISO/IEC 27002: 93 controls, non-certifiable guide.",
      "The statement of applicability justifies the inclusion or exclusion of each control.",
      "ISO/IEC 27005 guides risk management; the method is free but must be consistent.",
      "ISO 22301: impact analysis, RTO, RPO, plans and exercises.",
      "Certification: three-year cycle, annual surveillance audits, accredited body."
    ]
  },
  "practice": [
    {
      "id": "declaration-applicabilite",
      "kind": "guided",
      "title": "Drafting statement of applicability lines",
      "context": [
        {
          "t": "p",
          "text": "A 60-person company publishes an online service hosted with a cloud provider. It has **no** production site of its own (offices are rented), but develops its software in-house. You must justify three controls: **physical access control of data centres**, **secure development**, **information backup**."
        }
      ],
      "steps": [
        "For each control, state: applicable or excluded, justification, expected evidence.",
        "Specify what changes for the physical control given the host.",
        "State which residual risk justifies the backup control."
      ]
    },
    {
      "id": "bia-continuite",
      "kind": "case",
      "title": "Setting continuity objectives",
      "context": [
        {
          "t": "p",
          "text": "A booking platform earns on average EUR 40,000 per hour at peak. The business team estimates that an interruption of more than 4 hours would cause significant customer loss, and that losing more than 15 minutes of bookings is unacceptable. Backups are currently taken every night."
        }
      ],
      "steps": [
        "Deduce the platform’s target RTO and RPO.",
        "Compare with the current situation.",
        "Propose two actions to reduce the gap and a way to prove them."
      ]
    },
    {
      "id": "lire-certificat",
      "kind": "analysis",
      "title": "Reading an ISO/IEC 27001 certificate",
      "context": [
        {
          "t": "p",
          "text": "A supplier shows you an ISO/IEC 27001 certificate for “the management of the Lyon data centre infrastructure”. You plan to entrust it with processing your customers’ health data through its application, developed by another team and hosted in Paris."
        }
      ],
      "steps": [
        "List the certificate elements to check.",
        "State whether this certificate meets your need.",
        "List the additional evidence to request."
      ]
    },
      {
        "id": "labo-compliance-evidence",
        "kind": "analysis",
        "title": "Does the evidence support the claims?",
        "labId": "compliance-evidence-lab",
        "context": [
          {
            "t": "p",
            "text": "Assess an evidence file before an internal audit."
          }
        ],
        "steps": [
          "Open the lab and read the claims.",
          "Match each piece of evidence and write findings."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "ISO/IEC 27001, 27002 and 27005 standards: official pages",
      "source": "ISO",
      "url": "https://www.iso.org/isoiec-27001-information-security.html"
    },
    {
      "title": "EBIOS Risk Manager method",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/la-methode-ebios-risk-manager"
    },
    {
      "title": "Accreditation of certification bodies",
      "source": "COFRAC",
      "url": "https://www.cofrac.fr/"
    }
  ]
};
