import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "b-routage-dynamique-ospf-bgp",
  "lesson": {
    "intro": "A routing table can be filled by hand, but once the network grows or a link fails, routers must talk to each other. Two protocols dominate: OSPF inside an organisation, BGP between organisations and, increasingly, inside data centres. They decide which way traffic goes: a mistake or a fraudulent announcement can cut it or divert it.",
    "sections": [
      {
        "id": "principes",
        "title": "Why dynamic routing",
        "blocks": [
          {
            "t": "p",
            "text": "A static route says: “to reach this prefix, send to that neighbour”. It is simple, predictable and needs no network exchange, which is an advantage on a small link. But it ignores failures further away: the router keeps sending packets down a dead path until someone fixes the configuration."
          },
          {
            "t": "p",
            "text": "A dynamic protocol makes routers exchange reachability information, computes the best paths and recomputes them when the topology changes. The time needed for all routers to regain a consistent view is called convergence. During that delay packets can be lost or loop, which is why it must be measured."
          },
          {
            "t": "def",
            "term": "Interior protocol (IGP)",
            "text": "routing protocol used inside one administrative domain, such as OSPF or IS-IS."
          },
          {
            "t": "def",
            "term": "Autonomous system (AS)",
            "text": "set of networks under one routing policy, identified by an AS number."
          },
          {
            "t": "table",
            "head": [
              "Routing type",
              "Strength",
              "Limit"
            ],
            "rows": [
              [
                "Static",
                "Simple, predictable, no exchange",
                "Does not adapt to distant failures"
              ],
              [
                "Interior dynamic (OSPF)",
                "Automatic convergence",
                "Needs design and monitoring"
              ],
              [
                "Between organisations (BGP)",
                "Fine policy at large scale",
                "A mistake spreads far"
              ]
            ]
          },
          {
            "t": "p",
            "text": "When several sources offer the same prefix, the router first ranks them by a vendor-specific preference, called administrative distance on Cisco devices, then by the protocol metric. The most specific prefix always wins before those comparisons: a /24 route beats a /16 route whatever their origin."
          }
        ]
      },
      {
        "id": "ospf",
        "title": "OSPF: a shared map of the network",
        "blocks": [
          {
            "t": "p",
            "text": "OSPF is a link-state protocol. Each router describes its interfaces and neighbours in advertisements called LSAs, flooded to all routers of the same area. Each therefore builds the same database, then computes its own shortest-path tree with Dijkstra’s algorithm. The metric is a cost, usually inversely proportional to interface speed."
          },
          {
            "t": "p",
            "text": "OSPF runs directly over IP, with protocol number 89, and uses reserved multicast addresses. Two neighbours must agree on several parameters before exchanging databases: area, Hello and Dead intervals, authentication, and network type. A single mismatch and the adjacency does not come up."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Routers exchange Hello packets and discover each other.",
              "They compare parameters and become neighbours.",
              "They describe then complete their link databases.",
              "Each computes its shortest paths and fills its table."
            ]
          },
          {
            "t": "p",
            "text": "On a shared Ethernet segment, OSPF elects a designated router (DR) and a backup (BDR) to avoid every pair of neighbours exchanging everything. Other routers form a full adjacency only with them: seeing two neighbours in “2-Way” state between ordinary routers is therefore normal, not a failure."
          },
          {
            "t": "p",
            "text": "A healthy adjacency shows the “Full” state. A neighbour stuck in “Init” means you hear its Hellos but it does not hear yours; stuck in “ExStart” or “Exchange”, check the maximum packet size (MTU) on both sides first, a frequent and quiet cause."
          }
        ]
      },
      {
        "id": "aires",
        "title": "Areas and OSPF design",
        "blocks": [
          {
            "t": "p",
            "text": "The bigger the link database, the more each change costs in memory and computation. OSPF therefore splits the domain into areas. Every area connects to area 0, called the backbone; an area border router (ABR) links an area to the backbone and can summarise the prefixes it advertises."
          },
          {
            "t": "p",
            "text": "Summarisation is also a stability measure: a small network disappearing inside an area does not force other areas to recompute as long as the aggregate is still advertised. It assumes a hierarchical addressing plan, with contiguous blocks per site."
          },
          {
            "t": "p",
            "text": "Declare as passive the interfaces that lead to workstations and servers. The network is then advertised, but no Hello is sent or accepted: a compromised host cannot pose as a router and inject routes."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "router ospf\n  ospf router-id 10.0.0.1                 ! stable router identifier\n  passive-interface default              ! no adjacency by default\n  no passive-interface eth0              ! only the link to the other router speaks OSPF\n  network 10.0.12.0/30 area 0            ! backbone link\n  network 10.1.10.0/24 area 0            ! user network, advertised but passive",
            "caption": "Commented FRRouting configuration (vtysh)"
          },
          {
            "t": "p",
            "text": "Authentication prevents accepting packets from a device that does not know the key. Prefer cryptographic authentication with the SHA-2 family, defined for OSPFv2 by RFC 5709, over a clear-text password or MD5, and plan key rotation."
          }
        ]
      },
      {
        "id": "bgp",
        "title": "BGP: routing between organisations",
        "blocks": [
          {
            "t": "p",
            "text": "BGP exchanges prefixes between autonomous systems. It does not discover neighbours: each session is configured explicitly between two addresses and carried over TCP, port 179. Between two different ASes we speak of eBGP; inside one AS, of iBGP."
          },
          {
            "t": "p",
            "text": "It is a path-vector protocol: each announcement carries the list of ASes crossed, the AS_PATH. A router rejects an announcement that already contains its own number, which prevents loops. BGP does not seek the fastest path: it applies the policy the operator decided."
          },
          {
            "t": "table",
            "head": [
              "Attribute",
              "Preference",
              "Scope"
            ],
            "rows": [
              [
                "Local preference",
                "Highest",
                "Inside your AS"
              ],
              [
                "AS_PATH",
                "Shortest",
                "Passed to neighbours"
              ],
              [
                "Origin",
                "IGP before incomplete",
                "Carried with the announcement"
              ],
              [
                "MED",
                "Lowest",
                "Hint to the neighbour"
              ],
              [
                "eBGP or iBGP",
                "eBGP preferred",
                "Router’s choice"
              ]
            ]
          },
          {
            "t": "p",
            "text": "The exact tie-break order has further criteria, varying between software, and often starts with a vendor-specific local weight. Keep the idea: local preference, chosen by you for outbound traffic, comes before path length; MED is only a suggestion made to the neighbour for inbound traffic."
          },
          {
            "t": "p",
            "text": "iBGP does not re-advertise to another iBGP peer a route learned by iBGP. You therefore need a full mesh of routers, or route reflectors that relay for the others. Forgetting this rule gives routes visible on one router and missing on its neighbour."
          },
          {
            "t": "example",
            "title": "Example: two Internet exits",
            "blocks": [
              {
                "t": "p",
                "text": "A company is connected to two providers. It wants to exit through the first: it gives its routes a local preference of 200, and 100 to those of the second. If the first link fails, its BGP session expires, its routes disappear and the second path automatically becomes best."
              }
            ]
          }
        ]
      },
      {
        "id": "filtrage",
        "title": "Filtering what you announce and accept",
        "blocks": [
          {
            "t": "p",
            "text": "Most major routing incidents come from wrong announcements accepted without checks. A customer who re-advertises to one provider all routes learned from another unintentionally becomes a transit path: this is a route leak, which can saturate the link and cut services."
          },
          {
            "t": "p",
            "text": "RFC 8212 sets a cautious behaviour: without an explicit import or export policy on an eBGP session, a conforming router neither accepts nor advertises routes. Check this behaviour on your devices, as older versions accept everything by default. RFC 7454 gathers operational good practice."
          },
          {
            "t": "list",
            "ordered": false,
            "items": [
              "Announce only your own prefixes and your customers’.",
              "Refuse inbound private or reserved prefixes, and your own.",
              "Limit the number of prefixes received per neighbour.",
              "Maintain the lists from a source of truth and review them."
            ]
          },
          {
            "t": "code",
            "lang": "text",
            "code": "ip prefix-list NOS-PREFIXES seq 10 permit 203.0.113.0/24   ! our block (documentation range)\nroute-map VERS-FAI permit 10\n  match ip address prefix-list NOS-PREFIXES                ! everything else is implicitly denied\nrouter bgp 64500\n  neighbor 198.51.100.1 remote-as 64501\n  neighbor 198.51.100.1 maximum-prefix 100                 ! guard against a leak\n  address-family ipv4 unicast\n    neighbor 198.51.100.1 route-map VERS-FAI out",
            "caption": "Explicit eBGP policy (FRRouting)"
          },
          {
            "t": "p",
            "text": "RPKI origin validation (RFC 6811) checks that an AS is authorised to announce a prefix, from signed attestations. An “invalid” announcement can be rejected. It does not validate the full path; the BGP roles of RFC 9234 help detect leaks, and BGPsec (RFC 8205), which signs the path, remains very little deployed."
          }
        ]
      },
      {
        "id": "sessions",
        "title": "Protecting sessions and the control plane",
        "blocks": [
          {
            "t": "p",
            "text": "A broken BGP session withdraws thousands of routes. Protect the TCP connection with TCP-AO (RFC 5925), which replaces the old MD5 option still widely used. Add GTSM (RFC 5082): by requiring the maximum IP time-to-live on arrival, you refuse packets sent from several hops away."
          },
          {
            "t": "p",
            "text": "The router’s processor is the resource to defend. Use access lists to limit which addresses can reach management and routing ports, and rate-limit traffic destined to the router itself, often called control-plane protection."
          },
          {
            "t": "p",
            "text": "Fast failure detection can rely on BFD (RFC 5880), which exchanges small messages at high frequency and warns OSPF or BGP well before their own timers expire. Too aggressive a setting, however, causes drops on a merely busy link: measure before tightening."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Warning",
            "text": "Never enable authentication or a filter on a production session without a maintenance window, fallback access and a ready rollback configuration."
          }
        ]
      },
      {
        "id": "diagnostic",
        "title": "Diagnosing a routing failure",
        "blocks": [
          {
            "t": "p",
            "text": "Work from the bottom up. Is the interface up? Does the neighbour answer on the link? Is the adjacency or session established? Is the route received, then installed in the table? Finally, is there a return path? One-way communication is very often a missing return route or asymmetric filtering."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "show ip ospf neighbor          ! adjacency states\nshow ip ospf database          ! advertisements known in the area\nshow bgp summary               ! sessions, uptime and number of prefixes received\nshow bgp ipv4 unicast 203.0.113.0/24   ! available paths for a prefix\nshow ip route 203.0.113.0      ! route actually installed",
            "caption": "Verification commands (FRRouting)"
          },
          {
            "t": "p",
            "text": "In a BGP summary, a number in the last column gives the prefixes received on an established session; a word such as “Active” or “Idle” instead means the session is not up, “Active” not meaning that all is well. Then check the neighbour address, its AS number, reachability of port 179 and authentication."
          },
          {
            "t": "p",
            "text": "Continuously monitor the number of neighbours, state changes, prefix counts and how your blocks are seen from outside. A sudden jump in prefix count, or a more specific prefix than yours announced by an unknown AS, must trigger an alert and a procedure known in advance."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Key point",
            "text": "Safe routing combines explicit filters, session authentication, passive interfaces, monitoring and the ability to roll back."
          }
        ]
      },
      {
        "id": "conception",
        "title": "Designing a routing change without outage",
        "blocks": [
          {
            "t": "p",
            "text": "A routing change is prepared like a production release. Describe the expected state before and after: neighbours, prefix counts, preferred path for a few witness destinations. Save the configuration, plan out-of-band access and define the sign at which you will roll back."
          },
          {
            "t": "p",
            "text": "Test first on a mock-up or a virtual lab with FRRouting, which can reproduce several routers on one machine. Then apply in stages, one device at a time, checking after each that the witness destinations answer both ways. Automation that pushes the same error to every router turns a typo into a general outage."
          },
          {
            "t": "p",
            "text": "After the change, compare the readings with the earlier ones and keep them with the change request. This record quickly explains a later incident and serves as a reference for the next change."
          }
        ]
      }
    ],
    "useCases": [
      "Linking several company sites with automatic convergence.",
      "Connecting to two Internet providers with a preferred exit and a backup.",
      "Investigating a prefix hijack or leak."
    ],
    "commonMistakes": [
      "Leaving OSPF active on user networks.",
      "Opening an eBGP session without explicit inbound and outbound filters.",
      "Forgetting the return path during diagnosis."
    ],
    "bestPractices": [
      "Filter with prefix lists and set a maximum prefix count.",
      "Authenticate adjacencies and sessions, then monitor their state changes.",
      "Prepare rollback and out-of-band access before any change."
    ],
    "keyPoints": [
      "OSPF shares a map of links; BGP exchanges paths according to policy.",
      "The most specific prefix wins over the route source.",
      "RPKI validation checks the origin, not the whole path."
    ]
  },
  "practice": [
    {
      "id": "adjacence",
      "kind": "guided",
      "title": "An OSPF adjacency that will not come up",
      "context": [
        {
          "t": "p",
          "text": "Two routers R1 and R2 are joined by a direct link. `show ip ospf neighbor` shows R2 stuck in ExStart for ten minutes. R1 has an MTU of 1500 on the interface, R2 an MTU of 1400."
        }
      ],
      "steps": [
        "Say what the ExStart state proves about the parameters already checked.",
        "Identify the most likely cause and fix it.",
        "State how to confirm recovery."
      ]
    },
    {
      "id": "fuite",
      "kind": "case",
      "title": "Case study: preventing a route leak",
      "context": [
        {
          "t": "p",
          "text": "AS 64500 is a customer of two providers (64501 and 64502) and owns block 203.0.113.0/24. No outbound policy is configured on its eBGP sessions, on old software that announces everything by default."
        }
      ],
      "steps": [
        "Describe what will happen once it receives both providers’ routes.",
        "Write the outbound rule to apply.",
        "Add two independent safeguards."
      ]
    },
      {
        "id": "cas-changement-routage",
        "kind": "case",
        "title": "Preparing a provider switch",
        "context": [
          {
            "t": "p",
            "text": "Outbound traffic must move from provider A to provider B tonight."
          }
        ],
        "steps": [
          "Describe the expected state before and after.",
          "Choose the attribute to change and justify.",
          "Set the rollback criterion."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "RFC 2328: OSPF Version 2",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc2328"
    },
    {
      "title": "RFC 4271: BGP-4",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc4271"
    },
    {
      "title": "RFC 7454: BGP operations and security",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc7454"
    },
    {
      "title": "RFC 8212: default eBGP policy",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc8212"
    },
    {
      "title": "RFC 6811: prefix origin validation",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc6811"
    }
  ]
};
