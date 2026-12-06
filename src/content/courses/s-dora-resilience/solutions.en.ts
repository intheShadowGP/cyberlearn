import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-dora-resilience",
  "practice": {
    "registre-prestataires": {
      "blocks": [
        {
          "t": "p",
          "text": "**(a)** and **(b)** are ICT services; **(c)** is not: a cleaning service is not a digital service."
        },
        {
          "t": "list",
          "items": [
            "Identity of the provider and its significant subcontractors.",
            "Services provided and functions supported.",
            "Processing and storage locations of data.",
            "Contract dates and duration, termination conditions.",
            "Indication whether the supported function is critical or important."
          ]
        },
        {
          "t": "p",
          "text": "The transaction engine and probably anti-fraud support **critical or important functions**: reinforced clauses (audit, notification, assistance), tests and a documented **exit plan**."
        }
      ]
    },
    "classer-incident": {
      "blocks": [
        {
          "t": "p",
          "text": "Criteria: share of transactions affected (15%), duration (3 hours), criticality of the service (payments): the incident is **probably major**; the final decision uses the delegated acts’ thresholds, to be reread."
        },
        {
          "t": "list",
          "items": [
            "Notification to the competent authority following the stages and deadlines of the text in force.",
            "Informing the clients concerned if their financial interests are affected.",
            "GDPR notification only if personal data is compromised (not the case here).",
            "Informing the provider and exercising its contractual notification obligations."
          ]
        },
        {
          "t": "p",
          "text": "**Evidence**: detection timestamps, criteria applied, decisions, communications, root-cause report and corrective actions."
        }
      ]
    },
    "lecture-contrat": {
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
              "Audit by report only",
              "No audit right or direct access",
              "Audit and access rights for the entity and the authority"
            ],
            [
              "“Reasonable” notification",
              "No defined deadline",
              "A numeric deadline compatible with the entity’s obligations"
            ],
            [
              "Sub-processors without notice",
              "Loss of control over the chain",
              "Notice, up-to-date list and right to object"
            ],
            [
              "Storage “or elsewhere”",
              "Undetermined location",
              "Specified processing locations"
            ],
            [
              "Termination without help",
              "No exit strategy",
              "Migration assistance, data reversibility"
            ]
          ]
        },
        {
          "t": "p",
          "text": "In the **register**: provider, subcontractors, locations, supported function, contract dates and criticality indicator."
        }
      ]
    }
  }
};
