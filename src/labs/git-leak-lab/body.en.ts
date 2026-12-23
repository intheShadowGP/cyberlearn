import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "git-leak-lab",
  "hints": [
    "A deletion commit does not erase the previous one.",
    "Ask yourself who may already have copied the repository."
  ],
  "questions": [
    {
      "id": "gll-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "g-git-history"
      ],
      "prompt": "Which commit introduced the token? (short id)",
      "placeholder": "abc1234"
    },
    {
      "id": "gll-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "g-git-secrets"
      ],
      "prompt": "What is the first action?",
      "options": [
        {
          "id": "a",
          "text": "Add config.env to .gitignore"
        },
        {
          "id": "b",
          "text": "Revoke the token and issue a new one"
        },
        {
          "id": "c",
          "text": "Rewrite history and keep the same token"
        },
        {
          "id": "d",
          "text": "Make the repository private and keep the token"
        }
      ]
    },
    {
      "id": "gll-q3",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "g-git-secrets",
        "g-git-branch"
      ],
      "prompt": "Which measures prevent a repeat?",
      "options": [
        {
          "id": "a",
          "text": "Longer and more detailed commit messages"
        },
        {
          "id": "b",
          "text": "Commits grouped once a week"
        },
        {
          "id": "c",
          "text": "Secret scanning before pushing to the server"
        },
        {
          "id": "d",
          "text": "Secrets supplied at runtime, outside the repository"
        }
      ]
    },
    {
      "id": "gll-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "g-git-access"
      ],
      "prompt": "API usage logs should be examined from the date of the faulty commit."
    }
  ]
};
