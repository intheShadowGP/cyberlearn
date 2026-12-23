import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "certificate-inventory-lab",
  "hints": [
    "The requested name must appear in the subject alternative names (SAN).",
    "An exposed key is not fixed by waiting for expiry."
  ],
  "questions": [
    {
      "id": "cil-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "e-cert-expiry"
      ],
      "prompt": "Which certificate has already expired? (id number)",
      "placeholder": "number"
    },
    {
      "id": "cil-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "e-cert-revoke"
      ],
      "prompt": "What should be done about certificate 4?",
      "options": [
        {
          "id": "a",
          "text": "Revoke and reissue with a new key"
        },
        {
          "id": "b",
          "text": "Delete the backup and change nothing"
        },
        {
          "id": "c",
          "text": "Wait for the November expiry"
        },
        {
          "id": "d",
          "text": "Renew the certificate with the same key"
        }
      ]
    },
    {
      "id": "cil-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "e-cert-anatomy"
      ],
      "prompt": "Why do browsers reject intranet.corp.example?",
      "options": [
        {
          "id": "a",
          "text": "The requested name is not in the SAN"
        },
        {
          "id": "b",
          "text": "Renewal is still manual"
        },
        {
          "id": "c",
          "text": "An internal authority is never accepted"
        },
        {
          "id": "d",
          "text": "The certificate is past its end date"
        }
      ]
    },
    {
      "id": "cil-q4",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "e-cert-acme",
        "e-cert-expiry"
      ],
      "prompt": "Which lasting measures reduce expiry outages?",
      "options": [
        {
          "id": "a",
          "text": "Alert based on the certificate actually served"
        },
        {
          "id": "b",
          "text": "Automate renewal where possible"
        },
        {
          "id": "c",
          "text": "Issue certificates valid for ten years"
        },
        {
          "id": "d",
          "text": "Share one key across all services"
        }
      ]
    }
  ]
};
