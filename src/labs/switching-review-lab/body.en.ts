import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "switching-review-lab",
  "hints": [
    "A user port should neither negotiate a trunk nor take part in spanning tree like a switch.",
    "Count the MAC addresses learned on each port."
  ],
  "questions": [
    {
      "id": "swl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "b-l2-securite"
      ],
      "prompt": "What is the main risk on port Gi0/2?",
      "options": [
        {
          "id": "a",
          "text": "It refuses any workstation without a certificate"
        },
        {
          "id": "b",
          "text": "It encrypts frames and prevents monitoring"
        },
        {
          "id": "c",
          "text": "It offers a trunk to any machine plugged in"
        },
        {
          "id": "d",
          "text": "It stays disabled until a VLAN is chosen"
        }
      ]
    },
    {
      "id": "swl-q2",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "b-vlan"
      ],
      "prompt": "The four MAC addresses learned on Gi0/2 in VLAN 1 suggest an unplanned small switch is plugged in."
    },
    {
      "id": "swl-q3",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "b-l2-securite",
        "b-vlan"
      ],
      "prompt": "Which settings must be fixed on uplink Gi0/24?",
      "options": [
        {
          "id": "a",
          "text": "The native VLAN left at 1"
        },
        {
          "id": "b",
          "text": "The trunk mode set statically"
        },
        {
          "id": "c",
          "text": "The presence of a description"
        },
        {
          "id": "d",
          "text": "The allowed VLAN list open to all"
        }
      ]
    },
    {
      "id": "swl-q4",
      "type": "short",
      "difficulty": 2,
      "skills": [
        "b-l2-securite"
      ],
      "prompt": "Which protection on Gi0/1 disables the port if it receives a spanning tree frame? (one word)",
      "placeholder": "command"
    }
  ]
};
