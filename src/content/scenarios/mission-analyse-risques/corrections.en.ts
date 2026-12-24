import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mission-analyse-risques",
  "questions": {
    "misr-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "It describes a feared impact on a business value.",
      "whyWrong": {
        "a": "A technical fact with no impact.",
        "b": "A feature of the service.",
        "c": "A constraint of the study."
      }
    },
    "misr-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "An attacker controlling the account can destroy data and backups.",
      "whyWrong": {
        "b": "Expected of the service.",
        "c": "This concerns patient access, not recovery.",
        "d": "Using a provider is not in itself the flaw."
      }
    },
    "misr-q3": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Attribution and a second factor reduce likelihood and impact.",
      "whyWrong": {
        "d": "No effect on the risk.",
        "a": "This widens exposure."
      }
    },
    "misr-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Risks remain; management accepts them or asks for further treatment."
    },
    "misr-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Context and threats evolve.",
      "whyWrong": {
        "a": "Too late to prevent.",
        "b": "A frozen analysis loses value.",
        "c": "This frequency makes no sense."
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
      "text": "Starting from impacts on people avoids treating theoretical threats while forgetting the shared account or the untested backup."
    }
  ],
  "model": [
    {
      "t": "list",
      "items": [
        "Feared events: disclosure of a reason (severe); booking unavailable for a day (significant); permanent loss of appointments (severe).",
        "Scenario A: shared account stolen, data and backups encrypted, extortion. Scenario B: non-expiring text link read by a relative.",
        "Measures: individual accounts with MFA; isolated backup and tested restore; time-limited link with simple verification; reason hidden in messages.",
        "Residual: phishing of an account and shared phone; to accept explicitly and monitor."
      ]
    }
  ]
};
