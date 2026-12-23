import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "compliance-evidence-lab",
  "questions": {
    "cel-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "An approved procedure shows what is intended. Only dated review records would show the review happens.",
      "whyWrong": {
        "a": "No record attests to it.",
        "b": "The procedure says nothing about results.",
        "c": "An old procedure may remain valid; it does not attest execution."
      }
    },
    "cel-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "A test exists but does not cover the customer database: the evidence is partial in scope.",
      "whyWrong": {
        "a": "The scope is incomplete.",
        "b": "A test did take place on the file server.",
        "c": "Another team does not exempt a requirement."
      }
    },
    "cel-q3": {
      "type": "short",
      "accepted": [
        "E3",
        "e3"
      ],
      "explanation": "E3 combines a recent register, closures and a signed review."
    },
    "cel-q4": {
      "type": "short",
      "accepted": [
        "3",
        "three"
      ],
      "explanation": "The three 2023 assessments are certainly too old. The 2025 ones need their exact date before concluding."
    },
    "cel-q5": {
      "type": "truefalse",
      "correct": false,
      "explanation": "An assessment from January 2025 would be over a year old on 1 June 2026: the exact date is needed."
    },
    "cel-q6": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Requesting missing evidence and planning actions with an owner fixes the gap without inventing compliance.",
      "whyWrong": {
        "c": "The decision must be recorded and justified.",
        "d": "That is falsification."
      }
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
        "E1: procedure without evidence of execution. E2: partial evidence. E3: sufficient evidence. E4: partly outdated assessments.",
        "A finding cites the requirement, the evidence seen, the gap and the next step, without assuming."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "Compliance is demonstrated by dated, complete evidence within the right scope."
    }
  ]
};
