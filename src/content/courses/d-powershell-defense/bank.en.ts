import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "d-ps-q1",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-pipeline"
    ],
    "p": "What does the PowerShell pipeline pass along?",
    "o": [
      "Objects with their properties",
      "Only lines of plain text to be cut up",
      "Files copied to disk",
      "Pictures of the current screen"
    ],
    "e": "The next command reads properties directly, with no text cutting.",
    "w": {
      "1": "That is the model of other shells.",
      "2": "Nothing is written to disk.",
      "3": "No capture takes place."
    }
  },
  {
    "id": "d-ps-q2",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-pipeline"
    ],
    "p": "Which command shows an object’s properties?",
    "o": [
      "Get-Member",
      "Get-Command",
      "Get-History",
      "Get-Location"
    ],
    "e": "Get-Member lists the properties and methods of received objects.",
    "w": {
      "1": "It searches for commands.",
      "2": "It recalls typed commands.",
      "3": "It gives the current folder."
    }
  },
  {
    "id": "d-ps-q3",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-pipeline"
    ],
    "p": "Which expression keeps only running services?",
    "o": [
      "Where-Object Status -eq 'Running'",
      "Sort-Object Status -Descending",
      "Select-Object -First Running",
      "Get-Member -Name Running -All"
    ],
    "e": "Where-Object filters by a property value. The other objects are discarded.",
    "w": {
      "1": "It sorts without removing anything.",
      "2": "First expects a number.",
      "3": "It inspects structure, not values."
    }
  },
  {
    "id": "d-ps-q4",
    "t": "truefalse",
    "d": 1,
    "s": [
      "d-ps-pipeline"
    ],
    "p": "Cmdlets generally follow the verb-noun form.",
    "v": true,
    "e": "This convention helps guess and find commands. Get-Process and Stop-Service are examples."
  },
  {
    "id": "d-ps-q5",
    "t": "short",
    "d": 1,
    "s": [
      "d-ps-pipeline"
    ],
    "p": "Which command shows help for another command?",
    "a": [
      "Get-Help"
    ],
    "e": "Get-Help explains the syntax and gives examples. Add -Examples to see concrete cases."
  },
  {
    "id": "d-ps-q6",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "Why use -FilterHashtable with Get-WinEvent?",
    "o": [
      "Filtering happens at the source, faster",
      "It erases the events that have just been read",
      "It enables missing auditing",
      "It avoids the required rights"
    ],
    "e": "Only the useful events are loaded. The gain is clear on a large log.",
    "w": {
      "1": "Reading deletes nothing.",
      "2": "A filter changes no configuration.",
      "3": "Rights are still required."
    }
  },
  {
    "id": "d-ps-q7",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "What is a baseline for?",
    "o": [
      "Spotting what changed since a healthy state",
      "Restoring the files deleted during an attack",
      "Blocking every program it does not know",
      "Encrypting all of the local user accounts"
    ],
    "e": "Without comparison a malicious service looks like the rest. The difference is what needs explaining.",
    "w": {
      "1": "Comparing two records brings back no lost file.",
      "2": "A record prevents nothing.",
      "3": "It encrypts no account."
    }
  },
  {
    "id": "d-ps-q8",
    "t": "multi",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "What should a defensive inventory record? (several answers)",
    "o": [
      "Local administrators",
      "Scheduled tasks",
      "Listening programs",
      "Everyone’s browsing history",
      "Personal documents"
    ],
    "k": 3,
    "e": "These three concern rights, persistence and exposure. Record them at a regular frequency.",
    "w": {
      "3": "Intrusive and beyond what an inventory needs.",
      "4": "Their content is not a system inventory."
    }
  },
  {
    "id": "d-ps-q9",
    "t": "short",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "Which cmdlet reads event logs with an efficient filter?",
    "a": [
      "Get-WinEvent"
    ],
    "e": "Get-WinEvent advantageously replaces older log reading commands."
  },
  {
    "id": "d-ps-q10",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "Reading the Security log generally requires elevated rights.",
    "v": true,
    "e": "This log holds sensitive information about logons. Start the console with suitable rights."
  },
  {
    "id": "d-ps-q11",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-policy"
    ],
    "p": "Is the execution policy a security boundary?",
    "o": [
      "No, it mainly avoids accidental execution",
      "Yes, no script can ever get past it at all",
      "Yes, it encrypts every script",
      "No, it does strictly nothing"
    ],
    "e": "Microsoft itself states a user can bypass it. It remains useful against mistakes.",
    "w": {
      "1": "Bypasses are known and documented.",
      "2": "No encryption is involved.",
      "3": "It does stop accidental runs."
    }
  },
  {
    "id": "d-ps-q12",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-policy"
    ],
    "p": "What does the RemoteSigned value require?",
    "o": [
      "A signature for downloaded scripts",
      "A signature for none of the scripts at all",
      "A ban on every script",
      "A password on every line"
    ],
    "e": "Local scripts may run without a signature. An unsigned downloaded script is refused.",
    "w": {
      "1": "That is Unrestricted or Bypass behaviour.",
      "2": "That is the Restricted value.",
      "3": "No value does that."
    }
  },
  {
    "id": "d-ps-q13",
    "t": "single",
    "d": 3,
    "s": [
      "d-ps-policy"
    ],
    "p": "How do you really restrict what PowerShell can do on a computer?",
    "o": [
      "Through application control",
      "Through execution policy alone",
      "By renaming powershell.exe",
      "By removing the menu shortcut"
    ],
    "e": "App Control or AppLocker decide what may run and enforce constrained language.",
    "w": {
      "1": "It is easily bypassed.",
      "2": "The engine remains reachable otherwise.",
      "3": "The program can still be run otherwise."
    }
  },
  {
    "id": "d-ps-q14",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-policy"
    ],
    "p": "A valid signature proves a script is harmless.",
    "v": false,
    "e": "It proves publisher and integrity, not intent or quality. A trusted publisher can make mistakes too."
  },
  {
    "id": "d-ps-q15",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-logging"
    ],
    "p": "What does script block logging record?",
    "o": [
      "The code actually executed",
      "Only the names of the scripts started",
      "Pictures of open windows",
      "The list of updates"
    ],
    "e": "Even encoded code appears once decoded for execution. The related event has the number 4104.",
    "w": {
      "1": "It records the code itself, not just its name.",
      "2": "No screen capture.",
      "3": "Updates have their own log."
    }
  },
  {
    "id": "d-ps-q16",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-logging"
    ],
    "p": "Why protect PowerShell logs?",
    "o": [
      "They may contain typed secrets",
      "Anyone can edit them by default",
      "They delete the files read",
      "They disable antivirus"
    ],
    "e": "A password passed in clear in a command appears there. Restrict who is allowed to read them.",
    "w": {
      "1": "The event log restricts who can write to it.",
      "2": "Logging deletes nothing.",
      "3": "It does not touch protection."
    }
  },
  {
    "id": "d-ps-q17",
    "t": "single",
    "d": 3,
    "s": [
      "d-ps-logging"
    ],
    "p": "Why disable PowerShell 2.0 where it exists?",
    "o": [
      "It escapes the newer logging",
      "It is merely much slower to start up",
      "It prevents updates",
      "It replaces the firewall"
    ],
    "e": "An attacker can request it to avoid protections added later.",
    "w": {
      "1": "Slowness is not the issue.",
      "2": "Updates do not depend on it.",
      "3": "This old engine filters no traffic between machines."
    }
  },
  {
    "id": "d-ps-q18",
    "t": "multi",
    "d": 2,
    "s": [
      "d-ps-logging"
    ],
    "p": "Which behaviours deserve a check? (several answers)",
    "o": [
      "An encoded command",
      "A launch from a document",
      "A download executed at once",
      "Displaying the date",
      "Asking help for a command"
    ],
    "k": 3,
    "e": "These forms are frequent in abuse, though legitimate tools use them too.",
    "w": {
      "3": "An ordinary, riskless action.",
      "4": "Reading help is normal."
    }
  },
  {
    "id": "d-ps-q19",
    "t": "short",
    "d": 3,
    "s": [
      "d-ps-logging"
    ],
    "p": "Which acronym names the interface letting antivirus inspect a script as it runs?",
    "a": [
      "AMSI"
    ],
    "e": "AMSI, the Antimalware Scan Interface, sees content when it is about to run."
  },
  {
    "id": "d-ps-q20",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-safe"
    ],
    "p": "What does the -WhatIf parameter do?",
    "o": [
      "It shows the effect without applying it",
      "It asks for an administrator password before going on",
      "It undoes the last command",
      "It encrypts the output"
    ],
    "e": "You check the target before a change. Not every command supports it, so check.",
    "w": {
      "1": "No input is requested.",
      "2": "There is no undo.",
      "3": "Output stays readable."
    }
  },
  {
    "id": "d-ps-q21",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-safe"
    ],
    "p": "Where should the password needed by a scheduled script go?",
    "o": [
      "In a vault, never in the script",
      "In clear text, at the very top of the script",
      "In a hidden comment",
      "In the file name"
    ],
    "e": "A secret written in code is read by anyone reading the file and its copies.",
    "w": {
      "1": "It would be exposed to all readers.",
      "2": "A comment is not hidden.",
      "3": "A name is visible everywhere."
    }
  },
  {
    "id": "d-ps-q22",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-safe"
    ],
    "p": "What does JEA provide?",
    "o": [
      "A list of commands allowed to a role",
      "Full rights for the whole support team",
      "Clearing the logs afterwards",
      "A second antivirus product to install"
    ],
    "e": "The person performs their task without becoming an administrator. Commands that are not listed are refused.",
    "w": {
      "1": "That is the opposite of its goal.",
      "2": "Transcription remains possible.",
      "3": "JEA restricts rights but looks for no malicious program."
    }
  },
  {
    "id": "d-ps-q23",
    "t": "truefalse",
    "d": 1,
    "s": [
      "d-ps-safe"
    ],
    "p": "Running a downloaded script in one go is good practice.",
    "v": false,
    "e": "Nothing can be checked: download it, read it, then decide. Also read what the script downloads next."
  },
  {
    "id": "d-ps-q24",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "p": "Why protect the folder holding an exported inventory?",
    "o": [
      "It describes what an attacker wants to know",
      "It changes the services shown in the list",
      "It always holds the programs’ source code",
      "It stops the updates from installing"
    ],
    "e": "Accounts, services and listeners form a map of the system. Treat it as a sensitive document.",
    "w": {
      "1": "A CSV file changes nothing.",
      "2": "It holds no code.",
      "3": "Its presence prevents nothing."
    }
  },
  {
    "id": "d-ps-q25",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "Which cmdlet runs a command on several remote machines?",
    "o": [
      "Invoke-Command",
      "Invoke-Item",
      "Start-Process -Wait",
      "Get-Item"
    ],
    "e": "Invoke-Command returns objects stating their source machine. The name is in the PSComputerName property.",
    "w": {
      "1": "It opens an item with its program.",
      "2": "It starts a program.",
      "3": "It reads an item."
    }
  },
  {
    "id": "d-ps-q26",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-safe",
      "d-ps-logging"
    ],
    "p": "Remote management should be limited to administration workstations and logged.",
    "v": true,
    "e": "This channel also serves an intruder’s lateral movement. Review those logs regularly and alert on anything unusual."
  },
  {
    "id": "d-ps-q27",
    "t": "open",
    "d": 2,
    "s": [
      "d-ps-logging",
      "d-ps-policy"
    ],
    "p": "You are asked to “block PowerShell”. What do you answer?",
    "m": "It serves administration and blocking it through execution policy alone protects nothing. Propose application control and constrained language, block logging and transcription, disabling version 2.0, JEA delegation.",
    "c": [
      "Dismisses execution policy as protection",
      "Proposes restriction and logging",
      "Preserves legitimate uses"
    ],
    "e": "The right answer limits and reveals instead of promising an illusory block."
  },
  {
    "id": "d-ps-q28",
    "t": "open",
    "d": 3,
    "s": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "p": "Design a script that disables inactive accounts without causing accidents.",
    "m": "List first, exclude service and emergency accounts, offer -WhatIf, have the list approved, disable rather than delete, log and plan a rollback.",
    "c": [
      "Simulation and approval before acting",
      "Exclusions of special accounts",
      "Reversible, recorded action"
    ],
    "e": "A script acts fast and on everything: safeguards must precede the first run."
  },
  {
    "id": "d-ps-q29",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-pipeline",
      "d-ps-inventory"
    ],
    "p": "What does “Sort-Object CPU -Descending | Select-Object -First 5” do?",
    "o": [
      "Keeps the five most consuming processes",
      "Stops the first five processes in the list",
      "Deletes idle processes",
      "Creates five new processes"
    ],
    "e": "Sorting then taking the first ones only reads and displays. No change is made to the system at all.",
    "w": {
      "1": "No stop command is present.",
      "2": "Nothing is deleted.",
      "3": "No program is launched."
    }
  },
  {
    "id": "d-ps-q30",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-logging"
    ],
    "p": "An encoded command stays invisible even with script block logging.",
    "v": false,
    "e": "The code is recorded as it executes, hence after decoding. Turn this setting on for every computer and server concerned."
  },
  {
    "id": "d-ps-q31",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-policy",
      "d-ps-safe"
    ],
    "p": "You find an unsigned script received by email. What do you do?",
    "o": [
      "Do not run it, report it and examine it in isolation",
      "Set the policy to Bypass in order to try it out",
      "Run it as administrator to see what it does",
      "Forward it to the whole team for their opinion"
    ],
    "e": "A script received without verification is a classic phishing risk.",
    "w": {
      "1": "That would remove the only restraint.",
      "2": "The damage would be maximal.",
      "3": "The risk would spread."
    }
  },
  {
    "id": "d-ps-q32",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "A log query returns nothing. Which conclusion is prudent?",
    "o": [
      "Check rights, auditing and log size",
      "No event of that kind ever happened at all",
      "The computer is definitely healthy",
      "The command has erased the traces"
    ],
    "e": "An empty result may come from a collection limit and not from an absence of facts.",
    "w": {
      "1": "The query only sees what is kept.",
      "2": "A single log cannot support that verdict.",
      "3": "Reading does not modify the log."
    }
  },
  {
    "id": "d-ps-q33",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "Unsynchronised clocks can distort the order of a timeline.",
    "v": true,
    "e": "A few minutes of drift are enough to swap cause and effect between two machines."
  },
  {
    "id": "d-ps-q34",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-safe"
    ],
    "p": "Before disabling a suspicious account during an inquiry, what should be done?",
    "o": [
      "Record the facts and get approval",
      "Delete it at once without noting anything",
      "Send that account a message",
      "Clear the Security log"
    ],
    "e": "The action changes the system and may warn an intruder: document, then decide.",
    "w": {
      "1": "Deletion would lose information.",
      "2": "An intruder would be warned at once.",
      "3": "The evidence of the case would be destroyed."
    }
  },
  {
    "id": "d-ps-q35",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "p": "How does a change register help with an unknown service?",
    "o": [
      "Saying whether it was planned and by whom",
      "Stopping the service automatically",
      "Encrypting the service’s program",
      "Replacing all of the system’s logs"
    ],
    "e": "It avoids treating an operations tool installed on request as an attack.",
    "w": {
      "1": "A document does not act on the system.",
      "2": "No encryption is involved here.",
      "3": "Logs remain necessary."
    }
  },
  {
    "id": "d-ps-q36",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-logging"
    ],
    "p": "Shipping logs to a central server helps preserve them.",
    "v": true,
    "e": "An intruder cleaning the machine does not necessarily reach the remote copy."
  },
  {
    "id": "d-ps-q37",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-pipeline",
      "d-ps-safe"
    ],
    "p": "Why keep investigation scripts under version control?",
    "o": [
      "Knowing which version produced a record",
      "Running them with no rights at all",
      "Hiding their content from the rest of the team",
      "Avoiding any review by a colleague"
    ],
    "e": "A history makes results explainable and lets the whole team share fixes.",
    "w": {
      "1": "Rights depend on the account used.",
      "2": "A repository makes reading easier instead.",
      "3": "Review is precisely one of the benefits."
    }
  },
  {
    "id": "d-ps-q38",
    "t": "short",
    "d": 2,
    "s": [
      "d-ps-policy"
    ],
    "p": "Which language mode can application control impose on PowerShell? (one adjective)",
    "a": [
      "constrained"
    ],
    "e": "Constrained language mode limits access to the most powerful features."
  },
  {
    "id": "d-ps-q39",
    "t": "single",
    "d": 3,
    "s": [
      "d-ps-logging",
      "d-ps-safe"
    ],
    "p": "Transcription is on but its folder is writable by everyone. What is the issue?",
    "o": [
      "Records can be read or tampered with",
      "Transcription becomes much faster",
      "Scripts can no longer start at all",
      "Signing becomes mandatory"
    ],
    "e": "Restrict reading and writing, otherwise the record protects neither secrets nor evidence.",
    "w": {
      "1": "Permissions do not affect speed.",
      "2": "Execution is unaffected.",
      "3": "No policy is changed."
    }
  },
  {
    "id": "d-ps-q40",
    "t": "multi",
    "d": 2,
    "s": [
      "d-ps-safe"
    ],
    "p": "Which precautions for a script that changes machines? (several answers)",
    "o": [
      "A prior dry run",
      "A review by a colleague",
      "A trial on a test machine",
      "A password written inside",
      "Errors always hidden"
    ],
    "k": 3,
    "e": "These steps find mistakes before they reach the whole fleet.",
    "w": {
      "3": "The secret would be exposed to all.",
      "4": "Failures would go unnoticed."
    }
  }
];
