import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mission-revue-api",
  "questions": {
    "misc-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Login is required, ownership is not.",
      "whyWrong": {
        "a": "`requireLogin` blocks anonymous users.",
        "b": "No deletion appears.",
        "c": "The content is only returned."
      }
    },
    "misc-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "All sent fields are copied, even forbidden ones.",
      "whyWrong": {
        "b": "The lookup already filters by owner.",
        "c": "Login is still required.",
        "d": "No command is executed."
      }
    },
    "misc-q3": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Object check and field allow-list.",
      "whyWrong": {
        "d": "It enforces nothing.",
        "a": "Has nothing to do with document permissions."
      }
    },
    "misc-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The whole object is returned: build a dedicated output."
    },
    "misc-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "The expected refusal fails if the filter disappears.",
      "whyWrong": {
        "a": "It also passes with the flaw.",
        "b": "It measures performance.",
        "c": "It tests no permission."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "Lessons"
    },
    {
      "t": "p",
      "text": "A route correct on lookup can still be wrong on write. Review each operation separately, input and output."
    }
  ],
  "model": [
    {
      "t": "list",
      "items": [
        "Finding 1 (high): read without ownership. Finding 2 (high): mass assignment. Finding 3 (medium): `internalNote` disclosed."
      ]
    },
    {
      "t": "code",
      "lang": "javascript",
      "code": "const doc = await db.documents.findOne({ id: req.params.id, ownerId: req.auth.userId });\nif (!doc) return res.status(404).end();\nconst { title, content } = req.body;\nif (title !== undefined) doc.title = String(title);\nif (content !== undefined) doc.content = String(content);\nres.json({ id: doc.id, title: doc.title, content: doc.content });",
      "caption": "Corrected excerpt"
    }
  ]
};
