import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "crisis-simulation-lab",
  "hints": [
    "A good message says what is established, what is unknown, what is being done and when you will speak again.",
    "Notification deadlines run from awareness, not from complete certainty.",
    "A useful RETEX ends with actions that have an owner and a deadline."
  ],
  "questions": [
    {
      "id": "crisim-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "cr-bascule"
      ],
      "prompt": "At the first sign of massive encryption, which first action is the most prudent?",
      "options": [
        {
          "id": "a",
          "text": "Isolate the affected systems from the network while preserving evidence"
        },
        {
          "id": "b",
          "text": "Shut everything down and reinstall immediately"
        },
        {
          "id": "c",
          "text": "Wait to see whether it spreads"
        },
        {
          "id": "d",
          "text": "Pay the ransom to buy time"
        }
      ]
    },
    {
      "id": "crisim-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "cr-cellule",
        "cr-decision"
      ],
      "prompt": "Why name a decision-maker and roles in the crisis cell?",
      "options": [
        {
          "id": "a",
          "text": "To avoid contradictory decisions and trace who decides what"
        },
        {
          "id": "b",
          "text": "To limit meetings to IT only"
        },
        {
          "id": "c",
          "text": "So that management does not have to be informed"
        },
        {
          "id": "d",
          "text": "To delay difficult decisions"
        }
      ]
    },
    {
      "id": "crisim-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "cr-comm"
      ],
      "prompt": "An executive wants to write: “No data was stolen”. What do you recommend?",
      "options": [
        {
          "id": "a",
          "text": "Do not assert what is not verified; state what is established, what is under analysis and when the next update will be"
        },
        {
          "id": "b",
          "text": "Write it to reassure"
        },
        {
          "id": "c",
          "text": "Say nothing until everything is resolved"
        },
        {
          "id": "d",
          "text": "Name a culprit to calm the teams"
        }
      ]
    },
    {
      "id": "crisim-q4",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "cr-reprise",
        "cr-rex"
      ],
      "prompt": "Which practices belong to a controlled recovery after ransomware?",
      "options": [
        {
          "id": "a",
          "text": "Restore by business priority"
        },
        {
          "id": "b",
          "text": "Use backups verified as clean"
        },
        {
          "id": "c",
          "text": "Verify eradication before reconnecting"
        },
        {
          "id": "d",
          "text": "Restart everything immediately to limit downtime"
        }
      ]
    },
    {
      "id": "crisim-q5",
      "type": "open",
      "difficulty": 3,
      "skills": [
        "cr-comm",
        "cr-rex"
      ],
      "prompt": "Write in 5 to 8 lines a crisis message for the 300 employees, on Monday at 10 am, after the ransomware was detected."
    }
  ]
};
