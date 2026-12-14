import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "m-risque-tiers-tprm",
  "practice": {
    "portefeuille-fournisseurs": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Third party",
            "Criticality",
            "Justification"
          ],
          "rows": [
            [
              "A — invoicing host",
              "Critical",
              "Sensitive data, major impact of an interruption, long replacement"
            ],
            [
              "C — administrator managed services",
              "Critical",
              "Administrator access: pivot possible to all systems"
            ],
            [
              "D — online project management",
              "Important",
              "Internal documents; subscription without validation: to regularize"
            ],
            [
              "B — cleaning",
              "Standard",
              "No access to systems or data"
            ],
            [
              "E — paper",
              "Standard",
              "Low impact and immediate substitutability"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**For A and C**: cross-checked questionnaire, certificate with scope (verified), audit report or test, notification, audit and exit clauses, administrator access limited, logged and reviewed, annual review.",
            "**For D**: regularization (contract, location, retention), light assessment, inventory."
          ]
        },
        {
          "t": "p",
          "text": "**Concentration**: if A and C rely on the same infrastructure host, a common failure is possible: map subcontractors, plan an exit plan and backups outside the supplier."
        }
      ]
    },
    "relecture-contrat": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Clause",
            "Shortcoming",
            "Amendment"
          ],
          "rows": [
            [
              "Reasonable time",
              "No numeric deadline",
              "Notification within a deadline compatible with your obligations"
            ],
            [
              "Audit by report only",
              "No direct control",
              "Audit and access right for you and authorities"
            ],
            [
              "Subcontractors without notice",
              "Loss of control over the chain",
              "Notice, up-to-date list, right to object"
            ],
            [
              "Storage “elsewhere”",
              "Undetermined location",
              "Specified processing locations"
            ],
            [
              "Termination with no assistance",
              "No exit strategy",
              "Migration assistance, data reversibility"
            ],
            [
              "Low liability cap",
              "Damage out of proportion with the cap",
              "Cap raised for security incidents, insurance"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**If refused**: document the residual risk and its acceptance decision by the owner, add compensating measures (encryption with controlled keys, backups outside the supplier, reinforced monitoring), and prepare an exit plan."
        }
      ]
    },
    "plan-sortie": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Triggers**: unfavourable acquisition, major incident, contract breach or non-renewal, regulatory change, unacceptable cost increase, loss of certification."
          ]
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Regularly export data in an open format, with its model.",
            "Identify the replacement service (second supplier or in-house solution).",
            "Provide the contractual transition period and assistance.",
            "Define roles: decision, migration, communication, control.",
            "Prepare verifiable deletion of data at the former supplier."
          ]
        },
        {
          "t": "p",
          "text": "**Proof**: annual data restore exercise in a test environment, report with measured time, anomalies and corrective actions."
        }
      ]
    }
  }
};
