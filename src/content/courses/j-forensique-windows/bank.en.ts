import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "j-win-q1",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-preserve"
    ],
    "p": "What is the order of volatility?",
    "o": [
      "Collect first what disappears fastest",
      "Sort every file by decreasing size",
      "Analyse logs in alphabetical order",
      "Erase the oldest traces"
    ],
    "e": "Memory and connections are lost at shutdown, disk far more slowly.",
    "w": {
      "1": "Size says nothing about lifetime.",
      "2": "The alphabet preserves no data.",
      "3": "Destroying is the opposite of preserving."
    }
  },
  {
    "id": "j-win-q2",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-preserve"
    ],
    "p": "What should analysis be run on?",
    "o": [
      "On a copy whose hash is verified",
      "Directly on the computer’s original disk",
      "On a screenshot of the desktop",
      "On a neighbouring user’s computer"
    ],
    "e": "The original stays intact and the copy can be checked at any time.",
    "w": {
      "1": "Analysis would alter the evidence.",
      "2": "A screen picture holds almost nothing.",
      "3": "That computer does not hold the traces."
    }
  },
  {
    "id": "j-win-q3",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "What is the SHA-256 hash of a disk image for?",
    "o": [
      "Showing the copy has not changed",
      "Encrypting the whole content of the image",
      "Compressing the image for storage",
      "Identifying the author of an attack"
    ],
    "e": "The slightest change alters the hash. Write the value into the custody record.",
    "w": {
      "1": "A hash does not protect the content’s secrecy.",
      "2": "It does not reduce volume.",
      "3": "It designates nobody."
    }
  },
  {
    "id": "j-win-q4",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "Running a collection tool on a live machine does not alter it at all.",
    "v": false,
    "e": "It uses memory and may create traces: record the intervention."
  },
  {
    "id": "j-win-q5",
    "t": "multi",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "What does the chain of custody record? (several answers)",
    "o": [
      "Who held the item",
      "When and where",
      "What was done with it",
      "The resale price",
      "The analyst’s favourite brand"
    ],
    "k": 3,
    "e": "These allow the item’s integrity to be justified. They travel with the item at each transfer.",
    "w": {
      "3": "A market value says nothing about who handled the item.",
      "4": "That does not describe the item."
    }
  },
  {
    "id": "j-win-q6",
    "t": "short",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "Which PowerShell command computes a file hash?",
    "a": [
      "Get-FileHash"
    ],
    "e": "Get-FileHash computes, among others, SHA-256 hashes of a file."
  },
  {
    "id": "j-win-q7",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-logs"
    ],
    "p": "What does event 4625 mean?",
    "o": [
      "A failed logon",
      "A successful logon",
      "A process creation",
      "The clearing of the log"
    ],
    "e": "4625 reports a failure; repetition may indicate password guessing.",
    "w": {
      "1": "Success is number 4624.",
      "2": "Process creation is 4688.",
      "3": "Clearing is number 1102."
    }
  },
  {
    "id": "j-win-q8",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-logs"
    ],
    "p": "Which logon type denotes Remote Desktop in a 4624?",
    "o": [
      "Type 10",
      "Type 2",
      "Type 3",
      "Type 5"
    ],
    "e": "Type 10 is a remote interactive session. Also read the event’s source address.",
    "w": {
      "1": "Type 2 is a keyboard logon.",
      "2": "Type 3 is a network logon.",
      "3": "Type 5 concerns a service."
    }
  },
  {
    "id": "j-win-q9",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-logs"
    ],
    "p": "Which event reports the clearing of the security log?",
    "o": [
      "1102",
      "4624",
      "4720",
      "7045"
    ],
    "e": "1102 is recorded when the log is cleared and deserves an alert.",
    "w": {
      "1": "That is a successful logon.",
      "2": "That is account creation.",
      "3": "That is service installation."
    }
  },
  {
    "id": "j-win-q10",
    "t": "truefalse",
    "d": 1,
    "s": [
      "j-win-logs"
    ],
    "p": "The absence of an event proves the action did not happen.",
    "v": false,
    "e": "Auditing may have been off, the log rolled over or cleared. Record the absence in the report as a limit."
  },
  {
    "id": "j-win-q11",
    "t": "multi",
    "d": 2,
    "s": [
      "j-win-logs"
    ],
    "p": "Why may an expected event be missing? (several answers)",
    "o": [
      "Auditing was not enabled",
      "The log rolled over and overwrote it",
      "The processor was too fast",
      "The screen was off"
    ],
    "k": 2,
    "e": "Configuration and log size determine what remains. Check the audit policy before concluding.",
    "w": {
      "2": "Speed removes no trace.",
      "3": "The display does not affect logging."
    }
  },
  {
    "id": "j-win-q12",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-logs"
    ],
    "p": "In which log does event 7045 appear?",
    "o": [
      "System",
      "Security",
      "Setup",
      "Application"
    ],
    "e": "A service installation is recorded in the System log. Note the name and path of the installed program.",
    "w": {
      "1": "The Security log has its own identifiers.",
      "2": "That log concerns upgrades.",
      "3": "It receives program messages."
    }
  },
  {
    "id": "j-win-q13",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-execution"
    ],
    "p": "What does a Prefetch file indicate?",
    "o": [
      "That a program was probably launched",
      "That the computer’s disk is fully encrypted",
      "That an account was deleted",
      "That the network is down"
    ],
    "e": "Windows uses it to speed up launches; it keeps dates and a counter.",
    "w": {
      "1": "It says nothing about encryption.",
      "2": "Accounts are tracked in the logs.",
      "3": "It does not describe the network."
    }
  },
  {
    "id": "j-win-q14",
    "t": "single",
    "d": 3,
    "s": [
      "j-win-execution"
    ],
    "p": "A file appears in the Shimcache with no other trace. What can you conclude?",
    "o": [
      "The system knew it, execution remains unproven",
      "It was necessarily launched by an intruder from outside",
      "It was never present on the disk",
      "It is signed by Microsoft"
    ],
    "e": "Presence in this artefact does not by itself establish execution.",
    "w": {
      "1": "Neither execution nor author is established.",
      "2": "The entry suggests on the contrary it was seen.",
      "3": "The artefact guarantees no signature."
    }
  },
  {
    "id": "j-win-q15",
    "t": "multi",
    "d": 2,
    "s": [
      "j-win-execution"
    ],
    "p": "Which are persistence mechanisms? (several answers)",
    "o": [
      "Registry Run keys",
      "Scheduled tasks",
      "Installed services",
      "The screen resolution",
      "The sound volume"
    ],
    "k": 3,
    "e": "Each can restart a program after a reboot or logon. Compare with a healthy computer of the same kind.",
    "w": {
      "3": "It starts no program.",
      "4": "That setting executes nothing."
    }
  },
  {
    "id": "j-win-q16",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-execution"
    ],
    "p": "Event 4688 is only available if the corresponding audit was enabled.",
    "v": true,
    "e": "Without that policy, process creation is not recorded in the Security log."
  },
  {
    "id": "j-win-q17",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-execution"
    ],
    "p": "Which Sysinternals tool enriches process and connection logging?",
    "o": [
      "Sysmon",
      "BgInfo",
      "ZoomIt",
      "Du"
    ],
    "e": "Sysmon, installed beforehand, produces detailed events useful to investigations.",
    "w": {
      "1": "It displays information on the desktop.",
      "2": "It zooms during presentations.",
      "3": "It measures disk usage."
    }
  },
  {
    "id": "j-win-q18",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-timeline"
    ],
    "p": "Which time zone should be used to merge sources?",
    "o": [
      "A single one, preferably UTC",
      "Each source’s own, unconverted",
      "The analyst’s, without saying so",
      "None, only dates matter"
    ],
    "e": "Without a single reference the order of events becomes wrong. State in the report which reference time zone was chosen.",
    "w": {
      "1": "Times would not be comparable.",
      "2": "The reader could not check.",
      "3": "Several actions happen on the same day."
    }
  },
  {
    "id": "j-win-q19",
    "t": "single",
    "d": 3,
    "s": [
      "j-win-timeline"
    ],
    "p": "Two sets of dates for a file in the MFT clearly contradict. What should you do?",
    "o": [
      "Examine possible forgery and cross-check",
      "Keep the date that suits the scenario",
      "Drop the file from the analysis",
      "Conclude the disk is faulty"
    ],
    "e": "The mismatch is a clue, though legitimate operations can also cause one. Then write both values and their source.",
    "w": {
      "1": "That would manufacture a conclusion.",
      "2": "An important item would be ignored.",
      "3": "Nothing points to hardware failure."
    }
  },
  {
    "id": "j-win-q20",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-timeline"
    ],
    "p": "Copying a file can change some of its dates.",
    "v": true,
    "e": "The copy’s creation date may differ from the original: know these rules."
  },
  {
    "id": "j-win-q21",
    "t": "short",
    "d": 2,
    "s": [
      "j-win-timeline"
    ],
    "p": "Which acronym names the NTFS master file table?",
    "a": [
      "MFT"
    ],
    "e": "The MFT, Master File Table, describes each file on the volume and its dates."
  },
  {
    "id": "j-win-q22",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-timeline"
    ],
    "p": "What does a gap in the timeline mean?",
    "o": [
      "Information to report and explain",
      "That the analyst has necessarily made a mistake",
      "An error to hide in the report",
      "The certain end of the intrusion"
    ],
    "e": "It may come from a cleared log or a missing source. State the period concerned and which sources are missing.",
    "w": {
      "1": "Missing traces prove nothing.",
      "2": "The reader must know the limitation.",
      "3": "Nothing supports that claim."
    }
  },
  {
    "id": "j-win-q23",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-conclude"
    ],
    "p": "Which sentence is correct in a report?",
    "o": [
      "The admin account opened a session at 02:14",
      "The administrator in post hacked the server",
      "The culprit is certainly identified",
      "Everyone knows who did this"
    ],
    "e": "The trace concerns an account and a time, not who controlled it.",
    "w": {
      "1": "The account may have been stolen.",
      "2": "No certainty is demonstrated.",
      "3": "A rumour is not evidence."
    }
  },
  {
    "id": "j-win-q24",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-conclude"
    ],
    "p": "How is a conclusion strengthened?",
    "o": [
      "Look for what could contradict it",
      "Repeat it several times throughout the report",
      "Remove awkward items",
      "Add technical terms"
    ],
    "e": "A hypothesis surviving contradiction is stronger. Ask which trace would disprove it.",
    "w": {
      "1": "Repetition brings no evidence.",
      "2": "That would be tampering with evidence.",
      "3": "Vocabulary proves nothing."
    }
  },
  {
    "id": "j-win-q25",
    "t": "multi",
    "d": 2,
    "s": [
      "j-win-conclude"
    ],
    "p": "What lets another analyst redo the work? (several answers)",
    "o": [
      "Sources and hashes",
      "Tools and their versions",
      "Filters used",
      "The office furniture",
      "The expected conclusion"
    ],
    "k": 3,
    "e": "Reproducibility rests on precise information. Attach them as an appendix to the report.",
    "w": {
      "3": "No effect on results.",
      "4": "Knowing it beforehand would bias the analysis."
    }
  },
  {
    "id": "j-win-q26",
    "t": "truefalse",
    "d": 1,
    "s": [
      "j-win-conclude"
    ],
    "p": "Distinguishing observed facts from inferences makes a report more reliable.",
    "v": true,
    "e": "The reader knows what is proven and what is interpreted. They can then challenge an interpretation."
  },
  {
    "id": "j-win-q27",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-conclude",
      "j-win-preserve"
    ],
    "p": "May you examine someone else’s computer because you suspect an infection?",
    "o": [
      "Only with appropriate authorisation",
      "Yes, because mere suspicion is always enough",
      "Yes, if nothing is copied",
      "Yes, outside working hours"
    ],
    "e": "Examination touches personal data: a framework and consent are needed.",
    "w": {
      "1": "A suspicion grants no right.",
      "2": "Merely looking is already access.",
      "3": "The time of day does not change the law."
    }
  },
  {
    "id": "j-win-q28",
    "t": "open",
    "d": 3,
    "s": [
      "j-win-timeline",
      "j-win-conclude"
    ],
    "p": "From repeated 4625, a type 10 4624 and a 7045, write your conclusion and its limits.",
    "m": "Repeated attempts then a remote logon and a service installation suggest account compromise; the person, exact method and service role remain to be established from other sources.",
    "c": [
      "Links the three events in order",
      "Distinguishes account from person",
      "States unknowns and further sources"
    ],
    "e": "The conclusion must say what is unknown as much as what is observed."
  },
  {
    "id": "j-win-q29",
    "t": "open",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "You must hand a compromised laptop to a specialist. What do you do first?",
    "m": "Note state, time and what was done, isolate from the network as decided without switching off by reflex, clean nothing, open the chain of custody and pass on this information.",
    "c": [
      "Alters and cleans nothing",
      "Records actions and custody",
      "Decides isolation and shutdown knowingly"
    ],
    "e": "The first moves determine what the specialist can still see."
  },
  {
    "id": "j-win-q30",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-logs",
      "j-win-execution"
    ],
    "p": "Why send logs to a central server before any incident?",
    "o": [
      "They survive a local clearing",
      "They now make attacks impossible",
      "They replace the disk image",
      "They speed up booting"
    ],
    "e": "An intruder emptying the local log does not reach the copy already sent.",
    "w": {
      "1": "Logging prevents nothing by itself.",
      "2": "The disk holds many other traces.",
      "3": "Booting is not concerned."
    }
  },
  {
    "id": "j-win-q31",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-execution",
      "j-win-timeline"
    ],
    "p": "What do you look for in registry Run keys?",
    "o": [
      "Programs started at logon",
      "The list of updates that have been installed",
      "The history of visited pages",
      "The processor temperature"
    ],
    "e": "It is a classic persistence location to compare with what is expected.",
    "w": {
      "1": "They are recorded elsewhere.",
      "2": "History belongs to the browser.",
      "3": "Run keys measure nothing."
    }
  },
  {
    "id": "j-win-q32",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-logs"
    ],
    "p": "Event 4720 reports the creation of a user account.",
    "v": true,
    "e": "An account created without a known request is a signal to check quickly."
  },
  {
    "id": "j-win-q33",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-preserve",
      "j-win-execution"
    ],
    "p": "Why not switch a computer off by reflex?",
    "o": [
      "Memory content would be lost",
      "The disk would be erased automatically",
      "Logs would change time zone",
      "The registry would be encrypted"
    ],
    "e": "Processes, connections and in-memory keys vanish at shutdown.",
    "w": {
      "1": "Shutting down does not empty the disk.",
      "2": "The time zone does not change.",
      "3": "No encryption is triggered that way."
    }
  },
  {
    "id": "j-win-q34",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-timeline",
      "j-win-conclude"
    ],
    "p": "What is a pivot event?",
    "o": [
      "A dated item from which the search widens",
      "The last event written before shutdown",
      "A date picked at random in the log",
      "The first file on the hard disk"
    ],
    "e": "Starting from a sure fact and looking around avoids reading everything aimlessly.",
    "w": {
      "1": "Its position does not make it relevant.",
      "2": "Chance guides no inquiry.",
      "3": "File order says nothing about the incident."
    }
  },
  {
    "id": "j-win-q35",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "When is a full disk image preferable to a targeted collection?",
    "o": [
      "High severity or possible legal follow-up",
      "When time and space are short",
      "Only for an alert that is already explained",
      "Only if the computer is new"
    ],
    "e": "The image can recover deleted items and allows the analysis to be redone.",
    "w": {
      "1": "That argues the opposite way.",
      "2": "The effort would be pointless.",
      "3": "Hardware age does not decide."
    }
  },
  {
    "id": "j-win-q36",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-preserve",
      "j-win-conclude"
    ],
    "p": "Collected material may be shared freely among curious colleagues.",
    "v": false,
    "e": "They hold secrets and personal data: access is limited to the inquiry’s need."
  },
  {
    "id": "j-win-q37",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-timeline"
    ],
    "p": "Why write the questions before analysing?",
    "o": [
      "They steer collection and search",
      "They replace the evidence",
      "They guarantee finding a culprit",
      "They erase useless data"
    ],
    "e": "With no question, data piles up without knowing what answers what.",
    "w": {
      "1": "A question is not evidence.",
      "2": "An inquiry may end with no identified author.",
      "3": "Writing them deletes nothing."
    }
  },
  {
    "id": "j-win-q38",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-execution",
      "j-win-timeline"
    ],
    "p": "An address or name found on one machine can be searched for on others.",
    "v": true,
    "e": "This cross-machine search is how the real extent of an intrusion is measured."
  },
  {
    "id": "j-win-q39",
    "t": "single",
    "d": 3,
    "s": [
      "j-win-logs",
      "j-win-timeline"
    ],
    "p": "A type 3 4624 appears on a file server from an infected computer. Next step?",
    "o": [
      "Look at what that account did next",
      "Conclude files were stolen",
      "Ignore it, type 3 being normal",
      "Clear the log to start over"
    ],
    "e": "The logon shows access, not what was read: other traces are needed.",
    "w": {
      "1": "Nothing yet shows a transfer.",
      "2": "The context makes it suspicious.",
      "3": "Evidence would be destroyed."
    }
  },
  {
    "id": "j-win-q40",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-logs"
    ],
    "p": "What does event 4624 mean?",
    "o": [
      "A successful logon",
      "A failed logon",
      "A system shutdown",
      "An installed update"
    ],
    "e": "4624 underpins many timelines and is read together with the logon type.",
    "w": {
      "1": "Failure is number 4625.",
      "2": "Shutdown has other identifiers.",
      "3": "Updates are recorded elsewhere."
    }
  },
  {
    "id": "j-win-q41",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-conclude"
    ],
    "p": "Stating a confidence level needlessly weakens a report.",
    "v": false,
    "e": "It helps the reader decide knowing what is solid or fragile."
  },
  {
    "id": "j-win-q42",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-execution"
    ],
    "p": "What do you look at to judge a newly installed service?",
    "o": [
      "Its path, account and date",
      "Its display name only",
      "The length of its name only",
      "The number of screens"
    ],
    "e": "An unusual path and a highly privileged account are strong signals.",
    "w": {
      "1": "A name can be imitated and is not enough.",
      "2": "A name is not enough to judge.",
      "3": "Display hardware is unrelated."
    }
  }
];
