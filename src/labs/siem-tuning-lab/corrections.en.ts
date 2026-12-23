import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "siem-tuning-lab",
  "questions": {
    "sil-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Six cases reach the per-account threshold and only one is an attack: one in six, about 17%.",
      "whyWrong": {
        "b": "That would require three real attacks out of six.",
        "c": "That is the share of false positives.",
        "d": "Exceeding the threshold does not make it an attack."
      }
    },
    "sil-q2": {
      "type": "truefalse",
      "correct": true,
      "explanation": "With two failures per account, no account reaches five. A second rule grouped by source, counting distinct accounts, is needed."
    },
    "sil-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "Requiring a success after failures from an external source keeps the successful attack and drops internal typos and scripts. Service account failures are tracked separately.",
      "whyWrong": {
        "a": "Case 3 (8 failures) disappears.",
        "b": "The attacker picks the time.",
        "d": "That is precisely the sign of a successful attack."
      }
    },
    "sil-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "A regular synthetic test event plus monitoring of each source’s volume detects broken collection or a changed format, which an absence of alerts would hide.",
      "whyWrong": {
        "a": "That does not verify detection.",
        "b": "Silence may come from a mute source.",
        "d": "Reading tests neither collection nor format."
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
        "Rule 1: failures then success, external source, high priority.",
        "Rule 2: one source targets more than N distinct accounts in 10 minutes.",
        "Service accounts: operations ticket rather than security alert, with a dated exception list."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "Measure precision and missed attacks before and after tuning, and keep replayable test cases."
    }
  ]
};
