// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "apis-q1",
    "prompt": "What is a shadow interface?",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A route in service that the inventory does not list"
      },
      {
        "id": "b",
        "text": "A route protected by a second factor"
      },
      {
        "id": "c",
        "text": "A route of the contract that no client calls any more"
      },
      {
        "id": "d",
        "text": "A route reserved for local unit tests"
      }
    ]
  },
  {
    "id": "apis-q2",
    "prompt": "Which source best shows the routes actually used?",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The original project specification"
      },
      {
        "id": "b",
        "text": "The approved architecture diagram"
      },
      {
        "id": "c",
        "text": "The gateway access logs"
      },
      {
        "id": "d",
        "text": "The mockups of the mobile app"
      }
    ]
  },
  {
    "id": "apis-q3",
    "prompt": "An OpenAPI contract alone guarantees that all exposed routes are known.",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "apis-q4",
    "prompt": "Retiring an unused old API version reduces the attack surface.",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q5",
    "prompt": "Which information is most often missing when a reported flaw stays unfixed?",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The creation date of the code repository"
      },
      {
        "id": "b",
        "text": "The name of the team that owns the interface"
      },
      {
        "id": "c",
        "text": "The colour of the logo shown by the portal"
      },
      {
        "id": "d",
        "text": "The number of lines of the service concerned"
      }
    ]
  },
  {
    "id": "apis-q6",
    "prompt": "A user changes `1042` to `1043` in the address and reads another customer’s invoice. Which flaw is it?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "SQL injection in the path parameter"
      },
      {
        "id": "b",
        "text": "Request forgery coming from another site"
      },
      {
        "id": "c",
        "text": "Stored cross-site scripting in the invoice"
      },
      {
        "id": "d",
        "text": "Missing object-level authorization"
      }
    ]
  },
  {
    "id": "apis-q7",
    "prompt": "Which fix is the most robust against this flaw?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Filter the query by the owner taken from the token"
      },
      {
        "id": "b",
        "text": "Replace the invoice numbers with random UUID identifiers"
      },
      {
        "id": "c",
        "text": "Hide the number in the mobile interface"
      },
      {
        "id": "d",
        "text": "Ask the client to send its organisation"
      }
    ]
  },
  {
    "id": "apis-q8",
    "prompt": "Random identifiers make the ownership check unnecessary.",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q9",
    "prompt": "A profile update accepts `\"role\": \"admin\"`. What is this flaw called?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Directory traversal through the body"
      },
      {
        "id": "b",
        "text": "Mass assignment of properties"
      },
      {
        "id": "c",
        "text": "Session fixation before login"
      },
      {
        "id": "d",
        "text": "Race condition on the profile"
      }
    ]
  },
  {
    "id": "apis-q10",
    "prompt": "Which measures reduce excessive exposure and mass assignment?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Rename database columns with a prefix"
      },
      {
        "id": "b",
        "text": "Declare the allowed input fields per operation"
      },
      {
        "id": "c",
        "text": "Build the response from a dedicated output object"
      },
      {
        "id": "d",
        "text": "Compress responses before sending them"
      }
    ]
  },
  {
    "id": "apis-q11",
    "prompt": "What rule applies to a route with no declared authorization policy?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Open it to already logged-in users"
      },
      {
        "id": "b",
        "text": "Restrict it by network without authentication"
      },
      {
        "id": "c",
        "text": "Refuse it as long as no rule is written"
      },
      {
        "id": "d",
        "text": "Open it and then monitor its use"
      }
    ]
  },
  {
    "id": "apis-q12",
    "prompt": "A function missing from the app menus can still be called directly.",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "apis-q13",
    "prompt": "Describe how you would test isolation between two organisations on an existing API.",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "apis-q14",
    "prompt": "What does it mean for a token to be a “bearer” token?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It carries the user’s password"
      },
      {
        "id": "b",
        "text": "It can only be used from one IP address"
      },
      {
        "id": "c",
        "text": "It encrypts the request body itself"
      },
      {
        "id": "d",
        "text": "Holding it is enough to be able to use it"
      }
    ]
  },
  {
    "id": "apis-q15",
    "prompt": "This signed token reaches the billing API. Why reject it?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Its scope contains no special character"
      },
      {
        "id": "b",
        "text": "Its subject is not an e-mail address"
      },
      {
        "id": "c",
        "text": "Its audience designates another interface"
      },
      {
        "id": "d",
        "text": "Its signature uses an asymmetric key"
      }
    ]
  },
  {
    "id": "apis-q16",
    "prompt": "Which check is missing if the API accepts this token today, years after its `exp`?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "context": {
      "lang": "json",
      "code": "{ \"aud\": \"api-facturation\", \"exp\": 1600000000 }"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Verification of the expiry date"
      },
      {
        "id": "b",
        "text": "Presence of a browser cookie"
      },
      {
        "id": "c",
        "text": "Alphabetical sorting of the claims"
      },
      {
        "id": "d",
        "text": "Compression of the token header"
      }
    ]
  },
  {
    "id": "apis-q17",
    "prompt": "The content of a signed, unencrypted JWT can be read by anyone holding it.",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q18",
    "prompt": "A library can safely pick the algorithm from the header of the received token.",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "apis-q19",
    "prompt": "What does an API key sent by a mobile app prove?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Which user is acting and with what rights"
      },
      {
        "id": "b",
        "text": "That the phone is fully patched"
      },
      {
        "id": "c",
        "text": "That the installed app has never been modified"
      },
      {
        "id": "d",
        "text": "Which project is calling, without identifying the user"
      }
    ]
  },
  {
    "id": "apis-q20",
    "prompt": "Which JWT claim designates the intended recipient of the token? (three letters)",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "apis-q21",
    "prompt": "What does the scope `invoices:read` cover?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Reading all the invoices of all the organisations"
      },
      {
        "id": "b",
        "text": "The type of action allowed, not the specific objects"
      },
      {
        "id": "c",
        "text": "Proof that the calling network is safe"
      },
      {
        "id": "d",
        "text": "Changing invoices already viewed"
      }
    ]
  },
  {
    "id": "apis-q22",
    "prompt": "Which HTTP status signals that a rate limit is reached?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "401"
      },
      {
        "id": "b",
        "text": "404"
      },
      {
        "id": "c",
        "text": "429"
      },
      {
        "id": "d",
        "text": "502"
      }
    ]
  },
  {
    "id": "apis-q23",
    "prompt": "A common password is tried once on 20,000 accounts. Which limit alone misses it?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An alert on the overall volume of failures"
      },
      {
        "id": "b",
        "text": "A rejection of common passwords"
      },
      {
        "id": "c",
        "text": "A cap on failures per source address"
      },
      {
        "id": "d",
        "text": "A cap on failures per account"
      }
    ]
  },
  {
    "id": "apis-q24",
    "prompt": "Which bounds protect an API against excessive resource consumption?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Display of a legal notice on the portal"
      },
      {
        "id": "b",
        "text": "Maximum cost and depth of a GraphQL query"
      },
      {
        "id": "c",
        "text": "Maximum size of a request body"
      },
      {
        "id": "d",
        "text": "Maximum number of items per page"
      }
    ]
  },
  {
    "id": "apis-q25",
    "prompt": "A sequence of entirely valid requests can constitute abuse.",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q26",
    "prompt": "An API downloads the image whose address the client provides. What is the main risk?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Changing the client organisation’s DNS zone"
      },
      {
        "id": "b",
        "text": "Making the server call internal services"
      },
      {
        "id": "c",
        "text": "Breaking the signature of issued access tokens"
      },
      {
        "id": "d",
        "text": "Stealing another visitor’s session cookie"
      }
    ]
  },
  {
    "id": "apis-q27",
    "prompt": "How should data returned by a partner API be treated?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "As input to be validated"
      },
      {
        "id": "b",
        "text": "As trusted, since the contract is signed"
      },
      {
        "id": "c",
        "text": "As code to run directly"
      },
      {
        "id": "d",
        "text": "As trusted if the link uses TLS"
      }
    ]
  },
  {
    "id": "apis-q28",
    "prompt": "What must an API access log never contain?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The status code returned"
      },
      {
        "id": "b",
        "text": "The full access token"
      },
      {
        "id": "c",
        "text": "The internal identifier of the caller"
      },
      {
        "id": "d",
        "text": "The template of the route called"
      }
    ]
  },
  {
    "id": "apis-q29",
    "prompt": "What does this excerpt show?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "u-9 org=A GET /v1/dossiers/301 200 owner=B\nu-9 org=A GET /v1/dossiers/302 404\nu-9 org=A GET /v1/dossiers/303 200 owner=C"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An expired token rejected at every attempt"
      },
      {
        "id": "b",
        "text": "A database outage returning errors to the client"
      },
      {
        "id": "c",
        "text": "An enumeration obtaining other people’s objects"
      },
      {
        "id": "d",
        "text": "A rate limit blocking a bot"
      }
    ]
  },
  {
    "id": "apis-q30",
    "prompt": "Logging authorization refusals helps detect abuse attempts.",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q31",
    "prompt": "A per-IP-address limit is enough to stop all API abuse.",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q32",
    "prompt": "Which four-letter acronym designates the object-level authorization flaw in the OWASP API ranking?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "apis-q33",
    "prompt": "Why answer 404 on another customer’s object, and the same way everywhere?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To avoid confirming that the object exists"
      },
      {
        "id": "b",
        "text": "To speed up the database query"
      },
      {
        "id": "c",
        "text": "To avoid writing the refusal to the log"
      },
      {
        "id": "d",
        "text": "To dispense with the ownership check"
      }
    ]
  },
  {
    "id": "apis-q34",
    "prompt": "Which checks must an API perform on an access JWT?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Matching issuer and audience"
      },
      {
        "id": "b",
        "text": "Token length a multiple of four"
      },
      {
        "id": "c",
        "text": "Signature with a trusted key and expected algorithm"
      },
      {
        "id": "d",
        "text": "Expiry not passed"
      }
    ]
  },
  {
    "id": "apis-q35",
    "prompt": "Which solution suits two internal services?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No authentication on the internal network"
      },
      {
        "id": "b",
        "text": "A common password written in the code"
      },
      {
        "id": "c",
        "text": "The personal key of a developer in the team"
      },
      {
        "id": "d",
        "text": "Workload identities with short-lived tokens"
      }
    ]
  },
  {
    "id": "apis-q36",
    "prompt": "Which trait distinguishes GraphQL from common REST?",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Requests never travel over HTTP"
      },
      {
        "id": "b",
        "text": "The client selects fields on a single endpoint"
      },
      {
        "id": "c",
        "text": "The server no longer needs authorization checks"
      },
      {
        "id": "d",
        "text": "No schema describes the exchanged types"
      }
    ]
  },
  {
    "id": "apis-q37",
    "prompt": "After a leak by enumeration, which measure establishes the real extent?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Delete the logs tied to the faulty account"
      },
      {
        "id": "b",
        "text": "Restart the gateway and observe"
      },
      {
        "id": "c",
        "text": "Count all requests received this month"
      },
      {
        "id": "d",
        "text": "List other people’s objects successfully served"
      }
    ]
  },
  {
    "id": "apis-q38",
    "prompt": "Which document usually describes the paths and types of a REST API?",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An OpenAPI description"
      },
      {
        "id": "b",
        "text": "An X.509 certificate"
      },
      {
        "id": "c",
        "text": "A DNS zone file"
      },
      {
        "id": "d",
        "text": "A YARA rule"
      }
    ]
  },
  {
    "id": "apis-q39",
    "prompt": "An account reads 4,000 records in ten minutes. What do you do?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "apis-q40",
    "prompt": "Why reject unknown fields rather than ignore them?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The database no longer needs separate rights"
      },
      {
        "id": "b",
        "text": "The token no longer needs to expire"
      },
      {
        "id": "c",
        "text": "The attempt becomes visible and loggable"
      },
      {
        "id": "d",
        "text": "The response becomes faster to produce"
      }
    ]
  }
];
