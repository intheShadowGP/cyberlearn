import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "routing-incident-lab",
  "questions": {
    "rtl-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "R1 has signed with key 2 since 07:57, R2 expects key 1: Hellos are no longer accepted and the dead timer expires.",
      "whyWrong": {
        "a": "Both MTUs are 1500.",
        "b": "Hello 10 and Dead 40 are identical.",
        "c": "Both interfaces are in area 0."
      }
    },
    "rtl-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Longest prefix match applies before any attribute comparison.",
      "whyWrong": {
        "b": "Path length only breaks ties between routes of the same prefix.",
        "c": "Local preference is internal to each AS.",
        "d": "MED does not compare different prefixes."
      }
    },
    "rtl-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Origin 64666 is not authorised and /25 exceeds max length 24: the announcement is invalid."
    },
    "rtl-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Publishing a ROA enables validation; the other networks decide to reject invalid routes.",
      "whyWrong": {
        "d": "Its validity follows its certificate, much longer.",
        "a": "Origin validation applies to BGP.",
        "b": "The ROA shown sets exactly 24."
      }
    },
    "rtl-q5": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "Ask for upstream filtering and document. Announcing more specific prefixes can be considered with providers, keeping the ROA in mind.",
      "whyWrong": {
        "b": "Without the ROA the announcement would no longer be marked invalid.",
        "c": "This has nothing to do with the external announcement and weakens the network."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "What to see"
    },
    {
      "t": "list",
      "items": [
        "OSPF key rotation applied on one side only.",
        "/25 announcement by an unauthorised AS, invalid according to the ROA.",
        "Two independent incidents: matching times are not proof."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Prevention",
      "text": "Key rotation with overlap, ROAs kept up to date, filtering of invalid announcements and external monitoring of your prefixes."
    }
  ]
};
