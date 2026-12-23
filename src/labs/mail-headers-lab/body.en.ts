import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "mail-headers-lab",
  "hints": [
    "SPF applies to the envelope domain, not necessarily to the one you see.",
    "DMARC requires the validated domain to align with the From header domain."
  ],
  "questions": [
    {
      "id": "mhl-q1",
      "type": "single",
      "difficulty": 1,
      "skills": [
        "i-phish-headers"
      ],
      "prompt": "Why is spf=pass not reassuring?",
      "options": [
        {
          "id": "a",
          "text": "It only applies to received attachments"
        },
        {
          "id": "b",
          "text": "It proves that management did send the message"
        },
        {
          "id": "c",
          "text": "It validates the envelope domain, which differs from the displayed address"
        },
        {
          "id": "d",
          "text": "It certifies that the message content was altered"
        }
      ]
    },
    {
      "id": "mhl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "i-phish-examine"
      ],
      "prompt": "Why was the message delivered despite dmarc=fail?",
      "options": [
        {
          "id": "a",
          "text": "A passing SPF necessarily overrides DMARC"
        },
        {
          "id": "b",
          "text": "The DKIM signature was valid and prevails"
        },
        {
          "id": "c",
          "text": "The published DMARC policy is “none”"
        },
        {
          "id": "d",
          "text": "The recipient had added the sender to their contacts"
        }
      ]
    },
    {
      "id": "mhl-q3",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "i-phish-scope"
      ],
      "prompt": "Which mailbox replied to the attacker? (address)",
      "placeholder": "address"
    },
    {
      "id": "mhl-q4",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "i-phish-respond"
      ],
      "prompt": "Which immediate actions are relevant?",
      "options": [
        {
          "id": "a",
          "text": "Reply to the attacker to warn of an investigation"
        },
        {
          "id": "b",
          "text": "Call purchasing and stop any transfer in progress"
        },
        {
          "id": "c",
          "text": "Remove the message from mailboxes and block the reply address"
        },
        {
          "id": "d",
          "text": "Delete the logs related to the reported message"
        }
      ]
    }
  ]
};
