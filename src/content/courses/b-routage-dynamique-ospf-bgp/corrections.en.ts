// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "b-routage-dynamique-ospf-bgp",
  questions: {
    "ospf-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Each router floods LSAs in its area, builds the same database and then computes its shortest paths.",
      "whyWrong": {
        "a": "That is the distance-vector principle.",
        "c": "OSPF relies on no central server.",
        "b": "AS_PATH belongs to BGP."
      }
    },
    "ospf-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "OSPF is carried directly in IP as protocol 89, without TCP or UDP.",
      "whyWrong": {
        "d": "179 is BGP’s TCP port.",
        "c": "17 denotes UDP.",
        "b": "6 denotes TCP."
      }
    },
    "ospf-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "The DR and BDR centralise exchanges on the segment and avoid a full mesh of adjacencies.",
      "whyWrong": {
        "c": "OSPF does not encrypt advertisements.",
        "a": "The DR has no role towards the Internet.",
        "d": "Each router still computes its own paths."
      }
    },
    "ospf-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "They form a full adjacency only with the DR and BDR. Seeing 2-Way between them is expected."
    },
    "ospf-q5": {
      "type": "short",
      "accepted": [
        "0",
        "0.0.0.0",
        "zero"
      ],
      "explanation": "All other areas connect to area 0. It is the backbone of the domain."
    },
    "ospf-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "A passive interface prevents a host on the network from becoming an OSPF neighbour.",
      "whyWrong": {
        "b": "The network remains advertised.",
        "a": "No Hello is processed, so no neighbour.",
        "d": "There is no such switch."
      }
    },
    "ospf-q7": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Area, timers and authentication are among the neighbourship conditions.",
      "whyWrong": {
        "b": "The host name is not compared.",
        "c": "OSPF is an interoperable standard."
      }
    },
    "ospf-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "An MTU mismatch typically blocks the database description exchange.",
      "whyWrong": {
        "c": "It plays no part in an OSPF adjacency.",
        "d": "OSPF does not use DNS.",
        "a": "That guard concerns BGP."
      }
    },
    "ospf-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "In Init, our identifier is not yet listed in the received Hellos.",
      "whyWrong": {
        "a": "The synchronised state is Full.",
        "d": "Init precedes any useful election.",
        "b": "OSPF does not use TCP."
      }
    },
    "ospf-q10": {
      "type": "open",
      "model": "The aggregate stays advertised when an internal subnet disappears: other areas need not recompute, databases are smaller, provided addressing is contiguous.",
      "criteria": [
        "Mentions limiting the propagation of changes",
        "Mentions the need for hierarchical addressing"
      ],
      "explanation": "Summarisation contains local instability and shrinks databases. Other areas see a stable prefix."
    },
    "ospf-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "BGP neighbours are configured explicitly and talk over TCP 179. Nothing is discovered automatically.",
      "whyWrong": {
        "b": "520 is RIP’s port.",
        "a": "That is OSPF’s transport.",
        "c": "161 is SNMP’s port."
      }
    },
    "ospf-q12": {
      "type": "single",
      "correct": "a",
      "explanation": "Finding one’s own AS in the path reveals a loop. The announcement is then rejected.",
      "whyWrong": {
        "d": "That election belongs to OSPF.",
        "b": "That limit is RIP’s.",
        "c": "AS_PATH is not encrypted."
      }
    },
    "ospf-q13": {
      "type": "single",
      "correct": "b",
      "explanation": "Local preference is shared inside the AS and precedes path length.",
      "whyWrong": {
        "c": "MED suggests an entry to the neighbour, and the lowest is preferred.",
        "d": "It detects session loss and does not select paths.",
        "a": "It is only a late tie-break, where the lowest usually wins."
      }
    },
    "ospf-q14": {
      "type": "truefalse",
      "correct": true,
      "explanation": "AS_PATH length is the usual next criterion. It reflects neither speed nor latency."
    },
    "ospf-q15": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The rule forbids it, hence full mesh or route reflectors. This avoids loops inside the AS."
    },
    "ospf-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "Without a reflector, R2 does not relay an iBGP route to R3. You need a reflector or a direct session between R1 and R3.",
      "whyWrong": {
        "d": "The backbone is always area 0, and it does not filter iBGP.",
        "c": "RPKI encrypts nothing.",
        "b": "BGP uses TCP 179; 89 is OSPF’s protocol."
      }
    },
    "ospf-q17": {
      "type": "short",
      "accepted": [
        "eBGP",
        "e-bgp",
        "external bgp"
      ],
      "explanation": "It is eBGP between ASes and iBGP inside one AS. Re-advertisement rules differ between the two."
    },
    "ospf-q18": {
      "type": "single",
      "correct": "d",
      "explanation": "Active means a connection attempt, not normal operation. Look for why the connection fails.",
      "whyWrong": {
        "a": "An established session shows the number of prefixes received.",
        "b": "BGP elects no designated router.",
        "c": "This state says nothing about validation."
      }
    },
    "ospf-q19": {
      "type": "single",
      "correct": "c",
      "explanation": "A leak spreads routes learned from one neighbour to another that should not receive them.",
      "whyWrong": {
        "d": "That is a secret compromise, not a route leak.",
        "a": "That is a transient effect.",
        "b": "Publishing an attestation is good practice."
      }
    },
    "ospf-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Default denial forces you to state what is exchanged. An omission then no longer becomes a leak.",
      "whyWrong": {
        "c": "That is the old dangerous behaviour.",
        "d": "The session can stay established.",
        "b": "The RFC provides no such sorting."
      }
    },
    "ospf-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "Validation compares the announcement with signed origin authorisations.",
      "whyWrong": {
        "b": "Path signing belongs to BGPsec.",
        "d": "RPKI does not encrypt traffic.",
        "a": "Capacity is not checked."
      }
    },
    "ospf-q22": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It checks the origin, not the whole path. A forged path with the right origin is still accepted."
    },
    "ospf-q23": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Filters, limits and origin validation complement one another. None is enough on its own.",
      "whyWrong": {
        "b": "It delays detection without filtering.",
        "c": "It removes visibility."
      }
    },
    "ospf-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "TCP-AO authenticates segments with stronger algorithms and allows key changes.",
      "whyWrong": {
        "a": "TLS 1.0 is obsolete and is not that mechanism.",
        "b": "Telnet does not authenticate TCP segments.",
        "c": "NAT authenticates nothing."
      }
    },
    "ospf-q25": {
      "type": "single",
      "correct": "b",
      "explanation": "A packet from far away crosses routers that decrement its time-to-live.",
      "whyWrong": {
        "c": "Size says nothing about distance.",
        "a": "MED is a routing attribute.",
        "d": "GTSM has no notion of time of day."
      }
    },
    "ospf-q26": {
      "type": "truefalse",
      "correct": true,
      "explanation": "BFD exchanges frequent messages and notifies the routing protocol."
    },
    "ospf-q27": {
      "type": "open",
      "model": "Explicit inbound and outbound filters, prefix limit, TCP-AO or failing that MD5 authentication, GTSM, RPKI validation, restricted access to port 179, monitoring and rollback.",
      "criteria": [
        "Proposes route filters both ways",
        "Protects the session and plans monitoring"
      ],
      "explanation": "Defence combines filtering, session protection and observation. Each layer covers the limits of the others."
    },
    "ospf-q28": {
      "type": "single",
      "correct": "a",
      "explanation": "The longest matching prefix always wins. Protocol preference only ranks identical prefixes.",
      "whyWrong": {
        "d": "Wider coverage is less specific.",
        "b": "Age does not come before specificity.",
        "c": "Load sharing requires identical prefixes."
      }
    },
    "ospf-q29": {
      "type": "single",
      "correct": "b",
      "explanation": "Always check the path both ways. Filtering can differ by direction.",
      "whyWrong": {
        "d": "Proper synchronisation cuts nothing.",
        "c": "The number’s value has no such effect.",
        "a": "That is a normal routing condition."
      }
    },
    "ospf-q30": {
      "type": "short",
      "accepted": [
        "show ip ospf neighbor",
        "sh ip ospf neighbor",
        "show ip ospf neigh"
      ],
      "explanation": "`show ip ospf neighbor` shows the state of each neighbour. The Full state indicates a complete adjacency."
    },
    "ospf-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Session state and exchanged content are two separate checks. Read the number of prefixes received."
    },
    "ospf-q32": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Volume, origin and instability are the signals to watch. Each calls for immediate checking.",
      "whyWrong": {
        "b": "That is the expected behaviour."
      }
    },
    "ospf-q33": {
      "type": "single",
      "correct": "d",
      "explanation": "Before and after readings give comparable evidence. Without an initial reading nothing can be compared.",
      "whyWrong": {
        "c": "Valid syntax can produce wrong routing.",
        "a": "No calls prove nothing.",
        "b": "That creates an outage and brings no evidence."
      }
    },
    "ospf-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Overly aggressive timers cause false failures on a busy link. The setting must be measured on the real link."
    },
    "ospf-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "RFC 5709 defines HMAC-SHA for OSPFv2 cryptographic authentication.",
      "whyWrong": {
        "b": "RC4 is not used and is obsolete.",
        "a": "RFC 5709 provides no asymmetric signature.",
        "d": "That old mode is no protection."
      }
    },
    "ospf-q36": {
      "type": "single",
      "correct": "c",
      "explanation": "Dijkstra computes the shortest-path tree from the database. It is run again when the topology changes.",
      "whyWrong": {
        "b": "Diffie-Hellman",
        "d": "Bubble sort",
        "a": "RPKI validation"
      }
    },
    "ospf-q37": {
      "type": "single",
      "correct": "d",
      "explanation": "The ABR connects areas to area 0 and can summarise their prefixes.",
      "whyWrong": {
        "c": "It translates private addresses to the outside",
        "a": "It opens TCP sessions with providers",
        "b": "It signs prefix origin attestations"
      }
    },
    "ospf-q38": {
      "type": "single",
      "correct": "b",
      "explanation": "Local preference precedes path length. It expresses your outbound policy.",
      "whyWrong": {
        "d": "The MED received from the neighbour",
        "a": "The lowest router identifier",
        "c": "Whether the peer is internal or external"
      }
    },
    "ospf-q39": {
      "type": "single",
      "correct": "a",
      "explanation": "Beyond the threshold the router alerts or drops the session. A leak then cannot fill the table without limit.",
      "whyWrong": {
        "d": "To encrypt the routing session content",
        "b": "To speed up designated router election",
        "c": "To replace prefix list filtering"
      }
    },
    "ospf-q40": {
      "type": "single",
      "correct": "d",
      "explanation": "The transport must work first. Check routing, filters and that the neighbour listens.",
      "whyWrong": {
        "c": "The length of paths received from the absent neighbour",
        "b": "The local preference of routes learned from it",
        "a": "The OSPF area declared for that external address"
      }
    },
    "ospf-q41": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Each session is declared with the neighbour’s address and AS. An undeclared neighbour is ignored."
    },
    "ospf-q42": {
      "type": "short",
      "accepted": [
        "RPKI"
      ],
      "explanation": "RPKI carries the signed attestations used for origin validation."
    }
  },
};
