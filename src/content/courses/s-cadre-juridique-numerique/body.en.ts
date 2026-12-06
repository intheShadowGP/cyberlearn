import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "s-cadre-juridique-numerique",
  "lesson": {
    "intro": "A security incident is never only technical. Ransomware on a file server triggers notification obligations, engages managers’ responsibility, can break contracts and lead to sanctions. Yet the texts governing cybersecurity have multiplied: GDPR, NIS2, DORA, the AI regulation, the Cyber Resilience Act, ISO standards, French frameworks. They do not carry the same weight: some are sanctioned legal obligations, others are voluntary standards, others mere recommendations. This course provides the compass: the hierarchy of texts, the actors, a reading method and a map of the landscape. It prepares the following courses of the discipline, which detail each text.",
    "sections": [
      {
        "id": "pourquoi",
        "title": "Why law matters in cybersecurity",
        "blocks": [
          {
            "t": "p",
            "text": "Law steps in at three moments in a system’s life: **before** (obligations of means and governance, for example “implement appropriate measures”), **during** an incident (notify, inform, keep evidence) and **after** (sanctions, compensation for harm, inspections). A security professional need not become a lawyer, but must know **which legal question arises**, **who settles it** and **what evidence to produce**."
          },
          {
            "t": "table",
            "caption": "Where law steps in during an incident’s cycle",
            "head": [
              "Moment",
              "Legal question",
              "Example"
            ],
            "rows": [
              [
                "Before",
                "Which measures are required? What governance?",
                "Security policy, record of processing, risk analysis"
              ],
              [
                "During",
                "Whom must you notify, and by when?",
                "Notification of a personal data breach to the supervisory authority"
              ],
              [
                "After",
                "Which sanctions and compensation?",
                "Administrative fine, customer claim for damages, contractual liability"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "text": "Law almost never says **how** to secure a system. It sets an objective (for example “a level of security appropriate to the risk”) and asks you to **prove** you acted reasonably. Hence the importance of documentation."
          }
        ]
      },
      {
        "id": "hierarchie",
        "title": "The hierarchy of texts: from treaty to recommendation",
        "blocks": [
          {
            "t": "p",
            "text": "Texts are not equal: a lower-ranking text cannot contradict a higher-ranking one. For a French professional, applicable law is made of **European Union law** and **national law**. The Union acts most frequent in cybersecurity are regulations and directives, which do not take effect in the same way."
          },
          {
            "t": "table",
            "caption": "Regulation and directive: two different mechanisms",
            "head": [
              "Criterion",
              "Regulation",
              "Directive"
            ],
            "rows": [
              [
                "Scope",
                "Binding in its entirety",
                "Sets a result to be achieved"
              ],
              [
                "Application",
                "Directly applicable in every Member State",
                "Must be transposed by a national law"
              ],
              [
                "Practical consequence",
                "Same text everywhere in the Union",
                "Rules that may differ from one country to another"
              ],
              [
                "Examples",
                "GDPR, DORA, AI Act, Cyber Resilience Act",
                "NIS2"
              ]
            ]
          },
          {
            "t": "p",
            "text": "A directive sets Member States a **transposition deadline**. As long as the national law is not adopted, an organization cannot, in principle, have the directive’s obligations enforced against it directly: this is the situation of NIS2 in France, studied in a dedicated course. The European Commission can bring proceedings against a State that does not transpose in time."
          },
          {
            "t": "list",
            "items": [
              "**Union law**: treaties, regulations, directives, decisions; **delegated** and **implementing** acts adopted by the Commission to complete a text (for example formats or schedules).",
              "**National law**: laws, ordinances, decrees, orders; in France, the Criminal Code punishes in particular fraudulent access to a system (articles 323-1 and following).",
              "**Soft law**: authorities’ guidelines, guides, recommendations; with no binding force of their own but useful to interpret obligations."
            ]
          },
          {
            "t": "def",
            "term": "Regulation (EU)",
            "text": "Union act that is binding in its entirety and directly applicable in every Member State, without a transposition law."
          },
          {
            "t": "def",
            "term": "Directive (EU)",
            "text": "Union act that sets a result to be achieved and that each Member State must transpose into its national law before a deadline."
          },
          {
            "t": "example",
            "title": "Example: the same subject, two mechanisms",
            "blocks": [
              {
                "t": "p",
                "text": "A French company processes customer data: the **GDPR**, a regulation, applies to it directly. The same company, if it is an operator in a critical sector, will have to wait for the French transposition law of **NIS2**, a directive, to know its exact cybersecurity obligations."
              }
            ]
          }
        ]
      },
      {
        "id": "normes-recommandations",
        "title": "Standards, certifications, frameworks and recommendations",
        "blocks": [
          {
            "t": "p",
            "text": "A **standard** (for example ISO/IEC 27001) is a technical document produced by a standards body. It is **voluntary**: it binds no one, unless a contract, a customer or a text makes it required. A **certification** is the attestation, issued by an independent body, that an organization or product meets a standard or framework. A **framework** is a set of requirements published by an authority or body (for example ANSSI’s SecNumCloud). A **recommendation** is advice with no binding scope."
          },
          {
            "t": "table",
            "head": [
              "Type",
              "Legal force",
              "Issued by",
              "Example",
              "Evidence of compliance"
            ],
            "rows": [
              [
                "**Regulation**",
                "Direct legal obligation",
                "European Parliament and Council",
                "GDPR",
                "Documentation, registers, answers to inspections"
              ],
              [
                "**Transposed directive**",
                "Legal obligation through national law",
                "Union then Member State",
                "NIS2 once transposed",
                "Measures, notifications, supervision"
              ],
              [
                "**Standard**",
                "Voluntary",
                "Standards body",
                "ISO/IEC 27001",
                "Internal audit, certification"
              ],
              [
                "**Qualified framework**",
                "Voluntary or required by a customer or rule",
                "Authority (ANSSI)",
                "SecNumCloud",
                "Qualification issued after evaluation"
              ],
              [
                "**Recommendation**",
                "None",
                "Authority or agency",
                "ANSSI guides",
                "None; but cited as good practice"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Never confuse",
            "text": "An ANSSI recommendation is not a legal obligation, and an ISO certification is not **legal compliance**: it shows that a management system meets a standard, not that the organization complies with the GDPR or NIS2. However, a certification or following a guide can **help demonstrate** that appropriate measures were taken."
          }
        ]
      },
      {
        "id": "acteurs",
        "title": "The actors: who writes, who supervises, who sanctions",
        "blocks": [
          {
            "t": "p",
            "text": "Telling actors apart avoids two mistakes: asking the opinion of an institution that has no power over the subject, or ignoring the one that actually supervises. The **legislator** (European Parliament, Council, French Parliament) writes the texts. **Supervisory authorities** check their application and can sanction. **Agencies** support and advise. **Certification and accreditation bodies** assess conformity with a standard or framework."
          },
          {
            "t": "table",
            "head": [
              "Actor",
              "Role",
              "Can it sanction?"
            ],
            "rows": [
              [
                "**European Commission**",
                "Proposes texts, adopts implementing acts, monitors transposition",
                "Can bring a State before the Court of Justice"
              ],
              [
                "**ENISA** (the Union’s cybersecurity agency)",
                "Expertise, reports, support to States",
                "No"
              ],
              [
                "**CNIL**",
                "French data protection authority; advice, inspection, sanction",
                "Yes (formal notices, fines)"
              ],
              [
                "**ANSSI**",
                "National cybersecurity authority; recommendations, qualification of products and services, support to victims through CERT-FR",
                "Depends on the applicable text: its inspection powers are set by law"
              ],
              [
                "**Sector authorities** (finance, health…)",
                "Supervise the players in their sector",
                "Yes, according to their powers"
              ],
              [
                "**Certification bodies** and **COFRAC** (accreditation)",
                "Assess conformity; COFRAC accredits the bodies",
                "No (they issue or withdraw a certificate)"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Inside an organization, two functions link with these authorities: the **data protection officer** (DPO), contact point of the CNIL for personal data, and the **chief information security officer** (CISO), who steers security and talks with ANSSI as the case may be."
          }
        ]
      },
      {
        "id": "lire-un-texte",
        "title": "Reading a regulatory text with a grid",
        "blocks": [
          {
            "t": "p",
            "text": "An article of law is read like a specification: you look for **who** must do **what**, **by when**, **with which exceptions**, and **how to prove it**. A fixed grid avoids drowning in legal wording."
          },
          {
            "t": "table",
            "caption": "Reading grid",
            "head": [
              "Question",
              "Where to look",
              "Example with article 33 of the GDPR"
            ],
            "rows": [
              [
                "Purpose",
                "Title, recitals",
                "Notification of a personal data breach"
              ],
              [
                "Who is bound?",
                "Scope, definitions",
                "The controller"
              ],
              [
                "Which obligation?",
                "The article’s verb",
                "Notify the breach to the supervisory authority"
              ],
              [
                "Which deadline?",
                "Mention of a duration",
                "Without undue delay and, where feasible, within 72 hours of becoming aware"
              ],
              [
                "Which exceptions?",
                "“Unless” wording",
                "Unless the breach is unlikely to result in a risk to individuals"
              ],
              [
                "Which evidence?",
                "Documentation obligation",
                "Document every breach, even if not notified"
              ],
              [
                "Which sanction?",
                "Chapter on penalties",
                "Administrative fine (see below)"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "text": "Always read the **definitions**: “data breach”, “essential entity”, “AI system” have a precise meaning that decides whether the text concerns you. Also read the **application dates**: an adopted text is not necessarily applicable."
          }
        ]
      },
      {
        "id": "paysage",
        "title": "Map of the European and French landscape",
        "blocks": [
          {
            "t": "p",
            "text": "Several recent European texts govern cybersecurity. They do not all apply to the same organization: the **sector**, the **size**, the **role** (manufacturer, provider, deployer, controller) and the **type of product or service** determine what applies. This table gives a first orientation; each text is studied in a dedicated course, with its dates."
          },
          {
            "t": "table",
            "head": [
              "Text",
              "Nature",
              "Purpose",
              "Main parties concerned"
            ],
            "rows": [
              [
                "**GDPR** (EU 2016/679)",
                "Regulation",
                "Protection of personal data",
                "Any organization that processes people’s data"
              ],
              [
                "**NIS2** (EU 2022/2555)",
                "Directive (national transposition)",
                "Cybersecurity of essential and important entities",
                "Critical and important sectors, depending on size"
              ],
              [
                "**DORA** (EU 2022/2554)",
                "Regulation",
                "Digital resilience of the financial sector",
                "Financial entities and critical ICT providers"
              ],
              [
                "**AI Act** (EU 2024/1689)",
                "Regulation",
                "Artificial intelligence systems",
                "Providers and deployers of AI systems"
              ],
              [
                "**Cyber Resilience Act** (EU 2024/2847)",
                "Regulation",
                "Security of products with digital elements",
                "Manufacturers, importers, distributors"
              ],
              [
                "**ISO/IEC 27001**",
                "Voluntary, certifiable standard",
                "Information security management system",
                "Any organization"
              ],
              [
                "**SecNumCloud**, **HDS**",
                "French frameworks (qualification, certification)",
                "Trusted cloud, health data hosting",
                "Hosting providers and customers concerned"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Verification date",
            "text": "Schedules change: the AI regulation was amended in 2026 and the transposition of NIS2 in France was still under way at the time of writing (6 December 2026). Each course states the verification date of its facts; always check the official source before acting."
          }
        ]
      },
      {
        "id": "rgpd-apercu",
        "title": "GDPR overview: notions and principles",
        "blocks": [
          {
            "t": "p",
            "text": "The General Data Protection Regulation applies to any **processing of personal data**, i.e. any information relating to an identified or identifiable person (a name, an online identifier, an IP address depending on the context). It distinguishes the **controller**, who decides the purposes and means, and the **processor**, who processes on its behalf. Both have obligations, with different responsibilities."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Lawfulness, fairness, transparency**: a legal basis and clear information to people.",
              "**Purpose limitation**: specified, explicit and legitimate objectives.",
              "**Data minimization**: only the necessary data.",
              "**Accuracy**: up-to-date data.",
              "**Storage limitation**: no longer than necessary.",
              "**Integrity and confidentiality**: security appropriate to the risk.",
              "**Accountability**: the controller must be able to **demonstrate** compliance."
            ]
          },
          {
            "t": "p",
            "text": "The last principle explains the weight of documentation: record of processing, impact assessments, contracts with processors, breach-handling procedures. It is detailed in the course “GDPR in practice”."
          }
        ]
      },
      {
        "id": "prouver-sanctions",
        "title": "Proving compliance and measuring the risk of non-compliance",
        "blocks": [
          {
            "t": "p",
            "text": "Being compliant means **complying** with obligations and being able to **demonstrate** it. Expected evidence takes varied forms: written policies and procedures, registers, review minutes, logs, audit reports, certificates issued by a third party, contracts. An undocumented obligation is hard to defend."
          },
          {
            "t": "table",
            "head": [
              "Type of consequence",
              "Origin",
              "Examples"
            ],
            "rows": [
              [
                "**Administrative**",
                "Supervisory authority",
                "Formal notice, injunction, administrative fine (the GDPR provides ceilings of 10 or 20 million euros, or 2% or 4% of worldwide turnover depending on the breach, the higher amount being retained)"
              ],
              [
                "**Civil**",
                "Judge",
                "Compensation for harm suffered by a person or customer"
              ],
              [
                "**Criminal**",
                "Criminal judge",
                "Offences of fraudulent access, unfair collection, failure to comply with certain obligations"
              ],
              [
                "**Contractual**",
                "Contract",
                "Penalties, termination, loss of a contract or a certification"
              ],
              [
                "**Reputational**",
                "Market",
                "Loss of confidence of customers and partners"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "legal",
            "title": "Never invent a sanction",
            "text": "Amounts and mechanisms depend on the text and the authority. In practice, the sanction takes into account gravity, duration, the organization’s behavior and its cooperation. Always cite the article that provides for it."
          }
        ]
      },
      {
        "id": "cas",
        "title": "Case study: ransomware in a logistics SME",
        "blocks": [
          {
            "t": "p",
            "text": "The fictional company “Transvalis”, 180 employees, manages delivery rounds. On a Monday, ransomware encrypts the server holding customer and driver data. Which legal questions arise, and which evidence must you have?"
          },
          {
            "t": "table",
            "head": [
              "Question",
              "Analysis",
              "Expected evidence"
            ],
            "rows": [
              [
                "Is personal data affected?",
                "Yes: customers and drivers. The GDPR applies; it is a breach if confidentiality, integrity or availability is affected",
                "Record of processing, data map"
              ],
              [
                "Must you notify?",
                "The authority (CNIL) unless there is no risk to individuals; the individuals if the risk is high",
                "Dated risk analysis, justified decision"
              ],
              [
                "By when?",
                "Without undue delay and where feasible within 72 hours of becoming aware",
                "Time-stamped log of the discovery and decisions"
              ],
              [
                "Other texts?",
                "Depending on the activity (transport) and size, NIS2 may apply once transposed into French law; check the list of sectors",
                "Documented scope analysis"
              ],
              [
                "Which contractual commitments?",
                "Security and notification clauses toward large customers; cyber insurance",
                "Contracts, policies"
              ]
            ]
          },
          {
            "t": "p",
            "text": "This example shows that a **single incident** triggers several analyses in parallel. Preparation means having already identified the applicable texts and the contacts (DPO, legal, insurer, ANSSI and CNIL), so that decisions are made in hours, not days."
          }
        ]
      },
      {
        "id": "veille",
        "title": "Staying up to date: watch and official sources",
        "blocks": [
          {
            "t": "p",
            "text": "Regulation changes fast: schedule postponements, implementing acts, guidelines, court decisions. An effective watch is **bounded**: a few official sources, a regular rhythm, a trace of what was checked and when."
          },
          {
            "t": "list",
            "items": [
              "**Official text**: EUR-Lex for Union law, Légifrance for French law; prefer the consolidated version and check the date.",
              "**Authorities**: CNIL, ANSSI, the European Commission, sector authorities for guidelines and guides.",
              "**Date every fact**: “checked on…” in internal documentation, and recheck it before an important decision.",
              "**Distinguish** the adopted text, the published text and the applicable text: three different dates.",
              "**Distrust summaries**: a blog post may be outdated; go back to the text."
            ]
          }
        ]
      }
    ],
    "useCases": [
      "A compliance officer decides, after an incident, which notifications to send and to whom, relying on the reading grid and the record of processing.",
      "A consultant maps the texts applicable to a clinic, a software company or a financial institution before proposing a compliance plan.",
      "A CISO explains to management that an ISO 27001 certification does not replace GDPR or NIS2 compliance.",
      "A project manager checks, before choosing a host, which frameworks (SecNumCloud, HDS) are required by the contract or the sector."
    ],
    "commonMistakes": [
      "Presenting a **recommendation** (an ANSSI guide) as a legal obligation, or the reverse.",
      "Believing an **ISO certification** equals legal compliance.",
      "Confusing an **adopted text** with an **applicable text**: an untransposed directive or a regulation with staggered application.",
      "Relying on a **summary** rather than the official text, and ignoring the verification date.",
      "Forgetting **evidence**: applying a measure without documenting it amounts to being unable to demonstrate it."
    ],
    "bestPractices": [
      "Keep a **map of applicable texts** (sector, size, role) with the date of last verification.",
      "Read the **definitions** and the **scope** before the obligations.",
      "Always cite **the article** supporting an obligation or sanction.",
      "Document decisions (notification made or not, and why) with timestamps.",
      "Involve the **DPO**, **legal** and the **CISO** early: an obligation is handled by several people."
    ],
    "keyPoints": [
      "A **regulation** applies directly; a **directive** must be transposed into national law.",
      "A **standard** or **recommendation** is not a legal obligation.",
      "A **certification** proves a management system, not legal compliance.",
      "**Supervisory authorities** do not all have a power to sanction: the text must be checked.",
      "Reading a text means looking for: who, what, deadline, exceptions, evidence, sanction.",
      "Complying means respecting **and** being able to demonstrate, with dated documents."
    ]
  },
  "practice": [
    {
      "id": "classer-textes",
      "kind": "guided",
      "title": "Classify eight documents by nature",
      "context": [
        {
          "t": "p",
          "text": "Here are eight documents. For each one, state its nature: regulation, directive, standard, framework or recommendation; then say whether it creates a direct legal obligation for an organization."
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "General Data Protection Regulation (EU 2016/679)",
            "ANSSI IT hygiene guide",
            "ISO/IEC 27001",
            "NIS2 Directive (EU 2022/2555), before transposition in France",
            "DORA Regulation (EU 2022/2554)",
            "SecNumCloud framework",
            "Guidelines of a data protection authority",
            "Subcontracting agreement signed with a customer"
          ]
        }
      ],
      "steps": [
        "Match each document to its nature.",
        "State whether it creates a direct legal obligation.",
        "For ambiguous cases, say what can make it enforceable (contract, sector rule, transposition)."
      ]
    },
    {
      "id": "lire-article-33",
      "kind": "analysis",
      "title": "Reading an obligation with the grid",
      "context": [
        {
          "t": "p",
          "text": "Paraphrased extract of the General Data Protection Regulation (article 33). **In the case of a personal data breach, the controller notifies the competent supervisory authority without undue delay and, where feasible, not later than 72 hours after having become aware of it, unless the breach is unlikely to result in a risk to the rights and freedoms of individuals. Where the notification is not made within that period, it is accompanied by reasons for the delay. The controller documents any breach.**"
        }
      ],
      "steps": [
        "Fill in the grid: purpose, who, obligation, deadline, exception, evidence.",
        "Say what changes if the breach is discovered on a Friday evening.",
        "State what evidence to produce if you decide not to notify."
      ]
    },
    {
      "id": "qui-est-concerne",
      "kind": "case",
      "title": "Which texts to examine for three organizations?",
      "context": [
        {
          "t": "table",
          "head": [
            "Organization",
            "Description"
          ],
          "rows": [
            [
              "A",
              "Private clinic with 300 employees hosting its own electronic patient record"
            ],
            [
              "B",
              "Business-software vendor selling to companies across the Union and also offering a consumer mobile application"
            ],
            [
              "C",
              "Regional bank outsourcing part of its information system to a cloud provider"
            ]
          ]
        }
      ],
      "steps": [
        "For each organization, list the texts to examine first (GDPR, NIS2, DORA, CRA, AI Act, standards, frameworks).",
        "Justify in one sentence (sector, role, type of product).",
        "State what remains to be checked before concluding."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "European Union law (official texts)",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/"
    },
    {
      "title": "French law (official texts)",
      "source": "Légifrance",
      "url": "https://www.legifrance.gouv.fr/"
    },
    {
      "title": "General Data Protection Regulation: resources",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/reglement-europeen-protection-donnees"
    },
    {
      "title": "Publications and recommendations",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/"
    },
    {
      "title": "European Union Agency for Cybersecurity",
      "source": "ENISA",
      "url": "https://www.enisa.europa.eu/"
    }
  ]
};
