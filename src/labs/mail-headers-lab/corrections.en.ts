import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "mail-headers-lab",
  "questions": {
    "mhl-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "SPF validated the envelope domain mailer-7.invalid, chosen by the sender. The user sees corp.example, and DMARC fails for lack of alignment.",
      "whyWrong": {
        "a": "SPF concerns the sending server.",
        "b": "The DMARC failure says otherwise.",
        "d": "SPF does not cover content."
      }
    },
    "mhl-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "The published policy is p=none: it asks for reports without asking for quarantine or rejection.",
      "whyWrong": {
        "a": "Without alignment, SPF does not satisfy DMARC.",
        "b": "There is no signature (dkim=none).",
        "d": "Nothing indicates that."
      }
    },
    "mhl-q3": {
      "type": "short",
      "accepted": [
        "achats@corp.example",
        "achats"
      ],
      "explanation": "The log shows achats sending to the attacker’s reply address at 15:05: this is the priority, along with any information or payment possibly sent."
    },
    "mhl-q4": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Contact purchasing, and the bank if a payment is in progress, then remove the message from mailboxes and block the reply address.",
      "whyWrong": {
        "a": "This confirms the address is read and tips the attacker off.",
        "d": "They are needed for the investigation."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "What you needed to see"
    },
    {
      "t": "list",
      "items": [
        "Displayed address spoofed, replies diverted to a third-party mailbox.",
        "Scope: three recipients, one reply.",
        "Weakness: DMARC at p=none; aim for quarantine then reject after reviewing reports."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "Thank the person who reported, and deal first with those who have already acted."
    }
  ]
};
