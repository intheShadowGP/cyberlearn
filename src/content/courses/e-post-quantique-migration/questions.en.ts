// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "pqm-q1",
    "prompt": "Which mechanisms does Shor’s algorithm threaten?",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "RSA, Diffie-Hellman and elliptic curves"
      },
      {
        "id": "b",
        "text": "Passwords displayed on the screen"
      },
      {
        "id": "c",
        "text": "Certificates printed on paper"
      },
      {
        "id": "d",
        "text": "AES with a 256-bit key and SHA-3"
      }
    ]
  },
  {
    "id": "pqm-q2",
    "prompt": "What does Grover’s algorithm do to symmetric encryption?",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It has no effect on this type of encryption"
      },
      {
        "id": "b",
        "text": "It breaks it in seconds in all cases"
      },
      {
        "id": "c",
        "text": "It makes it completely unbreakable forever"
      },
      {
        "id": "d",
        "text": "It roughly halves the security level"
      }
    ]
  },
  {
    "id": "pqm-q3",
    "prompt": "What does “harvest now, decrypt later” mean?",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Harvesting passwords typed on a shared keyboard"
      },
      {
        "id": "b",
        "text": "Capturing encrypted data today"
      },
      {
        "id": "c",
        "text": "Decrypting all data before it is sent to the partner"
      },
      {
        "id": "d",
        "text": "Deleting data as soon as it is encrypted on disk"
      }
    ]
  },
  {
    "id": "pqm-q4",
    "prompt": "What does the acronym CBOM stand for?",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An email encryption protocol used by mail servers"
      },
      {
        "id": "b",
        "text": "A type of banking smart card issued by banks"
      },
      {
        "id": "c",
        "text": "A cryptographic bill of materials"
      },
      {
        "id": "d",
        "text": "A quantum programming language used by researchers"
      }
    ]
  },
  {
    "id": "pqm-q5",
    "prompt": "Which NIST standard describes ML-KEM?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "FIPS 140-3 only"
      },
      {
        "id": "b",
        "text": "FIPS 186-5 only"
      },
      {
        "id": "c",
        "text": "FIPS 203"
      },
      {
        "id": "d",
        "text": "FIPS 197 only"
      }
    ]
  },
  {
    "id": "pqm-q6",
    "prompt": "Which response compensates Grover’s effect on AES?",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Doubling the number of passwords"
      },
      {
        "id": "b",
        "text": "Removing all symmetric encryption"
      },
      {
        "id": "c",
        "text": "Using 40-bit keys"
      },
      {
        "id": "d",
        "text": "Using 256-bit keys"
      }
    ]
  },
  {
    "id": "pqm-q7",
    "prompt": "Why does uncertainty about the date of the quantum computer not justify waiting?",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Migration takes years and data can already be captured"
      },
      {
        "id": "b",
        "text": "Because current cryptography is already unusable"
      },
      {
        "id": "c",
        "text": "Because the quantum computer already exists everywhere"
      },
      {
        "id": "d",
        "text": "Because the date is always exactly known"
      }
    ]
  },
  {
    "id": "pqm-q8",
    "prompt": "How to discover the cryptography used in systems?",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Wait for users to report a problem themselves"
      },
      {
        "id": "b",
        "text": "Code, certificates, traffic and configurations"
      },
      {
        "id": "c",
        "text": "Guess from the company name and its logo"
      },
      {
        "id": "d",
        "text": "Consult only the supplier’s sales brochure"
      }
    ]
  },
  {
    "id": "pqm-q9",
    "prompt": "Why is the inventory a process rather than a one-off project?",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Systems and suppliers constantly evolve"
      },
      {
        "id": "b",
        "text": "Because cryptography never changes over time"
      },
      {
        "id": "c",
        "text": "Because no one will ever read it in the company"
      },
      {
        "id": "d",
        "text": "Because an inventory must contain absolutely no detail"
      }
    ]
  },
  {
    "id": "pqm-q10",
    "prompt": "Which data to migrate first?",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Data that loses all its value within a single day"
      },
      {
        "id": "b",
        "text": "Data whose owner nobody knows in the team"
      },
      {
        "id": "c",
        "text": "Data that is never transmitted or stored anywhere"
      },
      {
        "id": "d",
        "text": "A twenty-year secret on external traffic"
      }
    ]
  },
  {
    "id": "pqm-q11",
    "prompt": "Which risk mostly concerns confidentiality rather than authenticity?",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Real-time signature forgery"
      },
      {
        "id": "b",
        "text": "Expiry of a certificate"
      },
      {
        "id": "c",
        "text": "“Harvest now, decrypt later”"
      },
      {
        "id": "d",
        "text": "Loss of an access badge"
      }
    ]
  },
  {
    "id": "pqm-q12",
    "prompt": "Which standardized mechanism concerns key encapsulation?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "CRC32"
      },
      {
        "id": "b",
        "text": "ML-KEM"
      },
      {
        "id": "c",
        "text": "AES-GCM"
      },
      {
        "id": "d",
        "text": "SHA-256"
      }
    ]
  },
  {
    "id": "pqm-q13",
    "prompt": "Why do stateful hash-based post-quantum signatures require rigour?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Reusing a state compromises security"
      },
      {
        "id": "b",
        "text": "Because they use no key at all"
      },
      {
        "id": "c",
        "text": "Because they are faster than everything"
      },
      {
        "id": "d",
        "text": "Because they are forbidden by NIST"
      }
    ]
  },
  {
    "id": "pqm-q14",
    "prompt": "Which practical drawback do post-quantum mechanisms often show?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "They only work with paper documents"
      },
      {
        "id": "b",
        "text": "No key is needed in these mechanisms"
      },
      {
        "id": "c",
        "text": "They are never standardized by any body"
      },
      {
        "id": "d",
        "text": "Larger keys and signatures"
      }
    ]
  },
  {
    "id": "pqm-q15",
    "prompt": "What is hybrid mode for?",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Reducing key size to the absolute minimum possible"
      },
      {
        "id": "b",
        "text": "Security holds if either algorithm resists"
      },
      {
        "id": "c",
        "text": "Avoiding any test before the deployment starts"
      },
      {
        "id": "d",
        "text": "Removing all classical cryptography at one single time"
      }
    ]
  },
  {
    "id": "pqm-q16",
    "prompt": "What is a good first step of a migration?",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Switching the whole company overnight"
      },
      {
        "id": "b",
        "text": "Immediately deleting old algorithms"
      },
      {
        "id": "c",
        "text": "A pilot on a limited scope with measurements"
      },
      {
        "id": "d",
        "text": "An in-house implementation with no review"
      }
    ]
  },
  {
    "id": "pqm-q17",
    "prompt": "What to do with frozen hardware that cannot be updated?",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Expose it more on the Internet to ease access"
      },
      {
        "id": "b",
        "text": "Document the exception and plan replacement"
      },
      {
        "id": "c",
        "text": "Leave it with no trace in the company’s inventory"
      },
      {
        "id": "d",
        "text": "Ignore it because it is really hard to handle"
      }
    ]
  },
  {
    "id": "pqm-q18",
    "prompt": "What does crypto-agility allow?",
    "skills": [
      "pq-agilite"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Never changing algorithm"
      },
      {
        "id": "b",
        "text": "Writing an algorithm specific to the company"
      },
      {
        "id": "c",
        "text": "Changing algorithm without heavy rework"
      },
      {
        "id": "d",
        "text": "Removing all cryptography from the system"
      }
    ]
  },
  {
    "id": "pqm-q19",
    "prompt": "Medical archives to keep thirty years, stored at a third party. Which priority?",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Very low: archives are never read by anyone"
      },
      {
        "id": "b",
        "text": "None: the third party necessarily handles it all"
      },
      {
        "id": "c",
        "text": "Identical to the one of a ninety-day certificate"
      },
      {
        "id": "d",
        "text": "Very high: long life and exposure to harvesting"
      }
    ]
  },
  {
    "id": "pqm-q20",
    "prompt": "A plan provides a non-hybrid switch overnight with no pilot. What to answer?",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pilot, hybrid, waves and planned retirement"
      },
      {
        "id": "b",
        "text": "Perfect as is, the plan presents no risk at all"
      },
      {
        "id": "c",
        "text": "Add just one more meeting to the calendar"
      },
      {
        "id": "d",
        "text": "Remove all tests to save a little time"
      }
    ]
  },
  {
    "id": "pqm-q21",
    "prompt": "Code calls RSA-2048 directly in a hundred places. What conclusion?",
    "skills": [
      "pq-agilite"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A strength to keep as is for good"
      },
      {
        "id": "b",
        "text": "A legal obligation never to modify it"
      },
      {
        "id": "c",
        "text": "An agility debt to treat"
      },
      {
        "id": "d",
        "text": "A detail with no impact whatsoever on future migration"
      }
    ]
  },
  {
    "id": "pqm-q22",
    "prompt": "Which precaution to take before relying on an official transition timeline?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Never consult any reference body at all"
      },
      {
        "id": "b",
        "text": "Replace it with a date invented internally by the team"
      },
      {
        "id": "c",
        "text": "Consider it final without ever rereading it later"
      },
      {
        "id": "d",
        "text": "Check the final version and its date"
      }
    ]
  },
  {
    "id": "pqm-q23",
    "prompt": "What does a cryptographic inventory contain?",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The colour of network cables"
      },
      {
        "id": "b",
        "text": "Protocols and algorithms"
      },
      {
        "id": "c",
        "text": "Certificates and PKI"
      },
      {
        "id": "d",
        "text": "Libraries and suppliers"
      }
    ]
  },
  {
    "id": "pqm-q24",
    "prompt": "Which criteria rank the migration?",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The team’s aesthetic preference"
      },
      {
        "id": "b",
        "text": "Secret lifetime"
      },
      {
        "id": "c",
        "text": "Exposure of exchanges"
      },
      {
        "id": "d",
        "text": "Migration difficulty"
      }
    ]
  },
  {
    "id": "pqm-q25",
    "prompt": "Which mechanisms did NIST standardize in August 2024?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "ML-DSA"
      },
      {
        "id": "b",
        "text": "SLH-DSA"
      },
      {
        "id": "c",
        "text": "ML-KEM"
      },
      {
        "id": "d",
        "text": "Reinforced MD5"
      }
    ]
  },
  {
    "id": "pqm-q26",
    "prompt": "Which steps make up a prudent migration?",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Removing all monitoring"
      },
      {
        "id": "b",
        "text": "Experimenting in a pilot"
      },
      {
        "id": "c",
        "text": "Deploying in hybrid in waves"
      },
      {
        "id": "d",
        "text": "Planning a rollback"
      }
    ]
  },
  {
    "id": "pqm-q27",
    "prompt": "Which practices foster cryptographic agility?",
    "skills": [
      "pq-agilite"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Configuring algorithms without recompiling"
      },
      {
        "id": "b",
        "text": "Hard-coding algorithms everywhere"
      },
      {
        "id": "c",
        "text": "Abstracting cryptographic calls"
      },
      {
        "id": "d",
        "text": "Short certificate lifetimes"
      }
    ]
  },
  {
    "id": "pqm-q28",
    "prompt": "A quantum computer weakens AES-256 to the point of making it immediately unusable.",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "pqm-q29",
    "prompt": "Data that must remain confidential for a long time is already exposed to the harvesting risk.",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "pqm-q30",
    "prompt": "Cryptography can be migrated correctly without knowing where it is used.",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "pqm-q31",
    "prompt": "It is recommended to implement a post-quantum mechanism yourself to save time.",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "pqm-q32",
    "prompt": "Hybrid mode combines a classical algorithm and a post-quantum algorithm.",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "pqm-q33",
    "prompt": "The official transition timeline is frozen and requires no rereading.",
    "skills": [
      "pq-agilite"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "pqm-q34",
    "prompt": "A firmware signature valid for fifteen years requires anticipating the transition.",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "pqm-q35",
    "prompt": "Which acronym designates the bill of materials of cryptographic components? (4 letters)",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "4 letters"
  },
  {
    "id": "pqm-q36",
    "prompt": "Which quantum algorithm threatens RSA and elliptic curves? (one word)",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "one word"
  },
  {
    "id": "pqm-q37",
    "prompt": "Which NIST mechanism (FIPS 203) concerns key encapsulation? (acronym)",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "acronym"
  },
  {
    "id": "pqm-q38",
    "prompt": "What is the ability to change algorithm without rework called? (two words)",
    "skills": [
      "pq-agilite"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "two words"
  },
  {
    "id": "pqm-q39",
    "prompt": "You must rank four uses: thirty-year medical archives at a third party, 90-day TLS certificates, sensor firmware signed for fifteen years, ephemeral internal messaging. Propose an order and first actions.",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "pqm-q40",
    "prompt": "Describe how to migrate a corporate VPN carrying data confidential for fifteen years to a hybrid key exchange.",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "pqm-q41",
    "prompt": "Which system should be migrated first?",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "A: medical archives, secret for 30 years, RSA exchange\nB: session token, valid for 15 minutes"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Both on the very same day, without any exception"
      },
      {
        "id": "b",
        "text": "A, exposed to harvest now, decrypt later"
      },
      {
        "id": "c",
        "text": "B, because a session token is always more sensitive"
      },
      {
        "id": "d",
        "text": "Neither, as long as no suitable quantum machine exists"
      }
    ]
  },
  {
    "id": "pqm-q42",
    "prompt": "This inventory is enough to prepare the migration.",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "Inventory: web certificates only"
    },
    "type": "truefalse"
  }
];
