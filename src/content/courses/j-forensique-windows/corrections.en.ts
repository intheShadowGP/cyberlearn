// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "j-forensique-windows",
  questions: {
    "j-win-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Memory and connections are lost at shutdown, disk far more slowly.",
      "whyWrong": {
        "d": "Size says nothing about lifetime.",
        "c": "The alphabet preserves no data.",
        "b": "Destroying is the opposite of preserving."
      }
    },
    "j-win-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "The original stays intact and the copy can be checked at any time.",
      "whyWrong": {
        "b": "Analysis would alter the evidence.",
        "a": "A screen picture holds almost nothing.",
        "c": "That computer does not hold the traces."
      }
    },
    "j-win-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "The slightest change alters the hash. Write the value into the custody record.",
      "whyWrong": {
        "d": "A hash does not protect the content’s secrecy.",
        "a": "It does not reduce volume.",
        "b": "It designates nobody."
      }
    },
    "j-win-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It uses memory and may create traces: record the intervention."
    },
    "j-win-q5": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "These allow the item’s integrity to be justified. They travel with the item at each transfer.",
      "whyWrong": {
        "e": "A market value says nothing about who handled the item.",
        "b": "That does not describe the item."
      }
    },
    "j-win-q6": {
      "type": "short",
      "accepted": [
        "Get-FileHash"
      ],
      "explanation": "Get-FileHash computes, among others, SHA-256 hashes of a file."
    },
    "j-win-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "4625 reports a failure; repetition may indicate password guessing.",
      "whyWrong": {
        "a": "Success is number 4624.",
        "d": "Process creation is 4688.",
        "c": "Clearing is number 1102."
      }
    },
    "j-win-q8": {
      "type": "single",
      "correct": "c",
      "explanation": "Type 10 is a remote interactive session. Also read the event’s source address.",
      "whyWrong": {
        "b": "Type 2 is a keyboard logon.",
        "d": "Type 3 is a network logon.",
        "a": "Type 5 concerns a service."
      }
    },
    "j-win-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "1102 is recorded when the log is cleared and deserves an alert.",
      "whyWrong": {
        "a": "That is a successful logon.",
        "b": "That is account creation.",
        "c": "That is service installation."
      }
    },
    "j-win-q10": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Auditing may have been off, the log rolled over or cleared. Record the absence in the report as a limit."
    },
    "j-win-q11": {
      "type": "multi",
      "correct": [
        "a",
        "c"
      ],
      "explanation": "Configuration and log size determine what remains. Check the audit policy before concluding.",
      "whyWrong": {
        "b": "Speed removes no trace.",
        "d": "The display does not affect logging."
      }
    },
    "j-win-q12": {
      "type": "single",
      "correct": "a",
      "explanation": "A service installation is recorded in the System log. Note the name and path of the installed program.",
      "whyWrong": {
        "b": "The Security log has its own identifiers.",
        "d": "That log concerns upgrades.",
        "c": "It receives program messages."
      }
    },
    "j-win-q13": {
      "type": "single",
      "correct": "b",
      "explanation": "Windows uses it to speed up launches; it keeps dates and a counter.",
      "whyWrong": {
        "c": "It says nothing about encryption.",
        "d": "Accounts are tracked in the logs.",
        "a": "It does not describe the network."
      }
    },
    "j-win-q14": {
      "type": "single",
      "correct": "a",
      "explanation": "Presence in this artefact does not by itself establish execution.",
      "whyWrong": {
        "d": "Neither execution nor author is established.",
        "c": "The entry suggests on the contrary it was seen.",
        "b": "The artefact guarantees no signature."
      }
    },
    "j-win-q15": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "e"
      ],
      "explanation": "Each can restart a program after a reboot or logon. Compare with a healthy computer of the same kind.",
      "whyWrong": {
        "d": "It starts no program.",
        "c": "That setting executes nothing."
      }
    },
    "j-win-q16": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Without that policy, process creation is not recorded in the Security log."
    },
    "j-win-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "Sysmon, installed beforehand, produces detailed events useful to investigations.",
      "whyWrong": {
        "b": "It displays information on the desktop.",
        "c": "It zooms during presentations.",
        "a": "It measures disk usage."
      }
    },
    "j-win-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Without a single reference the order of events becomes wrong. State in the report which reference time zone was chosen.",
      "whyWrong": {
        "d": "Times would not be comparable.",
        "c": "The reader could not check.",
        "a": "Several actions happen on the same day."
      }
    },
    "j-win-q19": {
      "type": "single",
      "correct": "c",
      "explanation": "The mismatch is a clue, though legitimate operations can also cause one. Then write both values and their source.",
      "whyWrong": {
        "b": "That would manufacture a conclusion.",
        "d": "An important item would be ignored.",
        "a": "Nothing points to hardware failure."
      }
    },
    "j-win-q20": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The copy’s creation date may differ from the original: know these rules."
    },
    "j-win-q21": {
      "type": "short",
      "accepted": [
        "MFT"
      ],
      "explanation": "The MFT, Master File Table, describes each file on the volume and its dates."
    },
    "j-win-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "It may come from a cleared log or a missing source. State the period concerned and which sources are missing.",
      "whyWrong": {
        "a": "Missing traces prove nothing.",
        "d": "The reader must know the limitation.",
        "c": "Nothing supports that claim."
      }
    },
    "j-win-q23": {
      "type": "single",
      "correct": "c",
      "explanation": "The trace concerns an account and a time, not who controlled it.",
      "whyWrong": {
        "b": "The account may have been stolen.",
        "d": "No certainty is demonstrated.",
        "a": "A rumour is not evidence."
      }
    },
    "j-win-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "A hypothesis surviving contradiction is stronger. Ask which trace would disprove it.",
      "whyWrong": {
        "b": "Repetition brings no evidence.",
        "a": "That would be tampering with evidence.",
        "c": "Vocabulary proves nothing."
      }
    },
    "j-win-q25": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Reproducibility rests on precise information. Attach them as an appendix to the report.",
      "whyWrong": {
        "c": "No effect on results.",
        "b": "Knowing it beforehand would bias the analysis."
      }
    },
    "j-win-q26": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The reader knows what is proven and what is interpreted. They can then challenge an interpretation."
    },
    "j-win-q27": {
      "type": "single",
      "correct": "a",
      "explanation": "Examination touches personal data: a framework and consent are needed.",
      "whyWrong": {
        "c": "A suspicion grants no right.",
        "b": "Merely looking is already access.",
        "d": "The time of day does not change the law."
      }
    },
    "j-win-q28": {
      "type": "open",
      "model": "Repeated attempts then a remote logon and a service installation suggest account compromise; the person, exact method and service role remain to be established from other sources.",
      "criteria": [
        "Links the three events in order",
        "Distinguishes account from person",
        "States unknowns and further sources"
      ],
      "explanation": "The conclusion must say what is unknown as much as what is observed."
    },
    "j-win-q29": {
      "type": "open",
      "model": "Note state, time and what was done, isolate from the network as decided without switching off by reflex, clean nothing, open the chain of custody and pass on this information.",
      "criteria": [
        "Alters and cleans nothing",
        "Records actions and custody",
        "Decides isolation and shutdown knowingly"
      ],
      "explanation": "The first moves determine what the specialist can still see."
    },
    "j-win-q30": {
      "type": "single",
      "correct": "d",
      "explanation": "An intruder emptying the local log does not reach the copy already sent.",
      "whyWrong": {
        "a": "Logging prevents nothing by itself.",
        "b": "The disk holds many other traces.",
        "c": "Booting is not concerned."
      }
    },
    "j-win-q31": {
      "type": "single",
      "correct": "c",
      "explanation": "It is a classic persistence location to compare with what is expected.",
      "whyWrong": {
        "d": "They are recorded elsewhere.",
        "b": "History belongs to the browser.",
        "a": "Run keys measure nothing."
      }
    },
    "j-win-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "An account created without a known request is a signal to check quickly."
    },
    "j-win-q33": {
      "type": "single",
      "correct": "b",
      "explanation": "Processes, connections and in-memory keys vanish at shutdown.",
      "whyWrong": {
        "a": "Shutting down does not empty the disk.",
        "d": "The time zone does not change.",
        "c": "No encryption is triggered that way."
      }
    },
    "j-win-q34": {
      "type": "single",
      "correct": "a",
      "explanation": "Starting from a sure fact and looking around avoids reading everything aimlessly.",
      "whyWrong": {
        "d": "Its position does not make it relevant.",
        "c": "Chance guides no inquiry.",
        "b": "File order says nothing about the incident."
      }
    },
    "j-win-q35": {
      "type": "single",
      "correct": "a",
      "explanation": "The image can recover deleted items and allows the analysis to be redone.",
      "whyWrong": {
        "d": "That argues the opposite way.",
        "c": "The effort would be pointless.",
        "b": "Hardware age does not decide."
      }
    },
    "j-win-q36": {
      "type": "truefalse",
      "correct": false,
      "explanation": "They hold secrets and personal data: access is limited to the inquiry’s need."
    },
    "j-win-q37": {
      "type": "single",
      "correct": "c",
      "explanation": "With no question, data piles up without knowing what answers what.",
      "whyWrong": {
        "d": "A question is not evidence.",
        "a": "An inquiry may end with no identified author.",
        "b": "Writing them deletes nothing."
      }
    },
    "j-win-q38": {
      "type": "truefalse",
      "correct": true,
      "explanation": "This cross-machine search is how the real extent of an intrusion is measured."
    },
    "j-win-q39": {
      "type": "single",
      "correct": "d",
      "explanation": "The logon shows access, not what was read: other traces are needed.",
      "whyWrong": {
        "a": "Nothing yet shows a transfer.",
        "c": "The context makes it suspicious.",
        "b": "Evidence would be destroyed."
      }
    },
    "j-win-q40": {
      "type": "single",
      "correct": "b",
      "explanation": "4624 underpins many timelines and is read together with the logon type.",
      "whyWrong": {
        "d": "Failure is number 4625.",
        "a": "Shutdown has other identifiers.",
        "c": "Updates are recorded elsewhere."
      }
    },
    "j-win-q41": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It helps the reader decide knowing what is solid or fragile."
    },
    "j-win-q42": {
      "type": "single",
      "correct": "d",
      "explanation": "An unusual path and a highly privileged account are strong signals.",
      "whyWrong": {
        "a": "A name can be imitated and is not enough.",
        "b": "A name is not enough to judge.",
        "c": "Display hardware is unrelated."
      }
    }
  },
};
