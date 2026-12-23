import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "access-review-lab",
  "questions": {
    "arl-q1": {
      "type": "short",
      "accepted": [
        "c.simon"
      ],
      "explanation": "c.simon left on 15 November 2025 and the account still exists: disable it, then check it has not been used since."
    },
    "arl-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "Entering and approving a payment lets one person complete it end to end: segregation of duties is broken.",
      "whyWrong": {
        "a": "It is enabled.",
        "c": "A transfer calls for a rights review, not a ban.",
        "d": "Last logon on 30 May."
      }
    },
    "arl-q3": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "The shared “admin” account prevents attributing actions to a person, and administrator accounts have no second factor.",
      "whyWrong": {
        "a": "That is expected if the role is justified.",
        "d": "That role is not privileged."
      }
    },
    "arl-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "A bulk approval proves no examination. Each access needs a decision, removals must be executed and then verified."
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
        "Disable c.simon and look for logons after departure.",
        "Remove one of b.leroy’s two roles, whether or not inherited from the transfer.",
        "Replace “admin” with named accounts, keep a sealed break-glass access, require MFA."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "A useful review produces traced removals, not just a signature."
    }
  ]
};
