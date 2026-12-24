import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mission-durcissement-serveur",
  "questions": {
    "misi-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Anything written into the script later runs with root rights.",
      "whyWrong": {
        "a": "That is the website’s function.",
        "b": "This exposes secrets, not an escalation.",
        "c": "It is needed here."
      }
    },
    "misi-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Rollback repairs a mistake even if the session drops.",
      "whyWrong": {
        "b": "The session may drop midway.",
        "c": "You would lose access.",
        "d": "This does not protect from a wrong rule."
      }
    },
    "misi-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Two independent protections remove needless exposure.",
      "whyWrong": {
        "c": "A scan quickly finds it again.",
        "d": "The exposure stays needless and risky.",
        "a": "The website needs it."
      }
    },
    "misi-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Only an observed refusal proves the restriction works."
    },
    "misi-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Verify key access before closing passwords.",
      "whyWrong": {
        "a": "The most powerful target stays exposed.",
        "b": "The port does not stop guessing.",
        "c": "Actions would no longer be attributable."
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
      "text": "Order matters: first fix what allows takeover, and prepare rollback before touching remote filtering."
    }
  ],
  "model": [
    {
      "t": "list",
      "items": [
        "1. Remove world write from `deploy.sh`, move it out of the web root, owned by root.",
        "2. Restrict `.env` to the account that reads it and check it is not served.",
        "3. Database listening locally.",
        "4. Verify key access, then disable root and passwords.",
        "5. nftables: default-deny input, 443 for all, 22 for 198.51.100.0/24, with scheduled rollback.",
        "Tests: HTTPS answers; SSH refused from outside; 5432 unreachable."
      ]
    }
  ]
};
