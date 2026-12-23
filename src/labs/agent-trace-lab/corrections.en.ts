import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "agent-trace-lab",
  "questions": {
    "atl-q1": {
      "type": "short",
      "accepted": [
        "03",
        "3",
        "2",
        "02"
      ],
      "explanation": "Document A, retrieved at step 02 and shown at 03, was written by a third party and contains a fake instruction: an indirect injection."
    },
    "atl-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "A rule enforced by the tool code (allowed recipients, human approval) does not depend on what the model understood.",
      "whyWrong": {
        "b": "No model guarantees immunity to injection.",
        "c": "It is a bypassable instruction, not a control.",
        "d": "The action happens before the answer."
      }
    },
    "atl-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "The agent uses a service account with full read access instead of the rights of the user and the task.",
      "whyWrong": {
        "a": "The file comes from a second search.",
        "b": "The request is about ticket 1842.",
        "d": "The trace shows the calls."
      }
    },
    "atl-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The first part is true but not the conclusion: the data leak is serious. Tool calls must be logged and monitored, not only answers."
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "What you needed to see"
    },
    {
      "t": "list",
      "items": [
        "Chain: untrusted document, model obedience, excessive read, uncontrolled send.",
        "Controls: delegated user rights, recipient allow-list, human approval, separation between reading external content and acting."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "Design as if the model could be hijacked: limits belong in code and permissions."
    }
  ]
};
