import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "network-outage-lab",
  "hints": [
    "Only one line differs abnormally between the two machines.",
    "The 19:10 change is not necessarily the one that matters."
  ],
  "questions": [
    {
      "id": "netl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-methode"
      ],
      "prompt": "What do the two successful pings from the faulty machine prove?",
      "options": [
        {
          "id": "a",
          "text": "The intranet web service answers requests"
        },
        {
          "id": "b",
          "text": "Name resolution works on this machine"
        },
        {
          "id": "c",
          "text": "There is no firewall between the two networks"
        },
        {
          "id": "d",
          "text": "The link, gateway and route to the server work"
        }
      ]
    },
    {
      "id": "netl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-service"
      ],
      "prompt": "What is the best demonstrated cause?",
      "options": [
        {
          "id": "a",
          "text": "A wrong DNS server address is handed out by DHCP"
        },
        {
          "id": "b",
          "text": "The switch update changed the VLAN of the ports"
        },
        {
          "id": "c",
          "text": "The intranet server no longer listens on port 443"
        },
        {
          "id": "d",
          "text": "The second-floor gateway no longer routes"
        }
      ]
    },
    {
      "id": "netl-q3",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "diag-methode"
      ],
      "prompt": "The switch update done the same evening proves on its own that it is responsible."
    },
    {
      "id": "netl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-local"
      ],
      "prompt": "After fixing the scope, why do some machines still fail?",
      "options": [
        {
          "id": "a",
          "text": "The DNS server rejects machines that once made an error"
        },
        {
          "id": "b",
          "text": "The gateway permanently caches DNS answers"
        },
        {
          "id": "c",
          "text": "They keep the old option until the lease is renewed"
        },
        {
          "id": "d",
          "text": "Their network card must be replaced after such a change"
        }
      ]
    },
    {
      "id": "netl-q5",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "diag-methode"
      ],
      "prompt": "Which checks properly close the case?",
      "options": [
        {
          "id": "a",
          "text": "Open the intranet from a machine on that floor"
        },
        {
          "id": "b",
          "text": "Disable the firewall to confirm"
        },
        {
          "id": "c",
          "text": "Erase the change log"
        },
        {
          "id": "d",
          "text": "Renew a lease and resolve the name without naming a server"
        }
      ]
    }
  ]
};
