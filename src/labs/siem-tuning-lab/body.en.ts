import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "siem-tuning-lab",
  "hints": [
    "Precision is the share of alerts that are real attacks.",
    "Password spraying hits many accounts with few attempts each."
  ],
  "questions": [
    {
      "id": "sil-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "i-siem-noise"
      ],
      "prompt": "Over cases 1 to 5 and 7 flagged by the rule, what is its precision?",
      "options": [
        {
          "id": "a",
          "text": "About 17%: one attack for six alerts"
        },
        {
          "id": "b",
          "text": "About 50%: half the alerts are useful"
        },
        {
          "id": "c",
          "text": "About 83%: nearly all are correct"
        },
        {
          "id": "d",
          "text": "100%: each case does exceed the threshold"
        }
      ]
    },
    {
      "id": "sil-q2",
      "type": "truefalse",
      "difficulty": 3,
      "skills": [
        "i-siem-rules"
      ],
      "prompt": "The current rule does not detect the spraying of case 6."
    },
    {
      "id": "sil-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "i-siem-rules"
      ],
      "prompt": "Which change reduces noise without losing case 3?",
      "options": [
        {
          "id": "a",
          "text": "Raise the threshold to fifty failures per account"
        },
        {
          "id": "b",
          "text": "Disable the rule during office hours"
        },
        {
          "id": "c",
          "text": "Require failures then success from a source outside the network"
        },
        {
          "id": "d",
          "text": "Ignore any account that eventually logged in"
        }
      ]
    },
    {
      "id": "sil-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "i-siem-health"
      ],
      "prompt": "How do you know the rule still works in a month?",
      "options": [
        {
          "id": "a",
          "text": "Increase log retention"
        },
        {
          "id": "b",
          "text": "Treat silence as proof that all is well"
        },
        {
          "id": "c",
          "text": "Inject a test event and monitor source volumes"
        },
        {
          "id": "d",
          "text": "Re-read the rule text once a year"
        }
      ]
    }
  ]
};
