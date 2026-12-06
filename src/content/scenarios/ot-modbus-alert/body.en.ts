import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "ot-modbus-alert",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Fictional data",
      "text": "Organization, equipment, addresses and timestamps are invented for the exercise. The IP addresses belong to private ranges or ranges reserved for documentation. The Modbus function numbers quoted are those of the protocol."
    },
    {
      "t": "p",
      "text": "Tuesday, 8:15 a.m. The passive sensor of the “Marnel-Nord” station (which watches a copy of the traffic and emits nothing) raises two alerts on the pumping controller `API-PUMP1`. **The answers are in the three sources or can be deduced from them.**"
    },
    {
      "t": "h",
      "text": "Source 1 — Passive sensor alerts"
    },
    {
      "t": "table",
      "head": [
        "Time",
        "Source",
        "Destination",
        "Protocol and function",
        "Alert"
      ],
      "rows": [
        [
          "08:12:04",
          "`10.30.0.5`",
          "`API-PUMP1` (`10.20.1.10`)",
          "Modbus/TCP, function 6 (write a register)",
          "Write from a never-seen source, register 40021 (pressure setpoint) set to 0"
        ],
        [
          "08:14:31",
          "`10.30.0.5`",
          "`API-PUMP1` (`10.20.1.10`)",
          "Modbus/TCP, function 16 (write several registers)",
          "Write of 4 regulation parameter registers"
        ]
      ]
    },
    {
      "t": "h",
      "text": "Source 2 — Remote access gateway log"
    },
    {
      "t": "code",
      "lang": "text",
      "caption": "Time · account · source address · event",
      "code": "Tue 07:55:12  maint_sous_traitant  203.0.113.30  VPN sign-in accepted (password, no second factor)\nTue 07:56:40  maint_sous_traitant  203.0.113.30  Remote desktop session to 10.30.0.5 (engineering workstation EWS-02)\nTue 08:11:58  maint_sous_traitant  203.0.113.30  Controller configuration tool launched on EWS-02\nContractor’s planned maintenance: Friday 14:00 to 16:00 (operations calendar)"
    },
    {
      "t": "h",
      "text": "Source 3 — Zones, conduits and the firewall rule concerned"
    },
    {
      "t": "table",
      "head": [
        "Item",
        "Content"
      ],
      "rows": [
        [
          "Supervision zone",
          "`10.30.0.0/24` (engineering and supervision workstations, including `EWS-02` = `10.30.0.5`)"
        ],
        [
          "Process zone",
          "`10.20.1.0/24` (controllers, including `API-PUMP1` = `10.20.1.10`)"
        ],
        [
          "Supervision → Process rule",
          "Modbus/TCP (port 502), **all functions** allowed"
        ],
        [
          "Business need of supervision",
          "Continuous reading of measurements and states (read functions)"
        ]
      ]
    }
  ],
  "questions": [
    {
      "id": "sc-otm-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "n-detection"
      ],
      "prompt": "According to source 1, what is the source IP address of the Modbus writes?",
      "placeholder": "e.g. an IPv4 address"
    },
    {
      "id": "sc-otm-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "n-modbus"
      ],
      "prompt": "Why are Modbus writes from a Supervision zone workstation worrying?",
      "options": [
        {
          "id": "a",
          "text": "Writes are never used in normal operation and are therefore forbidden by the protocol"
        },
        {
          "id": "b",
          "text": "Function 6 only acts on the sensor’s memory and not on the controller"
        },
        {
          "id": "c",
          "text": "Modbus does not authenticate commands: any machine reaching the controller can change a setpoint that acts on the physical process"
        },
        {
          "id": "d",
          "text": "Modbus encrypts writes, which prevents the sensor from understanding what is changed"
        }
      ]
    },
    {
      "id": "sc-otm-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "n-ini-reflexes"
      ],
      "prompt": "What most clearly indicates that the remote access does not match the contractor’s intervention?",
      "options": [
        {
          "id": "a",
          "text": "The VPN sign-in was accepted by the remote access gateway"
        },
        {
          "id": "b",
          "text": "The account carries a contractor’s name, which is always suspicious in itself"
        },
        {
          "id": "c",
          "text": "The session uses a configuration tool, which the contractor never handles"
        },
        {
          "id": "d",
          "text": "The sign-in happens on a Tuesday at 7:55 while maintenance is planned for Friday, with a password alone and no second factor"
        }
      ]
    },
    {
      "id": "sc-otm-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "n-ini-priorites"
      ],
      "prompt": "The best first reaction is to immediately restart the `API-PUMP1` controller to erase the modified values."
    },
    {
      "id": "sc-otm-q5",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "n-segment"
      ],
      "prompt": "Which weakness of the “Supervision → Process” rule (source 3) made the write possible?",
      "options": [
        {
          "id": "a",
          "text": "It links two zones, whereas zones must never communicate with each other"
        },
        {
          "id": "b",
          "text": "It allows all Modbus functions while supervision only needs reading"
        },
        {
          "id": "c",
          "text": "It uses port 502, which is forbidden in industrial environments"
        },
        {
          "id": "d",
          "text": "It imposes encryption, which controllers cannot handle"
        }
      ]
    },
    {
      "id": "sc-otm-q6",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "n-ini-reflexes",
        "n-ini-priorites"
      ],
      "prompt": "Which measures are appropriate at this stage, together with operations? (several answers)",
      "options": [
        {
          "id": "a",
          "text": "Shut down the whole pumping station immediately, without telling operations"
        },
        {
          "id": "b",
          "text": "Cut the contractor’s session and disable their remote access account"
        },
        {
          "id": "c",
          "text": "Have operations check the state of the process and switch to manual operation if needed"
        },
        {
          "id": "d",
          "text": "Temporarily block Modbus write functions to the controllers on the firewall"
        }
      ]
    },
    {
      "id": "sc-otm-q7",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "n-segment",
        "n-detection"
      ],
      "prompt": "Which lasting prevention best addresses the whole incident?",
      "options": [
        {
          "id": "a",
          "text": "Replace all controllers with newer models before the end of the year"
        },
        {
          "id": "b",
          "text": "Impose longer passwords on the Modbus protocol between devices"
        },
        {
          "id": "c",
          "text": "Disable the passive sensor to avoid false alerts and lighten operations"
        },
        {
          "id": "d",
          "text": "Remote access through a bastion with a second factor, on-demand authorization and recording, plus Modbus function filtering and baseline detection"
        }
      ]
    }
  ]
};
