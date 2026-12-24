import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "b-diagnostic-reseau",
  "lesson": {
  "intro": "“The network is down” is almost never an accurate description. A site may be unreachable because of a cable, a duplicate address, a missing route, a firewall, a badly resolved name or a stopped service. An efficient technician does not guess: they narrow down the possibilities with tests whose result they can interpret, including the absence of an answer. The same method helps a defender tell a failure from a security incident.",
  "sections": [
    {
      "id": "methode",
      "title": "A method before commands",
      "blocks": [
        {
          "t": "p",
          "text": "Start by turning the complaint into a verifiable statement: who is affected, what exactly, since when, from where, and what still works. “Second-floor machines have not opened the intranet since 9 am, but reach the Internet” already rules out the provider link and many causes local to one machine. The most useful question often remains: what changed?"
        },
        {
          "t": "def",
          "term": "Failure scope",
          "text": "set of users, services and paths affected, compared with those still working."
        },
        {
          "t": "p",
          "text": "Three strategies combine. Bottom-up checks the link, then addressing, routing, transport and application: safe but sometimes slow. Top-down starts from the error shown by the application. Divide-and-conquer tests in the middle, for example a TCP connection to the service: if it succeeds, everything below works on that path."
        },
        {
          "t": "table",
          "head": [
            "Strategy",
            "When to choose it",
            "Risk"
          ],
          "rows": [
            [
              "Bottom-up",
              "Single machine, suspect hardware",
              "Wasting time"
            ],
            [
              "Top-down",
              "Only one application affected",
              "Forgetting the infrastructure"
            ],
            [
              "Divide-and-conquer",
              "Long path between client and server",
              "Misreading filtering"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Record each test with its source machine, destination, time and raw result. Change one thing at a time, and plan how to roll back before modifying. A hypothesis must predict a result: “if the return route is missing, the server will receive the packets but the client will not see the reply”. What no test can contradict is not yet a hypothesis."
        }
      ]
    },
    {
      "id": "local",
      "title": "Link, address and neighbourhood",
      "blocks": [
        {
          "t": "p",
          "text": "On the machine, check that the interface is up and has a consistent address. `ip address` and `ip link` on Linux, `ipconfig /all` on Windows, show state, address, mask, gateway and DNS servers. An address in 169.254.0.0/16 means no DHCP server answered and the machine gave itself a link-local address. It will reach nothing beyond its segment."
        },
        {
          "t": "def",
          "term": "IPv4 link-local address",
          "text": "169.254.x.x address a machine picks itself when unconfigured, valid on the local segment only."
        },
        {
          "t": "p",
          "text": "A wrong mask produces misleading symptoms: the machine believes a remote destination is a neighbour and looks for its hardware address instead of going through the gateway. The neighbour table, shown with `ip neigh` or `arp -a`, shows what the machine resolved. A gateway in incomplete or failed state means nothing answers the ARP request: wrong VLAN, disabled port or stopped gateway."
        },
        {
          "t": "p",
          "text": "On the switch side, error counters, negotiated speed and VLAN membership are read on the port. Growing frame errors point to the cable or optics. Two machines with the same IP address cause intermittent cuts, visible as a hardware address changing in the neighbour table. The same observation may also indicate ARP spoofing: context and inventory settle it."
        },
        {
          "t": "code",
          "lang": "text",
          "code": "$ ip neigh show dev eth0\n192.0.2.1 lladdr 02:00:5e:10:00:01 REACHABLE\n192.0.2.20 FAILED",
          "caption": "Gateway reached, neighbour 192.0.2.20 not answering ARP (fictitious)"
        }
      ]
    },
    {
      "id": "dhcp",
      "title": "Following how a configuration is obtained",
      "blocks": [
        {
          "t": "p",
          "text": "A large share of machine failures comes from what it received, or did not receive, at startup. DHCP runs in four messages: *Discover*, the client looks for a server; *Offer*, a server proposes an address; *Request*, the client asks for that address; *Acknowledge*, the server confirms and provides the options. Among them are the mask, gateway, DNS servers and lease duration. The server uses UDP port 67 and the client UDP port 68."
        },
        {
          "t": "p",
          "text": "Discovery is broadcast on the segment and does not cross a router. When the server is on another network, a DHCP relay, often configured on the router interface, forwards the request and states which subnet it comes from. A VLAN added without a relay, or without a matching scope on the server, gives exactly the symptom of 169.254 addresses on that VLAN only, while the others work."
        },
        {
          "t": "p",
          "text": "A capture settles it quickly. Repeated *Discover* messages with no *Offer* mean the server or relay is not answering: exhausted scope, missing relay, filtering. If an *Offer* arrives from an unexpected address with an unknown gateway or DNS, an unauthorised server is answering on the segment, by mistake with a plugged-in home router or out of malice. The switch feature *DHCP snooping* accepts replies only on ports declared trusted."
        },
        {
          "t": "def",
          "term": "DHCP lease",
          "text": "time during which a client may use the received configuration before having to renew it."
        },
        {
          "t": "p",
          "text": "Fixing the server does not immediately fix the machines: they keep their configuration until the lease is renewed. On Windows, `ipconfig /release` then `ipconfig /renew` force it. On Linux, the command depends on the distribution’s network manager. Do not release remotely on a machine whose connection you rely on to regain control."
        }
      ]
    },
    {
      "id": "chemin",
      "title": "The path: ping, traceroute and filtering",
      "blocks": [
        {
          "t": "p",
          "text": "`ping` sends an ICMP request and waits for the reply. Success proves that a round trip works for ICMP, nothing about a TCP port. Failure does not prove the machine is down either, because many firewalls block ICMP. Read the message: “Destination Host Unreachable” emitted by your own machine indicates a local resolution failure, whereas “Network Unreachable” from a router says it has no route."
        },
        {
          "t": "p",
          "text": "`traceroute` sends packets whose time to live, the TTL, grows by one on each attempt. Each router that brings it to zero normally sends back a message, which reveals the path. An isolated line of asterisks followed by replies is not a failure: that router simply does not answer. Asterisks to the end mean the trace stops, without saying whether the block is outbound or on the return."
        },
        {
          "t": "code",
          "lang": "text",
          "code": " 1  192.0.2.1      0.6 ms\n 2  198.51.100.1   2.1 ms\n 3  * * *\n 4  203.0.113.10   8.4 ms",
          "caption": "Hop 3 silent but path complete (documentation addresses)"
        },
        {
          "t": "p",
          "text": "Routing is asymmetric more often than one thinks: the return may follow another path. When a server receives the packets but the client sees nothing, capture on both sides. A SYN that arrives and a SYN-ACK that leaves without ever reaching the client points to the return route or a stateful firewall that only saw half of the connection."
        },
        {
          "t": "p",
          "text": "The MTU is the largest packet size a link carries. A tunnel reduces the usable value. If the ICMP messages that report it are filtered, small exchanges pass and large ones freeze: the connection is established, then the page stays blank. Confirm it with `ping -M do -s 1472 destination` on Linux, which forbids fragmentation, reducing the size until replies come back."
        }
      ]
    },
    {
      "id": "service",
      "title": "DNS, transport and application",
      "blocks": [
        {
          "t": "p",
          "text": "Test the name separately from connectivity. If the IP address answers but the name does not, look at resolution. `dig intranet.example.test` shows the return code, the answer and the server queried. NXDOMAIN means the name does not exist for that server; SERVFAIL that the server could not answer; no answer that it is unreachable. Compare with `dig @address` to query another resolver, and remember the cache and the hosts file."
        },
        {
          "t": "def",
          "term": "NXDOMAIN",
          "text": "DNS response code saying the requested name does not exist, to be distinguished from a server failure (SERVFAIL)."
        },
        {
          "t": "p",
          "text": "For TCP, the way a connection fails is informative. “Connection refused” means an RST packet came back: the machine is reached, but nothing listens on that port, or a device actively rejects. A timeout means no reply came back: packet silently dropped, missing route or machine down. `nc -vz host 443` or `Test-NetConnection host -Port 443` are enough to tell them apart."
        },
        {
          "t": "p",
          "text": "On the server, `ss -ltnp` lists listening ports and programs. A service listening on 127.0.0.1 only answers locally and not from the network: a frequent cause after a reinstall. Then check the local firewall. At application level, `curl -v https://name/` shows resolution, connection, TLS negotiation, certificate and HTTP status, in that order. The step where the output stops designates the layer to examine."
        },
        {
          "t": "example",
          "title": "Reading a failure in three commands",
          "blocks": [
            {
              "t": "code",
              "lang": "text",
              "code": "$ dig +short app.exemple.test\n203.0.113.10\n$ nc -vz 203.0.113.10 443\nConnection to 203.0.113.10 443 port [tcp] succeeded!\n$ curl -sS https://app.exemple.test/\ncurl: (60) SSL certificate problem: certificate has expired"
            },
            {
              "t": "p",
              "text": "The name and the path are correct, the port listens: the failure is an expired certificate. Disabling verification with `curl -k` can confirm the diagnosis, but does not repair it and must never stay in a script."
            }
          ]
        }
      ]
    },
    {
      "id": "securite",
      "title": "Failure or incident? Resolving and documenting",
      "blocks": [
        {
          "t": "p",
          "text": "Some failure symptoms are those of an attack: slowness from saturation, a modified DNS resolver, a gateway whose hardware address changes, an unexpected certificate. Before rebooting or resetting, ask whether evidence will vanish: neighbour table, open sessions, in-memory logs. When in doubt, capture the state, warn the security team and avoid bypassing a protection to “see if it works”."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Do not disable the firewall to test",
          "text": "Turning a protection off widens exposure and mixes variables. Prefer reading the rule’s counters and logs, or add a temporary, targeted, dated rule that is removed after the test."
        },
        {
          "t": "p",
          "text": "Once the cause is fixed, check the original symptom with the user, then what the fix could have broken. The report separates observed facts, confirmed hypothesis, action taken and what remains unknown. It proposes prevention: monitoring certificates before expiry, change control, documenting the addressing plan. A well-written incident saves the next person hours."
        },
        {
          "t": "p",
          "text": "Monitoring shortens diagnosis because it provides a baseline. Without knowing that a link is usually loaded at 30%, you cannot tell whether 70% is abnormal. Keep availability of gateways and critical services, interface errors, DHCP scope usage and DNS response time, with synchronised clocks to line up logs from several devices."
        }
      ]
    }
  ],
  "useCases": [
    "A support technician isolates in a few tests whether the problem is the machine, the local network or the service.",
    "An administrator explains why a large transfer fails through a VPN although the connection is established.",
    "A SOC analyst rules out or confirms a malicious cause behind a DNS resolver that changed."
  ],
  "commonMistakes": [
    "Concluding a machine is down because it does not answer ping.",
    "Changing several settings at once, then not knowing which one acted.",
    "Confusing connection refused with timeout.",
    "Rebooting a device before recording its state."
  ],
  "bestPractices": [
    "Bound the scope and ask what changed before typing a command.",
    "Record source, destination, time and result of each test.",
    "Compare with a working machine in the same conditions.",
    "Remove any temporary rule and update the documentation."
  ],
  "keyPoints": [
    "A precise symptom is worth more than ten random commands.",
    "Each tool tests one thing: know what it does not prove.",
    "Refusal, timeout and name error designate different causes.",
    "Preserve evidence when a failure could be an attack."
  ]
},
  "practice": [
  {
    "id": "enonce",
    "kind": "guided",
    "title": "Turn a complaint into a test plan",
    "context": [
      {
        "t": "p",
        "text": "Message received at 9:20: “The Internet is broken”. Nothing else."
      }
    ],
    "steps": [
      "Write five questions to ask.",
      "Propose three tests and what each result would rule out."
    ]
  },
  {
    "id": "etage",
    "kind": "analysis",
    "labId": "network-outage-lab",
    "title": "Analyse a diagnostic capture",
    "context": [
      {
        "t": "p",
        "text": "Open the related lab: one floor can no longer reach a server and you have the readings."
      }
    ],
    "steps": [
      "Establish what works.",
      "Name the faulty layer.",
      "Propose the fix and its verification."
    ]
  },
  {
    "id": "cas",
    "kind": "case",
    "title": "Case study: the site half-loads through the VPN",
    "context": [
      {
        "t": "p",
        "text": "Through a VPN, the login page shows but a file upload hangs. In the office, everything works."
      }
    ],
    "steps": [
      "State a hypothesis and its prediction.",
      "Write the test that confirms it.",
      "Propose two fixes."
    ]
  }
],
  "questions": questions,
  "resources": [
  {
    "title": "RFC 1122: requirements for Internet hosts",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc1122"
  },
  {
    "title": "RFC 3927: IPv4 link-local addresses",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc3927"
  },
  {
    "title": "RFC 1191: path MTU discovery",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc1191"
  },
  {
    "title": "RFC 5737: documentation address blocks",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc5737"
  }
]
};
