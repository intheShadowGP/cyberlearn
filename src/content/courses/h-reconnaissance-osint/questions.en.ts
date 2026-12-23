// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "h-osint-q1",
    "prompt": "What makes reconnaissance legitimate?",
    "skills": [
      "h-osint-scope"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The simple fact that the data is visible"
      },
      {
        "id": "b",
        "text": "The use of free, widespread tools"
      },
      {
        "id": "c",
        "text": "A sincere intention to be helpful"
      },
      {
        "id": "d",
        "text": "Written agreement on a defined scope"
      }
    ]
  },
  {
    "id": "h-osint-q2",
    "prompt": "You find a third party’s server hosted next to the target. What do you do?",
    "skills": [
      "h-osint-scope"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Report it to the client and leave it alone"
      },
      {
        "id": "b",
        "text": "Publish its address on a forum"
      },
      {
        "id": "c",
        "text": "Try its default passwords"
      },
      {
        "id": "d",
        "text": "Include it automatically in the next scan of the scope"
      }
    ]
  },
  {
    "id": "h-osint-q3",
    "prompt": "What do rules of engagement state? (several answers)",
    "skills": [
      "h-osint-scope"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The stop conditions"
      },
      {
        "id": "b",
        "text": "The authorised scope"
      },
      {
        "id": "c",
        "text": "The testing hours"
      },
      {
        "id": "d",
        "text": "The tester’s favourite recipe"
      },
      {
        "id": "e",
        "text": "The expected score of the flaws"
      }
    ]
  },
  {
    "id": "h-osint-q4",
    "prompt": "Personal data found publicly may be kept without limit.",
    "skills": [
      "h-osint-scope"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q5",
    "prompt": "Rules of engagement should name a person to warn if something goes wrong.",
    "skills": [
      "h-osint-scope"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q6",
    "prompt": "Which action is passive?",
    "skills": [
      "h-osint-passive"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sending authentication requests"
      },
      {
        "id": "b",
        "text": "Scanning all the ports of a target server"
      },
      {
        "id": "c",
        "text": "Consulting a public certificate log"
      },
      {
        "id": "d",
        "text": "Guessing thousands of site addresses"
      }
    ]
  },
  {
    "id": "h-osint-q7",
    "prompt": "What does OSINT stand for?",
    "skills": [
      "h-osint-passive"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Operating system intrusion tool"
      },
      {
        "id": "b",
        "text": "Open source intelligence"
      },
      {
        "id": "c",
        "text": "Office for incident notification"
      },
      {
        "id": "d",
        "text": "Ordering of internal services"
      }
    ]
  },
  {
    "id": "h-osint-q8",
    "prompt": "Passive reconnaissance usually leaves few traces at the target.",
    "skills": [
      "h-osint-passive"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q9",
    "prompt": "Why record the date and source of each result?",
    "skills": [
      "h-osint-passive"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To encrypt the collected data"
      },
      {
        "id": "b",
        "text": "Information ages and must be checkable"
      },
      {
        "id": "c",
        "text": "To give the final report a more serious length"
      },
      {
        "id": "d",
        "text": "To avoid cross-checking later"
      }
    ]
  },
  {
    "id": "h-osint-q10",
    "prompt": "The mandate only allows passive work. Which action must be refused?",
    "skills": [
      "h-osint-passive",
      "h-osint-scope"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Querying the target web server in bulk"
      },
      {
        "id": "b",
        "text": "Searching a name registry"
      },
      {
        "id": "c",
        "text": "Quietly reading the published job adverts"
      },
      {
        "id": "d",
        "text": "Consulting public certificates"
      }
    ]
  },
  {
    "id": "h-osint-q11",
    "prompt": "Which DNS record names the mail servers?",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "CNAME"
      },
      {
        "id": "b",
        "text": "A"
      },
      {
        "id": "c",
        "text": "NS"
      },
      {
        "id": "d",
        "text": "MX"
      }
    ]
  },
  {
    "id": "h-osint-q12",
    "prompt": "Which acronym names the system translating domain names into addresses?",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "h-osint-q13",
    "prompt": "What do Certificate Transparency logs reveal?",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The passwords chosen by the administrators"
      },
      {
        "id": "b",
        "text": "The list of staff on leave"
      },
      {
        "id": "c",
        "text": "Names for which a certificate was issued"
      },
      {
        "id": "d",
        "text": "The content of exchanged emails"
      }
    ]
  },
  {
    "id": "h-osint-q14",
    "prompt": "A DNS record pointing to an abandoned service may carry a takeover risk.",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q15",
    "prompt": "Which record describes how unauthenticated mail should be handled?",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The zone time to live"
      },
      {
        "id": "b",
        "text": "The DMARC policy in TXT"
      },
      {
        "id": "c",
        "text": "The registrar’s name"
      },
      {
        "id": "d",
        "text": "The website’s A record"
      }
    ]
  },
  {
    "id": "h-osint-q16",
    "prompt": "Which records concern mail protection? (several answers)",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "SPF"
      },
      {
        "id": "b",
        "text": "PTR"
      },
      {
        "id": "c",
        "text": "DMARC"
      },
      {
        "id": "d",
        "text": "DKIM"
      },
      {
        "id": "e",
        "text": "CNAME"
      }
    ]
  },
  {
    "id": "h-osint-q17",
    "prompt": "A name from a three-year-old certificate no longer answers. What do you say?",
    "skills": [
      "h-osint-technical",
      "h-osint-report"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The domain has been stolen by a third party"
      },
      {
        "id": "b",
        "text": "Exploitable critical flaw"
      },
      {
        "id": "c",
        "text": "Server certainly compromised"
      },
      {
        "id": "d",
        "text": "Old trace, to confirm with the owner"
      }
    ]
  },
  {
    "id": "h-osint-q18",
    "prompt": "What are a document’s metadata?",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The network checksum of the packets"
      },
      {
        "id": "b",
        "text": "The encryption applied to the disk"
      },
      {
        "id": "c",
        "text": "Information describing the file"
      },
      {
        "id": "d",
        "text": "The main text as it shows on the screen"
      }
    ]
  },
  {
    "id": "h-osint-q19",
    "prompt": "You find an access key in a public repository. What is the right reaction?",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Report it so it gets revoked"
      },
      {
        "id": "b",
        "text": "Test it to measure its rights"
      },
      {
        "id": "c",
        "text": "Keep it for a later engagement"
      },
      {
        "id": "d",
        "text": "Copy it in clear into the report"
      }
    ]
  },
  {
    "id": "h-osint-q20",
    "prompt": "A job advert may reveal the technologies an organisation uses.",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q21",
    "prompt": "What should be collected to assess phishing risk?",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Address format and exposed roles"
      },
      {
        "id": "b",
        "text": "The whole family life of every employee"
      },
      {
        "id": "c",
        "text": "Executives’ bank statements"
      },
      {
        "id": "d",
        "text": "Staff medical history"
      }
    ]
  },
  {
    "id": "h-osint-q22",
    "prompt": "Where can internal information leak? (several answers)",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The memory of a powered-off computer"
      },
      {
        "id": "b",
        "text": "Document metadata"
      },
      {
        "id": "c",
        "text": "Published office photos"
      },
      {
        "id": "d",
        "text": "An unplugged network cable"
      },
      {
        "id": "e",
        "text": "Public code repositories"
      }
    ]
  },
  {
    "id": "h-osint-q23",
    "prompt": "What do you call the information describing a file (author, dates)?",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "h-osint-q24",
    "prompt": "What does cross-checking information mean?",
    "skills": [
      "h-osint-report"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Deleting it if it is awkward"
      },
      {
        "id": "b",
        "text": "Copying it twice in a row into the report"
      },
      {
        "id": "c",
        "text": "Confirming it with an independent source"
      },
      {
        "id": "d",
        "text": "Translating it into another language"
      }
    ]
  },
  {
    "id": "h-osint-q25",
    "prompt": "How should an inferred but unobserved element be presented?",
    "skills": [
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By attributing it to the client"
      },
      {
        "id": "b",
        "text": "As a hypothesis with its confidence level"
      },
      {
        "id": "c",
        "text": "As an established, certain and verified fact"
      },
      {
        "id": "d",
        "text": "By leaving it out altogether"
      }
    ]
  },
  {
    "id": "h-osint-q26",
    "prompt": "An organisation’s public exposure stays stable from year to year.",
    "skills": [
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q27",
    "prompt": "Which action follows the discovery of a forgotten subdomain?",
    "skills": [
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Wait for it to expire by itself"
      },
      {
        "id": "b",
        "text": "Use it as a test environment"
      },
      {
        "id": "c",
        "text": "Simply hide it away in the next report"
      },
      {
        "id": "d",
        "text": "Remove the service and its record"
      }
    ]
  },
  {
    "id": "h-osint-q28",
    "prompt": "How can you be quickly warned of a new exposed name on your domain?",
    "skills": [
      "h-osint-report",
      "h-osint-technical"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Watch newly issued certificates"
      },
      {
        "id": "b",
        "text": "Disable website encryption"
      },
      {
        "id": "c",
        "text": "Patiently wait for the following yearly audit"
      },
      {
        "id": "d",
        "text": "Restart the DNS server nightly"
      }
    ]
  },
  {
    "id": "h-osint-q29",
    "prompt": "What is noted for each OSINT finding? (several answers)",
    "skills": [
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The observation date"
      },
      {
        "id": "b",
        "text": "The energy supplier’s name"
      },
      {
        "id": "c",
        "text": "The source"
      },
      {
        "id": "d",
        "text": "The confidence level"
      },
      {
        "id": "e",
        "text": "A guessed password"
      }
    ]
  },
  {
    "id": "h-osint-q30",
    "prompt": "You are asked to assess a non-profit’s public exposure. Describe your first steps.",
    "skills": [
      "h-osint-scope",
      "h-osint-passive"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "h-osint-q31",
    "prompt": "You find a live secret in the history of an organisation repository. What do you do?",
    "skills": [
      "h-osint-leaks",
      "h-osint-report"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "h-osint-q32",
    "prompt": "What do you consult to learn who holds a domain name?",
    "skills": [
      "h-osint-passive",
      "h-osint-technical"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The local password file"
      },
      {
        "id": "b",
        "text": "The routing table of the local workstation"
      },
      {
        "id": "c",
        "text": "The registry through whois or RDAP"
      },
      {
        "id": "d",
        "text": "The browser cache"
      }
    ]
  },
  {
    "id": "h-osint-q33",
    "prompt": "Trying a password found online is acceptable if it is to warn the organisation.",
    "skills": [
      "h-osint-leaks",
      "h-osint-scope"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q34",
    "prompt": "Why do test environments deserve particular attention?",
    "skills": [
      "h-osint-technical",
      "h-osint-leaks"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "They are always completely cut off from any network"
      },
      {
        "id": "b",
        "text": "They are often weaker and forgotten"
      },
      {
        "id": "c",
        "text": "They never contain data"
      },
      {
        "id": "d",
        "text": "They are legally off limits"
      }
    ]
  },
  {
    "id": "h-osint-q35",
    "prompt": "What is the end goal of reconnaissance run by defenders?",
    "skills": [
      "h-osint-scope",
      "h-osint-report"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Impressing management"
      },
      {
        "id": "b",
        "text": "Collecting as much data as possible"
      },
      {
        "id": "c",
        "text": "Replacing patches"
      },
      {
        "id": "d",
        "text": "Reducing needless exposure"
      }
    ]
  },
  {
    "id": "h-osint-q36",
    "prompt": "How should reconnaissance results be protected?",
    "skills": [
      "h-osint-report",
      "h-osint-scope"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Emailing them to the whole company"
      },
      {
        "id": "b",
        "text": "Limited access, encryption and a deletion date"
      },
      {
        "id": "c",
        "text": "Publishing on a share open to everyone"
      },
      {
        "id": "d",
        "text": "Keeping them forever on a personal computer"
      }
    ]
  },
  {
    "id": "h-osint-q37",
    "prompt": "How much is data from an Internet indexing service worth?",
    "skills": [
      "h-osint-technical",
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A lead to check, not a conclusion"
      },
      {
        "id": "b",
        "text": "Permission to test the server"
      },
      {
        "id": "c",
        "text": "Information of no interest at all"
      },
      {
        "id": "d",
        "text": "A final, always up-to-date proof"
      }
    ]
  },
  {
    "id": "h-osint-q38",
    "prompt": "An unknown file found during research can safely be opened on your work computer.",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q39",
    "prompt": "How should a collection start?",
    "skills": [
      "h-osint-passive",
      "h-osint-report"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "With a full scan of the target"
      },
      {
        "id": "b",
        "text": "By writing the conclusion"
      },
      {
        "id": "c",
        "text": "With precise questions to answer"
      },
      {
        "id": "d",
        "text": "By downloading everything that exists"
      }
    ]
  },
  {
    "id": "h-osint-q40",
    "prompt": "Ordinary pieces of information put together can be a serious risk.",
    "skills": [
      "h-osint-scope",
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q41",
    "prompt": "The mandate covers example.org. A certificate reveals a name belonging to an unlisted subsidiary. What now?",
    "skills": [
      "h-osint-scope",
      "h-osint-technical"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Drop it from the report silently"
      },
      {
        "id": "b",
        "text": "Scan it since it belongs to the group"
      },
      {
        "id": "c",
        "text": "Test it at night to stay discreet"
      },
      {
        "id": "d",
        "text": "Ask whether it falls within scope"
      }
    ]
  },
  {
    "id": "h-osint-q42",
    "prompt": "Which measures reduce leaks through published documents? (several answers)",
    "skills": [
      "h-osint-leaks",
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Review published images and screenshots"
      },
      {
        "id": "b",
        "text": "Make files larger"
      },
      {
        "id": "c",
        "text": "Clean metadata before publishing"
      },
      {
        "id": "d",
        "text": "Turn every document into a picture"
      }
    ]
  }
];
