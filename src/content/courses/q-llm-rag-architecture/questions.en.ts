// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "rag-q1",
    "prompt": "In what unit does an LLM process text?",
    "skills": [
      "ra-llm"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "In complete sentences sorted by topic"
      },
      {
        "id": "b",
        "text": "In numbered document pages one by one"
      },
      {
        "id": "c",
        "text": "In isolated letters with no grouping at all"
      },
      {
        "id": "d",
        "text": "In tokens produced by a tokenizer"
      }
    ]
  },
  {
    "id": "rag-q2",
    "prompt": "What does the context window contain?",
    "skills": [
      "ra-llm"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Instructions, fragments and question"
      },
      {
        "id": "b",
        "text": "Only the answers of earlier conversations"
      },
      {
        "id": "c",
        "text": "Only the last question the person typed"
      },
      {
        "id": "d",
        "text": "The passwords of all the platform users"
      }
    ]
  },
  {
    "id": "rag-q3",
    "prompt": "What is an embedding?",
    "skills": [
      "ra-embed"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A random identifier unrelated to meaning"
      },
      {
        "id": "b",
        "text": "A vector that represents the meaning of a text"
      },
      {
        "id": "c",
        "text": "An irreversible encryption of the original text"
      },
      {
        "id": "d",
        "text": "A compressed copy of the source file"
      }
    ]
  },
  {
    "id": "rag-q4",
    "prompt": "What does RAG stand for?",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Automatic graph recognition"
      },
      {
        "id": "b",
        "text": "Secure global access network"
      },
      {
        "id": "c",
        "text": "Retrieval-augmented generation"
      },
      {
        "id": "d",
        "text": "Administrative register of large models"
      }
    ]
  },
  {
    "id": "rag-q5",
    "prompt": "Where must a RAG’s access control apply?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Only in the system instruction"
      },
      {
        "id": "b",
        "text": "At the retrieval of fragments"
      },
      {
        "id": "c",
        "text": "After the answer is sent to the person"
      },
      {
        "id": "d",
        "text": "Only in the graphical interface"
      }
    ]
  },
  {
    "id": "rag-q6",
    "prompt": "Why can a confidential document placed in the context come out?",
    "skills": [
      "ra-llm"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Because the temperature is always set to zero"
      },
      {
        "id": "b",
        "text": "Because the context is emptied after each word"
      },
      {
        "id": "c",
        "text": "It does not separate instructions and data"
      },
      {
        "id": "d",
        "text": "Because the model always encrypts its outputs"
      }
    ]
  },
  {
    "id": "rag-q7",
    "prompt": "Why should an embedding not be seen as anonymization?",
    "skills": [
      "ra-embed"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Part of the source can be rebuilt"
      },
      {
        "id": "b",
        "text": "Because vectors are public by default everywhere"
      },
      {
        "id": "c",
        "text": "Because a vector is always a plain text file"
      },
      {
        "id": "d",
        "text": "Because vectors are signed by the vendor itself"
      }
    ]
  },
  {
    "id": "rag-q8",
    "prompt": "What happens if you change the embedding model without reindexing?",
    "skills": [
      "ra-embed"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Access rights are recomputed automatically"
      },
      {
        "id": "b",
        "text": "Old vectors are silently deleted"
      },
      {
        "id": "c",
        "text": "Search becomes faster and safer"
      },
      {
        "id": "d",
        "text": "Search degrades because the spaces differ"
      }
    ]
  },
  {
    "id": "rag-q9",
    "prompt": "Which practice reduces the risk of customer mixing in a vector database?",
    "skills": [
      "ra-vector"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Namespaces or indexes separated per tenant"
      },
      {
        "id": "b",
        "text": "A single shared index with an optional filter"
      },
      {
        "id": "c",
        "text": "One administrator account for all requests"
      },
      {
        "id": "d",
        "text": "A common password for all services"
      }
    ]
  },
  {
    "id": "rag-q10",
    "prompt": "What must each fragment’s metadata carry for correct access control?",
    "skills": [
      "ra-vector"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The font colour of the document concerned"
      },
      {
        "id": "b",
        "text": "The model name of the server machine hosting it"
      },
      {
        "id": "c",
        "text": "The number of pages of the original presentation"
      },
      {
        "id": "d",
        "text": "The authorized groups of the source"
      }
    ]
  },
  {
    "id": "rag-q11",
    "prompt": "Why does chunking influence security and quality?",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It removes the need to control the sources"
      },
      {
        "id": "b",
        "text": "It decides what is retrieved"
      },
      {
        "id": "c",
        "text": "It replaces encryption of the source files"
      },
      {
        "id": "d",
        "text": "It sets the price of the language model used"
      }
    ]
  },
  {
    "id": "rag-q12",
    "prompt": "Which RAG variant adds steps to control?",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Disabling all the rights filters of the index"
      },
      {
        "id": "b",
        "text": "Removing any document base from the system"
      },
      {
        "id": "c",
        "text": "Iterative retrieval by an agent"
      },
      {
        "id": "d",
        "text": "Stopping all the document indexing for good"
      }
    ]
  },
  {
    "id": "rag-q13",
    "prompt": "What is an indirect injection in a RAG?",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A power outage in the server room"
      },
      {
        "id": "b",
        "text": "An SQL query sent by an administrator"
      },
      {
        "id": "c",
        "text": "A colour change of the web interface"
      },
      {
        "id": "d",
        "text": "A document holding instructions"
      }
    ]
  },
  {
    "id": "rag-q14",
    "prompt": "How can an answer exfiltrate data?",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Through an image whose address carries it"
      },
      {
        "id": "b",
        "text": "Through a modified wallpaper in the browser"
      },
      {
        "id": "c",
        "text": "Through a simple larger font in the answer"
      },
      {
        "id": "d",
        "text": "Through the choice of another local time zone"
      }
    ]
  },
  {
    "id": "rag-q15",
    "prompt": "What should be avoided in the configuration of a RAG connector?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A list of sources approved by their owners"
      },
      {
        "id": "b",
        "text": "A periodic review of all active connectors"
      },
      {
        "id": "c",
        "text": "An administrator account for all sources"
      },
      {
        "id": "d",
        "text": "Read rights limited to one single source"
      }
    ]
  },
  {
    "id": "rag-q16",
    "prompt": "What does the faithfulness (groundedness) of a RAG evaluate?",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The number of employees of the customer company"
      },
      {
        "id": "b",
        "text": "Whether the answer rests on fragments"
      },
      {
        "id": "c",
        "text": "The colour of the assistant’s logo on the page"
      },
      {
        "id": "d",
        "text": "The display speed of the site’s pages online"
      }
    ]
  },
  {
    "id": "rag-q17",
    "prompt": "What should preferably be logged for retrieved fragments?",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The passwords of the users concerned by the request"
      },
      {
        "id": "b",
        "text": "No trace at all, to avoid any analysis whatsoever"
      },
      {
        "id": "c",
        "text": "Their identifiers, not their full content"
      },
      {
        "id": "d",
        "text": "The full content of each document with no limit"
      }
    ]
  },
  {
    "id": "rag-q18",
    "prompt": "Why is a rights filter applied after re-ranking insufficient?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Forbidden fragments may have influenced it"
      },
      {
        "id": "b",
        "text": "Because the filter always slows the model down"
      },
      {
        "id": "c",
        "text": "Because re-ranking removes the rights entirely"
      },
      {
        "id": "d",
        "text": "Because rights filters are forbidden by law"
      }
    ]
  },
  {
    "id": "rag-q19",
    "prompt": "A falsified content comes up for every question on transfers. Which flaw is this?",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A network denial of service"
      },
      {
        "id": "b",
        "text": "A colour defect of the displayed text"
      },
      {
        "id": "c",
        "text": "A server power supply failure"
      },
      {
        "id": "d",
        "text": "Poisoning of the document corpus"
      }
    ]
  },
  {
    "id": "rag-q20",
    "prompt": "What does passing identity end to end mean in a RAG?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The identity is erased before any retrieval"
      },
      {
        "id": "b",
        "text": "The user’s identity travels with the request"
      },
      {
        "id": "c",
        "text": "The model itself chooses the rights to apply"
      },
      {
        "id": "d",
        "text": "All users share one single technical account"
      }
    ]
  },
  {
    "id": "rag-q21",
    "prompt": "Which test best proves the absence of cross-user leakage?",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A satisfaction survey of all the users"
      },
      {
        "id": "b",
        "text": "Reading the full product documentation"
      },
      {
        "id": "c",
        "text": "A speed test of the answer display"
      },
      {
        "id": "d",
        "text": "Two accounts with opposite rights"
      }
    ]
  },
  {
    "id": "rag-q22",
    "prompt": "What must be done when a document is deleted from the source?",
    "skills": [
      "ra-vector"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Remove its fragments and prove it"
      },
      {
        "id": "b",
        "text": "Leave its fragments to keep the history"
      },
      {
        "id": "c",
        "text": "Wait for the next server failure"
      },
      {
        "id": "d",
        "text": "Only disable the interface button"
      }
    ]
  },
  {
    "id": "rag-q23",
    "prompt": "Which are attack surfaces of a RAG?",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The wallpaper in the team’s office"
      },
      {
        "id": "b",
        "text": "The collection connector"
      },
      {
        "id": "c",
        "text": "The indexed documents"
      },
      {
        "id": "d",
        "text": "The output rendered to the user"
      }
    ]
  },
  {
    "id": "rag-q24",
    "prompt": "Which steps are part of ingestion?",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Collecting documents"
      },
      {
        "id": "b",
        "text": "Splitting into fragments"
      },
      {
        "id": "c",
        "text": "Computing embeddings"
      },
      {
        "id": "d",
        "text": "The final answer to the user"
      }
    ]
  },
  {
    "id": "rag-q25",
    "prompt": "Which measures strengthen separation?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Rights copied onto each fragment"
      },
      {
        "id": "b",
        "text": "Indexes separated per tenant"
      },
      {
        "id": "c",
        "text": "Rights filter before ranking"
      },
      {
        "id": "d",
        "text": "One administrator account for everyone"
      }
    ]
  },
  {
    "id": "rag-q26",
    "prompt": "Which measures appear in a RAG test set?",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Respect for rights"
      },
      {
        "id": "b",
        "text": "Retrieval recall"
      },
      {
        "id": "c",
        "text": "Popularity of the vendor’s logo"
      },
      {
        "id": "d",
        "text": "Answer faithfulness"
      }
    ]
  },
  {
    "id": "rag-q27",
    "prompt": "Which statements about embeddings are correct?",
    "skills": [
      "ra-embed"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "They enable search by meaning"
      },
      {
        "id": "b",
        "text": "They are identical from one model to another"
      },
      {
        "id": "c",
        "text": "They make the source data anonymous"
      },
      {
        "id": "d",
        "text": "They must be treated as sensitive data"
      }
    ]
  },
  {
    "id": "rag-q28",
    "prompt": "An LLM keeps in its own memory a user’s previous conversations.",
    "skills": [
      "ra-llm"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rag-q29",
    "prompt": "Asking the model not to show confidential documents is enough to protect them.",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rag-q30",
    "prompt": "A vector database’s backups must be subject to the same controls as documents.",
    "skills": [
      "ra-vector"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rag-q31",
    "prompt": "An indexed document can contain instructions that the model follows.",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rag-q32",
    "prompt": "Two embedding models can be mixed in one index with no effect on search.",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rag-q33",
    "prompt": "Logging the full content of fragments poses no risk to confidentiality.",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rag-q34",
    "prompt": "A RAG with an agent that queries the base several times multiplies chances to bypass a filter.",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rag-q35",
    "prompt": "What are the text fragments processed by an LLM called? (one word)",
    "skills": [
      "ra-llm"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "one word"
  },
  {
    "id": "rag-q36",
    "prompt": "What is the storage of vectors with metadata called? (two words)",
    "skills": [
      "ra-vector"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "two words"
  },
  {
    "id": "rag-q37",
    "prompt": "What is the splitting of documents into fragments called? (one English word)",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "one English word"
  },
  {
    "id": "rag-q38",
    "prompt": "Which OWASP risk targets the injection of instructions through retrieved content? (two words)",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "two words"
  },
  {
    "id": "rag-q39",
    "prompt": "An internal assistant indexes all shares with an administrator account. An employee gets an extract of an HR file. Explain the flaw and its fix.",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "rag-q40",
    "prompt": "Describe the security test set you would run before putting a RAG into production.",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "rag-q41",
    "prompt": "What is the main risk?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Single vector index\nHR and public documents mixed together\nPermission filter: none"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The model forgets the question’s language"
      },
      {
        "id": "b",
        "text": "The answers become far too short"
      },
      {
        "id": "c",
        "text": "A user receives excerpts they may not see"
      },
      {
        "id": "d",
        "text": "The index rejects the public documents"
      }
    ]
  },
  {
    "id": "rag-q42",
    "prompt": "This source can introduce malicious instructions into answers.",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Ingestion: any web page suggested by a user"
    },
    "type": "truefalse"
  }
];
