import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "iso-audit-lab",
  "hints": [
    "A finding rests on a verifiable fact (figure, date, document), not on an impression.",
    "Tell a repeated lack of implementation from an isolated gap to choose between major and minor.",
    "A conforming area is documented (evidence retained) but does not give rise to a gap finding."
  ],
  "questions": [
    {
      "id": "isoaud-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "au-preuves"
      ],
      "prompt": "A manager states that backups are tested every six months but provides no report. How should the auditor treat this statement?",
      "options": [
        {
          "id": "a",
          "text": "As an unproven statement, and ask for objective evidence"
        },
        {
          "id": "b",
          "text": "Accept it, as the manager knows their field"
        },
        {
          "id": "c",
          "text": "Reject it and conclude a major nonconformity without further checking"
        },
        {
          "id": "d",
          "text": "Replace it with their own estimate"
        }
      ]
    },
    {
      "id": "isoaud-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "au-constats"
      ],
      "prompt": "Which wording is a properly grounded gap finding?",
      "options": [
        {
          "id": "a",
          "text": "“3 of 15 leavers’ accounts were removed after 9 to 14 days whereas procedure PR-07 requires 24 hours”"
        },
        {
          "id": "b",
          "text": "“Leaver management is insufficient”"
        },
        {
          "id": "c",
          "text": "“The IT department is not serious”"
        },
        {
          "id": "d",
          "text": "“Everything should be reviewed”"
        }
      ]
    },
    {
      "id": "isoaud-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "au-constats"
      ],
      "prompt": "The restoration test required every six months has not taken place for eighteen months, while backups succeed every day. Which classification is the most defensible?",
      "options": [
        {
          "id": "a",
          "text": "Major nonconformity: a central requirement is repeatedly not applied and the ability to restore is not demonstrated"
        },
        {
          "id": "b",
          "text": "Conforming, because daily backups succeed"
        },
        {
          "id": "c",
          "text": "A mere observation with no follow-up"
        },
        {
          "id": "d",
          "text": "No classification possible without the auditee’s agreement"
        }
      ]
    },
    {
      "id": "isoaud-q4",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "au-preuves",
        "au-constats"
      ],
      "prompt": "Which qualities must audit evidence have?",
      "options": [
        {
          "id": "a",
          "text": "It is verifiable"
        },
        {
          "id": "b",
          "text": "It is dated and its source is identified"
        },
        {
          "id": "c",
          "text": "It is related to the audited requirement"
        },
        {
          "id": "d",
          "text": "It is chosen because it suits the auditee"
        }
      ]
    },
    {
      "id": "isoaud-q5",
      "type": "open",
      "difficulty": 3,
      "skills": [
        "au-constats",
        "au-actions"
      ],
      "prompt": "Write in 5 to 8 lines the finding for the “backups” area: criterion, evidence, gap, risk, probable cause, action and classification."
    }
  ]
};
