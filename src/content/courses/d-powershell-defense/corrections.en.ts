// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "d-powershell-defense",
  questions: {
    "d-ps-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "The next command reads properties directly, with no text cutting.",
      "whyWrong": {
        "b": "That is the model of other shells.",
        "d": "Nothing is written to disk.",
        "a": "No capture takes place."
      }
    },
    "d-ps-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "Get-Member lists the properties and methods of received objects.",
      "whyWrong": {
        "c": "It searches for commands.",
        "b": "It recalls typed commands.",
        "a": "It gives the current folder."
      }
    },
    "d-ps-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Where-Object filters by a property value. The other objects are discarded.",
      "whyWrong": {
        "c": "It sorts without removing anything.",
        "b": "First expects a number.",
        "d": "It inspects structure, not values."
      }
    },
    "d-ps-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "This convention helps guess and find commands. Get-Process and Stop-Service are examples."
    },
    "d-ps-q5": {
      "type": "short",
      "accepted": [
        "Get-Help"
      ],
      "explanation": "Get-Help explains the syntax and gives examples. Add -Examples to see concrete cases."
    },
    "d-ps-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "Only the useful events are loaded. The gain is clear on a large log.",
      "whyWrong": {
        "d": "Reading deletes nothing.",
        "c": "A filter changes no configuration.",
        "a": "Rights are still required."
      }
    },
    "d-ps-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "Without comparison a malicious service looks like the rest. The difference is what needs explaining.",
      "whyWrong": {
        "a": "Comparing two records brings back no lost file.",
        "c": "A record prevents nothing.",
        "b": "It encrypts no account."
      }
    },
    "d-ps-q8": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "e"
      ],
      "explanation": "These three concern rights, persistence and exposure. Record them at a regular frequency.",
      "whyWrong": {
        "b": "Intrusive and beyond what an inventory needs.",
        "d": "Their content is not a system inventory."
      }
    },
    "d-ps-q9": {
      "type": "short",
      "accepted": [
        "Get-WinEvent"
      ],
      "explanation": "Get-WinEvent advantageously replaces older log reading commands."
    },
    "d-ps-q10": {
      "type": "truefalse",
      "correct": true,
      "explanation": "This log holds sensitive information about logons. Start the console with suitable rights."
    },
    "d-ps-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "Microsoft itself states a user can bypass it. It remains useful against mistakes.",
      "whyWrong": {
        "a": "Bypasses are known and documented.",
        "d": "No encryption is involved.",
        "c": "It does stop accidental runs."
      }
    },
    "d-ps-q12": {
      "type": "single",
      "correct": "a",
      "explanation": "Local scripts may run without a signature. An unsigned downloaded script is refused.",
      "whyWrong": {
        "c": "That is Unrestricted or Bypass behaviour.",
        "d": "That is the Restricted value.",
        "b": "No value does that."
      }
    },
    "d-ps-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "App Control or AppLocker decide what may run and enforce constrained language.",
      "whyWrong": {
        "d": "It is easily bypassed.",
        "b": "The engine remains reachable otherwise.",
        "a": "The program can still be run otherwise."
      }
    },
    "d-ps-q14": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It proves publisher and integrity, not intent or quality. A trusted publisher can make mistakes too."
    },
    "d-ps-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "Even encoded code appears once decoded for execution. The related event has the number 4104.",
      "whyWrong": {
        "d": "It records the code itself, not just its name.",
        "a": "No screen capture.",
        "b": "Updates have their own log."
      }
    },
    "d-ps-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "A password passed in clear in a command appears there. Restrict who is allowed to read them.",
      "whyWrong": {
        "c": "The event log restricts who can write to it.",
        "b": "Logging deletes nothing.",
        "d": "It does not touch protection."
      }
    },
    "d-ps-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "An attacker can request it to avoid protections added later.",
      "whyWrong": {
        "d": "Slowness is not the issue.",
        "c": "Updates do not depend on it.",
        "a": "This old engine filters no traffic between machines."
      }
    },
    "d-ps-q18": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "e"
      ],
      "explanation": "These forms are frequent in abuse, though legitimate tools use them too.",
      "whyWrong": {
        "d": "An ordinary, riskless action.",
        "c": "Reading help is normal."
      }
    },
    "d-ps-q19": {
      "type": "short",
      "accepted": [
        "AMSI"
      ],
      "explanation": "AMSI, the Antimalware Scan Interface, sees content when it is about to run."
    },
    "d-ps-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "You check the target before a change. Not every command supports it, so check.",
      "whyWrong": {
        "c": "No input is requested.",
        "a": "There is no undo.",
        "b": "Output stays readable."
      }
    },
    "d-ps-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "A secret written in code is read by anyone reading the file and its copies.",
      "whyWrong": {
        "b": "It would be exposed to all readers.",
        "c": "A comment is not hidden.",
        "d": "A name is visible everywhere."
      }
    },
    "d-ps-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "The person performs their task without becoming an administrator. Commands that are not listed are refused.",
      "whyWrong": {
        "a": "That is the opposite of its goal.",
        "c": "Transcription remains possible.",
        "d": "JEA restricts rights but looks for no malicious program."
      }
    },
    "d-ps-q23": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Nothing can be checked: download it, read it, then decide. Also read what the script downloads next."
    },
    "d-ps-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "Accounts, services and listeners form a map of the system. Treat it as a sensitive document.",
      "whyWrong": {
        "c": "A CSV file changes nothing.",
        "b": "It holds no code.",
        "a": "Its presence prevents nothing."
      }
    },
    "d-ps-q25": {
      "type": "single",
      "correct": "c",
      "explanation": "Invoke-Command returns objects stating their source machine. The name is in the PSComputerName property.",
      "whyWrong": {
        "b": "It opens an item with its program.",
        "a": "It starts a program.",
        "d": "It reads an item."
      }
    },
    "d-ps-q26": {
      "type": "truefalse",
      "correct": true,
      "explanation": "This channel also serves an intruder’s lateral movement. Review those logs regularly and alert on anything unusual."
    },
    "d-ps-q27": {
      "type": "open",
      "model": "It serves administration and blocking it through execution policy alone protects nothing. Propose application control and constrained language, block logging and transcription, disabling version 2.0, JEA delegation.",
      "criteria": [
        "Dismisses execution policy as protection",
        "Proposes restriction and logging",
        "Preserves legitimate uses"
      ],
      "explanation": "The right answer limits and reveals instead of promising an illusory block."
    },
    "d-ps-q28": {
      "type": "open",
      "model": "List first, exclude service and emergency accounts, offer -WhatIf, have the list approved, disable rather than delete, log and plan a rollback.",
      "criteria": [
        "Simulation and approval before acting",
        "Exclusions of special accounts",
        "Reversible, recorded action"
      ],
      "explanation": "A script acts fast and on everything: safeguards must precede the first run."
    },
    "d-ps-q29": {
      "type": "single",
      "correct": "a",
      "explanation": "Sorting then taking the first ones only reads and displays. No change is made to the system at all.",
      "whyWrong": {
        "c": "No stop command is present.",
        "d": "Nothing is deleted.",
        "b": "No program is launched."
      }
    },
    "d-ps-q30": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The code is recorded as it executes, hence after decoding. Turn this setting on for every computer and server concerned."
    },
    "d-ps-q31": {
      "type": "single",
      "correct": "c",
      "explanation": "A script received without verification is a classic phishing risk.",
      "whyWrong": {
        "a": "That would remove the only restraint.",
        "b": "The damage would be maximal.",
        "d": "The risk would spread."
      }
    },
    "d-ps-q32": {
      "type": "single",
      "correct": "b",
      "explanation": "An empty result may come from a collection limit and not from an absence of facts.",
      "whyWrong": {
        "d": "The query only sees what is kept.",
        "a": "A single log cannot support that verdict.",
        "c": "Reading does not modify the log."
      }
    },
    "d-ps-q33": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A few minutes of drift are enough to swap cause and effect between two machines."
    },
    "d-ps-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "The action changes the system and may warn an intruder: document, then decide.",
      "whyWrong": {
        "b": "Deletion would lose information.",
        "a": "An intruder would be warned at once.",
        "c": "The evidence of the case would be destroyed."
      }
    },
    "d-ps-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "It avoids treating an operations tool installed on request as an attack.",
      "whyWrong": {
        "d": "A document does not act on the system.",
        "a": "No encryption is involved here.",
        "b": "Logs remain necessary."
      }
    },
    "d-ps-q36": {
      "type": "truefalse",
      "correct": true,
      "explanation": "An intruder cleaning the machine does not necessarily reach the remote copy."
    },
    "d-ps-q37": {
      "type": "single",
      "correct": "b",
      "explanation": "A history makes results explainable and lets the whole team share fixes.",
      "whyWrong": {
        "d": "Rights depend on the account used.",
        "a": "A repository makes reading easier instead.",
        "c": "Review is precisely one of the benefits."
      }
    },
    "d-ps-q38": {
      "type": "short",
      "accepted": [
        "constrained"
      ],
      "explanation": "Constrained language mode limits access to the most powerful features."
    },
    "d-ps-q39": {
      "type": "single",
      "correct": "a",
      "explanation": "Restrict reading and writing, otherwise the record protects neither secrets nor evidence.",
      "whyWrong": {
        "d": "Permissions do not affect speed.",
        "b": "Execution is unaffected.",
        "c": "No policy is changed."
      }
    },
    "d-ps-q40": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "These steps find mistakes before they reach the whole fleet.",
      "whyWrong": {
        "a": "The secret would be exposed to all.",
        "e": "Failures would go unnoticed."
      }
    }
  },
};
