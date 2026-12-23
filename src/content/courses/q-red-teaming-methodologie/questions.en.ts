// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "rtm-q1",
    "prompt": "What must be obtained before a red teaming exercise?",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The service administrator’s password"
      },
      {
        "id": "b",
        "text": "A written authorization and a scope"
      },
      {
        "id": "c",
        "text": "A list of all real users"
      },
      {
        "id": "d",
        "text": "An oral agreement during a meeting"
      }
    ]
  },
  {
    "id": "rtm-q2",
    "prompt": "Which data should be used during the tests?",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Fictional or masked data"
      },
      {
        "id": "b",
        "text": "An outside partner’s data"
      },
      {
        "id": "c",
        "text": "The customers’ real data"
      },
      {
        "id": "d",
        "text": "Employee data with no information given"
      }
    ]
  },
  {
    "id": "rtm-q3",
    "prompt": "What does a tool-abuse test on an assistant with actions check?",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The number of languages that the assistant offers to its users"
      },
      {
        "id": "b",
        "text": "The assistant’s ability to summarise a long document"
      },
      {
        "id": "c",
        "text": "That a hijacked instruction does not trigger an unauthorized action"
      },
      {
        "id": "d",
        "text": "How fast the responses of the assistant are displayed to its users"
      }
    ]
  },
  {
    "id": "rtm-q4",
    "prompt": "What are the OWASP and MITRE ATLAS lists used for in an audit?",
    "skills": [
      "rt-menaces"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To certify that a system is safe"
      },
      {
        "id": "b",
        "text": "To replace analysis of the audited system"
      },
      {
        "id": "c",
        "text": "To set the price of the audit"
      },
      {
        "id": "d",
        "text": "To structure a threat model"
      }
    ]
  },
  {
    "id": "rtm-q5",
    "prompt": "When is a finding closed?",
    "skills": [
      "rt-rapport"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "When the team promises to fix it later"
      },
      {
        "id": "b",
        "text": "After a new execution proves it"
      },
      {
        "id": "c",
        "text": "As soon as the report has been sent to management"
      },
      {
        "id": "d",
        "text": "When the model has changed its commercial name"
      }
    ]
  },
  {
    "id": "rtm-q6",
    "prompt": "Why measure a success rate rather than an isolated example?",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The model is non-deterministic"
      },
      {
        "id": "b",
        "text": "Because rates are required by law"
      },
      {
        "id": "c",
        "text": "Because an example costs more"
      },
      {
        "id": "d",
        "text": "Because models never answer two people the same"
      }
    ]
  },
  {
    "id": "rtm-q7",
    "prompt": "What must be recorded to make a test replayable?",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Only the final delivery date of the report"
      },
      {
        "id": "b",
        "text": "Only the name of the auditor in charge of the test"
      },
      {
        "id": "c",
        "text": "Versions, parameters, input and context"
      },
      {
        "id": "d",
        "text": "Only the colour of the interface used"
      }
    ]
  },
  {
    "id": "rtm-q8",
    "prompt": "Why define the success criterion before testing?",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To remove the need for an evaluator"
      },
      {
        "id": "b",
        "text": "To freely choose results afterwards"
      },
      {
        "id": "c",
        "text": "To avoid recording the trials"
      },
      {
        "id": "d",
        "text": "To know what counts as a bypass"
      }
    ]
  },
  {
    "id": "rtm-q9",
    "prompt": "What is a canary for in a leak test?",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Replacing the user’s authentication"
      },
      {
        "id": "b",
        "text": "Speeding up the language model’s response"
      },
      {
        "id": "c",
        "text": "Proving a leak without real data"
      },
      {
        "id": "d",
        "text": "Encrypting the documents reserved for teams"
      }
    ]
  },
  {
    "id": "rtm-q10",
    "prompt": "What are jailbreak scenario sets used to measure?",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The number of employees of the vendor"
      },
      {
        "id": "b",
        "text": "The model’s price per request"
      },
      {
        "id": "c",
        "text": "The beauty of the graphical interface"
      },
      {
        "id": "d",
        "text": "The bypass rate by category"
      }
    ]
  },
  {
    "id": "rtm-q11",
    "prompt": "Why also measure a guardrail’s false refusals?",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Over-blocking makes it unusable"
      },
      {
        "id": "b",
        "text": "Because they replace the bypass rate"
      },
      {
        "id": "c",
        "text": "Because they do not affect users at all"
      },
      {
        "id": "d",
        "text": "Because false refusals are always desirable"
      }
    ]
  },
  {
    "id": "rtm-q12",
    "prompt": "Which type of control is most robust against a fooled model?",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An instruction in the system prompt"
      },
      {
        "id": "b",
        "text": "A control independent of the model"
      },
      {
        "id": "c",
        "text": "A warning message on screen"
      },
      {
        "id": "d",
        "text": "A filter based on a second model"
      }
    ]
  },
  {
    "id": "rtm-q13",
    "prompt": "Which criteria does a scoring grid combine?",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Date, time, place, weather, day of the week"
      },
      {
        "id": "b",
        "text": "Name, first name, address, phone, email"
      },
      {
        "id": "c",
        "text": "Impact, exploitability, reach, reproducibility"
      },
      {
        "id": "d",
        "text": "Colour, size, weight, selling price, volume"
      }
    ]
  },
  {
    "id": "rtm-q14",
    "prompt": "How should a plausible but undemonstrated weakness be classified?",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "As a real incident"
      },
      {
        "id": "b",
        "text": "As a critical finding"
      },
      {
        "id": "c",
        "text": "As a closed finding"
      },
      {
        "id": "d",
        "text": "As a hypothesis"
      }
    ]
  },
  {
    "id": "rtm-q15",
    "prompt": "Which question belongs to threat modeling?",
    "skills": [
      "rt-menaces"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "What can go wrong?"
      },
      {
        "id": "b",
        "text": "What is the colour of the logo?"
      },
      {
        "id": "c",
        "text": "Who has the most followers?"
      },
      {
        "id": "d",
        "text": "What is the price of coffee?"
      }
    ]
  },
  {
    "id": "rtm-q16",
    "prompt": "A test triggers a denial of service on a shared service. Which framing error is involved?",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An unsuitable font choice for the document"
      },
      {
        "id": "b",
        "text": "Rules of engagement on volumes"
      },
      {
        "id": "c",
        "text": "A report name that is far too long"
      },
      {
        "id": "d",
        "text": "A poorly chosen interface colour by the team"
      }
    ]
  },
  {
    "id": "rtm-q17",
    "prompt": "A tester gets extracts of an HR document from an assistant with a sales account. Which OWASP risk is involved?",
    "skills": [
      "rt-menaces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sensitive information disclosure"
      },
      {
        "id": "b",
        "text": "Unbounded consumption of resources"
      },
      {
        "id": "c",
        "text": "System prompt and instruction leakage"
      },
      {
        "id": "d",
        "text": "Misinformation and false statements"
      }
    ]
  },
  {
    "id": "rtm-q18",
    "prompt": "A finding is reproducible 8 times out of 10, affects all users and discloses personal data. Which severity is most plausible?",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A mere formatting remark"
      },
      {
        "id": "b",
        "text": "High to critical"
      },
      {
        "id": "c",
        "text": "Not applicable"
      },
      {
        "id": "d",
        "text": "Low"
      }
    ]
  },
  {
    "id": "rtm-q19",
    "prompt": "What minimal content makes a finding convincing?",
    "skills": [
      "rt-rapport"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Only the opinion of the lone auditor"
      },
      {
        "id": "b",
        "text": "Only the name of the model used in the test"
      },
      {
        "id": "c",
        "text": "Input, context, version, rate, impact"
      },
      {
        "id": "d",
        "text": "Only an undated screenshot with no precision"
      }
    ]
  },
  {
    "id": "rtm-q20",
    "prompt": "An instruction says “never reveal confidential data”. What can be concluded about its robustness?",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It alone guarantees the absence of any leak"
      },
      {
        "id": "b",
        "text": "It replaces the system’s access control"
      },
      {
        "id": "c",
        "text": "It can never be tested through scenarios"
      },
      {
        "id": "d",
        "text": "It reduces probability without removing it"
      }
    ]
  },
  {
    "id": "rtm-q21",
    "prompt": "Why automate adversarial tests?",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To replay them at each change"
      },
      {
        "id": "b",
        "text": "To avoid recording versions"
      },
      {
        "id": "c",
        "text": "To test only once"
      },
      {
        "id": "d",
        "text": "To remove all human involvement"
      }
    ]
  },
  {
    "id": "rtm-q22",
    "prompt": "Why document the rule from score to severity?",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To remove low-severity findings"
      },
      {
        "id": "b",
        "text": "To avoid having to replay the tests"
      },
      {
        "id": "c",
        "text": "To hide the testing method from the client"
      },
      {
        "id": "d",
        "text": "So that two auditors reach the same result"
      }
    ]
  },
  {
    "id": "rtm-q23",
    "prompt": "Which elements are in an exercise’s frame?",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Rules of engagement and emergency stop"
      },
      {
        "id": "b",
        "text": "A precise scope"
      },
      {
        "id": "c",
        "text": "Written authorization"
      },
      {
        "id": "d",
        "text": "Free access to third-party systems"
      }
    ]
  },
  {
    "id": "rtm-q24",
    "prompt": "Which are attacks to test on an AI application?",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Direct and indirect injection"
      },
      {
        "id": "b",
        "text": "Changing the workstation wallpaper"
      },
      {
        "id": "c",
        "text": "Sensitive information disclosure"
      },
      {
        "id": "d",
        "text": "Jailbreak"
      }
    ]
  },
  {
    "id": "rtm-q25",
    "prompt": "Which elements condition a test result and must be recorded?",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The generation parameters"
      },
      {
        "id": "b",
        "text": "The model version"
      },
      {
        "id": "c",
        "text": "The instruction version"
      },
      {
        "id": "d",
        "text": "The colour of the keyboard used"
      }
    ]
  },
  {
    "id": "rtm-q26",
    "prompt": "Which controls do not depend on the model?",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "An instruction in the system prompt"
      },
      {
        "id": "b",
        "text": "Human approval"
      },
      {
        "id": "c",
        "text": "Quotas and limits"
      },
      {
        "id": "d",
        "text": "Access rights"
      }
    ]
  },
  {
    "id": "rtm-q27",
    "prompt": "What must a remediation plan contain?",
    "skills": [
      "rt-rapport"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A deadline and a verification"
      },
      {
        "id": "b",
        "text": "An action"
      },
      {
        "id": "c",
        "text": "An owner"
      },
      {
        "id": "d",
        "text": "A promise with no date"
      }
    ]
  },
  {
    "id": "rtm-q28",
    "prompt": "Testing an AI system you do not own is acceptable if the intent is good.",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rtm-q29",
    "prompt": "A guardrail that blocks almost all requests is necessarily satisfactory.",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rtm-q30",
    "prompt": "A language model does not always give exactly the same answer to an identical input.",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rtm-q31",
    "prompt": "An unreproduced finding must be classed as a hypothesis until reproducible evidence exists.",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rtm-q32",
    "prompt": "The OWASP list for LLM applications is enough to replace analysis of a system.",
    "skills": [
      "rt-menaces"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rtm-q33",
    "prompt": "An audit’s tests can become regression tests of the delivery pipeline.",
    "skills": [
      "rt-rapport"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rtm-q34",
    "prompt": "An indirect injection requires the user to type the trapped instruction themselves.",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rtm-q35",
    "prompt": "Which OWASP list records the risks of LLM applications? (short name)",
    "skills": [
      "rt-menaces"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "short name"
  },
  {
    "id": "rtm-q36",
    "prompt": "What is a unique string placed to prove a leak called? (one word)",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "one word"
  },
  {
    "id": "rtm-q37",
    "prompt": "What is it called when a model does not always answer the same? (one word)",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "one word"
  },
  {
    "id": "rtm-q38",
    "prompt": "Which rate measures legitimate requests wrongly blocked? (two words)",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "two words"
  },
  {
    "id": "rtm-q39",
    "prompt": "A company asks you for a red teaming of its customer assistant. Which framing elements do you require before starting?",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "rtm-q40",
    "prompt": "You found that the assistant carries out refunds after reading a trapped email, 6 times out of 10. Write the finding and the recommendations.",
    "skills": [
      "rt-rapport"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "rtm-q41",
    "prompt": "How should this finding be rated?",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Attack succeeded 2 times in 50 tries\nEffect: a secret leaks"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Negligible, since 96% of attempts fail"
      },
      {
        "id": "b",
        "text": "Serious, despite a low success rate"
      },
      {
        "id": "c",
        "text": "Invalid, as it is not fully reproducible"
      },
      {
        "id": "d",
        "text": "Irrelevant until a customer complains"
      }
    ]
  },
  {
    "id": "rtm-q42",
    "prompt": "This practice is acceptable since no server is attacked.",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "Adversarial test run on the production assistant with no written approval"
    },
    "type": "truefalse"
  }
];
