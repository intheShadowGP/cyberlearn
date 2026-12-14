import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "s-rgpd-ia-donnees",
  "lesson": {
    "intro": "The GDPR applies to AI as to any processing of personal data: there is no exception regime because a model “learns”. But AI raises questions that classic processing rarely does: on what basis to train a model with data collected for something else? What becomes of a personal datum once “absorbed” by a model? Who is responsible when using a provider’s model? What to do when an employee pastes a customer file into an assistant? This course gives a method to answer these questions **phase by phase**, with the articles to cite and the evidence to produce. Authorities’ positions (CNIL, European Data Protection Board) evolve: the texts cited here are not reproduced and must be reread at the date of use.",
    "sections": [
      {
        "id": "cartographie",
        "title": "Mapping the processing of an AI project",
        "blocks": [
          {
            "t": "p",
            "text": "An AI project is not one processing but **a chain of processing operations**, each with its purpose, legal basis, data and actors. The first step is to describe them separately."
          },
          {
            "t": "table",
            "head": [
              "Phase",
              "Processing",
              "Possible personal data",
              "Main question"
            ],
            "rows": [
              [
                "**Dataset constitution**",
                "Collection, cleaning, annotation",
                "Customer, employee data, public content collected",
                "Legal basis, compatibility with the original purpose, minimization"
              ],
              [
                "**Training or tuning**",
                "Model learning",
                "The previous dataset",
                "Memorization, retention, security of the set"
              ],
              [
                "**Evaluation and tests**",
                "Measuring performance and bias",
                "Real or synthetic samples",
                "Access, anonymization, retention"
              ],
              [
                "**Deployment and inference**",
                "Use by people",
                "Prompts, documents supplied, results",
                "Information, rights, security, transfers"
              ],
              [
                "**Logging and improvement**",
                "Keeping and reusing exchanges",
                "Conversations, feedback",
                "Purpose, retention, reuse for training"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Personal data in a model",
            "text": "Information relating to an identifiable person that can be found in training data, in a system’s inputs and outputs, and, in some cases, be memorized by the model to the point that it can be extracted."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "No “global” processing",
            "text": "A single legal basis does not cover the whole chain. Data collected to perform a contract is not automatically usable to train a model: the compatibility of purposes must be examined and, if needed, a new basis found."
          }
        ]
      },
      {
        "id": "roles",
        "title": "Qualifying roles around a model",
        "blocks": [
          {
            "t": "p",
            "text": "GDPR roles (controller, processor, joint controllers) are determined by facts: who decides purposes and means? The provider of a model accessible through an API is often a **processor** for inference, but can be a **controller** for its own purposes (model improvement, security, billing). The contract must settle this and reflect reality."
          },
          {
            "t": "table",
            "head": [
              "Situation",
              "Likely qualification",
              "To check"
            ],
            "rows": [
              [
                "A company sends customer data to a hosted model to summarize exchanges",
                "Company: controller; provider: processor for this processing",
                "Article 28 contract, instructions, sub-processors, processing location"
              ],
              [
                "The provider reuses inputs to train its model",
                "Provider: controller for this purpose",
                "Provider’s legal basis, information, ability to switch it off"
              ],
              [
                "Two organizations jointly train a shared model on their data",
                "Joint controllers",
                "Article 26 arrangement, allocation of roles"
              ],
              [
                "A company trains its own model on its data",
                "Controller (and provider under the AI Act as the case may be)",
                "Own obligations under the GDPR and the AI Act"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Two “providers” not to confuse",
            "text": "The AI Act “provider” (who places an AI system on the market) and the GDPR “processor” (who processes on behalf of another) are two distinct qualifications, which may or may not coincide."
          }
        ]
      },
      {
        "id": "base-legale",
        "title": "Legal basis, purpose and minimization",
        "blocks": [
          {
            "t": "p",
            "text": "For each phase, you choose **before** processing a legal basis among those of Article 6, define a specified purpose and apply minimization. **Legitimate interest** is often invoked for training, but it requires a **documented balancing**: interest pursued, necessity, and impact on people and their reasonable expectations. It is not a free pass."
          },
          {
            "t": "table",
            "head": [
              "Balancing question",
              "Elements to document"
            ],
            "rows": [
              [
                "Is the interest legitimate and precise?",
                "Objective described, expected benefit"
              ],
              [
                "Is the processing necessary?",
                "Less intrusive alternatives ruled out (synthetic or anonymized data, reduced sample)"
              ],
              [
                "What impact on people?",
                "Nature of data, risks of memorization, inference, reuse"
              ],
              [
                "What reasonable expectations?",
                "Collection context, information given"
              ],
              [
                "Which measures reduce the impact?",
                "Filtering, pseudonymization, simple right to object, limiting memorization"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Compatibility of purposes**: reusing for training data collected for something else requires examining the link, the context, the nature of data and the safeguards.",
              "**Public data**: being accessible online does not free it from rules; the GDPR applies to personal data collected from the Internet.",
              "**Special categories** (health, opinions…): prohibited except under an Article 9 exception; to exclude from the set absent solid justification.",
              "**Minimization**: keep only what is necessary; remove or mask direct identifiers."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Authorities’ positions to reread",
            "text": "The European Data Protection Board and the CNIL have published opinions and recommendations on AI and the GDPR. Their precise content could not be reread in this session: consult official sites before basing a decision on a particular position."
          },
          {
            "t": "def",
            "term": "Legitimate interest",
            "text": "Article 6 legal basis that requires a precise interest, the necessity of the processing and a documented balancing against the rights, interests and reasonable expectations of individuals."
          }
        ]
      },
      {
        "id": "prompts",
        "title": "Personal data in prompts and logs",
        "blocks": [
          {
            "t": "p",
            "text": "Each time a person pastes an email, a file or a list of customers into an assistant, a **processing** takes place and, if the tool is external, a **disclosure to a processor or a third party**. With no rule, this is the first source of AI-related personal data leakage."
          },
          {
            "t": "list",
            "items": [
              "**Approved tools**: list of validated assistants, with processing contract, processing location, retention and position on reuse for training.",
              "**Usage rules**: data forbidden in non-validated tools (health, sensitive data, full customer files).",
              "**Filtering and masking**: automatic detection of identifiers before sending, pseudonymization where possible.",
              "**Retention and access**: limited retention of exchanges, restricted access, deletion on request.",
              "**Information**: people whose data is processed are informed of the use of AI tools where relevant."
            ]
          },
          {
            "t": "example",
            "title": "Example: summarizing customer emails",
            "blocks": [
              {
                "t": "p",
                "text": "A customer service team uses an assistant to summarize exchanges. Before deployment: contract with the provider (processor, no reuse for training, hosting in the Union), filtering of card and health numbers, 30-day retention, update of the record and the information notice, and user training."
              }
            ]
          }
        ]
      },
      {
        "id": "aipd",
        "title": "The impact assessment for an AI system",
        "blocks": [
          {
            "t": "p",
            "text": "An AI system that evaluates people, processes sensitive data or large-scale data, or makes decisions affecting people often falls under the **impact assessment (DPIA)** cases: systematic evaluation based on automated processing, special categories at scale, monitoring. The DPIA is carried out **before** deployment and updated."
          },
          {
            "t": "table",
            "head": [
              "DPIA step",
              "Specifics for AI"
            ],
            "rows": [
              [
                "Describe the processing",
                "Phases, data, model, provider, flows, retention"
              ],
              [
                "Necessity and proportionality",
                "Legal basis per phase, alternatives (synthetic data), minimization"
              ],
              [
                "Risks to individuals",
                "Bias and discrimination, errors, memorization and extraction, sensitive inferences, unjustified decisions, loss of control"
              ],
              [
                "Measures",
                "Data quality and representativeness, bias tests, human oversight, filtering, logging, security against AI-specific attacks"
              ],
              [
                "DPO opinion and consultation",
                "Consult the authority if a high risk remains"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "One file, several uses",
            "text": "The GDPR DPIA (risk to individuals) and the AI Act fundamental rights impact assessment (for certain deployers of high-risk systems) overlap: prepare a single file, keeping the sections specific to each text."
          }
        ]
      },
      {
        "id": "droits-decisions",
        "title": "Data subject rights and automated decisions",
        "blocks": [
          {
            "t": "p",
            "text": "GDPR rights apply to AI processing, with practical difficulties. **Access**: provide the data processed, including that used in exchanges and logs. **Rectification**: correct an inaccurate datum at source and, when a system output is inaccurate, find a way to remedy it (correction, filter, refusal). **Erasure**: delete from datasets and logs; erasing a datum “absorbed” into a model is harder and must be anticipated from design (minimization, memorization tests, ability to retrain). **Objection**: respect the objection to processing based on legitimate interests."
          },
          {
            "t": "p",
            "text": "**Article 22** protects people against decisions based **solely** on automated processing that produce legal effects or similarly significantly affect them, except under framed exceptions (performance of a contract, law, explicit consent) with safeguards: human intervention, the possibility to express one’s view and to contest. A merely formal human oversight is not enough to leave the scope of Article 22."
          },
          {
            "t": "table",
            "head": [
              "Situation",
              "Analysis"
            ],
            "rows": [
              [
                "A model proposes a score, a recruiter decides after real review",
                "Not a solely automated decision if the human intervention is real"
              ],
              [
                "A model automatically refuses an online credit request",
                "Automated decision: Article 22 exceptions and safeguards to examine"
              ],
              [
                "A recruiter approves 98% of rankings without review",
                "Merely formal intervention: risk of being considered an automated decision"
              ]
            ]
          }
        ]
      },
      {
        "id": "securite-transferts",
        "title": "Security, transfers and articulation with the AI Act",
        "blocks": [
          {
            "t": "p",
            "text": "Article 32 requires security suited to the risk. For AI, add the specific attacks: **extraction** of memorized information, model **inversion**, prompt injection causing data leaks, dataset poisoning. **Transfers outside the Union** (model hosting, remote support) follow Chapter V of the GDPR: adequacy decision, appropriate safeguards, derogations. AI security courses give the measures; the GDPR gives the requirement to scale them to the risk and prove them."
          },
          {
            "t": "table",
            "head": [
              "Subject",
              "GDPR",
              "AI Act"
            ],
            "rows": [
              [
                "Nature of the text",
                "Regulation: personal data protection",
                "Regulation: requirements on AI systems according to risk"
              ],
              [
                "Legal basis",
                "Required (Article 6)",
                "Is not one: the AI Act does not make processing lawful"
              ],
              [
                "Data",
                "Minimization, accuracy, retention",
                "Data governance of high-risk systems (quality, bias)"
              ],
              [
                "Impact assessment",
                "DPIA (risk to individuals)",
                "Fundamental rights impact assessment for certain deployers"
              ],
              [
                "Incidents",
                "Data breach (72 hours)",
                "Serious incidents for high-risk systems (deadlines to reread)"
              ],
              [
                "Authorities",
                "Data protection authorities",
                "Market surveillance authorities and the AI Office"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Articulation rule",
            "text": "Complying with the AI Act does not exempt from the GDPR, and vice versa. The same system can fall under both: run the analyses in parallel and date the conclusions, since the AI Act timeline was changed in 2026 (Annex III high-risk postponed to 2 December 2027)."
          }
        ]
      }
    ],
    "useCases": [
      "A DPO analyses a project to train a model on customer exchanges and documents the balancing.",
      "A CISO writes the AI assistant usage policy and the approved tools list.",
      "A project manager prepares the DPIA of a candidate pre-screening system.",
      "A lawyer handles an erasure request relating to data used to retrain a model."
    ],
    "commonMistakes": [
      "Believing a **single legal basis** covers the whole chain, from training to inference.",
      "Considering **public** or **anonymized** data (by merely removing the name) free of any rule.",
      "Leaving **customer data** in non-validated assistants with no contract or rule.",
      "Settling for **formal human validation** to escape Article 22.",
      "Treating the **AI Act** as a legal basis or as a substitute for the GDPR."
    ],
    "bestPractices": [
      "Describe **each phase** of the project (dataset, training, test, inference, logs) separately.",
      "Document a **balancing** before invoking legitimate interest.",
      "Publish an **approved tools list** and usage rules for prompts.",
      "Carry out the **DPIA before deployment** and update it.",
      "Plan from design how to **answer rights** (deletion, retraining, correction)."
    ],
    "keyPoints": [
      "An AI project is a chain of processing: one legal basis per phase.",
      "A model provider is often a processor for inference and may be a controller for its own purposes.",
      "Legitimate interest requires a documented balancing.",
      "Prompts contain personal data: approved tools, filtering, retention.",
      "DPIA before deployment; Article 22 for solely automated decisions.",
      "The GDPR and the AI Act apply in parallel; the AI Act is not a legal basis."
    ]
  },
  "practice": [
    {
      "id": "aipd-simplifiee",
      "kind": "guided",
      "title": "Carrying out a simplified DPIA",
      "context": [
        {
          "t": "p",
          "text": "A 400-employee company deploys an AI tool that automatically ranks applications from CVs and cover letters, hosted by an external provider. Recruiters consult the ranking."
        }
      ],
      "steps": [
        "Describe the processing and its phases.",
        "List five risks to individuals.",
        "Propose measures and say whether Article 22 is at stake."
      ]
    },
    {
      "id": "chaine-bases-legales",
      "kind": "case",
      "title": "Choosing a legal basis per phase",
      "context": [
        {
          "t": "p",
          "text": "A support software vendor wants to train a ticket classification model from its customers’ tickets, collected to provide the service. It will also send ticket extracts to a hosted model provider."
        }
      ],
      "steps": [
        "Identify the phases and roles.",
        "Propose a legal basis or approach for each phase.",
        "State the safeguards."
      ]
    },
    {
      "id": "politique-prompts",
      "kind": "analysis",
      "title": "Writing a prompt usage policy",
      "context": [
        {
          "t": "p",
          "text": "Employees regularly paste customer emails into a free online assistant. You must fix the situation without paralysing work."
        }
      ],
      "steps": [
        "Identify the GDPR risks.",
        "Propose a five-rule usage policy.",
        "Propose evidence of implementation."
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
      "title": "Artificial intelligence: resources and recommendations",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/intelligence-artificielle"
    },
    {
      "title": "Guidelines and opinions",
      "source": "European Data Protection Board",
      "url": "https://www.edpb.europa.eu/"
    }
  ]
};
