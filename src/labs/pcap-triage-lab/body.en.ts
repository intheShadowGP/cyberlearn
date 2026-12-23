import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "pcap-triage-lab",
  "hints": [
    "Filter the capture on one address or port at a time.",
    "Repeated unanswered SYNs and a RST do not tell the same story."
  ],
  "questions": [
    {
      "id": "pcl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "b-pkt-tcp"
      ],
      "prompt": "What does the attempt to 10.0.5.10:443 show?",
      "options": [
        {
          "id": "a",
          "text": "No answer: silent filtering, host down or missing return route"
        },
        {
          "id": "b",
          "text": "The connection is set up, then the certificate is rejected"
        },
        {
          "id": "c",
          "text": "The server actively refuses the connection on this port"
        },
        {
          "id": "d",
          "text": "The DNS resolver could not translate the name"
        }
      ]
    },
    {
      "id": "pcl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "b-pkt-proto"
      ],
      "prompt": "Why does fichiers.corp.exemple fail?",
      "options": [
        {
          "id": "a",
          "text": "The DNS server is unreachable from this workstation"
        },
        {
          "id": "b",
          "text": "Port 53 is filtered by the workstation firewall"
        },
        {
          "id": "c",
          "text": "The name does not exist: suffix “exemple” instead of “example”"
        },
        {
          "id": "d",
          "text": "The file server rejected the TCP session"
        }
      ]
    },
    {
      "id": "pcl-q3",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "b-pkt-tcp"
      ],
      "prompt": "Which address actively refuses the connection? (IPv4 address)",
      "placeholder": "a.b.c.d"
    },
    {
      "id": "pcl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "b-pkt-capture"
      ],
      "prompt": "This capture proves that the workstation’s cable or network card is faulty."
    }
  ]
};
