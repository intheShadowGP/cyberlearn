// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "h-rep-q1",
    "prompt": "Who is a report’s executive summary primarily for?",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Decision makers who set priorities"
      },
      {
        "id": "b",
        "text": "The developer who will write the fix"
      },
      {
        "id": "c",
        "text": "End customers of the tested site"
      },
      {
        "id": "d",
        "text": "Automated scanning tools"
      }
    ]
  },
  {
    "id": "h-rep-q2",
    "prompt": "No finding on a system excluded from scope proves it is secure.",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q3",
    "prompt": "What should the scope and method part state? (several answers)",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The limitations met"
      },
      {
        "id": "b",
        "text": "The tester’s salary"
      },
      {
        "id": "c",
        "text": "The engagement dates"
      },
      {
        "id": "d",
        "text": "The weather during the test"
      },
      {
        "id": "e",
        "text": "The systems tested"
      }
    ]
  },
  {
    "id": "h-rep-q4",
    "prompt": "What belongs in the appendices?",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Only the critical flaws found"
      },
      {
        "id": "b",
        "text": "The main conclusion intended for management"
      },
      {
        "id": "c",
        "text": "The testers’ employment contracts"
      },
      {
        "id": "d",
        "text": "Bulky details and actions to undo"
      }
    ]
  },
  {
    "id": "h-rep-q5",
    "prompt": "What authorises a penetration test?",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The tester’s sincere curiosity about the site"
      },
      {
        "id": "b",
        "text": "A written agreement from the owner"
      },
      {
        "id": "c",
        "text": "A high CVSS score"
      },
      {
        "id": "d",
        "text": "The site being public"
      }
    ]
  },
  {
    "id": "h-rep-q6",
    "prompt": "What makes a finding verifiable?",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A maximum severity rating"
      },
      {
        "id": "b",
        "text": "Only the name of the tool used"
      },
      {
        "id": "c",
        "text": "Reproduction steps and evidence"
      },
      {
        "id": "d",
        "text": "A long theoretical reminder about the flaw"
      }
    ]
  },
  {
    "id": "h-rep-q7",
    "prompt": "A screenshot shows a real user’s password. What should be done?",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Mask it and report the exposure"
      },
      {
        "id": "b",
        "text": "Email it to the team"
      },
      {
        "id": "c",
        "text": "Publish it as it is to convince management"
      },
      {
        "id": "d",
        "text": "Use it for further tests"
      }
    ]
  },
  {
    "id": "h-rep-q8",
    "prompt": "Which elements belong in a complete finding? (several answers)",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The impact"
      },
      {
        "id": "b",
        "text": "The price of the tools"
      },
      {
        "id": "c",
        "text": "The proposed fix"
      },
      {
        "id": "d",
        "text": "The location"
      },
      {
        "id": "e",
        "text": "The tester’s biography"
      }
    ]
  },
  {
    "id": "h-rep-q9",
    "prompt": "Pasting scanner output is enough to establish a finding.",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q10",
    "prompt": "How much data should be extracted to demonstrate improper database access?",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "All passwords"
      },
      {
        "id": "b",
        "text": "The whole database with all of its tables"
      },
      {
        "id": "c",
        "text": "The minimum that proves access"
      },
      {
        "id": "d",
        "text": "The executives’ records"
      }
    ]
  },
  {
    "id": "h-rep-q11",
    "prompt": "What do you call a tool result reporting a flaw that does not exist? (two words)",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "h-rep-q12",
    "prompt": "What does the CVSS base score measure?",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The team’s skill"
      },
      {
        "id": "b",
        "text": "The intrinsic properties of the flaw"
      },
      {
        "id": "c",
        "text": "The revenue that the flaw puts under threat"
      },
      {
        "id": "d",
        "text": "The time the tester spent"
      }
    ]
  },
  {
    "id": "h-rep-q13",
    "prompt": "Two moderate weaknesses together may allow full access.",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q14",
    "prompt": "Two flaws share a score; one is on a public page with health data, the other on an internal tool with no data. What to do?",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Handle them in order of discovery"
      },
      {
        "id": "b",
        "text": "Wait for the score to change"
      },
      {
        "id": "c",
        "text": "Handle the internal one as it is hidden"
      },
      {
        "id": "d",
        "text": "Prioritise the first and say why"
      }
    ]
  },
  {
    "id": "h-rep-q15",
    "prompt": "During the test you find traces of a real intruder. What do you do?",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Quietly add it at the end of the report"
      },
      {
        "id": "b",
        "text": "Chase the intruder yourself"
      },
      {
        "id": "c",
        "text": "Erase the traces to be safe"
      },
      {
        "id": "d",
        "text": "Alert the agreed contact at once"
      }
    ]
  },
  {
    "id": "h-rep-q16",
    "prompt": "On what scale is a CVSS score expressed?",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "From 0 to 10"
      },
      {
        "id": "b",
        "text": "From 1 to 5"
      },
      {
        "id": "c",
        "text": "From 0 to 100"
      },
      {
        "id": "d",
        "text": "From A to F"
      }
    ]
  },
  {
    "id": "h-rep-q17",
    "prompt": "Which acronym names the vulnerability scoring system maintained by FIRST?",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "h-rep-q18",
    "prompt": "Which recommendation is actionable?",
    "skills": [
      "h-rep-fix"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Be more careful in future"
      },
      {
        "id": "b",
        "text": "Buy a protection product"
      },
      {
        "id": "c",
        "text": "Check invoice ownership on the server"
      },
      {
        "id": "d",
        "text": "Strengthen the overall security of the site"
      }
    ]
  },
  {
    "id": "h-rep-q19",
    "prompt": "The same authorisation flaw appears on ten pages. What to recommend?",
    "skills": [
      "h-rep-fix"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Deleting the ten pages"
      },
      {
        "id": "b",
        "text": "A shared check treating the cause"
      },
      {
        "id": "c",
        "text": "Hiding the links in the menu"
      },
      {
        "id": "d",
        "text": "Ten patches with no link between them"
      }
    ]
  },
  {
    "id": "h-rep-q20",
    "prompt": "The full fix will take a year. What should be proposed?",
    "skills": [
      "h-rep-fix"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Remove the finding from the report"
      },
      {
        "id": "b",
        "text": "Change nothing during that whole year"
      },
      {
        "id": "c",
        "text": "Lower the score while waiting"
      },
      {
        "id": "d",
        "text": "A compensating measure right away"
      }
    ]
  },
  {
    "id": "h-rep-q21",
    "prompt": "A good recommendation states how to check it was applied.",
    "skills": [
      "h-rep-fix"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q22",
    "prompt": "What do you call the underlying reason for a flaw? (two words)",
    "skills": [
      "h-rep-fix"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "h-rep-q23",
    "prompt": "What is a retest?",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An attack on the tester"
      },
      {
        "id": "b",
        "text": "A check performed after the fix"
      },
      {
        "id": "c",
        "text": "A second report identical to the first"
      },
      {
        "id": "d",
        "text": "A test without authorisation"
      }
    ]
  },
  {
    "id": "h-rep-q24",
    "prompt": "A ticket marked “done” proves the flaw is fixed.",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q25",
    "prompt": "What is needed to accept a risk properly?",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Deleting the finding from the report"
      },
      {
        "id": "b",
        "text": "A few weeks of silence"
      },
      {
        "id": "c",
        "text": "An owner, a reason and a review date"
      },
      {
        "id": "d",
        "text": "A verbal agreement between two developers"
      }
    ]
  },
  {
    "id": "h-rep-q26",
    "prompt": "What should each finding carry in tracking? (several answers)",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A marketing slogan"
      },
      {
        "id": "b",
        "text": "The time spent testing"
      },
      {
        "id": "c",
        "text": "A due date"
      },
      {
        "id": "d",
        "text": "An owner"
      },
      {
        "id": "e",
        "text": "A progress status"
      }
    ]
  },
  {
    "id": "h-rep-q27",
    "prompt": "The retest no longer reproduces the exact attack but a variant still works. Conclusion?",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The flaw remains open"
      },
      {
        "id": "b",
        "text": "The score must drop to zero"
      },
      {
        "id": "c",
        "text": "The flaw is fully fixed"
      },
      {
        "id": "d",
        "text": "The initial report was wrong"
      }
    ]
  },
  {
    "id": "h-rep-q28",
    "prompt": "What to do with test accounts created during the engagement?",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Forget them in the application"
      },
      {
        "id": "b",
        "text": "Keep them active for the next time"
      },
      {
        "id": "c",
        "text": "List them and confirm their removal"
      },
      {
        "id": "d",
        "text": "Give them to another client"
      }
    ]
  },
  {
    "id": "h-rep-q29",
    "prompt": "Draft the structure of a finding for a page showing another user’s data, and justify its priority.",
    "skills": [
      "h-rep-finding",
      "h-rep-severity"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "h-rep-q30",
    "prompt": "Management refuses to fix an important flaw for lack of budget. How do you respond?",
    "skills": [
      "h-rep-fix",
      "h-rep-follow"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "h-rep-q31",
    "prompt": "Why protect the report itself?",
    "skills": [
      "h-rep-structure",
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It describes how to exploit the flaws"
      },
      {
        "id": "b",
        "text": "It encrypts the servers"
      },
      {
        "id": "c",
        "text": "It replaces backups"
      },
      {
        "id": "d",
        "text": "It contains the full source code of the site"
      }
    ]
  },
  {
    "id": "h-rep-q32",
    "prompt": "Fix deadlines should be set with the organisation according to priority.",
    "skills": [
      "h-rep-severity",
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q33",
    "prompt": "Recommending “strengthen security” is enough if the flaw is well described.",
    "skills": [
      "h-rep-fix",
      "h-rep-structure"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q34",
    "prompt": "Which finding title is the most useful?",
    "skills": [
      "h-rep-finding",
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Problem number seven on the list of findings"
      },
      {
        "id": "b",
        "text": "Vulnerability detected"
      },
      {
        "id": "c",
        "text": "Security to be reviewed"
      },
      {
        "id": "d",
        "text": "A customer can read another’s invoice"
      }
    ]
  },
  {
    "id": "h-rep-q35",
    "prompt": "Why send a draft to the technical team?",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To avoid holding a debrief"
      },
      {
        "id": "b",
        "text": "To correct errors before the final version"
      },
      {
        "id": "c",
        "text": "To obtain permission to test"
      },
      {
        "id": "d",
        "text": "Getting the awkward findings removed from the report"
      }
    ]
  },
  {
    "id": "h-rep-q36",
    "prompt": "Which wording suits a finding?",
    "skills": [
      "h-rep-finding",
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The authorisation check is missing"
      },
      {
        "id": "b",
        "text": "This mistake is unforgivable"
      },
      {
        "id": "c",
        "text": "The developer did a bad job"
      },
      {
        "id": "d",
        "text": "The team understands nothing here"
      }
    ]
  },
  {
    "id": "h-rep-q37",
    "prompt": "Mentioning defences that held up is useless in a report.",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q38",
    "prompt": "How should a debrief usefully end?",
    "skills": [
      "h-rep-structure",
      "h-rep-severity"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By reading all the appendices"
      },
      {
        "id": "b",
        "text": "By saying nothing about priorities"
      },
      {
        "id": "c",
        "text": "With dated, assigned next steps"
      },
      {
        "id": "d",
        "text": "With an even more spectacular demonstration"
      }
    ]
  },
  {
    "id": "h-rep-q39",
    "prompt": "A critical flaw is confirmed and the fix needs two weeks. What do you propose at the debrief?",
    "skills": [
      "h-rep-severity",
      "h-rep-fix"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Keep quiet until the fix"
      },
      {
        "id": "b",
        "text": "Close the affected function meanwhile"
      },
      {
        "id": "c",
        "text": "Delete the whole website"
      },
      {
        "id": "d",
        "text": "Simply wait for the next yearly audit"
      }
    ]
  },
  {
    "id": "h-rep-q40",
    "prompt": "Dated evidence helps understand when the behaviour was observed.",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q41",
    "prompt": "When should an accepted risk be reviewed?",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Never, because the decision taken is final"
      },
      {
        "id": "b",
        "text": "Only after a data leak"
      },
      {
        "id": "c",
        "text": "When the tester changes employer"
      },
      {
        "id": "d",
        "text": "On the planned date or if context changes"
      }
    ]
  },
  {
    "id": "h-rep-q42",
    "prompt": "How can you tell whether remediation improves across engagements?",
    "skills": [
      "h-rep-fix",
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Count the total number of report pages"
      },
      {
        "id": "b",
        "text": "Track findings that keep coming back"
      },
      {
        "id": "c",
        "text": "Measure meeting length"
      },
      {
        "id": "d",
        "text": "Compare the fonts used"
      }
    ]
  }
];
