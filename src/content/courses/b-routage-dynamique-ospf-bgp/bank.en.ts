import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "ospf-q1",
    "d": 1,
    "s": [
      "ospf-base"
    ],
    "p": "How does an OSPF router obtain its view of the network?",
    "t": "single",
    "o": [
      "By assembling the link-state advertisements of the area",
      "By receiving only the distance each neighbour advertises",
      "By querying a central route server",
      "By reading the AS numbers crossed"
    ],
    "e": "Each router floods LSAs in its area, builds the same database and then computes its shortest paths.",
    "w": {
      "1": "That is the distance-vector principle.",
      "2": "OSPF relies on no central server.",
      "3": "AS_PATH belongs to BGP."
    }
  },
  {
    "id": "ospf-q2",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "Which IP protocol number does OSPF use?",
    "t": "single",
    "o": [
      "89",
      "179",
      "17",
      "6"
    ],
    "e": "OSPF is carried directly in IP as protocol 89, without TCP or UDP.",
    "w": {
      "1": "179 is BGP’s TCP port.",
      "2": "17 denotes UDP.",
      "3": "6 denotes TCP."
    }
  },
  {
    "id": "ospf-q3",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "What is the designated router election on a shared segment for?",
    "t": "single",
    "o": [
      "To reduce the number of full adjacencies to maintain",
      "To encrypt the advertisements exchanged between all segment neighbours",
      "To choose the cheapest Internet path",
      "To replace the shortest-path computation"
    ],
    "e": "The DR and BDR centralise exchanges on the segment and avoid a full mesh of adjacencies.",
    "w": {
      "1": "OSPF does not encrypt advertisements.",
      "2": "The DR has no role towards the Internet.",
      "3": "Each router still computes its own paths."
    }
  },
  {
    "id": "ospf-q4",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "Two ordinary routers on one segment can stay in 2-Way state without it being a fault.",
    "t": "truefalse",
    "v": true,
    "e": "They form a full adjacency only with the DR and BDR. Seeing 2-Way between them is expected."
  },
  {
    "id": "ospf-q5",
    "d": 1,
    "s": [
      "ospf-base"
    ],
    "p": "What is the number of the OSPF backbone area?",
    "t": "short",
    "a": [
      "0",
      "0.0.0.0",
      "zero"
    ],
    "ph": "a number",
    "e": "All other areas connect to area 0. It is the backbone of the domain."
  },
  {
    "id": "ospf-q6",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "What is the effect of a passive OSPF interface?",
    "t": "single",
    "o": [
      "Its network is advertised, with no adjacency on the interface",
      "Its network disappears from all area advertisements",
      "It receives routes but no longer sends any",
      "It switches automatically to BGP"
    ],
    "e": "A passive interface prevents a host on the network from becoming an OSPF neighbour.",
    "w": {
      "1": "The network remains advertised.",
      "2": "No Hello is processed, so no neighbour.",
      "3": "There is no such switch."
    }
  },
  {
    "id": "ospf-q7",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "Which parameters must match to form an OSPF neighbourship?",
    "t": "multi",
    "o": [
      "The area identifier",
      "The Hello and Dead intervals",
      "The authentication type and key",
      "The routers’ host names",
      "The hardware vendor"
    ],
    "k": 3,
    "e": "Area, timers and authentication are among the neighbourship conditions.",
    "w": {
      "3": "The host name is not compared.",
      "4": "OSPF is an interoperable standard."
    }
  },
  {
    "id": "ospf-q8",
    "d": 3,
    "s": [
      "route-diag"
    ],
    "p": "An OSPF neighbour stays stuck in ExStart. What to check first?",
    "t": "single",
    "o": [
      "That the MTU of both interfaces matches",
      "The local preference configured in BGP",
      "The presence of a DNS record for the neighbour",
      "The maximum number of received prefixes"
    ],
    "e": "An MTU mismatch typically blocks the database description exchange.",
    "w": {
      "1": "It plays no part in an OSPF adjacency.",
      "2": "OSPF does not use DNS.",
      "3": "That guard concerns BGP."
    }
  },
  {
    "id": "ospf-q9",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "A neighbour stays in Init state. What does it indicate?",
    "t": "single",
    "o": [
      "Its Hellos arrive, but ours do not reach it",
      "Both databases are already synchronised",
      "The designated router has just been elected",
      "The routing TCP session is established"
    ],
    "e": "In Init, our identifier is not yet listed in the received Hellos.",
    "w": {
      "1": "The synchronised state is Full.",
      "2": "Init precedes any useful election.",
      "3": "OSPF does not use TCP."
    }
  },
  {
    "id": "ospf-q10",
    "d": 3,
    "s": [
      "ospf-base"
    ],
    "p": "Explain why summarising routes between areas improves stability.",
    "t": "open",
    "m": "The aggregate stays advertised when an internal subnet disappears: other areas need not recompute, databases are smaller, provided addressing is contiguous.",
    "c": [
      "Mentions limiting the propagation of changes",
      "Mentions the need for hierarchical addressing"
    ],
    "e": "Summarisation contains local instability and shrinks databases. Other areas see a stable prefix."
  },
  {
    "id": "ospf-q11",
    "d": 1,
    "s": [
      "bgp-base"
    ],
    "p": "Which transport does a BGP session use?",
    "t": "single",
    "o": [
      "TCP on port 179",
      "UDP on port 520",
      "IP protocol 89 directly",
      "UDP on port 161"
    ],
    "e": "BGP neighbours are configured explicitly and talk over TCP 179. Nothing is discovered automatically.",
    "w": {
      "1": "520 is RIP’s port.",
      "2": "That is OSPF’s transport.",
      "3": "161 is SNMP’s port."
    }
  },
  {
    "id": "ospf-q12",
    "d": 2,
    "s": [
      "bgp-base"
    ],
    "p": "How does BGP avoid loops between autonomous systems?",
    "t": "single",
    "o": [
      "By rejecting an AS_PATH containing its own number",
      "By electing a designated router for every autonomous system",
      "By limiting each announcement to fifteen hops",
      "By encrypting the list of crossed systems"
    ],
    "e": "Finding one’s own AS in the path reveals a loop. The announcement is then rejected.",
    "w": {
      "1": "That election belongs to OSPF.",
      "2": "That limit is RIP’s.",
      "3": "AS_PATH is not encrypted."
    }
  },
  {
    "id": "ospf-q13",
    "d": 2,
    "s": [
      "bgp-base"
    ],
    "p": "Which attribute chooses your preferred exit inside your AS?",
    "t": "single",
    "o": [
      "Local preference, the highest",
      "The MED advertised to the neighbour, the highest",
      "The hold timer, the shortest",
      "The router identifier, the highest"
    ],
    "e": "Local preference is shared inside the AS and precedes path length.",
    "w": {
      "1": "MED suggests an entry to the neighbour, and the lowest is preferred.",
      "2": "It detects session loss and does not select paths.",
      "3": "It is only a late tie-break, where the lowest usually wins."
    }
  },
  {
    "id": "ospf-q14",
    "d": 2,
    "s": [
      "bgp-base"
    ],
    "p": "With equal local preference, BGP generally favours the shortest AS_PATH.",
    "t": "truefalse",
    "v": true,
    "e": "AS_PATH length is the usual next criterion. It reflects neither speed nor latency."
  },
  {
    "id": "ospf-q15",
    "d": 3,
    "s": [
      "bgp-base"
    ],
    "p": "A router freely re-advertises iBGP-learned routes to its iBGP peers.",
    "t": "truefalse",
    "v": false,
    "e": "The rule forbids it, hence full mesh or route reflectors. This avoids loops inside the AS."
  },
  {
    "id": "ospf-q16",
    "d": 3,
    "s": [
      "bgp-base"
    ],
    "p": "A route exists on R1 but not on R3, both linked to R2 by iBGP in the same AS. What is a likely cause?",
    "t": "single",
    "o": [
      "R2 is not a reflector and the iBGP mesh is incomplete",
      "R3 uses an OSPF backbone area different from the usual area zero",
      "RPKI validation encrypts the route between R1 and R2",
      "TCP port 89 is filtered between routers"
    ],
    "e": "Without a reflector, R2 does not relay an iBGP route to R3. You need a reflector or a direct session between R1 and R3.",
    "w": {
      "1": "The backbone is always area 0, and it does not filter iBGP.",
      "2": "RPKI encrypts nothing.",
      "3": "BGP uses TCP 179; 89 is OSPF’s protocol."
    }
  },
  {
    "id": "ospf-q17",
    "d": 2,
    "s": [
      "bgp-base"
    ],
    "p": "What is a BGP session between two different autonomous systems called?",
    "t": "short",
    "a": [
      "eBGP",
      "e-bgp",
      "external bgp"
    ],
    "ph": "an acronym",
    "e": "It is eBGP between ASes and iBGP inside one AS. Re-advertisement rules differ between the two."
  },
  {
    "id": "ospf-q18",
    "d": 1,
    "s": [
      "bgp-base"
    ],
    "p": "In a BGP summary, what does the Active state of a neighbour mean?",
    "t": "single",
    "o": [
      "The session is not established and the router is still trying",
      "The session is established and actively exchanging routes",
      "The neighbour has become the segment’s designated router",
      "All the neighbour’s routes passed RPKI validation"
    ],
    "e": "Active means a connection attempt, not normal operation. Look for why the connection fails.",
    "w": {
      "1": "An established session shows the number of prefixes received.",
      "2": "BGP elects no designated router.",
      "3": "This state says nothing about validation."
    }
  },
  {
    "id": "ospf-q19",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "What is a route leak?",
    "t": "single",
    "o": [
      "Re-advertising routes beyond their intended scope",
      "Theft of a session authentication key",
      "Packet loss while the network converges",
      "Publishing prefixes in a registry"
    ],
    "e": "A leak spreads routes learned from one neighbour to another that should not receive them.",
    "w": {
      "1": "That is a secret compromise, not a route leak.",
      "2": "That is a transient effect.",
      "3": "Publishing an attestation is good practice."
    }
  },
  {
    "id": "ospf-q20",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "What does RFC 8212 require for an eBGP session without explicit policy?",
    "t": "single",
    "o": [
      "No route is accepted or advertised",
      "All routes are accepted and re-advertised",
      "The session is closed after thirty seconds",
      "Only the shortest routes are kept"
    ],
    "e": "Default denial forces you to state what is exchanged. An omission then no longer becomes a leak.",
    "w": {
      "1": "That is the old dangerous behaviour.",
      "2": "The session can stay established.",
      "3": "The RFC provides no such sorting."
    }
  },
  {
    "id": "ospf-q21",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "What does RPKI origin validation check?",
    "t": "single",
    "o": [
      "That the origin AS is authorised to announce the prefix",
      "That every hop along the path has signed the received announcement",
      "That the prefix’s traffic is encrypted end to end",
      "That the neighbour has enough capacity"
    ],
    "e": "Validation compares the announcement with signed origin authorisations.",
    "w": {
      "1": "Path signing belongs to BGPsec.",
      "2": "RPKI does not encrypt traffic.",
      "3": "Capacity is not checked."
    }
  },
  {
    "id": "ospf-q22",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "RPKI origin validation alone protects against any AS_PATH manipulation.",
    "t": "truefalse",
    "v": false,
    "e": "It checks the origin, not the whole path. A forged path with the right origin is still accepted."
  },
  {
    "id": "ospf-q23",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "Which measures limit the damage of a bad announcement?",
    "t": "multi",
    "o": [
      "Inbound and outbound prefix lists",
      "A maximum prefix count per neighbour",
      "RPKI origin validation",
      "A much longer hold timer",
      "Disabling router logs"
    ],
    "k": 3,
    "e": "Filters, limits and origin validation complement one another. None is enough on its own.",
    "w": {
      "3": "It delays detection without filtering.",
      "4": "It removes visibility."
    }
  },
  {
    "id": "ospf-q24",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "Which protection replaces the MD5 option for routing TCP sessions?",
    "t": "single",
    "o": [
      "TCP-AO, defined by RFC 5925",
      "TLS 1.0 added on port 179",
      "Telnet with a password",
      "Address translation between neighbours"
    ],
    "e": "TCP-AO authenticates segments with stronger algorithms and allows key changes.",
    "w": {
      "1": "TLS 1.0 is obsolete and is not that mechanism.",
      "2": "Telnet does not authenticate TCP segments.",
      "3": "NAT authenticates nothing."
    }
  },
  {
    "id": "ospf-q25",
    "d": 3,
    "s": [
      "route-secu"
    ],
    "p": "What principle does GTSM rely on for a directly connected neighbour?",
    "t": "single",
    "o": [
      "Refusing packets whose time-to-live has decreased",
      "Refusing packets whose size exceeds the MTU of the link",
      "Refusing announcements whose MED is not zero",
      "Refusing sessions opened outside working hours"
    ],
    "e": "A packet from far away crosses routers that decrement its time-to-live.",
    "w": {
      "1": "Size says nothing about distance.",
      "2": "MED is a routing attribute.",
      "3": "GTSM has no notion of time of day."
    }
  },
  {
    "id": "ospf-q26",
    "d": 1,
    "s": [
      "route-secu"
    ],
    "p": "BFD detects a lost neighbour faster than the protocol timers alone.",
    "t": "truefalse",
    "v": true,
    "e": "BFD exchanges frequent messages and notifies the routing protocol."
  },
  {
    "id": "ospf-q27",
    "d": 3,
    "s": [
      "route-secu"
    ],
    "p": "Propose a protection plan for an eBGP session with a provider.",
    "t": "open",
    "m": "Explicit inbound and outbound filters, prefix limit, TCP-AO or failing that MD5 authentication, GTSM, RPKI validation, restricted access to port 179, monitoring and rollback.",
    "c": [
      "Proposes route filters both ways",
      "Protects the session and plans monitoring"
    ],
    "e": "Defence combines filtering, session protection and observation. Each layer covers the limits of the others."
  },
  {
    "id": "ospf-q28",
    "d": 1,
    "s": [
      "route-diag"
    ],
    "p": "Two routes lead to an address: 10.0.0.0/16 and 10.0.5.0/24. Which is used for 10.0.5.9?",
    "t": "single",
    "o": [
      "The /24 route, because it is more specific",
      "The /16 route, because it covers more hosts",
      "The one the router learned first",
      "Both, one packet in two"
    ],
    "e": "The longest matching prefix always wins. Protocol preference only ranks identical prefixes.",
    "w": {
      "1": "Wider coverage is less specific.",
      "2": "Age does not come before specificity.",
      "3": "Load sharing requires identical prefixes."
    }
  },
  {
    "id": "ospf-q29",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "Traffic leaves for a site but no reply comes back. What to suspect first?",
    "t": "single",
    "o": [
      "A missing return route or asymmetric filtering",
      "A link database too well synchronised",
      "A too small AS number on the provider side",
      "A local prefix announced most specifically"
    ],
    "e": "Always check the path both ways. Filtering can differ by direction.",
    "w": {
      "1": "Proper synchronisation cuts nothing.",
      "2": "The number’s value has no such effect.",
      "3": "That is a normal routing condition."
    }
  },
  {
    "id": "ospf-q30",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "Which FRRouting command lists OSPF adjacencies?",
    "t": "short",
    "a": [
      "show ip ospf neighbor",
      "sh ip ospf neighbor",
      "show ip ospf neigh"
    ],
    "ph": "command",
    "e": "`show ip ospf neighbor` shows the state of each neighbour. The Full state indicates a complete adjacency."
  },
  {
    "id": "ospf-q31",
    "d": 1,
    "s": [
      "route-diag"
    ],
    "p": "An established BGP session can still receive no prefix because of a filter.",
    "t": "truefalse",
    "v": true,
    "e": "Session state and exchanged content are two separate checks. Read the number of prefixes received."
  },
  {
    "id": "ospf-q32",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "Which signs justify opening a routing incident?",
    "t": "multi",
    "o": [
      "A sudden jump in received prefixes",
      "A more specific prefix than yours from an unknown AS",
      "Repeated state changes of a neighbour",
      "An OSPF adjacency stable in Full for a month"
    ],
    "k": 3,
    "e": "Volume, origin and instability are the signals to watch. Each calls for immediate checking.",
    "w": {
      "3": "That is the expected behaviour."
    }
  },
  {
    "id": "ospf-q33",
    "d": 3,
    "s": [
      "route-diag"
    ],
    "p": "After a change, which check best proves the result?",
    "t": "single",
    "o": [
      "Comparing neighbours, prefixes and witness destinations with earlier readings",
      "Seeing that the configuration command displayed no syntax error at all on screen",
      "Waiting a day with no user calls",
      "Rebooting every router to clear the tables"
    ],
    "e": "Before and after readings give comparable evidence. Without an initial reading nothing can be compared.",
    "w": {
      "1": "Valid syntax can produce wrong routing.",
      "2": "No calls prove nothing.",
      "3": "That creates an outage and brings no evidence."
    }
  },
  {
    "id": "ospf-q34",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "Faster convergence is always better, with no drawback.",
    "t": "truefalse",
    "v": false,
    "e": "Overly aggressive timers cause false failures on a busy link. The setting must be measured on the real link."
  },
  {
    "id": "ospf-q35",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "Which algorithm family does RFC 5709 add to OSPFv2 authentication?",
    "t": "single",
    "o": [
      "The SHA functions with HMAC",
      "The RC4 stream cipher",
      "An RSA signature on each packet",
      "A clear-text password"
    ],
    "e": "RFC 5709 defines HMAC-SHA for OSPFv2 cryptographic authentication.",
    "w": {
      "1": "RC4 is not used and is obsolete.",
      "2": "RFC 5709 provides no asymmetric signature.",
      "3": "That old mode is no protection."
    }
  },
  {
    "id": "ospf-q36",
    "d": 1,
    "s": [
      "ospf-base"
    ],
    "p": "Which algorithm does an OSPF router apply to its link database?",
    "t": "single",
    "o": [
      "Dijkstra",
      "Diffie-Hellman",
      "Le tri à bulles",
      "La validation RPKI"
    ],
    "e": "Dijkstra computes the shortest-path tree from the database. It is run again when the topology changes.",
    "w": {
      "1": "Diffie-Hellman",
      "2": "Bubble sort",
      "3": "RPKI validation"
    }
  },
  {
    "id": "ospf-q37",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "What does an area border router do?",
    "t": "single",
    "o": [
      "It links an area to the backbone",
      "Il traduit les adresses privées vers l’extérieur",
      "Il ouvre les sessions TCP avec les fournisseurs",
      "Il signe les attestations d’origine des préfixes"
    ],
    "e": "The ABR connects areas to area 0 and can summarise their prefixes.",
    "w": {
      "1": "It translates private addresses to the outside",
      "2": "It opens TCP sessions with providers",
      "3": "It signs prefix origin attestations"
    }
  },
  {
    "id": "ospf-q38",
    "d": 2,
    "s": [
      "bgp-base"
    ],
    "p": "Which of these criteria is compared before AS_PATH length?",
    "t": "single",
    "o": [
      "Local preference",
      "Le MED reçu du système voisin",
      "L’identifiant le plus bas du routeur",
      "Le caractère interne ou externe du pair"
    ],
    "e": "Local preference precedes path length. It expresses your outbound policy.",
    "w": {
      "1": "The MED received from the neighbour",
      "2": "The lowest router identifier",
      "3": "Whether the peer is internal or external"
    }
  },
  {
    "id": "ospf-q39",
    "d": 3,
    "s": [
      "route-secu"
    ],
    "p": "Why limit the number of prefixes received from a neighbour?",
    "t": "single",
    "o": [
      "To contain a massive leak",
      "Pour chiffrer le contenu de la session de routage",
      "Pour accélérer l’élection du routeur désigné",
      "Pour remplacer le filtrage par listes de préfixes"
    ],
    "e": "Beyond the threshold the router alerts or drops the session. A leak then cannot fill the table without limit.",
    "w": {
      "1": "To encrypt the routing session content",
      "2": "To speed up designated router election",
      "3": "To replace prefix list filtering"
    }
  },
  {
    "id": "ospf-q40",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "Which check precedes studying BGP attributes when a neighbour does not come up?",
    "t": "single",
    "o": [
      "Reachability of port 179",
      "La longueur des chemins reçus du voisin absent",
      "La préférence locale des routes apprises de lui",
      "L’aire OSPF déclarée pour cette adresse externe"
    ],
    "e": "The transport must work first. Check routing, filters and that the neighbour listens.",
    "w": {
      "1": "The length of paths received from the absent neighbour",
      "2": "The local preference of routes learned from it",
      "3": "The OSPF area declared for that external address"
    }
  },
  {
    "id": "ospf-q41",
    "d": 1,
    "s": [
      "bgp-base"
    ],
    "p": "BGP neighbours are configured explicitly and are not discovered automatically.",
    "t": "truefalse",
    "v": true,
    "e": "Each session is declared with the neighbour’s address and AS. An undeclared neighbour is ignored."
  },
  {
    "id": "ospf-q42",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "Which acronym names the key infrastructure carrying prefix origin authorisations?",
    "t": "short",
    "a": [
      "RPKI"
    ],
    "ph": "an acronym",
    "e": "RPKI carries the signed attestations used for origin validation."
  }
];
