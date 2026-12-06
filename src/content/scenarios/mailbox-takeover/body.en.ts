import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mailbox-takeover",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Fictional data",
      "text": "Organization, accounts, addresses and timestamps are invented for the exercise. The IP addresses belong to the ranges reserved for documentation; domain names use reserved suffixes."
    },
    {
      "t": "p",
      "text": "Wednesday, 9 a.m. “Lanvier” customers received fraudulent billing emails from `c.moreau`’s mailbox; she says she sent nothing. **The answers are in the three sources or can be deduced from them.**"
    },
    {
      "t": "h",
      "text": "Source 1 — Email received by c.moreau the day before (extract)"
    },
    {
      "t": "table",
      "head": [
        "Field",
        "Value"
      ],
      "rows": [
        [
          "Time received",
          "Tuesday 16:38"
        ],
        [
          "Displayed sender",
          "“Document sharing service”"
        ],
        [
          "Subject",
          "Shared document: purchase order to validate"
        ],
        [
          "Button link",
          "`https://docs-partage.example.invalid/connexion`"
        ],
        [
          "Page opened by the link",
          "Sign-in page identical to the mail service’s one"
        ]
      ]
    },
    {
      "t": "h",
      "text": "Source 2 — Sign-in and administration log of c.moreau"
    },
    {
      "t": "code",
      "lang": "text",
      "caption": "Time · source address · application · event · detail",
      "code": "Tue 16:40  203.0.113.10   Webmail    Sign-in        password OK, MFA by notification: approved (usual workstation)\nTue 16:52  192.0.2.55     Webmail    Sign-in        password not requested, MFA satisfied by session token (never-seen workstation)\nTue 17:03  192.0.2.55     Directory  Consent        application “Document reader”: read and write mail, offline access\nTue 17:10  192.0.2.55     Webmail    Rule created   see source 3\nWed 08:30  192.0.2.55     Webmail    Send           214 messages sent in 20 minutes"
    },
    {
      "t": "h",
      "text": "Source 3 — Rules and settings of the c.moreau mailbox"
    },
    {
      "t": "table",
      "head": [
        "Rule",
        "Condition",
        "Action"
      ],
      "rows": [
        [
          "“Archive”",
          "Subject contains “invoice” or “transfer”",
          "Move to the “RSS Feeds” folder and mark as read"
        ],
        [
          "“Copy”",
          "All received messages",
          "Forward to `collecte@example.invalid`"
        ]
      ]
    }
  ],
  "questions": [
    {
      "id": "sc-mbt-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "o-pra-incident"
      ],
      "prompt": "According to source 1, what is the domain name of the link in the previous day’s email?",
      "placeholder": "e.g. a domain name"
    },
    {
      "id": "sc-mbt-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "o-mfa",
        "o-sessions"
      ],
      "prompt": "At 16:52, the sign-in from a never-seen address succeeded without a password and with MFA “satisfied”. How can this be explained?",
      "options": [
        {
          "id": "a",
          "text": "c.moreau’s password was too short and was guessed by brute force"
        },
        {
          "id": "b",
          "text": "The source address actually belongs to the organization’s network"
        },
        {
          "id": "c",
          "text": "The attacker stole the session token issued after the victim validated the MFA, through a fake page relaying the sign-in"
        },
        {
          "id": "d",
          "text": "MFA had been disabled on c.moreau’s account for several weeks"
        }
      ]
    },
    {
      "id": "sc-mbt-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "o-oauth"
      ],
      "prompt": "At 17:03, consent is granted to the “Document reader” application (read, write, offline access). What is the consequence?",
      "options": [
        {
          "id": "a",
          "text": "It replaces c.moreau’s MFA with stronger authentication"
        },
        {
          "id": "b",
          "text": "It can only act during c.moreau’s open session, then loses all access"
        },
        {
          "id": "c",
          "text": "It only grants the right to read c.moreau’s public profile"
        },
        {
          "id": "d",
          "text": "It obtains durable delegated access (refresh token) that persists even after a password change"
        }
      ]
    },
    {
      "id": "sc-mbt-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "o-pra-incident"
      ],
      "prompt": "To cut the attacker’s access, it is enough to reset c.moreau’s password."
    },
    {
      "id": "sc-mbt-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "o-pra-incident"
      ],
      "prompt": "What is the purpose of the two rules in source 3?",
      "options": [
        {
          "id": "a",
          "text": "Reducing the mailbox size by deleting old messages"
        },
        {
          "id": "b",
          "text": "Hiding customers’ replies from the victim and copying her exchanges to prepare a transfer fraud"
        },
        {
          "id": "c",
          "text": "Automatically sorting invoices into a folder to make the accountant’s work easier"
        },
        {
          "id": "d",
          "text": "Blocking the spam received by the accountant"
        }
      ]
    },
    {
      "id": "sc-mbt-q6",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "o-pra-incident"
      ],
      "prompt": "Which remediation measures are appropriate? (several answers)",
      "options": [
        {
          "id": "a",
          "text": "Disable c.moreau’s MFA so she can sign in again more easily"
        },
        {
          "id": "b",
          "text": "Revoke c.moreau’s sessions and tokens, then reset her factors"
        },
        {
          "id": "c",
          "text": "Revoke the application’s consent and delete the two mailbox rules"
        },
        {
          "id": "d",
          "text": "Warn the recipients of the fake emails and check the transfers requested"
        }
      ]
    },
    {
      "id": "sc-mbt-q7",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "o-mfa"
      ],
      "prompt": "Which prevention best addresses the cause of this MFA bypass?",
      "options": [
        {
          "id": "a",
          "text": "Lengthening passwords and renewing them every thirty days for all accounts"
        },
        {
          "id": "b",
          "text": "Training users once a year, with no other technical measure"
        },
        {
          "id": "c",
          "text": "Blocking all sign-ins from abroad for the whole organization"
        },
        {
          "id": "d",
          "text": "Phishing-resistant factors (security keys, passkeys) and a restriction of user application consents"
        }
      ]
    }
  ]
};
