import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "report-review-lab",
  "hints": [
    "The reader must be able to reproduce without calling you.",
    "A report must not become a new leak."
  ],
  "questions": [
    {
      "id": "rrl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "h-rep-finding"
      ],
      "prompt": "Which title is the most useful?",
      "options": [
        {
          "id": "a",
          "text": "Security problem on the production server"
        },
        {
          "id": "b",
          "text": "Critical vulnerability to be fixed urgently"
        },
        {
          "id": "c",
          "text": "Reading other users’ invoices by changing the identifier"
        },
        {
          "id": "d",
          "text": "Result number three from Wednesday’s test"
        }
      ]
    },
    {
      "id": "rrl-q2",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "h-rep-structure",
        "h-rep-finding"
      ],
      "prompt": "What must change in the evidence?",
      "options": [
        {
          "id": "a",
          "text": "Mask identity and IBAN in the screenshot"
        },
        {
          "id": "b",
          "text": "Add a hundred more invoices to convince"
        },
        {
          "id": "c",
          "text": "Remove the request to disclose nothing"
        },
        {
          "id": "d",
          "text": "Describe the steps with two test accounts"
        }
      ]
    },
    {
      "id": "rrl-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "h-rep-fix"
      ],
      "prompt": "Which recommendation is actionable?",
      "options": [
        {
          "id": "a",
          "text": "Check ownership server-side and test the refusal"
        },
        {
          "id": "b",
          "text": "Strengthen application security overall"
        },
        {
          "id": "c",
          "text": "Hide the button in the web interface"
        },
        {
          "id": "d",
          "text": "Only replace numbers with random identifiers"
        }
      ]
    },
    {
      "id": "rrl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "h-rep-severity",
        "h-rep-follow"
      ],
      "prompt": "Severity must be justified by exploitation conditions and affected data, and the finding retested after the fix."
    }
  ]
};
