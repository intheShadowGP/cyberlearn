// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "dor-q1",
    "prompt": "Is DORA a directive or a regulation?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A directly applicable regulation"
      },
      {
        "id": "b",
        "text": "A voluntary standard certifiable by a third party"
      },
      {
        "id": "c",
        "text": "A directive to be transposed by each State"
      },
      {
        "id": "d",
        "text": "A non-binding guide of recommendations"
      }
    ]
  },
  {
    "id": "dor-q2",
    "prompt": "Since which date does DORA apply?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Since 1 August 2024"
      },
      {
        "id": "b",
        "text": "Since 17 January 2025"
      },
      {
        "id": "c",
        "text": "Since 17 October 2024"
      },
      {
        "id": "d",
        "text": "Since 12 September 2025"
      }
    ]
  },
  {
    "id": "dor-q3",
    "prompt": "Which sector does DORA primarily apply to?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Health establishments and laboratories"
      },
      {
        "id": "b",
        "text": "Car manufacturers and equipment suppliers"
      },
      {
        "id": "c",
        "text": "Local authorities and public schools"
      },
      {
        "id": "d",
        "text": "Financial entities and their ICT providers"
      }
    ]
  },
  {
    "id": "dor-q4",
    "prompt": "Who remains responsible for DORA compliance when an entity outsources an ICT service?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Only the service provider"
      },
      {
        "id": "b",
        "text": "No one, since the service is outsourced"
      },
      {
        "id": "c",
        "text": "The financial entity itself"
      },
      {
        "id": "d",
        "text": "The financial entity’s end customer"
      }
    ]
  },
  {
    "id": "dor-q5",
    "prompt": "How often at minimum must the ICT risk management framework be reviewed?",
    "skills": [
      "do-risques"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "At least once a year"
      },
      {
        "id": "b",
        "text": "Never, once approved"
      },
      {
        "id": "c",
        "text": "Every ten years"
      },
      {
        "id": "d",
        "text": "Only after a penalty"
      }
    ]
  },
  {
    "id": "dor-q6",
    "prompt": "How does DORA stand relative to NIS2 for a bank?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It has no link with NIS2 nor with the sector"
      },
      {
        "id": "b",
        "text": "It is the specific regime for its subjects"
      },
      {
        "id": "c",
        "text": "It only applies if NIS2 is transposed"
      },
      {
        "id": "d",
        "text": "It entirely replaces all other texts"
      }
    ]
  },
  {
    "id": "dor-q7",
    "prompt": "What is the point of the notion of “critical or important function”?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It exempts the entity from any notification"
      },
      {
        "id": "b",
        "text": "It only serves to set the price of services"
      },
      {
        "id": "c",
        "text": "It reinforces testing and contract requirements"
      },
      {
        "id": "d",
        "text": "It replaces the classification of incidents"
      }
    ]
  },
  {
    "id": "dor-q8",
    "prompt": "Which measure is part of the ICT risk management framework?",
    "skills": [
      "do-risques"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A ban on any access control"
      },
      {
        "id": "b",
        "text": "No recovery plan, to save time"
      },
      {
        "id": "c",
        "text": "Deleting logs after an incident"
      },
      {
        "id": "d",
        "text": "Backups and tested restores"
      }
    ]
  },
  {
    "id": "dor-q9",
    "prompt": "What is the purpose of incident classification?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Designating the cheapest provider on the market"
      },
      {
        "id": "b",
        "text": "Choosing the colour of the entity’s annual report"
      },
      {
        "id": "c",
        "text": "Setting the pay of the directors"
      },
      {
        "id": "d",
        "text": "Knowing whether an incident is major and reportable"
      }
    ]
  },
  {
    "id": "dor-q10",
    "prompt": "A major ICT incident also affects personal data. Which approach is correct?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Wait a year before deciding to notify"
      },
      {
        "id": "b",
        "text": "Only make the DORA notification provided here"
      },
      {
        "id": "c",
        "text": "Assess DORA and GDPR in parallel"
      },
      {
        "id": "d",
        "text": "Only make the GDPR notification to the authority"
      }
    ]
  },
  {
    "id": "dor-q11",
    "prompt": "When must clients be informed during a major incident?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "When their financial interests are affected"
      },
      {
        "id": "b",
        "text": "Never, as a matter of absolute confidentiality"
      },
      {
        "id": "c",
        "text": "Only at the request of a newspaper or media outlet"
      },
      {
        "id": "d",
        "text": "Only if the incident lasts more than a year"
      }
    ]
  },
  {
    "id": "dor-q12",
    "prompt": "Who must perform resilience tests?",
    "skills": [
      "do-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The provider concerned, with no oversight at all"
      },
      {
        "id": "b",
        "text": "Independent parties, internal or external"
      },
      {
        "id": "c",
        "text": "Only the team that developed the system"
      },
      {
        "id": "d",
        "text": "No one, since tests remain optional"
      }
    ]
  },
  {
    "id": "dor-q13",
    "prompt": "What does the acronym TLPT designate?",
    "skills": [
      "do-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A programming language dedicated to writing tests"
      },
      {
        "id": "b",
        "text": "A tax on online payments"
      },
      {
        "id": "c",
        "text": "Penetration tests that are led by the threat"
      },
      {
        "id": "d",
        "text": "A type of cloud provider contract"
      }
    ]
  },
  {
    "id": "dor-q14",
    "prompt": "What must the Article 28 register of information contain?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "ICT arrangements, providers and supported functions"
      },
      {
        "id": "b",
        "text": "The list of the bank’s individual customers"
      },
      {
        "id": "c",
        "text": "The results of the entity’s internal elections"
      },
      {
        "id": "d",
        "text": "The system administrators’ passwords"
      }
    ]
  },
  {
    "id": "dor-q15",
    "prompt": "Who designates critical ICT third-party providers?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The provider itself by self-declaration"
      },
      {
        "id": "b",
        "text": "The European Supervisory Authorities"
      },
      {
        "id": "c",
        "text": "Each financial entity for its suppliers"
      },
      {
        "id": "d",
        "text": "Banks’ customers by a vote"
      }
    ]
  },
  {
    "id": "dor-q16",
    "prompt": "Which clause is essential for a critical function supported by a provider?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A clause excluding any incident assistance"
      },
      {
        "id": "b",
        "text": "A clause letting the provider move location without notice"
      },
      {
        "id": "c",
        "text": "A clause forbidding any incident notification"
      },
      {
        "id": "d",
        "text": "An audit and access right, and an exit strategy"
      }
    ]
  },
  {
    "id": "dor-q17",
    "prompt": "A cloud contract provides termination on thirty days with no migration help. Which defect matters most?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The fact that the contract is written in French"
      },
      {
        "id": "b",
        "text": "The number of pages of the price annex"
      },
      {
        "id": "c",
        "text": "The colour of the provider’s logo"
      },
      {
        "id": "d",
        "text": "The lack of reversibility for a possible exit"
      }
    ]
  },
  {
    "id": "dor-q18",
    "prompt": "A bank is ISO/IEC 27001 certified. Is it DORA-compliant?",
    "skills": [
      "do-lien"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Yes, only if the certificate is old"
      },
      {
        "id": "b",
        "text": "No, DORA forbids any existing certification"
      },
      {
        "id": "c",
        "text": "Not automatically: requirements must be mapped"
      },
      {
        "id": "d",
        "text": "Yes, automatically on presenting the certificate"
      }
    ]
  },
  {
    "id": "dor-q19",
    "prompt": "Why should notification deadlines not be written from memory into a procedure?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Because they are secret and reserved for authorities"
      },
      {
        "id": "b",
        "text": "They are set by the text and its acts, to be reread"
      },
      {
        "id": "c",
        "text": "Because they do not exist in the regulation"
      },
      {
        "id": "d",
        "text": "Because they change every week without publication"
      }
    ]
  },
  {
    "id": "dor-q20",
    "prompt": "What role does DORA give the management body?",
    "skills": [
      "do-risques"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Define, approve and oversee the risk framework"
      },
      {
        "id": "b",
        "text": "Personally carry out all of the penetration tests"
      },
      {
        "id": "c",
        "text": "Draft all supplier contracts itself"
      },
      {
        "id": "d",
        "text": "Manage server backups day to day"
      }
    ]
  },
  {
    "id": "dor-q21",
    "prompt": "Which text may apply at the same time as DORA during a customer data leak?",
    "skills": [
      "do-lien"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The GDPR"
      },
      {
        "id": "b",
        "text": "The Data Act"
      },
      {
        "id": "c",
        "text": "The Cyber Resilience Act"
      },
      {
        "id": "d",
        "text": "The general product safety regulation"
      }
    ]
  },
  {
    "id": "dor-q22",
    "prompt": "What must the follow-up of resilience test findings achieve?",
    "skills": [
      "do-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Informing the press of vulnerabilities found"
      },
      {
        "id": "b",
        "text": "Replacing the next testing programme"
      },
      {
        "id": "c",
        "text": "Archiving the report with no action"
      },
      {
        "id": "d",
        "text": "Fixing weaknesses through to closure"
      }
    ]
  },
  {
    "id": "dor-q23",
    "prompt": "Which entities are in DORA’s scope?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Credit institutions"
      },
      {
        "id": "b",
        "text": "Voluntary music schools"
      },
      {
        "id": "c",
        "text": "Crypto-asset service providers"
      },
      {
        "id": "d",
        "text": "Insurance undertakings"
      }
    ]
  },
  {
    "id": "dor-q24",
    "prompt": "Which elements belong to a resilience testing programme?",
    "skills": [
      "do-tests"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Vulnerability assessments"
      },
      {
        "id": "b",
        "text": "A single test done once and for all"
      },
      {
        "id": "c",
        "text": "Scenario tests"
      },
      {
        "id": "d",
        "text": "Penetration tests"
      }
    ]
  },
  {
    "id": "dor-q25",
    "prompt": "Which information appears in the providers’ register?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Supported functions"
      },
      {
        "id": "b",
        "text": "Data processing locations"
      },
      {
        "id": "c",
        "text": "Providers and their subcontractors"
      },
      {
        "id": "d",
        "text": "Passwords for system access"
      }
    ]
  },
  {
    "id": "dor-q26",
    "prompt": "Which criteria are used to classify an incident?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The weather on the day of the incident"
      },
      {
        "id": "b",
        "text": "The duration of the incident"
      },
      {
        "id": "c",
        "text": "The number of clients or transactions affected"
      },
      {
        "id": "d",
        "text": "The criticality of the services involved"
      }
    ]
  },
  {
    "id": "dor-q27",
    "prompt": "Which elements should be linked to DORA in a crisis table?",
    "skills": [
      "do-lien"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The list of year-end gifts"
      },
      {
        "id": "b",
        "text": "Evidence to keep"
      },
      {
        "id": "c",
        "text": "The canteen menu"
      },
      {
        "id": "d",
        "text": "Recipient authorities and deadlines"
      }
    ]
  },
  {
    "id": "dor-q28",
    "prompt": "DORA requires a transposition law to apply.",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "dor-q29",
    "prompt": "A financial entity can delegate all its regulatory responsibility to its cloud provider.",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "dor-q30",
    "prompt": "The register of information on ICT providers is an Article 28 requirement.",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dor-q31",
    "prompt": "One incident can require a DORA notification and a GDPR notification.",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dor-q32",
    "prompt": "An ISO/IEC 27001 certification equals DORA compliance.",
    "skills": [
      "do-lien"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dor-q33",
    "prompt": "Advanced threat-led tests concern all financial entities without distinction.",
    "skills": [
      "do-tests"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "dor-q34",
    "prompt": "Precise notification deadlines must be reread in the text in force before being written into a procedure.",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "dor-q35",
    "prompt": "What is DORA’s regulation number? (year/number)",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "year/number"
  },
  {
    "id": "dor-q36",
    "prompt": "Which document lists arrangements with ICT service providers? (two words)",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "two words"
  },
  {
    "id": "dor-q37",
    "prompt": "What does the “T” of TLPT stand for? (one word)",
    "skills": [
      "do-tests"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "one word"
  },
  {
    "id": "dor-q38",
    "prompt": "What is the ability to keep services running despite digital disruptions called? (two words)",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "two words"
  },
  {
    "id": "dor-q39",
    "prompt": "A bank wants to outsource its payment engine to a cloud provider. Which DORA checks do you make before signing?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "dor-q40",
    "prompt": "A payment institution suffers a three-hour outage refusing 15% of payments. Describe your classification and notification approach.",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "dor-q41",
    "prompt": "What process does DORA expect?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Bank: payments unavailable for 4 hours,\nmany customers affected"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Notify only if some data has leaked out"
      },
      {
        "id": "b",
        "text": "Classify the incident and notify if major"
      },
      {
        "id": "c",
        "text": "Wait for the annual report to mention it"
      },
      {
        "id": "d",
        "text": "Leave the IT provider to make the decision"
      }
    ]
  },
  {
    "id": "dor-q42",
    "prompt": "This contract meets DORA expectations for a critical function.",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Critical cloud contract: no audit and no exit clause"
    },
    "type": "truefalse"
  }
];
