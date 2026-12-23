import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "m-risque-tiers-tprm",
  "lesson": {
    "intro": "No organization produces alone what it sells: host, software vendor, payroll provider, managed services, consulting firm, component supplier. Each has access to data, systems or processes, and **each can be the entry point or the cause of an interruption**. Recent texts recognize this: NIS2 asks to take supply chain security into account, the GDPR frames the processing of personal data by processors, DORA requires a register of ICT providers and exit plans for the financial sector. This course gives the **lifecycle** of third-party risk management, from mapping to exit, stressing **proportionality** and **evidence** rather than questionnaires.",
    "sections": [
      {
        "id": "enjeux",
        "title": "Why third-party risk is a risk in its own right",
        "blocks": [
          {
            "t": "p",
            "text": "Third-party risk has three sources: a supplier’s **access** to your data or systems, your activities’ **dependence** on its service, and the **chain** behind it (its own subcontractors). You remain **responsible** for your obligations even when the incident occurs at its end: responsibility cannot be delegated."
          },
          {
            "t": "table",
            "head": [
              "Scenario",
              "Type of risk",
              "Consequence"
            ],
            "rows": [
              [
                "A managed services provider is compromised",
                "Access",
                "An attacker pivots to its customers"
              ],
              [
                "A host has a multi-day outage",
                "Dependence",
                "Interruption of your services"
              ],
              [
                "A vendor subcontracts support to a third country",
                "Chain",
                "Unplanned transfer and access to data"
              ],
              [
                "A single component supplier disappears",
                "Concentration",
                "Impossibility of replacing quickly"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Third-party risk",
            "text": "Risk for an organization resulting from its relationships with suppliers, subcontractors and partners: access to its data or systems, dependence of its activities on their services, and risks from their own chain."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Texts concerned",
            "text": "NIS2 (risk-management measures, including supply chain security), the GDPR (Article 28, processing), DORA (register of information, clauses and exit plans): see the dedicated courses. Timelines and transposition must be reread at the date of use."
          }
        ]
      },
      {
        "id": "cartographie-criticite",
        "title": "Mapping third parties and assessing criticality",
        "blocks": [
          {
            "t": "p",
            "text": "You cannot manage what you do not know. The first deliverable is an **inventory of third parties**: who, for what, with which access, which data, which contract, which internal owner. It is kept in connection with purchasing, finance (invoices), data protection and security, since shadow IT (tools subscribed without validation) is frequent."
          },
          {
            "t": "table",
            "head": [
              "Criticality criterion",
              "Question",
              "Example levels"
            ],
            "rows": [
              [
                "**Impact of an interruption**",
                "What happens to the activity if the service stops?",
                "Low, annoying, major, vital"
              ],
              [
                "**Data sensitivity**",
                "Which data is accessible or processed?",
                "Public, internal, personal, highly sensitive"
              ],
              [
                "**Access level**",
                "Which access to systems?",
                "None, read, write, administrator"
              ],
              [
                "**Substitutability**",
                "How long to replace the third party?",
                "Days, months, more than a year"
              ],
              [
                "**Chain**",
                "Who are its significant subcontractors?",
                "Known and contractually framed, or unknown"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Criticality levels** (for example critical, important, standard) that determine the intensity of diligence, clauses and monitoring.",
              "**Internal owner** for each third party: a business manager, not only purchasing.",
              "**Periodic review**: criticality changes when usage evolves."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Proportionality",
            "text": "Applying the same detailed questionnaire to all suppliers exhausts teams and drowns real risks. Effort is concentrated on critical third parties."
          }
        ]
      },
      {
        "id": "diligence",
        "title": "Due diligence and maturity assessment",
        "blocks": [
          {
            "t": "p",
            "text": "**Due diligence** verifies, before signing and then regularly, that the third party controls its risks. It relies on **evidence**, not just on statements: a completed questionnaire is a statement, an audit report or a test is evidence."
          },
          {
            "t": "table",
            "head": [
              "Evidence source",
              "What it brings",
              "Precautions"
            ],
            "rows": [
              [
                "Security questionnaire",
                "Declarative view of practices",
                "To cross-check; risk of optimistic or generic answers"
              ],
              [
                "Certificates and attestations (ISO/IEC 27001, assurance reports)",
                "An independent third party assessed a scope",
                "Read the scope, dates, body; a neighbouring certificate proves nothing"
              ],
              [
                "Penetration test results, audit reports",
                "Real technical level",
                "Date, scope, follow-up of fixes"
              ],
              [
                "Architecture documentation and policies",
                "Measures planned",
                "To verify in practice"
              ],
              [
                "Visit, interview, demonstration",
                "Real practice",
                "Costly: reserved for critical third parties"
              ],
              [
                "External security rating",
                "Signal of external attack surface",
                "Partial measure, false positives possible; does not replace an assessment"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Assess maturity** by area (governance, access, encryption, incident management, continuity, subcontracting, development) with a common scale.",
              "**Document** gaps and decide: accept, impose a correction plan, add a compensating measure, refuse.",
              "**Keep a record** of the decision and its author: accepting a third-party risk is a decision of the organization."
            ]
          },
          {
            "t": "def",
            "term": "Due diligence",
            "text": "Verification, before contract and then at regular intervals, that the third party controls its risks, based on evidence and proportionate to its criticality."
          }
        ]
      },
      {
        "id": "contrat",
        "title": "Contractual clauses and subcontracting",
        "blocks": [
          {
            "t": "p",
            "text": "The contract is the tool that turns expectations into **obligations**. Clauses must be **proportionate** to criticality and **verifiable**. For personal data, the GDPR Article 28 processing contract sets a minimum content."
          },
          {
            "t": "table",
            "head": [
              "Clause",
              "Expected content",
              "Verification"
            ],
            "rows": [
              [
                "Security requirements",
                "Minimum measures, applicable frameworks",
                "Reports, certificates with scope"
              ],
              [
                "Incident notification",
                "Deadline compatible with your own, minimum content, contact",
                "Scenario test"
              ],
              [
                "Audit right",
                "Audit or inspection by you or a third party, including authorities",
                "Periodic exercise"
              ],
              [
                "Onward subcontracting",
                "Prior authorization, up-to-date list, same obligations in cascade",
                "List and contracts"
              ],
              [
                "Location and access",
                "Processing locations, remote access, transfers",
                "Supplier’s register"
              ],
              [
                "Availability and recovery",
                "Service levels, recovery objectives, tests",
                "Service and exercise reports"
              ],
              [
                "Reversibility and exit",
                "Return and deletion of data, migration assistance, formats",
                "Tested exit plan"
              ],
              [
                "Liability and penalties",
                "Penalties, insurance, liability limits",
                "Legal review"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "A standard contract is not always enough",
            "text": "A large supplier’s general conditions do not necessarily cover your notification deadlines or audit right. For a critical third party, negotiate amendments; if the balance of power does not allow it, document the residual risk and plan compensating measures."
          }
        ]
      },
      {
        "id": "surveillance-incidents",
        "title": "Continuous monitoring and supplier incidents",
        "blocks": [
          {
            "t": "p",
            "text": "An assessment at signing becomes outdated. **Continuous monitoring** combines planned reviews (frequency by criticality), tracking of performance and incidents, analysis of changes (acquisition, new location, new subcontractor), and external signals (vulnerability advisories, public information)."
          },
          {
            "t": "list",
            "items": [
              "**Annual review** of critical third parties: up-to-date evidence, incidents, service levels, correction plan.",
              "**Alerts** on contractual changes, expired certifications, public incidents.",
              "**Operational contact** and escalation procedure with each critical third party.",
              "**Performance and security indicators** reported by the third party."
            ]
          },
          {
            "t": "table",
            "head": [
              "Step facing a supplier incident",
              "Action"
            ],
            "rows": [
              [
                "Qualify",
                "Which of your systems and data are concerned?"
              ],
              [
                "Contain",
                "Revoke its access, isolate interconnections, suspend exchanges"
              ],
              [
                "Inform",
                "Management, data protection, authorities according to applicable texts"
              ],
              [
                "Demand",
                "Information from the supplier, timeline, causes, measures"
              ],
              [
                "Recover",
                "Recovery or workaround plan"
              ],
              [
                "Learn",
                "Review criticality, clauses, monitoring"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Notification",
            "text": "A notification obligation (GDPR, NIS2, DORA, sector) falls on you even if the incident comes from a third party: your deadlines run from the moment you become aware. Precise deadlines must be reread in the texts in force."
          }
        ]
      },
      {
        "id": "concentration-sortie",
        "title": "Concentration, exit plans and tests",
        "blocks": [
          {
            "t": "p",
            "text": "**Concentration risk** appears when several critical services depend on the same third party (or the same chain of subcontractors), or when a third party is hard to replace. It is spotted by cross-checking the inventory and dependencies: how many critical processes rely on this supplier or its infrastructure?"
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Identify** multiple dependencies (same host, same vendor, same onward subcontractor).",
              "**Assess** the impact of a simultaneous failure.",
              "**Reduce**: diversification, portable architectures, backups outside the supplier, contractual commitments.",
              "**Document an exit plan**: triggers (bankruptcy, major incident, contract breach, regulatory change), steps, durations, owners, data to retrieve.",
              "**Test** the plan: restore exercise at another supplier or in-house."
            ]
          },
          {
            "t": "example",
            "title": "Example: a credible exit plan",
            "blocks": [
              {
                "t": "p",
                "text": "A company depends on an online payroll service. Its exit plan provides: monthly data export in an open format, a 90-day reversibility agreement, a switchover procedure to a second service, identified roles and an annual data restore exercise in a test environment. A plan never tested is a hypothesis."
              }
            ]
          }
        ]
      },
      {
        "id": "indicateurs-remediation",
        "title": "Indicators, remediation and reporting",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Indicator",
              "What it measures",
              "Pitfall"
            ],
            "rows": [
              [
                "Share of critical third parties assessed in the year",
                "Diligence coverage",
                "An assessment “ticked” with no evidence"
              ],
              [
                "Share of critical third parties with a contract compliant with expected clauses",
                "Contractual control",
                "Do not confuse a clause present with a clause applied"
              ],
              [
                "Open gaps by age",
                "Follow-up of corrections",
                "Old gaps not reviewed"
              ],
              [
                "Supplier incidents and notification time",
                "Responsiveness",
                "Late notifications not measured"
              ],
              [
                "Share of critical third parties with a tested exit plan",
                "Exit capability",
                "A plan never exercised"
              ],
              [
                "Concentration index",
                "Dependence on a few third parties",
                "Measure to define and justify"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Remediation plan** per third party: gap, action, owner, deadline, verification.",
              "**Escalation** of uncorrected gaps to the business owner then management.",
              "**Reporting** to management: critical third parties, major gaps, concentration risks, acceptance decisions."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "A shared function",
            "text": "Third-party risk belongs neither to purchasing alone nor to security alone: business, purchasing, security, legal and data protection must share a process and a register."
          }
        ]
      },
      {
        "id": "scenario-incident-fournisseur",
        "title": "Scenario: a supplier announces an incident",
        "blocks": [
          {
            "t": "p",
            "text": "A payroll provider reports an intrusion without saying which data was affected. Do not wait for the final report: identify the exchanges and access you granted, suspend non-essential ones, change shared secrets and watch for their use."
          },
          {
            "t": "p",
            "text": "Request in writing the timeline, data concerned, measures taken and an information schedule, relying on contract clauses. In parallel assess your own notification duties: deadlines run for you regardless of the supplier’s answers. Then update the criticality sheet and the exit plan."
          },
          {"t":"p","text":"Record every dated exchange with the supplier to document your diligence."},
          {"t":"p","text":"After the crisis, ask for evidence that the cause is fixed before restoring suspended access, and restore it one item at a time."},
          {"t":"p","text":"Record lessons in the third-party sheet."}
        ]
      }
    ],
    "useCases": [
      "A purchasing manager and a CISO build the inventory of third parties and their criticality levels.",
      "A lawyer negotiates amendments (notification, audit, subcontracting, exit) with a critical supplier.",
      "A CISO uses a third party’s evidence: certificate with scope, audit report, correction plan.",
      "A continuity manager tests the exit plan of an essential service."
    ],
    "commonMistakes": [
      "Applying the **same questionnaire** to all third parties, with no proportionality.",
      "Settling for **statements** (questionnaire) with no evidence or cross-checking.",
      "Accepting a **certificate** without reading its scope, dates and body.",
      "Providing an **exit plan** that is never tested.",
      "Forgetting the **chain**: the supplier’s subcontractors."
    ],
    "bestPractices": [
      "Keep an **inventory** linked to purchasing, finance and data protection.",
      "Classify third parties by **criticality** and proportion diligence, clauses and monitoring.",
      "Require **evidence** and cross-check statements.",
      "Negotiate **verifiable** clauses (notification, audit, subcontracting, exit).",
      "Test **exit plans** and track **concentration**."
    ],
    "keyPoints": [
      "Third-party risk comes from access, dependence and the chain; responsibility cannot be delegated.",
      "Inventory, internal owner and criticality levels are the foundation.",
      "Proportionate diligence, based on cross-checked evidence.",
      "Clauses on security, notification, audit, subcontracting, location, reversibility.",
      "Continuous monitoring; structured response to the supplier incident.",
      "Concentration and a tested exit plan; coverage and follow-up indicators."
    ]
  },
  "practice": [
    {
      "id": "portefeuille-fournisseurs",
      "kind": "case",
      "title": "Assessing a portfolio of fictional suppliers",
      "context": [
        {
          "t": "p",
          "text": "Five suppliers: (A) host of the invoicing software, access to all customer data, replaceable in several months; (B) cleaning company, no access to systems; (C) managed services provider with an administrator account on the network; (D) online project management tool containing internal documents, subscribed by a department without validation; (E) paper supplier."
        }
      ],
      "steps": [
        "Classify each third party by criticality with justification.",
        "Define the proportionate diligence for the two most critical.",
        "Spot a possible concentration risk and an action."
      ]
    },
    {
      "id": "relecture-contrat",
      "kind": "analysis",
      "title": "Rereading the clauses of a cloud contract",
      "context": [
        {
          "t": "p",
          "text": "A critical supplier’s contract provides: incident notification “within a reasonable time”, audit by independent report only, subcontractors modifiable without notice, storage “in the Union or elsewhere”, termination on thirty days with no assistance, liability cap equal to three months of fees."
        }
      ],
      "steps": [
        "Identify the insufficient clauses.",
        "Propose an amendment for each.",
        "Say what you do if the supplier refuses."
      ]
    },
    {
      "id": "plan-sortie",
      "kind": "guided",
      "title": "Building an exit plan",
      "context": [
        {
          "t": "p",
          "text": "Your company uses an online customer relationship management platform, essential to sales. The supplier announces its acquisition by a competitor and a change of terms."
        }
      ],
      "steps": [
        "List possible exit triggers.",
        "Describe the steps and elements to prepare.",
        "State how to prove the plan works."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Directive (EU) 2022/2555 (NIS2) — official text",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/dir/2022/2555/oj"
    },
    {
      "title": "Regulation (EU) 2022/2554 (DORA) — official text",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2022/2554/oj"
    },
    {
      "title": "The European regulation: principles and resources",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/reglement-europeen-protection-donnees"
    }
  ]
};
