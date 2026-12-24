import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mission-analyse-risques",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Fictitious data",
      "text": "Organisation, people, addresses and logs are invented for the exercise. Only apply these actions to systems you are authorised to examine."
    },
    {
      "t": "table",
      "head": [
        "Item",
        "Description"
      ],
      "rows": [
        [
          "Data",
          "Identity, reason for visit, time"
        ],
        [
          "Hosting",
          "External provider, administered through one shared account"
        ],
        [
          "Patient access",
          "Link received by text message, no expiry"
        ],
        [
          "Backup",
          "Daily, on the same account, never restored"
        ]
      ]
    },
    {
      "t": "table",
      "head": [
        "Risk source",
        "Target objective"
      ],
      "rows": [
        [
          "Cybercriminal",
          "Extortion"
        ],
        [
          "Nosy relative",
          "Learning a reason for visit"
        ]
      ]
    }
  ],
  "mission": {
    "constraints": [
      "Limited budget: at most four measures before opening.",
      "The service must remain usable by patients uncomfortable with digital tools.",
      "Health data demand particular care."
    ],
    "deliverables": [
      "Three feared events with their severity.",
      "Two complete scenarios, from source to impact.",
      "Four prioritised measures and the residual risk."
    ],
    "rubric": [
      {
        "criterion": "Feared events describe a business impact on people.",
        "points": 20
      },
      {
        "criterion": "Each scenario links source, path and consequence to the given items.",
        "points": 30
      },
      {
        "criterion": "Measures reduce an identified scenario and respect the constraints.",
        "points": 30
      },
      {
        "criterion": "Residual risk is stated and submitted to a decision.",
        "points": 20
      }
    ]
  },
  "questions": [
    {
      "id": "misr-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "m-ebp-cadrage"
      ],
      "prompt": "Which statement is a feared event?",
      "options": [
        {
          "id": "a",
          "text": "The host uses an open-source operating system"
        },
        {
          "id": "b",
          "text": "The centre sends text messages to patients"
        },
        {
          "id": "c",
          "text": "This year’s budget is limited"
        },
        {
          "id": "d",
          "text": "A third party learns a reason for visit"
        }
      ]
    },
    {
      "id": "misr-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "m-ebp-operationnel"
      ],
      "prompt": "Which item makes extortion most destructive?",
      "options": [
        {
          "id": "a",
          "text": "Backup on the same account and never restored"
        },
        {
          "id": "b",
          "text": "Appointment times visible to the patient"
        },
        {
          "id": "c",
          "text": "Sending the link to the patient’s number"
        },
        {
          "id": "d",
          "text": "Using an external provider"
        }
      ]
    },
    {
      "id": "misr-q3",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "m-ebp-traitement"
      ],
      "prompt": "Which measures act on the shared administration account?",
      "options": [
        {
          "id": "a",
          "text": "Sending the password to the whole team"
        },
        {
          "id": "b",
          "text": "Individual accounts with multi-factor authentication"
        },
        {
          "id": "c",
          "text": "Logging of administration actions"
        },
        {
          "id": "d",
          "text": "Changing the portal colour"
        }
      ]
    },
    {
      "id": "misr-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "m-ebp-traitement"
      ],
      "prompt": "After the four measures, residual risk can be considered zero."
    },
    {
      "id": "misr-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "m-ebp-pilotage"
      ],
      "prompt": "When should this analysis be reviewed?",
      "options": [
        {
          "id": "a",
          "text": "Only after a confirmed serious incident"
        },
        {
          "id": "b",
          "text": "Never, the document is final"
        },
        {
          "id": "c",
          "text": "Each time a patient books"
        },
        {
          "id": "d",
          "text": "On any major change and at a set interval"
        }
      ]
    }
  ]
};
