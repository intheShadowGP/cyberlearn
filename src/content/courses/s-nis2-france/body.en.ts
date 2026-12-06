import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "s-nis2-france",
  "lesson": {
    "intro": "The NIS2 directive greatly widens the number of organizations required to apply cybersecurity measures and alert authorities in case of an incident: energy, transport, health, digital infrastructure, administrations, but also ICT service management, manufacturing, chemicals, food, postal services. It puts managers’ accountability at stake. Like any directive, it applies through national law: its exact obligations depend on each State’s transposition law. This course teaches how to read the directive, classify an organization, build the compliance plan and take into account the real state of French transposition, which must be checked at the date of reading.",
    "sections": [
      {
        "id": "objet-cadre",
        "title": "Purpose of the directive and articulation with national law",
        "blocks": [
          {
            "t": "p",
            "text": "Directive (EU) 2022/2555, known as **NIS2**, aims at a high common level of cybersecurity in the Union. It replaces the first NIS directive (2016). It requires Member States to adopt national strategies, designate competent authorities and incident response teams (CSIRTs), and impose on entities concerned **risk-management measures** and **reporting obligations**. The transposition deadline was **17 October 2024**."
          },
          {
            "t": "callout",
            "kind": "legal",
            "title": "A directive, not a regulation",
            "text": "NIS2 does not apply directly to organizations: it is the **national transposition laws** that create obligations. They may go beyond the directive’s minimum. Any statement about “what NIS2 requires” must specify whether it concerns the directive or the national law."
          },
          {
            "t": "table",
            "head": [
              "Level",
              "Role",
              "Example"
            ],
            "rows": [
              [
                "Union",
                "Sets minimum requirements and cooperation",
                "Directive (EU) 2022/2555, cooperation group, ENISA"
              ],
              [
                "Member State",
                "Transposes, designates authorities, sets penalties",
                "National law, competent authority, CSIRT"
              ],
              [
                "Entity",
                "Applies the measures and reports incidents",
                "Company, local authority, health establishment"
              ]
            ]
          },
          {
            "t": "def",
            "term": "CSIRT",
            "text": "Computer security incident response team designated by a State to receive notifications, provide assistance and issue alerts."
          }
        ]
      },
      {
        "id": "champ",
        "title": "Scope: sectors and size",
        "blocks": [
          {
            "t": "p",
            "text": "The directive applies to public and private entities in **listed sectors** that are at least **medium-sized**: as a general rule, companies with at least 50 employees or whose annual turnover or balance sheet total exceeds EUR 10 million, under European enterprise classification thresholds. Some entities are concerned whatever their size (for example providers of public electronic communications networks or services, trust service providers, domain name registries)."
          },
          {
            "t": "table",
            "head": [
              "Annex",
              "Sectors (examples)"
            ],
            "rows": [
              [
                "**Annex I**: sectors of high criticality",
                "Energy, transport, banking, financial market infrastructure, health, drinking water, waste water, digital infrastructure, ICT service management (business-to-business), public administration, space"
              ],
              [
                "**Annex II**: other critical sectors",
                "Postal and courier services, waste management, chemicals, food, manufacturing (medical devices, electronics, machinery, vehicles…), digital providers (marketplaces, search engines, social networks), research"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Essential entities**: as a general rule, large entities in Annex I sectors, plus certain categories designated by the directive.",
              "**Important entities**: the other entities concerned, notably medium-sized Annex I entities and Annex II entities.",
              "The difference mostly shows in the **supervision regime** and the **level of penalties**; substantive obligations are, for the most part, common."
            ]
          },
          {
            "t": "example",
            "title": "Example: applying the reasoning",
            "blocks": [
              {
                "t": "p",
                "text": "An industrial machinery maker with 180 employees and EUR 60 million turnover falls in an Annex II sector (manufacturing): it is medium-sized or large under the financial thresholds, so concerned as an **important entity**. A large private hospital (Annex I, health) is an **essential entity**. A 20-employee chemicals company with EUR 3 million turnover is in principle out of scope, except for special cases provided by national law."
              }
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Check the national text",
            "text": "Thresholds, sector lists and exceptional inclusion cases may be specified by the transposition law. Always conclude on the basis of the text applicable at the date of analysis."
          },
          {
            "t": "def",
            "term": "Essential entity and important entity",
            "text": "Categories under the NIS2 directive according to sector and size: essential entities are, as a general rule, large entities in Annex I sectors; important entities are the other entities concerned."
          }
        ]
      },
      {
        "id": "gouvernance",
        "title": "Governance and management accountability (Article 20)",
        "blocks": [
          {
            "t": "p",
            "text": "Entities’ **management bodies** must **approve** cybersecurity risk-management measures, **oversee their implementation** and can be held **accountable** for infringements. They must follow **training** and encourage regular staff training. Cybersecurity stops being a purely technical subject: it becomes a governance responsibility."
          },
          {
            "t": "list",
            "items": [
              "**Formally approve** the policy and measures (dated, recorded decision).",
              "**Follow** indicators and periodic reports from the CISO.",
              "**Train** and keep a record of training.",
              "**Allocate** the necessary resources and arbitrate residual risk."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Governance evidence",
            "text": "Committee minutes, signed validation of the policy, dashboard presented to management, training certificates: these are the first documents an authority will ask for."
          }
        ]
      },
      {
        "id": "mesures-article-21",
        "title": "Risk-management measures (Article 21)",
        "blocks": [
          {
            "t": "p",
            "text": "Article 21 requires **appropriate and proportionate** technical, operational and organizational measures, based on an **all-hazards** approach, taking into account the state of the art, implementation cost, the entity’s size and the likelihood and severity of incidents. It lists a minimum of ten areas."
          },
          {
            "t": "table",
            "head": [
              "Article 21 area",
              "Concrete measure",
              "Evidence"
            ],
            "rows": [
              [
                "Risk analysis and information system security policies",
                "Risk method, security policy",
                "Approved policy, risk register"
              ],
              [
                "Incident handling",
                "Procedure, roles, detection tools",
                "Procedure, lessons learned"
              ],
              [
                "Business continuity (backups, recovery, crisis management)",
                "Plans, tested backups, exercises",
                "Exercise reports"
              ],
              [
                "Supply chain security",
                "Supplier assessment and contracts",
                "Clauses, assessments"
              ],
              [
                "Security in acquisition, development and maintenance, including vulnerability handling",
                "Secure development, patching, disclosure",
                "Procedures, patch logs"
              ],
              [
                "Assessing the effectiveness of measures",
                "Audits, tests, indicators",
                "Audit and test reports"
              ],
              [
                "Basic cyber hygiene and training",
                "Awareness, good practice",
                "Training plan and record"
              ],
              [
                "Cryptography and encryption policies",
                "Algorithm choices, key management",
                "Policy, key inventory"
              ],
              [
                "Human resources security, access control, asset management",
                "Access rights, inventory, joiner and leaver procedures",
                "Rights reviews, inventory"
              ],
              [
                "Multi-factor authentication and secured communications",
                "MFA, protected channels, emergency communications",
                "Configuration, coverage"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Link with standards",
            "text": "An ISO/IEC 27001-certified management system covers a large part of these areas. Each area must nonetheless be checked one by one, notably supply chain, governance and notification, which have their own requirements. This mapping is an aid, not a presumption of compliance."
          }
        ]
      },
      {
        "id": "chaine-approvisionnement",
        "title": "The supply chain",
        "blocks": [
          {
            "t": "p",
            "text": "Entities must take into account the **vulnerabilities specific to each direct supplier** and the **overall quality of products** and cybersecurity practices of their suppliers, including their secure development procedures. Entities must also consider the results of coordinated risk assessments of critical supply chains carried out at European level."
          },
          {
            "t": "list",
            "items": [
              "**Map** suppliers and rank their criticality.",
              "**Contract**: security requirements, incident notification, audit right, sub-contracting.",
              "**Assess**: questionnaires, useful certifications (checking the scope), tests.",
              "**Monitor**: alerts, changes of control, end of service."
            ]
          },
          {
            "t": "example",
            "title": "Example: a managed services provider",
            "blocks": [
              {
                "t": "p",
                "text": "A healthcare operator entrusts supervision of its network to a provider. The contract imposes an incident notification delay compatible with the 24-hour early warning (for example 12 hours), an audit right, privileged access management and reversibility. Without this, the entity could not meet its own deadlines."
              }
            ]
          }
        ]
      },
      {
        "id": "notification",
        "title": "Incident notification (Article 23)",
        "blocks": [
          {
            "t": "p",
            "text": "An entity notifies its CSIRT or competent authority without undue delay of any **significant incident**. An incident is significant if it has caused or can cause severe operational disruption or financial loss for the entity, or has affected or can affect other persons by causing considerable material, physical or non-material damage. The directive provides for notification in **several stages**."
          },
          {
            "t": "table",
            "head": [
              "Stage",
              "Deadline",
              "Content"
            ],
            "rows": [
              [
                "**Early warning**",
                "Without undue delay, within **24 hours** of becoming aware of the incident",
                "Suspicion of unlawful or malicious act, possible cross-border impact"
              ],
              [
                "**Incident notification**",
                "Within **72 hours** of becoming aware",
                "Initial assessment: severity, impact, indicators of compromise"
              ],
              [
                "**Intermediate report**",
                "On request of the CSIRT or authority",
                "Status updates"
              ],
              [
                "**Final report**",
                "No later than **one month** after the incident notification",
                "Detailed description, threat type, root cause, mitigation, cross-border impact"
              ],
              [
                "**Progress report**",
                "If the incident is still ongoing at the final report deadline",
                "Current state; final report within one month of handling the incident"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Do not confuse",
            "text": "One incident can trigger several notifications: NIS2 to the CSIRT or authority, the GDPR to the data protection authority if personal data is involved, and other sector obligations (DORA for the financial sector). These channels, contents and deadlines are **distinct**: prepare a decision table."
          },
          {
            "t": "p",
            "text": "The entity may also have to inform **the recipients of its services** likely to be affected by a significant cyber threat, with the measures they can take."
          }
        ]
      },
      {
        "id": "supervision-sanctions",
        "title": "Supervision and penalties",
        "blocks": [
          {
            "t": "p",
            "text": "Authorities have supervisory powers: inspections, security audits, information requests, scans. For **essential entities**, supervision is **ex ante** (proactive checks, including on site). For **important entities**, it is **ex post**: it takes place when evidence indicates an infringement."
          },
          {
            "t": "table",
            "head": [
              "Category",
              "Minimum ceiling of administrative fine provided by the directive"
            ],
            "rows": [
              [
                "Essential entities",
                "At least **EUR 10 million** or **2%** of worldwide annual turnover, whichever is higher"
              ],
              [
                "Important entities",
                "At least **EUR 7 million** or **1.4%** of worldwide annual turnover, whichever is higher"
              ]
            ]
          },
          {
            "t": "p",
            "text": "These ceilings are the minimum Member States must provide; actual amounts depend on national law and circumstances. Authorities can also order corrective measures and, for essential entities, request temporary suspension of certifications or authorizations or temporarily prohibit a person from exercising management responsibilities, under the conditions provided."
          }
        ]
      },
      {
        "id": "france",
        "title": "The situation in France: transposition and state to check",
        "blocks": [
          {
            "t": "callout",
            "kind": "warn",
            "title": "Unconfirmed status",
            "text": "According to consistent secondary sources consulted on 6 December 2026, the French transposition bill (“resilience of critical infrastructure and strengthening of cybersecurity”) was adopted by the Senate in March 2025, then by the National Assembly at first reading on 17 November 2026, and the European Commission referred several Member States, including France, to the Court of Justice of the European Union in July 2026 for failure to transpose. **No promulgation could be confirmed.** Check the status on Légifrance and the Parliament’s sites before concluding."
          },
          {
            "t": "p",
            "text": "Until a law is published, French organizations cannot have the directive enforced against them directly, but they have an interest in anticipating: the requirements are known, customers and partners already ask for them, and existing sector security rules (for example for operators of vital importance) continue to apply. The bill aims to give ANSSI a central role; details (thresholds, entity list, timeline, penalties) are to be read in the **adopted and published text**."
          },
          {
            "t": "list",
            "items": [
              "**Anticipate**: map the likely scope, assess the gap with Article 21 measures.",
              "**Do not state** an application date or national penalty amount without a published text.",
              "**Date** each conclusion and plan a review at each parliamentary stage."
            ]
          }
        ]
      },
      {
        "id": "plan-conformite",
        "title": "Building a compliance plan",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Qualify** the organization: sector, size, activities, subsidiaries, likely classification.",
              "**Map** critical systems and services and suppliers.",
              "**Measure the gap** by Article 21 area, with existing evidence.",
              "**Define governance**: management approval, committee, indicators, management training.",
              "**Prepare notification**: significant incident criteria, escalation chain, templates, on-call duty.",
              "**Plan** prioritized actions, with deadlines, owners and budget.",
              "**Audit and test**: crisis exercise including notification."
            ]
          },
          {
            "t": "table",
            "head": [
              "Deliverable",
              "Content"
            ],
            "rows": [
              [
                "Qualification note",
                "Sector, size, classification, assumptions and date"
              ],
              [
                "Gap analysis",
                "Area, current state, evidence, gap, action"
              ],
              [
                "Notification procedure",
                "Criteria, deadlines, recipients, templates, responsibilities"
              ],
              [
                "Action plan",
                "Priorities, deadlines, owners, budget"
              ],
              [
                "Evidence file",
                "Policies, minutes, reports, logs"
              ]
            ]
          }
        ]
      }
    ],
    "useCases": [
      "A CISO drafts the group’s qualification note and identifies the subsidiaries concerned.",
      "A compliance officer builds the 24-hour, 72-hour and one-month notification procedure, aligned with the GDPR procedure.",
      "A buyer strengthens security and notification clauses in contracts with critical providers.",
      "A consultant runs an Article 21 gap analysis and presents it to the executive committee."
    ],
    "commonMistakes": [
      "Saying NIS2 “applies” to a French organization without specifying the state of the transposition law.",
      "Confusing **essential** and **important** entities and ignoring that the supervision regime differs.",
      "Putting notification on IT alone, with no decision circuit or on-call duty.",
      "Believing an **ISO/IEC 27001 certification** covers everything.",
      "Neglecting **supplier contracts**, which condition the ability to meet deadlines."
    ],
    "bestPractices": [
      "Write a dated **qualification note**, revised at each change of the national text.",
      "Involve **management**: approval, indicators, training, arbitration of residual risk.",
      "Test **notification** through a timed crisis exercise.",
      "Prepare a **decision table** of notifications (NIS2, GDPR, sector) for one incident.",
      "Require critical suppliers to give **notification delays** compatible with yours."
    ],
    "keyPoints": [
      "NIS2 is a directive: exact obligations come from the national transposition law.",
      "Annex I and II sectors, at least medium size; essential or important as appropriate.",
      "Management bodies approve, oversee and can be held accountable.",
      "Article 21: at least ten areas of measures, all-hazards approach.",
      "Notification: early warning within 24 hours, notification within 72 hours, final report within a month.",
      "French status unconfirmed as of 6 December 2026: check on Légifrance."
    ]
  },
  "practice": [
    {
      "id": "qualifier-entite",
      "kind": "case",
      "title": "Qualifying three organizations",
      "context": [
        {
          "t": "p",
          "text": "For each organization, indicate whether it seems to fall under NIS2 and in which category, with justification: **(a)** a private hospital with 600 employees; **(b)** a business software vendor with 40 employees and EUR 6 million turnover; **(c)** a medical device manufacturer with 300 employees."
        }
      ],
      "steps": [
        "Identify the sector and the annex concerned.",
        "Apply the size criterion.",
        "Conclude: out of scope, important or essential entity, with a reservation on the national text."
      ]
    },
    {
      "id": "chronologie-notification",
      "kind": "analysis",
      "title": "Running through a notification timeline",
      "context": [
        {
          "t": "p",
          "text": "A transport operator (essential entity) detects on Tuesday at 9 am ransomware encrypting the planning servers and interrupting operations. Employee data was also exfiltrated. The incident is considered significant."
        }
      ],
      "steps": [
        "Give the NIS2 notification schedule starting Tuesday 9 am.",
        "State which other obligations are triggered.",
        "Name three things to prepare before the incident to meet these deadlines."
      ]
    },
    {
      "id": "ecart-article-21",
      "kind": "guided",
      "title": "Running a gap analysis on three Article 21 areas",
      "context": [
        {
          "t": "p",
          "text": "A medium-sized logistics company has a security policy signed three years ago, daily backups never restored, multi-factor authentication for administrators only, and supplier contracts with no incident notification clause."
        }
      ],
      "steps": [
        "For continuity, authentication and the supply chain, indicate the state, the gap and an action.",
        "Propose the evidence expected to close each gap.",
        "Rank the actions by priority."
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
      "title": "NIS2 resources",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/"
    },
    {
      "title": "Cybersecurity and NIS2",
      "source": "ENISA",
      "url": "https://www.enisa.europa.eu/"
    }
  ]
};
