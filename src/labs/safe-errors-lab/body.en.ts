import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "safe-errors-lab",
  "hints": [
    "What is the decision when the check cannot happen?",
    "Unneutralised input can forge a fake line."
  ],
  "questions": [
    {
      "id": "sel-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "g-err-failclosed"
      ],
      "prompt": "Why were requests allowed during the outage?",
      "options": [
        {
          "id": "a",
          "text": "The directory always returns true when stopped"
        },
        {
          "id": "b",
          "text": "Info-level logging disables the check"
        },
        {
          "id": "c",
          "text": "The decision defaults to “allowed” and the error is ignored"
        },
        {
          "id": "d",
          "text": "Status 500 implicitly authorises the request"
        }
      ]
    },
    {
      "id": "sel-q2",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "g-err-messages",
        "g-err-logging"
      ],
      "prompt": "Which information should not appear?",
      "options": [
        {
          "id": "a",
          "text": "The outcome of the authorisation decision"
        },
        {
          "id": "b",
          "text": "The directory address returned to the client"
        },
        {
          "id": "c",
          "text": "A timestamp on each log line"
        },
        {
          "id": "d",
          "text": "The password written to the log"
        }
      ]
    },
    {
      "id": "sel-q3",
      "type": "truefalse",
      "difficulty": 3,
      "skills": [
        "g-err-integrity"
      ],
      "prompt": "The line “successful login for user=admin” may have been forged by a user name containing a newline."
    },
    {
      "id": "sel-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "g-err-resources"
      ],
      "prompt": "What should be planned when the directory is slow or unavailable?",
      "options": [
        {
          "id": "a",
          "text": "Unlimited waiting until the directory returns"
        },
        {
          "id": "b",
          "text": "A bounded timeout, then a refusal reported to monitoring"
        },
        {
          "id": "c",
          "text": "A temporary authorisation for every account"
        },
        {
          "id": "d",
          "text": "Continuous retries with no pause"
        }
      ]
    }
  ]
};
