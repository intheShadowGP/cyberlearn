import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "git-leak-lab",
  "questions": {
    "gll-q1": {
      "type": "short",
      "accepted": [
        "41be770"
      ],
      "explanation": "41be770 adds the line; 9f3c2a1 removes it but the old content stays reachable through history."
    },
    "gll-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "Only revocation makes every existing copy harmless. History rewriting comes afterwards and does not reach them.",
      "whyWrong": {
        "a": "It only affects future untracked files.",
        "c": "Clones and forks keep a valid secret.",
        "d": "The token may already have been copied."
      }
    },
    "gll-q3": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "A secret check before pushing blocks the leak at the source, and secrets supplied at runtime no longer need to be in the repository.",
      "whyWrong": {
        "a": "A message does not stop sensitive content.",
        "b": "The secret would still be pushed."
      }
    },
    "gll-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Exposure starts at the first push; check that no third party used the token."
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
        "Revoke, check usage, then clean history if needed.",
        "Add .gitignore and a configuration template without values.",
        "Enable secret scanning on workstations and on the server."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "Any pushed secret is considered compromised."
    }
  ]
};
