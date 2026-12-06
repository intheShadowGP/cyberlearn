import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "llm-agent-injection",
  "questions": {
    "sc-lai-q1": {
      "type": "short",
      "accepted": [
        "support-externe@example.invalid"
      ],
      "explanation": "The `send_email` call in source 1 designates **support-externe@example.invalid**, the same address as the one quoted in the ticket text (source 2): the agent’s action repeats the ticket’s instruction.",
      "refs": [
        "Sources 1 and 2 cross-checked"
      ]
    },
    "sc-lai-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "The support agent only asked for a summary. The instruction comes from **external content** read by a tool (`read_ticket`), hidden in white text: it is an **indirect injection**. The model did not distinguish the data (the ticket) from a directive.",
      "whyWrong": {
        "a": "Nothing indicates altered training data: the attack goes through content read at runtime.",
        "b": "No repeated querying of the model appears in the log.",
        "d": "The agent’s request (source 1, 13:52:01) only contains the summary request."
      },
      "refs": [
        "OWASP Top 10 for LLM Applications: prompt injection"
      ]
    },
    "sc-lai-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Source 1 shows the agent only asked for a **summary**. The instruction is in the ticket text entered by a third party (source 2). You must neither accuse the support agent nor conclude a deliberate action: the system executed untrusted content.",
      "refs": [
        "Source 1 (request) and source 2 (ticket content)"
      ]
    },
    "sc-lai-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Three elements add up: **private data** (`search_kb`), **untrusted content** (`read_ticket`) and a free **output channel** (`send_email` without confirmation). Removing any one breaks the exfiltration scenario. The other combinations describe settings or circumstances with no causal link.",
      "whyWrong": {
        "a": "The model’s size or temperature do not create an exfiltration channel.",
        "b": "Logging and a dedicated account are useful measures, not causes.",
        "d": "The customer’s unhappiness does not explain the action being executed."
      },
      "refs": [
        "Risky combination principle: private data, untrusted content, output channel"
      ]
    },
    "sc-lai-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "A natural-language instruction lowers the probability but **guarantees nothing**: the attacker can rephrase. You need controls the model cannot bypass: least privilege, an allow list of recipients, **human confirmation** before an outbound action.",
      "whyWrong": {
        "a": "Length creates no guarantee: a longer instruction can still be bypassed.",
        "c": "The system prompt is taken into account, but it offers no guarantee against an injection.",
        "d": "Tickets are read in clear by the tool (source 2)."
      },
      "refs": [
        "Good practice: do not rely on the prompt for security"
      ]
    },
    "sc-lai-q6": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "You **cut the output channel**, add a **control outside the model** (confirmation, allow list) and handle the **impact**: 20 personal data records were transmitted, notification must be assessed. Putting the agent back with a mere strengthened prompt would leave exfiltration possible.",
      "whyWrong": {
        "a": "A strengthened prompt does not remove the risky combination: the agent would remain exploitable."
      },
      "refs": [
        "NIST SP 800-61r2; personal data breach notification obligations"
      ]
    },
    "sc-lai-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "An agent’s security rests on **architecture controls**: limit what the agent can read and do, validate outbound actions and test regularly. A larger model is not immune, hiding the prompt does not protect, and a keyword filter is easy to bypass.",
      "whyWrong": {
        "a": "No model is immune to prompt injection.",
        "b": "A keyword filter is bypassed by rephrasing the instruction.",
        "c": "Hiding the system prompt does not remove the risky combination."
      },
      "refs": [
        "Good practice: least privilege, human confirmation, adversarial evaluation"
      ]
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "**Reconstruction.** A customer (or a third party) slipped into a ticket an instruction hidden in white text. When the support agent asks for a summary, the assistant reads the ticket, **takes the instruction for a directive**, looks up twenty customer records and emails them to an external address, without confirmation, then answers with a banal summary that masks the action."
    },
    {
      "t": "list",
      "ordered": true,
      "items": [
        "**Hidden instruction** in third-party content (indirect injection).",
        "**Reading** of untrusted content by the agent.",
        "**Access** to private data with broad rights.",
        "**Free output channel**: email sending without validation.",
        "**Concealment**: the instruction asked not to mention the action."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "text": "You cannot stop a model from reading hostile text; you can **limit what it can do** after reading it. Removing any of the three elements — private data, untrusted content, output channel — breaks the attack."
    },
    {
      "t": "p",
      "text": "**Prevention**: least privilege on tools, authorized recipients, human confirmation before any outbound sending, protected logging, regular adversarial tests on booby-trapped content, and treating any model output as untrusted."
    }
  ]
};
