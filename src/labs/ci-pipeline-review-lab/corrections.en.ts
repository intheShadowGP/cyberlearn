import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "ci-pipeline-review-lab",
  "questions": {
    "cipl-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "The contribution’s code is checked out then run by `npm install` and `npm test`, with a secret and write rights.",
      "whyWrong": {
        "a": "An internal runner would be riskier here.",
        "b": "This is the normal order.",
        "c": "Repeated triggering is not the problem in itself."
      }
    },
    "cipl-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "The expression is substituted into the script before the shell runs it: text becomes code.",
      "whyWrong": {
        "b": "Injection could lead there thanks to permissions, but the title alone does not.",
        "c": "Encryption at rest is not involved.",
        "d": "Nothing in the step renames the repository."
      }
    },
    "cipl-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "A branch changes without notice: pin an action by the full hash of the reviewed commit."
    },
    "cipl-q4": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "Separate testing untrusted code from publishing, and reduce permissions.",
      "whyWrong": {
        "a": "Running code reads variables whatever their name.",
        "b": "A comment enforces nothing."
      }
    },
    "cipl-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Treat the secret and token as compromised, revoke, then check what may have been published.",
      "whyWrong": {
        "a": "The secret may already have leaked.",
        "b": "That erases the evidence.",
        "c": "No effect on the compromise."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "What to see"
    },
    {
      "t": "list",
      "items": [
        "`pull_request_target` combined with checking out the contribution’s code.",
        "`write-all` rights and publishing secret exposed.",
        "Injection through the title and unpinned third-party action."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Fixes",
      "text": "Use `pull_request` without secrets to test, pass untrusted values through environment variables, pin actions by hash, reduce rights, publish from a separate protected workflow."
    }
  ]
};
