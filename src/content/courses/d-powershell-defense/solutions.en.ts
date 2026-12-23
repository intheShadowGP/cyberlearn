import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "d-powershell-defense",
  "practice": {
    "inventaire": {
      "blocks": [
        {
          "t": "code",
          "lang": "powershell",
          "code": "Get-LocalGroupMember -SID S-1-5-32-544 | Select-Object Name, PrincipalSource"
        },
        {
          "t": "list",
          "items": [
            "Compare names with the baseline list, for instance with Compare-Object.",
            "Check who added it and why before removing it, preserving evidence."
          ]
        }
      ]
    },
    "analyser": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "A word processor starts PowerShell, hidden and encoded.",
            "Script block logging, or decoding without execution in an isolated environment.",
            "Isolate the computer, preserve, look for the document and other recipients."
          ]
        }
      ]
    },
    "labo-powershell-logging": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Download, drop, persistence, document search.",
            "Application control, Constrained Language Mode, outbound filtering."
          ]
        }
      ]
    }
  }
};
