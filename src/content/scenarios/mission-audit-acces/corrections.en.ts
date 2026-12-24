import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mission-audit-acces",
  "questions": {
    "misa-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "It is quantified, tied to the criterion and limited to the sample.",
      "whyWrong": {
        "a": "This is a judgement on people.",
        "b": "The sample does not allow generalising.",
        "c": "No evidence shows it."
      }
    },
    "misa-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "A successful access after departure may be an ongoing compromise.",
      "whyWrong": {
        "b": "The delay would leave access open.",
        "c": "Access stays active meanwhile.",
        "d": "Intent is not required to act."
      }
    },
    "misa-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Without evidence, completion is not demonstrated."
    },
    "misa-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "It acts on the mechanism that failed, and can be verified.",
      "whyWrong": {
        "d": "A reminder does not change the mechanism.",
        "a": "This is a correction, not action on the cause.",
        "b": "Layout is not the issue."
      }
    },
    "misa-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Management decides from gaps, impacts and options.",
      "whyWrong": {
        "a": "They stay in an appendix with restricted access.",
        "b": "The audit does not assess people.",
        "c": "A sample cannot guarantee that."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "Lessons"
    },
    {
      "t": "p",
      "text": "A finding holds if it links a criterion, evidence and a gap. The audit does not wait to report an active risk."
    }
  ],
  "model": [
    {
      "t": "list",
      "items": [
        "Finding 1: P2 and P3 not disabled by departure date (criterion PR-07), two of four.",
        "Finding 2: successful p3 VPN login on 2 November; incident to assess immediately.",
        "Finding 3: third-quarter review not demonstrated.",
        "Actions: disable p3 (today, IT); tie deactivation to the HR process (one month, IT and HR, evidence: traced test); schedule and sign the review (manager, evidence: signed document)."
      ]
    }
  ]
};
