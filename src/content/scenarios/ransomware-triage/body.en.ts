import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "ransomware-triage",
  "mission": {
    "constraints": [
      "Evidence must be preserved before any reinstallation.",
      "Restoration starts only after eradication; paying the ransom is not a solution in the plan."
    ],
    "deliverables": [
      "The incident report: vector, encrypting process, timeline and affected scope.",
      "The immediate containment measures, in order.",
      "The recovery plan: copy chosen, checks before returning to service, accepted data loss."
    ],
    "rubric": [
      {
        "criterion": "The vector and timeline are established from the sources.",
        "points": 25
      },
      {
        "criterion": "Containment stops the spread without destroying evidence.",
        "points": 30
      },
      {
        "criterion": "The restore copy is chosen and justified, with the data loss stated.",
        "points": 30
      },
      {
        "criterion": "Prevention measures address the weaknesses observed.",
        "points": 15
      }
    ]
  },
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Fictional data",
      "text": "Organization, workstations, files and timestamps are invented for the exercise. No malicious code is provided; the commands quoted are real but presented to be recognized, not run."
    },
    {
      "t": "p",
      "text": "Thursday, 10:08 a.m. Staff can no longer open their files on the share `\\\\FS01\\partage`, and some files carry an unknown extension. **The answers are in the three sources or can be deduced from them.**"
    },
    {
      "t": "h",
      "text": "Source 1 — Process tree on PC-RH-03 (EDR)"
    },
    {
      "t": "code",
      "lang": "text",
      "caption": "Time · process (parent → child)",
      "code": "09:58:12  WINWORD.EXE            opens “Candidature_urgente.docm”\n09:58:20   └─ cmd.exe /c powershell -nop -w hidden -enc <encoded string>\n09:58:21       └─ powershell.exe     downloads “svc_update.exe” into the temporary folder\n10:01:40           └─ vssadmin.exe delete shadows /all /quiet\n10:02:05           └─ svc_update.exe   (encrypting process)"
    },
    {
      "t": "h",
      "text": "Source 2 — File activity on the share (server log)"
    },
    {
      "t": "table",
      "head": [
        "Time",
        "Process (source workstation)",
        "Operation",
        "Example",
        "Volume"
      ],
      "rows": [
        [
          "10:02:10",
          "`svc_update.exe` (PC-RH-03)",
          "Rename",
          "`bilan.xlsx` → `bilan.xlsx.lck9`",
          "4,812 files in 6 minutes"
        ],
        [
          "10:02:11",
          "`svc_update.exe` (PC-RH-03)",
          "Creation",
          "`LISEZ_MOI_RESTAURATION.txt` in each folder",
          "212 folders"
        ]
      ]
    },
    {
      "t": "h",
      "text": "Source 3 — Backup status of the FS01 server"
    },
    {
      "t": "table",
      "head": [
        "Backup",
        "Last success",
        "Particularity"
      ],
      "rows": [
        [
          "Nightly online copy",
          "Today 03:00",
          "Repository mounted writable with a service account reachable from workstations"
        ],
        [
          "Offline copy (disconnected media)",
          "Last Sunday 03:00",
          "Media stored off the network, never mounted outside the backup"
        ],
        [
          "Volume restore points",
          "Deleted at 10:01",
          "Deleted by the command in source 1"
        ]
      ]
    }
  ],
  "questions": [
    {
      "id": "sc-rtr-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "k-ini-symptomes"
      ],
      "prompt": "According to source 1, what is the name of the encrypting process?",
      "placeholder": "e.g. an executable file name"
    },
    {
      "id": "sc-rtr-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "k-ini-infection"
      ],
      "prompt": "According to the process tree, what is the most likely entry vector?",
      "options": [
        {
          "id": "a",
          "text": "A legitimate operating system update installed automatically"
        },
        {
          "id": "b",
          "text": "A brute-force attack against the organization’s firewall"
        },
        {
          "id": "c",
          "text": "An Office document received as an application, whose macro launches a command interpreter"
        },
        {
          "id": "d",
          "text": "A failure of the file server’s hard drive that corrupts the data"
        }
      ]
    },
    {
      "id": "sc-rtr-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "k-ini-symptomes"
      ],
      "prompt": "At 10:01, the command `vssadmin delete shadows /all /quiet` is run before encryption. What is the attacker after?",
      "options": [
        {
          "id": "a",
          "text": "Checking the volume’s health before starting"
        },
        {
          "id": "b",
          "text": "Freeing disk space so that encryption is faster"
        },
        {
          "id": "c",
          "text": "Applying a security update requested by the organization"
        },
        {
          "id": "d",
          "text": "Deleting the volume’s restore points to prevent an easy local restore"
        }
      ]
    },
    {
      "id": "sc-rtr-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "k-ini-reflexes"
      ],
      "prompt": "Paying the ransom guarantees full recovery of the encrypted data."
    },
    {
      "id": "sc-rtr-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "k-ini-reflexes"
      ],
      "prompt": "What is the appropriate first containment action?",
      "options": [
        {
          "id": "a",
          "text": "Immediately launch a restore on FS01 from the online nightly copy"
        },
        {
          "id": "b",
          "text": "Isolate PC-RH-03 from the network and cut its access to the share, leaving the machines powered on"
        },
        {
          "id": "c",
          "text": "Abruptly power off all the organization’s workstations and servers"
        },
        {
          "id": "d",
          "text": "Delete the files with the `.lck9` extension to clean the share"
        }
      ]
    },
    {
      "id": "sc-rtr-q6",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "k-ini-reflexes"
      ],
      "prompt": "Before restoring, which checks are necessary? (several answers)",
      "options": [
        {
          "id": "a",
          "text": "Immediately restore onto the server still connected to the affected network"
        },
        {
          "id": "b",
          "text": "Check that the offline backup is healthy and predates the infection"
        },
        {
          "id": "c",
          "text": "Establish the scope (other workstations, accounts used) and eradicate the vector before reconnecting"
        },
        {
          "id": "d",
          "text": "Assess whether data was exfiltrated and whether a notification is mandatory"
        }
      ]
    },
    {
      "id": "sc-rtr-q7",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "k-ini-prevention"
      ],
      "prompt": "Which combination of measures best reduces the impact of a future ransomware?",
      "options": [
        {
          "id": "a",
          "text": "A more recent antivirus on every workstation, without changing how backups are made"
        },
        {
          "id": "b",
          "text": "Removing the file share so that no file is exposed any more"
        },
        {
          "id": "c",
          "text": "A ransom set aside each year to react faster in case of an attack"
        },
        {
          "id": "d",
          "text": "Offline or immutable backups tested regularly, backup accounts isolated from workstations and blocking of macros coming from the Internet"
        }
      ]
    }
  ]
};
