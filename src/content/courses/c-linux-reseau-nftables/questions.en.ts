// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "c-nft-q1",
    "prompt": "Which command lists listening services with their process?",
    "skills": [
      "c-nft-inventory"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "df -h --total"
      },
      {
        "id": "b",
        "text": "ping -c 4 localhost"
      },
      {
        "id": "c",
        "text": "ls -la /etc"
      },
      {
        "id": "d",
        "text": "ss -tulpn"
      }
    ]
  },
  {
    "id": "c-nft-q2",
    "prompt": "A service listens on 127.0.0.1. Who can reach it directly?",
    "skills": [
      "c-nft-inventory"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Only the machine itself"
      },
      {
        "id": "b",
        "text": "The whole company local network"
      },
      {
        "id": "c",
        "text": "Any host on the Internet"
      },
      {
        "id": "d",
        "text": "Only the default router"
      }
    ]
  },
  {
    "id": "c-nft-q3",
    "prompt": "Disabling a useless service is preferable to hiding it behind a firewall rule.",
    "skills": [
      "c-nft-inventory"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q4",
    "prompt": "What should a flow matrix describe before writing rules?",
    "skills": [
      "c-nft-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The list of installed software packages"
      },
      {
        "id": "b",
        "text": "The brand and model of every network card"
      },
      {
        "id": "c",
        "text": "Who must reach which service and why"
      },
      {
        "id": "d",
        "text": "The purchase price of each server"
      }
    ]
  },
  {
    "id": "c-nft-q5",
    "prompt": "Which listening addresses expose a service on all interfaces? (several answers)",
    "skills": [
      "c-nft-inventory"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "[::]"
      },
      {
        "id": "b",
        "text": "127.0.0.1"
      },
      {
        "id": "c",
        "text": "0.0.0.0"
      },
      {
        "id": "d",
        "text": "[::1]"
      }
    ]
  },
  {
    "id": "c-nft-q6",
    "prompt": "In nftables, what directly contains rules?",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A log"
      },
      {
        "id": "b",
        "text": "A chain"
      },
      {
        "id": "c",
        "text": "An interface"
      },
      {
        "id": "d",
        "text": "A process"
      }
    ]
  },
  {
    "id": "c-nft-q7",
    "prompt": "What is the benefit of the inet family?",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It speeds up the network card"
      },
      {
        "id": "b",
        "text": "One table filters both IPv4 and IPv6"
      },
      {
        "id": "c",
        "text": "It automatically blocks attacks"
      },
      {
        "id": "d",
        "text": "It encrypts all outgoing traffic of the machine"
      }
    ]
  },
  {
    "id": "c-nft-q8",
    "prompt": "At which hook do you filter connections destined to the machine?",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "postrouting"
      },
      {
        "id": "b",
        "text": "output"
      },
      {
        "id": "c",
        "text": "input"
      },
      {
        "id": "d",
        "text": "forward"
      }
    ]
  },
  {
    "id": "c-nft-q9",
    "prompt": "What does the drop verdict do?",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It loops the packet back"
      },
      {
        "id": "b",
        "text": "It accepts the packet then records it in a log"
      },
      {
        "id": "c",
        "text": "It answers with a refusal message"
      },
      {
        "id": "d",
        "text": "It discards the packet without replying"
      }
    ]
  },
  {
    "id": "c-nft-q10",
    "prompt": "A broad accept rule precedes a precise drop rule. What happens?",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The precise rule is never reached"
      },
      {
        "id": "b",
        "text": "The two cancel each other out"
      },
      {
        "id": "c",
        "text": "The kernel refuses to load the set"
      },
      {
        "id": "d",
        "text": "The most precise rule always ends up winning"
      }
    ]
  },
  {
    "id": "c-nft-q11",
    "prompt": "What is the default action of a chain when no rule decided? (word starting with p)",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "c-nft-q12",
    "prompt": "A reject rule informs the sender of the refusal, unlike drop.",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q13",
    "prompt": "Which principle does default-deny filtering follow?",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Allow what is needed, refuse the rest"
      },
      {
        "id": "b",
        "text": "Accepting all traffic except already known threats"
      },
      {
        "id": "c",
        "text": "Open and close every night"
      },
      {
        "id": "d",
        "text": "Block only large packets"
      }
    ]
  },
  {
    "id": "c-nft-q14",
    "prompt": "What is the rule “ct state established,related accept” for?",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Encrypting established connections"
      },
      {
        "id": "b",
        "text": "Letting in replies to open exchanges"
      },
      {
        "id": "c",
        "text": "Cutting sessions that are too old"
      },
      {
        "id": "d",
        "text": "Allowing every new inbound connection unchecked"
      }
    ]
  },
  {
    "id": "c-nft-q15",
    "prompt": "After default deny, IPv6 stops working altogether. Likely cause?",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The inet family also handles IPv4"
      },
      {
        "id": "b",
        "text": "Loopback was allowed"
      },
      {
        "id": "c",
        "text": "Required ICMPv6 was blocked"
      },
      {
        "id": "d",
        "text": "Port 443 was left open"
      }
    ]
  },
  {
    "id": "c-nft-q16",
    "prompt": "Restricting outbound traffic can hamper an intruder trying to download tools.",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q17",
    "prompt": "Which rule allows SSH only from network 192.0.2.0/24?",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "udp dport 22 ip saddr 192.0.2.0/24 accept"
      },
      {
        "id": "b",
        "text": "tcp sport 22 ip saddr 192.0.2.0/24 accept"
      },
      {
        "id": "c",
        "text": "tcp dport 22 ip daddr 192.0.2.0/24 accept"
      },
      {
        "id": "d",
        "text": "tcp dport 22 ip saddr 192.0.2.0/24 accept"
      }
    ]
  },
  {
    "id": "c-nft-q18",
    "prompt": "Which rules belong in a sensible inbound filter? (several answers)",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Accept established connections"
      },
      {
        "id": "b",
        "text": "Accept every invalid packet"
      },
      {
        "id": "c",
        "text": "Accept all TCP ports"
      },
      {
        "id": "d",
        "text": "Accept loopback"
      },
      {
        "id": "e",
        "text": "Allow the needed services"
      }
    ]
  },
  {
    "id": "c-nft-q19",
    "prompt": "What is the main risk of applying “policy drop” over SSH?",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Cutting your own remote access"
      },
      {
        "id": "b",
        "text": "Changing the root password"
      },
      {
        "id": "c",
        "text": "Stopping the system clock"
      },
      {
        "id": "d",
        "text": "Permanently erasing the remote server disk"
      }
    ]
  },
  {
    "id": "c-nft-q20",
    "prompt": "What does “nft -c -f file” do?",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It compiles the system kernel"
      },
      {
        "id": "b",
        "text": "It checks the file without applying it"
      },
      {
        "id": "c",
        "text": "It applies the file then deletes it from disk"
      },
      {
        "id": "d",
        "text": "It copies rules to another host"
      }
    ]
  },
  {
    "id": "c-nft-q21",
    "prompt": "Why schedule a rollback before applying rules remotely?",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The new rule set becomes permanent much more quickly"
      },
      {
        "id": "b",
        "text": "Logs are then disabled"
      },
      {
        "id": "c",
        "text": "The old set returns even if access is lost"
      },
      {
        "id": "d",
        "text": "The policy becomes accept forever"
      }
    ]
  },
  {
    "id": "c-nft-q22",
    "prompt": "Loading a complete ruleset with nft -f is atomic.",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q23",
    "prompt": "Having two firewall tools manage rules at once strengthens security.",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q24",
    "prompt": "How do you safely confirm the new SSH rule works?",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Close the current session before trying the next one"
      },
      {
        "id": "b",
        "text": "Remove the rollback before the trial"
      },
      {
        "id": "c",
        "text": "Reboot the server without testing"
      },
      {
        "id": "d",
        "text": "Open a second connection keeping the first"
      }
    ]
  },
  {
    "id": "c-nft-q25",
    "prompt": "How do you prove a port is really closed?",
    "skills": [
      "c-nft-verify"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Look at the file date"
      },
      {
        "id": "b",
        "text": "Try connecting to it from another machine"
      },
      {
        "id": "c",
        "text": "Count configuration lines"
      },
      {
        "id": "d",
        "text": "Carefully read the whole rule file twice over"
      }
    ]
  },
  {
    "id": "c-nft-q26",
    "prompt": "Why rate-limit logging of refusals?",
    "skills": [
      "c-nft-verify"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A scan could fill the disk"
      },
      {
        "id": "b",
        "text": "The limit makes rules more permissive"
      },
      {
        "id": "c",
        "text": "Counters would stop working"
      },
      {
        "id": "d",
        "text": "The kernel forbids any log"
      }
    ]
  },
  {
    "id": "c-nft-q27",
    "prompt": "Which keyword do you add to a rule to count handled packets?",
    "skills": [
      "c-nft-verify"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "c-nft-q28",
    "prompt": "Rules disappear on reboot. What was forgotten?",
    "skills": [
      "c-nft-verify"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Allowing loopback"
      },
      {
        "id": "b",
        "text": "Adding a counter to every written rule"
      },
      {
        "id": "c",
        "text": "Changing the chain priority"
      },
      {
        "id": "d",
        "text": "Saving them and enabling their loading"
      }
    ]
  },
  {
    "id": "c-nft-q29",
    "prompt": "A port published by a container necessarily goes through the input chain you wrote.",
    "skills": [
      "c-nft-verify"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q30",
    "prompt": "The HTTPS rule counter stays at zero while clients complain. What can you conclude?",
    "skills": [
      "c-nft-verify",
      "c-nft-policy"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The server disk is full"
      },
      {
        "id": "b",
        "text": "The rule works perfectly"
      },
      {
        "id": "c",
        "text": "The packets are not reaching this rule"
      },
      {
        "id": "d",
        "text": "The encryption used by the clients is broken"
      }
    ]
  },
  {
    "id": "c-nft-q31",
    "prompt": "What should be checked after a filtering change? (several answers)",
    "skills": [
      "c-nft-verify",
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Forbidden ports stay closed"
      },
      {
        "id": "b",
        "text": "A colleague’s computer name"
      },
      {
        "id": "c",
        "text": "Expected services answer"
      },
      {
        "id": "d",
        "text": "The rules file has a new date"
      },
      {
        "id": "e",
        "text": "Rules come back after reboot"
      }
    ]
  },
  {
    "id": "c-nft-q32",
    "prompt": "You must harden the firewall of a remote production server. Describe your method.",
    "skills": [
      "c-nft-policy",
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "c-nft-q33",
    "prompt": "An external scan shows an open port your rule file does not allow. How do you investigate?",
    "skills": [
      "c-nft-inventory",
      "c-nft-verify"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "c-nft-q34",
    "prompt": "What does “nft list ruleset” do?",
    "skills": [
      "c-nft-structure",
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It saves rules for boot"
      },
      {
        "id": "b",
        "text": "It shows the currently loaded rules"
      },
      {
        "id": "c",
        "text": "It deletes all active rules at once"
      },
      {
        "id": "d",
        "text": "It tests ports from outside"
      }
    ]
  },
  {
    "id": "c-nft-q35",
    "prompt": "What does a host firewall add on top of the network firewall?",
    "skills": [
      "c-nft-inventory",
      "c-nft-policy"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Encryption of all disks"
      },
      {
        "id": "b",
        "text": "An automatic server backup"
      },
      {
        "id": "c",
        "text": "Protection even against neighbours on the network"
      },
      {
        "id": "d",
        "text": "It removes the need for any software update at all"
      }
    ]
  },
  {
    "id": "c-nft-q36",
    "prompt": "A table of family ip also filters IPv6 traffic.",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q37",
    "prompt": "A database is only used by a site on the same server. Best measure?",
    "skills": [
      "c-nft-inventory",
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Make it listen on loopback"
      },
      {
        "id": "b",
        "text": "Remove its password"
      },
      {
        "id": "c",
        "text": "Expose it on every interface"
      },
      {
        "id": "d",
        "text": "Change its port number"
      }
    ]
  },
  {
    "id": "c-nft-q38",
    "prompt": "What is the comment keyword in a rule for?",
    "skills": [
      "c-nft-structure",
      "c-nft-verify"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Encrypting the rule content"
      },
      {
        "id": "b",
        "text": "Temporarily disabling the rule"
      },
      {
        "id": "c",
        "text": "Giving the rule priority"
      },
      {
        "id": "d",
        "text": "Keeping the reason for the opening"
      }
    ]
  },
  {
    "id": "c-nft-q39",
    "prompt": "A host firewall makes it unnecessary to update the services it allows.",
    "skills": [
      "c-nft-policy",
      "c-nft-inventory"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q40",
    "prompt": "An update re-enables a forgotten service on a default-deny server. Immediate effect?",
    "skills": [
      "c-nft-policy",
      "c-nft-safety"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The kernel rolls the update back"
      },
      {
        "id": "b",
        "text": "It listens but stays unreachable from the network"
      },
      {
        "id": "c",
        "text": "The firewall automatically turns off"
      },
      {
        "id": "d",
        "text": "It becomes reachable from anywhere on the whole Internet"
      }
    ]
  },
  {
    "id": "c-nft-q41",
    "prompt": "A “counter drop” rule counts packets then discards them.",
    "skills": [
      "c-nft-verify",
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q42",
    "prompt": "Why keep the rule file in a versioned repository?",
    "skills": [
      "c-nft-safety",
      "c-nft-verify"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Replace data backups"
      },
      {
        "id": "b",
        "text": "Avoid testing from outside"
      },
      {
        "id": "c",
        "text": "Load the rules faster"
      },
      {
        "id": "d",
        "text": "See changes and roll back"
      }
    ]
  }
];
