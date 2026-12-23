import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "i-siem-q1",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-sources"
    ],
    "p": "Where do you start when choosing which logs to collect?",
    "o": [
      "From the scenarios you want to detect",
      "From the largest source on the whole network",
      "By the formats easiest to read",
      "From the price of available disk"
    ],
    "e": "Feared scenarios point to the useful events; volume alone detects nothing.",
    "w": {
      "1": "Volume guarantees no usefulness.",
      "2": "Ease of parsing does not say what will be seen.",
      "3": "Cost constrains but does not choose."
    }
  },
  {
    "id": "i-siem-q2",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-sources"
    ],
    "p": "Which source best shows password guessing against remote access?",
    "o": [
      "The VPN authentication logs",
      "The access logs of the public website",
      "The server room temperature",
      "The catalogue of purchased software"
    ],
    "e": "Authentication failures and successes appear there with account and source address.",
    "w": {
      "1": "They do not see VPN connections.",
      "2": "Temperature says nothing about the accounts being tried.",
      "3": "A purchase catalogue records no sign-in at all."
    }
  },
  {
    "id": "i-siem-q3",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-siem-sources"
    ],
    "p": "A rule may stay silent because the expected event is never logged.",
    "v": true,
    "e": "Some audit categories are disabled by default: check on the source."
  },
  {
    "id": "i-siem-q4",
    "t": "multi",
    "d": 2,
    "s": [
      "i-siem-sources"
    ],
    "p": "Which sources help spot a data leak? (several answers)",
    "o": [
      "Proxy logs",
      "DNS queries",
      "File share accesses",
      "The holiday list",
      "The office floor plan"
    ],
    "k": 3,
    "e": "They show what is read and what leaves the network. Cross them to know who read and then sent what.",
    "w": {
      "3": "It traces no transfer.",
      "4": "It contains no events."
    }
  },
  {
    "id": "i-siem-q5",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-sources"
    ],
    "p": "What is a SIEM in everyday use?",
    "o": [
      "A platform centralising and analysing events",
      "An antivirus installed separately on each phone",
      "A disk encryption protocol",
      "A backup file format"
    ],
    "e": "It gathers events from many sources, makes them searchable and alerts.",
    "w": {
      "1": "An antivirus protects a device, it does not centralise.",
      "2": "It does not provide encryption.",
      "3": "A SIEM is a whole service, far more than a file type."
    }
  },
  {
    "id": "i-siem-q6",
    "t": "single",
    "d": 3,
    "s": [
      "i-siem-sources",
      "i-siem-rules"
    ],
    "p": "Budget forces a choice between two sources. Which criterion is most relevant?",
    "o": [
      "The priority scenarios it makes visible",
      "How long the vendor selling the product has existed",
      "The length of the lines produced",
      "Alphabetical order of names"
    ],
    "e": "A source’s worth is what it lets you detect against the chosen risks.",
    "w": {
      "1": "The vendor’s age says nothing about what you will see.",
      "2": "Verbosity is not a quality.",
      "3": "An arbitrary criterion."
    }
  },
  {
    "id": "i-siem-q7",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "What is log normalisation for?",
    "o": [
      "Giving the same names to the same information",
      "Deleting at once all the events that are deemed too old",
      "Encrypting the sources’ disks",
      "Speeding up slow clocks"
    ],
    "e": "A common field allows one search across different products. Without it you would need one query per product.",
    "w": {
      "1": "Retention handles age.",
      "2": "Encryption is another measure.",
      "3": "Synchronisation is NTP’s job."
    }
  },
  {
    "id": "i-siem-q8",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "After a firewall update the “source address” field is empty. Likely cause?",
    "o": [
      "The format changed and parsing fails",
      "The attackers have completely stopped all of their activity",
      "The SIEM erased the IP addresses",
      "Daylight saving time was applied"
    ],
    "e": "Field extraction depends on the exact format; a change breaks it with no visible error.",
    "w": {
      "1": "Events are still arriving.",
      "2": "It does not erase fields on arrival.",
      "3": "Time does not empty an address field."
    }
  },
  {
    "id": "i-siem-q9",
    "t": "short",
    "d": 1,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "What is the usual word for extracting fields from a raw line? (ends in …ing)",
    "a": [
      "parsing"
    ],
    "e": "Parsing splits the line into named fields. It is also simply called log analysis."
  },
  {
    "id": "i-siem-q10",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "Centralised logs may contain sensitive data that needs protection.",
    "v": true,
    "e": "Mistyped input, tokens, addresses and names appear there: access and retention must be controlled."
  },
  {
    "id": "i-siem-q11",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "Where should a token appearing in logs preferably be masked?",
    "o": [
      "At the source or at collection",
      "Only on the screen of the analyst viewing it",
      "After ten years of retention",
      "In the annual report only"
    ],
    "e": "What is never stored cannot leak. Late masking leaves an exposed copy behind.",
    "w": {
      "1": "The data would stay recorded in clear.",
      "2": "Exposure would have lasted years.",
      "3": "Storage would still hold the token."
    }
  },
  {
    "id": "i-siem-q12",
    "t": "multi",
    "d": 2,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "Which steps belong to the processing chain? (several answers)",
    "o": [
      "Collection",
      "Normalisation",
      "Indexing",
      "Screen defragmentation",
      "Manually powering on each line"
    ],
    "k": 3,
    "e": "Collecting, normalising and indexing make the event searchable.",
    "w": {
      "3": "No such operation exists.",
      "4": "A log line is not powered on."
    }
  },
  {
    "id": "i-siem-q13",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-health"
    ],
    "p": "Before correlating, what does a common time across all sources bring?",
    "o": [
      "To order events correctly",
      "A reduction of the total size of retained logs",
      "To encrypt communications",
      "To avoid storing alerts"
    ],
    "e": "A few minutes of drift can swap cause and effect. The incident timeline depends entirely on it.",
    "w": {
      "1": "Size does not depend on time.",
      "2": "Synchronisation encrypts nothing.",
      "3": "Alerts are still stored."
    }
  },
  {
    "id": "i-siem-q14",
    "t": "short",
    "d": 1,
    "s": [
      "i-siem-health"
    ],
    "p": "Which protocol synchronises clocks on a network? (acronym)",
    "a": [
      "NTP"
    ],
    "e": "NTP, the Network Time Protocol, aligns clocks to a common reference."
  },
  {
    "id": "i-siem-q15",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-health"
    ],
    "p": "Which time zone is preferable for storing timestamps of distributed sources?",
    "o": [
      "Coordinated universal time, UTC",
      "Each site’s local time, unmarked",
      "The analyst workstation time",
      "No time at all, only the date"
    ],
    "e": "UTC avoids time zone and daylight saving ambiguities. Local display remains possible when reading.",
    "w": {
      "1": "Without a zone, comparisons are wrong.",
      "2": "It changes with the person.",
      "3": "The order of events would be lost."
    }
  },
  {
    "id": "i-siem-q16",
    "t": "single",
    "d": 3,
    "s": [
      "i-siem-health",
      "i-siem-rules"
    ],
    "p": "Events arrive three hours late. What effect on a rule looking at the last ten minutes?",
    "o": [
      "It may never take them into account",
      "It counts them three times in a row",
      "It automatically becomes more accurate",
      "It fixes the timestamp by itself"
    ],
    "e": "Depending on which time is used, late events fall outside the evaluated window.",
    "w": {
      "1": "Nothing duplicates them.",
      "2": "Delay degrades detection.",
      "3": "A rule does not rewrite data."
    }
  },
  {
    "id": "i-siem-q17",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-siem-health"
    ],
    "p": "A critical source that stops sending events deserves an alert.",
    "v": true,
    "e": "Failure or deliberate disabling: either way you no longer see anything."
  },
  {
    "id": "i-siem-q18",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-health"
    ],
    "p": "Which indicator reveals badly interpreted events?",
    "o": [
      "The share of unparsed events",
      "The number of windows open on the analyst workstation",
      "The length of passwords",
      "The total number of alerts raised"
    ],
    "e": "A rise signals an unknown or changed format. Track it source by source after each update.",
    "w": {
      "1": "The window count depends on the analyst, not the data.",
      "2": "It does not concern log parsing.",
      "3": "It depends on the rules, not on line parsing."
    }
  },
  {
    "id": "i-siem-q19",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-rules"
    ],
    "p": "What does a threshold rule do?",
    "o": [
      "It alerts above a count within a window",
      "It permanently blocks all traffic from the source",
      "It erases repeated events",
      "It changes the targeted password"
    ],
    "e": "It counts events over a period and fires when exceeded. Threshold and window are tuned to normal activity.",
    "w": {
      "1": "A detection rule does not filter traffic.",
      "2": "Events are kept.",
      "3": "It does not act on accounts."
    }
  },
  {
    "id": "i-siem-q20",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-rules"
    ],
    "p": "What is a correlation?",
    "o": [
      "Linking several events together",
      "The compression of a log file before archiving it",
      "Removing duplicate accounts",
      "Updating a collection agent"
    ],
    "e": "Events linked by a common field and a time window tell a scenario.",
    "w": {
      "1": "That concerns storage.",
      "2": "That is identity management.",
      "3": "That is maintenance."
    }
  },
  {
    "id": "i-siem-q21",
    "t": "single",
    "d": 3,
    "s": [
      "i-siem-rules"
    ],
    "p": "A source tries one password on 500 accounts. Which rule detects it?",
    "o": [
      "Counting distinct accounts targeted per source",
      "Counting the failures of each account separately",
      "Alerting only after a backup",
      "Watching the size of received files"
    ],
    "e": "Each account has a single failure: only grouping by source reveals the pattern.",
    "w": {
      "1": "No account crosses the threshold.",
      "2": "A backup happens afterwards and sees no attempt.",
      "3": "Attempts are not files."
    }
  },
  {
    "id": "i-siem-q22",
    "t": "short",
    "d": 2,
    "s": [
      "i-siem-rules"
    ],
    "p": "Which open format describes detection rules independently of the product?",
    "a": [
      "Sigma"
    ],
    "e": "Sigma rules are converted into each tool’s query language. One rule can thus serve several teams."
  },
  {
    "id": "i-siem-q23",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-siem-rules"
    ],
    "p": "Testing a rule with events that must not trigger it is useful.",
    "v": true,
    "e": "This measures false positives before going live. Keep those cases to replay them after each change."
  },
  {
    "id": "i-siem-q24",
    "t": "multi",
    "d": 2,
    "s": [
      "i-siem-rules"
    ],
    "p": "What makes it possible to link two events? (several answers)",
    "o": [
      "A common field such as the account",
      "Closeness in time",
      "The same severity level",
      "A file of the same size"
    ],
    "k": 2,
    "e": "A shared key and a time window are the two pillars of correlation.",
    "w": {
      "2": "Two unconnected facts may share it.",
      "3": "Size does not identify an actor."
    }
  },
  {
    "id": "i-siem-q25",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-noise"
    ],
    "p": "What is a false positive?",
    "o": [
      "An alert with no malicious activity",
      "A real attack that triggered no rule at all",
      "A log that arrived late",
      "An account with no password"
    ],
    "e": "The rule reacted to legitimate activity. It costs analyst time every time it happens.",
    "w": {
      "1": "That is a false negative.",
      "2": "That is a collection problem.",
      "3": "That is a configuration weakness."
    }
  },
  {
    "id": "i-siem-q26",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-noise"
    ],
    "p": "How should noise from a nightly backup alert be reduced?",
    "o": [
      "A narrow, dated, justified exception",
      "Switching off the whole rule that fired",
      "Excluding all servers",
      "Deleting night-time logs"
    ],
    "e": "Exclude that precise case without losing detection elsewhere.",
    "w": {
      "1": "Detection would vanish entirely.",
      "2": "The blind spot would be huge.",
      "3": "Evidence would be destroyed too."
    }
  },
  {
    "id": "i-siem-q27",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-noise"
    ],
    "p": "What should an actionable alert contain?",
    "o": [
      "The facts, the target and what to check",
      "A bare error code without any explanation",
      "Only the generation time",
      "The list of all rules"
    ],
    "e": "The analyst must understand and act without rebuilding context from scratch.",
    "w": {
      "1": "Everything would need searching.",
      "2": "Time alone says nothing.",
      "3": "That does not help handle this case."
    }
  },
  {
    "id": "i-siem-q28",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-siem-noise"
    ],
    "p": "The more alerts a platform produces, the better it protects.",
    "v": false,
    "e": "An unmanageable volume leads to ignoring alerts, including real ones."
  },
  {
    "id": "i-siem-q29",
    "t": "single",
    "d": 3,
    "s": [
      "i-siem-noise"
    ],
    "p": "Two identical alerts target a test account and an administrator account. How should they be handled?",
    "o": [
      "Prioritise by the value of the target",
      "Always handle the very oldest alert first",
      "Ignore the administrator one",
      "Merge both unread"
    ],
    "e": "The potential impact of a privileged account is far higher. Priority combines likelihood and severity.",
    "w": {
      "1": "Age alone ignores risk.",
      "2": "It is the more serious one.",
      "3": "They concern different targets."
    }
  },
  {
    "id": "i-siem-q30",
    "t": "multi",
    "d": 2,
    "s": [
      "i-siem-noise"
    ],
    "p": "Which measures track rule quality? (several answers)",
    "o": [
      "Daily alert volume",
      "False positive share per rule",
      "Time to pick up",
      "Number of rules written",
      "Total size of the logs"
    ],
    "k": 3,
    "e": "These indicators show load, accuracy and responsiveness. Follow how they change from month to month.",
    "w": {
      "3": "More rules is no sign of quality.",
      "4": "Volume does not judge a rule’s accuracy."
    }
  },
  {
    "id": "i-siem-q31",
    "t": "open",
    "d": 3,
    "s": [
      "i-siem-rules",
      "i-siem-noise"
    ],
    "p": "Design an account takeover detection from the directory and VPN, then explain how to limit false positives.",
    "m": "Correlate a series of failures then a success, or a login from an unusual context followed by a rights change; also count distinct accounts per source. Refine with narrow dated exceptions and test with positive and negative cases.",
    "c": [
      "Links at least two events by key and window",
      "Handles spraying or context",
      "Proposes narrow exceptions and tests"
    ],
    "e": "A good detection combines a pattern, context and a verification method."
  },
  {
    "id": "i-siem-q32",
    "t": "open",
    "d": 2,
    "s": [
      "i-siem-health",
      "i-siem-sources"
    ],
    "p": "How do you regularly check that the SIEM still sees what it is supposed to?",
    "m": "Keep a list of expected sources with their frequency, alert on silence and delay, track parsing failures and replay test events that must trigger rules.",
    "c": [
      "Inventory and silence detection",
      "Checks parsing and time",
      "End-to-end rule testing"
    ],
    "e": "A detection platform degrades silently: it needs monitoring too."
  },
  {
    "id": "i-siem-q33",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-rules",
      "i-siem-health"
    ],
    "p": "Why version detection rules?",
    "o": [
      "To know who changed what and roll back",
      "To increase the overall speed of the network",
      "To avoid synchronising time",
      "To delete old logs"
    ],
    "e": "A rule changed without a trace may stop detecting without anyone knowing.",
    "w": {
      "1": "No effect on the network.",
      "2": "Synchronisation is still needed.",
      "3": "Retention is managed separately."
    }
  },
  {
    "id": "i-siem-q34",
    "t": "truefalse",
    "d": 3,
    "s": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "p": "Excluding a service account entirely from a rule is better than an exception limited to its server.",
    "v": false,
    "e": "An attacker stealing that account will use it elsewhere: only the narrow exception reveals it."
  },
  {
    "id": "i-siem-q35",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "How does a server often forward its logs to the platform?",
    "o": [
      "Through an agent or network forwarding",
      "By a monthly email written entirely by hand",
      "By printing then scanning",
      "Only by a daily USB stick"
    ],
    "e": "Automatic continuous forwarding enables fast detection. The transport should also be protected on the way.",
    "w": {
      "1": "The delay would make detection useless.",
      "2": "The information would lose its structure.",
      "3": "Neither fast nor reliable at scale."
    }
  },
  {
    "id": "i-siem-q36",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-noise"
    ],
    "p": "What is alert triage?",
    "o": [
      "A first assessment to decide what comes next",
      "Sorting the alerts in alphabetical order",
      "Automatically deleting old alerts",
      "Translating the logs into another language"
    ],
    "e": "Triage leads to closing, watching or triggering the incident procedure, with a written reason.",
    "w": {
      "1": "Name order helps no decision.",
      "2": "Facts would be lost without being examined.",
      "3": "Language does not change severity."
    }
  },
  {
    "id": "i-siem-q37",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "p": "The same inventory tool is reported every day as a scan. What should be done?",
    "o": [
      "Adjust the rule with a precise exception",
      "Close this alert by hand every time, forever",
      "Stop collecting network logs",
      "Ignore all scans from now on"
    ],
    "e": "A recurring legitimate reason belongs in the rule, limited to the host and time slot concerned.",
    "w": {
      "1": "Wasted time would pile up endlessly.",
      "2": "You would go blind to everything else.",
      "3": "A real scan would go unnoticed."
    }
  },
  {
    "id": "i-siem-q38",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-siem-noise"
    ],
    "p": "Closing an alert without recording why makes the next colleague’s work easier.",
    "v": false,
    "e": "Without a written reason the same check is redone and the rule cannot be improved."
  },
  {
    "id": "i-siem-q39",
    "t": "single",
    "d": 3,
    "s": [
      "i-siem-health",
      "i-siem-sources"
    ],
    "p": "An intrusion that began four months ago is discovered. Logs are kept one month. Consequence?",
    "o": [
      "The entry point can no longer be reconstructed",
      "The intrusion is automatically stopped",
      "Old logs come back on request",
      "Correlation becomes more accurate than before"
    ],
    "e": "Retention is chosen with the time it takes to discover an intrusion in mind.",
    "w": {
      "1": "Retention does nothing to the attacker.",
      "2": "Data deleted with no archive is lost.",
      "3": "Less data does not make anything more accurate."
    }
  },
  {
    "id": "i-siem-q40",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-siem-pipeline",
      "i-siem-sources"
    ],
    "p": "Keeping all logs with no limit is the safest and cheapest solution.",
    "v": false,
    "e": "Storage costs money and personal data stays exposed: the duration must be justified."
  },
  {
    "id": "i-siem-q41",
    "t": "multi",
    "d": 2,
    "s": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "p": "Which context helps triage an alert? (several answers)",
    "o": [
      "The role of the account concerned",
      "Maintenance planned that day",
      "Recent alerts on the target",
      "The version of the collection product",
      "The total number of active rules"
    ],
    "k": 3,
    "e": "These elements say whether the activity is expected and what the target is worth.",
    "w": {
      "3": "It does not help judge this alert.",
      "4": "It says nothing about the targeted asset."
    }
  },
  {
    "id": "i-siem-q42",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-pipeline",
      "i-siem-health"
    ],
    "p": "Why go back to the original logs during triage?",
    "o": [
      "Automatic parsing may have distorted the facts",
      "Rules require a signed printed copy",
      "The platform erases the alert once read",
      "It resets the clocks of the sources"
    ],
    "e": "A badly extracted field can point at the wrong account: the raw line settles it.",
    "w": {
      "1": "No signature is needed to verify.",
      "2": "Viewing does not delete the alert.",
      "3": "Reading a log changes no clock."
    }
  }
];
