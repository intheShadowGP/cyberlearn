// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "j-win-q1",
    "prompt": "What is the order of volatility?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Collect first what disappears fastest"
      },
      {
        "id": "b",
        "text": "Erase the oldest traces"
      },
      {
        "id": "c",
        "text": "Analyse logs in alphabetical order"
      },
      {
        "id": "d",
        "text": "Sort every file by decreasing size"
      }
    ]
  },
  {
    "id": "j-win-q2",
    "prompt": "What should analysis be run on?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "On a screenshot of the desktop"
      },
      {
        "id": "b",
        "text": "Directly on the computer’s original disk"
      },
      {
        "id": "c",
        "text": "On a neighbouring user’s computer"
      },
      {
        "id": "d",
        "text": "On a copy whose hash is verified"
      }
    ]
  },
  {
    "id": "j-win-q3",
    "prompt": "What is the SHA-256 hash of a disk image for?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Compressing the image for storage"
      },
      {
        "id": "b",
        "text": "Identifying the author of an attack"
      },
      {
        "id": "c",
        "text": "Showing the copy has not changed"
      },
      {
        "id": "d",
        "text": "Encrypting the whole content of the image"
      }
    ]
  },
  {
    "id": "j-win-q4",
    "prompt": "Running a collection tool on a live machine does not alter it at all.",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q5",
    "prompt": "What does the chain of custody record? (several answers)",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Who held the item"
      },
      {
        "id": "b",
        "text": "The analyst’s favourite brand"
      },
      {
        "id": "c",
        "text": "What was done with it"
      },
      {
        "id": "d",
        "text": "When and where"
      },
      {
        "id": "e",
        "text": "The resale price"
      }
    ]
  },
  {
    "id": "j-win-q6",
    "prompt": "Which PowerShell command computes a file hash?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "j-win-q7",
    "prompt": "What does event 4625 mean?",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A successful logon"
      },
      {
        "id": "b",
        "text": "A failed logon"
      },
      {
        "id": "c",
        "text": "The clearing of the log"
      },
      {
        "id": "d",
        "text": "A process creation"
      }
    ]
  },
  {
    "id": "j-win-q8",
    "prompt": "Which logon type denotes Remote Desktop in a 4624?",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Type 5"
      },
      {
        "id": "b",
        "text": "Type 2"
      },
      {
        "id": "c",
        "text": "Type 10"
      },
      {
        "id": "d",
        "text": "Type 3"
      }
    ]
  },
  {
    "id": "j-win-q9",
    "prompt": "Which event reports the clearing of the security log?",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "4624"
      },
      {
        "id": "b",
        "text": "4720"
      },
      {
        "id": "c",
        "text": "7045"
      },
      {
        "id": "d",
        "text": "1102"
      }
    ]
  },
  {
    "id": "j-win-q10",
    "prompt": "The absence of an event proves the action did not happen.",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "j-win-q11",
    "prompt": "Why may an expected event be missing? (several answers)",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The log rolled over and overwrote it"
      },
      {
        "id": "b",
        "text": "The processor was too fast"
      },
      {
        "id": "c",
        "text": "Auditing was not enabled"
      },
      {
        "id": "d",
        "text": "The screen was off"
      }
    ]
  },
  {
    "id": "j-win-q12",
    "prompt": "In which log does event 7045 appear?",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "System"
      },
      {
        "id": "b",
        "text": "Security"
      },
      {
        "id": "c",
        "text": "Application"
      },
      {
        "id": "d",
        "text": "Setup"
      }
    ]
  },
  {
    "id": "j-win-q13",
    "prompt": "What does a Prefetch file indicate?",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "That the network is down"
      },
      {
        "id": "b",
        "text": "That a program was probably launched"
      },
      {
        "id": "c",
        "text": "That the computer’s disk is fully encrypted"
      },
      {
        "id": "d",
        "text": "That an account was deleted"
      }
    ]
  },
  {
    "id": "j-win-q14",
    "prompt": "A file appears in the Shimcache with no other trace. What can you conclude?",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The system knew it, execution remains unproven"
      },
      {
        "id": "b",
        "text": "It is signed by Microsoft"
      },
      {
        "id": "c",
        "text": "It was never present on the disk"
      },
      {
        "id": "d",
        "text": "It was necessarily launched by an intruder from outside"
      }
    ]
  },
  {
    "id": "j-win-q15",
    "prompt": "Which are persistence mechanisms? (several answers)",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Installed services"
      },
      {
        "id": "b",
        "text": "Scheduled tasks"
      },
      {
        "id": "c",
        "text": "The sound volume"
      },
      {
        "id": "d",
        "text": "The screen resolution"
      },
      {
        "id": "e",
        "text": "Registry Run keys"
      }
    ]
  },
  {
    "id": "j-win-q16",
    "prompt": "Event 4688 is only available if the corresponding audit was enabled.",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q17",
    "prompt": "Which Sysinternals tool enriches process and connection logging?",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Du"
      },
      {
        "id": "b",
        "text": "BgInfo"
      },
      {
        "id": "c",
        "text": "ZoomIt"
      },
      {
        "id": "d",
        "text": "Sysmon"
      }
    ]
  },
  {
    "id": "j-win-q18",
    "prompt": "Which time zone should be used to merge sources?",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "None, only dates matter"
      },
      {
        "id": "b",
        "text": "A single one, preferably UTC"
      },
      {
        "id": "c",
        "text": "The analyst’s, without saying so"
      },
      {
        "id": "d",
        "text": "Each source’s own, unconverted"
      }
    ]
  },
  {
    "id": "j-win-q19",
    "prompt": "Two sets of dates for a file in the MFT clearly contradict. What should you do?",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Conclude the disk is faulty"
      },
      {
        "id": "b",
        "text": "Keep the date that suits the scenario"
      },
      {
        "id": "c",
        "text": "Examine possible forgery and cross-check"
      },
      {
        "id": "d",
        "text": "Drop the file from the analysis"
      }
    ]
  },
  {
    "id": "j-win-q20",
    "prompt": "Copying a file can change some of its dates.",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q21",
    "prompt": "Which acronym names the NTFS master file table?",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "j-win-q22",
    "prompt": "What does a gap in the timeline mean?",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "That the analyst has necessarily made a mistake"
      },
      {
        "id": "b",
        "text": "Information to report and explain"
      },
      {
        "id": "c",
        "text": "The certain end of the intrusion"
      },
      {
        "id": "d",
        "text": "An error to hide in the report"
      }
    ]
  },
  {
    "id": "j-win-q23",
    "prompt": "Which sentence is correct in a report?",
    "skills": [
      "j-win-conclude"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Everyone knows who did this"
      },
      {
        "id": "b",
        "text": "The administrator in post hacked the server"
      },
      {
        "id": "c",
        "text": "The admin account opened a session at 02:14"
      },
      {
        "id": "d",
        "text": "The culprit is certainly identified"
      }
    ]
  },
  {
    "id": "j-win-q24",
    "prompt": "How is a conclusion strengthened?",
    "skills": [
      "j-win-conclude"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Remove awkward items"
      },
      {
        "id": "b",
        "text": "Repeat it several times throughout the report"
      },
      {
        "id": "c",
        "text": "Add technical terms"
      },
      {
        "id": "d",
        "text": "Look for what could contradict it"
      }
    ]
  },
  {
    "id": "j-win-q25",
    "prompt": "What lets another analyst redo the work? (several answers)",
    "skills": [
      "j-win-conclude"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Tools and their versions"
      },
      {
        "id": "b",
        "text": "The expected conclusion"
      },
      {
        "id": "c",
        "text": "The office furniture"
      },
      {
        "id": "d",
        "text": "Filters used"
      },
      {
        "id": "e",
        "text": "Sources and hashes"
      }
    ]
  },
  {
    "id": "j-win-q26",
    "prompt": "Distinguishing observed facts from inferences makes a report more reliable.",
    "skills": [
      "j-win-conclude"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "j-win-q27",
    "prompt": "May you examine someone else’s computer because you suspect an infection?",
    "skills": [
      "j-win-conclude",
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Only with appropriate authorisation"
      },
      {
        "id": "b",
        "text": "Yes, if nothing is copied"
      },
      {
        "id": "c",
        "text": "Yes, because mere suspicion is always enough"
      },
      {
        "id": "d",
        "text": "Yes, outside working hours"
      }
    ]
  },
  {
    "id": "j-win-q28",
    "prompt": "From repeated 4625, a type 10 4624 and a 7045, write your conclusion and its limits.",
    "skills": [
      "j-win-timeline",
      "j-win-conclude"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "j-win-q29",
    "prompt": "You must hand a compromised laptop to a specialist. What do you do first?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "j-win-q30",
    "prompt": "Why send logs to a central server before any incident?",
    "skills": [
      "j-win-logs",
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "They now make attacks impossible"
      },
      {
        "id": "b",
        "text": "They replace the disk image"
      },
      {
        "id": "c",
        "text": "They speed up booting"
      },
      {
        "id": "d",
        "text": "They survive a local clearing"
      }
    ]
  },
  {
    "id": "j-win-q31",
    "prompt": "What do you look for in registry Run keys?",
    "skills": [
      "j-win-execution",
      "j-win-timeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The processor temperature"
      },
      {
        "id": "b",
        "text": "The history of visited pages"
      },
      {
        "id": "c",
        "text": "Programs started at logon"
      },
      {
        "id": "d",
        "text": "The list of updates that have been installed"
      }
    ]
  },
  {
    "id": "j-win-q32",
    "prompt": "Event 4720 reports the creation of a user account.",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q33",
    "prompt": "Why not switch a computer off by reflex?",
    "skills": [
      "j-win-preserve",
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The disk would be erased automatically"
      },
      {
        "id": "b",
        "text": "Memory content would be lost"
      },
      {
        "id": "c",
        "text": "The registry would be encrypted"
      },
      {
        "id": "d",
        "text": "Logs would change time zone"
      }
    ]
  },
  {
    "id": "j-win-q34",
    "prompt": "What is a pivot event?",
    "skills": [
      "j-win-timeline",
      "j-win-conclude"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A dated item from which the search widens"
      },
      {
        "id": "b",
        "text": "The first file on the hard disk"
      },
      {
        "id": "c",
        "text": "A date picked at random in the log"
      },
      {
        "id": "d",
        "text": "The last event written before shutdown"
      }
    ]
  },
  {
    "id": "j-win-q35",
    "prompt": "When is a full disk image preferable to a targeted collection?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "High severity or possible legal follow-up"
      },
      {
        "id": "b",
        "text": "Only if the computer is new"
      },
      {
        "id": "c",
        "text": "Only for an alert that is already explained"
      },
      {
        "id": "d",
        "text": "When time and space are short"
      }
    ]
  },
  {
    "id": "j-win-q36",
    "prompt": "Collected material may be shared freely among curious colleagues.",
    "skills": [
      "j-win-preserve",
      "j-win-conclude"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q37",
    "prompt": "Why write the questions before analysing?",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "They guarantee finding a culprit"
      },
      {
        "id": "b",
        "text": "They erase useless data"
      },
      {
        "id": "c",
        "text": "They steer collection and search"
      },
      {
        "id": "d",
        "text": "They replace the evidence"
      }
    ]
  },
  {
    "id": "j-win-q38",
    "prompt": "An address or name found on one machine can be searched for on others.",
    "skills": [
      "j-win-execution",
      "j-win-timeline"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q39",
    "prompt": "A type 3 4624 appears on a file server from an infected computer. Next step?",
    "skills": [
      "j-win-logs",
      "j-win-timeline"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Conclude files were stolen"
      },
      {
        "id": "b",
        "text": "Clear the log to start over"
      },
      {
        "id": "c",
        "text": "Ignore it, type 3 being normal"
      },
      {
        "id": "d",
        "text": "Look at what that account did next"
      }
    ]
  },
  {
    "id": "j-win-q40",
    "prompt": "What does event 4624 mean?",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A system shutdown"
      },
      {
        "id": "b",
        "text": "A successful logon"
      },
      {
        "id": "c",
        "text": "An installed update"
      },
      {
        "id": "d",
        "text": "A failed logon"
      }
    ]
  },
  {
    "id": "j-win-q41",
    "prompt": "Stating a confidence level needlessly weakens a report.",
    "skills": [
      "j-win-conclude"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q42",
    "prompt": "What do you look at to judge a newly installed service?",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Its display name only"
      },
      {
        "id": "b",
        "text": "The length of its name only"
      },
      {
        "id": "c",
        "text": "The number of screens"
      },
      {
        "id": "d",
        "text": "Its path, account and date"
      }
    ]
  }
];
