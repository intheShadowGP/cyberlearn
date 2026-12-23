// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "d-ps-q1",
    "prompt": "What does the PowerShell pipeline pass along?",
    "skills": [
      "d-ps-pipeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pictures of the current screen"
      },
      {
        "id": "b",
        "text": "Only lines of plain text to be cut up"
      },
      {
        "id": "c",
        "text": "Objects with their properties"
      },
      {
        "id": "d",
        "text": "Files copied to disk"
      }
    ]
  },
  {
    "id": "d-ps-q2",
    "prompt": "Which command shows an object’s properties?",
    "skills": [
      "d-ps-pipeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Get-Location"
      },
      {
        "id": "b",
        "text": "Get-History"
      },
      {
        "id": "c",
        "text": "Get-Command"
      },
      {
        "id": "d",
        "text": "Get-Member"
      }
    ]
  },
  {
    "id": "d-ps-q3",
    "prompt": "Which expression keeps only running services?",
    "skills": [
      "d-ps-pipeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Where-Object Status -eq 'Running'"
      },
      {
        "id": "b",
        "text": "Select-Object -First Running"
      },
      {
        "id": "c",
        "text": "Sort-Object Status -Descending"
      },
      {
        "id": "d",
        "text": "Get-Member -Name Running -All"
      }
    ]
  },
  {
    "id": "d-ps-q4",
    "prompt": "Cmdlets generally follow the verb-noun form.",
    "skills": [
      "d-ps-pipeline"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q5",
    "prompt": "Which command shows help for another command?",
    "skills": [
      "d-ps-pipeline"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "d-ps-q6",
    "prompt": "Why use -FilterHashtable with Get-WinEvent?",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It avoids the required rights"
      },
      {
        "id": "b",
        "text": "Filtering happens at the source, faster"
      },
      {
        "id": "c",
        "text": "It enables missing auditing"
      },
      {
        "id": "d",
        "text": "It erases the events that have just been read"
      }
    ]
  },
  {
    "id": "d-ps-q7",
    "prompt": "What is a baseline for?",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Restoring the files deleted during an attack"
      },
      {
        "id": "b",
        "text": "Encrypting all of the local user accounts"
      },
      {
        "id": "c",
        "text": "Blocking every program it does not know"
      },
      {
        "id": "d",
        "text": "Spotting what changed since a healthy state"
      }
    ]
  },
  {
    "id": "d-ps-q8",
    "prompt": "What should a defensive inventory record? (several answers)",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Listening programs"
      },
      {
        "id": "b",
        "text": "Everyone’s browsing history"
      },
      {
        "id": "c",
        "text": "Scheduled tasks"
      },
      {
        "id": "d",
        "text": "Personal documents"
      },
      {
        "id": "e",
        "text": "Local administrators"
      }
    ]
  },
  {
    "id": "d-ps-q9",
    "prompt": "Which cmdlet reads event logs with an efficient filter?",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "d-ps-q10",
    "prompt": "Reading the Security log generally requires elevated rights.",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q11",
    "prompt": "Is the execution policy a security boundary?",
    "skills": [
      "d-ps-policy"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Yes, no script can ever get past it at all"
      },
      {
        "id": "b",
        "text": "No, it mainly avoids accidental execution"
      },
      {
        "id": "c",
        "text": "No, it does strictly nothing"
      },
      {
        "id": "d",
        "text": "Yes, it encrypts every script"
      }
    ]
  },
  {
    "id": "d-ps-q12",
    "prompt": "What does the RemoteSigned value require?",
    "skills": [
      "d-ps-policy"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A signature for downloaded scripts"
      },
      {
        "id": "b",
        "text": "A password on every line"
      },
      {
        "id": "c",
        "text": "A signature for none of the scripts at all"
      },
      {
        "id": "d",
        "text": "A ban on every script"
      }
    ]
  },
  {
    "id": "d-ps-q13",
    "prompt": "How do you really restrict what PowerShell can do on a computer?",
    "skills": [
      "d-ps-policy"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By removing the menu shortcut"
      },
      {
        "id": "b",
        "text": "By renaming powershell.exe"
      },
      {
        "id": "c",
        "text": "Through application control"
      },
      {
        "id": "d",
        "text": "Through execution policy alone"
      }
    ]
  },
  {
    "id": "d-ps-q14",
    "prompt": "A valid signature proves a script is harmless.",
    "skills": [
      "d-ps-policy"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q15",
    "prompt": "What does script block logging record?",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pictures of open windows"
      },
      {
        "id": "b",
        "text": "The list of updates"
      },
      {
        "id": "c",
        "text": "The code actually executed"
      },
      {
        "id": "d",
        "text": "Only the names of the scripts started"
      }
    ]
  },
  {
    "id": "d-ps-q16",
    "prompt": "Why protect PowerShell logs?",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "They may contain typed secrets"
      },
      {
        "id": "b",
        "text": "They delete the files read"
      },
      {
        "id": "c",
        "text": "Anyone can edit them by default"
      },
      {
        "id": "d",
        "text": "They disable antivirus"
      }
    ]
  },
  {
    "id": "d-ps-q17",
    "prompt": "Why disable PowerShell 2.0 where it exists?",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It replaces the firewall"
      },
      {
        "id": "b",
        "text": "It escapes the newer logging"
      },
      {
        "id": "c",
        "text": "It prevents updates"
      },
      {
        "id": "d",
        "text": "It is merely much slower to start up"
      }
    ]
  },
  {
    "id": "d-ps-q18",
    "prompt": "Which behaviours deserve a check? (several answers)",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A launch from a document"
      },
      {
        "id": "b",
        "text": "A download executed at once"
      },
      {
        "id": "c",
        "text": "Asking help for a command"
      },
      {
        "id": "d",
        "text": "Displaying the date"
      },
      {
        "id": "e",
        "text": "An encoded command"
      }
    ]
  },
  {
    "id": "d-ps-q19",
    "prompt": "Which acronym names the interface letting antivirus inspect a script as it runs?",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 3,
    "type": "short"
  },
  {
    "id": "d-ps-q20",
    "prompt": "What does the -WhatIf parameter do?",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It undoes the last command"
      },
      {
        "id": "b",
        "text": "It encrypts the output"
      },
      {
        "id": "c",
        "text": "It asks for an administrator password before going on"
      },
      {
        "id": "d",
        "text": "It shows the effect without applying it"
      }
    ]
  },
  {
    "id": "d-ps-q21",
    "prompt": "Where should the password needed by a scheduled script go?",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "In a vault, never in the script"
      },
      {
        "id": "b",
        "text": "In clear text, at the very top of the script"
      },
      {
        "id": "c",
        "text": "In a hidden comment"
      },
      {
        "id": "d",
        "text": "In the file name"
      }
    ]
  },
  {
    "id": "d-ps-q22",
    "prompt": "What does JEA provide?",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Full rights for the whole support team"
      },
      {
        "id": "b",
        "text": "A list of commands allowed to a role"
      },
      {
        "id": "c",
        "text": "Clearing the logs afterwards"
      },
      {
        "id": "d",
        "text": "A second antivirus product to install"
      }
    ]
  },
  {
    "id": "d-ps-q23",
    "prompt": "Running a downloaded script in one go is good practice.",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q24",
    "prompt": "Why protect the folder holding an exported inventory?",
    "skills": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It stops the updates from installing"
      },
      {
        "id": "b",
        "text": "It always holds the programs’ source code"
      },
      {
        "id": "c",
        "text": "It changes the services shown in the list"
      },
      {
        "id": "d",
        "text": "It describes what an attacker wants to know"
      }
    ]
  },
  {
    "id": "d-ps-q25",
    "prompt": "Which cmdlet runs a command on several remote machines?",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Start-Process -Wait"
      },
      {
        "id": "b",
        "text": "Invoke-Item"
      },
      {
        "id": "c",
        "text": "Invoke-Command"
      },
      {
        "id": "d",
        "text": "Get-Item"
      }
    ]
  },
  {
    "id": "d-ps-q26",
    "prompt": "Remote management should be limited to administration workstations and logged.",
    "skills": [
      "d-ps-safe",
      "d-ps-logging"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q27",
    "prompt": "You are asked to “block PowerShell”. What do you answer?",
    "skills": [
      "d-ps-logging",
      "d-ps-policy"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "d-ps-q28",
    "prompt": "Design a script that disables inactive accounts without causing accidents.",
    "skills": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "d-ps-q29",
    "prompt": "What does “Sort-Object CPU -Descending | Select-Object -First 5” do?",
    "skills": [
      "d-ps-pipeline",
      "d-ps-inventory"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Keeps the five most consuming processes"
      },
      {
        "id": "b",
        "text": "Creates five new processes"
      },
      {
        "id": "c",
        "text": "Stops the first five processes in the list"
      },
      {
        "id": "d",
        "text": "Deletes idle processes"
      }
    ]
  },
  {
    "id": "d-ps-q30",
    "prompt": "An encoded command stays invisible even with script block logging.",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q31",
    "prompt": "You find an unsigned script received by email. What do you do?",
    "skills": [
      "d-ps-policy",
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Set the policy to Bypass in order to try it out"
      },
      {
        "id": "b",
        "text": "Run it as administrator to see what it does"
      },
      {
        "id": "c",
        "text": "Do not run it, report it and examine it in isolation"
      },
      {
        "id": "d",
        "text": "Forward it to the whole team for their opinion"
      }
    ]
  },
  {
    "id": "d-ps-q32",
    "prompt": "A log query returns nothing. Which conclusion is prudent?",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The computer is definitely healthy"
      },
      {
        "id": "b",
        "text": "Check rights, auditing and log size"
      },
      {
        "id": "c",
        "text": "The command has erased the traces"
      },
      {
        "id": "d",
        "text": "No event of that kind ever happened at all"
      }
    ]
  },
  {
    "id": "d-ps-q33",
    "prompt": "Unsynchronised clocks can distort the order of a timeline.",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q34",
    "prompt": "Before disabling a suspicious account during an inquiry, what should be done?",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Send that account a message"
      },
      {
        "id": "b",
        "text": "Delete it at once without noting anything"
      },
      {
        "id": "c",
        "text": "Clear the Security log"
      },
      {
        "id": "d",
        "text": "Record the facts and get approval"
      }
    ]
  },
  {
    "id": "d-ps-q35",
    "prompt": "How does a change register help with an unknown service?",
    "skills": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Encrypting the service’s program"
      },
      {
        "id": "b",
        "text": "Replacing all of the system’s logs"
      },
      {
        "id": "c",
        "text": "Saying whether it was planned and by whom"
      },
      {
        "id": "d",
        "text": "Stopping the service automatically"
      }
    ]
  },
  {
    "id": "d-ps-q36",
    "prompt": "Shipping logs to a central server helps preserve them.",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q37",
    "prompt": "Why keep investigation scripts under version control?",
    "skills": [
      "d-ps-pipeline",
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Hiding their content from the rest of the team"
      },
      {
        "id": "b",
        "text": "Knowing which version produced a record"
      },
      {
        "id": "c",
        "text": "Avoiding any review by a colleague"
      },
      {
        "id": "d",
        "text": "Running them with no rights at all"
      }
    ]
  },
  {
    "id": "d-ps-q38",
    "prompt": "Which language mode can application control impose on PowerShell? (one adjective)",
    "skills": [
      "d-ps-policy"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "d-ps-q39",
    "prompt": "Transcription is on but its folder is writable by everyone. What is the issue?",
    "skills": [
      "d-ps-logging",
      "d-ps-safe"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Records can be read or tampered with"
      },
      {
        "id": "b",
        "text": "Scripts can no longer start at all"
      },
      {
        "id": "c",
        "text": "Signing becomes mandatory"
      },
      {
        "id": "d",
        "text": "Transcription becomes much faster"
      }
    ]
  },
  {
    "id": "d-ps-q40",
    "prompt": "Which precautions for a script that changes machines? (several answers)",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A password written inside"
      },
      {
        "id": "b",
        "text": "A trial on a test machine"
      },
      {
        "id": "c",
        "text": "A prior dry run"
      },
      {
        "id": "d",
        "text": "A review by a colleague"
      },
      {
        "id": "e",
        "text": "Errors always hidden"
      }
    ]
  }
];
