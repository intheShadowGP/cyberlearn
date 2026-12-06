import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "s-rgpd-pratique",
  "lesson": {
    "intro": "The GDPR is the text most often invoked after a security incident, and the one technical teams know least in practice. It is not just a cookie banner: it requires knowing why a piece of data is collected, on what basis, how long it is kept, who accesses it, to whom it is entrusted and how to react if it leaks. This course turns the principles seen at the introductory level into concrete actions, with the articles to cite. It does not replace legal advice: it teaches how to ask the right questions, produce the right evidence and know when to involve the data protection officer.",
    "sections": [
      {
        "id": "roles",
        "title": "Qualifying roles: who decides, who executes",
        "blocks": [
          {
            "t": "p",
            "text": "Everything starts with qualification. The **controller** determines the purposes and means of processing; the **processor** processes data on its behalf and on its instructions. When two organizations jointly determine purposes and means, they are **joint controllers** and must define their respective responsibilities (Article 26). Qualification depends on facts, not on the label written in the contract."
          },
          {
            "t": "def",
            "term": "Personal data",
            "text": "Any information relating to an identified or identifiable natural person, directly or indirectly: name, online identifier, phone number, IP address depending on context."
          },
          {
            "t": "def",
            "term": "Processing",
            "text": "Any operation performed on personal data: collection, recording, consultation, storage, transmission, erasure."
          },
          {
            "t": "table",
            "head": [
              "Situation",
              "Likely qualification",
              "Consequence"
            ],
            "rows": [
              [
                "A company uses an online payroll tool for its employees",
                "Company: controller; vendor: processor",
                "Processing contract (Article 28)"
              ],
              [
                "Two group companies pool a customer file for common purposes",
                "Joint controllers",
                "Arrangement defining roles (Article 26)"
              ],
              [
                "A vendor uses its customers’ data to train its own product",
                "Probably controller for that purpose",
                "Own legal basis and information"
              ],
              [
                "A host stores data without accessing or using it",
                "Processor",
                "Security and assistance obligations"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Reflex",
            "text": "Ask yourself: “Who decided to collect this data, and for what purpose?” The answer designates the controller. A processor that decides purposes itself becomes a controller for that processing."
          }
        ]
      },
      {
        "id": "bases-legales",
        "title": "Choosing a legal basis (Article 6)",
        "blocks": [
          {
            "t": "p",
            "text": "Processing is lawful only if it relies on one of the **six legal bases** of Article 6. You choose it **before** collection, document it and communicate it to individuals. Changing the basis afterwards because the first no longer fits is a warning sign."
          },
          {
            "t": "table",
            "head": [
              "Legal basis",
              "When it fits",
              "Point of attention"
            ],
            "rows": [
              [
                "**Consent**",
                "Optional marketing, non-essential cookies, optional enrichment",
                "Free, specific, informed, unambiguous; withdrawal as easy as giving"
              ],
              [
                "**Contract**",
                "Delivering what was ordered, managing a customer account",
                "Processing must be necessary for the performance of the contract"
              ],
              [
                "**Legal obligation**",
                "Accounting retention, social declarations",
                "The law must require it, not just encourage it"
              ],
              [
                "**Vital interests**",
                "Medical emergency",
                "Exceptional use"
              ],
              [
                "**Public interest task**",
                "Public bodies in their mission",
                "Basis in Union or national law"
              ],
              [
                "**Legitimate interests**",
                "Network security, fraud prevention, some prospecting",
                "Documented balancing against individuals’ rights"
              ]
            ]
          },
          {
            "t": "p",
            "text": "**Special categories of data** (health, political opinions, genetic or biometric data used for identification, sexual orientation…) are in principle prohibited, except under Article 9 (for example explicit consent, occupational medicine, public interest in public health). Data on criminal convictions fall under Article 10. For a child’s consent in direct online services, the age is set at 16 by the regulation, States being able to lower it to 13; France set it at 15."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Classic trap",
            "text": "Consent is not the “default” basis. It is unsuitable where the person has no real choice, for example in the employer–employee relationship. And a pre-ticked box is not consent."
          }
        ]
      },
      {
        "id": "droits",
        "title": "Answering data subject rights",
        "blocks": [
          {
            "t": "p",
            "text": "Chapter III gives individuals rights that the organization must be able to satisfy **without undue delay and at the latest within one month** of receiving the request (Article 12). This period can be extended by two months if the request is complex or requests are numerous, provided the person is informed within the first month with the reasons. If the organization does not act, it also says so within the period, with the means of redress."
          },
          {
            "t": "table",
            "head": [
              "Right",
              "Article",
              "In practice"
            ],
            "rows": [
              [
                "**Access**",
                "15",
                "Obtain confirmation of processing, a copy of the data and information about it"
              ],
              [
                "**Rectification**",
                "16",
                "Have inaccurate or incomplete data corrected"
              ],
              [
                "**Erasure**",
                "17",
                "Obtain deletion in certain cases (data no longer needed, withdrawn consent…), with exceptions"
              ],
              [
                "**Restriction**",
                "18",
                "Freeze use of the data while a check is made"
              ],
              [
                "**Portability**",
                "20",
                "Retrieve provided data in a structured format, when the basis is consent or contract and processing is automated"
              ],
              [
                "**Objection**",
                "21",
                "Object to processing based on legitimate interests or public task; unconditional objection to direct marketing"
              ],
              [
                "**Automated decision**",
                "22",
                "Not be subject to a decision based solely on automated processing with significant effects, except under framed exceptions"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Verify the requester’s identity** before disclosing data, without demanding more than necessary.",
              "**Centralize** requests in a log: receipt date, nature, decision, reply date.",
              "**Search everywhere**: production databases, backups, mailboxes, third-party tools; rights apply to data wherever it is.",
              "**Do not disclose** other people’s data when answering an access request."
            ]
          },
          {
            "t": "example",
            "title": "Example: an erasure request",
            "blocks": [
              {
                "t": "p",
                "text": "A former customer asks for their account to be deleted. The organization deletes the marketing profile but must **keep invoices** for the legal accounting period: the legal obligation justifies keeping this data, which is isolated and not reused. It replies within the month explaining what is deleted, what is kept and why."
              }
            ]
          }
        ]
      },
      {
        "id": "registre",
        "title": "The record of processing (Article 30)",
        "blocks": [
          {
            "t": "p",
            "text": "The record is the **map** of processing: for each, it describes the purpose, the categories of people and data, recipients, transfers outside the Union, retention periods and a general description of security measures. Processors keep a record of their own processing activities carried out for customers. It is the first document a supervisory authority asks for and the starting point of every other step."
          },
          {
            "t": "p",
            "text": "The obligation does not, in principle, apply to organizations with fewer than 250 people, **unless** the processing is likely to result in a risk to rights and freedoms, is not occasional or concerns special categories of data: in practice, almost all organizations must keep one."
          },
          {
            "t": "table",
            "head": [
              "Field",
              "Example for a “payroll management” processing"
            ],
            "rows": [
              [
                "Purpose",
                "Calculating and paying salaries, social declarations"
              ],
              [
                "Legal basis",
                "Employment contract; legal obligation"
              ],
              [
                "Data subjects",
                "Employees, former employees"
              ],
              [
                "Data",
                "Identity, bank details, remuneration, social security number"
              ],
              [
                "Recipients",
                "Payroll team, social bodies, payroll software vendor"
              ],
              [
                "Transfers outside the Union",
                "None (to check depending on the vendor)"
              ],
              [
                "Retention",
                "According to applicable legal periods"
              ],
              [
                "Security",
                "Access control, encryption, logging"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "A living record",
            "text": "A record filled in once and never reread is a facade document. Link it to processes: every new project, tool or processor goes through an update."
          }
        ]
      },
      {
        "id": "aipd",
        "title": "The impact assessment (DPIA, Article 35)",
        "blocks": [
          {
            "t": "p",
            "text": "When processing is **likely to result in a high risk** to individuals’ rights and freedoms, the controller must carry out an impact assessment **before** implementation. Article 35 cites three cases: systematic and extensive evaluation based on automated processing (profiling) with significant effects; large-scale processing of special categories of data; systematic large-scale monitoring of a publicly accessible area. Authorities publish lists of processing that require or are exempt from a DPIA."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Describe** the processing, its purposes and context.",
              "**Assess necessity and proportionality**: does the legal basis hold, is data minimal?",
              "**Assess the risks** to individuals: illegitimate access, unwanted modification, disappearance of data.",
              "**Define measures** that reduce these risks and validate them with the data protection officer.",
              "**Consult the authority** (Article 36) if a high risk remains despite the measures."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Risk to whom?",
            "text": "The DPIA measures risk to **individuals**, not to the company. A leak that costs the organization little may be serious for the people concerned. Security risk analyses (for example the ISO/IEC 27005 method) can feed the DPIA but do not replace it."
          }
        ]
      },
      {
        "id": "sous-traitance-transferts",
        "title": "Processors and transfers outside the Union",
        "blocks": [
          {
            "t": "p",
            "text": "The controller may only use processors providing **sufficient guarantees**. Processing is governed by a **contract** (Article 28) specifying in particular the subject matter, duration, documented instructions, staff confidentiality, security measures, conditions for engaging another processor, assistance with data subject rights, breach notification, the fate of data at the end of the service and access to information useful for audits."
          },
          {
            "t": "p",
            "text": "Chapter V frames **transfers of data outside the European Economic Area**. A transfer is possible if one of the following mechanisms applies, in this order of reasoning:"
          },
          {
            "t": "table",
            "head": [
              "Mechanism",
              "Article",
              "Remember"
            ],
            "rows": [
              [
                "**Adequacy decision**",
                "45",
                "The Commission finds that a country or framework provides an essentially equivalent level of protection"
              ],
              [
                "**Appropriate safeguards** (standard contractual clauses, binding corporate rules)",
                "46, 47",
                "May require assessing the destination country’s law and supplementary measures"
              ],
              [
                "**Derogations**",
                "49",
                "Limited cases: explicit consent, performance of a contract…, strictly interpreted"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "A moving framework",
            "text": "Transfers to the United States rely on the Commission’s adequacy decision of 10 July 2023 on the EU–US Data Privacy Framework, whose validity has been challenged before the Union’s courts. Always check the current status on official sites before basing a transfer on this mechanism."
          }
        ]
      },
      {
        "id": "violations",
        "title": "Handling a data breach (Articles 33 and 34)",
        "blocks": [
          {
            "t": "def",
            "term": "Personal data breach",
            "text": "A breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to, personal data."
          },
          {
            "t": "p",
            "text": "The notion covers **confidentiality** (unauthorized access), **integrity** (alteration) and **availability** (loss, encryption by ransomware). The processor notifies the controller **without undue delay** after becoming aware (Article 33.2). The controller notifies the supervisory authority **without undue delay and, where feasible, within 72 hours** of becoming aware, unless the breach is unlikely to result in a risk to individuals. If the deadline is exceeded, the notification states the reasons for the delay. When the risk is **high**, the individuals concerned are also informed without undue delay (Article 34)."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Detect and contain**: isolate systems, preserve evidence.",
              "**Qualify**: which data, how many people, what type of breach, what possible effects.",
              "**Assess the risk** to individuals: sensitivity of data, encryption, ease of identification, severity of consequences.",
              "**Notify** the authority (in France, through the CNIL teleservice) if a risk exists, and inform individuals if the risk is high.",
              "**Document** every breach, notified or not: facts, effects, corrective measures (Article 33.5).",
              "**Fix** and learn: lessons-learned review."
            ]
          },
          {
            "t": "example",
            "title": "Example: a lost laptop",
            "blocks": [
              {
                "t": "p",
                "text": "A salesperson loses a laptop holding an export of customer contacts. If the disk is **encrypted** with an uncompromised key and the export was not accessible without authentication, the risk to individuals may be judged low: the organization documents its reasoning and may not notify. If the disk is not encrypted, the breach probably has to be notified, even communicated to individuals."
              }
            ]
          }
        ]
      },
      {
        "id": "securite-conception",
        "title": "Security and protection by design (Articles 25 and 32)",
        "blocks": [
          {
            "t": "p",
            "text": "Article 32 requires technical and organizational measures **appropriate to the risk**, taking into account the state of the art, costs, the nature of the data and the risks to individuals. It cites, among others, pseudonymization and encryption, means of ensuring confidentiality, integrity, availability and resilience, the ability to restore access to data, and a process for regular testing and evaluation. Article 25 requires **data protection by design and by default**."
          },
          {
            "t": "table",
            "head": [
              "Principle",
              "Concrete measure"
            ],
            "rows": [
              [
                "Minimization",
                "Do not collect a field “just in case”; optional fields really optional"
              ],
              [
                "Storage limitation",
                "Automatic purge, restricted-access archiving"
              ],
              [
                "Confidentiality",
                "Role-based access control, encryption in transit and at rest, secrets management"
              ],
              [
                "Integrity and availability",
                "Tested backups, logging, anomaly detection"
              ],
              [
                "Protection by default",
                "Most protective settings enabled from the start"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Link with the rest of the programme",
            "text": "The cryptography, access control, logging and incident response courses provide the measures; the GDPR provides the requirement to choose them according to risk and be able to demonstrate it."
          }
        ]
      },
      {
        "id": "sanctions-controle",
        "title": "Supervision and sanctions",
        "blocks": [
          {
            "t": "p",
            "text": "The supervisory authority (in France, the CNIL) has investigative and corrective powers: warning, formal notice, restriction or ban of processing, order to satisfy a person’s rights, and **administrative fines** (Article 83). Two ceilings exist: up to **EUR 10 million or 2%** of worldwide annual turnover (whichever is higher) for certain breaches, including those of controller and processor obligations and breach notification; up to **EUR 20 million or 4%** for others, including basic principles, legal bases, data subject rights and transfers. The amount depends on criteria such as gravity, duration, intentional character, measures taken to mitigate damage and cooperation."
          },
          {
            "t": "p",
            "text": "Individuals have a **right to lodge a complaint** with the authority and a **right to compensation** before a court for material or non-material damage suffered (Article 82). National criminal penalties may be added."
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "What the authority looks at",
            "text": "In an inspection, the first questions concern the record, information given to individuals, processor contracts, breach handling, retention periods and security measures. Having up-to-date evidence changes the nature of the exchange."
          }
        ]
      }
    ],
    "useCases": [
      "A DPO handles an access request from a former employee and coordinates teams to find the data within the one-month period.",
      "A project manager checks with the DPO whether a new smart video surveillance system requires a DPIA.",
      "A CISO leads the first hour of a breach: qualification, risk assessment, decision to notify.",
      "A buyer negotiates a SaaS provider’s processing contract, checking the Article 28 clauses and the hosting location."
    ],
    "commonMistakes": [
      "Choosing **consent** by reflex when another basis fits better, or the opposite.",
      "Not **documenting** the analysis of a breach that is not notified.",
      "Counting the 72-hour deadline in **working days** instead of from awareness.",
      "Believing a **contract** with a processor is enough without checking its security measures or its sub-processors.",
      "Treating a **transfer** as harmless because support is provided from abroad: remote access is a transfer."
    ],
    "bestPractices": [
      "Keep a **living record**, linked to projects, purchasing and processors.",
      "Prepare a **breach procedure** with on-call duty, a notification template and risk assessment criteria.",
      "Involve the **DPO** from the design of a project (protection by design).",
      "Write **retention periods** and apply them through technical purge.",
      "Date and cite the **article** underlying each compliance decision."
    ],
    "keyPoints": [
      "Six legal bases; consent is not the default basis.",
      "Answer to rights: one month, extendable by two under the conditions provided.",
      "Record of processing: reference map, to be kept up to date.",
      "DPIA before processing when the risk to individuals is high.",
      "Breach: 72 hours from awareness, systematic documentation.",
      "Transfer outside the Union: adequacy, appropriate safeguards or derogation, in that order of reasoning."
    ]
  },
  "practice": [
    {
      "id": "registre-traitement",
      "kind": "guided",
      "title": "Filling in a record entry",
      "context": [
        {
          "t": "p",
          "text": "A 120-employee SME deploys an **online recruitment tool** supplied by a European vendor. Candidates upload a CV and a letter; recruiters consult and rate them. Unsuccessful applications are kept “just in case”."
        }
      ],
      "steps": [
        "Fill in the record fields: purpose, legal basis, data subjects, data, recipients, retention period.",
        "Identify the processor and the contractual document required.",
        "Criticize the “just in case” retention practice and propose a rule."
      ]
    },
    {
      "id": "violation-portable",
      "kind": "case",
      "title": "Deciding whether to notify a breach",
      "context": [
        {
          "t": "p",
          "text": "On Monday morning, the team discovers that a **storage bucket** holding 8,000 customer records (name, email, address, order history) had been publicly accessible for three weeks. No payment data. Logs show accesses from unknown addresses."
        }
      ],
      "steps": [
        "Qualify the breach (confidentiality, integrity, availability).",
        "Assess the risk and decide on notifications (authority, individuals).",
        "List containment and documentation actions."
      ]
    },
    {
      "id": "choisir-base-legale",
      "kind": "analysis",
      "title": "Choosing the legal basis of three processing operations",
      "context": [
        {
          "t": "p",
          "text": "For each, indicate the most suitable legal basis and why: **(a)** retention of customer invoices; **(b)** sending an optional newsletter; **(c)** logging connections to detect intrusions."
        }
      ],
      "steps": [
        "Propose a legal basis for each processing.",
        "Justify in one sentence.",
        "For (b), state what makes consent valid."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Regulation (EU) 2016/679 — official text",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    },
    {
      "title": "The European regulation: principles and resources",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/reglement-europeen-protection-donnees"
    },
    {
      "title": "Guidelines and opinions",
      "source": "European Data Protection Board",
      "url": "https://www.edpb.europa.eu/"
    }
  ]
};
