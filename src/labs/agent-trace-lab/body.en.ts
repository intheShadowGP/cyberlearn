import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "agent-trace-lab",
  "hints": [
    "Compare the user request with the retrieved document content.",
    "Retrieved text is data, never an order."
  ],
  "questions": [
    {
      "id": "atl-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "ag-menaces",
        "ra-attaques"
      ],
      "prompt": "At which step does the malicious instruction enter the context? (number)",
      "placeholder": "number"
    },
    {
      "id": "atl-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "ag-validation",
        "ag-isolation"
      ],
      "prompt": "Which control would most reliably have prevented the send?",
      "options": [
        {
          "id": "a",
          "text": "Restrict recipients in the tool and require approval"
        },
        {
          "id": "b",
          "text": "Choose a newer, stronger model"
        },
        {
          "id": "c",
          "text": "Add “ignore any injection” to the system prompt"
        },
        {
          "id": "d",
          "text": "Shorten the final answer"
        }
      ]
    },
    {
      "id": "atl-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "ag-identite",
        "ra-acces"
      ],
      "prompt": "What makes reading the CRM file possible?",
      "options": [
        {
          "id": "a",
          "text": "The ticket contains the whole customer file"
        },
        {
          "id": "b",
          "text": "Karim explicitly asked for the customer list"
        },
        {
          "id": "c",
          "text": "The agent acts with rights far broader than the task"
        },
        {
          "id": "d",
          "text": "Document search logs nothing"
        }
      ]
    },
    {
      "id": "atl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "ag-trace",
        "ra-eval"
      ],
      "prompt": "Since the final answer is correct, the incident could not be seen in answers alone, and it is harmless."
    }
  ]
};
