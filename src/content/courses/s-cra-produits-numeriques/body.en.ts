import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "s-cra-produits-numeriques",
  "lesson": {
    "intro": "For years, a connected product or software could be sold in the Union without any general cybersecurity requirement. The **Cyber Resilience Act** (Regulation (EU) 2024/2847) changes this: it imposes on **manufacturers** and other economic operators cybersecurity requirements throughout the lifecycle of products with digital elements, with CE marking as evidence of conformity. It directly affects software vendors, connected-device manufacturers and their distributors. This course gives the structure of the text, the concrete obligations and the timeline. Application and notification dates were checked in several consistent secondary sources; the text of Article 14 must be reread on the official source before writing a deadline into a procedure.",
    "sections": [
      {
        "id": "champ",
        "title": "Products and actors concerned",
        "blocks": [
          {
            "t": "p",
            "text": "The regulation applies to **products with digital elements** made available on the Union market whose intended or reasonably foreseeable use includes a direct or indirect data connection to a device or network. It covers hardware and software products as well as **remote data processing solutions** that are part of the product and without which it could not perform its functions."
          },
          {
            "t": "def",
            "term": "Product with digital elements",
            "text": "A software or hardware product and its remote data processing solutions, whose intended or reasonably foreseeable use includes a direct or indirect data connection to a device or network."
          },
          {
            "t": "table",
            "head": [
              "Role",
              "Main obligations"
            ],
            "rows": [
              [
                "**Manufacturer**",
                "Design and develop according to essential requirements, manage vulnerabilities, draw up technical documentation, assess conformity, affix CE marking, notify"
              ],
              [
                "**Importer**",
                "Place only compliant products on the market, check CE marking and documentation"
              ],
              [
                "**Distributor**",
                "Act with due care and check the presence of marking and information"
              ],
              [
                "**Open-source software steward**",
                "Lighter regime for organizations that systematically support open-source software intended for commercial use"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Exclusions**: products already covered by sector safety legislation (medical devices, vehicles, aviation, marine equipment, among others); pure online services fall rather under NIS2.",
              "**Open source**: open-source software developed or supplied outside a commercial activity is, in principle, out of scope; integration into a commercial product changes the situation.",
              "**Added components**: a manufacturer that integrates a third-party component remains responsible for its final product’s conformity."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Check the qualification",
            "text": "The boundary between product, service and non-commercial open source is not always simple. Document the retained qualification, its reasons and the date, and review it when the business model or product functions change."
          },
          {
            "t": "def",
            "term": "Manufacturer",
            "text": "Natural or legal person who develops or manufactures a product with digital elements, or has it designed, developed or manufactured, and markets it under its name or trademark."
          }
        ]
      },
      {
        "id": "calendrier",
        "title": "Application timeline",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Item",
              "Date",
              "Verification status"
            ],
            "rows": [
              [
                "Notification obligations (actively exploited vulnerabilities, severe incidents), including for products already on the market",
                "From **11 September 2026**",
                "Checked in several consistent secondary sources; official text to reread"
              ],
              [
                "Most of the other obligations (essential requirements, conformity assessment, CE marking)",
                "From **11 December 2027**",
                "Checked in several consistent secondary sources; official text to reread"
              ],
              [
                "Article 14 notification deadlines",
                "Early warning within **24 hours**, notification within **72 hours**; final report as the case may be, to reread",
                "24 and 72 hours cross-checked; text not read word for word"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Practical consequence",
            "text": "Since 11 September 2026, the obligation to notify an actively exploited vulnerability already applies, even to products placed on the market before the regulation: detection, triage and notification capability must exist before the rest of the text applies."
          }
        ]
      },
      {
        "id": "exigences",
        "title": "Essential cybersecurity requirements",
        "blocks": [
          {
            "t": "p",
            "text": "Annex I sets essential requirements: products are designed, developed and produced to ensure an **appropriate level of cybersecurity** based on the risks. They translate into verifiable engineering practices."
          },
          {
            "t": "table",
            "head": [
              "Requirement (summary)",
              "Concrete practice",
              "Evidence"
            ],
            "rows": [
              [
                "No known exploitable vulnerability when placed on the market",
                "Composition analysis, tests, fixing before delivery",
                "Analysis and test reports"
              ],
              [
                "Secure default configuration",
                "Unique or changeable passwords, unneeded services disabled",
                "List of default settings"
              ],
              [
                "Security updates",
                "Update mechanism, patches provided free of charge",
                "Procedure, release notes"
              ],
              [
                "Protection against unauthorized access",
                "Authentication, access control",
                "Specifications, tests"
              ],
              [
                "Confidentiality and integrity of data",
                "Encryption, signature, integrity checks",
                "Design, tests"
              ],
              [
                "Data minimization",
                "Process only necessary data",
                "Design analysis"
              ],
              [
                "Availability and resilience",
                "Resistance to denial-of-service attacks",
                "Load and robustness tests"
              ],
              [
                "Reduced attack surface",
                "Limited exposed interfaces",
                "Interface inventory"
              ],
              [
                "Logging and monitoring",
                "Recording relevant security events",
                "Logging policy"
              ],
              [
                "Secure data deletion and transfer",
                "Reset function, secure erasure",
                "Tested procedure"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Link with secure development",
            "text": "Secure development, dependency management and software supply chain courses provide the practices; the regulation turns them into enforceable requirements with documented evidence."
          }
        ]
      },
      {
        "id": "vulnerabilites",
        "title": "Vulnerability management, SBOM and updates",
        "blocks": [
          {
            "t": "p",
            "text": "Manufacturers must identify and document the product’s vulnerabilities and components, notably through a **software bill of materials** (SBOM) covering at least top-level dependencies in a commonly used machine-readable format; address vulnerabilities without delay, with security updates provided separately from functionality updates where technically feasible; **test the product regularly**; **publicly disclose** fixed vulnerabilities; implement a **coordinated vulnerability disclosure policy**; and provide a contact point for reports."
          },
          {
            "t": "def",
            "term": "SBOM (software bill of materials)",
            "text": "A structured, machine-readable inventory of a product’s software components and their dependencies, making it possible to quickly identify products affected by a component vulnerability."
          },
          {
            "t": "list",
            "items": [
              "**Support period**: the manufacturer determines a duration during which security updates are provided, taking the product’s expected use time into account; the text sets a minimum to check in the official version.",
              "**Free updates** for vulnerability fixes during this period.",
              "**Retention** of the technical documentation and the declaration of conformity for a period set by the regulation (to reread)."
            ]
          },
          {
            "t": "example",
            "title": "Example: a vulnerable library",
            "blocks": [
              {
                "t": "p",
                "text": "A critical vulnerability is published in a library used by a home router. Thanks to the SBOM, the team identifies the affected firmware versions in minutes, assesses exploitability, publishes a signed fix, informs users through the update and the security portal, and, if exploitation is observed, triggers the regulatory notification."
              }
            ]
          }
        ]
      },
      {
        "id": "notification",
        "title": "Notifying vulnerabilities and incidents (Article 14)",
        "blocks": [
          {
            "t": "p",
            "text": "A manufacturer notifies its **designated CSIRT** and **ENISA**, through a single reporting platform, of any **actively exploited vulnerability** in its product and any **severe incident** having an impact on the product’s security. The stages comprise an **early warning** within **24 hours** of becoming aware, a detailed **notification** within **72 hours**, then a **final report**. The manufacturer also informs affected users of the measures they can take."
          },
          {
            "t": "table",
            "head": [
              "Stage",
              "Deadline",
              "Content (summary)"
            ],
            "rows": [
              [
                "Early warning",
                "24 hours",
                "Existence of the vulnerability or incident, first elements, Member States affected"
              ],
              [
                "Notification",
                "72 hours",
                "Description, nature of exploitation, corrective and mitigation measures"
              ],
              [
                "Final report",
                "To reread in the text, depending on whether it is a vulnerability or an incident",
                "Root cause, severity, measures taken"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "One incident, several texts",
            "text": "An incident on a connected product can trigger the Cyber Resilience Act notification, NIS2’s if the manufacturer is an entity concerned, and the GDPR’s if personal data is compromised. Prepare a shared decision table, with recipients, deadlines and owners."
          }
        ]
      },
      {
        "id": "conformite",
        "title": "Conformity assessment, documentation and CE marking",
        "blocks": [
          {
            "t": "p",
            "text": "The regulation distinguishes several product categories. Most undergo an **internal assessment** by the manufacturer. **Important** products (classes I and II) and **critical** products call for more demanding procedures, possibly involving harmonised standards or a third-party body. The manufacturer draws up **technical documentation**, an **EU declaration of conformity** and affixes the **CE marking**. The lists of important and critical products and the exact procedures are to be read in the regulation and its implementing acts."
          },
          {
            "t": "table",
            "head": [
              "Category",
              "Principle"
            ],
            "rows": [
              [
                "“Default” products",
                "Internal conformity assessment by the manufacturer"
              ],
              [
                "Important products (class I)",
                "Harmonised standards or third-party assessment as the case may be"
              ],
              [
                "Important products (class II)",
                "Third-party assessment or applicable certification scheme"
              ],
              [
                "Critical products",
                "European cybersecurity certification required when the Commission imposes it"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Technical documentation**: design, risk assessment, tests, SBOM, vulnerability handling.",
              "**Cybersecurity risk assessment**: basis of every applicable requirement and its justification.",
              "**CE marking**: affixed before placing on the market; it materializes the declaration of conformity."
            ]
          }
        ]
      },
      {
        "id": "articulation",
        "title": "Penalties and articulation with other texts",
        "blocks": [
          {
            "t": "p",
            "text": "Market surveillance authorities can require corrective measures, withdrawal or recall of products and impose administrative fines. Ceilings are set by the regulation by level of breach; they must be reread in the official text before any figure is quoted, and they are ceilings, not automatic amounts."
          },
          {
            "t": "table",
            "head": [
              "Text",
              "Articulation with the Cyber Resilience Act"
            ],
            "rows": [
              [
                "**NIS2**",
                "Targets entities and their measures; the product manufacturer falls under the CRA, and an entity using products must consider their security in the supply chain"
              ],
              [
                "**AI Act**",
                "A product embedding AI may fall under both texts; the AI Act provides articulations for high-risk systems’ cybersecurity requirements"
              ],
              [
                "**Liability for defective products (Directive (EU) 2024/2853)**",
                "Software is a product: a security defect can engage the manufacturer’s liability; transposition no later than 9 December 2026"
              ],
              [
                "**GDPR**",
                "Applies in parallel; protection by design and security of processing"
              ],
              [
                "**General product safety (Regulation (EU) 2023/988)**",
                "General framework for consumer products not covered by sector legislation, applicable since 13 December 2024"
              ]
            ]
          }
        ]
      },
      {
        "id": "plan",
        "title": "Compliance plan for a manufacturer",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Inventory** products and components; qualify the role and category of each product.",
              "**Build the SBOM** and integrate it into the delivery process.",
              "**Set up** vulnerability management: contact point, disclosure policy, triage, fixes.",
              "**Prepare notification**: criteria, decision chain, on-call duty, templates, end-to-end tests (applicable from 11 September 2026).",
              "**Analyse cybersecurity risks** of each product and derive the applicable requirements.",
              "**Build the technical documentation** and declaration of conformity.",
              "**Plan the support period** and communicate it to users.",
              "**Audit** the system before placing on the market and at each major change."
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Architect’s reflex",
            "text": "Design the product to be updatable: without a secure, signed and reliable update mechanism, correction requirements cannot be met."
          }
        ]
      }
    ],
    "useCases": [
      "A product manager qualifies the category of a connected router and plans conformity assessment.",
      "A security engineer sets up the SBOM and the vulnerability triage process.",
      "A lawyer prepares the notification procedure and coordinates it with NIS2 and the GDPR.",
      "An importer checks the CE marking and documentation of a non-European supplier."
    ],
    "commonMistakes": [
      "Thinking the regulation only applies from **2027** while notification runs from **11 September 2026**.",
      "Confusing an **SBOM** with an unmaintained list of libraries.",
      "Forgetting that **integrating a third-party component** does not relieve responsibility for the final product.",
      "Setting an arbitrary **support period** unrelated to the expected use time.",
      "Neglecting the **risk assessment**, which underpins every requirement."
    ],
    "bestPractices": [
      "Generate the **SBOM automatically** at each release and keep it.",
      "Publish a **coordinated disclosure policy** and an operational contact point.",
      "Test **notification** in an exercise, including over a weekend.",
      "Provide **signed updates**, verified and quickly applicable.",
      "Date and keep the **technical documentation** and the declaration of conformity."
    ],
    "keyPoints": [
      "Regulation (EU) 2024/2847: cybersecurity requirements for products with digital elements.",
      "Notification of actively exploited vulnerabilities and severe incidents from 11 September 2026.",
      "Most other obligations from 11 December 2027.",
      "Essential requirements, SBOM, coordinated disclosure, security updates.",
      "Early warning within 24 hours and notification within 72 hours.",
      "Conformity assessment and CE marking; reinforced regime for important and critical products."
    ]
  },
  "practice": [
    {
      "id": "qualifier-produit",
      "kind": "case",
      "title": "Qualifying three products",
      "context": [
        {
          "t": "p",
          "text": "For each product, say whether it likely falls within the Cyber Resilience Act, the organization’s role and a point of attention: **(a)** a connected surveillance camera sold by a European manufacturer; **(b)** open-source software maintained by volunteers, with no commercial activity; **(c)** a mobile app supplied with a connected object, depending on a manufacturer’s cloud service."
        }
      ],
      "steps": [
        "Qualify the product and the role.",
        "State what changes depending on context elements.",
        "Indicate a key obligation."
      ]
    },
    {
      "id": "chaine-notification",
      "kind": "analysis",
      "title": "Running through a notification",
      "context": [
        {
          "t": "p",
          "text": "A camera manufacturer learns, on a Friday at 5 pm, that a firmware vulnerability is being actively exploited by a botnet. No fix exists yet."
        }
      ],
      "steps": [
        "Give the notification deadlines starting Friday 5 pm.",
        "Say which other obligations to assess.",
        "Propose three immediate actions to reduce the risk."
      ]
    },
    {
      "id": "sbom-triage",
      "kind": "guided",
      "title": "Using an SBOM to triage a vulnerability",
      "context": [
        {
          "t": "p",
          "text": "An alert announces a critical vulnerability in the “libparse” library before version 2.4.1. Your SBOM shows that version 2.3.0 is used by the firmware of two products, only one of which exposes the function concerned to the network."
        }
      ],
      "steps": [
        "Identify the affected products and those really exposed.",
        "Prioritize actions.",
        "Say which evidence to keep."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Regulation (EU) 2024/2847 (Cyber Resilience Act) — official text",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2024/2847/oj"
    },
    {
      "title": "Cyber Resilience Act",
      "source": "European Commission",
      "url": "https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act"
    },
    {
      "title": "Union Agency for Cybersecurity",
      "source": "ENISA",
      "url": "https://www.enisa.europa.eu/"
    }
  ]
};
