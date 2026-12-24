import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "mobile-manifest-lab",
  "questions": {
    "mobl-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "An approval screen open to any app, without permission, exposes a sensitive action. MainActivity is the normal entry point.",
      "whyWrong": {
        "a": "The launcher activity must be exported to open the app.",
        "b": "This provider is already not exported.",
        "c": "The approval screen is indeed exposed."
      }
    },
    "mobl-q2": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "The log discloses a reusable secret and backup may carry off app files.",
      "whyWrong": {
        "c": "This permission is needed and exposes nothing by itself.",
        "d": "This is the protective setting."
      }
    },
    "mobl-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Clear-text traffic is allowed and the log shows a POST over HTTP.",
      "whyWrong": {
        "c": "The network gives no access to local storage.",
        "d": "That would require the signing key.",
        "a": "Permissions are managed on the device."
      }
    },
    "mobl-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Least privilege requires removing it: it widens the impact of a compromise and possible collection."
    },
    "mobl-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "A disclosed secret must be invalidated; fixing code does not recall the copies.",
      "whyWrong": {
        "a": "Encoding protects nothing.",
        "b": "The file would ship with the app.",
        "c": "This log has already been copied."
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
        "Approval screen exported without permission.",
        "Clear-text traffic allowed, user-added certificates trusted, call over HTTP.",
        "Debug mode and backup enabled in the release candidate.",
        "Token in the log and useless contacts permission."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Fixes",
      "text": "Do not export the screen, forbid clear text and user authorities in production, disable debugging and sensitive backup, remove the permission, delete and revoke the token, then check these settings in the build pipeline."
    }
  ]
};
