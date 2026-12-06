import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-ai-act-conformite",
  "practice": {
    "classer-systemes": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "System",
            "Classification",
            "Justification",
            "Key obligation"
          ],
          "rows": [
            [
              "(a) Drafting assistant",
              "Minimal risk",
              "No Annex III area nor interaction with the public",
              "AI literacy; GDPR if personal data"
            ],
            [
              "(b) Customer chatbot",
              "Transparency",
              "Interaction with people (Article 50)",
              "Inform that it is an AI"
            ],
            [
              "(c) Application ranking",
              "High-risk",
              "Employment (Annex III)",
              "Risk management, data, documentation, human oversight"
            ],
            [
              "(d) Sexual orientation inference",
              "Prohibited",
              "Biometric categorisation inferring sensitive characteristics (Article 5)",
              "None: the practice is prohibited"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Reservation: classification depends on real use. If assistant (a) were plugged into a selection process, it would change category."
        }
      ]
    },
    "roles-chaine": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Laboratory**: provider of a **general-purpose model** (own obligations from Article 51 onwards).",
            "**Start-up**: **provider** of the final AI system, since it places it on the market under its brand.",
            "**Bank**: **deployer** of the system."
          ]
        },
        {
          "t": "p",
          "text": "**Classification**: assessing natural persons’ creditworthiness falls under Annex III essential services: **high-risk**."
        },
        {
          "t": "list",
          "items": [
            "Start-up: risk management, data governance, technical documentation, logging, instructions, human oversight, robustness and cybersecurity, quality system, conformity assessment and CE marking.",
            "Bank: use in accordance with instructions, human oversight by competent people, keeping logs under its control, informing customers and, as applicable, a fundamental rights impact assessment."
          ]
        }
      ]
    },
    "tests-article-15": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Threat",
            "Test",
            "Evidence"
          ],
          "rows": [
            [
              "Training data poisoning",
              "Provenance checks, anomaly detection, dataset audit",
              "Audit report, source traceability"
            ],
            [
              "Adversarial examples (evasion)",
              "Adversarial tests on modified inputs",
              "Robustness report, before and after metrics"
            ],
            [
              "Model extraction or inversion",
              "Repeated-query tests, access limitation",
              "Logs, test results, rate-limiting configuration"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Evidence feeds the **technical documentation** (Article 11), the **risk management system** (Article 9) and the **robustness and cybersecurity** section (Article 15) of the file, with date, model version and owners."
        }
      ]
    }
  }
};
