import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mission-durcissement-serveur",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Fictitious data",
      "text": "Organisation, people, addresses and logs are invented for the exercise. Only apply these actions to systems you are authorised to examine."
    },
    {
      "t": "code",
      "lang": "text",
      "code": "LISTEN 0.0.0.0:22    sshd\nLISTEN 0.0.0.0:443   nginx\nLISTEN 0.0.0.0:5432  postgres\nsshd_config : PermitRootLogin yes ; PasswordAuthentication yes\nnft list ruleset : (empty)",
      "caption": "Source 1 — Services and configuration"
    },
    {
      "t": "code",
      "lang": "text",
      "code": "-rwxrwxrwx root     root     /var/www/site/deploy.sh\n-rw-r--r-- www-data www-data /var/www/site/.env\ncron root : */10 * * * * /var/www/site/deploy.sh",
      "caption": "Source 2 — Files and tasks"
    },
    {
      "t": "p",
      "text": "Requirements: public website over HTTPS; SSH administration from network 198.51.100.0/24 only; database used only by the website, on the same machine."
    }
  ],
  "mission": {
    "constraints": [
      "You work remotely over SSH: do not lock yourself out.",
      "The website must stay available.",
      "Every change must be verifiable and reversible."
    ],
    "deliverables": [
      "The prioritised list of gaps.",
      "The order of changes with commands or settings.",
      "Positive and negative tests proving the result."
    ],
    "rubric": [
      {
        "criterion": "The root cron running a world-writable file is ranked first.",
        "points": 25
      },
      {
        "criterion": "Filtering and SSH meet requirements with no lockout risk.",
        "points": 25
      },
      {
        "criterion": "The database no longer listens on the network.",
        "points": 20
      },
      {
        "criterion": "Negative tests prove the refusals.",
        "points": 20
      },
      {
        "criterion": "Rollback is planned.",
        "points": 10
      }
    ]
  },
  "questions": [
    {
      "id": "misi-q1",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "c-perm-special"
      ],
      "prompt": "Which gap lets a compromised web account become root?",
      "options": [
        {
          "id": "a",
          "text": "Port 443 open to the whole Internet"
        },
        {
          "id": "b",
          "text": "The .env file owned by www-data"
        },
        {
          "id": "c",
          "text": "The presence of the sshd service"
        },
        {
          "id": "d",
          "text": "A world-writable script run by root"
        }
      ]
    },
    {
      "id": "misi-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-nft-safety"
      ],
      "prompt": "Before applying a default-deny input policy remotely, what to do?",
      "options": [
        {
          "id": "a",
          "text": "Allow SSH and plan an automatic rollback"
        },
        {
          "id": "b",
          "text": "Flush the table then add rules one by one"
        },
        {
          "id": "c",
          "text": "Stop sshd during the change"
        },
        {
          "id": "d",
          "text": "Reboot to start from a clean state"
        }
      ]
    },
    {
      "id": "misi-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-hardening"
      ],
      "prompt": "How to handle the database?",
      "options": [
        {
          "id": "a",
          "text": "Remove it from the server with no replacement"
        },
        {
          "id": "b",
          "text": "Make it listen locally only, and filter too"
        },
        {
          "id": "c",
          "text": "Change its port to a lesser-known number"
        },
        {
          "id": "d",
          "text": "Leave it, the password is enough"
        }
      ]
    },
    {
      "id": "misi-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "c-nft-verify"
      ],
      "prompt": "A test from a non-allowed address is needed to prove SSH filtering."
    },
    {
      "id": "misi-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-users-sudo"
      ],
      "prompt": "Which SSH setting is suitable?",
      "options": [
        {
          "id": "a",
          "text": "Root allowed with a longer password"
        },
        {
          "id": "b",
          "text": "Passwords only on another port"
        },
        {
          "id": "c",
          "text": "One account shared by all volunteers"
        },
        {
          "id": "d",
          "text": "Root disabled and key login, after checking it works"
        }
      ]
    }
  ]
};
