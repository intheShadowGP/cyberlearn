import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mission-audit-acces",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Fictitious data",
      "text": "Organisation, people, addresses and logs are invented for the exercise. Only apply these actions to systems you are authorised to examine."
    },
    {
      "t": "p",
      "text": "Internal procedure PR-07, version 3: “A leaver’s accounts are disabled no later than the last day of presence. An account review is carried out every quarter and signed by the manager.”"
    },
    {
      "t": "table",
      "head": [
        "Person",
        "Departure",
        "Account disabled"
      ],
      "rows": [
        [
          "P1",
          "3 Sep",
          "3 Sep"
        ],
        [
          "P2",
          "30 Sep",
          "14 Nov"
        ],
        [
          "P3",
          "15 Oct",
          "not disabled"
        ],
        [
          "P4",
          "31 Oct",
          "31 Oct"
        ]
      ]
    },
    {
      "t": "code",
      "lang": "text",
      "code": "vpn  2026-11-02 22:14  account=p3  result=SUCCESS  source=198.51.100.77\nQ2 quarterly review: signed on 4 July\nQ3 quarterly review: no document provided",
      "caption": "Log and evidence excerpts"
    }
  ],
  "mission": {
    "constraints": [
      "Only record what the evidence establishes.",
      "No judgement on individuals.",
      "The 2 November login must be handled without waiting for the end of the audit."
    ],
    "deliverables": [
      "Three findings: criterion, evidence, gap, impact.",
      "A half-page summary for management.",
      "An action plan with owner, due date and expected evidence."
    ],
    "rubric": [
      {
        "criterion": "Each finding cites the criterion (PR-07) and the evidence.",
        "points": 30
      },
      {
        "criterion": "The post-departure login is flagged as a possible incident.",
        "points": 20
      },
      {
        "criterion": "The summary separates facts from hypotheses.",
        "points": 20
      },
      {
        "criterion": "Actions address the cause and have proof of completion.",
        "points": 20
      },
      {
        "criterion": "No claim goes beyond the sample examined.",
        "points": 10
      }
    ]
  },
  "questions": [
    {
      "id": "misa-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "au-constats"
      ],
      "prompt": "Which finding is best worded?",
      "options": [
        {
          "id": "a",
          "text": "The IT department never does its job"
        },
        {
          "id": "b",
          "text": "All the firm’s accounts are badly managed"
        },
        {
          "id": "c",
          "text": "Procedure PR-07 is probably useless"
        },
        {
          "id": "d",
          "text": "Two of four departures examined did not comply with PR-07"
        }
      ]
    },
    {
      "id": "misa-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "au-preuves"
      ],
      "prompt": "How to handle the 2 November VPN login?",
      "options": [
        {
          "id": "a",
          "text": "Alert immediately so an incident can be assessed"
        },
        {
          "id": "b",
          "text": "Add it as a minor note in the final report"
        },
        {
          "id": "c",
          "text": "Wait for the next quarterly review"
        },
        {
          "id": "d",
          "text": "Ignore it for lack of proof of intent"
        }
      ]
    },
    {
      "id": "misa-q3",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "au-preuves"
      ],
      "prompt": "With no document for the third-quarter review, it cannot be considered done."
    },
    {
      "id": "misa-q4",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "au-actions"
      ],
      "prompt": "Which corrective action best addresses the cause?",
      "options": [
        {
          "id": "a",
          "text": "Disable the two accounts and close the file"
        },
        {
          "id": "b",
          "text": "Rewrite PR-07 in a more readable font"
        },
        {
          "id": "c",
          "text": "Trigger deactivation from the HR process"
        },
        {
          "id": "d",
          "text": "Email a reminder to be more careful"
        }
      ]
    },
    {
      "id": "misa-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "au-revue"
      ],
      "prompt": "What does the management review expect from your summary?",
      "options": [
        {
          "id": "a",
          "text": "All the raw logs examined"
        },
        {
          "id": "b",
          "text": "A named list of staff at fault"
        },
        {
          "id": "c",
          "text": "A guarantee that no other gap exists"
        },
        {
          "id": "d",
          "text": "The gaps, their impact and the decisions needed"
        }
      ]
    }
  ]
};
