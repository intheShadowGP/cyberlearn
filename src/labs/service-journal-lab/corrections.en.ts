import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "service-journal-lab",
  "questions": {
    "sjl-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "The process cannot write its database: ProtectSystem=strict makes /var/lib read-only for this service. Restart=always then restarts it forever.",
      "whyWrong": {
        "b": "A service account does not need one.",
        "c": "No network error appears.",
        "d": "It is loaded before the error."
      }
    },
    "sjl-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "StateDirectory=collecteur creates /var/lib/collecteur with the right ownership and opens it for writing, without reopening the rest of the system.",
      "whyWrong": {
        "a": "It would stay read-only, with far more privileges.",
        "b": "The whole system becomes writable again according to account rights.",
        "c": "PrivateTmp wipes it every time the service stops."
      }
    },
    "sjl-q3": {
      "type": "short",
      "accepted": [
        "1"
      ],
      "explanation": "The journal shows status=1/FAILURE: an error exit chosen by the program, not a signal."
    },
    "sjl-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Between two failures the service looks started. The counter (14 here) and the logs reveal the loop."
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
        "Cause: write refused by confinement, revealed by the first error of the cycle.",
        "Fix: StateDirectory, then `systemctl daemon-reload` and restart.",
        "Set StartLimitBurst and an alert on restart loops."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "When a protection blocks something, open exactly what is needed; do not remove the protection."
    }
  ]
};
