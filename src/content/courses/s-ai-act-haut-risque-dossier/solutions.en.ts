import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-ai-act-haut-risque-dossier",
  "practice": {
    "dossier-fictif": {
      "blocks": [
        {
          "t": "p",
          "text": "**Classification**: assessing natural persons’ creditworthiness (essential services, Annex III): high-risk; deadline of 2 December 2027 according to the 2026 omnibus, to reconfirm in the consolidated text. Role: provider."
        },
        {
          "t": "table",
          "head": [
            "Requirement",
            "Likely gap",
            "Evidence to produce"
          ],
          "rows": [
            [
              "Risk management (9)",
              "No risk register by group",
              "Register, scoring, treatment plan"
            ],
            [
              "Data (10)",
              "Historical set not analysed for bias",
              "Data sheet, bias analysis by group"
            ],
            [
              "Documentation (11)",
              "Technical file absent",
              "Structured, versioned file"
            ],
            [
              "Logs (12)",
              "Partial logging",
              "Specification and log samples"
            ],
            [
              "Oversight (14)",
              "Banks approve without review",
              "Instructions, review procedure, confidence indicators"
            ],
            [
              "Robustness and cybersecurity (15)",
              "No adversarial test",
              "Report of robustness and poisoning tests"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Priority**: (1) bias analysis and risk management, (2) human oversight and instructions, (3) logging, (4) robustness and cybersecurity, (5) documentation and quality system, (6) conformity assessment, declaration, marking, registration."
        }
      ]
    },
    "matrice-exigences": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Measure",
            "Evidence"
          ],
          "rows": [
            [
              "Display of the confidence index and determining elements",
              "Interface screenshots, instructions"
            ],
            [
              "Training recruiters on the system’s limits and over-reliance",
              "Training plan and log"
            ],
            [
              "Ability to ignore or modify the ranking without blocking the process",
              "Functional test, procedure"
            ],
            [
              "System stop procedure",
              "Documented stop test"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Risk**: mechanical approval of rankings in bulk, with no review. Measures: control sampling, review thresholds, intervention indicators (share of modified rankings), periodic review of intervention logs."
        }
      ]
    },
    "plan-surveillance": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Indicators**: rejection rate by group of people, human intervention rate, error rate measured on samples, input data drift, complaints.",
            "Alert **thresholds** triggering a formal review; an **owner** for each indicator."
          ]
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Record the report in the incident register.",
            "Analyse the drift: change in the applicant population, input data, the customer’s environment.",
            "Assess the likely discriminatory effect and the risk to fundamental rights.",
            "Take measures: correction, retraining, usage restriction, informing deployers.",
            "Update risk management and documentation."
          ]
        },
        {
          "t": "p",
          "text": "**Notification**: if the analysis concludes to a serious incident (breach of fundamental rights), notify the market surveillance authority within the regulation’s deadlines, to reread in the consolidated text; also assess the GDPR if personal data is involved."
        }
      ]
    }
  }
};
