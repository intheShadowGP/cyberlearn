import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "e-post-quantique-migration",
  "lesson": {
    "intro": "A sufficiently powerful quantum computer could break public-key mechanisms based on factoring or the discrete logarithm (RSA, Diffie-Hellman, elliptic curves), which today protect TLS, VPNs, code signing and certificates. No availability date for such a machine is certain, but **the threat is already present for data whose confidentiality must last a long time**: an adversary can **harvest today and decrypt later**. Standardization bodies have published post-quantum algorithms, and European authorities have called for planning the transition. This course gives a **migration method**: inventory, prioritize, experiment, deploy in stages and keep the **agility** needed to change again. The state of standards and timelines evolves: it is dated and must be reread at use.",
    "sections": [
      {
        "id": "menace",
        "title": "What the quantum computer changes",
        "blocks": [
          {
            "t": "p",
            "text": "**Shor’s** algorithm would make it possible, on a large-scale fault-tolerant quantum computer, to break RSA, Diffie-Hellman and elliptic curves in polynomial time. **Grover’s** algorithm speeds up exhaustive search, which **roughly halves the security level** of symmetric encryption or a hash function: this is compensated by choosing sufficient key and digest sizes (for example AES with a 256-bit key)."
          },
          {
            "t": "table",
            "head": [
              "Family",
              "Examples",
              "Quantum effect",
              "Response"
            ],
            "rows": [
              [
                "Asymmetric: key exchange",
                "RSA, Diffie-Hellman, ECDH",
                "Broken by Shor",
                "Replace with a post-quantum key encapsulation mechanism"
              ],
              [
                "Asymmetric: signatures",
                "RSA, ECDSA, EdDSA",
                "Broken by Shor",
                "Replace with post-quantum signatures"
              ],
              [
                "Symmetric",
                "AES",
                "Weakened by Grover",
                "256-bit keys"
              ],
              [
                "Hashing",
                "SHA-256, SHA-3",
                "Weakened by Grover",
                "Sufficiently long digests"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Harvest now, decrypt later",
            "text": "Strategy of an adversary who captures and stores encrypted communications today to decrypt them once they have a sufficiently powerful quantum computer. It concerns secrets whose confidentiality must last a long time."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "What we do not know",
            "text": "The arrival date of a quantum computer able to break current cryptography is uncertain. Uncertainty does not justify waiting: migration takes years and long-lived data is already exposed."
          }
        ]
      },
      {
        "id": "inventaire",
        "title": "Cryptographic inventory",
        "blocks": [
          {
            "t": "p",
            "text": "You cannot migrate what you do not see. The **cryptographic inventory** lists where and how cryptography is used: protocols (TLS, SSH, IPsec, S/MIME), libraries, hardware (HSMs, cards, modules), certificates, code signing, encrypted storage, backups, software dependencies and suppliers. An exchange format exists for this: the **CBOM** (cryptographic bill of materials), an extension of the software bill of materials."
          },
          {
            "t": "table",
            "head": [
              "To inventory",
              "Questions"
            ],
            "rows": [
              [
                "Protocols and services",
                "Which algorithms, key sizes, negotiated versions?"
              ],
              [
                "Certificates and PKI",
                "Which authority, algorithm, lifetime?"
              ],
              [
                "Libraries and code",
                "Hard-coded cryptography, obsolete libraries?"
              ],
              [
                "Hardware (HSMs, cards, firmware)",
                "Updates possible? Hardware lifetime?"
              ],
              [
                "Data at rest and backups",
                "Algorithms, retention period, keys?"
              ],
              [
                "Suppliers and products",
                "Supplier’s post-quantum roadmap?"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Discovery**: code and dependency analysis, traffic inspection, certificate scanning, configuration review, supplier questionnaires.",
              "**Linking** to owners and business assets.",
              "**Continuous update**: the inventory is a process, not a one-off project."
            ]
          }
        ]
      },
      {
        "id": "priorisation",
        "title": "Prioritizing by risk",
        "blocks": [
          {
            "t": "p",
            "text": "Not everything is migrated at the same time. The basic reasoning compares **how long the data must remain confidential**, **the time needed for migration** and **the delay before a realistic quantum threat** (unknown: reasoning is done through prudent scenarios). Data that must stay secret for twenty years and whose migration takes five years is more urgent than a short-lived certificate."
          },
          {
            "t": "table",
            "head": [
              "Criterion",
              "Question",
              "Effect on priority"
            ],
            "rows": [
              [
                "Secret lifetime",
                "How long must it remain confidential?",
                "The longer, the more urgent"
              ],
              [
                "Exposure",
                "Can traffic or storage be captured and kept?",
                "External traffic and backups: priority"
              ],
              [
                "Business criticality",
                "What impact in case of compromise?",
                "High: increased priority"
              ],
              [
                "Migration difficulty",
                "Frozen hardware, imposed protocol, supplier dependence?",
                "Difficult: start early"
              ],
              [
                "Obligations",
                "Sector framework or official timeline?",
                "To integrate into the plan"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Distinguish confidentiality and authenticity",
            "text": "The “harvest now, decrypt later” risk mostly concerns **confidentiality** (key exchange). A signature can only be broken when the attacker has the capability, but long-lived signatures (firmware, documents, roots of trust) require anticipation."
          }
        ]
      },
      {
        "id": "mecanismes",
        "title": "Post-quantum mechanisms and state of standards",
        "blocks": [
          {
            "t": "p",
            "text": "In August 2024, NIST published three federal standards: **FIPS 203 (ML-KEM)** for key encapsulation, **FIPS 204 (ML-DSA)** and **FIPS 205 (SLH-DSA)** for signatures. An additional signature algorithm (FN-DSA) and a code-based encapsulation mechanism (HQC) are being standardized; their exact status must be verified at the date of use. NIST also published stateful hash-based signature schemes (LMS, XMSS) for uses such as firmware signing."
          },
          {
            "t": "table",
            "head": [
              "Mechanism",
              "Function",
              "Family",
              "Remark"
            ],
            "rows": [
              [
                "ML-KEM (FIPS 203)",
                "Key encapsulation",
                "Lattices",
                "Replaces classical key exchanges"
              ],
              [
                "ML-DSA (FIPS 204)",
                "Signature",
                "Lattices",
                "General use"
              ],
              [
                "SLH-DSA (FIPS 205)",
                "Signature",
                "Hash-based, stateless",
                "Prudent security assumptions, larger signatures"
              ],
              [
                "LMS / XMSS",
                "Signature",
                "Stateful hash-based",
                "Rigorous state management mandatory"
              ],
              [
                "FN-DSA, HQC",
                "Signature, encapsulation",
                "Lattices; codes",
                "Standardization in progress: status to verify"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Sizes and performance**: larger keys, signatures and exchanges, impact on protocols, latency, smart cards and embedded systems.",
              "**Novelty**: these algorithms are more recent than RSA and elliptic curves; future cryptanalysis remains possible, hence the importance of agility.",
              "**Implementation**: favour proven and validated libraries; avoid implementing yourself."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Official timelines",
            "text": "In October 2026 NIST published the final version of its transition report (NIST IR 8547): quantum-vulnerable public-key algorithms are **deprecated after 2030** (still usable, with a risk to accept) and **disallowed after 2035** under NIST standards and guidelines. Shorter deadlines apply to sensitive US federal systems. In June 2025 the European Commission published a coordinated roadmap: start the transition by the end of 2026 and protect high-risk use cases by the end of 2030. These dates must be verified before any decision."
          }
        ]
      },
      {
        "id": "migration",
        "title": "Planning the migration: hybrid, tests and rollback",
        "blocks": [
          {
            "t": "p",
            "text": "A cryptographic migration is a multi-year **programme**. The usual approach is **gradual**: experiment, deploy in **hybrid** mode (classical and post-quantum algorithms combined, so security holds if one of the two is broken), then switch."
          },
          {
            "t": "def",
            "term": "Hybrid mode",
            "text": "Simultaneous use of a classical and a post-quantum algorithm, combined so that security remains assured as long as one of the two resists. It reduces risk during the transition, at the price of added complexity and size."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Frame**: scope, sponsor, governance, budget, time window.",
              "**Inventory and prioritize** (previous sections).",
              "**Experiment** on a pilot scope: performance, interoperability, equipment compatibility.",
              "**Deploy in hybrid** for exposed key exchanges, with monitoring and rollback.",
              "**Update** PKIs, code signing, firmware, HSMs and suppliers.",
              "**Retire** vulnerable algorithms according to a timeline, with documented exceptions.",
              "**Verify** through tests and audits, track indicators."
            ]
          },
          {
            "t": "table",
            "head": [
              "Migration risk",
              "Measure"
            ],
            "rows": [
              [
                "Incompatibility with equipment or partners",
                "Pilot, interoperability tests, negotiation"
              ],
              [
                "Impact on performance and latency",
                "Measurements, sizing, optimization"
              ],
              [
                "Frozen hardware that cannot be updated",
                "Replacement plan, segmentation, lifetime"
              ],
              [
                "Faulty implementations",
                "Proven libraries, tests, watch"
              ],
              [
                "Supplier dependence",
                "Contractual requirements, roadmap, alternatives"
              ],
              [
                "Rollback impossible",
                "Gradual deployment, reversible switch"
              ]
            ]
          },
          {
            "t": "example",
            "title": "Example: a corporate VPN",
            "blocks": [
              {
                "t": "p",
                "text": "A fictional company inventories its remote access and identifies a VPN that carries data that must remain confidential for fifteen years. High priority. It tests hybrid key exchange on one site as a pilot, measures latency and throughput, checks interoperability with the client, deploys in waves with the possibility of returning to classical mode, then updates the PKI and gateways. It records exceptions for a site whose hardware cannot be updated and plans its replacement."
              }
            ]
          }
        ]
      },
      {
        "id": "agilite",
        "title": "Cryptographic agility and governance",
        "blocks": [
          {
            "t": "p",
            "text": "**Crypto-agility** is the ability to change algorithm, parameter or library **without heavy rework**. History (MD5, SHA-1, SSL, RC4) shows that algorithms are retired; the post-quantum transition will not be the last."
          },
          {
            "t": "list",
            "items": [
              "**Abstraction**: call cryptography through interfaces, not hard-coded choices.",
              "**Configuration**: algorithms and parameters modifiable without recompiling.",
              "**Living inventory** (CBOM) fed into development pipelines.",
              "**Short certificate lifetimes** and automated key rotation.",
              "**Supplier requirements**: roadmap, updates, support of new algorithms.",
              "**Standards watch**: an owner follows changes (NIST, ANSSI, ENISA, European Commission).",
              "**Governance**: cryptographic policy, approved exceptions, indicators, management review."
            ]
          },
          {
            "t": "table",
            "head": [
              "Indicator",
              "What it measures"
            ],
            "rows": [
              [
                "Share of assets inventoried",
                "Cryptographic visibility"
              ],
              [
                "Share of exposed exchanges in hybrid or post-quantum",
                "Progress of long-term data protection"
              ],
              [
                "Number of dependencies with hard-coded cryptography",
                "Agility debt"
              ],
              [
                "Share of critical suppliers with a roadmap",
                "Chain control"
              ],
              [
                "Open exceptions and deadlines",
                "Accepted residual risk"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Do not improvise",
            "text": "Do not invent your own algorithm and do not implement a post-quantum mechanism yourself. Use proven libraries, follow the recommendations of reference bodies and test."
          }
        ]
      },
      {
        "id": "exemple-inventaire",
        "title": "Example: a useful inventory line",
        "blocks": [
          {
            "t": "p",
            "text": "A line is not just “RSA 2048”. It states where the algorithm is used, to protect what, how long the data must stay secret, who maintains the component and how it can be changed. A flow of medical archives kept for decades comes before a session token valid for one hour."
          },
          {"t":"p","text":"Add the planned review date: an inventory left unchanged quickly becomes wrong."},
          {"t":"p","text":"An incomplete line is better than a missing one, provided what is missing is flagged."}
        ]
      }
    ],
    "useCases": [
      "A security architect conducts the cryptographic inventory of an information system and formalizes it as a CBOM.",
      "A CISO prioritizes assets by secret lifetime and obtains a multi-year budget.",
      "An infrastructure team pilots hybrid key exchange on a VPN and measures the impact.",
      "A purchasing manager adds post-quantum requirements to supplier contracts."
    ],
    "commonMistakes": [
      "Waiting for a **certain date** of the quantum computer’s arrival to start.",
      "Forgetting that the “**harvest now, decrypt later**” risk concerns long-term confidentiality.",
      "Migrating without an **inventory**: hard-coded cryptography and forgotten dependencies.",
      "Neglecting **performance** and **interoperability** (key and signature sizes).",
      "Assuming a **new algorithm** is final and not planning for agility."
    ],
    "bestPractices": [
      "Inventory continuously (CBOM) and link each use to an owner.",
      "Prioritize by secret lifetime, exposure and migration difficulty.",
      "Experiment in a pilot, deploy in hybrid in waves, plan rollback.",
      "Use proven libraries and standardized algorithms.",
      "Design for agility and follow official timelines, dated and verified."
    ],
    "keyPoints": [
      "Shor threatens RSA, Diffie-Hellman and elliptic curves; Grover weakens symmetric and hashing, which 256-bit keys compensate.",
      "The “harvest now, decrypt later” risk justifies acting before the machine arrives.",
      "Cryptographic inventory (CBOM) then prioritization by lifetime, exposure and difficulty.",
      "NIST 2024 standards: ML-KEM, ML-DSA, SLH-DSA; others in progress, status to verify.",
      "Gradual, hybrid, tested, reversible migration; several years.",
      "Cryptographic agility allows changing again; official timelines to reread."
    ]
  },
  "practice": [
    {
      "id": "priorisation-actifs",
      "kind": "case",
      "title": "Prioritizing cryptographic uses",
      "context": [
        {
          "t": "p",
          "text": "Fictional company: (A) encrypted medical archives to keep for thirty years, backed up at a third party; (B) TLS certificates of the public site renewed every 90 days; (C) signed firmware of industrial sensors, deployed for fifteen years, updates difficult; (D) internal messaging whose content loses its value within a year."
        }
      ],
      "steps": [
        "Rank the four uses by priority.",
        "Justify each rank.",
        "Propose a first action for the two highest priorities."
      ]
    },
    {
      "id": "inventaire-cbom",
      "kind": "guided",
      "title": "Building a first cryptographic inventory",
      "context": [
        {
          "t": "p",
          "text": "You must inventory the cryptography of a fictional web application: server, API, database, backups, certificates, dependencies and suppliers."
        }
      ],
      "steps": [
        "List the information sources.",
        "Describe the fields of an inventory record.",
        "State how to keep the inventory up to date."
      ]
    },
    {
      "id": "plan-migration",
      "kind": "analysis",
      "title": "Critiquing a migration plan",
      "context": [
        {
          "t": "p",
          "text": "A plan proposes: “replace all key exchanges overnight with a non-hybrid post-quantum mechanism, with no pilot, immediately deleting old algorithms, and write our own implementation to save time”."
        }
      ],
      "steps": [
        "Identify the risks.",
        "Propose a corrected plan.",
        "Justify hybrid mode."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Post-quantum cryptography standardization project",
      "source": "NIST",
      "url": "https://csrc.nist.gov/projects/post-quantum-cryptography"
    },
    {
      "title": "National Cybersecurity Agency of France — publications",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/"
    },
    {
      "title": "Coordinated roadmap for the transition to post-quantum cryptography",
      "source": "European Commission",
      "url": "https://digital-strategy.ec.europa.eu/"
    }
  ]
};
