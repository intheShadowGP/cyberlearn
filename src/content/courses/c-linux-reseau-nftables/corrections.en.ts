// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "c-linux-reseau-nftables",
  questions: {
    "c-nft-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "ss displays sockets; the options select TCP, UDP, listening, process and numeric output.",
      "whyWrong": {
        "c": "That lists configuration files.",
        "a": "That measures used disk space.",
        "b": "That only tests local reachability."
      }
    },
    "c-nft-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "The loopback address is not routed outside the machine. You must go through the machine to reach it.",
      "whyWrong": {
        "b": "The local network cannot reach loopback.",
        "c": "The Internet has no direct access to it.",
        "d": "The router is an outside host like any other."
      }
    },
    "c-nft-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A service that is not running cannot be exposed by a later rule mistake."
    },
    "c-nft-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Rules only express identified communication needs. It also serves as a reference during reviews.",
      "whyWrong": {
        "b": "Hardware says nothing about needs.",
        "a": "Installed software does not require an open flow.",
        "d": "Cost neither opens nor closes a flow."
      }
    },
    "c-nft-q5": {
      "type": "multi",
      "correct": [
        "a",
        "c"
      ],
      "explanation": "0.0.0.0 and [::] mean all IPv4 and IPv6 addresses; the other two are loopback.",
      "whyWrong": {
        "b": "That is IPv4 loopback.",
        "d": "That is IPv6 loopback."
      }
    },
    "c-nft-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "The organisation is table, then chains, then rules. This hierarchy is visible in the rule listing.",
      "whyWrong": {
        "c": "That is hardware or a virtual card.",
        "d": "That is a running program.",
        "a": "That is a record of events."
      }
    },
    "c-nft-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "This avoids leaving IPv6 unfiltered by oversight. A single ruleset is written and maintained.",
      "whyWrong": {
        "d": "Filtering encrypts nothing.",
        "c": "Only written rules apply.",
        "a": "The family does not change hardware."
      }
    },
    "c-nft-q8": {
      "type": "single",
      "correct": "c",
      "explanation": "input handles traffic addressed to the host itself. This is where server exposure is decided.",
      "whyWrong": {
        "b": "It concerns what the machine sends.",
        "d": "It concerns what the machine relays.",
        "a": "It acts on packets on their way out."
      }
    },
    "c-nft-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "The sender receives nothing and waits until timeout. On the client side the connection just seems stuck.",
      "whyWrong": {
        "b": "That is accept combined with logging.",
        "c": "That is how reject behaves.",
        "a": "No verdict does that."
      }
    },
    "c-nft-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "Within a chain, rules are evaluated in order until the first final verdict.",
      "whyWrong": {
        "d": "Precision does not change order.",
        "c": "The set is syntactically valid.",
        "b": "There is no cancellation."
      }
    },
    "c-nft-q11": {
      "type": "short",
      "accepted": [
        "policy",
        "politique"
      ],
      "explanation": "The policy is accept or drop as declared by the chain. A strict policy is declared on the chain."
    },
    "c-nft-q12": {
      "type": "truefalse",
      "correct": true,
      "explanation": "reject returns an ICMP error or a TCP reset depending on the rule."
    },
    "c-nft-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "A forgotten or later installed service stays closed until allowed.",
      "whyWrong": {
        "b": "That is a blocklist, always incomplete.",
        "d": "Size is not a criterion of need.",
        "c": "Time of day does not define need."
      }
    },
    "c-nft-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "Without it, replies to your own requests would be refused by the drop policy.",
      "whyWrong": {
        "d": "New connections have state new.",
        "a": "State tracking encrypts nothing.",
        "c": "The rule accepts, it does not cut."
      }
    },
    "c-nft-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "IPv6 uses ICMPv6 for neighbour discovery; without it there is no communication.",
      "whyWrong": {
        "d": "An open port does not break IPv6.",
        "b": "Loopback does not affect the network.",
        "a": "Handling both is not a fault."
      }
    },
    "c-nft-q16": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Without free egress, downloading and exfiltration become much harder."
    },
    "c-nft-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "dport is the destination port and saddr the source address. Swapping the two fields would open something else.",
      "whyWrong": {
        "c": "daddr filters destination, not origin.",
        "b": "sport is the client-side port, usually random.",
        "a": "SSH uses TCP, not UDP."
      }
    },
    "c-nft-q18": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Everything else is refused by the chain policy. Then add only the needs you listed.",
      "whyWrong": {
        "c": "This cancels default deny.",
        "b": "Invalid packets should be rejected."
      }
    },
    "c-nft-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "Without a rule for SSH or established connections, the session is lost.",
      "whyWrong": {
        "d": "Filtering does not touch storage.",
        "b": "No password is changed.",
        "c": "The clock is not affected."
      }
    },
    "c-nft-q20": {
      "type": "single",
      "correct": "b",
      "explanation": "The -c option requests a check only, useful before any load.",
      "whyWrong": {
        "c": "Nothing is applied or deleted.",
        "a": "No kernel compilation happens.",
        "d": "The command stays local."
      }
    },
    "c-nft-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "The job runs on the machine, independently of your connection.",
      "whyWrong": {
        "a": "A rollback makes nothing permanent.",
        "b": "Logging is not concerned.",
        "d": "It restores the previous state, not accept."
      }
    },
    "c-nft-q22": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The set is replaced entirely or not at all, with no intermediate state."
    },
    "c-nft-q23": {
      "type": "truefalse",
      "correct": false,
      "explanation": "They contradict or overwrite each other; the result becomes unpredictable."
    },
    "c-nft-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "The existing session is accepted by state tracking: it proves nothing about new ones.",
      "whyWrong": {
        "a": "All means of fixing would be lost.",
        "c": "Access could vanish at boot.",
        "b": "The safety net would vanish at the worst time."
      }
    },
    "c-nft-q25": {
      "type": "single",
      "correct": "b",
      "explanation": "Only a real attempt accounts for all active rules and the network.",
      "whyWrong": {
        "d": "Reading misses rules added elsewhere.",
        "c": "The line count proves nothing.",
        "a": "The date does not show what is loaded."
      }
    },
    "c-nft-q26": {
      "type": "single",
      "correct": "a",
      "explanation": "The limit protects storage while keeping a useful sample. A limited sample is enough to see the trend of refusals.",
      "whyWrong": {
        "b": "It changes no verdict.",
        "d": "Logging is allowed.",
        "c": "Counters are independent."
      }
    },
    "c-nft-q27": {
      "type": "short",
      "accepted": [
        "counter"
      ],
      "explanation": "counter shows the number of packets and bytes in the rule listing."
    },
    "c-nft-q28": {
      "type": "single",
      "correct": "d",
      "explanation": "The nft command changes kernel state in memory, which does not survive a reboot.",
      "whyWrong": {
        "b": "A counter only observes.",
        "c": "Priority provides no persistence.",
        "a": "That rule would vanish too."
      }
    },
    "c-nft-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The engine adds its own translation and forwarding rules: test from outside."
    },
    "c-nft-q30": {
      "type": "single",
      "correct": "c",
      "explanation": "They are handled earlier or blocked before the machine: check order and network.",
      "whyWrong": {
        "d": "The counter says nothing about encryption.",
        "a": "Nothing points to the disk.",
        "b": "Zero packets shows it is not used."
      }
    },
    "c-nft-q31": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "e"
      ],
      "explanation": "Function, closure and persistence cover the essentials. Add a test over IPv6 if the machine has it.",
      "whyWrong": {
        "d": "A date does not prove what the rules do.",
        "b": "Verifies nothing."
      }
    },
    "c-nft-q32": {
      "type": "open",
      "model": "Inventory listeners and flows, write a default-deny set in a file, check syntax, save the old one, schedule a rollback, apply, test with a new connection and from outside, cancel the rollback, persist and document.",
      "criteria": [
        "Inventory before writing",
        "Safety net before applying",
        "External tests and persistence"
      ],
      "explanation": "Method matters as much as the rules: you must be able to roll back."
    },
    "c-nft-q33": {
      "type": "open",
      "model": "Compare with the rules actually loaded, find the listening process with ss, check rules added by containers or another manager, check IPv6, then fix at the source and retest.",
      "criteria": [
        "Looks at loaded rules, not the file",
        "Identifies the listening process",
        "Considers containers, IPv6 or another tool, then retests"
      ],
      "explanation": "The gap between intention and reality is solved by observing actual state."
    },
    "c-nft-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "This is the actual kernel state, which may differ from the configuration file.",
      "whyWrong": {
        "c": "Deletion is done with flush ruleset.",
        "d": "The command does no network test.",
        "a": "It only displays and writes nothing."
      }
    },
    "c-nft-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "A compromised machine on the same segment does not cross the perimeter firewall.",
      "whyWrong": {
        "d": "Patches remain essential.",
        "a": "Filtering does not encrypt storage.",
        "b": "It keeps no data copy."
      }
    },
    "c-nft-q36": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The ip family only covers IPv4; ip6 or inet is needed for IPv6."
    },
    "c-nft-q37": {
      "type": "single",
      "correct": "a",
      "explanation": "The service is then unreachable from outside, whatever the firewall configuration.",
      "whyWrong": {
        "c": "Exposure would be maximal for no need.",
        "b": "That removes an essential protection.",
        "d": "A scan finds the port again in seconds."
      }
    },
    "c-nft-q38": {
      "type": "single",
      "correct": "d",
      "explanation": "An opening whose reason is known can be reviewed and then removed.",
      "whyWrong": {
        "c": "Order alone decides priority.",
        "b": "A commented rule stays fully active.",
        "a": "The comment is displayed in clear."
      }
    },
    "c-nft-q39": {
      "type": "truefalse",
      "correct": false,
      "explanation": "An open port lets attacks against the service through: it must stay patched."
    },
    "c-nft-q40": {
      "type": "single",
      "correct": "b",
      "explanation": "No rule allows it: the policy applies while you disable it again.",
      "whyWrong": {
        "d": "A rule opening its port would be needed.",
        "c": "An installation does not turn filtering off.",
        "a": "The kernel does not manage updates."
      }
    },
    "c-nft-q41": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The counter is a statement, the drop verdict ends processing."
    },
    "c-nft-q42": {
      "type": "single",
      "correct": "d",
      "explanation": "History says who opened what and when, and provides a known good version.",
      "whyWrong": {
        "c": "Loading speed does not depend on it.",
        "b": "External tests remain necessary.",
        "a": "A rule file holds no data."
      }
    }
  },
};
