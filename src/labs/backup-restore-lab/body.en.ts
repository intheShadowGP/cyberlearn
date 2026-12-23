import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "backup-restore-lab",
  "hints": [
    "A copy reachable with the compromised account is not an isolated copy.",
    "RPO is measured between the selected copy and the incident."
  ],
  "questions": [
    {
      "id": "brl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-stor-backup"
      ],
      "prompt": "Which copy gives the lowest data loss while remaining reliable?",
      "options": [
        {
          "id": "a",
          "text": "C, older than the compromise"
        },
        {
          "id": "b",
          "text": "A, the most recent available copy"
        },
        {
          "id": "c",
          "text": "B, immutable and protected by a separate key"
        },
        {
          "id": "d",
          "text": "D, taken one hour before detection"
        }
      ]
    },
    {
      "id": "brl-q2",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "k-ransom-backup"
      ],
      "prompt": "By restoring copy B, the company meets its 24-hour RPO."
    },
    {
      "id": "brl-q3",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "c-stor-restore",
        "k-ransom-backup"
      ],
      "prompt": "Which restart obstacles did the October test already announce?",
      "options": [
        {
          "id": "a",
          "text": "The download time alone exceeds the RTO"
        },
        {
          "id": "b",
          "text": "The backup key is stored on the affected NAS"
        },
        {
          "id": "c",
          "text": "The hash verification had failed"
        },
        {
          "id": "d",
          "text": "The tested copy was not immutable"
        }
      ]
    },
    {
      "id": "brl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "k-ransom-respond"
      ],
      "prompt": "What must be done before restoring?",
      "options": [
        {
          "id": "a",
          "text": "Pay the ransom to compare both methods"
        },
        {
          "id": "b",
          "text": "Contain, rotate secrets and prepare clean systems"
        },
        {
          "id": "c",
          "text": "Restore immediately over the encrypted servers"
        },
        {
          "id": "d",
          "text": "Delete the encrypted copies to free space"
        }
      ]
    }
  ]
};
