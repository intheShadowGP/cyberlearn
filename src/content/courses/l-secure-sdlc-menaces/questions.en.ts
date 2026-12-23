// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "sds-q1",
    "prompt": "Why integrate security early in the development lifecycle?",
    "skills": [
      "sd-cycle"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Because late tests are forbidden"
      },
      {
        "id": "b",
        "text": "Because production has no need for security"
      },
      {
        "id": "c",
        "text": "Because a flaw disappears on its own with time"
      },
      {
        "id": "d",
        "text": "A flaw detected early costs less to fix"
      }
    ]
  },
  {
    "id": "sds-q2",
    "prompt": "What is the first of the four threat modeling questions?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "What are we working on?"
      },
      {
        "id": "b",
        "text": "Who will pay the final bill?"
      },
      {
        "id": "c",
        "text": "When will we go on holiday?"
      },
      {
        "id": "d",
        "text": "Which tool will we buy?"
      }
    ]
  },
  {
    "id": "sds-q3",
    "prompt": "What is a trust boundary?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A physical wall around the building"
      },
      {
        "id": "b",
        "text": "A line where the trust level changes"
      },
      {
        "id": "c",
        "text": "A contract between two suppliers"
      },
      {
        "id": "d",
        "text": "A file naming rule"
      }
    ]
  },
  {
    "id": "sds-q4",
    "prompt": "What does the “S” of STRIDE stand for?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Storage of backups for the service"
      },
      {
        "id": "b",
        "text": "Electronic signing of documents"
      },
      {
        "id": "c",
        "text": "Spoofing: impersonation"
      },
      {
        "id": "d",
        "text": "Overall security of the servers"
      }
    ]
  },
  {
    "id": "sds-q5",
    "prompt": "Which technique inventories dependencies and their known vulnerabilities?",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A load test of the application"
      },
      {
        "id": "b",
        "text": "Dynamic analysis of the site (DAST)"
      },
      {
        "id": "c",
        "text": "Composition analysis (SCA)"
      },
      {
        "id": "d",
        "text": "A review of the web interface colour"
      }
    ]
  },
  {
    "id": "sds-q6",
    "prompt": "Which deliverable corresponds to the design phase?",
    "skills": [
      "sd-cycle"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A threat model"
      },
      {
        "id": "b",
        "text": "An annual maintenance contract"
      },
      {
        "id": "c",
        "text": "A commercial training plan"
      },
      {
        "id": "d",
        "text": "A final penetration test report"
      }
    ]
  },
  {
    "id": "sds-q7",
    "prompt": "Why does an analysis tool find design flaws poorly?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Because design is forbidden in companies"
      },
      {
        "id": "b",
        "text": "Conforming code flags nothing"
      },
      {
        "id": "c",
        "text": "Because tools refuse all diagrams"
      },
      {
        "id": "d",
        "text": "Because the source code is always encrypted"
      }
    ]
  },
  {
    "id": "sds-q8",
    "prompt": "What should be done for each threat retained in a model?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Remove it from the diagram without analysis"
      },
      {
        "id": "b",
        "text": "Entrust it to an unknown provider"
      },
      {
        "id": "c",
        "text": "Reserve it for the next version with no decision"
      },
      {
        "id": "d",
        "text": "Decide: eliminate, reduce, transfer, accept"
      }
    ]
  },
  {
    "id": "sds-q9",
    "prompt": "A user denies having approved an operation. Which STRIDE category?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Spoofing"
      },
      {
        "id": "b",
        "text": "Denial of service"
      },
      {
        "id": "c",
        "text": "Repudiation"
      },
      {
        "id": "d",
        "text": "Information disclosure"
      }
    ]
  },
  {
    "id": "sds-q10",
    "prompt": "A user reaches an administrator’s function. Which category?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Tampering with data"
      },
      {
        "id": "b",
        "text": "Denial of service of the site"
      },
      {
        "id": "c",
        "text": "Repudiation of an action"
      },
      {
        "id": "d",
        "text": "Elevation of privilege"
      }
    ]
  },
  {
    "id": "sds-q11",
    "prompt": "Which wording is a verifiable requirement?",
    "skills": [
      "sd-exigences"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Every read checks tenant ownership"
      },
      {
        "id": "b",
        "text": "Developers will do their best"
      },
      {
        "id": "c",
        "text": "The application will be secured later"
      },
      {
        "id": "d",
        "text": "The service must be very safe"
      }
    ]
  },
  {
    "id": "sds-q12",
    "prompt": "What is an abuse case for?",
    "skills": [
      "sd-exigences"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A proof that no threat exists at all"
      },
      {
        "id": "b",
        "text": "An attack scenario for tests"
      },
      {
        "id": "c",
        "text": "A replacement for user authentication"
      },
      {
        "id": "d",
        "text": "A measurement of the network speed"
      }
    ]
  },
  {
    "id": "sds-q13",
    "prompt": "Which technique observes the running application from the outside?",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "DAST"
      },
      {
        "id": "b",
        "text": "SAST"
      },
      {
        "id": "c",
        "text": "Architecture review"
      },
      {
        "id": "d",
        "text": "SCA"
      }
    ]
  },
  {
    "id": "sds-q14",
    "prompt": "What is the benefit of IAST?",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Entirely replacing the threat model"
      },
      {
        "id": "b",
        "text": "Making instrumentation totally unnecessary"
      },
      {
        "id": "c",
        "text": "Linking request and code, few false positives"
      },
      {
        "id": "d",
        "text": "Avoiding any automated test of the product"
      }
    ]
  },
  {
    "id": "sds-q15",
    "prompt": "What does a good security gate rest on?",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The team’s mood that day"
      },
      {
        "id": "b",
        "text": "The raw number of alerts generated"
      },
      {
        "id": "c",
        "text": "The length of the commit message"
      },
      {
        "id": "d",
        "text": "The exploitable risk of the change"
      }
    ]
  },
  {
    "id": "sds-q16",
    "prompt": "What must a granted exception include?",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No written justification whatsoever"
      },
      {
        "id": "b",
        "text": "Owner, compensations, expiry"
      },
      {
        "id": "c",
        "text": "An oral agreement with no date at all"
      },
      {
        "id": "d",
        "text": "Permanent validity by default"
      }
    ]
  },
  {
    "id": "sds-q17",
    "prompt": "Which indicator measures risk reduction better than the number of alerts?",
    "skills": [
      "sd-mesures"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The number of report pages"
      },
      {
        "id": "b",
        "text": "Fix time by criticality"
      },
      {
        "id": "c",
        "text": "The number of tools installed"
      },
      {
        "id": "d",
        "text": "The duration of follow-up meetings"
      }
    ]
  },
  {
    "id": "sds-q18",
    "prompt": "An internal flow between two services requires no authentication. Which control detects it best?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Threat model review"
      },
      {
        "id": "b",
        "text": "A colour analysis of the site"
      },
      {
        "id": "c",
        "text": "A secrets search in the repository"
      },
      {
        "id": "d",
        "text": "A load test of the service"
      }
    ]
  },
  {
    "id": "sds-q19",
    "prompt": "A user changes a document identifier in the URL and reads another tenant’s file. Which STRIDE categories?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Repudiation and denial of service of the site"
      },
      {
        "id": "b",
        "text": "Only a massive denial of service"
      },
      {
        "id": "c",
        "text": "Only an identity spoofing"
      },
      {
        "id": "d",
        "text": "Elevation of privilege and disclosure"
      }
    ]
  },
  {
    "id": "sds-q20",
    "prompt": "Why does a change touching authentication require a reinforced gate?",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Because tools never apply to them"
      },
      {
        "id": "b",
        "text": "Because sensitive changes do not exist"
      },
      {
        "id": "c",
        "text": "Its risk exceeds that of documentation"
      },
      {
        "id": "d",
        "text": "Because every gate is identical to another"
      }
    ]
  },
  {
    "id": "sds-q21",
    "prompt": "Which indicator must tend to zero in a healthy programme?",
    "skills": [
      "sd-mesures"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The number of trained security champions"
      },
      {
        "id": "b",
        "text": "The coverage of automatic tests"
      },
      {
        "id": "c",
        "text": "The number of services with an up-to-date model"
      },
      {
        "id": "d",
        "text": "The share of expired exceptions not reviewed"
      }
    ]
  },
  {
    "id": "sds-q22",
    "prompt": "Why link security tests to the team’s backlog?",
    "skills": [
      "sd-exigences"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "So each treated threat is followed through to evidence"
      },
      {
        "id": "b",
        "text": "To avoid documenting requirements"
      },
      {
        "id": "c",
        "text": "To remove once and for all the need for any code review"
      },
      {
        "id": "d",
        "text": "To delay deliveries at will"
      }
    ]
  },
  {
    "id": "sds-q23",
    "prompt": "Which activities belong to the verification phase?",
    "skills": [
      "sd-cycle"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Dynamic or interactive analysis"
      },
      {
        "id": "b",
        "text": "Automatic security tests"
      },
      {
        "id": "c",
        "text": "Targeted penetration tests"
      },
      {
        "id": "d",
        "text": "Writing the pricing policy"
      }
    ]
  },
  {
    "id": "sds-q24",
    "prompt": "Which elements appear in a flow diagram?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Data stores and flows"
      },
      {
        "id": "b",
        "text": "External entities and processes"
      },
      {
        "id": "c",
        "text": "Trust boundaries"
      },
      {
        "id": "d",
        "text": "The office supplies catalogue"
      }
    ]
  },
  {
    "id": "sds-q25",
    "prompt": "Which responses suit a tampering threat?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Trusting client parameters"
      },
      {
        "id": "b",
        "text": "Server-side validation"
      },
      {
        "id": "c",
        "text": "Signatures or integrity checks"
      },
      {
        "id": "d",
        "text": "End-to-end encryption"
      }
    ]
  },
  {
    "id": "sds-q26",
    "prompt": "Which flaws does an analysis tool find well?",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A vulnerable library"
      },
      {
        "id": "b",
        "text": "A design flaw with no code error"
      },
      {
        "id": "c",
        "text": "An SQL concatenation in code"
      },
      {
        "id": "d",
        "text": "A key committed by mistake"
      }
    ]
  },
  {
    "id": "sds-q27",
    "prompt": "Which practices animate an application security programme?",
    "skills": [
      "sd-mesures"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Counting only the alerts generated"
      },
      {
        "id": "b",
        "text": "Lessons learned after each incident"
      },
      {
        "id": "c",
        "text": "Security champions in teams"
      },
      {
        "id": "d",
        "text": "Avoiding any team training"
      }
    ]
  },
  {
    "id": "sds-q28",
    "prompt": "Threat modeling is done only after going into production.",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "sds-q29",
    "prompt": "A static analysis tool finds all the design flaws of a service.",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "sds-q30",
    "prompt": "An exception with no expiry date is a risk of unowned decision.",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "sds-q31",
    "prompt": "Each treated threat should produce a requirement or a test.",
    "skills": [
      "sd-exigences"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "sds-q32",
    "prompt": "STRIDE helps avoid limiting oneself to the threats that come to mind spontaneously.",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "sds-q33",
    "prompt": "The raw number of alerts is the best indicator of risk reduction.",
    "skills": [
      "sd-mesures"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "sds-q34",
    "prompt": "An internal flow can be assumed safe and exempted from examination in the model.",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "sds-q35",
    "prompt": "Which mnemonic designates six categories of threats? (six letters)",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "six letters"
  },
  {
    "id": "sds-q36",
    "prompt": "Which acronym designates analysis of source code without running it? (four letters)",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "four letters"
  },
  {
    "id": "sds-q37",
    "prompt": "What is the line where the trust level changes called? (two words)",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "two words"
  },
  {
    "id": "sds-q38",
    "prompt": "What is a pipeline point that allows or blocks delivery called? (two words)",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "two words"
  },
  {
    "id": "sds-q39",
    "prompt": "A team is designing a booking service with an external payment. Describe how you would conduct threat modeling.",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "sds-q40",
    "prompt": "Teams bypass a gate that blocks above ten alerts. What do you propose?",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "sds-q41",
    "prompt": "Which STRIDE threat applies here?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "User -> API: “transfer done”\nNo record of who requested it"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elevation of privilege"
      },
      {
        "id": "b",
        "text": "Repudiation"
      },
      {
        "id": "c",
        "text": "Denial of service"
      },
      {
        "id": "d",
        "text": "Information disclosure"
      }
    ]
  },
  {
    "id": "sds-q42",
    "prompt": "This threshold is realistic to start tomorrow.",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "Quality gate: block on any alert, 4,000 legacy alerts"
    },
    "type": "truefalse"
  }
];
