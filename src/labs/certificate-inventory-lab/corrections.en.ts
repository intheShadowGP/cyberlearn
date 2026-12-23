import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "certificate-inventory-lab",
  "questions": {
    "cil-q1": {
      "type": "short",
      "accepted": [
        "5"
      ],
      "explanation": "Certificate 5 ends on 28 May 2026, four days before the scan date: LDAPS connections may already fail."
    },
    "cil-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "The key may have been copied: request revocation, generate a new key and install a new certificate, without waiting for November.",
      "whyWrong": {
        "b": "We do not know whether the key was copied.",
        "c": "The key remains usable to impersonate the service.",
        "d": "The exposed key stays the same."
      }
    },
    "cil-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "The SAN only contains srv-web01: the requested name does not match, even though the issuer is trusted and the date valid.",
      "whyWrong": {
        "b": "The renewal mode does not affect validation.",
        "c": "It is if deployed in trust stores.",
        "d": "It is valid until 2027."
      }
    },
    "cil-q4": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Automation removes forgetting, and an alert based on the certificate actually served detects renewals that were not deployed.",
      "whyWrong": {
        "c": "Public authorities do not allow it and exposure grows.",
        "d": "One leak would affect everything."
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
        "Order: 5 (current outage), 4 (compromise), 1 (three days), 3 (name).",
        "Number 2 is handled by ACME but must still be monitored."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "An inventory with owner, expiry and renewal mode prevents emergencies."
    }
  ]
};
