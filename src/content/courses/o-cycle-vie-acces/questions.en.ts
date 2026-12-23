// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "o-life-q1",
    "prompt": "What does the “joiner, mover, leaver” cycle refer to?",
    "skills": [
      "o-life-jml"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Incident detection, response and recovery"
      },
      {
        "id": "b",
        "text": "Arrival, job change and departure"
      },
      {
        "id": "c",
        "text": "Backup, restore and archiving"
      },
      {
        "id": "d",
        "text": "Installing, updating and removing software"
      }
    ]
  },
  {
    "id": "o-life-q2",
    "prompt": "Which step most often causes rights to pile up?",
    "skills": [
      "o-life-jml"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Renewing a password"
      },
      {
        "id": "b",
        "text": "Booking annual leave"
      },
      {
        "id": "c",
        "text": "A newcomer’s first sign-in"
      },
      {
        "id": "d",
        "text": "The move to another job"
      }
    ]
  },
  {
    "id": "o-life-q3",
    "prompt": "What is the first action on the account at departure time?",
    "skills": [
      "o-life-jml"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Disable it and close sessions"
      },
      {
        "id": "b",
        "text": "Wait for the quarterly review"
      },
      {
        "id": "c",
        "text": "Delete it with all its data"
      },
      {
        "id": "d",
        "text": "Give it to the replacement"
      }
    ]
  },
  {
    "id": "o-life-q4",
    "prompt": "Disabling the directory account guarantees the immediate end of all access.",
    "skills": [
      "o-life-jml"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "o-life-q5",
    "prompt": "Besides the account, what must be handled when an administrator leaves? (several answers)",
    "skills": [
      "o-life-jml"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The weather history"
      },
      {
        "id": "b",
        "text": "Their access keys and tokens"
      },
      {
        "id": "c",
        "text": "Shared secrets they knew"
      },
      {
        "id": "d",
        "text": "Scheduled jobs in their name"
      },
      {
        "id": "e",
        "text": "Emails already read and archived"
      }
    ]
  },
  {
    "id": "o-life-q6",
    "prompt": "Where should the trigger for joiner and leaver actions come from?",
    "skills": [
      "o-life-jml"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "From a yearly audit only"
      },
      {
        "id": "b",
        "text": "From a newcomer’s complaint"
      },
      {
        "id": "c",
        "text": "From a source of truth such as HR"
      },
      {
        "id": "d",
        "text": "From the mere memory of the technical team in place"
      }
    ]
  },
  {
    "id": "o-life-q7",
    "prompt": "Contractors must also have an access end date.",
    "skills": [
      "o-life-jml"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "o-life-q8",
    "prompt": "Which three-letter acronym names the joiner, mover, leaver cycle?",
    "skills": [
      "o-life-jml"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "o-life-q9",
    "prompt": "What does least privilege mean?",
    "skills": [
      "o-life-roles"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Reserving IT to managers"
      },
      {
        "id": "b",
        "text": "Granting only what the task requires"
      },
      {
        "id": "c",
        "text": "Systematically denying all access to newcomers"
      },
      {
        "id": "d",
        "text": "Giving everyone the same rights"
      }
    ]
  },
  {
    "id": "o-life-q10",
    "prompt": "In RBAC, what are permissions attached to?",
    "skills": [
      "o-life-roles"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To roles"
      },
      {
        "id": "b",
        "text": "To passwords"
      },
      {
        "id": "c",
        "text": "To time zones"
      },
      {
        "id": "d",
        "text": "To IP addresses"
      }
    ]
  },
  {
    "id": "o-life-q11",
    "prompt": "Why avoid “copying a colleague’s rights”?",
    "skills": [
      "o-life-roles"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The colleague then loses their own rights"
      },
      {
        "id": "b",
        "text": "Copying the rights is technically impossible to carry out"
      },
      {
        "id": "c",
        "text": "Their accumulated exceptions are copied too"
      },
      {
        "id": "d",
        "text": "It disables access logs"
      }
    ]
  },
  {
    "id": "o-life-q12",
    "prompt": "Creating a different role for each person simplifies management.",
    "skills": [
      "o-life-roles"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "o-life-q13",
    "prompt": "Someone must exceptionally export data for one week. Which grant fits?",
    "skills": [
      "o-life-roles"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A permanent administrator role over the whole application"
      },
      {
        "id": "b",
        "text": "A right opened to the whole department"
      },
      {
        "id": "c",
        "text": "An authorised colleague’s account"
      },
      {
        "id": "d",
        "text": "A temporary right with an end date"
      }
    ]
  },
  {
    "id": "o-life-q14",
    "prompt": "A matrix has 300 roles for 120 people. What does that suggest?",
    "skills": [
      "o-life-roles"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The roles need simplifying"
      },
      {
        "id": "b",
        "text": "No review is needed any more"
      },
      {
        "id": "c",
        "text": "Least privilege is necessarily perfect"
      },
      {
        "id": "d",
        "text": "All accounts should be deleted"
      }
    ]
  },
  {
    "id": "o-life-q15",
    "prompt": "Which acronym names role-based access control?",
    "skills": [
      "o-life-roles"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "o-life-q16",
    "prompt": "A right that is no longer needed is a risk even if its holder never uses it.",
    "skills": [
      "o-life-roles"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "o-life-q17",
    "prompt": "Who must never approve an access request?",
    "skills": [
      "o-life-request"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The requester’s manager"
      },
      {
        "id": "b",
        "text": "A named deputy"
      },
      {
        "id": "c",
        "text": "The person making it"
      },
      {
        "id": "d",
        "text": "The resource owner"
      }
    ]
  },
  {
    "id": "o-life-q18",
    "prompt": "Which example illustrates separation of duties?",
    "skills": [
      "o-life-request"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Keeping servers in two rooms"
      },
      {
        "id": "b",
        "text": "Creating a supplier and paying: two people"
      },
      {
        "id": "c",
        "text": "The owner of the resource concerned by the request"
      },
      {
        "id": "d",
        "text": "Changing password every month"
      }
    ]
  },
  {
    "id": "o-life-q19",
    "prompt": "A three-person non-profit cannot separate accounting duties. Which measure compensates best?",
    "skills": [
      "o-life-request"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A longer password for everyone"
      },
      {
        "id": "b",
        "text": "Removing operation logs"
      },
      {
        "id": "c",
        "text": "A written pledge of trust between members"
      },
      {
        "id": "d",
        "text": "A regular check by another person"
      }
    ]
  },
  {
    "id": "o-life-q20",
    "prompt": "What should an access request state? (several answers)",
    "skills": [
      "o-life-request"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The requested scope"
      },
      {
        "id": "b",
        "text": "The need to be met"
      },
      {
        "id": "c",
        "text": "The wanted duration"
      },
      {
        "id": "d",
        "text": "The current password"
      },
      {
        "id": "e",
        "text": "The person’s length of service"
      }
    ]
  },
  {
    "id": "o-life-q21",
    "prompt": "Temporary privileged access shortens the time a compromised account holds that privilege.",
    "skills": [
      "o-life-request"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "o-life-q22",
    "prompt": "What role does a resource owner play in approval?",
    "skills": [
      "o-life-request"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "They draft employment contracts"
      },
      {
        "id": "b",
        "text": "They type the requester’s password themselves on their behalf"
      },
      {
        "id": "c",
        "text": "They accept or refuse the risk on their resource"
      },
      {
        "id": "d",
        "text": "They delete other departments’ accounts"
      }
    ]
  },
  {
    "id": "o-life-q23",
    "prompt": "What is a service account for?",
    "skills": [
      "o-life-accounts"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Letting a passing visitor sign in to the company network"
      },
      {
        "id": "b",
        "text": "Running an application or a job"
      },
      {
        "id": "c",
        "text": "Storing workstation backups"
      },
      {
        "id": "d",
        "text": "Replacing employee accounts"
      }
    ]
  },
  {
    "id": "o-life-q24",
    "prompt": "What is an orphan account?",
    "skills": [
      "o-life-accounts"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An active account with no owner"
      },
      {
        "id": "b",
        "text": "An account protected by two factors"
      },
      {
        "id": "c",
        "text": "An account created less than a day ago"
      },
      {
        "id": "d",
        "text": "An account used every morning"
      }
    ]
  },
  {
    "id": "o-life-q25",
    "prompt": "A shared administrator account lets each action be attributed to a person.",
    "skills": [
      "o-life-accounts"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "o-life-q26",
    "prompt": "Which measures suit a service account? (several answers)",
    "skills": [
      "o-life-accounts"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Interactive login forbidden"
      },
      {
        "id": "b",
        "text": "Administrator rights by default"
      },
      {
        "id": "c",
        "text": "Secrets kept in a vault"
      },
      {
        "id": "d",
        "text": "A named owner"
      },
      {
        "id": "e",
        "text": "A password posted on the wall"
      }
    ]
  },
  {
    "id": "o-life-q27",
    "prompt": "How should an emergency account be framed?",
    "skills": [
      "o-life-accounts"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No monitoring, to stay discreet"
      },
      {
        "id": "b",
        "text": "Password shared with the whole department"
      },
      {
        "id": "c",
        "text": "Daily use of the account in order to keep it alive"
      },
      {
        "id": "d",
        "text": "Separate protection, alert on each use and tests"
      }
    ]
  },
  {
    "id": "o-life-q28",
    "prompt": "A nightly job runs under the personal account of someone leaving. What is the problem?",
    "skills": [
      "o-life-accounts"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The network will be saturated by morning"
      },
      {
        "id": "b",
        "text": "It will stop or keep an access that must be cut"
      },
      {
        "id": "c",
        "text": "It will from now on run twice during every single night"
      },
      {
        "id": "d",
        "text": "Backups will become public"
      }
    ]
  },
  {
    "id": "o-life-q29",
    "prompt": "What do you call an active account nobody is responsible for? (one word before “account”)",
    "skills": [
      "o-life-accounts"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "o-life-q30",
    "prompt": "What is the purpose of an access review?",
    "skills": [
      "o-life-review"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Changing all the users’ passwords at once"
      },
      {
        "id": "b",
        "text": "Granting everyone the same rights"
      },
      {
        "id": "c",
        "text": "Confirming each right is still needed"
      },
      {
        "id": "d",
        "text": "Replacing backups"
      }
    ]
  },
  {
    "id": "o-life-q31",
    "prompt": "Why are reviews sometimes approved wholesale?",
    "skills": [
      "o-life-review"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The list is too long and unreadable"
      },
      {
        "id": "b",
        "text": "Rights can never change"
      },
      {
        "id": "c",
        "text": "The reviewer has no account"
      },
      {
        "id": "d",
        "text": "The law forbids removing a right already granted to someone"
      }
    ]
  },
  {
    "id": "o-life-q32",
    "prompt": "Which information helps a reviewer decide? (several answers)",
    "skills": [
      "o-life-review"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The date of last use"
      },
      {
        "id": "b",
        "text": "The screen serial number"
      },
      {
        "id": "c",
        "text": "The office size"
      },
      {
        "id": "d",
        "text": "The right described in business terms"
      },
      {
        "id": "e",
        "text": "The deviation from the role"
      }
    ]
  },
  {
    "id": "o-life-q33",
    "prompt": "A review is complete once decisions are made, even if no removal is executed.",
    "skills": [
      "o-life-review"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "o-life-q34",
    "prompt": "Which element is most often missing from review evidence?",
    "skills": [
      "o-life-review"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The planned date of the next review"
      },
      {
        "id": "b",
        "text": "The complete list of applications"
      },
      {
        "id": "c",
        "text": "The name of the person running the review"
      },
      {
        "id": "d",
        "text": "The check that removals actually happened"
      }
    ]
  },
  {
    "id": "o-life-q35",
    "prompt": "Which indicator shows how fast departures are handled?",
    "skills": [
      "o-life-review"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The average meeting length"
      },
      {
        "id": "b",
        "text": "The delay between departure and cut-off"
      },
      {
        "id": "c",
        "text": "The total number of emails sent by the department"
      },
      {
        "id": "d",
        "text": "The size of the directory database"
      }
    ]
  },
  {
    "id": "o-life-q36",
    "prompt": "An employee moves from support to accounting. Describe how to handle their access.",
    "skills": [
      "o-life-jml",
      "o-life-roles"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "o-life-q37",
    "prompt": "You find 30 service accounts with no owner. How do you proceed without causing an outage?",
    "skills": [
      "o-life-accounts",
      "o-life-review"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "o-life-q38",
    "prompt": "What does keeping requests and approvals allow?",
    "skills": [
      "o-life-review"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Removing the need for reviews"
      },
      {
        "id": "b",
        "text": "Encrypting typed passwords"
      },
      {
        "id": "c",
        "text": "Explaining who granted a right and why"
      },
      {
        "id": "d",
        "text": "Speeding up the processor of the server"
      }
    ]
  },
  {
    "id": "o-life-q39",
    "prompt": "Why must grant logs be out of reach of the administrators they describe?",
    "skills": [
      "o-life-request",
      "o-life-review"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To avoid naming an owner"
      },
      {
        "id": "b",
        "text": "To save disk space"
      },
      {
        "id": "c",
        "text": "To make every one of their daily sign-ins noticeably faster"
      },
      {
        "id": "d",
        "text": "So they cannot erase their own additions"
      }
    ]
  },
  {
    "id": "o-life-q40",
    "prompt": "Tracing access permits keeping that data with no time limit.",
    "skills": [
      "o-life-review"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "o-life-q41",
    "prompt": "An alert on additions to a very sensitive group allows reacting before the next review.",
    "skills": [
      "o-life-request"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "o-life-q42",
    "prompt": "When should a contractor’s access removal be prepared?",
    "skills": [
      "o-life-jml"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "From the start, with the end date"
      },
      {
        "id": "b",
        "text": "After the next security alert"
      },
      {
        "id": "c",
        "text": "When the final invoice arrives"
      },
      {
        "id": "d",
        "text": "At the next hardware refresh"
      }
    ]
  }
];
