import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "safe-errors-lab",
  "questions": {
    "sel-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "The variable starts as true and the exception is swallowed: on failure the decision stays favourable. The default must be deny.",
      "whyWrong": {
        "a": "Stopped, it returns nothing: an exception is raised.",
        "b": "Log level has no effect.",
        "d": "The HTTP status does not make the decision."
      }
    },
    "sel-q2": {
      "type": "multi",
      "correct": [
        "b",
        "d"
      ],
      "explanation": "Passwords are never logged, and infrastructure details are not returned to the client: a correlation id is enough.",
      "whyWrong": {
        "a": "It is useful for audit.",
        "c": "It is essential."
      }
    },
    "sel-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Without neutralising control characters, input can inject a line. Structured logs avoid this confusion."
    },
    "sel-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "A timeout and bounded retries free resources; the request is denied and reported.",
      "whyWrong": {
        "a": "Connections pile up and the service fails.",
        "c": "That is the observed flaw.",
        "d": "This worsens the outage."
      }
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
        "allowed = false by default; any exception denies.",
        "Generic response with a correlation id.",
        "Structured log, no secrets, neutralised input."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "Test the failure: a check is only safe if its failure has been verified."
    }
  ]
};
