// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "k-rancongiciel-preparation",
  questions: {
    "k-ransom-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Restoring is no longer enough to remove the disclosure threat.",
      "whyWrong": {
        "b": "This is about data, not typing.",
        "d": "The number of victims is not the point.",
        "c": "Repeating encryption adds no threat."
      }
    },
    "k-ransom-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "The time spent beforehand is a chance to detect the intrusion.",
      "whyWrong": {
        "d": "The attacker prepares first.",
        "a": "Without access nothing can be encrypted.",
        "c": "Payment comes after the lock."
      }
    },
    "k-ransom-q3": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "These three routes recur and are addressed by known measures.",
      "whyWrong": {
        "a": "It grants no access.",
        "e": "That is a recovery step, not a way in."
      }
    },
    "k-ransom-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Many attacks are opportunistic and hit whatever is vulnerable."
    },
    "k-ransom-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "The password is no longer enough to get in. Prefer phishing-resistant methods.",
      "whyWrong": {
        "b": "It can be guessed or stolen like a password.",
        "c": "The service is still found by scanning.",
        "a": "That authenticates nobody."
      }
    },
    "k-ransom-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "A compromised computer only reaches what its zone allows. Define the flows allowed between zones.",
      "whyWrong": {
        "b": "Mail filtering handles that.",
        "d": "No effect on password policy.",
        "a": "The second factor addresses that risk."
      }
    },
    "k-ransom-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "Exposed activity is done with ordinary rights. A privileged account is used only to administer.",
      "whyWrong": {
        "b": "Separation filters no email.",
        "c": "Backups remain essential.",
        "d": "Separation encrypts nothing."
      }
    },
    "k-ransom-q8": {
      "type": "truefalse",
      "correct": true,
      "explanation": "These services are probed constantly and exploited soon after a flaw is published."
    },
    "k-ransom-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "The measure closes a real and frequent entry path. Start with what opens the door.",
      "whyWrong": {
        "b": "The service is still found by scanning.",
        "a": "The risk would remain whole.",
        "d": "A stolen secret stays usable between changes."
      }
    },
    "k-ransom-q10": {
      "type": "single",
      "correct": "b",
      "explanation": "Even a compromised account cannot delete or encrypt it before the set date.",
      "whyWrong": {
        "a": "Frequency remains free.",
        "c": "Encryption is a separate matter.",
        "d": "It would share the original’s fate."
      }
    },
    "k-ransom-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "What the server can write, the malware controlling it can too.",
      "whyWrong": {
        "c": "Speed is not a risk.",
        "a": "Testing remains possible.",
        "b": "No format change happens."
      }
    },
    "k-ransom-q12": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Only a trial shows that data and applications come back. Regularly restore a realistic sample."
    },
    "k-ransom-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Other services depend on authentication and communications. The order is decided and written before the crisis.",
      "whyWrong": {
        "c": "They can wait.",
        "d": "Nothing depends on them at start.",
        "b": "It does not let people work."
      }
    },
    "k-ransom-q14": {
      "type": "multi",
      "correct": [
        "c",
        "d",
        "e"
      ],
      "explanation": "Data, function and time say whether objectives are met. Record the results and fix the gaps.",
      "whyWrong": {
        "b": "It does not prove you can resume.",
        "a": "It says nothing about restored content."
      }
    },
    "k-ransom-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "The attacker removes local recovery means just before acting.",
      "whyWrong": {
        "d": "That is normal operation.",
        "c": "Printing a document prepares no encryption at all.",
        "a": "Leaves no technical sign."
      }
    },
    "k-ransom-q16": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "They reflect a takeover and exfiltration in preparation. Each deserves a promptly examined alert.",
      "whyWrong": {
        "e": "That is expected, announced behaviour.",
        "d": "On its own there is nothing unusual about it."
      }
    },
    "k-ransom-q17": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Its presence indicates access: find out how it got there. Trace back to the source before closing."
    },
    "k-ransom-q18": {
      "type": "short",
      "accepted": [
        "shadow copies",
        "shadow copy"
      ],
      "explanation": "Their mass deletion is a strong signal before encryption. Watch for the command that deletes them."
    },
    "k-ransom-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Isolation limits spread and preserves evidence. Do not power off without advice if memory matters.",
      "whyWrong": {
        "b": "Evidence would be destroyed.",
        "a": "The threat might spread.",
        "c": "Damage would continue."
      }
    },
    "k-ransom-q20": {
      "type": "single",
      "correct": "c",
      "explanation": "The key may not work and copies may be kept. Authorities advise against paying.",
      "whyWrong": {
        "b": "No promise is verifiable.",
        "d": "It cannot be checked.",
        "a": "Paying may even mark you as a good target."
      }
    },
    "k-ransom-q21": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It may be down or read by the attacker: a backup channel is needed."
    },
    "k-ransom-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "Restoring brings back service, not security: the access used must be closed.",
      "whyWrong": {
        "a": "A clean copy opens no access by itself.",
        "c": "Disabling accounts does not help a return.",
        "d": "Strict segmentation would hamper the intruder."
      }
    },
    "k-ransom-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Contacts, communication and decision avoid improvising under pressure.",
      "whyWrong": {
        "d": "Payment is advised against and depends on facts.",
        "e": "A crisis needs roles, not blame."
      }
    },
    "k-ransom-q24": {
      "type": "single",
      "correct": "c",
      "explanation": "Missing contacts and ownerless decisions are discovered. Repeat it after every major change.",
      "whyWrong": {
        "d": "It copies no data.",
        "b": "Nothing changes on machines.",
        "a": "Only a real restore checks that."
      }
    },
    "k-ransom-q25": {
      "type": "open",
      "model": "Several copies including one offline or immutable, accounts and authentication separate from the domain, monitoring of deletions, timed restore tests and a defined recovery order.",
      "criteria": [
        "A copy out of reach",
        "Separate identities",
        "Tests and a recovery order"
      ],
      "explanation": "The point is not having a copy but that it stays intact and usable."
    },
    "k-ransom-q26": {
      "type": "open",
      "model": "Between access and encryption there is time to cut access before data is copied, backups destroyed and systems locked.",
      "criteria": [
        "Places encryption at the end of the chain",
        "Names early signs",
        "Links detection to reduced damage"
      ],
      "explanation": "Each interrupted stage avoids part of the damage. Speed of detection therefore matters as much as prevention."
    },
    "k-ransom-q27": {
      "type": "single",
      "correct": "d",
      "explanation": "Without knowing how the attacker got in, they can do it again. It also allows decisions to be justified.",
      "whyWrong": {
        "c": "That makes no defensive sense.",
        "b": "Traces restore nothing.",
        "a": "Notification duties remain."
      }
    },
    "k-ransom-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A single takeover then gives access to data and its copies. At the very least separate backup credentials."
    },
    "k-ransom-q29": {
      "type": "single",
      "correct": "a",
      "explanation": "Accepting one hour of loss requires backing up at least hourly.",
      "whyWrong": {
        "c": "The ransom is set by the attacker.",
        "b": "That is the recovery time, not the data loss.",
        "d": "You do not choose that."
      }
    },
    "k-ransom-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Restoration does not remove the copy held by the attacker. Warn the data owners without delay."
    },
    "k-ransom-q31": {
      "type": "short",
      "accepted": [
        "immutable"
      ],
      "explanation": "Immutability protects the copy even from a compromised administrator account."
    },
    "k-ransom-q32": {
      "type": "single",
      "correct": "a",
      "explanation": "Digital documents may be encrypted along with everything else.",
      "whyWrong": {
        "b": "A sheet encrypts nothing.",
        "d": "No such law is involved.",
        "c": "It does not hold the data."
      }
    },
    "k-ransom-q33": {
      "type": "single",
      "correct": "c",
      "explanation": "Priorities come from the business, with their technical dependencies.",
      "whyWrong": {
        "b": "Size says nothing about urgency.",
        "d": "A name has no bearing on need.",
        "a": "Hardware age does not indicate priority."
      }
    },
    "k-ransom-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Otherwise its data exists only once, and the attack can destroy it."
    },
    "k-ransom-q35": {
      "type": "single",
      "correct": "b",
      "explanation": "You then know whom to call, and their access does not become an entry point.",
      "whyWrong": {
        "c": "That is not needed for your response.",
        "a": "A password is not shared.",
        "d": "Nobody can guarantee that."
      }
    },
    "k-ransom-q36": {
      "type": "short",
      "accepted": [
        "double extortion"
      ],
      "explanation": "Double extortion keeps up pressure even when restoring is possible."
    },
    "k-ransom-q37": {
      "type": "single",
      "correct": "d",
      "explanation": "Attacks are often launched at night or at weekends, when nobody watches.",
      "whyWrong": {
        "a": "Encryption would have ample time to happen.",
        "b": "They have neither the role nor the means.",
        "c": "That is absurd and dangerous."
      }
    },
    "k-ransom-q38": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Memory and volatile traces are lost, and the program may be restarted."
    },
    "k-ransom-q39": {
      "type": "single",
      "correct": "b",
      "explanation": "A single click on a trapped message then directly grants the highest rights.",
      "whyWrong": {
        "d": "The practice eases no recovery.",
        "c": "It does not improve detection.",
        "a": "It has no effect on filing."
      }
    },
    "k-ransom-q40": {
      "type": "single",
      "correct": "a",
      "explanation": "A copy taken after the intruder settled in may reintroduce them.",
      "whyWrong": {
        "c": "Size does not prove cleanliness.",
        "d": "A name says nothing about content.",
        "b": "Payment guarantees nothing."
      }
    },
    "k-ransom-q41": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Training and the second factor complement each other: no single measure is enough."
    }
  },
};
