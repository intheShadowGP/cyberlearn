// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "k-ransom-q1",
    "prompt": "What does “double extortion” refer to?",
    "skills": [
      "k-ransom-chain"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Locking data and threatening to publish it"
      },
      {
        "id": "b",
        "text": "Asking for the same password twice in a row"
      },
      {
        "id": "c",
        "text": "Encrypting the same file twice"
      },
      {
        "id": "d",
        "text": "Attacking two companies at once"
      }
    ]
  },
  {
    "id": "k-ransom-q2",
    "prompt": "At what point in the attack does encryption usually happen?",
    "skills": [
      "k-ransom-chain"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Before gaining any access to the network at all"
      },
      {
        "id": "b",
        "text": "At the end, after exploring and copying"
      },
      {
        "id": "c",
        "text": "Only after payment"
      },
      {
        "id": "d",
        "text": "From the very first second after access"
      }
    ]
  },
  {
    "id": "k-ransom-q3",
    "prompt": "Which are frequent initial access routes? (several answers)",
    "skills": [
      "k-ransom-chain"
    ],
    "difficulty": 1,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A badly set screen"
      },
      {
        "id": "b",
        "text": "Phishing"
      },
      {
        "id": "c",
        "text": "Unpatched exposed service"
      },
      {
        "id": "d",
        "text": "Stolen credentials"
      },
      {
        "id": "e",
        "text": "Restored backup"
      }
    ]
  },
  {
    "id": "k-ransom-q4",
    "prompt": "Small organisations are never targeted by ransomware.",
    "skills": [
      "k-ransom-chain"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q5",
    "prompt": "Which measure best protects remote access against a stolen password?",
    "skills": [
      "k-ransom-prevent"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A longer site address"
      },
      {
        "id": "b",
        "text": "An extra secret question"
      },
      {
        "id": "c",
        "text": "A port change alone"
      },
      {
        "id": "d",
        "text": "Multi-factor authentication"
      }
    ]
  },
  {
    "id": "k-ransom-q6",
    "prompt": "What does network segmentation mainly limit?",
    "skills": [
      "k-ransom-prevent"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The use of a stolen password"
      },
      {
        "id": "b",
        "text": "Fraudulent email arriving from the outside world"
      },
      {
        "id": "c",
        "text": "Spread between machines"
      },
      {
        "id": "d",
        "text": "Creation of passwords"
      }
    ]
  },
  {
    "id": "k-ransom-q7",
    "prompt": "Why should an administrator use a separate account for email?",
    "skills": [
      "k-ransom-prevent"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An opened trap does not gain their privileges"
      },
      {
        "id": "b",
        "text": "It stops any trapped message from arriving"
      },
      {
        "id": "c",
        "text": "It removes any further need for making backups"
      },
      {
        "id": "d",
        "text": "It encrypts all messages"
      }
    ]
  },
  {
    "id": "k-ransom-q8",
    "prompt": "Patching Internet-exposed services first reduces a common entry path.",
    "skills": [
      "k-ransom-prevent"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q9",
    "prompt": "Budget for one action: remote access without a second factor, or an awareness wallpaper?",
    "skills": [
      "k-ransom-prevent"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Change nothing at all during this year"
      },
      {
        "id": "b",
        "text": "Change the remote access port"
      },
      {
        "id": "c",
        "text": "Add the second factor to remote access"
      },
      {
        "id": "d",
        "text": "Force a monthly password change"
      }
    ]
  },
  {
    "id": "k-ransom-q10",
    "prompt": "What is an immutable backup?",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A copy made a single time for its whole life"
      },
      {
        "id": "b",
        "text": "A copy that cannot change before a date"
      },
      {
        "id": "c",
        "text": "A copy with no encryption"
      },
      {
        "id": "d",
        "text": "A copy on the same disk"
      }
    ]
  },
  {
    "id": "k-ransom-q11",
    "prompt": "A backup is a share permanently mounted on the server. What is the risk?",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It can no longer be tested"
      },
      {
        "id": "b",
        "text": "It changes format nightly"
      },
      {
        "id": "c",
        "text": "It becomes far too quick to read through"
      },
      {
        "id": "d",
        "text": "Ransomware encrypts it with the rest"
      }
    ]
  },
  {
    "id": "k-ransom-q12",
    "prompt": "A backup never restored can be considered reliable.",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q13",
    "prompt": "What should be rebuilt first after a widespread attack?",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Identity and network"
      },
      {
        "id": "b",
        "text": "The showcase website first"
      },
      {
        "id": "c",
        "text": "The least used applications"
      },
      {
        "id": "d",
        "text": "The oldest archives"
      }
    ]
  },
  {
    "id": "k-ransom-q14",
    "prompt": "What should a restore test check? (several answers)",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The purchase date of the media"
      },
      {
        "id": "b",
        "text": "The size of the copied files"
      },
      {
        "id": "c",
        "text": "Applications restarting"
      },
      {
        "id": "d",
        "text": "Data integrity"
      },
      {
        "id": "e",
        "text": "The time required"
      }
    ]
  },
  {
    "id": "k-ransom-q15",
    "prompt": "Which sign should raise the alarm before encryption?",
    "skills": [
      "k-ransom-detect"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A team meeting"
      },
      {
        "id": "b",
        "text": "Deletion of shadow copies"
      },
      {
        "id": "c",
        "text": "A report being printed"
      },
      {
        "id": "d",
        "text": "An update scheduled during the night"
      }
    ]
  },
  {
    "id": "k-ransom-q16",
    "prompt": "Which early signs should be watched? (several answers)",
    "skills": [
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Abnormal outbound volume"
      },
      {
        "id": "b",
        "text": "Endpoint protection disabled"
      },
      {
        "id": "c",
        "text": "New privileged accounts"
      },
      {
        "id": "d",
        "text": "A logon during office hours"
      },
      {
        "id": "e",
        "text": "A reboot after an update"
      }
    ]
  },
  {
    "id": "k-ransom-q17",
    "prompt": "A suspicious tool removed by antivirus closes the matter for good.",
    "skills": [
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q18",
    "prompt": "What are the volume images Windows uses to restore files called? (two words)",
    "skills": [
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "k-ransom-q19",
    "prompt": "First action on a machine being encrypted?",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Copy all of its files onto the main server"
      },
      {
        "id": "b",
        "text": "Reinstall it immediately from scratch"
      },
      {
        "id": "c",
        "text": "Wait for encryption to finish"
      },
      {
        "id": "d",
        "text": "Isolate it from the network without wiping"
      }
    ]
  },
  {
    "id": "k-ransom-q20",
    "prompt": "What does paying a ransom guarantee?",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No further attack"
      },
      {
        "id": "b",
        "text": "The return of every file"
      },
      {
        "id": "c",
        "text": "Nothing certain"
      },
      {
        "id": "d",
        "text": "Deletion of stolen copies"
      }
    ]
  },
  {
    "id": "k-ransom-q21",
    "prompt": "Internal email remains a safe channel during a widespread attack.",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q22",
    "prompt": "After restoring, the attacker returns within three days. Most likely cause?",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A backup that was simply far too recent"
      },
      {
        "id": "b",
        "text": "Secrets and entry point unchanged"
      },
      {
        "id": "c",
        "text": "Too many disabled accounts"
      },
      {
        "id": "d",
        "text": "Segmentation too strict"
      }
    ]
  },
  {
    "id": "k-ransom-q23",
    "prompt": "Who or what should the crisis plan include? (several answers)",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A backup channel"
      },
      {
        "id": "b",
        "text": "Up-to-date external contacts"
      },
      {
        "id": "c",
        "text": "The decision makers"
      },
      {
        "id": "d",
        "text": "A ransom amount agreed in advance"
      },
      {
        "id": "e",
        "text": "A list of people to blame"
      }
    ]
  },
  {
    "id": "k-ransom-q24",
    "prompt": "What is a tabletop exercise for?",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Checking the integrity of backups"
      },
      {
        "id": "b",
        "text": "Encrypting computers as a precaution"
      },
      {
        "id": "c",
        "text": "Revealing gaps before a real crisis"
      },
      {
        "id": "d",
        "text": "Permanently replacing every backup"
      }
    ]
  },
  {
    "id": "k-ransom-q25",
    "prompt": "Describe a backup strategy that withstands a compromised administrator.",
    "skills": [
      "k-ransom-backup",
      "k-ransom-respond"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "k-ransom-q26",
    "prompt": "Explain why early detection changes the outcome of an attack.",
    "skills": [
      "k-ransom-detect",
      "k-ransom-chain"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "k-ransom-q27",
    "prompt": "Why preserve evidence before rebuilding everything?",
    "skills": [
      "k-ransom-respond",
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To avoid informing anyone"
      },
      {
        "id": "b",
        "text": "To do away with the backups entirely"
      },
      {
        "id": "c",
        "text": "To speed up the rest of the encryption"
      },
      {
        "id": "d",
        "text": "To understand and close the entry point"
      }
    ]
  },
  {
    "id": "k-ransom-q28",
    "prompt": "Using the same accounts for domain and backup makes an attacker’s job easier.",
    "skills": [
      "k-ransom-backup",
      "k-ransom-prevent"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q29",
    "prompt": "What does acceptable data loss define?",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The minimum backup frequency"
      },
      {
        "id": "b",
        "text": "The longest acceptable restart delay"
      },
      {
        "id": "c",
        "text": "The ransom amount one would accept"
      },
      {
        "id": "d",
        "text": "The number of attackers"
      }
    ]
  },
  {
    "id": "k-ransom-q30",
    "prompt": "A data theft may create notification duties even if files are restored.",
    "skills": [
      "k-ransom-respond",
      "k-ransom-chain"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q31",
    "prompt": "Which adjective describes a backup nobody can modify before a set date?",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "k-ransom-q32",
    "prompt": "Why print the crisis sheet?",
    "skills": [
      "k-ransom-prevent",
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It stays readable if everything is down"
      },
      {
        "id": "b",
        "text": "Paper encrypts all of its content by itself"
      },
      {
        "id": "c",
        "text": "It replaces backups"
      },
      {
        "id": "d",
        "text": "The law forbids keeping such files"
      }
    ]
  },
  {
    "id": "k-ransom-q33",
    "prompt": "How do you choose what to restore first?",
    "skills": [
      "k-ransom-backup",
      "k-ransom-prevent"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By server purchase date"
      },
      {
        "id": "b",
        "text": "By the size of the folders only"
      },
      {
        "id": "c",
        "text": "By the activities that cannot wait"
      },
      {
        "id": "d",
        "text": "By the alphabetical order of their names"
      }
    ]
  },
  {
    "id": "k-ransom-q34",
    "prompt": "A new business application must be added to the backup plan.",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q35",
    "prompt": "What should be agreed with an IT provider before an incident?",
    "skills": [
      "k-ransom-detect",
      "k-ransom-prevent"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The password of their own email account"
      },
      {
        "id": "b",
        "text": "Their role, response times and protected access"
      },
      {
        "id": "c",
        "text": "The full list of their other customers"
      },
      {
        "id": "d",
        "text": "A promise that no attack will happen"
      }
    ]
  },
  {
    "id": "k-ransom-q36",
    "prompt": "What is threatening to publish data on top of locking it called? (two words)",
    "skills": [
      "k-ransom-chain"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "k-ransom-q37",
    "prompt": "Who should examine a disabled-protection alert at 3 in the morning?",
    "skills": [
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Nobody before the week starts again"
      },
      {
        "id": "b",
        "text": "Whichever user happens to arrive first"
      },
      {
        "id": "c",
        "text": "The presumed attacker"
      },
      {
        "id": "d",
        "text": "A planned on-call person, without delay"
      }
    ]
  },
  {
    "id": "k-ransom-q38",
    "prompt": "Rebooting all affected machines at random helps understand the attack.",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q39",
    "prompt": "A domain admin account is also used to read email. Which stage is made easier?",
    "skills": [
      "k-ransom-prevent",
      "k-ransom-chain"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Notification to authorities"
      },
      {
        "id": "b",
        "text": "Privilege escalation, immediately"
      },
      {
        "id": "c",
        "text": "Detection by antivirus"
      },
      {
        "id": "d",
        "text": "The complete restoration of the backups"
      }
    ]
  },
  {
    "id": "k-ransom-q40",
    "prompt": "Before restoring, what should be checked on the copy?",
    "skills": [
      "k-ransom-respond",
      "k-ransom-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "That it predates the intrusion or is cleaned"
      },
      {
        "id": "b",
        "text": "That it was recently paid for"
      },
      {
        "id": "c",
        "text": "That it is the largest of them all"
      },
      {
        "id": "d",
        "text": "That it was given a short and clear name"
      }
    ]
  },
  {
    "id": "k-ransom-q41",
    "prompt": "Training staff to report replaces the second authentication factor.",
    "skills": [
      "k-ransom-prevent",
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "truefalse"
  }
];
