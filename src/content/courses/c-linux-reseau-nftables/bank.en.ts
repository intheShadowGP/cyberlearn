import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "c-nft-q1",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-inventory"
    ],
    "p": "Which command lists listening services with their process?",
    "o": [
      "ss -tulpn",
      "ls -la /etc",
      "df -h --total",
      "ping -c 4 localhost"
    ],
    "e": "ss displays sockets; the options select TCP, UDP, listening, process and numeric output.",
    "w": {
      "1": "That lists configuration files.",
      "2": "That measures used disk space.",
      "3": "That only tests local reachability."
    }
  },
  {
    "id": "c-nft-q2",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-inventory"
    ],
    "p": "A service listens on 127.0.0.1. Who can reach it directly?",
    "o": [
      "Only the machine itself",
      "The whole company local network",
      "Any host on the Internet",
      "Only the default router"
    ],
    "e": "The loopback address is not routed outside the machine. You must go through the machine to reach it.",
    "w": {
      "1": "The local network cannot reach loopback.",
      "2": "The Internet has no direct access to it.",
      "3": "The router is an outside host like any other."
    }
  },
  {
    "id": "c-nft-q3",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-inventory"
    ],
    "p": "Disabling a useless service is preferable to hiding it behind a firewall rule.",
    "v": true,
    "e": "A service that is not running cannot be exposed by a later rule mistake."
  },
  {
    "id": "c-nft-q4",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-inventory"
    ],
    "p": "What should a flow matrix describe before writing rules?",
    "o": [
      "Who must reach which service and why",
      "The brand and model of every network card",
      "The list of installed software packages",
      "The purchase price of each server"
    ],
    "e": "Rules only express identified communication needs. It also serves as a reference during reviews.",
    "w": {
      "1": "Hardware says nothing about needs.",
      "2": "Installed software does not require an open flow.",
      "3": "Cost neither opens nor closes a flow."
    }
  },
  {
    "id": "c-nft-q5",
    "t": "multi",
    "d": 2,
    "s": [
      "c-nft-inventory"
    ],
    "p": "Which listening addresses expose a service on all interfaces? (several answers)",
    "o": [
      "0.0.0.0",
      "[::]",
      "127.0.0.1",
      "[::1]"
    ],
    "k": 2,
    "e": "0.0.0.0 and [::] mean all IPv4 and IPv6 addresses; the other two are loopback.",
    "w": {
      "2": "That is IPv4 loopback.",
      "3": "That is IPv6 loopback."
    }
  },
  {
    "id": "c-nft-q6",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-structure"
    ],
    "p": "In nftables, what directly contains rules?",
    "o": [
      "A chain",
      "An interface",
      "A process",
      "A log"
    ],
    "e": "The organisation is table, then chains, then rules. This hierarchy is visible in the rule listing.",
    "w": {
      "1": "That is hardware or a virtual card.",
      "2": "That is a running program.",
      "3": "That is a record of events."
    }
  },
  {
    "id": "c-nft-q7",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-structure"
    ],
    "p": "What is the benefit of the inet family?",
    "o": [
      "One table filters both IPv4 and IPv6",
      "It encrypts all outgoing traffic of the machine",
      "It automatically blocks attacks",
      "It speeds up the network card"
    ],
    "e": "This avoids leaving IPv6 unfiltered by oversight. A single ruleset is written and maintained.",
    "w": {
      "1": "Filtering encrypts nothing.",
      "2": "Only written rules apply.",
      "3": "The family does not change hardware."
    }
  },
  {
    "id": "c-nft-q8",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-structure"
    ],
    "p": "At which hook do you filter connections destined to the machine?",
    "o": [
      "input",
      "output",
      "forward",
      "postrouting"
    ],
    "e": "input handles traffic addressed to the host itself. This is where server exposure is decided.",
    "w": {
      "1": "It concerns what the machine sends.",
      "2": "It concerns what the machine relays.",
      "3": "It acts on packets on their way out."
    }
  },
  {
    "id": "c-nft-q9",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-structure"
    ],
    "p": "What does the drop verdict do?",
    "o": [
      "It discards the packet without replying",
      "It accepts the packet then records it in a log",
      "It answers with a refusal message",
      "It loops the packet back"
    ],
    "e": "The sender receives nothing and waits until timeout. On the client side the connection just seems stuck.",
    "w": {
      "1": "That is accept combined with logging.",
      "2": "That is how reject behaves.",
      "3": "No verdict does that."
    }
  },
  {
    "id": "c-nft-q10",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-structure"
    ],
    "p": "A broad accept rule precedes a precise drop rule. What happens?",
    "o": [
      "The precise rule is never reached",
      "The most precise rule always ends up winning",
      "The kernel refuses to load the set",
      "The two cancel each other out"
    ],
    "e": "Within a chain, rules are evaluated in order until the first final verdict.",
    "w": {
      "1": "Precision does not change order.",
      "2": "The set is syntactically valid.",
      "3": "There is no cancellation."
    }
  },
  {
    "id": "c-nft-q11",
    "t": "short",
    "d": 2,
    "s": [
      "c-nft-structure"
    ],
    "p": "What is the default action of a chain when no rule decided? (word starting with p)",
    "a": [
      "policy",
      "politique"
    ],
    "e": "The policy is accept or drop as declared by the chain. A strict policy is declared on the chain."
  },
  {
    "id": "c-nft-q12",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-structure"
    ],
    "p": "A reject rule informs the sender of the refusal, unlike drop.",
    "v": true,
    "e": "reject returns an ICMP error or a TCP reset depending on the rule."
  },
  {
    "id": "c-nft-q13",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-policy"
    ],
    "p": "Which principle does default-deny filtering follow?",
    "o": [
      "Allow what is needed, refuse the rest",
      "Accepting all traffic except already known threats",
      "Block only large packets",
      "Open and close every night"
    ],
    "e": "A forgotten or later installed service stays closed until allowed.",
    "w": {
      "1": "That is a blocklist, always incomplete.",
      "2": "Size is not a criterion of need.",
      "3": "Time of day does not define need."
    }
  },
  {
    "id": "c-nft-q14",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-policy"
    ],
    "p": "What is the rule “ct state established,related accept” for?",
    "o": [
      "Letting in replies to open exchanges",
      "Allowing every new inbound connection unchecked",
      "Encrypting established connections",
      "Cutting sessions that are too old"
    ],
    "e": "Without it, replies to your own requests would be refused by the drop policy.",
    "w": {
      "1": "New connections have state new.",
      "2": "State tracking encrypts nothing.",
      "3": "The rule accepts, it does not cut."
    }
  },
  {
    "id": "c-nft-q15",
    "t": "single",
    "d": 3,
    "s": [
      "c-nft-policy"
    ],
    "p": "After default deny, IPv6 stops working altogether. Likely cause?",
    "o": [
      "Required ICMPv6 was blocked",
      "Port 443 was left open",
      "Loopback was allowed",
      "The inet family also handles IPv4"
    ],
    "e": "IPv6 uses ICMPv6 for neighbour discovery; without it there is no communication.",
    "w": {
      "1": "An open port does not break IPv6.",
      "2": "Loopback does not affect the network.",
      "3": "Handling both is not a fault."
    }
  },
  {
    "id": "c-nft-q16",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-policy"
    ],
    "p": "Restricting outbound traffic can hamper an intruder trying to download tools.",
    "v": true,
    "e": "Without free egress, downloading and exfiltration become much harder."
  },
  {
    "id": "c-nft-q17",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-policy"
    ],
    "p": "Which rule allows SSH only from network 192.0.2.0/24?",
    "o": [
      "tcp dport 22 ip saddr 192.0.2.0/24 accept",
      "tcp dport 22 ip daddr 192.0.2.0/24 accept",
      "tcp sport 22 ip saddr 192.0.2.0/24 accept",
      "udp dport 22 ip saddr 192.0.2.0/24 accept"
    ],
    "e": "dport is the destination port and saddr the source address. Swapping the two fields would open something else.",
    "w": {
      "1": "daddr filters destination, not origin.",
      "2": "sport is the client-side port, usually random.",
      "3": "SSH uses TCP, not UDP."
    }
  },
  {
    "id": "c-nft-q18",
    "t": "multi",
    "d": 2,
    "s": [
      "c-nft-policy"
    ],
    "p": "Which rules belong in a sensible inbound filter? (several answers)",
    "o": [
      "Accept loopback",
      "Accept established connections",
      "Allow the needed services",
      "Accept all TCP ports",
      "Accept every invalid packet"
    ],
    "k": 3,
    "e": "Everything else is refused by the chain policy. Then add only the needs you listed.",
    "w": {
      "3": "This cancels default deny.",
      "4": "Invalid packets should be rejected."
    }
  },
  {
    "id": "c-nft-q19",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-safety"
    ],
    "p": "What is the main risk of applying “policy drop” over SSH?",
    "o": [
      "Cutting your own remote access",
      "Permanently erasing the remote server disk",
      "Changing the root password",
      "Stopping the system clock"
    ],
    "e": "Without a rule for SSH or established connections, the session is lost.",
    "w": {
      "1": "Filtering does not touch storage.",
      "2": "No password is changed.",
      "3": "The clock is not affected."
    }
  },
  {
    "id": "c-nft-q20",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-safety"
    ],
    "p": "What does “nft -c -f file” do?",
    "o": [
      "It checks the file without applying it",
      "It applies the file then deletes it from disk",
      "It compiles the system kernel",
      "It copies rules to another host"
    ],
    "e": "The -c option requests a check only, useful before any load.",
    "w": {
      "1": "Nothing is applied or deleted.",
      "2": "No kernel compilation happens.",
      "3": "The command stays local."
    }
  },
  {
    "id": "c-nft-q21",
    "t": "single",
    "d": 3,
    "s": [
      "c-nft-safety"
    ],
    "p": "Why schedule a rollback before applying rules remotely?",
    "o": [
      "The old set returns even if access is lost",
      "The new rule set becomes permanent much more quickly",
      "Logs are then disabled",
      "The policy becomes accept forever"
    ],
    "e": "The job runs on the machine, independently of your connection.",
    "w": {
      "1": "A rollback makes nothing permanent.",
      "2": "Logging is not concerned.",
      "3": "It restores the previous state, not accept."
    }
  },
  {
    "id": "c-nft-q22",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-safety"
    ],
    "p": "Loading a complete ruleset with nft -f is atomic.",
    "v": true,
    "e": "The set is replaced entirely or not at all, with no intermediate state."
  },
  {
    "id": "c-nft-q23",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-safety"
    ],
    "p": "Having two firewall tools manage rules at once strengthens security.",
    "v": false,
    "e": "They contradict or overwrite each other; the result becomes unpredictable."
  },
  {
    "id": "c-nft-q24",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-safety"
    ],
    "p": "How do you safely confirm the new SSH rule works?",
    "o": [
      "Open a second connection keeping the first",
      "Close the current session before trying the next one",
      "Reboot the server without testing",
      "Remove the rollback before the trial"
    ],
    "e": "The existing session is accepted by state tracking: it proves nothing about new ones.",
    "w": {
      "1": "All means of fixing would be lost.",
      "2": "Access could vanish at boot.",
      "3": "The safety net would vanish at the worst time."
    }
  },
  {
    "id": "c-nft-q25",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-verify"
    ],
    "p": "How do you prove a port is really closed?",
    "o": [
      "Try connecting to it from another machine",
      "Carefully read the whole rule file twice over",
      "Count configuration lines",
      "Look at the file date"
    ],
    "e": "Only a real attempt accounts for all active rules and the network.",
    "w": {
      "1": "Reading misses rules added elsewhere.",
      "2": "The line count proves nothing.",
      "3": "The date does not show what is loaded."
    }
  },
  {
    "id": "c-nft-q26",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-verify"
    ],
    "p": "Why rate-limit logging of refusals?",
    "o": [
      "A scan could fill the disk",
      "The limit makes rules more permissive",
      "The kernel forbids any log",
      "Counters would stop working"
    ],
    "e": "The limit protects storage while keeping a useful sample. A limited sample is enough to see the trend of refusals.",
    "w": {
      "1": "It changes no verdict.",
      "2": "Logging is allowed.",
      "3": "Counters are independent."
    }
  },
  {
    "id": "c-nft-q27",
    "t": "short",
    "d": 1,
    "s": [
      "c-nft-verify"
    ],
    "p": "Which keyword do you add to a rule to count handled packets?",
    "a": [
      "counter"
    ],
    "e": "counter shows the number of packets and bytes in the rule listing."
  },
  {
    "id": "c-nft-q28",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-verify"
    ],
    "p": "Rules disappear on reboot. What was forgotten?",
    "o": [
      "Saving them and enabling their loading",
      "Adding a counter to every written rule",
      "Changing the chain priority",
      "Allowing loopback"
    ],
    "e": "The nft command changes kernel state in memory, which does not survive a reboot.",
    "w": {
      "1": "A counter only observes.",
      "2": "Priority provides no persistence.",
      "3": "That rule would vanish too."
    }
  },
  {
    "id": "c-nft-q29",
    "t": "truefalse",
    "d": 3,
    "s": [
      "c-nft-verify"
    ],
    "p": "A port published by a container necessarily goes through the input chain you wrote.",
    "v": false,
    "e": "The engine adds its own translation and forwarding rules: test from outside."
  },
  {
    "id": "c-nft-q30",
    "t": "single",
    "d": 3,
    "s": [
      "c-nft-verify",
      "c-nft-policy"
    ],
    "p": "The HTTPS rule counter stays at zero while clients complain. What can you conclude?",
    "o": [
      "The packets are not reaching this rule",
      "The encryption used by the clients is broken",
      "The server disk is full",
      "The rule works perfectly"
    ],
    "e": "They are handled earlier or blocked before the machine: check order and network.",
    "w": {
      "1": "The counter says nothing about encryption.",
      "2": "Nothing points to the disk.",
      "3": "Zero packets shows it is not used."
    }
  },
  {
    "id": "c-nft-q31",
    "t": "multi",
    "d": 2,
    "s": [
      "c-nft-verify",
      "c-nft-safety"
    ],
    "p": "What should be checked after a filtering change? (several answers)",
    "o": [
      "Expected services answer",
      "Forbidden ports stay closed",
      "Rules come back after reboot",
      "The rules file has a new date",
      "A colleague’s computer name"
    ],
    "k": 3,
    "e": "Function, closure and persistence cover the essentials. Add a test over IPv6 if the machine has it.",
    "w": {
      "3": "A date does not prove what the rules do.",
      "4": "Verifies nothing."
    }
  },
  {
    "id": "c-nft-q32",
    "t": "open",
    "d": 2,
    "s": [
      "c-nft-policy",
      "c-nft-safety"
    ],
    "p": "You must harden the firewall of a remote production server. Describe your method.",
    "m": "Inventory listeners and flows, write a default-deny set in a file, check syntax, save the old one, schedule a rollback, apply, test with a new connection and from outside, cancel the rollback, persist and document.",
    "c": [
      "Inventory before writing",
      "Safety net before applying",
      "External tests and persistence"
    ],
    "e": "Method matters as much as the rules: you must be able to roll back."
  },
  {
    "id": "c-nft-q33",
    "t": "open",
    "d": 3,
    "s": [
      "c-nft-inventory",
      "c-nft-verify"
    ],
    "p": "An external scan shows an open port your rule file does not allow. How do you investigate?",
    "m": "Compare with the rules actually loaded, find the listening process with ss, check rules added by containers or another manager, check IPv6, then fix at the source and retest.",
    "c": [
      "Looks at loaded rules, not the file",
      "Identifies the listening process",
      "Considers containers, IPv6 or another tool, then retests"
    ],
    "e": "The gap between intention and reality is solved by observing actual state."
  },
  {
    "id": "c-nft-q34",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-structure",
      "c-nft-safety"
    ],
    "p": "What does “nft list ruleset” do?",
    "o": [
      "It shows the currently loaded rules",
      "It deletes all active rules at once",
      "It tests ports from outside",
      "It saves rules for boot"
    ],
    "e": "This is the actual kernel state, which may differ from the configuration file.",
    "w": {
      "1": "Deletion is done with flush ruleset.",
      "2": "The command does no network test.",
      "3": "It only displays and writes nothing."
    }
  },
  {
    "id": "c-nft-q35",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-inventory",
      "c-nft-policy"
    ],
    "p": "What does a host firewall add on top of the network firewall?",
    "o": [
      "Protection even against neighbours on the network",
      "It removes the need for any software update at all",
      "Encryption of all disks",
      "An automatic server backup"
    ],
    "e": "A compromised machine on the same segment does not cross the perimeter firewall.",
    "w": {
      "1": "Patches remain essential.",
      "2": "Filtering does not encrypt storage.",
      "3": "It keeps no data copy."
    }
  },
  {
    "id": "c-nft-q36",
    "t": "truefalse",
    "d": 1,
    "s": [
      "c-nft-structure"
    ],
    "p": "A table of family ip also filters IPv6 traffic.",
    "v": false,
    "e": "The ip family only covers IPv4; ip6 or inet is needed for IPv6."
  },
  {
    "id": "c-nft-q37",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-inventory",
      "c-nft-safety"
    ],
    "p": "A database is only used by a site on the same server. Best measure?",
    "o": [
      "Make it listen on loopback",
      "Expose it on every interface",
      "Remove its password",
      "Change its port number"
    ],
    "e": "The service is then unreachable from outside, whatever the firewall configuration.",
    "w": {
      "1": "Exposure would be maximal for no need.",
      "2": "That removes an essential protection.",
      "3": "A scan finds the port again in seconds."
    }
  },
  {
    "id": "c-nft-q38",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-structure",
      "c-nft-verify"
    ],
    "p": "What is the comment keyword in a rule for?",
    "o": [
      "Keeping the reason for the opening",
      "Giving the rule priority",
      "Temporarily disabling the rule",
      "Encrypting the rule content"
    ],
    "e": "An opening whose reason is known can be reviewed and then removed.",
    "w": {
      "1": "Order alone decides priority.",
      "2": "A commented rule stays fully active.",
      "3": "The comment is displayed in clear."
    }
  },
  {
    "id": "c-nft-q39",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-policy",
      "c-nft-inventory"
    ],
    "p": "A host firewall makes it unnecessary to update the services it allows.",
    "v": false,
    "e": "An open port lets attacks against the service through: it must stay patched."
  },
  {
    "id": "c-nft-q40",
    "t": "single",
    "d": 3,
    "s": [
      "c-nft-policy",
      "c-nft-safety"
    ],
    "p": "An update re-enables a forgotten service on a default-deny server. Immediate effect?",
    "o": [
      "It listens but stays unreachable from the network",
      "It becomes reachable from anywhere on the whole Internet",
      "The firewall automatically turns off",
      "The kernel rolls the update back"
    ],
    "e": "No rule allows it: the policy applies while you disable it again.",
    "w": {
      "1": "A rule opening its port would be needed.",
      "2": "An installation does not turn filtering off.",
      "3": "The kernel does not manage updates."
    }
  },
  {
    "id": "c-nft-q41",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-verify",
      "c-nft-structure"
    ],
    "p": "A “counter drop” rule counts packets then discards them.",
    "v": true,
    "e": "The counter is a statement, the drop verdict ends processing."
  },
  {
    "id": "c-nft-q42",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-safety",
      "c-nft-verify"
    ],
    "p": "Why keep the rule file in a versioned repository?",
    "o": [
      "See changes and roll back",
      "Load the rules faster",
      "Avoid testing from outside",
      "Replace data backups"
    ],
    "e": "History says who opened what and when, and provides a known good version.",
    "w": {
      "1": "Loading speed does not depend on it.",
      "2": "External tests remain necessary.",
      "3": "A rule file holds no data."
    }
  }
];
