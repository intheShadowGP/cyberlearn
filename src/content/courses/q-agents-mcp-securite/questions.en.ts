// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "agm-q1",
    "prompt": "What distinguishes an agent from a mere assistant?",
    "skills": [
      "ag-archi"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It is always hosted on the local machine"
      },
      {
        "id": "b",
        "text": "It works with no language model at all"
      },
      {
        "id": "c",
        "text": "It answers only closed questions"
      },
      {
        "id": "d",
        "text": "It chains tool calls"
      }
    ]
  },
  {
    "id": "agm-q2",
    "prompt": "What is an agent’s basic loop?",
    "skills": [
      "ag-archi"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Write, reread, sign, archive, destroy"
      },
      {
        "id": "b",
        "text": "Shut down, wait, restart, forget, return"
      },
      {
        "id": "c",
        "text": "Observe, decide, act, read"
      },
      {
        "id": "d",
        "text": "Buy, install, train, invoice, remind"
      }
    ]
  },
  {
    "id": "agm-q3",
    "prompt": "What does the Model Context Protocol do?",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It connects AI applications to systems"
      },
      {
        "id": "b",
        "text": "It sets the price of model calls"
      },
      {
        "id": "c",
        "text": "It replaces the server’s operating system"
      },
      {
        "id": "d",
        "text": "It automatically encrypts all models"
      }
    ]
  },
  {
    "id": "agm-q4",
    "prompt": "Why must an agent have its own identity?",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "So that its name appears in the interface"
      },
      {
        "id": "b",
        "text": "To limit, audit and revoke its powers"
      },
      {
        "id": "c",
        "text": "So that it replaces the user’s identity"
      },
      {
        "id": "d",
        "text": "So that it can freely choose its rights"
      }
    ]
  },
  {
    "id": "agm-q5",
    "prompt": "In which case is human approval most needed?",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "For any reading of an authorized document"
      },
      {
        "id": "b",
        "text": "For every display of the interface"
      },
      {
        "id": "c",
        "text": "For an irreversible high-impact action"
      },
      {
        "id": "d",
        "text": "For reading an action log"
      }
    ]
  },
  {
    "id": "agm-q6",
    "prompt": "Why is bounding an agent’s tools more reliable than relying on the model?",
    "skills": [
      "ag-archi"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No dangerous tool, no damage"
      },
      {
        "id": "b",
        "text": "Because tools have no real effect"
      },
      {
        "id": "c",
        "text": "Because the model never makes mistakes"
      },
      {
        "id": "d",
        "text": "Because injections no longer exist"
      }
    ]
  },
  {
    "id": "agm-q7",
    "prompt": "Which agent component must be capped in steps, cost and duration?",
    "skills": [
      "ag-archi"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The name of the language model"
      },
      {
        "id": "b",
        "text": "The title of the displayed conversation"
      },
      {
        "id": "c",
        "text": "The colour of the user interface"
      },
      {
        "id": "d",
        "text": "The orchestrator that repeats the loop"
      }
    ]
  },
  {
    "id": "agm-q8",
    "prompt": "How should a tool description from a third-party MCP server be treated?",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "As a secret never to be displayed"
      },
      {
        "id": "b",
        "text": "As untrusted content to reread"
      },
      {
        "id": "c",
        "text": "As always safe documentation"
      },
      {
        "id": "d",
        "text": "As an instruction from the organization"
      }
    ]
  },
  {
    "id": "agm-q9",
    "prompt": "What does the MCP specification say about enforcing its security principles?",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It delegates their enforcement to the model vendor"
      },
      {
        "id": "b",
        "text": "It cannot enforce them at protocol level"
      },
      {
        "id": "c",
        "text": "It makes them optional for critical tools"
      },
      {
        "id": "d",
        "text": "It enforces them automatically on all servers"
      }
    ]
  },
  {
    "id": "agm-q10",
    "prompt": "Which delegation approach is preferable?",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The user’s rights limited to the task"
      },
      {
        "id": "b",
        "text": "The user’s full rights by default"
      },
      {
        "id": "c",
        "text": "A single administrator technical account"
      },
      {
        "id": "d",
        "text": "No rights, with free access afterwards"
      }
    ]
  },
  {
    "id": "agm-q11",
    "prompt": "Where should the access key to an API called by a tool be placed?",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "In the system prompt for simplicity"
      },
      {
        "id": "b",
        "text": "In the tool’s public description"
      },
      {
        "id": "c",
        "text": "On the tool side, not in context"
      },
      {
        "id": "d",
        "text": "In the conversation history"
      }
    ]
  },
  {
    "id": "agm-q12",
    "prompt": "Which isolation suits a tool that runs untrusted code?",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A folder writable by everyone"
      },
      {
        "id": "b",
        "text": "The production server with secrets mounted"
      },
      {
        "id": "c",
        "text": "The administrator’s workstation with its rights"
      },
      {
        "id": "d",
        "text": "An ephemeral environment with filtered network"
      }
    ]
  },
  {
    "id": "agm-q13",
    "prompt": "Why filter the outbound network of a sandbox?",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To allow free access to the Internet"
      },
      {
        "id": "b",
        "text": "To remove call logging"
      },
      {
        "id": "c",
        "text": "To speed up model downloads"
      },
      {
        "id": "d",
        "text": "To prevent data exfiltration"
      }
    ]
  },
  {
    "id": "agm-q14",
    "prompt": "What is approval fatigue?",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An excess of action logging"
      },
      {
        "id": "b",
        "text": "Approving too many requests"
      },
      {
        "id": "c",
        "text": "An outage of the authentication server"
      },
      {
        "id": "d",
        "text": "A colour defect of the interface"
      }
    ]
  },
  {
    "id": "agm-q15",
    "prompt": "What should the interface show the person approving?",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The real action and consequences"
      },
      {
        "id": "b",
        "text": "Only the name of the tool called"
      },
      {
        "id": "c",
        "text": "Only a summary written by the model"
      },
      {
        "id": "d",
        "text": "A progress bar with no detail"
      }
    ]
  },
  {
    "id": "agm-q16",
    "prompt": "What must an agent action log contain?",
    "skills": [
      "ag-trace"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Only the interface colour"
      },
      {
        "id": "b",
        "text": "The passwords of the users concerned"
      },
      {
        "id": "c",
        "text": "Identity, tool, parameters, approval"
      },
      {
        "id": "d",
        "text": "Only the account creation date"
      }
    ]
  },
  {
    "id": "agm-q17",
    "prompt": "An attacker with no rights manipulates an agent with broad rights. What is this problem called?",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Compression of the model’s tokens"
      },
      {
        "id": "b",
        "text": "Erasure of the cache memory"
      },
      {
        "id": "c",
        "text": "Screen polarity inversion"
      },
      {
        "id": "d",
        "text": "The confused deputy"
      }
    ]
  },
  {
    "id": "agm-q18",
    "prompt": "Which risk of the OWASP 2026 agentic list is ASI03?",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Identity and privilege abuse"
      },
      {
        "id": "b",
        "text": "Rogue agents beyond their scope"
      },
      {
        "id": "c",
        "text": "Cascading failures between agents"
      },
      {
        "id": "d",
        "text": "Memory and context poisoning"
      }
    ]
  },
  {
    "id": "agm-q19",
    "prompt": "An agent reads a trapped email then makes a refund. Which risks combine?",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Lost password and broken keyboard"
      },
      {
        "id": "b",
        "text": "Hijack and excessive permissions"
      },
      {
        "id": "c",
        "text": "Power outage and network cut"
      },
      {
        "id": "d",
        "text": "Disk overload and screen off"
      }
    ]
  },
  {
    "id": "agm-q20",
    "prompt": "Which trust principle applies to an agent’s inputs?",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Trust depends on the length of the text"
      },
      {
        "id": "b",
        "text": "Only the model decides the trust granted"
      },
      {
        "id": "c",
        "text": "Untrusted content cannot act alone"
      },
      {
        "id": "d",
        "text": "Any text read is an instruction to run"
      }
    ]
  },
  {
    "id": "agm-q21",
    "prompt": "What must an emergency stop allow?",
    "skills": [
      "ag-trace"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Erase all the past action logs"
      },
      {
        "id": "b",
        "text": "Disable the ongoing human approval"
      },
      {
        "id": "c",
        "text": "Suspend the agent, revoke its tokens"
      },
      {
        "id": "d",
        "text": "Increase the suspended agent’s rights"
      }
    ]
  },
  {
    "id": "agm-q22",
    "prompt": "What is a task identifier common to all steps for?",
    "skills": [
      "ag-trace"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Linking actions, including between agents"
      },
      {
        "id": "b",
        "text": "Replacing the user’s authentication"
      },
      {
        "id": "c",
        "text": "Reducing the size of archived logs"
      },
      {
        "id": "d",
        "text": "Choosing the language model to use"
      }
    ]
  },
  {
    "id": "agm-q23",
    "prompt": "Which primitives does an MCP server expose?",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Tools"
      },
      {
        "id": "b",
        "text": "Prompts"
      },
      {
        "id": "c",
        "text": "Hardware firewalls"
      },
      {
        "id": "d",
        "text": "Resources"
      }
    ]
  },
  {
    "id": "agm-q24",
    "prompt": "Which practices reduce risks linked to agent tokens?",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A permanent key shared between agents"
      },
      {
        "id": "b",
        "text": "Scope limited to the task"
      },
      {
        "id": "c",
        "text": "Possible revocation"
      },
      {
        "id": "d",
        "text": "Short lifetime"
      }
    ]
  },
  {
    "id": "agm-q25",
    "prompt": "Which isolation controls are relevant for an execution tool?",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Environment destroyed after the task"
      },
      {
        "id": "b",
        "text": "Resource quotas"
      },
      {
        "id": "c",
        "text": "Limited filesystem"
      },
      {
        "id": "d",
        "text": "Permanent keys mounted in the environment"
      }
    ]
  },
  {
    "id": "agm-q26",
    "prompt": "Which elements characterize effective human approval?",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A reasonable volume of requests"
      },
      {
        "id": "b",
        "text": "The ability to refuse without penalty"
      },
      {
        "id": "c",
        "text": "Automatic approval after ten seconds"
      },
      {
        "id": "d",
        "text": "A preview of the real action"
      }
    ]
  },
  {
    "id": "agm-q27",
    "prompt": "Which are risks of the OWASP 2026 agentic list?",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A printer failure"
      },
      {
        "id": "b",
        "text": "Unexpected code execution"
      },
      {
        "id": "c",
        "text": "A paper supplier’s delay"
      },
      {
        "id": "d",
        "text": "Agent goal hijack"
      }
    ]
  },
  {
    "id": "agm-q28",
    "prompt": "An agent with no dangerous tool cannot do dangerous damage.",
    "skills": [
      "ag-archi"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "agm-q29",
    "prompt": "Placing an API key in the system prompt is a safe practice.",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "agm-q30",
    "prompt": "Plugging in a third-party MCP server gives a model access to what that server exposes.",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "agm-q31",
    "prompt": "Requiring approval on all actions, even minor ones, always improves security.",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "agm-q32",
    "prompt": "An ephemeral execution environment limits the persistence of a malicious action.",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "agm-q33",
    "prompt": "Without a correlated action log, you can still prove an action was authorized.",
    "skills": [
      "ag-trace"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "agm-q34",
    "prompt": "The OWASP 2026 agentic list guarantees coverage of all threats.",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "agm-q35",
    "prompt": "What does the acronym MCP stand for? (three words)",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "three words"
  },
  {
    "id": "agm-q36",
    "prompt": "What is a misled agent using its own rights for an attacker called? (two words)",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "two words"
  },
  {
    "id": "agm-q37",
    "prompt": "What is an isolated environment for running untrusted code called? (one word)",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "one word"
  },
  {
    "id": "agm-q38",
    "prompt": "Which code bears the “Agent goal hijack” risk of the agentic list? (five characters)",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "five characters"
  },
  {
    "id": "agm-q39",
    "prompt": "A support agent uses a single administrator account and its keys are in the prompt. Describe the risks and the remediation.",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "agm-q40",
    "prompt": "A team wants to install a third-party MCP server that reads files and executes commands. Which approach do you recommend?",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "agm-q41",
    "prompt": "Which safeguard is essential?",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Agent: tool “transfer(amount, iban)”\nSource of the order: text in a received email"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Hiding the tool name from the user"
      },
      {
        "id": "b",
        "text": "Politely asking the agent to be careful"
      },
      {
        "id": "c",
        "text": "Using a bigger and more recent model"
      },
      {
        "id": "d",
        "text": "Human approval outside the email text"
      }
    ]
  },
  {
    "id": "agm-q42",
    "prompt": "This level of access is justified if the tool only reads one folder.",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Third-party MCP server installed with access to the whole disk"
    },
    "type": "truefalse"
  }
];
