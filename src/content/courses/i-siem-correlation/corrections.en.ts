// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "i-siem-correlation",
  questions: {
    "i-siem-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "Feared scenarios point to the useful events; volume alone detects nothing.",
      "whyWrong": {
        "d": "Volume guarantees no usefulness.",
        "a": "Ease of parsing does not say what will be seen.",
        "c": "Cost constrains but does not choose."
      }
    },
    "i-siem-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Authentication failures and successes appear there with account and source address.",
      "whyWrong": {
        "a": "They do not see VPN connections.",
        "d": "Temperature says nothing about the accounts being tried.",
        "b": "A purchase catalogue records no sign-in at all."
      }
    },
    "i-siem-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Some audit categories are disabled by default: check on the source."
    },
    "i-siem-q4": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "They show what is read and what leaves the network. Cross them to know who read and then sent what.",
      "whyWrong": {
        "a": "It traces no transfer.",
        "e": "It contains no events."
      }
    },
    "i-siem-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "It gathers events from many sources, makes them searchable and alerts.",
      "whyWrong": {
        "b": "An antivirus protects a device, it does not centralise.",
        "c": "It does not provide encryption.",
        "a": "A SIEM is a whole service, far more than a file type."
      }
    },
    "i-siem-q6": {
      "type": "single",
      "correct": "a",
      "explanation": "A source’s worth is what it lets you detect against the chosen risks.",
      "whyWrong": {
        "d": "The vendor’s age says nothing about what you will see.",
        "c": "Verbosity is not a quality.",
        "b": "An arbitrary criterion."
      }
    },
    "i-siem-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "A common field allows one search across different products. Without it you would need one query per product.",
      "whyWrong": {
        "b": "Retention handles age.",
        "c": "Encryption is another measure.",
        "d": "Synchronisation is NTP’s job."
      }
    },
    "i-siem-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "Field extraction depends on the exact format; a change breaks it with no visible error.",
      "whyWrong": {
        "c": "Events are still arriving.",
        "a": "It does not erase fields on arrival.",
        "d": "Time does not empty an address field."
      }
    },
    "i-siem-q9": {
      "type": "short",
      "accepted": [
        "parsing"
      ],
      "explanation": "Parsing splits the line into named fields. It is also simply called log analysis."
    },
    "i-siem-q10": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Mistyped input, tokens, addresses and names appear there: access and retention must be controlled."
    },
    "i-siem-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "What is never stored cannot leak. Late masking leaves an exposed copy behind.",
      "whyWrong": {
        "b": "The data would stay recorded in clear.",
        "a": "Exposure would have lasted years.",
        "c": "Storage would still hold the token."
      }
    },
    "i-siem-q12": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "e"
      ],
      "explanation": "Collecting, normalising and indexing make the event searchable.",
      "whyWrong": {
        "a": "No such operation exists.",
        "d": "A log line is not powered on."
      }
    },
    "i-siem-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "A few minutes of drift can swap cause and effect. The incident timeline depends entirely on it.",
      "whyWrong": {
        "b": "Size does not depend on time.",
        "a": "Synchronisation encrypts nothing.",
        "d": "Alerts are still stored."
      }
    },
    "i-siem-q14": {
      "type": "short",
      "accepted": [
        "NTP"
      ],
      "explanation": "NTP, the Network Time Protocol, aligns clocks to a common reference."
    },
    "i-siem-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "UTC avoids time zone and daylight saving ambiguities. Local display remains possible when reading.",
      "whyWrong": {
        "b": "Without a zone, comparisons are wrong.",
        "c": "It changes with the person.",
        "a": "The order of events would be lost."
      }
    },
    "i-siem-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "Depending on which time is used, late events fall outside the evaluated window.",
      "whyWrong": {
        "b": "Nothing duplicates them.",
        "d": "Delay degrades detection.",
        "a": "A rule does not rewrite data."
      }
    },
    "i-siem-q17": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Failure or deliberate disabling: either way you no longer see anything."
    },
    "i-siem-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "A rise signals an unknown or changed format. Track it source by source after each update.",
      "whyWrong": {
        "d": "The window count depends on the analyst, not the data.",
        "a": "It does not concern log parsing.",
        "c": "It depends on the rules, not on line parsing."
      }
    },
    "i-siem-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "It counts events over a period and fires when exceeded. Threshold and window are tuned to normal activity.",
      "whyWrong": {
        "b": "A detection rule does not filter traffic.",
        "c": "Events are kept.",
        "d": "It does not act on accounts."
      }
    },
    "i-siem-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Events linked by a common field and a time window tell a scenario.",
      "whyWrong": {
        "c": "That concerns storage.",
        "d": "That is identity management.",
        "b": "That is maintenance."
      }
    },
    "i-siem-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "Each account has a single failure: only grouping by source reveals the pattern.",
      "whyWrong": {
        "a": "No account crosses the threshold.",
        "d": "A backup happens afterwards and sees no attempt.",
        "b": "Attempts are not files."
      }
    },
    "i-siem-q22": {
      "type": "short",
      "accepted": [
        "Sigma"
      ],
      "explanation": "Sigma rules are converted into each tool’s query language. One rule can thus serve several teams."
    },
    "i-siem-q23": {
      "type": "truefalse",
      "correct": true,
      "explanation": "This measures false positives before going live. Keep those cases to replay them after each change."
    },
    "i-siem-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "A shared key and a time window are the two pillars of correlation.",
      "whyWrong": {
        "d": "Two unconnected facts may share it.",
        "c": "Size does not identify an actor."
      }
    },
    "i-siem-q25": {
      "type": "single",
      "correct": "d",
      "explanation": "The rule reacted to legitimate activity. It costs analyst time every time it happens.",
      "whyWrong": {
        "c": "That is a false negative.",
        "a": "That is a collection problem.",
        "b": "That is a configuration weakness."
      }
    },
    "i-siem-q26": {
      "type": "single",
      "correct": "b",
      "explanation": "Exclude that precise case without losing detection elsewhere.",
      "whyWrong": {
        "d": "Detection would vanish entirely.",
        "a": "The blind spot would be huge.",
        "c": "Evidence would be destroyed too."
      }
    },
    "i-siem-q27": {
      "type": "single",
      "correct": "a",
      "explanation": "The analyst must understand and act without rebuilding context from scratch.",
      "whyWrong": {
        "d": "Everything would need searching.",
        "c": "Time alone says nothing.",
        "b": "That does not help handle this case."
      }
    },
    "i-siem-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "An unmanageable volume leads to ignoring alerts, including real ones."
    },
    "i-siem-q29": {
      "type": "single",
      "correct": "c",
      "explanation": "The potential impact of a privileged account is far higher. Priority combines likelihood and severity.",
      "whyWrong": {
        "a": "Age alone ignores risk.",
        "d": "It is the more serious one.",
        "b": "They concern different targets."
      }
    },
    "i-siem-q30": {
      "type": "multi",
      "correct": [
        "b",
        "d",
        "e"
      ],
      "explanation": "These indicators show load, accuracy and responsiveness. Follow how they change from month to month.",
      "whyWrong": {
        "c": "More rules is no sign of quality.",
        "a": "Volume does not judge a rule’s accuracy."
      }
    },
    "i-siem-q31": {
      "type": "open",
      "model": "Correlate a series of failures then a success, or a login from an unusual context followed by a rights change; also count distinct accounts per source. Refine with narrow dated exceptions and test with positive and negative cases.",
      "criteria": [
        "Links at least two events by key and window",
        "Handles spraying or context",
        "Proposes narrow exceptions and tests"
      ],
      "explanation": "A good detection combines a pattern, context and a verification method."
    },
    "i-siem-q32": {
      "type": "open",
      "model": "Keep a list of expected sources with their frequency, alert on silence and delay, track parsing failures and replay test events that must trigger rules.",
      "criteria": [
        "Inventory and silence detection",
        "Checks parsing and time",
        "End-to-end rule testing"
      ],
      "explanation": "A detection platform degrades silently: it needs monitoring too."
    },
    "i-siem-q33": {
      "type": "single",
      "correct": "b",
      "explanation": "A rule changed without a trace may stop detecting without anyone knowing.",
      "whyWrong": {
        "a": "No effect on the network.",
        "c": "Synchronisation is still needed.",
        "d": "Retention is managed separately."
      }
    },
    "i-siem-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "An attacker stealing that account will use it elsewhere: only the narrow exception reveals it."
    },
    "i-siem-q35": {
      "type": "single",
      "correct": "d",
      "explanation": "Automatic continuous forwarding enables fast detection. The transport should also be protected on the way.",
      "whyWrong": {
        "b": "The delay would make detection useless.",
        "a": "The information would lose its structure.",
        "c": "Neither fast nor reliable at scale."
      }
    },
    "i-siem-q36": {
      "type": "single",
      "correct": "c",
      "explanation": "Triage leads to closing, watching or triggering the incident procedure, with a written reason.",
      "whyWrong": {
        "a": "Name order helps no decision.",
        "d": "Facts would be lost without being examined.",
        "b": "Language does not change severity."
      }
    },
    "i-siem-q37": {
      "type": "single",
      "correct": "a",
      "explanation": "A recurring legitimate reason belongs in the rule, limited to the host and time slot concerned.",
      "whyWrong": {
        "c": "Wasted time would pile up endlessly.",
        "d": "You would go blind to everything else.",
        "b": "A real scan would go unnoticed."
      }
    },
    "i-siem-q38": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Without a written reason the same check is redone and the rule cannot be improved."
    },
    "i-siem-q39": {
      "type": "single",
      "correct": "d",
      "explanation": "Retention is chosen with the time it takes to discover an intrusion in mind.",
      "whyWrong": {
        "a": "Retention does nothing to the attacker.",
        "b": "Data deleted with no archive is lost.",
        "c": "Less data does not make anything more accurate."
      }
    },
    "i-siem-q40": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Storage costs money and personal data stays exposed: the duration must be justified."
    },
    "i-siem-q41": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "e"
      ],
      "explanation": "These elements say whether the activity is expected and what the target is worth.",
      "whyWrong": {
        "a": "It does not help judge this alert.",
        "d": "It says nothing about the targeted asset."
      }
    },
    "i-siem-q42": {
      "type": "single",
      "correct": "b",
      "explanation": "A badly extracted field can point at the wrong account: the raw line settles it.",
      "whyWrong": {
        "d": "No signature is needed to verify.",
        "c": "Viewing does not delete the alert.",
        "a": "Reading a log changes no clock."
      }
    }
  },
};
