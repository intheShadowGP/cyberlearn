import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "powershell-logging-lab",
  "questions": {
    "psl-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "It downloads text and executes it directly in memory with IEX: no script file is needed on disk.",
      "whyWrong": {
        "b": "The domain has nothing to do with Windows Update and nothing is verified.",
        "c": "That is the 10:02 block.",
        "d": "Logging keeps working afterwards."
      }
    },
    "psl-q2": {
      "type": "short",
      "accepted": [
        "Updater",
        "updater"
      ],
      "explanation": "The “Updater” value launches, at every logon, an executable named svchost.exe placed in APPDATA, far from its legitimate location."
    },
    "psl-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The execution policy prevents accidental script file launches; it is not a security boundary and can be bypassed. Application control and Constrained Language Mode are better suited."
    },
    "psl-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "Isolating the workstation cuts communication while keeping memory and files for analysis. The account must then be reset.",
      "whyWrong": {
        "a": "This reruns malicious code on a production system.",
        "c": "Its 10:02 activity matches a normal inventory task.",
        "d": "This destroys evidence."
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
        "10:02: inventory by a service account, consistent with its function.",
        "22:41: download, in-memory execution, binary drop and persistence.",
        "22:42: document search, likely preparation of theft or encryption."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "Script block logging exposes the code actually executed; protect that log and ship it off the workstation."
    }
  ]
};
