import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "api-access-log-lab",
  "hints": [
    "A 404 or a 403 delivers no data.",
    "Compare the org column with the proprietaire (owner) column on 200 responses only."
  ],
  "questions": [
    {
      "id": "apil-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "How many invoices of other organisations (PDF included) were served to u-77?",
      "options": [
        {
          "id": "a",
          "text": "Five"
        },
        {
          "id": "b",
          "text": "Seven"
        },
        {
          "id": "c",
          "text": "Two"
        },
        {
          "id": "d",
          "text": "Four"
        }
      ]
    },
    {
      "id": "apil-q2",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "The 403 on invoice 5005 proves that the ownership check works correctly on this route."
    },
    {
      "id": "apil-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "The PATCH at 10:14:41 then the export at 10:15:02 reveal which chain?",
      "options": [
        {
          "id": "a",
          "text": "Bypass of the gateway rate limit"
        },
        {
          "id": "b",
          "text": "Mass assignment of the role then administration access"
        },
        {
          "id": "c",
          "text": "Theft of a real administrator’s session cookie"
        },
        {
          "id": "d",
          "text": "Injection in the name then server code execution"
        }
      ]
    },
    {
      "id": "apil-q4",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "api-jetons"
      ],
      "prompt": "Which containment actions are appropriate now?",
      "options": [
        {
          "id": "a",
          "text": "Purge the log so as not to keep the data"
        },
        {
          "id": "b",
          "text": "Publish the invoice numbers as a warning"
        },
        {
          "id": "c",
          "text": "Revoke u-77’s tokens and suspend the account"
        },
        {
          "id": "d",
          "text": "Preserve the log and the export before any purge"
        }
      ]
    },
    {
      "id": "apil-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "api-abus"
      ],
      "prompt": "Which automated test would have caught the main flaw before release?",
      "options": [
        {
          "id": "a",
          "text": "Measure response time under heavy load"
        },
        {
          "id": "b",
          "text": "Check the TLS certificate is not expired"
        },
        {
          "id": "c",
          "text": "Check the spelling of error messages"
        },
        {
          "id": "d",
          "text": "Replay every route with another organisation’s token"
        }
      ]
    }
  ]
};
