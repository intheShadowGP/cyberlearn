import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "d-powershell-defense",
  "lesson": {
    "intro": "PowerShell is both a very powerful administration tool and one attackers abuse because it is already installed. Disabling it is neither simple nor sufficient. This course shows how to use it to observe a system, and how to make its use visible and limited. Try the commands on a test machine: all commands shown here only read, unless stated otherwise.",
    "sections": [
      {
        "id": "objets",
        "title": "Objects, not text",
        "blocks": [
          {
            "t": "p",
            "text": "A PowerShell command, or **cmdlet**, follows the verb-noun form and returns **objects** with properties. The **pipeline** passes those objects to the next command: you filter and sort without cutting text."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, Id, Path\nGet-Service | Where-Object Status -eq 'Running'\nGet-Process | Get-Member     # quelles propriétés existent ?",
            "caption": "Filter and explore"
          },
          {
            "t": "def",
            "term": "Cmdlet",
            "text": "A native PowerShell command, named verb-noun, accepting and returning objects."
          },
          {
            "t": "p",
            "text": "Three commands are enough to learn by yourself: `Get-Command` finds a command, `Get-Help` explains it, `Get-Member` shows an object’s properties."
          }
        ]
      },
      {
        "id": "inventaire",
        "title": "Observing a system",
        "blocks": [
          {
            "t": "p",
            "text": "A defender wants local accounts and administrators, services and scheduled tasks, network connections and listening programs. Comparing with a baseline makes new items stand out."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Get-LocalUser | Select-Object Name, Enabled, LastLogon\nGet-LocalGroupMember -SID S-1-5-32-544     # administrateurs locaux\nGet-NetTCPConnection -State Listen\nGet-ScheduledTask | Where-Object State -ne 'Disabled'",
            "caption": "Read-only inventory"
          },
          {
            "t": "p",
            "text": "For logs, `Get-WinEvent` with a filter is far faster than loading everything then sorting."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Get-WinEvent -FilterHashtable @{ LogName = 'Security'; Id = 4625; StartTime = (Get-Date).AddDays(-1) }",
            "caption": "Failed logons in the last 24 hours (elevated rights required)"
          },
          {
            "t": "def",
            "term": "Baseline",
            "text": "A record of a healthy system, later compared against to spot differences."
          }
        ]
      },
      {
        "id": "politique",
        "title": "Execution policy and signing",
        "blocks": [
          {
            "t": "p",
            "text": "The **execution policy** prevents running a script by accident. It is **not a security boundary**: Microsoft says so, a user can bypass it, for instance by feeding commands another way."
          },
          {
            "t": "table",
            "caption": "Common values",
            "head": [
              "Value",
              "Effect"
            ],
            "rows": [
              [
                "Restricted",
                "No script runs"
              ],
              [
                "RemoteSigned",
                "Downloaded scripts must be signed"
              ],
              [
                "AllSigned",
                "All scripts must be signed"
              ]
            ]
          },
          {
            "t": "p",
            "text": "To really restrict what runs, rely on application control such as App Control for Business or AppLocker, which can put PowerShell in **constrained language mode**."
          },
          {
            "t": "def",
            "term": "Script signing",
            "text": "A cryptographic seal attesting a script’s publisher and that it was not modified."
          }
        ]
      },
      {
        "id": "journaliser",
        "title": "Make use visible",
        "blocks": [
          {
            "t": "p",
            "text": "Two settings, deployable by group policy, change everything: **script block logging** records the code actually executed, including after decoding; **transcription** keeps a session’s input and output."
          },
          {
            "t": "def",
            "term": "AMSI",
            "text": "An interface letting antivirus inspect script content at the moment it runs."
          },
          {
            "t": "p",
            "text": "These logs may contain passwords typed in clear: protect them, restrict who reads them and ship them to a central server. The old PowerShell 2.0 engine, which ignores these protections, should be disabled where it still exists."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Signals to examine",
            "text": "An encoded command, a download immediately executed, a hidden window or PowerShell started by an office document deserve a check. Legitimate tools produce them too."
          }
        ]
      },
      {
        "id": "ecrire",
        "title": "Write and delegate carefully",
        "blocks": [
          {
            "t": "p",
            "text": "An administration script validates its inputs, offers a **dry run**, logs what it does and holds no password. `-WhatIf` shows the effect of a changing command without performing it."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Disable-LocalUser -Name 'ancien' -WhatIf\n# WhatIf : affiche l’action prévue, rien n’est modifié",
            "caption": "Simulate before acting"
          },
          {
            "t": "def",
            "term": "JEA",
            "text": "Just Enough Administration: a remote endpoint allowing a role only a list of commands."
          },
          {
            "t": "example",
            "title": "Restarting without being an administrator",
            "blocks": [
              {
                "t": "p",
                "text": "A support team must restart a print service. Instead of making them server administrators, open a JEA endpoint allowing only `Restart-Service` on that service, with transcription."
              }
            ]
          },
          {
            "t": "p",
            "text": "Before running a script found online, read it in full. A one-liner that downloads and executes at once allows no check at all."
          }
        ]
      },
      {
        "id": "methode",
        "title": "A working method",
        "blocks": [
          {
            "t": "p",
            "text": "To investigate with PowerShell, move by short questions. Who is administrator? What is listening? What starts by itself? Save each answer to a dated file, with the command used, so it can be repeated and compared."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "$date = Get-Date -Format yyyy-MM-dd\nGet-Service | Select-Object Name, Status, StartType | Export-Csv \"services-$date.csv\" -NoTypeInformation",
            "caption": "Keep a comparable record"
          },
          {
            "t": "p",
            "text": "This last command writes a file: pick a protected folder, since an inventory describes precisely what an attacker would like to know. Do not run an investigation tool from a more powerful account than needed."
          },
          {
            "t": "p",
            "text": "Remotely, `Invoke-Command` runs the same question on several machines and brings back objects carrying their origin’s name. Restrict remote management to administration workstations and log its use, since this channel also serves lateral movement."
          }
        ]
      },
      {
        "id": "lire",
        "title": "Reading a result without mistakes",
        "blocks": [
          {
            "t": "p",
            "text": "A command returning nothing does not prove there is nothing. Rights may be missing, auditing may be off, the log may have been overwritten because it is too small. Read error messages and record what you could not check."
          },
          {
            "t": "p",
            "text": "Also check the time and time zone of events before matching them with another source. Two machines with differing clocks tell a story out of order, and a few minutes of drift are enough to swap a cause and an effect."
          },
          {
            "t": "def",
            "term": "False negative",
            "text": "No result although the thing searched for does exist."
          },
          {
            "t": "p",
            "text": "Finally, a suspicious result needs context: who created this account, service or task, when, and was the request planned? A change register often answers faster than technical analysis, and avoids removing a legitimate operations tool."
          },
          {
            "t": "p",
            "text": "Do not act in haste. Disabling an account or stopping a service changes the system and may warn an intruder they were spotted. Record first, get approval, then act under the incident response procedure if doubt remains."
          },
          {
            "t": "p",
            "text": "Finally, keep your investigation scripts in a repository with history: you then know which version produced a record, who changed it and why. A colleague can review them before they run on a hundred machines, and a mistake gets fixed just once."
          }
        ]
      }
    ],
    "useCases": [
      "List a computer’s local administrators and compare with the baseline.",
      "Search recent failed logons.",
      "Delegate one precise action without administrator rights."
    ],
    "commonMistakes": [
      "Taking execution policy for a protection.",
      "Writing a password into a script.",
      "Running a downloaded script without reading it.",
      "Leaving logs only on the observed machine."
    ],
    "bestPractices": [
      "Enable script block logging and transcription.",
      "Compare against a baseline.",
      "Simulate with -WhatIf before changing.",
      "Delegate with JEA rather than full rights."
    ],
    "keyPoints": [
      "The pipeline passes objects.",
      "Execution policy is not a security boundary.",
      "Logging executed code makes abuse visible.",
      "Logs may contain secrets.",
      "Delegate actions, not full rights."
    ]
  },
  "practice": [
    {
      "id": "inventaire",
      "kind": "guided",
      "title": "Compare administrators",
      "context": [
        {
          "t": "p",
          "text": "A computer’s baseline lists two local administrators."
        }
      ],
      "steps": [
        "Write the query command.",
        "Say how to compare.",
        "What to do about an extra account?"
      ]
    },
    {
      "id": "analyser",
      "kind": "analysis",
      "title": "Examine a command line",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "winword.exe -> powershell.exe -WindowStyle Hidden -EncodedCommand <contenu codé>"
        }
      ],
      "steps": [
        "List what is abnormal.",
        "Say how to see the real code.",
        "Propose follow-up."
      ]
    },
      {
        "id": "labo-powershell-logging",
        "kind": "analysis",
        "title": "Reading PowerShell script blocks",
        "labId": "powershell-logging-lab",
        "context": [
          {
            "t": "p",
            "text": "Analyse logged script blocks as an analyst would."
          }
        ],
        "steps": [
          "Open the lab and tell the sequence in one sentence per block.",
          "Propose two settings that would have limited the attack."
        ]
      }
  ],
  "resources": [
    {
      "title": "Microsoft Learn — about execution policies",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies"
    },
    {
      "title": "Microsoft Learn — about logging",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_logging_windows"
    },
    {
      "title": "Microsoft Learn — Just Enough Administration",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/jea/overview"
    },
    {
      "title": "Microsoft Learn — Get-WinEvent",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
