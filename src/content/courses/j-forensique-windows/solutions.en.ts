import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "j-forensique-windows",
  "practice": {
    "lire": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Successful password guessing, account creation, log clearing.",
            "The source machine, the person, what followed the clearing.",
            "Central logs, domain controller, proxy, Prefetch, MFT."
          ]
        }
      ]
    },
    "preserver": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Whether to isolate, with the incident lead, without switching off by reflex.",
            "Memory, connections and processes, then a disk image.",
            "Times, people, tools, hashes and custody of the hardware."
          ]
        }
      ]
    },
    "labo-windows-triage": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Download 08:12, execution 08:13:30, persistence 08:13:34, detection 08:40.",
            "Exfiltration not established for lack of network traces."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Several independent artefacts strengthen the conclusion; none is perfect alone.",
            "Distinguish presence on disk from execution."
          ]
        }
      ]
    }
  }
};
