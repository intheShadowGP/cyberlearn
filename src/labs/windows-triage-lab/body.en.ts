import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "windows-triage-lab",
  "hints": [
    "A Prefetch file indicates execution.",
    "The zone mark indicates a downloaded origin, not an execution."
  ],
  "questions": [
    {
      "id": "wtl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "j-win-execution"
      ],
      "prompt": "Which artefact shows that facture.pdf.exe was executed?",
      "options": [
        {
          "id": "a",
          "text": "The antivirus alert raised at 08:40"
        },
        {
          "id": "b",
          "text": "The Prefetch file with a run count"
        },
        {
          "id": "c",
          "text": "The Zone.Identifier stream on the file"
        },
        {
          "id": "d",
          "text": "The MFT creation entry in Downloads"
        }
      ]
    },
    {
      "id": "wtl-q2",
      "type": "short",
      "difficulty": 2,
      "skills": [
        "j-win-logs"
      ],
      "prompt": "Which event ID reports the scheduled task?",
      "placeholder": "number"
    },
    {
      "id": "wtl-q3",
      "type": "truefalse",
      "difficulty": 3,
      "skills": [
        "j-win-conclude"
      ],
      "prompt": "These artefacts are enough to state that data was exfiltrated."
    },
    {
      "id": "wtl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "j-win-preserve",
        "j-win-timeline"
      ],
      "prompt": "What should be requested next?",
      "options": [
        {
          "id": "a",
          "text": "Proxy and DNS logs before they rotate"
        },
        {
          "id": "b",
          "text": "Deleting the task before any copy"
        },
        {
          "id": "c",
          "text": "Opening the file on the workstation to test it"
        },
        {
          "id": "d",
          "text": "An immediate reinstall without imaging"
        }
      ]
    }
  ]
};
