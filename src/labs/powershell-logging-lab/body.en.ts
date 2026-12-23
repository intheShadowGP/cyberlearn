import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "powershell-logging-lab",
  "hints": [
    "`IEX` executes a string that was received or built.",
    "Look at who runs what, and at what time."
  ],
  "questions": [
    {
      "id": "psl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "d-ps-logging"
      ],
      "prompt": "What does the 22:41:03 block do?",
      "options": [
        {
          "id": "a",
          "text": "It downloads a script and runs it in memory"
        },
        {
          "id": "b",
          "text": "It installs a patch signed by Windows Update"
        },
        {
          "id": "c",
          "text": "It sends an inventory to an internal share"
        },
        {
          "id": "d",
          "text": "It disables PowerShell logging"
        }
      ]
    },
    {
      "id": "psl-q2",
      "type": "short",
      "difficulty": 2,
      "skills": [
        "d-ps-inventory"
      ],
      "prompt": "Under which value name is persistence written in the Run key?",
      "placeholder": "name"
    },
    {
      "id": "psl-q3",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "d-ps-policy"
      ],
      "prompt": "A “Restricted” execution policy alone would certainly have prevented this attack."
    },
    {
      "id": "psl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "d-ps-safe"
      ],
      "prompt": "Which first action is the most appropriate?",
      "options": [
        {
          "id": "a",
          "text": "Run a.ps1 again to understand its effect"
        },
        {
          "id": "b",
          "text": "Isolate the workstation from the network and preserve evidence"
        },
        {
          "id": "c",
          "text": "Disable the svc-inventaire account"
        },
        {
          "id": "d",
          "text": "Clear the log to limit information leakage"
        }
      ]
    }
  ]
};
