import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mission-revue-api",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Fictitious data",
      "text": "Organisation, people, addresses and logs are invented for the exercise. Only apply these actions to systems you are authorised to examine."
    },
    {
      "t": "code",
      "lang": "javascript",
      "code": "app.get(\"/v1/documents/:id\", requireLogin, async (req, res) => {\n  const doc = await db.documents.findOne({ id: req.params.id });\n  res.json(doc);\n});",
      "caption": "Read route"
    },
    {
      "t": "code",
      "lang": "javascript",
      "code": "app.patch(\"/v1/documents/:id\", requireLogin, async (req, res) => {\n  const doc = await db.documents.findOne({ id: req.params.id, ownerId: req.auth.userId });\n  if (!doc) return res.status(404).end();\n  Object.assign(doc, req.body);\n  await db.documents.save(doc);\n  res.json(doc);\n});",
      "caption": "Update route"
    },
    {
      "t": "table",
      "head": [
        "Document field",
        "Writable by owner"
      ],
      "rows": [
        [
          "title, content",
          "yes"
        ],
        [
          "ownerId, status, internalNote",
          "no (internalNote never visible)"
        ]
      ]
    }
  ],
  "mission": {
    "constraints": [
      "Do not propose rewriting the whole service.",
      "Each finding must be verifiable by a test."
    ],
    "deliverables": [
      "Findings with impact and severity.",
      "Corrected code of both routes.",
      "Tests that fail before and pass after."
    ],
    "rubric": [
      {
        "criterion": "The read without ownership check is identified and fixed.",
        "points": 30
      },
      {
        "criterion": "Update accepts only a list of fields.",
        "points": 30
      },
      {
        "criterion": "`internalNote` is never returned.",
        "points": 20
      },
      {
        "criterion": "Two-user tests are written.",
        "points": 20
      }
    ]
  },
  "questions": [
    {
      "id": "misc-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "Which flaw affects the read route?",
      "options": [
        {
          "id": "a",
          "text": "An anonymous visitor reads any document"
        },
        {
          "id": "b",
          "text": "The route deletes the document after reading"
        },
        {
          "id": "c",
          "text": "The server executes the document content"
        },
        {
          "id": "d",
          "text": "Any logged-in user reads any document"
        }
      ]
    },
    {
      "id": "misc-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "What does `Object.assign(doc, req.body)` allow?",
      "options": [
        {
          "id": "a",
          "text": "Changing the document owner or status"
        },
        {
          "id": "b",
          "text": "Reading others’ documents without changing them"
        },
        {
          "id": "c",
          "text": "Bypassing the login requirement"
        },
        {
          "id": "d",
          "text": "Injecting a system command"
        }
      ]
    },
    {
      "id": "misc-q3",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "Which fixes are needed?",
      "options": [
        {
          "id": "a",
          "text": "Raise the maximum request size"
        },
        {
          "id": "b",
          "text": "Filter the read by owner"
        },
        {
          "id": "c",
          "text": "Copy only title and content"
        },
        {
          "id": "d",
          "text": "Add a comment in the code"
        }
      ]
    },
    {
      "id": "misc-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "The update route also returns `internalNote`, which must be excluded from the response."
    },
    {
      "id": "misc-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "api-inventaire"
      ],
      "prompt": "Which test durably protects against the read flaw?",
      "options": [
        {
          "id": "a",
          "text": "User A reads their document and gets 200"
        },
        {
          "id": "b",
          "text": "The route answers in under a second"
        },
        {
          "id": "c",
          "text": "The server starts without error"
        },
        {
          "id": "d",
          "text": "User B requests A’s document and gets 404"
        }
      ]
    }
  ]
};
