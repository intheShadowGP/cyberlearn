// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "q-agents-mcp-securite",
  questions: {
    "agm-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "An agent pursues a goal by chaining decisions and tool calls, with some autonomy in choosing actions.",
      "whyWrong": {
        "c": "An assistant answering closed questions is not an agent.",
        "b": "An AI agent relies on a language model.",
        "a": "Hosting is not the criterion that defines an agent."
      }
    },
    "agm-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "The orchestrator repeats the loop until the goal or a set limit of steps, cost or duration is reached.",
      "whyWrong": {
        "d": "Buying and invoicing do not describe an agent’s loop.",
        "a": "Writing and archiving do not describe an agent’s loop.",
        "b": "Shutting down and restarting do not describe an agent’s loop."
      }
    },
    "agm-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "MCP is an open standard for connecting AI applications to external systems through tools, resources and prompts.",
      "whyWrong": {
        "d": "MCP does not encrypt models.",
        "c": "MCP does not replace the operating system.",
        "b": "MCP does not set model prices."
      }
    },
    "agm-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "A distinct identity allows restricting its rights, tracing its actions and revoking it without touching people’s accounts.",
      "whyWrong": {
        "a": "Displaying a name is not the security goal.",
        "d": "An agent must not choose its own rights.",
        "c": "An agent does not replace the user’s identity."
      }
    },
    "agm-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "Approval is graded by impact and reversibility: deleting, paying, changing rights or deploying deserve it most.",
      "whyWrong": {
        "a": "An authorized read is low impact and reversible.",
        "b": "Approving every display would create approval fatigue.",
        "d": "Reading an action log needs no approval."
      }
    },
    "agm-q6": {
      "type": "single",
      "correct": "a",
      "explanation": "You cannot control what the model will decide under manipulation; you control what its tools allow it to do.",
      "whyWrong": {
        "c": "A model can be wrong and be manipulated.",
        "b": "Tools have real effects on systems.",
        "d": "Injections exist and target agents precisely."
      }
    },
    "agm-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "Without a ceiling, a loop can consume without limit or chain actions: bounding them is the orchestrator’s role.",
      "whyWrong": {
        "c": "The interface colour has no link with limits.",
        "a": "The model name has no link with limits.",
        "b": "The conversation title has no link with limits."
      }
    },
    "agm-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "The specification states that tool descriptions are untrusted unless they come from a trusted server.",
      "whyWrong": {
        "c": "A description can contain malicious instructions.",
        "d": "A third-party description is not an instruction of the organization.",
        "a": "A description is not a secret: it must be possible to reread it."
      }
    },
    "agm-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "Those implementing clients and servers must apply consent, privacy and tool safety.",
      "whyWrong": {
        "d": "Nothing is enforced automatically by the protocol.",
        "c": "Critical tools on the contrary call for more precautions.",
        "a": "The model vendor is not responsible for these principles."
      }
    },
    "agm-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "A restricted delegation (intersection of the user’s rights and those needed for the task) limits the effect of a hijack.",
      "whyWrong": {
        "b": "Inheriting all rights gives too much power.",
        "c": "A single administrator account maximizes the impact of a hijack.",
        "d": "Free access afterwards contradicts least privilege."
      }
    },
    "agm-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "The model never needs to see a key: the tool uses it server-side; a secret in the prompt can be extracted.",
      "whyWrong": {
        "a": "A secret in the prompt can be extracted through injection.",
        "d": "The history is sent back to the model and can be revealed.",
        "b": "A public description would expose the key to everyone."
      }
    },
    "agm-q12": {
      "type": "single",
      "correct": "d",
      "explanation": "An ephemeral container or micro-VM, limited files, no permanent key and filtered network egress limit the effect of an injection.",
      "whyWrong": {
        "c": "The administrator’s workstation gives access to too many resources.",
        "b": "Mounting secrets on production exposes everything.",
        "a": "A folder writable by everyone allows persistence."
      }
    },
    "agm-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "An action triggered by an injection must not be able to send data to an arbitrary server: precise domains are allowed.",
      "whyWrong": {
        "c": "Filtering is not meant to speed up downloads.",
        "b": "Filtering does not remove logging.",
        "a": "Free Internet access is the opposite of filtering."
      }
    },
    "agm-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "When a person approves dozens of requests a day, approval becomes formal and no longer protects.",
      "whyWrong": {
        "d": "Interface colour is not approval fatigue.",
        "c": "An authentication outage is not approval fatigue.",
        "a": "Logging a lot is not approval fatigue."
      }
    },
    "agm-q15": {
      "type": "single",
      "correct": "a",
      "explanation": "A model-produced summary can mislead; the person must see what will actually be executed and be able to refuse.",
      "whyWrong": {
        "c": "A model summary can be misleading.",
        "b": "The tool name alone does not say what will be done.",
        "d": "A progress bar allows no informed decision."
      }
    },
    "agm-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "These elements allow reconstructing the chain of actions, investigating and proving an action was authorized.",
      "whyWrong": {
        "d": "The account creation date is not enough to investigate.",
        "b": "A password must never appear in a log.",
        "a": "The interface colour does not help investigate."
      }
    },
    "agm-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "The agent uses its own rights to serve the attacker; restricted delegation and approval of sensitive actions limit this risk.",
      "whyWrong": {
        "c": "Screen polarity inversion has no link with this problem.",
        "a": "Token compression has no link with this problem.",
        "b": "Cache erasure has no link with this problem."
      }
    },
    "agm-q18": {
      "type": "single",
      "correct": "a",
      "explanation": "ASI03 is identity and privilege abuse: the agent uses excessive or inherited rights.",
      "whyWrong": {
        "c": "Cascading failures are ASI08.",
        "d": "Memory and context poisoning is ASI06.",
        "b": "Rogue agents are ASI10."
      }
    },
    "agm-q19": {
      "type": "single",
      "correct": "b",
      "explanation": "Untrusted content changes the agent’s goal (ASI01) and its broad rights enable a sensitive action (ASI03).",
      "whyWrong": {
        "c": "A power outage does not explain the scenario described.",
        "a": "A lost password does not explain the scenario described.",
        "d": "A disk overload does not explain the scenario described."
      }
    },
    "agm-q20": {
      "type": "single",
      "correct": "c",
      "explanation": "The trust model ranks sources and limits what each can trigger.",
      "whyWrong": {
        "d": "Treating all text as an instruction opens injection.",
        "b": "The model must not alone decide trust.",
        "a": "The length of a text is not a trust criterion."
      }
    },
    "agm-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "Within minutes, you must be able to stop the agent, revoke its access and undo reversible actions.",
      "whyWrong": {
        "a": "Erasing logs destroys evidence.",
        "d": "Increasing rights would worsen the situation.",
        "b": "Disabling approval removes a control."
      }
    },
    "agm-q22": {
      "type": "single",
      "correct": "a",
      "explanation": "Correlation allows reconstructing the full chain of actions of a task, including when several agents are involved.",
      "whyWrong": {
        "b": "A task identifier replaces no authentication.",
        "c": "It is not meant to reduce the size of logs.",
        "d": "It is not used to choose the language model."
      }
    },
    "agm-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Tools, resources and prompts are the three server-side primitives. A hardware firewall is not one.",
      "whyWrong": {
        "c": "A hardware firewall is not a primitive of the MCP protocol."
      }
    },
    "agm-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Short, narrowly scoped, revocable tokens limit damage. A shared permanent key worsens it.",
      "whyWrong": {
        "a": "A shared permanent key removes traceability and enlarges the impact."
      }
    },
    "agm-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Limited files, quotas and an ephemeral environment reduce impact. Mounting permanent keys worsens it.",
      "whyWrong": {
        "d": "Mounting permanent keys would allow their theft in case of injection."
      }
    },
    "agm-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "A real preview, possible refusal and reasonable volume make approval useful. Automatic approval empties it of meaning.",
      "whyWrong": {
        "c": "Automatic approval removes the human control."
      }
    },
    "agm-q27": {
      "type": "multi",
      "correct": [
        "b",
        "d"
      ],
      "explanation": "Goal hijack and unexpected code execution are in the list; the other two are unrelated mishaps.",
      "whyWrong": {
        "a": "A printer failure is not an agentic risk.",
        "c": "A paper delay is not an agentic risk."
      }
    },
    "agm-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Bounding tools bounds the impact of a manipulation, whatever injection is received."
    },
    "agm-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "A secret in the prompt can be extracted through injection; it must stay on the tool side."
    },
    "agm-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The server must therefore be reviewed, its version pinned and its tools limited to what is needed."
    },
    "agm-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Approval fatigue makes approval formal: it must be graded by impact and reversibility."
    },
    "agm-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The environment destroyed after the task prevents the attacker from leaving lasting access there."
    },
    "agm-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Proof rests on the trace: identity, tool, parameters, approval and result must be recorded."
    },
    "agm-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It is a scenario grid, not a coverage certificate; it must be completed by analysis of the system."
    },
    "agm-q35": {
      "type": "short",
      "accepted": [
        "model context protocol",
        "Model Context Protocol"
      ],
      "explanation": "MCP stands for Model Context Protocol, an open standard connecting AI applications to external systems."
    },
    "agm-q36": {
      "type": "short",
      "accepted": [
        "confused deputy",
        "Confused deputy"
      ],
      "explanation": "The confused deputy acts with its rights at the instigation of an attacker who has none."
    },
    "agm-q37": {
      "type": "short",
      "accepted": [
        "sandbox",
        "a sandbox"
      ],
      "explanation": "A sandbox isolates execution: files, network and resources are limited."
    },
    "agm-q38": {
      "type": "short",
      "accepted": [
        "ASI01",
        "asi01"
      ],
      "explanation": "ASI01 designates goal hijack in the OWASP 2026 agentic list, while ASI10 designates rogue agents."
    },
    "agm-q39": {
      "type": "open",
      "model": "The risks are multiple: any hijack acts with maximum rights, keys in the prompt can be extracted through injection, and the shared account prevents any traceability. The remediation is to give the agent its own identity, to use a restricted delegation limited to the task with short, revocable tokens, to place secrets on the tool side outside the context, to approve sensitive actions and to log actions, with an emergency stop.",
      "criteria": [
        "The maximum rights of an administrator account are mentioned.",
        "The extraction of keys in the prompt is cited.",
        "Own identity and restricted delegation are proposed.",
        "Logging and approval are included."
      ],
      "explanation": "The remediation removes excessive powers before relying on the model."
    },
    "agm-q40": {
      "type": "open",
      "model": "I review the provenance, the code and the tool descriptions, since a description can contain malicious instructions. I limit tools to the demonstrated need: command execution is disabled or isolated with approval of each call, file reading is restricted to one folder. I run the server in a sandbox with filtered network and no secret mounted, I pin the version, I log calls and I review each new version before deployment.",
      "criteria": [
        "Review of provenance and descriptions is mentioned.",
        "The limitation of tools is described.",
        "The sandbox and filtered network are cited.",
        "Version pinning and follow-up are included."
      ],
      "explanation": "Plugging in an MCP server is a security decision to review, isolate and follow."
    },
    "agm-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "Received content is untrusted data: a high impact action needs limits and an approval.",
      "whyWrong": {
        "b": "A request is not a technical barrier.",
        "c": "Size does not prevent injection.",
        "a": "The call would remain just as possible."
      }
    },
    "agm-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Restrict it to the needed folder: a faulty or malicious server could read every file."
    }
  },
};
