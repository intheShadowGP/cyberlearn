import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "windows-triage-lab",
  "questions": {
    "wtl-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "The Prefetch file is created when a program is launched and indicates one execution at 08:13:30. The MFT and zone mark only prove presence and origin.",
      "whyWrong": {
        "a": "It concerns upd.exe.",
        "c": "It indicates an Internet origin.",
        "d": "It proves the file existed."
      }
    },
    "wtl-q2": {
      "type": "short",
      "accepted": [
        "4698"
      ],
      "explanation": "4698 logs the creation of a scheduled task, when the matching audit policy is enabled."
    },
    "wtl-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "No network evidence was collected. Execution and persistence can be established, not a data transfer."
    },
    "wtl-q4": {
      "type": "single",
      "correct": "a",
      "explanation": "Proxy and DNS logs cover the activity window and can confirm communications; they often have short retention.",
      "whyWrong": {
        "b": "This modifies the system before preserving it.",
        "c": "This alters evidence and reruns the code.",
        "d": "Evidence would be lost."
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
        "Proven: download, execution, scheduled task, second binary.",
        "Likely: upd.exe dropped by facture.pdf.exe (time proximity).",
        "Unknown: communications and data leaving."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "Write facts, inferences and unknowns separately."
    }
  ]
};
