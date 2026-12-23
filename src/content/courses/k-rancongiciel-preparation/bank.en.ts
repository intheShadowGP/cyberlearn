import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "k-ransom-q1",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-chain"
    ],
    "p": "What does “double extortion” refer to?",
    "o": [
      "Locking data and threatening to publish it",
      "Asking for the same password twice in a row",
      "Attacking two companies at once",
      "Encrypting the same file twice"
    ],
    "e": "Restoring is no longer enough to remove the disclosure threat.",
    "w": {
      "1": "This is about data, not typing.",
      "2": "The number of victims is not the point.",
      "3": "Repeating encryption adds no threat."
    }
  },
  {
    "id": "k-ransom-q2",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-chain"
    ],
    "p": "At what point in the attack does encryption usually happen?",
    "o": [
      "At the end, after exploring and copying",
      "From the very first second after access",
      "Before gaining any access to the network at all",
      "Only after payment"
    ],
    "e": "The time spent beforehand is a chance to detect the intrusion.",
    "w": {
      "1": "The attacker prepares first.",
      "2": "Without access nothing can be encrypted.",
      "3": "Payment comes after the lock."
    }
  },
  {
    "id": "k-ransom-q3",
    "t": "multi",
    "d": 1,
    "s": [
      "k-ransom-chain"
    ],
    "p": "Which are frequent initial access routes? (several answers)",
    "o": [
      "Stolen credentials",
      "Phishing",
      "Unpatched exposed service",
      "A badly set screen",
      "Restored backup"
    ],
    "k": 3,
    "e": "These three routes recur and are addressed by known measures.",
    "w": {
      "3": "It grants no access.",
      "4": "That is a recovery step, not a way in."
    }
  },
  {
    "id": "k-ransom-q4",
    "t": "truefalse",
    "d": 1,
    "s": [
      "k-ransom-chain"
    ],
    "p": "Small organisations are never targeted by ransomware.",
    "v": false,
    "e": "Many attacks are opportunistic and hit whatever is vulnerable."
  },
  {
    "id": "k-ransom-q5",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-prevent"
    ],
    "p": "Which measure best protects remote access against a stolen password?",
    "o": [
      "Multi-factor authentication",
      "An extra secret question",
      "A port change alone",
      "A longer site address"
    ],
    "e": "The password is no longer enough to get in. Prefer phishing-resistant methods.",
    "w": {
      "1": "It can be guessed or stolen like a password.",
      "2": "The service is still found by scanning.",
      "3": "That authenticates nobody."
    }
  },
  {
    "id": "k-ransom-q6",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-prevent"
    ],
    "p": "What does network segmentation mainly limit?",
    "o": [
      "Spread between machines",
      "Fraudulent email arriving from the outside world",
      "Creation of passwords",
      "The use of a stolen password"
    ],
    "e": "A compromised computer only reaches what its zone allows. Define the flows allowed between zones.",
    "w": {
      "1": "Mail filtering handles that.",
      "2": "No effect on password policy.",
      "3": "The second factor addresses that risk."
    }
  },
  {
    "id": "k-ransom-q7",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-prevent"
    ],
    "p": "Why should an administrator use a separate account for email?",
    "o": [
      "An opened trap does not gain their privileges",
      "It stops any trapped message from arriving",
      "It removes any further need for making backups",
      "It encrypts all messages"
    ],
    "e": "Exposed activity is done with ordinary rights. A privileged account is used only to administer.",
    "w": {
      "1": "Separation filters no email.",
      "2": "Backups remain essential.",
      "3": "Separation encrypts nothing."
    }
  },
  {
    "id": "k-ransom-q8",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-prevent"
    ],
    "p": "Patching Internet-exposed services first reduces a common entry path.",
    "v": true,
    "e": "These services are probed constantly and exploited soon after a flaw is published."
  },
  {
    "id": "k-ransom-q9",
    "t": "single",
    "d": 3,
    "s": [
      "k-ransom-prevent"
    ],
    "p": "Budget for one action: remote access without a second factor, or an awareness wallpaper?",
    "o": [
      "Add the second factor to remote access",
      "Change the remote access port",
      "Change nothing at all during this year",
      "Force a monthly password change"
    ],
    "e": "The measure closes a real and frequent entry path. Start with what opens the door.",
    "w": {
      "1": "The service is still found by scanning.",
      "2": "The risk would remain whole.",
      "3": "A stolen secret stays usable between changes."
    }
  },
  {
    "id": "k-ransom-q10",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-backup"
    ],
    "p": "What is an immutable backup?",
    "o": [
      "A copy that cannot change before a date",
      "A copy made a single time for its whole life",
      "A copy with no encryption",
      "A copy on the same disk"
    ],
    "e": "Even a compromised account cannot delete or encrypt it before the set date.",
    "w": {
      "1": "Frequency remains free.",
      "2": "Encryption is a separate matter.",
      "3": "It would share the original’s fate."
    }
  },
  {
    "id": "k-ransom-q11",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-backup"
    ],
    "p": "A backup is a share permanently mounted on the server. What is the risk?",
    "o": [
      "Ransomware encrypts it with the rest",
      "It becomes far too quick to read through",
      "It can no longer be tested",
      "It changes format nightly"
    ],
    "e": "What the server can write, the malware controlling it can too.",
    "w": {
      "1": "Speed is not a risk.",
      "2": "Testing remains possible.",
      "3": "No format change happens."
    }
  },
  {
    "id": "k-ransom-q12",
    "t": "truefalse",
    "d": 1,
    "s": [
      "k-ransom-backup"
    ],
    "p": "A backup never restored can be considered reliable.",
    "v": false,
    "e": "Only a trial shows that data and applications come back. Regularly restore a realistic sample."
  },
  {
    "id": "k-ransom-q13",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-backup"
    ],
    "p": "What should be rebuilt first after a widespread attack?",
    "o": [
      "Identity and network",
      "The least used applications",
      "The oldest archives",
      "The showcase website first"
    ],
    "e": "Other services depend on authentication and communications. The order is decided and written before the crisis.",
    "w": {
      "1": "They can wait.",
      "2": "Nothing depends on them at start.",
      "3": "It does not let people work."
    }
  },
  {
    "id": "k-ransom-q14",
    "t": "multi",
    "d": 2,
    "s": [
      "k-ransom-backup"
    ],
    "p": "What should a restore test check? (several answers)",
    "o": [
      "Data integrity",
      "Applications restarting",
      "The time required",
      "The size of the copied files",
      "The purchase date of the media"
    ],
    "k": 3,
    "e": "Data, function and time say whether objectives are met. Record the results and fix the gaps.",
    "w": {
      "3": "It does not prove you can resume.",
      "4": "It says nothing about restored content."
    }
  },
  {
    "id": "k-ransom-q15",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-detect"
    ],
    "p": "Which sign should raise the alarm before encryption?",
    "o": [
      "Deletion of shadow copies",
      "An update scheduled during the night",
      "A report being printed",
      "A team meeting"
    ],
    "e": "The attacker removes local recovery means just before acting.",
    "w": {
      "1": "That is normal operation.",
      "2": "Printing a document prepares no encryption at all.",
      "3": "Leaves no technical sign."
    }
  },
  {
    "id": "k-ransom-q16",
    "t": "multi",
    "d": 2,
    "s": [
      "k-ransom-detect"
    ],
    "p": "Which early signs should be watched? (several answers)",
    "o": [
      "New privileged accounts",
      "Endpoint protection disabled",
      "Abnormal outbound volume",
      "A reboot after an update",
      "A logon during office hours"
    ],
    "k": 3,
    "e": "They reflect a takeover and exfiltration in preparation. Each deserves a promptly examined alert.",
    "w": {
      "3": "That is expected, announced behaviour.",
      "4": "On its own there is nothing unusual about it."
    }
  },
  {
    "id": "k-ransom-q17",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-detect"
    ],
    "p": "A suspicious tool removed by antivirus closes the matter for good.",
    "v": false,
    "e": "Its presence indicates access: find out how it got there. Trace back to the source before closing."
  },
  {
    "id": "k-ransom-q18",
    "t": "short",
    "d": 2,
    "s": [
      "k-ransom-detect"
    ],
    "p": "What are the volume images Windows uses to restore files called? (two words)",
    "a": [
      "shadow copies",
      "shadow copy"
    ],
    "e": "Their mass deletion is a strong signal before encryption. Watch for the command that deletes them."
  },
  {
    "id": "k-ransom-q19",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-respond"
    ],
    "p": "First action on a machine being encrypted?",
    "o": [
      "Isolate it from the network without wiping",
      "Reinstall it immediately from scratch",
      "Copy all of its files onto the main server",
      "Wait for encryption to finish"
    ],
    "e": "Isolation limits spread and preserves evidence. Do not power off without advice if memory matters.",
    "w": {
      "1": "Evidence would be destroyed.",
      "2": "The threat might spread.",
      "3": "Damage would continue."
    }
  },
  {
    "id": "k-ransom-q20",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-respond"
    ],
    "p": "What does paying a ransom guarantee?",
    "o": [
      "Nothing certain",
      "The return of every file",
      "Deletion of stolen copies",
      "No further attack"
    ],
    "e": "The key may not work and copies may be kept. Authorities advise against paying.",
    "w": {
      "1": "No promise is verifiable.",
      "2": "It cannot be checked.",
      "3": "Paying may even mark you as a good target."
    }
  },
  {
    "id": "k-ransom-q21",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-respond"
    ],
    "p": "Internal email remains a safe channel during a widespread attack.",
    "v": false,
    "e": "It may be down or read by the attacker: a backup channel is needed."
  },
  {
    "id": "k-ransom-q22",
    "t": "single",
    "d": 3,
    "s": [
      "k-ransom-respond"
    ],
    "p": "After restoring, the attacker returns within three days. Most likely cause?",
    "o": [
      "Secrets and entry point unchanged",
      "A backup that was simply far too recent",
      "Too many disabled accounts",
      "Segmentation too strict"
    ],
    "e": "Restoring brings back service, not security: the access used must be closed.",
    "w": {
      "1": "A clean copy opens no access by itself.",
      "2": "Disabling accounts does not help a return.",
      "3": "Strict segmentation would hamper the intruder."
    }
  },
  {
    "id": "k-ransom-q23",
    "t": "multi",
    "d": 2,
    "s": [
      "k-ransom-respond"
    ],
    "p": "Who or what should the crisis plan include? (several answers)",
    "o": [
      "Up-to-date external contacts",
      "A backup channel",
      "The decision makers",
      "A ransom amount agreed in advance",
      "A list of people to blame"
    ],
    "k": 3,
    "e": "Contacts, communication and decision avoid improvising under pressure.",
    "w": {
      "3": "Payment is advised against and depends on facts.",
      "4": "A crisis needs roles, not blame."
    }
  },
  {
    "id": "k-ransom-q24",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-respond"
    ],
    "p": "What is a tabletop exercise for?",
    "o": [
      "Revealing gaps before a real crisis",
      "Permanently replacing every backup",
      "Encrypting computers as a precaution",
      "Checking the integrity of backups"
    ],
    "e": "Missing contacts and ownerless decisions are discovered. Repeat it after every major change.",
    "w": {
      "1": "It copies no data.",
      "2": "Nothing changes on machines.",
      "3": "Only a real restore checks that."
    }
  },
  {
    "id": "k-ransom-q25",
    "t": "open",
    "d": 3,
    "s": [
      "k-ransom-backup",
      "k-ransom-respond"
    ],
    "p": "Describe a backup strategy that withstands a compromised administrator.",
    "m": "Several copies including one offline or immutable, accounts and authentication separate from the domain, monitoring of deletions, timed restore tests and a defined recovery order.",
    "c": [
      "A copy out of reach",
      "Separate identities",
      "Tests and a recovery order"
    ],
    "e": "The point is not having a copy but that it stays intact and usable."
  },
  {
    "id": "k-ransom-q26",
    "t": "open",
    "d": 2,
    "s": [
      "k-ransom-detect",
      "k-ransom-chain"
    ],
    "p": "Explain why early detection changes the outcome of an attack.",
    "m": "Between access and encryption there is time to cut access before data is copied, backups destroyed and systems locked.",
    "c": [
      "Places encryption at the end of the chain",
      "Names early signs",
      "Links detection to reduced damage"
    ],
    "e": "Each interrupted stage avoids part of the damage. Speed of detection therefore matters as much as prevention."
  },
  {
    "id": "k-ransom-q27",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-respond",
      "k-ransom-detect"
    ],
    "p": "Why preserve evidence before rebuilding everything?",
    "o": [
      "To understand and close the entry point",
      "To speed up the rest of the encryption",
      "To do away with the backups entirely",
      "To avoid informing anyone"
    ],
    "e": "Without knowing how the attacker got in, they can do it again. It also allows decisions to be justified.",
    "w": {
      "1": "That makes no defensive sense.",
      "2": "Traces restore nothing.",
      "3": "Notification duties remain."
    }
  },
  {
    "id": "k-ransom-q28",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-backup",
      "k-ransom-prevent"
    ],
    "p": "Using the same accounts for domain and backup makes an attacker’s job easier.",
    "v": true,
    "e": "A single takeover then gives access to data and its copies. At the very least separate backup credentials."
  },
  {
    "id": "k-ransom-q29",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-backup"
    ],
    "p": "What does acceptable data loss define?",
    "o": [
      "The minimum backup frequency",
      "The ransom amount one would accept",
      "The longest acceptable restart delay",
      "The number of attackers"
    ],
    "e": "Accepting one hour of loss requires backing up at least hourly.",
    "w": {
      "1": "The ransom is set by the attacker.",
      "2": "That is the recovery time, not the data loss.",
      "3": "You do not choose that."
    }
  },
  {
    "id": "k-ransom-q30",
    "t": "truefalse",
    "d": 1,
    "s": [
      "k-ransom-respond",
      "k-ransom-chain"
    ],
    "p": "A data theft may create notification duties even if files are restored.",
    "v": true,
    "e": "Restoration does not remove the copy held by the attacker. Warn the data owners without delay."
  },
  {
    "id": "k-ransom-q31",
    "t": "short",
    "d": 1,
    "s": [
      "k-ransom-backup"
    ],
    "p": "Which adjective describes a backup nobody can modify before a set date?",
    "a": [
      "immutable"
    ],
    "e": "Immutability protects the copy even from a compromised administrator account."
  },
  {
    "id": "k-ransom-q32",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-prevent",
      "k-ransom-respond"
    ],
    "p": "Why print the crisis sheet?",
    "o": [
      "It stays readable if everything is down",
      "Paper encrypts all of its content by itself",
      "The law forbids keeping such files",
      "It replaces backups"
    ],
    "e": "Digital documents may be encrypted along with everything else.",
    "w": {
      "1": "A sheet encrypts nothing.",
      "2": "No such law is involved.",
      "3": "It does not hold the data."
    }
  },
  {
    "id": "k-ransom-q33",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-backup",
      "k-ransom-prevent"
    ],
    "p": "How do you choose what to restore first?",
    "o": [
      "By the activities that cannot wait",
      "By the size of the folders only",
      "By the alphabetical order of their names",
      "By server purchase date"
    ],
    "e": "Priorities come from the business, with their technical dependencies.",
    "w": {
      "1": "Size says nothing about urgency.",
      "2": "A name has no bearing on need.",
      "3": "Hardware age does not indicate priority."
    }
  },
  {
    "id": "k-ransom-q34",
    "t": "truefalse",
    "d": 1,
    "s": [
      "k-ransom-backup"
    ],
    "p": "A new business application must be added to the backup plan.",
    "v": true,
    "e": "Otherwise its data exists only once, and the attack can destroy it."
  },
  {
    "id": "k-ransom-q35",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-detect",
      "k-ransom-prevent"
    ],
    "p": "What should be agreed with an IT provider before an incident?",
    "o": [
      "Their role, response times and protected access",
      "The full list of their other customers",
      "The password of their own email account",
      "A promise that no attack will happen"
    ],
    "e": "You then know whom to call, and their access does not become an entry point.",
    "w": {
      "1": "That is not needed for your response.",
      "2": "A password is not shared.",
      "3": "Nobody can guarantee that."
    }
  },
  {
    "id": "k-ransom-q36",
    "t": "short",
    "d": 2,
    "s": [
      "k-ransom-chain"
    ],
    "p": "What is threatening to publish data on top of locking it called? (two words)",
    "a": [
      "double extortion"
    ],
    "e": "Double extortion keeps up pressure even when restoring is possible."
  },
  {
    "id": "k-ransom-q37",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-detect"
    ],
    "p": "Who should examine a disabled-protection alert at 3 in the morning?",
    "o": [
      "A planned on-call person, without delay",
      "Nobody before the week starts again",
      "Whichever user happens to arrive first",
      "The presumed attacker"
    ],
    "e": "Attacks are often launched at night or at weekends, when nobody watches.",
    "w": {
      "1": "Encryption would have ample time to happen.",
      "2": "They have neither the role nor the means.",
      "3": "That is absurd and dangerous."
    }
  },
  {
    "id": "k-ransom-q38",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-respond"
    ],
    "p": "Rebooting all affected machines at random helps understand the attack.",
    "v": false,
    "e": "Memory and volatile traces are lost, and the program may be restarted."
  },
  {
    "id": "k-ransom-q39",
    "t": "single",
    "d": 3,
    "s": [
      "k-ransom-prevent",
      "k-ransom-chain"
    ],
    "p": "A domain admin account is also used to read email. Which stage is made easier?",
    "o": [
      "Privilege escalation, immediately",
      "The complete restoration of the backups",
      "Detection by antivirus",
      "Notification to authorities"
    ],
    "e": "A single click on a trapped message then directly grants the highest rights.",
    "w": {
      "1": "The practice eases no recovery.",
      "2": "It does not improve detection.",
      "3": "It has no effect on filing."
    }
  },
  {
    "id": "k-ransom-q40",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-respond",
      "k-ransom-backup"
    ],
    "p": "Before restoring, what should be checked on the copy?",
    "o": [
      "That it predates the intrusion or is cleaned",
      "That it is the largest of them all",
      "That it was given a short and clear name",
      "That it was recently paid for"
    ],
    "e": "A copy taken after the intruder settled in may reintroduce them.",
    "w": {
      "1": "Size does not prove cleanliness.",
      "2": "A name says nothing about content.",
      "3": "Payment guarantees nothing."
    }
  },
  {
    "id": "k-ransom-q41",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-prevent",
      "k-ransom-detect"
    ],
    "p": "Training staff to report replaces the second authentication factor.",
    "v": false,
    "e": "Training and the second factor complement each other: no single measure is enough."
  }
];
