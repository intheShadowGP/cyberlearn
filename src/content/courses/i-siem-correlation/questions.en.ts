// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "i-siem-q1",
    "prompt": "Where do you start when choosing which logs to collect?",
    "skills": [
      "i-siem-sources"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By the formats easiest to read"
      },
      {
        "id": "b",
        "text": "From the scenarios you want to detect"
      },
      {
        "id": "c",
        "text": "From the price of available disk"
      },
      {
        "id": "d",
        "text": "From the largest source on the whole network"
      }
    ]
  },
  {
    "id": "i-siem-q2",
    "prompt": "Which source best shows password guessing against remote access?",
    "skills": [
      "i-siem-sources"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The access logs of the public website"
      },
      {
        "id": "b",
        "text": "The catalogue of purchased software"
      },
      {
        "id": "c",
        "text": "The VPN authentication logs"
      },
      {
        "id": "d",
        "text": "The server room temperature"
      }
    ]
  },
  {
    "id": "i-siem-q3",
    "prompt": "A rule may stay silent because the expected event is never logged.",
    "skills": [
      "i-siem-sources"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q4",
    "prompt": "Which sources help spot a data leak? (several answers)",
    "skills": [
      "i-siem-sources"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The holiday list"
      },
      {
        "id": "b",
        "text": "Proxy logs"
      },
      {
        "id": "c",
        "text": "File share accesses"
      },
      {
        "id": "d",
        "text": "DNS queries"
      },
      {
        "id": "e",
        "text": "The office floor plan"
      }
    ]
  },
  {
    "id": "i-siem-q5",
    "prompt": "What is a SIEM in everyday use?",
    "skills": [
      "i-siem-sources"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A backup file format"
      },
      {
        "id": "b",
        "text": "An antivirus installed separately on each phone"
      },
      {
        "id": "c",
        "text": "A disk encryption protocol"
      },
      {
        "id": "d",
        "text": "A platform centralising and analysing events"
      }
    ]
  },
  {
    "id": "i-siem-q6",
    "prompt": "Budget forces a choice between two sources. Which criterion is most relevant?",
    "skills": [
      "i-siem-sources",
      "i-siem-rules"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The priority scenarios it makes visible"
      },
      {
        "id": "b",
        "text": "Alphabetical order of names"
      },
      {
        "id": "c",
        "text": "The length of the lines produced"
      },
      {
        "id": "d",
        "text": "How long the vendor selling the product has existed"
      }
    ]
  },
  {
    "id": "i-siem-q7",
    "prompt": "What is log normalisation for?",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Giving the same names to the same information"
      },
      {
        "id": "b",
        "text": "Deleting at once all the events that are deemed too old"
      },
      {
        "id": "c",
        "text": "Encrypting the sources’ disks"
      },
      {
        "id": "d",
        "text": "Speeding up slow clocks"
      }
    ]
  },
  {
    "id": "i-siem-q8",
    "prompt": "After a firewall update the “source address” field is empty. Likely cause?",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The SIEM erased the IP addresses"
      },
      {
        "id": "b",
        "text": "The format changed and parsing fails"
      },
      {
        "id": "c",
        "text": "The attackers have completely stopped all of their activity"
      },
      {
        "id": "d",
        "text": "Daylight saving time was applied"
      }
    ]
  },
  {
    "id": "i-siem-q9",
    "prompt": "What is the usual word for extracting fields from a raw line? (ends in …ing)",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "i-siem-q10",
    "prompt": "Centralised logs may contain sensitive data that needs protection.",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q11",
    "prompt": "Where should a token appearing in logs preferably be masked?",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "After ten years of retention"
      },
      {
        "id": "b",
        "text": "Only on the screen of the analyst viewing it"
      },
      {
        "id": "c",
        "text": "In the annual report only"
      },
      {
        "id": "d",
        "text": "At the source or at collection"
      }
    ]
  },
  {
    "id": "i-siem-q12",
    "prompt": "Which steps belong to the processing chain? (several answers)",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Screen defragmentation"
      },
      {
        "id": "b",
        "text": "Indexing"
      },
      {
        "id": "c",
        "text": "Normalisation"
      },
      {
        "id": "d",
        "text": "Manually powering on each line"
      },
      {
        "id": "e",
        "text": "Collection"
      }
    ]
  },
  {
    "id": "i-siem-q13",
    "prompt": "Before correlating, what does a common time across all sources bring?",
    "skills": [
      "i-siem-health"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To encrypt communications"
      },
      {
        "id": "b",
        "text": "A reduction of the total size of retained logs"
      },
      {
        "id": "c",
        "text": "To order events correctly"
      },
      {
        "id": "d",
        "text": "To avoid storing alerts"
      }
    ]
  },
  {
    "id": "i-siem-q14",
    "prompt": "Which protocol synchronises clocks on a network? (acronym)",
    "skills": [
      "i-siem-health"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "i-siem-q15",
    "prompt": "Which time zone is preferable for storing timestamps of distributed sources?",
    "skills": [
      "i-siem-health"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No time at all, only the date"
      },
      {
        "id": "b",
        "text": "Each site’s local time, unmarked"
      },
      {
        "id": "c",
        "text": "The analyst workstation time"
      },
      {
        "id": "d",
        "text": "Coordinated universal time, UTC"
      }
    ]
  },
  {
    "id": "i-siem-q16",
    "prompt": "Events arrive three hours late. What effect on a rule looking at the last ten minutes?",
    "skills": [
      "i-siem-health",
      "i-siem-rules"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It fixes the timestamp by itself"
      },
      {
        "id": "b",
        "text": "It counts them three times in a row"
      },
      {
        "id": "c",
        "text": "It may never take them into account"
      },
      {
        "id": "d",
        "text": "It automatically becomes more accurate"
      }
    ]
  },
  {
    "id": "i-siem-q17",
    "prompt": "A critical source that stops sending events deserves an alert.",
    "skills": [
      "i-siem-health"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q18",
    "prompt": "Which indicator reveals badly interpreted events?",
    "skills": [
      "i-siem-health"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The length of passwords"
      },
      {
        "id": "b",
        "text": "The share of unparsed events"
      },
      {
        "id": "c",
        "text": "The total number of alerts raised"
      },
      {
        "id": "d",
        "text": "The number of windows open on the analyst workstation"
      }
    ]
  },
  {
    "id": "i-siem-q19",
    "prompt": "What does a threshold rule do?",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It alerts above a count within a window"
      },
      {
        "id": "b",
        "text": "It permanently blocks all traffic from the source"
      },
      {
        "id": "c",
        "text": "It erases repeated events"
      },
      {
        "id": "d",
        "text": "It changes the targeted password"
      }
    ]
  },
  {
    "id": "i-siem-q20",
    "prompt": "What is a correlation?",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Linking several events together"
      },
      {
        "id": "b",
        "text": "Updating a collection agent"
      },
      {
        "id": "c",
        "text": "The compression of a log file before archiving it"
      },
      {
        "id": "d",
        "text": "Removing duplicate accounts"
      }
    ]
  },
  {
    "id": "i-siem-q21",
    "prompt": "A source tries one password on 500 accounts. Which rule detects it?",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Counting the failures of each account separately"
      },
      {
        "id": "b",
        "text": "Watching the size of received files"
      },
      {
        "id": "c",
        "text": "Counting distinct accounts targeted per source"
      },
      {
        "id": "d",
        "text": "Alerting only after a backup"
      }
    ]
  },
  {
    "id": "i-siem-q22",
    "prompt": "Which open format describes detection rules independently of the product?",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "i-siem-q23",
    "prompt": "Testing a rule with events that must not trigger it is useful.",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q24",
    "prompt": "What makes it possible to link two events? (several answers)",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A common field such as the account"
      },
      {
        "id": "b",
        "text": "Closeness in time"
      },
      {
        "id": "c",
        "text": "A file of the same size"
      },
      {
        "id": "d",
        "text": "The same severity level"
      }
    ]
  },
  {
    "id": "i-siem-q25",
    "prompt": "What is a false positive?",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A log that arrived late"
      },
      {
        "id": "b",
        "text": "An account with no password"
      },
      {
        "id": "c",
        "text": "A real attack that triggered no rule at all"
      },
      {
        "id": "d",
        "text": "An alert with no malicious activity"
      }
    ]
  },
  {
    "id": "i-siem-q26",
    "prompt": "How should noise from a nightly backup alert be reduced?",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Excluding all servers"
      },
      {
        "id": "b",
        "text": "A narrow, dated, justified exception"
      },
      {
        "id": "c",
        "text": "Deleting night-time logs"
      },
      {
        "id": "d",
        "text": "Switching off the whole rule that fired"
      }
    ]
  },
  {
    "id": "i-siem-q27",
    "prompt": "What should an actionable alert contain?",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The facts, the target and what to check"
      },
      {
        "id": "b",
        "text": "The list of all rules"
      },
      {
        "id": "c",
        "text": "Only the generation time"
      },
      {
        "id": "d",
        "text": "A bare error code without any explanation"
      }
    ]
  },
  {
    "id": "i-siem-q28",
    "prompt": "The more alerts a platform produces, the better it protects.",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q29",
    "prompt": "Two identical alerts target a test account and an administrator account. How should they be handled?",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Always handle the very oldest alert first"
      },
      {
        "id": "b",
        "text": "Merge both unread"
      },
      {
        "id": "c",
        "text": "Prioritise by the value of the target"
      },
      {
        "id": "d",
        "text": "Ignore the administrator one"
      }
    ]
  },
  {
    "id": "i-siem-q30",
    "prompt": "Which measures track rule quality? (several answers)",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Total size of the logs"
      },
      {
        "id": "b",
        "text": "Daily alert volume"
      },
      {
        "id": "c",
        "text": "Number of rules written"
      },
      {
        "id": "d",
        "text": "False positive share per rule"
      },
      {
        "id": "e",
        "text": "Time to pick up"
      }
    ]
  },
  {
    "id": "i-siem-q31",
    "prompt": "Design an account takeover detection from the directory and VPN, then explain how to limit false positives.",
    "skills": [
      "i-siem-rules",
      "i-siem-noise"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "i-siem-q32",
    "prompt": "How do you regularly check that the SIEM still sees what it is supposed to?",
    "skills": [
      "i-siem-health",
      "i-siem-sources"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "i-siem-q33",
    "prompt": "Why version detection rules?",
    "skills": [
      "i-siem-rules",
      "i-siem-health"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To increase the overall speed of the network"
      },
      {
        "id": "b",
        "text": "To know who changed what and roll back"
      },
      {
        "id": "c",
        "text": "To avoid synchronising time"
      },
      {
        "id": "d",
        "text": "To delete old logs"
      }
    ]
  },
  {
    "id": "i-siem-q34",
    "prompt": "Excluding a service account entirely from a rule is better than an exception limited to its server.",
    "skills": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q35",
    "prompt": "How does a server often forward its logs to the platform?",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By printing then scanning"
      },
      {
        "id": "b",
        "text": "By a monthly email written entirely by hand"
      },
      {
        "id": "c",
        "text": "Only by a daily USB stick"
      },
      {
        "id": "d",
        "text": "Through an agent or network forwarding"
      }
    ]
  },
  {
    "id": "i-siem-q36",
    "prompt": "What is alert triage?",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sorting the alerts in alphabetical order"
      },
      {
        "id": "b",
        "text": "Translating the logs into another language"
      },
      {
        "id": "c",
        "text": "A first assessment to decide what comes next"
      },
      {
        "id": "d",
        "text": "Automatically deleting old alerts"
      }
    ]
  },
  {
    "id": "i-siem-q37",
    "prompt": "The same inventory tool is reported every day as a scan. What should be done?",
    "skills": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Adjust the rule with a precise exception"
      },
      {
        "id": "b",
        "text": "Ignore all scans from now on"
      },
      {
        "id": "c",
        "text": "Close this alert by hand every time, forever"
      },
      {
        "id": "d",
        "text": "Stop collecting network logs"
      }
    ]
  },
  {
    "id": "i-siem-q38",
    "prompt": "Closing an alert without recording why makes the next colleague’s work easier.",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q39",
    "prompt": "An intrusion that began four months ago is discovered. Logs are kept one month. Consequence?",
    "skills": [
      "i-siem-health",
      "i-siem-sources"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The intrusion is automatically stopped"
      },
      {
        "id": "b",
        "text": "Old logs come back on request"
      },
      {
        "id": "c",
        "text": "Correlation becomes more accurate than before"
      },
      {
        "id": "d",
        "text": "The entry point can no longer be reconstructed"
      }
    ]
  },
  {
    "id": "i-siem-q40",
    "prompt": "Keeping all logs with no limit is the safest and cheapest solution.",
    "skills": [
      "i-siem-pipeline",
      "i-siem-sources"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q41",
    "prompt": "Which context helps triage an alert? (several answers)",
    "skills": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The version of the collection product"
      },
      {
        "id": "b",
        "text": "Recent alerts on the target"
      },
      {
        "id": "c",
        "text": "Maintenance planned that day"
      },
      {
        "id": "d",
        "text": "The total number of active rules"
      },
      {
        "id": "e",
        "text": "The role of the account concerned"
      }
    ]
  },
  {
    "id": "i-siem-q42",
    "prompt": "Why go back to the original logs during triage?",
    "skills": [
      "i-siem-pipeline",
      "i-siem-health"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It resets the clocks of the sources"
      },
      {
        "id": "b",
        "text": "Automatic parsing may have distorted the facts"
      },
      {
        "id": "c",
        "text": "The platform erases the alert once read"
      },
      {
        "id": "d",
        "text": "Rules require a signed printed copy"
      }
    ]
  }
];
