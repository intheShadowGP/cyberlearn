import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "c-linux-reseau-nftables",
  "lesson": {
    "intro": "A server often exposes more services than its administrator believes. A host firewall limits what can reach it even if the surrounding network is poorly segmented. This course covers nftables, the current filtering framework of the Linux kernel, from port inventory to verifying the result. All manipulations are done on your own machines, preferably a lab virtual machine.",
    "sections": [
      {
        "id": "inventaire",
        "title": "Know what is listening",
        "blocks": [
          {
            "t": "p",
            "text": "Before filtering, list the services waiting for connections. The `ss` command shows listening sockets, the address they listen on and the owning process."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "sudo ss -tulpn\n# t : TCP, u : UDP, l : en écoute, p : processus, n : sans résolution de noms",
            "caption": "List listening services"
          },
          {
            "t": "p",
            "text": "The address matters as much as the port. A service on `127.0.0.1` is only reachable from the machine; on `0.0.0.0` or `[::]` it is reachable on every interface. Disabling a useless service is better than hiding it behind a rule."
          },
          {
            "t": "def",
            "term": "Listening socket",
            "text": "A network endpoint opened by a process waiting for connections or datagrams."
          },
          {
            "t": "p",
            "text": "For each service note who must reach it: the whole Internet, an administration network, a specific application server. That flow matrix is what the rules will express."
          }
        ]
      },
      {
        "id": "structure",
        "title": "Tables, chains and rules",
        "blocks": [
          {
            "t": "p",
            "text": "With **nftables** a **table** groups **chains**, which hold **rules**. The table family states what it handles: `ip`, `ip6` or `inet` for both. Using `inet` avoids writing IPv4 filtering and forgetting IPv6."
          },
          {
            "t": "p",
            "text": "A base chain is attached to a kernel **hook**: `input` for traffic destined to the machine, `output` for what it sends, `forward` for what it relays. It has a priority and a **policy** applied when no rule has decided."
          },
          {
            "t": "def",
            "term": "Verdict",
            "text": "The decision of a rule: `accept` lets through, `drop` silently discards, `reject` refuses with a reply."
          },
          {
            "t": "p",
            "text": "Rules are read in order and the first final verdict stops the chain. A broad rule placed too high makes the following ones useless."
          }
        ]
      },
      {
        "id": "ecrire",
        "title": "A default-deny host firewall",
        "blocks": [
          {
            "t": "p",
            "text": "The principle is to **explicitly allow** what is needed and refuse the rest. The example below allows loopback, replies to established connections, useful ICMP, SSH from an administration network and HTTPS for everyone."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "table inet filtre {\n  chain entree {\n    type filter hook input priority filter; policy drop;\n    iif \"lo\" accept\n    ct state established,related accept\n    ct state invalid drop\n    meta l4proto { icmp, ipv6-icmp } accept\n    tcp dport 22 ip saddr 192.0.2.0/24 accept\n    tcp dport 443 accept\n  }\n}",
            "caption": "Example inbound ruleset (documentation addresses)"
          },
          {
            "t": "def",
            "term": "Connection tracking",
            "text": "Memory of ongoing exchanges that lets replies be recognised (`established`) without opening inbound ports."
          },
          {
            "t": "p",
            "text": "Do not block all ICMPv6: IPv6 needs it for neighbour discovery and packet size adjustment. Blocking it causes hard-to-understand failures."
          },
          {
            "t": "p",
            "text": "**Outbound** traffic can also be restricted, for example so an application server only reaches its database and updates. It is more demanding but strongly hampers an intruder trying to download tools or exfiltrate data."
          }
        ]
      },
      {
        "id": "appliquer",
        "title": "Apply without locking yourself out",
        "blocks": [
          {
            "t": "callout",
            "kind": "warn",
            "title": "You are connected over SSH",
            "text": "A `drop` policy applied without an SSH rule cuts your own access. Have a rescue console or an automatic rollback before applying."
          },
          {
            "t": "p",
            "text": "Write the rules in a file, check the syntax without applying, then apply with a scheduled rollback. If the new test connection fails, the previous ruleset returns by itself."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "{ echo \"flush ruleset\"; sudo nft list ruleset; } > /root/avant.nft\nsudo nft -c -f nouveau.nft          # vérifie seulement\nsudo systemd-run --on-active=120 --unit=retour-pare-feu nft -f /root/avant.nft\nsudo nft -f nouveau.nft\n# tester dans une SECONDE connexion, puis seulement ensuite :\nsudo systemctl stop retour-pare-feu.timer",
            "caption": "Apply with a safety net"
          },
          {
            "t": "p",
            "text": "Loading a file with `nft -f` is **atomic**: either the whole ruleset is replaced or nothing. There is no moment when filtering is half in place."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Higher-level tools",
            "text": "firewalld or ufw drive filtering for you. Pick one manager only: two tools writing rules contradict each other."
          }
        ]
      },
      {
        "id": "verifier",
        "title": "Verify, log, persist",
        "blocks": [
          {
            "t": "p",
            "text": "A ruleset is **tested from outside**: connect from another machine to the allowed ports and to ports that should be closed. Reading the rules does not prove they do what you imagine."
          },
          {
            "t": "p",
            "text": "Add `counter` to a rule to see how many packets it handles, and `log` with a **rate limit** on what is refused, otherwise a scan fills the disk."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "limit rate 5/minute log prefix \"refus-entree: \" counter\ncounter drop",
            "caption": "Log without drowning"
          },
          {
            "t": "def",
            "term": "Persistence",
            "text": "Having rules reloaded at boot, usually through a configuration file and an enabled service."
          },
          {
            "t": "p",
            "text": "Manually loaded rules vanish on reboot. Put them in the file your distribution expects, enable the service, then **reboot a test machine** to check they come back."
          },
          {
            "t": "p",
            "text": "Note also that some software, such as container engines, adds its own rules: a port published by a container may not go through your input chain. Always check from outside."
          }
        ]
      },
      {
        "id": "methode",
        "title": "From need to rule: a full case",
        "blocks": [
          {
            "t": "p",
            "text": "Let us follow the approach on a small server publishing a website. The inventory shows four listeners: the web server on port 443, SSH on port 22, a database on all interfaces and an old sharing service nobody uses any more."
          },
          {
            "t": "example",
            "title": "Handling each listener",
            "blocks": [
              {
                "t": "p",
                "text": "The useless sharing service is **disabled** and removed. The database is only used by the local site: configure it to listen on `127.0.0.1` only. SSH stays but is restricted to the administration network. Only port 443 is open to all."
              },
              {
                "t": "p",
                "text": "The firewall then only has two openings to express. It also protects against the future: if an update re-enables a service, the deny policy keeps it unreachable until someone notices."
              }
            ]
          },
          {
            "t": "p",
            "text": "Each rule deserves a **comment** saying why it exists and who asked for it. Six months later nobody dares remove an unexplained opening and it ends up staying forever."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "tcp dport 22 ip saddr 192.0.2.0/24 accept comment \"administration (équipe exploitation)\"",
            "caption": "A rule that states its purpose"
          },
          {
            "t": "p",
            "text": "Finally, local filtering replaces neither updates nor strong authentication: an allowed port is still a door, and what listens behind it must be sound."
          }
        ]
      },
      {
        "id": "paquet-chemin",
        "title": "The path of a packet and netfilter hooks",
        "blocks": [
          {
            "t": "p",
            "text": "nftables is the tool that configures **netfilter**, the kernel’s filtering mechanism. A “base” chain hooks into a precise point of a packet’s journey, and that point determines what it sees. A packet addressed to the machine goes through `prerouting` then `input`; a packet sent by the machine goes through `output` then `postrouting`; a packet merely relayed goes through `prerouting`, `forward` and `postrouting`."
          },
          {
            "t": "def",
            "term": "Priority",
            "text": "a number ordering several chains attached to the same hook; the lowest value is evaluated first."
          },
          {
            "t": "p",
            "text": "One consequence often traps beginners: an `accept` in one chain does not stop the evaluation of other chains on the same hook. The packet must still pass the later chains, and a `drop` in any of them is final. When another tool (distribution firewall, container engine) adds its own rules, read the whole set with `nft list ruleset` before concluding."
          },
          {
            "t": "p",
            "text": "Containers illustrate this well. Traffic to a port published by a container engine is often translated in `prerouting` then goes through `forward`, not `input`. A strict `input` policy therefore does not block it, and the administrator believes a service is closed while it is reachable from the network. Verification is always done with a test from another machine."
          }
        ]
      },
      {
        "id": "ensembles",
        "title": "Sets, counters and rate limiting",
        "blocks": [
          {
            "t": "p",
            "text": "Repeating one rule per address makes a ruleset unreadable. A **named set** groups values that can be changed without touching the rules, and a single rule refers to it with `@name`. Counters show how many packets each rule handled, which tells whether a rule is still in use."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "table inet filter {\n  set admins { type ipv4_addr; flags interval; elements = { 10.0.99.0/24 } }\n  chain input {\n    type filter hook input priority 0; policy drop;\n    ct state established,related accept\n    iif \"lo\" accept\n    meta l4proto ipv6-icmp accept\n    tcp dport 22 ip saddr @admins counter accept\n    tcp dport 443 ct state new limit rate 200/second counter accept\n    limit rate 5/minute log prefix \"nft-refus: \"\n  }\n}"
          },
          {
            "t": "p",
            "text": "Rate limiting protects a modest service against a burst, but here it applies globally: one noisy client can consume everyone’s quota. It complements the service’s protections, it replaces neither a load balancer nor an upstream anti-denial-of-service system. Rate-limited logging, for its part, keeps a scan from filling the disk."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Persistence",
            "text": "a ruleset loaded by hand disappears at reboot. Keep it in the file your distribution reads at startup, version it, and check after a reboot that the rules are present."
          },
          {"t":"p","text":"Sets can also receive elements with a lifetime, which allows temporarily blocking a source without having to remember to remove it. This automation must stay careful: an address shared by many users, or spoofed, can end up blocking legitimate people. Log each addition and keep an exception list."},
          {"t":"p","text":"Counters are read with `nft list ruleset` and compared between two dates to spot a never-used rule."}
        ]
      },
      {
        "id": "sortie",
        "title": "Filtering outbound connections too",
        "blocks": [
          {
            "t": "p",
            "text": "People readily filter inbound and leave outbound open. Yet malware or a compromised service needs to get **out**: download a tool, reach a command server, send data. A restrictive outbound policy on a server, whose needs are few and known, strongly reduces that freedom."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Observe for several days the destinations actually contacted, without blocking anything.",
              "List the needs: resolver, clock, update repositories, monitoring, backup.",
              "Allow those flows, then log the rest before refusing it.",
              "Review the list when the application changes."
            ]
          },
          {
            "t": "p",
            "text": "The difficulty comes from destinations designated by name: the kernel filters addresses, and those of a hosted service change. An outbound proxy allowing domain names is then more suitable, the local firewall allowing only that proxy. On a workstation this model is usually too constraining: the choice depends on the machine’s role."
          },
          {"t":"p","text":"A logged outbound refusal is also a valuable detection signal: a server suddenly trying to reach an unknown destination deserves investigation. Before enabling the policy, check that name resolution, time synchronisation and security updates still work, because their silent blocking may go unnoticed for weeks. Plan a periodic test confirming that an update can still be downloaded."},
          {"t":"p","text":"Document each allowed destination with its reason and owner: a list without justification ends up accepting everything, because nobody dares remove a line whose use they do not know. Obsolete destinations are removed during the periodic ruleset review."},
          {"t":"p","text":"Test the policy after each major system update, since a new component may need an extra destination. Then add it explicitly, with its justification, rather than widening all outbound traffic."}
        ]
      }
    ],
    "useCases": [
      "Protect a web server by exposing only HTTPS and administration.",
      "Restrict a database to application servers only.",
      "Check real exposure after installing new software."
    ],
    "commonMistakes": [
      "Applying a deny policy without a rule for your own connection.",
      "Filtering IPv4 and leaving IPv6 open.",
      "Forgetting to make rules persistent.",
      "Trusting rules without testing from another machine."
    ],
    "bestPractices": [
      "Inventory and disable before filtering.",
      "Deny by default and allow by need.",
      "Check syntax and plan a rollback.",
      "Version the rule file and comment each opening."
    ],
    "keyPoints": [
      "The listening address determines who can reach a service.",
      "The inet family covers IPv4 and IPv6.",
      "The first final verdict wins within the chain.",
      "State tracking accepts replies without opening ports.",
      "Only an external test proves the filtering."
    ]
  },
  "practice": [
    {
      "id": "lire-regles",
      "kind": "analysis",
      "title": "Find the rule that is too broad",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "chain entree {\n  type filter hook input priority filter; policy drop;\n  ct state established,related accept\n  tcp dport 1-65535 accept\n  tcp dport 22 ip saddr 192.0.2.0/24 accept\n}"
        }
      ],
      "steps": [
        "Say what is actually open.",
        "Explain why the SSH rule is useless.",
        "Propose a fix."
      ]
    },
    {
      "id": "ouvrir-base",
      "kind": "guided",
      "title": "Open a database to the right server",
      "context": [
        {
          "t": "p",
          "text": "A PostgreSQL database (port 5432) must only be reached by application server 198.51.100.10."
        }
      ],
      "steps": [
        "Write the rule.",
        "Say where to put it.",
        "Describe the test."
      ]
    },
      {
        "id": "labo-nftables-review",
        "kind": "analysis",
        "title": "Reading an nftables ruleset",
        "labId": "nftables-review-lab",
        "context": [
          {
            "t": "p",
            "text": "A ruleset accepts more than intended: find out why without running it."
          }
        ],
        "steps": [
          "Open the lab and evaluate every test packet.",
          "Rewrite the corrected chain and the list of negative tests."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "Rebuilding a web server’s rules",
        "context": [
          {
            "t": "p",
            "text": "A web server accepts all inbound traffic; it must serve HTTPS and be managed from one network."
          }
        ],
        "steps": [
          "List required inbound and outbound flows.",
          "Write the default policy and exceptions.",
          "Plan a rollback before applying."
        ]
      }
  ],
  "resources": [
    {
      "title": "nftables wiki — project documentation",
      "source": "Netfilter",
      "url": "https://wiki.nftables.org/"
    },
    {
      "title": "nft(8) manual page",
      "source": "Netfilter",
      "url": "https://www.netfilter.org/projects/nftables/manpage.html"
    },
    {
      "title": "ss(8) manual page",
      "source": "man7.org",
      "url": "https://man7.org/linux/man-pages/man8/ss.8.html"
    },
    {
      "title": "NIST SP 800-41 Rev. 1 — Guidelines on Firewalls",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/41/r1/final"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
