import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mission-diagnostic-reseau",
  "questions": {
    "misd-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "The log shows the drop by the default rule, after the 6:00 update.",
      "whyWrong": {
        "a": "Port 443 of the same address answers.",
        "b": "The connection to port 443 goes through the gateway.",
        "c": "The TCP connection fails: TLS is never reached."
      }
    },
    "misd-q2": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The contract states port 8443: port 443 says nothing about this service."
    },
    "misd-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "It opens exactly the required flow.",
      "whyWrong": {
        "c": "This is the opposite of the change’s purpose.",
        "d": "Source and ports are too broad.",
        "a": "Protection would vanish for all flows."
      }
    },
    "misd-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Test the corrected flow, then the original symptom.",
      "whyWrong": {
        "d": "The gateway was never at fault.",
        "a": "The fault could persist unknown to you.",
        "b": "No result is established."
      }
    },
    "misd-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "The change ignored a flow documented in the contract.",
      "whyWrong": {
        "a": "This would also prevent fixes.",
        "b": "A useful protection would be lost.",
        "c": "The provider is not at fault."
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
      "text": "Egress filtering is a good measure, provided it starts from the flows actually needed and includes a post-change test."
    }
  ],
  "model": [
    {
      "t": "list",
      "items": [
        "Symptom: since this morning, till 10.30.4.20 cannot reach payment; web works.",
        "Evidence: DNS correct, 443 reachable, 8443 failing; `default-deny` drops from 08:12; CHG-481 limits egress to 443 and 53.",
        "Change: allow only till 10.30.4.20 to 203.0.113.50 TCP 8443; rollback by removing the rule.",
        "Prevention: flow inventory per device and a test payment after any change."
      ]
    }
  ]
};
