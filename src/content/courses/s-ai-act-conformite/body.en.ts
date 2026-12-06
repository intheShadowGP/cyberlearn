import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "s-ai-act-conformite",
  "lesson": {
    "intro": "Regulation (EU) 2024/1689, the **AI Act**, is the first horizontal framework on artificial intelligence. It follows a **product and risk** logic: the more an AI system’s use threatens safety, health or fundamental rights, the heavier the obligations. It regulates not the technology itself but its uses. It combines prohibitions, obligations for high-risk systems, transparency obligations, rules for general-purpose models and a governance and penalty system. Its timeline was modified in 2026 by a so-called “digital omnibus on AI” regulation: any statement on deadlines must therefore be **dated**. This course teaches how to classify a system, qualify the organization’s role and build a compliance file.",
    "sections": [
      {
        "id": "logique",
        "title": "Logic of the regulation and scope",
        "blocks": [
          {
            "t": "p",
            "text": "The AI Act applies to **providers** placing on the market or putting into service AI systems or general-purpose AI models in the Union, to **deployers** established or located in the Union, and to third-country actors where the **output** produced by the system is used in the Union. It provides exclusions (for example military, defence and national security uses, pure scientific research, non-professional personal use)."
          },
          {
            "t": "def",
            "term": "AI system",
            "text": "A machine-based system designed to operate at varying levels of autonomy that, from the input it receives, infers how to generate outputs (predictions, content, recommendations, decisions) that can influence physical or virtual environments."
          },
          {
            "t": "table",
            "head": [
              "Role",
              "Short definition",
              "Example"
            ],
            "rows": [
              [
                "**Provider**",
                "Develops an AI system or model, or has it developed, and places it on the market under its own name",
                "Vendor of a candidate-screening solution"
              ],
              [
                "**Deployer**",
                "Uses an AI system under its own authority in a professional setting",
                "Company using that solution to recruit"
              ],
              [
                "**Importer**",
                "Established in the Union, places on the market a system from a provider established outside the Union",
                "European distributor of a US solution"
              ],
              [
                "**Distributor**",
                "Makes a system available on the market without being provider or importer",
                "Reseller"
              ],
              [
                "**Authorised representative**",
                "Represents in the Union a provider established outside the Union",
                "Designated representative"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "The role can change",
            "text": "A deployer that puts its name on a high-risk system, changes its intended purpose or substantially modifies it becomes a **provider** and takes on the corresponding obligations. Qualification depends on facts."
          },
          {
            "t": "def",
            "term": "Provider",
            "text": "Person or organization that develops an AI system or general-purpose AI model, or has it developed, and places it on the market under its own name or trademark."
          },
          {
            "t": "def",
            "term": "Deployer",
            "text": "Person or organization using an AI system under its own authority, except for personal non-professional use."
          }
        ]
      },
      {
        "id": "calendrier",
        "title": "Application timeline (verified 6 December 2026)",
        "blocks": [
          {
            "t": "p",
            "text": "The regulation entered into force on **1 August 2024** and applies in **stages**. Regulation (EU) 2026/1744, the “digital omnibus on AI”, adopted on 8 July 2026, published on 24 July 2026 and in force on 27 July 2026, **postponed** certain deadlines."
          },
          {
            "t": "table",
            "head": [
              "Item",
              "Deadline",
              "Verification status"
            ],
            "rows": [
              [
                "Entry into force",
                "1 August 2024",
                "Verified"
              ],
              [
                "Prohibited practices and AI literacy",
                "Since 2 February 2025",
                "Verified"
              ],
              [
                "General-purpose AI models",
                "Since 2 August 2025",
                "Verified"
              ],
              [
                "Transparency obligations (Article 50)",
                "Since 2 August 2026, with a transitional regime until 2 December 2026 for certain systems already on the market",
                "Verified"
              ],
              [
                "New prohibition (non-consensual intimate content, child sexual abuse material)",
                "From 2 December 2026",
                "Verified"
              ],
              [
                "Annex III high-risk systems",
                "Postponed from 2 August 2026 to **2 December 2027**",
                "Verified"
              ],
              [
                "Annex I regulated products",
                "Postponed from 2 August 2027 to **2 August 2028**",
                "Verified"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "What remains to be reread",
            "text": "The rewording of the AI literacy obligation (Article 4) and the definitions of small mid-cap companies introduced by the omnibus were read from a summary and not from the official text: reread the consolidated text before drawing a precise obligation from them."
          }
        ]
      },
      {
        "id": "interdictions",
        "title": "Prohibited practices (Article 5)",
        "blocks": [
          {
            "t": "p",
            "text": "Some uses are considered unacceptable and prohibited. The lists below summarize Article 5; some prohibitions come with narrow exceptions to be read in the text."
          },
          {
            "t": "list",
            "items": [
              "Subliminal or deceptive **manipulation** that harmfully distorts a person’s behaviour.",
              "**Exploitation of vulnerabilities** linked to age, disability or social or economic situation.",
              "**Social scoring** leading to unjustified or disproportionate detrimental treatment.",
              "**Assessing the risk of committing an offence** based solely on profiling.",
              "**Untargeted scraping** of facial images from the internet or CCTV to build facial recognition databases.",
              "**Emotion recognition** in the workplace and in education, except for medical or safety reasons.",
              "**Biometric categorisation** inferring sensitive characteristics (origin, political opinions, sexual orientation…).",
              "**Real-time remote biometric identification** in public spaces for law enforcement, except strictly framed exceptions."
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Reflex",
            "text": "Before classifying a system as high-risk, check that it does not fall under a prohibited practice: a prohibited practice is not “brought into compliance”, it is stopped."
          }
        ]
      },
      {
        "id": "haut-risque",
        "title": "High-risk systems",
        "blocks": [
          {
            "t": "p",
            "text": "A system is high-risk in two cases: it is a **safety component of a product** covered by the harmonisation legislation listed in Annex I (machinery, toys, medical devices…) and subject to third-party conformity assessment, or it falls in an **Annex III area**."
          },
          {
            "t": "table",
            "head": [
              "Annex III areas (examples)",
              "Typical use cases"
            ],
            "rows": [
              [
                "Biometrics",
                "Identification, categorisation, emotion recognition (where not prohibited)"
              ],
              [
                "Critical infrastructure",
                "Safety management of energy or transport networks"
              ],
              [
                "Education and training",
                "Admission, assessment of learning outcomes, cheating detection"
              ],
              [
                "Employment and worker management",
                "Candidate screening, evaluation, task allocation"
              ],
              [
                "Essential services",
                "Creditworthiness assessment, access to benefits, pricing of some insurance"
              ],
              [
                "Law enforcement, migration, justice",
                "Evidence assessment, risk assessment, aid to examining applications"
              ]
            ]
          },
          {
            "t": "p",
            "text": "An Annex III system may **escape** high-risk qualification if it poses no significant risk to health, safety or fundamental rights, for example because it performs a narrow procedural task; the provider must then **document** its assessment, and profiling of natural persons is always high-risk."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "No conclusion without analysis",
            "text": "Classification depends on the intended use. The same language model may be a minimal-risk drafting tool or a component of a high-risk candidate screening system."
          }
        ]
      },
      {
        "id": "exigences",
        "title": "Requirements for high-risk systems",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Requirement",
              "Article",
              "Content and evidence"
            ],
            "rows": [
              [
                "**Risk management system**",
                "9",
                "Continuous process over the whole lifecycle; register of risks and measures"
              ],
              [
                "**Data governance**",
                "10",
                "Quality, representativeness, bias detection of training, validation and test sets"
              ],
              [
                "**Technical documentation**",
                "11",
                "File demonstrating compliance, kept up to date"
              ],
              [
                "**Record-keeping (logging)**",
                "12",
                "Automatic logs enabling traceability"
              ],
              [
                "**Transparency and information to deployers**",
                "13",
                "Instructions for use, performance, limits"
              ],
              [
                "**Human oversight**",
                "14",
                "Measures enabling effective supervision"
              ],
              [
                "**Accuracy, robustness and cybersecurity**",
                "15",
                "Resilience to errors and attacks (data poisoning, adversarial examples…)"
              ],
              [
                "**Quality management system**",
                "17",
                "Procedures, responsibilities, change management"
              ]
            ]
          },
          {
            "t": "p",
            "text": "The provider has a **conformity assessment** carried out, draws up an **EU declaration of conformity**, affixes the **CE marking** and **registers** the system in the planned European database. **Deployers** use the system in accordance with the instructions, ensure **human oversight** by competent people, control input data under their control, keep logs under their control and **inform** the persons concerned. Some deployers carry out a **fundamental rights impact assessment** (Article 27)."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Link with cybersecurity",
            "text": "Article 15 requires protecting the system against AI-specific attacks: data or model poisoning, extraction, evasion. The Q discipline (AI security) courses provide the measures; the AI Act provides the requirement and the evidence to produce."
          }
        ]
      },
      {
        "id": "transparence-gpai",
        "title": "Transparency and general-purpose AI models",
        "blocks": [
          {
            "t": "p",
            "text": "Article 50 imposes **transparency** obligations: informing people that they are interacting with an AI system, marking machine-readably the synthetic content (audio, image, video, text) produced by AI, and informing when a deepfake or an AI-generated text of public interest is published, with exceptions. These obligations apply since 2 August 2026, with a transitional regime until 2 December 2026 for certain systems already on the market."
          },
          {
            "t": "p",
            "text": "**General-purpose AI models** (large models capable of varied tasks) have their own obligations since **2 August 2025**: technical documentation, information for downstream providers, a copyright compliance policy and a summary of training content. Models with **systemic risk** have additional obligations: model evaluation, including adversarial testing, tracking and reporting of serious incidents, and appropriate cybersecurity."
          },
          {
            "t": "table",
            "head": [
              "Category",
              "Key obligation"
            ],
            "rows": [
              [
                "System interacting with people",
                "Inform them that they are interacting with an AI"
              ],
              [
                "Synthetic content",
                "Machine-readable marking"
              ],
              [
                "Deepfake",
                "Disclosure of artificial nature"
              ],
              [
                "General-purpose model",
                "Documentation, copyright, training summary"
              ],
              [
                "Systemic-risk model",
                "Adversarial evaluation, serious incidents, cybersecurity"
              ]
            ]
          }
        ]
      },
      {
        "id": "gouvernance-sanctions",
        "title": "Governance, penalties and link with other texts",
        "blocks": [
          {
            "t": "p",
            "text": "Governance rests on the **European AI Office** (within the Commission), a European Artificial Intelligence Board and **national** market surveillance authorities. Penalties are set by Article 99: up to **EUR 35 million or 7%** of worldwide turnover for prohibited practices; up to **EUR 15 million or 3%** for most other breaches of obligations; up to **EUR 7.5 million or 1%** for supplying incorrect information to authorities. The amount retained depends on circumstances and company size; more favourable rules exist for small companies."
          },
          {
            "t": "table",
            "head": [
              "Text",
              "Articulation with the AI Act"
            ],
            "rows": [
              [
                "**GDPR**",
                "Applies as soon as personal data is processed: legal basis, DPIA, data subject rights, automated decision-making"
              ],
              [
                "**NIS2 / DORA**",
                "Cybersecurity and resilience requirements for entities using AI systems"
              ],
              [
                "**Cyber Resilience Act**",
                "Products with digital elements, including those embedding AI"
              ],
              [
                "**Directive on liability for defective products**",
                "Software, including AI systems, is a product"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Ceilings are not fines",
            "text": "The amounts above are ceilings. Actual penalties depend on national authorities, circumstances and proportionality. Never present them as automatic amounts."
          }
        ]
      },
      {
        "id": "plan",
        "title": "Building a compliance file",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Inventory** the AI systems used or supplied (including AI embedded in tools).",
              "**Qualify the role** for each system: provider, deployer, importer, distributor.",
              "**Check** that no prohibited practice is involved.",
              "**Classify**: high-risk, transparency, minimal risk; document the analysis and its date.",
              "**Measure the gap** with the applicable requirements and deadlines.",
              "**Build the file**: risk management, data, documentation, logs, human oversight, robustness and security tests.",
              "**Train** people (AI literacy) and **assign** responsibilities.",
              "**Monitor** after placing on the market and handle serious incidents."
            ]
          },
          {
            "t": "example",
            "title": "Example: a candidate-screening tool",
            "blocks": [
              {
                "t": "p",
                "text": "A vendor offers a tool that automatically ranks applications. Employment falls under Annex III: **high-risk**. The vendor is the **provider** (documentation, risk management, conformity assessment); the customer company is the **deployer** (human oversight, informing candidates, keeping logs). The vendor must also document datasets and measure bias; the applicable deadline is, per the omnibus, 2 December 2027, to be reconfirmed on the consolidated text."
              }
            ]
          }
        ]
      }
    ],
    "useCases": [
      "A compliance officer inventories the company’s AI systems and their classification.",
      "A product manager determines whether their AI feature falls under transparency or high risk.",
      "A lawyer qualifies the company’s role (provider or deployer) for a customized model.",
      "An AI security engineer links Article 15 requirements to adversarial tests."
    ],
    "commonMistakes": [
      "Classifying a system by **technology** (language model) rather than by **intended use**.",
      "Ignoring the **change of role**: a deployer that substantially modifies the system becomes a provider.",
      "Showing **deadlines** without a verification date, while the 2026 omnibus changed them.",
      "Thinking CE marking or AI Act compliance **exempts from the GDPR**.",
      "Presenting **penalty ceilings** as automatic fines."
    ],
    "bestPractices": [
      "Keep an **AI systems register** with role, classification, date and owner.",
      "Check **prohibited practices** first, then high risk, then transparency.",
      "Document from design: **data**, **tests**, **risks**, **human oversight**.",
      "Link Article 15 requirements to real AI **security tests**.",
      "Reread the **consolidated text** at each timeline change."
    ],
    "keyPoints": [
      "The AI Act is a regulation based on risk and on use, not on technology.",
      "Four levels: prohibited, high-risk, transparency, minimal risk.",
      "Roles: provider, deployer, importer, distributor, authorised representative.",
      "Annex III high-risk: postponed to 2 December 2027; Annex I to 2 August 2028 (2026 omnibus).",
      "Article 50 transparency: since 2 August 2026, transitional until 2 December 2026 for some systems.",
      "Penalty ceilings: EUR 35M or 7%; EUR 15M or 3%; EUR 7.5M or 1%."
    ]
  },
  "practice": [
    {
      "id": "classer-systemes",
      "kind": "case",
      "title": "Classifying four AI systems",
      "context": [
        {
          "t": "p",
          "text": "Classify each system (prohibited, high-risk, transparency, minimal risk) and justify: **(a)** an internal drafting assistant that rephrases emails; **(b)** a customer service chatbot; **(c)** a tool that ranks job applications; **(d)** a tool that infers sexual orientation from photographs."
        }
      ],
      "steps": [
        "Classify each system.",
        "Justify by intended use and the article concerned.",
        "State a key obligation for the three that remain permitted."
      ]
    },
    {
      "id": "roles-chaine",
      "kind": "analysis",
      "title": "Qualifying roles in a chain",
      "context": [
        {
          "t": "p",
          "text": "A US laboratory publishes a language model. A French start-up adapts it and makes it a credit-file pre-screening system under its brand. A French bank uses it for its consumer loan decisions."
        }
      ],
      "steps": [
        "Qualify each actor’s role.",
        "State the classification of the final system.",
        "Say which obligations fall on the start-up and on the bank."
      ]
    },
    {
      "id": "tests-article-15",
      "kind": "guided",
      "title": "Turning Article 15 into security tests",
      "context": [
        {
          "t": "p",
          "text": "You are head of security at a vendor of a candidate-screening system. You must show that the system resists AI-specific attacks."
        }
      ],
      "steps": [
        "List three AI-specific threats.",
        "For each, propose a test and evidence.",
        "Explain how to link this evidence to the compliance file."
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
      "title": "Artificial intelligence: resources",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/intelligence-artificielle"
    }
  ]
};
