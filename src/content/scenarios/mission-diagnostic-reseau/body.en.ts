import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mission-diagnostic-reseau",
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
      "code": "till> ipconfig\n  IPv4 . . . : 10.30.4.20 / 255.255.255.0   gateway 10.30.4.1   DNS 10.30.0.53\ntill> nslookup paiement.exemple.test\n  Address: 203.0.113.50\ntill> Test-NetConnection 203.0.113.50 -Port 8443\n  TcpTestSucceeded : False\ntill> Test-NetConnection 203.0.113.50 -Port 443\n  TcpTestSucceeded : True",
      "caption": "Source 1 — Readings from the till"
    },
    {
      "t": "code",
      "lang": "text",
      "code": "06:00 fw-shop  policy \"till-egress\" updated (ticket CHG-481)\n08:12 fw-shop  DROP src=10.30.4.20 dst=203.0.113.50 dport=8443 rule=default-deny\n08:12 fw-shop  DROP src=10.30.4.20 dst=203.0.113.50 dport=8443 rule=default-deny",
      "caption": "Source 2 — Firewall log"
    },
    {
      "t": "table",
      "head": [
        "Change",
        "Content"
      ],
      "rows": [
        [
          "CHG-481",
          "Restrict till egress to ports 443 and 53"
        ],
        [
          "Provider contract",
          "Payment API on port 8443"
        ]
      ]
    }
  ],
  "mission": {
    "constraints": [
      "The till must not get unrestricted outbound access.",
      "The shop is open: no firewall restart.",
      "Any added rule must be removable."
    ],
    "deliverables": [
      "A report: symptom, scope, tests, cause.",
      "A precise change request (source, destination, port, rollback).",
      "Two measures to prevent recurrence."
    ],
    "rubric": [
      {
        "criterion": "Symptom and scope are stated with the time.",
        "points": 20
      },
      {
        "criterion": "The cause is tied to evidence from the three sources.",
        "points": 25
      },
      {
        "criterion": "The proposed rule is limited to the necessary destination and port.",
        "points": 25
      },
      {
        "criterion": "Verification and rollback are described.",
        "points": 15
      },
      {
        "criterion": "Prevention addresses the change process.",
        "points": 15
      }
    ]
  },
  "questions": [
    {
      "id": "misd-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-chemin"
      ],
      "prompt": "What is the established cause?",
      "options": [
        {
          "id": "a",
          "text": "DNS returns a wrong payment address"
        },
        {
          "id": "b",
          "text": "The shop gateway no longer answers"
        },
        {
          "id": "c",
          "text": "The provider certificate has expired"
        },
        {
          "id": "d",
          "text": "Change CHG-481 blocks port 8443"
        }
      ]
    },
    {
      "id": "misd-q2",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "diag-service"
      ],
      "prompt": "Success on port 443 proves that the payment service works."
    },
    {
      "id": "misd-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-chemin"
      ],
      "prompt": "Which rule meets the constraints?",
      "options": [
        {
          "id": "a",
          "text": "Disabling default deny for the day"
        },
        {
          "id": "b",
          "text": "Till to 203.0.113.50 on TCP 8443, dated and tracked"
        },
        {
          "id": "c",
          "text": "Till to any destination on all ports"
        },
        {
          "id": "d",
          "text": "Whole shop to 203.0.113.50 on all ports"
        }
      ]
    },
    {
      "id": "misd-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-methode"
      ],
      "prompt": "How to verify the fix?",
      "options": [
        {
          "id": "a",
          "text": "Wait for the shop to call back"
        },
        {
          "id": "b",
          "text": "Reboot the till and test nothing"
        },
        {
          "id": "c",
          "text": "Retest port 8443 then a test payment"
        },
        {
          "id": "d",
          "text": "Only check the gateway answers ping"
        }
      ]
    },
    {
      "id": "misd-q5",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "diag-methode"
      ],
      "prompt": "Which prevention addresses the root cause?",
      "options": [
        {
          "id": "a",
          "text": "Forbid any firewall change"
        },
        {
          "id": "b",
          "text": "Leave tills without egress filtering"
        },
        {
          "id": "c",
          "text": "Change payment provider"
        },
        {
          "id": "d",
          "text": "Inventory required flows before restricting"
        }
      ]
    }
  ]
};
