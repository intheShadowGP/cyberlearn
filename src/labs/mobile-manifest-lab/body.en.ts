import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "mobile-manifest-lab",
  "hints": [
    "An exported component can be launched by another app.",
    "The main entry point must be exported; an approval screen much less so."
  ],
  "questions": [
    {
      "id": "mobl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "mob-echanges"
      ],
      "prompt": "Which exported component must be fixed first?",
      "options": [
        {
          "id": "a",
          "text": "MainActivity"
        },
        {
          "id": "b",
          "text": "ReceiptsProvider"
        },
        {
          "id": "c",
          "text": "None of the declared components"
        },
        {
          "id": "d",
          "text": "ApproveExpenseActivity"
        }
      ]
    },
    {
      "id": "mobl-q2",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "mob-donnees"
      ],
      "prompt": "Which items show an exposure of sensitive data?",
      "options": [
        {
          "id": "a",
          "text": "The refresh token written to the log"
        },
        {
          "id": "b",
          "text": "Backup allowed without restriction"
        },
        {
          "id": "c",
          "text": "The Internet access permission"
        },
        {
          "id": "d",
          "text": "The non-exported receipts provider"
        }
      ]
    },
    {
      "id": "mobl-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "mob-echanges"
      ],
      "prompt": "What does the network configuration allow someone on the same Wi-Fi?",
      "options": [
        {
          "id": "a",
          "text": "Remove permissions granted by the user"
        },
        {
          "id": "b",
          "text": "Read and alter uploads made over HTTP"
        },
        {
          "id": "c",
          "text": "Decrypt receipts already stored on the device"
        },
        {
          "id": "d",
          "text": "Install a signed update of the app"
        }
      ]
    },
    {
      "id": "mobl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "mob-revue"
      ],
      "prompt": "The READ_CONTACTS permission should be kept as a precaution even if no feature uses it."
    },
    {
      "id": "mobl-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "mob-revue"
      ],
      "prompt": "Besides removing the write, what to do with the token present in this log?",
      "options": [
        {
          "id": "a",
          "text": "Base64-encode it in the next version"
        },
        {
          "id": "b",
          "text": "Move it to the configuration file"
        },
        {
          "id": "c",
          "text": "Nothing, logs are erased on reboot"
        },
        {
          "id": "d",
          "text": "Revoke it and check who had access to the log"
        }
      ]
    }
  ]
};
