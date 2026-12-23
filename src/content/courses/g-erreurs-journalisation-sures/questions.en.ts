// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "g-err-q1",
    "prompt": "The authorisation service does not answer. Which response is safe?",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Refuse access and record the outage"
      },
      {
        "id": "b",
        "text": "Allow access so as not to hinder the user"
      },
      {
        "id": "c",
        "text": "Allow administrators only, unchecked"
      },
      {
        "id": "d",
        "text": "Ignore the error and carry on processing"
      }
    ]
  },
  {
    "id": "g-err-q2",
    "prompt": "Catching every exception and carrying on is good robustness practice.",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "g-err-q3",
    "prompt": "What should be done with an exception the function cannot handle?",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Erase it with an empty block"
      },
      {
        "id": "b",
        "text": "Display it as is on screen"
      },
      {
        "id": "c",
        "text": "Let it rise to the central handler"
      },
      {
        "id": "d",
        "text": "Quietly replace it with a positive result"
      }
    ]
  },
  {
    "id": "g-err-q4",
    "prompt": "Which failed component can most reasonably be ignored?",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The permission check on a record"
      },
      {
        "id": "b",
        "text": "The validation of a payment"
      },
      {
        "id": "c",
        "text": "The password verification"
      },
      {
        "id": "d",
        "text": "An optional item suggestion"
      }
    ]
  },
  {
    "id": "g-err-q5",
    "prompt": "Writing “service.verifie(u) is True” prevents an unexpected value being taken as consent.",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q6",
    "prompt": "When should the behaviour on a failed check be decided?",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "At the very moment the outage finally happens"
      },
      {
        "id": "b",
        "text": "When the function is designed"
      },
      {
        "id": "c",
        "text": "After the first data leak"
      },
      {
        "id": "d",
        "text": "At the next version upgrade"
      }
    ]
  },
  {
    "id": "g-err-q7",
    "prompt": "What should the user see when an internal error occurs?",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The configuration file content"
      },
      {
        "id": "b",
        "text": "A neutral message with a reference"
      },
      {
        "id": "c",
        "text": "The SQL query that failed"
      },
      {
        "id": "d",
        "text": "The full stack trace with all its files"
      }
    ]
  },
  {
    "id": "g-err-q8",
    "prompt": "Why answer the same way for an unknown account and a wrong password?",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To remove the need for logs"
      },
      {
        "id": "b",
        "text": "To speed up password verification a little"
      },
      {
        "id": "c",
        "text": "To avoid storing passwords"
      },
      {
        "id": "d",
        "text": "So as not to reveal which accounts exist"
      }
    ]
  },
  {
    "id": "g-err-q9",
    "prompt": "A very different response time can reveal whether an account exists.",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q10",
    "prompt": "What is the danger of a framework left in debug mode in production?",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It erases old logs"
      },
      {
        "id": "b",
        "text": "It encrypts every response sent twice in a row"
      },
      {
        "id": "c",
        "text": "It exposes the inside of the application"
      },
      {
        "id": "d",
        "text": "It prevents any sign-in"
      }
    ]
  },
  {
    "id": "g-err-q11",
    "prompt": "What is the list of calls leading to an error called? (two words)",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "g-err-q12",
    "prompt": "What can a displayed stack trace reveal? (several answers)",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The server’s weather"
      },
      {
        "id": "b",
        "text": "Query fragments"
      },
      {
        "id": "c",
        "text": "File paths"
      },
      {
        "id": "d",
        "text": "Libraries and versions"
      },
      {
        "id": "e",
        "text": "Developers’ salaries"
      }
    ]
  },
  {
    "id": "g-err-q13",
    "prompt": "What does a transaction guarantee?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Everything commits or everything rolls back"
      },
      {
        "id": "b",
        "text": "The data stays encrypted for as long as it sits in memory"
      },
      {
        "id": "c",
        "text": "The query runs twice as fast"
      },
      {
        "id": "d",
        "text": "The user is authenticated"
      }
    ]
  },
  {
    "id": "g-err-q14",
    "prompt": "Which Python construct closes a file even when an exception occurs?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The while loop placed around the reading code"
      },
      {
        "id": "b",
        "text": "The with block"
      },
      {
        "id": "c",
        "text": "The print function"
      },
      {
        "id": "d",
        "text": "The pass statement"
      }
    ]
  },
  {
    "id": "g-err-q15",
    "prompt": "A network call with no timeout can end up exhausting a service’s resources.",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q16",
    "prompt": "Why must retrying a payment be idempotent?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "So as not to charge twice"
      },
      {
        "id": "b",
        "text": "To change currency"
      },
      {
        "id": "c",
        "text": "To shorten the error message"
      },
      {
        "id": "d",
        "text": "To avoid logging"
      }
    ]
  },
  {
    "id": "g-err-q17",
    "prompt": "Which adjective describes an operation that can be repeated with no extra effect?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "g-err-q18",
    "prompt": "A temporary file holds sensitive data and processing fails. What should be planned?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sending it to the anonymous user"
      },
      {
        "id": "b",
        "text": "Keeping it in place for public inspection"
      },
      {
        "id": "c",
        "text": "Renaming it to a permanent file"
      },
      {
        "id": "d",
        "text": "Its automatic removal even on failure"
      }
    ]
  },
  {
    "id": "g-err-q19",
    "prompt": "What must never be written to a log?",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The outcome of the operation"
      },
      {
        "id": "b",
        "text": "The internal account identifier"
      },
      {
        "id": "c",
        "text": "The typed password"
      },
      {
        "id": "d",
        "text": "The time of the event"
      }
    ]
  },
  {
    "id": "g-err-q20",
    "prompt": "Which events deserve a security log entry? (several answers)",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Failed sign-ins"
      },
      {
        "id": "b",
        "text": "Page zoom level"
      },
      {
        "id": "c",
        "text": "Mouse movement"
      },
      {
        "id": "d",
        "text": "Permission changes"
      },
      {
        "id": "e",
        "text": "Access refusals"
      }
    ]
  },
  {
    "id": "g-err-q21",
    "prompt": "Why avoid logging the whole request object?",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It replaces the database"
      },
      {
        "id": "b",
        "text": "It always slows the network"
      },
      {
        "id": "c",
        "text": "It is impossible to convert into a text string"
      },
      {
        "id": "d",
        "text": "It holds secret headers and fields"
      }
    ]
  },
  {
    "id": "g-err-q22",
    "prompt": "What is the advantage of a structured log?",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It always takes up much less disk space"
      },
      {
        "id": "b",
        "text": "Its fields are easy to search"
      },
      {
        "id": "c",
        "text": "It removes the need for retention"
      },
      {
        "id": "d",
        "text": "It encrypts the written data"
      }
    ]
  },
  {
    "id": "g-err-q23",
    "prompt": "Masking a token before writing is better than restricting log access afterwards.",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q24",
    "prompt": "What should be recorded for a failed sign-in?",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Full content of the form"
      },
      {
        "id": "b",
        "text": "Target account with the password that was tried"
      },
      {
        "id": "c",
        "text": "Target account, origin, time and outcome"
      },
      {
        "id": "d",
        "text": "Session token and address"
      }
    ]
  },
  {
    "id": "g-err-q25",
    "prompt": "What does log injection allow?",
    "skills": [
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Forging misleading fake entries"
      },
      {
        "id": "b",
        "text": "Encrypting the database"
      },
      {
        "id": "c",
        "text": "Increasing the memory of the targeted server"
      },
      {
        "id": "d",
        "text": "Repairing code errors"
      }
    ]
  },
  {
    "id": "g-err-q26",
    "prompt": "How do you stop user input breaking the log format?",
    "skills": [
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Keep only the first letter"
      },
      {
        "id": "b",
        "text": "Escape or strip control characters"
      },
      {
        "id": "c",
        "text": "Cut every input to one hundred characters"
      },
      {
        "id": "d",
        "text": "Add a space at the end"
      }
    ]
  },
  {
    "id": "g-err-q27",
    "prompt": "The application should be able to erase centralised logs freely.",
    "skills": [
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q28",
    "prompt": "What should an authorisation outage test check? (several answers)",
    "skills": [
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A log entry without secrets exists"
      },
      {
        "id": "b",
        "text": "The server restarts at once"
      },
      {
        "id": "c",
        "text": "The response reveals nothing internal"
      },
      {
        "id": "d",
        "text": "Access is refused"
      },
      {
        "id": "e",
        "text": "The error details are displayed"
      }
    ]
  },
  {
    "id": "g-err-q29",
    "prompt": "Thousands of identical errors fill the disk. Which measure fits?",
    "skills": [
      "g-err-integrity"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Delete the security trail"
      },
      {
        "id": "b",
        "text": "Disable all of the application logging completely"
      },
      {
        "id": "c",
        "text": "Show errors to visitors"
      },
      {
        "id": "d",
        "text": "Rate-limit while keeping a counter"
      }
    ]
  },
  {
    "id": "g-err-q30",
    "prompt": "Review: “try: check() except: pass” before a sensitive action. Explain the risk and propose a fix.",
    "skills": [
      "g-err-failclosed",
      "g-err-messages"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "g-err-q31",
    "prompt": "You find session tokens in the logs. What do you do?",
    "skills": [
      "g-err-logging",
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "g-err-q32",
    "prompt": "What is the reference shown with an error message for?",
    "skills": [
      "g-err-messages",
      "g-err-integrity"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Encrypting the response sent"
      },
      {
        "id": "b",
        "text": "Counting site visitors"
      },
      {
        "id": "c",
        "text": "Finding the matching log entry"
      },
      {
        "id": "d",
        "text": "Replacing a password that was lost"
      }
    ]
  },
  {
    "id": "g-err-q33",
    "prompt": "A timeout occurs during a permission check. How should it be treated?",
    "skills": [
      "g-err-failclosed",
      "g-err-resources"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "As a failure: refuse access"
      },
      {
        "id": "b",
        "text": "As a signal to retry forever"
      },
      {
        "id": "c",
        "text": "As an error to ignore"
      },
      {
        "id": "d",
        "text": "As an implicit success"
      }
    ]
  },
  {
    "id": "g-err-q34",
    "prompt": "The more personal data a log holds, the more useful and risk-free it is.",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "g-err-q35",
    "prompt": "Why write a test for a rare error path?",
    "skills": [
      "g-err-integrity",
      "g-err-failclosed"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Running tests then makes any outage impossible"
      },
      {
        "id": "b",
        "text": "It removes the need for logs"
      },
      {
        "id": "c",
        "text": "It speeds up the database"
      },
      {
        "id": "d",
        "text": "Otherwise it never runs before the incident"
      }
    ]
  },
  {
    "id": "g-err-q36",
    "prompt": "What is the role of a central error handler?",
    "skills": [
      "g-err-messages",
      "g-err-failclosed"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Allow any failed operation"
      },
      {
        "id": "b",
        "text": "Log then answer in a neutral way"
      },
      {
        "id": "c",
        "text": "Show the detail to every visitor"
      },
      {
        "id": "d",
        "text": "Hide the errors without ever recording them"
      }
    ]
  },
  {
    "id": "g-err-q37",
    "prompt": "Which patterns should alert a code reviewer? (several answers)",
    "skills": [
      "g-err-failclosed",
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A documented outage test"
      },
      {
        "id": "b",
        "text": "An empty catch block"
      },
      {
        "id": "c",
        "text": "An exception sent to the client"
      },
      {
        "id": "d",
        "text": "A clearly named variable"
      },
      {
        "id": "e",
        "text": "Consent returned after an error"
      }
    ]
  },
  {
    "id": "g-err-q38",
    "prompt": "Filing every event at “error” level helps spot serious incidents.",
    "skills": [
      "g-err-logging",
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q39",
    "prompt": "Which event justifies alerting someone immediately?",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The failure of a security component"
      },
      {
        "id": "b",
        "text": "A single missing page"
      },
      {
        "id": "c",
        "text": "A user signing out"
      },
      {
        "id": "d",
        "text": "A date typed in a badly formed format"
      }
    ]
  },
  {
    "id": "g-err-q40",
    "prompt": "A static analysis tool alone correctly decides whether to refuse or degrade.",
    "skills": [
      "g-err-integrity",
      "g-err-failclosed"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q41",
    "prompt": "A third-party service answers very slowly and requests pile up. Which measure comes first?",
    "skills": [
      "g-err-resources",
      "g-err-failclosed"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Remove logging of the calls"
      },
      {
        "id": "b",
        "text": "Retry every call without limit"
      },
      {
        "id": "c",
        "text": "Set a timeout with safe failure"
      },
      {
        "id": "d",
        "text": "Wait for every reply forever"
      }
    ]
  },
  {
    "id": "g-err-q42",
    "prompt": "What does automatic lock release protect against?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Theft of the application source code"
      },
      {
        "id": "b",
        "text": "Reading of the logs"
      },
      {
        "id": "c",
        "text": "A screen failure"
      },
      {
        "id": "d",
        "text": "A lasting deadlock after an error"
      }
    ]
  }
];
