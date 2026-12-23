import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "compliance-evidence-lab",
  "hints": [
    "A procedure proves intent, not execution.",
    "Look at the date and scope of each piece of evidence."
  ],
  "questions": [
    {
      "id": "cel-q1",
      "type": "single",
      "difficulty": 1,
      "skills": [
        "nm-logique"
      ],
      "prompt": "What is P1 worth for requirement E1?",
      "options": [
        {
          "id": "a",
          "text": "It proves that the four reviews of the year were carried out"
        },
        {
          "id": "b",
          "text": "It proves that all unnecessary accounts have been removed"
        },
        {
          "id": "c",
          "text": "It has no value at all because it is old"
        },
        {
          "id": "d",
          "text": "It describes the rule without proving it is carried out"
        }
      ]
    },
    {
      "id": "cel-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "nm-logique"
      ],
      "prompt": "What finding should be written for E2?",
      "options": [
        {
          "id": "a",
          "text": "Compliant, since a recent restore report is present"
        },
        {
          "id": "b",
          "text": "Non-compliant, as no restore has ever been attempted"
        },
        {
          "id": "c",
          "text": "Not applicable, since the database belongs to another team"
        },
        {
          "id": "d",
          "text": "Partial evidence: the customer database is not tested"
        }
      ]
    },
    {
      "id": "cel-q3",
      "type": "short",
      "difficulty": 2,
      "skills": [
        "nm-27001"
      ],
      "prompt": "Which requirement identifier has current and complete evidence of operation here?",
      "placeholder": "E0"
    },
    {
      "id": "cel-q4",
      "type": "short",
      "difficulty": 2,
      "skills": [
        "nm-27001"
      ],
      "prompt": "How many critical suppliers certainly lack an assessment less than a year old on 1 June 2026, according to P4? (certain minimum)",
      "placeholder": "0"
    },
    {
      "id": "cel-q5",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "nm-logique"
      ],
      "prompt": "A year alone, such as “2025”, is enough to prove the assessment is less than twelve months old."
    },
    {
      "id": "cel-q6",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "nm-27001"
      ],
      "prompt": "Which next steps are proportionate?",
      "options": [
        {
          "id": "a",
          "text": "Plan a restore test of the customer database with an owner"
        },
        {
          "id": "b",
          "text": "Request the dated review records for E1"
        },
        {
          "id": "c",
          "text": "Drop the unproven requirements from the statement without saying so"
        },
        {
          "id": "d",
          "text": "Backdate a record to close the gap"
        }
      ]
    }
  ]
};
