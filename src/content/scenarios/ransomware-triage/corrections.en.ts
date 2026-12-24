import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "ransomware-triage",
  "questions": {
    "sc-rtr-q1": {
      "type": "short",
      "accepted": [
        "svc_update.exe",
        "svc_update"
      ],
      "explanation": "Source 1 identifies **svc_update.exe** as the encrypting process, downloaded by PowerShell. Its mundane name imitates a legitimate service: a common technique to go unnoticed.",
      "refs": [
        "Source 1 (process tree)"
      ]
    },
    "sc-rtr-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "A `.docm` document launches `cmd.exe` then encoded PowerShell that downloads the executable: the classic chain of a **malicious macro**. A word processor has no legitimate reason to start an interpreter.",
      "whyWrong": {
        "a": "A legitimate update does not go through a macro and encoded PowerShell.",
        "b": "Nothing in the sources mentions the firewall: the entry is visible on the workstation.",
        "d": "A disk failure produces no download or mass renaming."
      },
      "refs": [
        "MITRE ATT&CK T1204.002 (User Execution: Malicious File); T1059.001 (PowerShell)"
      ]
    },
    "sc-rtr-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "Deleting shadow copies is a step **preparing the impact**: it prevents restoring the files without paying. Its presence just before an encryption is a classic sign of ransomware.",
      "whyWrong": {
        "a": "The command deletes copies; it checks no volume health.",
        "b": "Space gain is not the goal: the aim is to prevent restoration.",
        "c": "Nothing legitimate deletes all restore points in silent mode."
      },
      "refs": [
        "MITRE ATT&CK T1490 (Inhibit System Recovery)"
      ]
    },
    "sc-rtr-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Nothing guarantees that the attackers provide a working key or that it decrypts everything; payment funds criminals, may expose you to sanctions and prevents neither data leakage nor a new attack. The decision belongs to management, with legal advice, not to the analyst.",
      "refs": [
        "Crisis management good practice: decision by management"
      ]
    },
    "sc-rtr-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Isolating the source workstation (and cutting its access to the share) stops the spread while keeping **RAM** and evidence. Powering everything off is disproportionate, restoring before eradicating exposes you to a new encryption, and deleting encrypted files destroys clues.",
      "whyWrong": {
        "a": "Restoring onto infrastructure still affected risks a second encryption.",
        "c": "Powering off the whole fleet interrupts activity and destroys volatile evidence.",
        "d": "Deleting the encrypted files destroys evidence and solves nothing."
      },
      "refs": [
        "NIST SP 800-61r2, “Containment” phase"
      ]
    },
    "sc-rtr-q6": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "You restore from a **healthy** copy (here the offline copy, since the online copy is reachable from workstations), after establishing the **scope** and **eradicating** the access, and you assess possible **exfiltration** (notification). Restoring at once onto a still-compromised network invites a repeat.",
      "whyWrong": {
        "a": "Restoring without eradicating the attacker’s access lets them encrypt again."
      },
      "refs": [
        "Source 3; NIST SP 800-61r2, “Eradication” and “Recovery”"
      ]
    },
    "sc-rtr-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "Impact depends mostly on the ability to **restore**: offline/immutable backups, tested, with accounts unreachable from workstations. Blocking macros from the Internet reduces the vector. An antivirus alone, a ransom reserve or removing the share do not solve the problem.",
      "whyWrong": {
        "a": "An antivirus does not guarantee detection: you must be able to restore.",
        "b": "Removing the share prevents teamwork without addressing the risk.",
        "c": "Setting aside a ransom encourages attacks without guaranteeing restoration."
      },
      "refs": [
        "Good practice: 3-2-1 backup rule with an offline or immutable copy"
      ]
    }
  },
  "model": [
    {
      "t": "list",
      "items": [
        "Incident: macro document opened on PC-RH-03 at 09:58, PowerShell downloads `svc_update.exe`, restore points deleted at 10:01, share encryption from 10:02.",
        "Containment: isolate PC-RH-03 without powering it off, cut access to the share, disable the account used, protect the online backup repository.",
        "Recovery: Sunday’s offline copy is the only one whose integrity does not depend on the workstations. The 03:00 copy still has to be checked, since its repository was writable. Restore to a clean system, verify a sample, then announce the loss since Sunday.",
        "Prevention: block externally sourced macros, make backups immutable, separate the backup account."
      ]
    }
  ],
  "debrief": [
    {
      "t": "p",
      "text": "**Reconstruction.** An “application” document opened on PC-RH-03 launches a macro, then PowerShell that downloads `svc_update.exe` (09:58). At 10:01 the restore points are deleted; at 10:02 the share’s encryption starts: 4,812 files in six minutes and a ransom note in 212 folders."
    },
    {
      "t": "list",
      "ordered": true,
      "items": [
        "**Initial access**: booby-trapped document by email (T1566.001, T1204.002).",
        "**Execution**: macro then encoded PowerShell (T1059.001).",
        "**Impact preparation**: deletion of restore points (T1490).",
        "**Impact**: data encryption (T1486)."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "text": "The approach: identify the **vector** and the **process**, recognize actions that **prepare the impact**, **isolate without powering off**, then restore from a **healthy** copy **out of reach** — after eradication. The quality of backups decides the outcome."
    },
    {
      "t": "p",
      "text": "**Prevention**: offline or immutable and tested backups, isolated backup accounts, blocking of externally sourced macros, limited rights on shares, detection of encoded PowerShell launched by an office application."
    }
  ]
};
