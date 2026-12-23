import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "access-review-lab",
  "hints": [
    "A departure without deactivation creates an orphan account.",
    "Entering and approving a payment must not belong to the same person."
  ],
  "questions": [
    {
      "id": "arl-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "o-life-review"
      ],
      "prompt": "Which account belongs to someone who left?",
      "placeholder": "account"
    },
    {
      "id": "arl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "o-life-roles"
      ],
      "prompt": "Why are b.leroy’s roles a problem?",
      "options": [
        {
          "id": "a",
          "text": "MFA is missing on this account"
        },
        {
          "id": "b",
          "text": "One person can enter then approve a payment"
        },
        {
          "id": "c",
          "text": "The transfer forbids any logon to the application"
        },
        {
          "id": "d",
          "text": "The account has not been used for six months"
        }
      ]
    },
    {
      "id": "arl-q3",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "o-priv-inventaire",
        "o-pam-outils"
      ],
      "prompt": "Which findings concern privileged access?",
      "options": [
        {
          "id": "a",
          "text": "An administrator belongs to IT"
        },
        {
          "id": "b",
          "text": "A shared “admin” account is in use"
        },
        {
          "id": "c",
          "text": "Administrators have no second factor"
        },
        {
          "id": "d",
          "text": "A read role is granted in accounting"
        }
      ]
    },
    {
      "id": "arl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "o-pra-sensibles"
      ],
      "prompt": "If the manager approves the whole list without comment, the review has met its purpose."
    }
  ]
};
