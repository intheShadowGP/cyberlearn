import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "e-post-quantique-migration",
  "practice": {
    "priorisation-actifs": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Rank",
            "Use",
            "Justification"
          ],
          "rows": [
            [
              "1",
              "A — medical archives",
              "Very long-term confidentiality, storage at a third party hence exposed to harvesting"
            ],
            [
              "2",
              "C — signed firmware",
              "Fifteen-year lifetime, hard updates: trust must hold for a long time"
            ],
            [
              "3",
              "D — internal messaging",
              "Short value but capturable exchanges: monitor"
            ],
            [
              "4",
              "B — short TLS certificates",
              "Frequent renewal, easier migration"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**A**: verify encryption and key exchange algorithms, assess strong symmetric (256-bit keys) and post-quantum mechanisms, require the third party’s roadmap.",
            "**C**: plan now a suitable signature mechanism (for example stateful hash-based with rigorous state management) and the ability to update the root of trust."
          ]
        },
        {
          "t": "p",
          "text": "Ranks depend on assumptions; the essential is to make them explicit and review them."
        }
      ]
    },
    "inventaire-cbom": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Sources**: code and dependency analysis, TLS configurations, certificate scan, database and backup review, network traffic, supplier documentation."
          ]
        },
        {
          "t": "table",
          "head": [
            "Field",
            "Example"
          ],
          "rows": [
            [
              "Asset and owner",
              "Payment API, platform team"
            ],
            [
              "Use",
              "TLS key exchange, token signing"
            ],
            [
              "Algorithm and parameters",
              "ECDHE, key size, protocol version"
            ],
            [
              "Library and version",
              "Library X, version Y"
            ],
            [
              "Data lifetime",
              "Seven years"
            ],
            [
              "Exposure",
              "External traffic"
            ],
            [
              "Migration plan",
              "Hybrid pilot next quarter"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Update**: feed the inventory from development pipelines and scanning tools, periodic review, designated owner."
        }
      ]
    },
    "plan-migration": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Flaw",
            "Risk",
            "Correction"
          ],
          "rows": [
            [
              "Overnight switch",
              "Outage, rollback impossible",
              "Deployment in waves, reversible"
            ],
            [
              "No pilot",
              "Unknown incompatibilities and latency",
              "Pilot with measurements"
            ],
            [
              "Immediate deletion of old algorithms",
              "Break with partners and equipment",
              "Planned retirement, documented exceptions"
            ],
            [
              "In-house implementation",
              "Implementation flaws",
              "Proven and validated libraries"
            ],
            [
              "Non-hybrid mode",
              "Security dependent on a recent algorithm",
              "Hybrid during the transition"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Hybrid mode**: if one algorithm is broken (future cryptanalysis of the recent one, quantum computer for the old one), security remains assured by the other. It costs complexity and size, which a pilot measures."
        }
      ]
    }
  }
};
