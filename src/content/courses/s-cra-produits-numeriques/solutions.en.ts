import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-cra-produits-numeriques",
  "practice": {
    "qualifier-produit": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Product",
            "Scope and role",
            "Point of attention"
          ],
          "rows": [
            [
              "(a) Connected camera",
              "Hardware product with digital elements: in scope; the company is the **manufacturer**",
              "Secure default configuration, updates, SBOM, notification"
            ],
            [
              "(b) Volunteer open source",
              "In principle out of scope if outside commercial activity; integration into a commercial product changes the situation",
              "Manufacturers integrating it remain responsible; steward regime depending on support"
            ],
            [
              "(c) App and cloud service",
              "The service that is part of the product and without which it does not work is a remote processing solution: in scope; **manufacturer**",
              "Remote components fall under assessment and support"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Reservation: qualification depends on facts and must be documented and dated; review it if the business model changes."
        }
      ]
    },
    "chaine-notification": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Stage",
            "Deadline"
          ],
          "rows": [
            [
              "Early warning",
              "No later than Saturday 5 pm (24 hours)"
            ],
            [
              "Notification",
              "No later than Monday 5 pm (72 hours)"
            ],
            [
              "Final report",
              "As per the text (to reread)"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Deadlines run weekends included: the organization needs an on-call rota and a ready procedure."
        },
        {
          "t": "list",
          "items": [
            "Assess **NIS2** if the manufacturer is an entity concerned, and the **GDPR** if personal data is compromised (for example video streams).",
            "Actions: provide a **mitigation** (disable the exposed service, filter), prepare a **signed fix**, **inform users** of the measures to take.",
            "Keep the **evidence**: timestamps, analyses, decisions."
          ]
        }
      ]
    },
    "sbom-triage": {
      "blocks": [
        {
          "t": "p",
          "text": "Two products **use** the vulnerable version; only one is **exposed** to the network: priority to that one, as remote exploitation is possible. The other is to be fixed in the normal cycle, after exploitability analysis."
        },
        {
          "t": "list",
          "items": [
            "Fix the exposed product: update to version 2.4.1 or later, test, publish a signed fix.",
            "Monitor for possible exploitation: if observed, trigger notification.",
            "Document the analysis for the second product and plan the fix."
          ]
        },
        {
          "t": "p",
          "text": "**Evidence**: SBOM of each version, exploitability analysis, decisions, fixes published with their date, communication to users."
        }
      ]
    }
  }
};
