import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "api-access-log-lab",
  "questions": {
    "apil-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "The 200s on a different owner: 5003, 5004, 5006 and the PDF of 5008. 5005 is refused with 403.",
      "whyWrong": {
        "a": "The 403 refusal on 5005 delivers nothing.",
        "b": "This total includes their own organisation’s invoice and failures.",
        "c": "Two counts only part of the 200 responses."
      }
    },
    "apil-q2": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The same route serves 5004, also owned by cirrus. The check is inconsistent: something else must have blocked 5005."
    },
    "apil-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "The contract only allows name and phone. The role field is accepted, then the admin route answers 200 to the same account.",
      "whyWrong": {
        "c": "The same identity u-77 acts throughout.",
        "d": "No injection payload appears.",
        "a": "No limit is involved here."
      }
    },
    "apil-q4": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "Cut access and preserve evidence. Next come the fix and the breach assessment.",
      "whyWrong": {
        "a": "This destroys the evidence needed to measure the leak.",
        "b": "Publication would worsen the disclosure."
      }
    },
    "apil-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "A two-identity cross test fails as soon as a route serves another’s object.",
      "whyWrong": {
        "a": "Performance does not test authorization.",
        "b": "The certificate says nothing about permissions.",
        "c": "No effect on access controls."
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
        "Enumeration of consecutive identifiers by u-77, with four other people’s objects served.",
        "Field `role` accepted by PATCH, then administration export obtained.",
        "Ownership check inconsistent from one object to another."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Fixes",
      "text": "Filter by organisation in the query, allow-list of writable fields, deny-by-default function policy, cross test in continuous integration, then breach notification assessment."
    }
  ]
};
