import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-nis2-france",
  "practice": {
    "qualifier-entite": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Organization",
            "Reasoning",
            "Likely conclusion"
          ],
          "rows": [
            [
              "(a) Private hospital, 600 employees",
              "Health (Annex I); large entity",
              "**Essential** entity"
            ],
            [
              "(b) Software vendor, 40 employees, EUR 6M",
              "Digital services may fall under Annex I or II depending on the activity (ICT service management B2B, digital providers); below medium-size thresholds (fewer than 50 employees and under EUR 10M)",
              "In principle **out of scope**, except special cases in the national text or a specific role (for example a designated provider)"
            ],
            [
              "(c) Medical device maker, 300 employees",
              "Manufacture of medical devices (Annex II); large entity but Annex II sector",
              "**Important** entity"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Reservation: the final classification depends on the **transposition law** (thresholds, inclusion cases, designations). The conclusion must be dated and reviewed at each change of the text."
        }
      ]
    },
    "chronologie-notification": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Stage",
            "Deadline",
            "Note"
          ],
          "rows": [
            [
              "Early warning",
              "No later than Wednesday 9 am (24 hours)",
              "May be brief: suspected malicious act, possible cross-border impact"
            ],
            [
              "Incident notification",
              "No later than Thursday 9 am (72 hours)",
              "Initial assessment: severity, impact, indicators"
            ],
            [
              "Final report",
              "No later than one month after the incident notification",
              "Root cause, measures, impact; progress report if the incident is still ongoing"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Other obligations**: employee personal data is involved, so **assess GDPR notification** to the data protection authority (72 hours from awareness), possibly informing individuals if the risk is high; sector transport obligations depending on applicable texts."
        },
        {
          "t": "list",
          "items": [
            "An **escalation chain** and an on-call rota able to decide notification, including weekends.",
            "**Templates** for notification and an up-to-date list of recipients.",
            "**Supplier contracts** that guarantee the necessary information within compatible deadlines."
          ]
        }
      ]
    },
    "ecart-article-21": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Area",
            "State",
            "Gap",
            "Action",
            "Evidence"
          ],
          "rows": [
            [
              "Continuity (backups, recovery)",
              "Daily backups never restored",
              "Restorability not demonstrated",
              "Full restore test and recovery exercise",
              "Dated exercise report"
            ],
            [
              "Multi-factor authentication",
              "Administrators only",
              "Users and remote access not covered",
              "Extend MFA to remote access and sensitive accounts",
              "Configuration and coverage rate"
            ],
            [
              "Supply chain",
              "No notification clause",
              "Critical suppliers not bound",
              "Amendments with deadlines and audit right",
              "Signed amendments, inventory of critical suppliers"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Priorities**: (1) remote access and privileged accounts (MFA), (2) restore test, (3) amendments for critical suppliers, then update the three-year-old policy with management approval."
        }
      ]
    }
  }
};
