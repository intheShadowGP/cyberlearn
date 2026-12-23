import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "report-review-lab",
  "questions": {
    "rrl-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "It names the weakness, the affected object and the condition: the reader knows what to fix.",
      "whyWrong": {
        "a": "Too vague to assign.",
        "b": "No information on the weakness.",
        "d": "Internal reference meaningless to the client."
      }
    },
    "rrl-q2": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "Personal and banking data are masked, and the demonstration gives the steps with test accounts so it can be replayed.",
      "whyWrong": {
        "b": "Needless collection of personal data.",
        "c": "The finding could no longer be reproduced."
      }
    },
    "rrl-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "A server-side ownership check treats the cause, and the negative test verifies the fix.",
      "whyWrong": {
        "b": "No precise action.",
        "c": "The direct request stays possible.",
        "d": "Guessing is harder but authorisation is still missing."
      }
    },
    "rrl-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Here an ordinary account is enough and banking data is readable: high severity is defensible if explained and if remediation is verified."
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "What you needed to see"
    },
    {
      "t": "list",
      "items": [
        "Precise title, replayable steps, minimised evidence.",
        "Stated impact: an authenticated user reads others’ invoices, including banking data.",
        "Fix and closure criterion."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "A good finding lets the reader decide, fix and verify."
    }
  ]
};
