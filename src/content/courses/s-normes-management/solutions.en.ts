import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-normes-management",
  "practice": {
    "declaration-applicabilite": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Control",
            "Decision",
            "Justification",
            "Evidence"
          ],
          "rows": [
            [
              "Physical access to data centres",
              "Applicable by delegation",
              "The host operates the centres; the company checks its guarantees",
              "Host attestations and reports, contract clauses"
            ],
            [
              "Secure development",
              "Applicable",
              "In-house development of the product",
              "Development policy, code reviews, security tests"
            ],
            [
              "Information backup",
              "Applicable",
              "Loss of customer data would have a critical impact",
              "Backup policy, backup logs, restore tests"
            ]
          ]
        },
        {
          "t": "p",
          "text": "The physical control is **not excluded**: it is covered through supplier management. Excluding without explaining would be a nonconformity; you must show how the risk is controlled through the contract and the evidence obtained."
        },
        {
          "t": "p",
          "text": "The residual risk justifying backup: loss or corruption of production data (failure, error, ransomware). Without a restore test, the control is not demonstrated."
        }
      ]
    },
    "bia-continuite": {
      "blocks": [
        {
          "t": "p",
          "text": "**Target RTO**: at most 4 hours. **Target RPO**: at most 15 minutes."
        },
        {
          "t": "p",
          "text": "**Gap**: a nightly backup implies an RPO of about 24 hours, far above 15 minutes. The real RTO must be measured through a restore exercise."
        },
        {
          "t": "list",
          "items": [
            "Continuous **replication** of the database and transaction logs to hold an RPO of a few minutes.",
            "A documented **failover exercise**, measuring the real recovery time."
          ]
        },
        {
          "t": "p",
          "text": "**Evidence**: dated exercise report with measured times, anomalies and corrective actions; this is what an ISO 22301 auditor will examine."
        }
      ]
    },
    "lire-certificat": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Scope**: the certificate covers a data centre activity in Lyon, not the application nor the Paris hosting.",
            "**Edition of the standard** and **validity dates**.",
            "**Certification body** and its accreditation.",
            "The associated **statement of applicability**."
          ]
        },
        {
          "t": "p",
          "text": "The certificate is **not enough**: it does not cover the service that will process your data. A certificate on a neighbouring scope proves nothing about the scope actually used."
        },
        {
          "t": "list",
          "items": [
            "A certificate or report covering the application and its hosting.",
            "For health data: check whether hosting falls under the HDS framework (dedicated course).",
            "GDPR processing contract, security audits or questionnaires, test results."
          ]
        }
      ]
    },
    "labo-compliance-evidence": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Separate intent, execution and scope for each requirement.",
            "No conclusion goes beyond the available evidence."
          ]
        }
      ]
    }
  }
};
