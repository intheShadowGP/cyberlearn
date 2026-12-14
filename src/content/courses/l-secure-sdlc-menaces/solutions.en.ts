import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "l-secure-sdlc-menaces",
  "practice": {
    "modele-menaces-service": {
      "blocks": [
        {
          "t": "p",
          "text": "**Boundaries**: internet / API; API / external payment service; application network / administration console. Elements: browser (external entity), API (process), database (store), payment and messaging (external entities), console (internal entity)."
        },
        {
          "t": "table",
          "head": [
            "Letter",
            "Plausible threat"
          ],
          "rows": [
            [
              "S",
              "An attacker reuses a stolen session token"
            ],
            [
              "T",
              "Amount modified in the booking request"
            ],
            [
              "R",
              "An administrator denies cancelling a booking"
            ],
            [
              "I",
              "An API response contains another customer’s data"
            ],
            [
              "D",
              "Mass creation of bookings that blocks slots"
            ],
            [
              "E",
              "A customer calls an administration route"
            ]
          ]
        },
        {
          "t": "table",
          "head": [
            "Threat",
            "Requirement",
            "Test"
          ],
          "rows": [
            [
              "E: access to an administration route",
              "Server-side role check on every route",
              "Authorization test with a customer account"
            ],
            [
              "T: amount modified",
              "The amount is recomputed server-side",
              "Integrity test of the modified request"
            ],
            [
              "I: another customer’s data",
              "Ownership check on each object",
              "Test with two accounts and swapped identifiers"
            ]
          ]
        }
      ]
    },
    "definir-portes": {
      "blocks": [
        {
          "t": "p",
          "text": "**Critique**: the number of alerts measures noise, not risk; one critical exploitable vulnerability is more serious than ten harmless warnings; undated exceptions become permanent unowned decisions."
        },
        {
          "t": "table",
          "head": [
            "Level",
            "Rule"
          ],
          "rows": [
            [
              "Ordinary change",
              "Block on detected secret or critical exploitable vulnerability in a dependency in use; the rest as warning with a fix deadline"
            ],
            [
              "Sensitive change (authentication, payment, rights)",
              "Updated threat model, mandatory authorization tests, human security review"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "Written exception with owner, justification, compensating measures and short expiry date.",
            "Register reviewed monthly; an expired exception blocks again.",
            "Indicator: number of expired exceptions, which must tend to zero."
          ]
        }
      ]
    },
    "choisir-outils": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Risk",
            "Technique",
            "Justification"
          ],
          "rows": [
            [
              "(a) Vulnerable library",
              "SCA",
              "Inventories dependencies and their known vulnerabilities"
            ],
            [
              "(b) Internal flow without authentication",
              "Threat model review",
              "Design flaw that code matching the design does not flag"
            ],
            [
              "(c) Committed key",
              "Secrets search",
              "Detects key and token patterns in the repository"
            ],
            [
              "(d) SQL concatenation",
              "SAST (and IAST to confirm)",
              "Spots the pattern in code, links source to call"
            ],
            [
              "(e) Header missing in production",
              "DAST",
              "Observes the running application"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Uncovered**: business logic abuse (for example booking without paying) escapes tools; it is handled through the threat model, abuse cases and business tests."
        }
      ]
    }
  }
};
