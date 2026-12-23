import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "service-journal-lab",
  "hints": [
    "`ProtectSystem=strict` mounts almost the whole system read-only.",
    "Look for `denied` or `Read-only`."
  ],
  "questions": [
    {
      "id": "sjl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-sys-logs"
      ],
      "prompt": "What causes the restarts?",
      "options": [
        {
          "id": "a",
          "text": "The state directory is read-only for the service"
        },
        {
          "id": "b",
          "text": "The collecteur user has no password"
        },
        {
          "id": "c",
          "text": "The network is not yet available at startup"
        },
        {
          "id": "d",
          "text": "The configuration file cannot be found"
        }
      ]
    },
    {
      "id": "sjl-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "c-sys-mac",
        "c-sys-services"
      ],
      "prompt": "Which fix best preserves confinement?",
      "options": [
        {
          "id": "a",
          "text": "Run the service with User=root"
        },
        {
          "id": "b",
          "text": "Remove the ProtectSystem directive"
        },
        {
          "id": "c",
          "text": "Write the database to /tmp"
        },
        {
          "id": "d",
          "text": "Add StateDirectory=collecteur to the unit"
        }
      ]
    },
    {
      "id": "sjl-q3",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "c-shell"
      ],
      "prompt": "What is the process exit status? (number)",
      "placeholder": "number"
    },
    {
      "id": "sjl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "c-sys-services"
      ],
      "prompt": "Restart=always can hide a failure: monitor the restart counter, not only the “active” state."
    }
  ]
};
