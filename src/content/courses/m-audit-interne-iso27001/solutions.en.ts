import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "m-audit-interne-iso27001",
  "practice": {
    "audit-documentaire": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Finding",
            "Criterion",
            "Classification"
          ],
          "rows": [
            [
              "No internal audit over the cycle",
              "Internal audits at planned intervals",
              "Major"
            ],
            [
              "Residual risks not validated by their owners",
              "Acceptance of residual risk",
              "Major or minor depending on extent"
            ],
            [
              "Secure development controls excluded without justification although the company develops",
              "Justification of exclusion in the statement of applicability",
              "Major: inconsistent with real activity"
            ],
            [
              "Policy not reviewed for three years",
              "Policy review at planned intervals or on change",
              "Minor"
            ],
            [
              "No incident recorded in two years",
              "Recording and analysis of incidents",
              "Observation: to check (real absence of incidents or defect in detection or reporting)"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Order of treatment**: (1) risk assessment and acceptance, (2) statement of applicability consistent with activity, (3) audit programme and carrying out the internal audit, (4) policy review, (5) checking incident detection and reporting. Each finding must cite the **document reference** and date."
        }
      ]
    },
    "echantillonnage": {
      "blocks": [
        {
          "t": "p",
          "text": "**Sample**: 30 grants chosen by the auditor, spread over the four sites and twelve months (for example 7 to 8 per site, at least one per quarter), with a share of highly privileged accounts. **Checks**: request date, approver, grant date, hierarchical consistency."
        },
        {
          "t": "p",
          "text": "**Finding**: Criterion: privileged rights grant procedure (prior approval). Evidence: out of 30 grants, 6 (20%) have no approval prior to granting (ticket ref. 1042, 1177, 1193, 1260, 1304, 1311; sites B and C). Gap: non-compliance with the procedure. Risk: privileged rights granted without control. Proposed action: widen the sample to tell a systemic defect from a two-site defect."
        }
      ]
    },
    "rapport-actions": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Element",
            "Proposal"
          ],
          "rows": [
            [
              "Correction",
              "Immediately carry out a restore test on critical systems and record the result"
            ],
            [
              "Root cause",
              "Workload with no dedicated time, no reminder, no designated owner, no indicator tracked"
            ],
            [
              "Corrective action",
              "Schedule two tests a year in the calendar, designate an owner, automate a restore test, track a completion indicator"
            ],
            [
              "Effectiveness check",
              "Check at six months: tests carried out on time and results recorded; sample of critical systems"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Management review**: the gap, its potential impact (inability to restore), the decision on resources, the tracking indicator and the planned closure date."
        }
      ]
    },
    "labo-constats": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "A finding without verifiable evidence is not a finding; a compliant area is reported compliant.",
            "The corrective action targets the cause and has an owner and due date."
          ]
        }
      ]
    }
  }
};
