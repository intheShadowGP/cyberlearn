// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "ospf-q1",
    "prompt": "How does an OSPF router obtain its view of the network?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By receiving only the distance each neighbour advertises"
      },
      {
        "id": "b",
        "text": "By reading the AS numbers crossed"
      },
      {
        "id": "c",
        "text": "By querying a central route server"
      },
      {
        "id": "d",
        "text": "By assembling the link-state advertisements of the area"
      }
    ]
  },
  {
    "id": "ospf-q2",
    "prompt": "Which IP protocol number does OSPF use?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "89"
      },
      {
        "id": "b",
        "text": "6"
      },
      {
        "id": "c",
        "text": "17"
      },
      {
        "id": "d",
        "text": "179"
      }
    ]
  },
  {
    "id": "ospf-q3",
    "prompt": "What is the designated router election on a shared segment for?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To choose the cheapest Internet path"
      },
      {
        "id": "b",
        "text": "To reduce the number of full adjacencies to maintain"
      },
      {
        "id": "c",
        "text": "To encrypt the advertisements exchanged between all segment neighbours"
      },
      {
        "id": "d",
        "text": "To replace the shortest-path computation"
      }
    ]
  },
  {
    "id": "ospf-q4",
    "prompt": "Two ordinary routers on one segment can stay in 2-Way state without it being a fault.",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "ospf-q5",
    "prompt": "What is the number of the OSPF backbone area?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "a number"
  },
  {
    "id": "ospf-q6",
    "prompt": "What is the effect of a passive OSPF interface?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It receives routes but no longer sends any"
      },
      {
        "id": "b",
        "text": "Its network disappears from all area advertisements"
      },
      {
        "id": "c",
        "text": "Its network is advertised, with no adjacency on the interface"
      },
      {
        "id": "d",
        "text": "It switches automatically to BGP"
      }
    ]
  },
  {
    "id": "ospf-q7",
    "prompt": "Which parameters must match to form an OSPF neighbourship?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The Hello and Dead intervals"
      },
      {
        "id": "b",
        "text": "The routers’ host names"
      },
      {
        "id": "c",
        "text": "The hardware vendor"
      },
      {
        "id": "d",
        "text": "The area identifier"
      },
      {
        "id": "e",
        "text": "The authentication type and key"
      }
    ]
  },
  {
    "id": "ospf-q8",
    "prompt": "An OSPF neighbour stays stuck in ExStart. What to check first?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The maximum number of received prefixes"
      },
      {
        "id": "b",
        "text": "That the MTU of both interfaces matches"
      },
      {
        "id": "c",
        "text": "The local preference configured in BGP"
      },
      {
        "id": "d",
        "text": "The presence of a DNS record for the neighbour"
      }
    ]
  },
  {
    "id": "ospf-q9",
    "prompt": "A neighbour stays in Init state. What does it indicate?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Both databases are already synchronised"
      },
      {
        "id": "b",
        "text": "The routing TCP session is established"
      },
      {
        "id": "c",
        "text": "Its Hellos arrive, but ours do not reach it"
      },
      {
        "id": "d",
        "text": "The designated router has just been elected"
      }
    ]
  },
  {
    "id": "ospf-q10",
    "prompt": "Explain why summarising routes between areas improves stability.",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "ospf-q11",
    "prompt": "Which transport does a BGP session use?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "IP protocol 89 directly"
      },
      {
        "id": "b",
        "text": "UDP on port 520"
      },
      {
        "id": "c",
        "text": "UDP on port 161"
      },
      {
        "id": "d",
        "text": "TCP on port 179"
      }
    ]
  },
  {
    "id": "ospf-q12",
    "prompt": "How does BGP avoid loops between autonomous systems?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By rejecting an AS_PATH containing its own number"
      },
      {
        "id": "b",
        "text": "By limiting each announcement to fifteen hops"
      },
      {
        "id": "c",
        "text": "By encrypting the list of crossed systems"
      },
      {
        "id": "d",
        "text": "By electing a designated router for every autonomous system"
      }
    ]
  },
  {
    "id": "ospf-q13",
    "prompt": "Which attribute chooses your preferred exit inside your AS?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The router identifier, the highest"
      },
      {
        "id": "b",
        "text": "Local preference, the highest"
      },
      {
        "id": "c",
        "text": "The MED advertised to the neighbour, the highest"
      },
      {
        "id": "d",
        "text": "The hold timer, the shortest"
      }
    ]
  },
  {
    "id": "ospf-q14",
    "prompt": "With equal local preference, BGP generally favours the shortest AS_PATH.",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "ospf-q15",
    "prompt": "A router freely re-advertises iBGP-learned routes to its iBGP peers.",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "ospf-q16",
    "prompt": "A route exists on R1 but not on R3, both linked to R2 by iBGP in the same AS. What is a likely cause?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "R2 is not a reflector and the iBGP mesh is incomplete"
      },
      {
        "id": "b",
        "text": "TCP port 89 is filtered between routers"
      },
      {
        "id": "c",
        "text": "RPKI validation encrypts the route between R1 and R2"
      },
      {
        "id": "d",
        "text": "R3 uses an OSPF backbone area different from the usual area zero"
      }
    ]
  },
  {
    "id": "ospf-q17",
    "prompt": "What is a BGP session between two different autonomous systems called?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "an acronym"
  },
  {
    "id": "ospf-q18",
    "prompt": "In a BGP summary, what does the Active state of a neighbour mean?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The session is established and actively exchanging routes"
      },
      {
        "id": "b",
        "text": "The neighbour has become the segment’s designated router"
      },
      {
        "id": "c",
        "text": "All the neighbour’s routes passed RPKI validation"
      },
      {
        "id": "d",
        "text": "The session is not established and the router is still trying"
      }
    ]
  },
  {
    "id": "ospf-q19",
    "prompt": "What is a route leak?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Packet loss while the network converges"
      },
      {
        "id": "b",
        "text": "Publishing prefixes in a registry"
      },
      {
        "id": "c",
        "text": "Re-advertising routes beyond their intended scope"
      },
      {
        "id": "d",
        "text": "Theft of a session authentication key"
      }
    ]
  },
  {
    "id": "ospf-q20",
    "prompt": "What does RFC 8212 require for an eBGP session without explicit policy?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No route is accepted or advertised"
      },
      {
        "id": "b",
        "text": "Only the shortest routes are kept"
      },
      {
        "id": "c",
        "text": "All routes are accepted and re-advertised"
      },
      {
        "id": "d",
        "text": "The session is closed after thirty seconds"
      }
    ]
  },
  {
    "id": "ospf-q21",
    "prompt": "What does RPKI origin validation check?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "That the neighbour has enough capacity"
      },
      {
        "id": "b",
        "text": "That every hop along the path has signed the received announcement"
      },
      {
        "id": "c",
        "text": "That the origin AS is authorised to announce the prefix"
      },
      {
        "id": "d",
        "text": "That the prefix’s traffic is encrypted end to end"
      }
    ]
  },
  {
    "id": "ospf-q22",
    "prompt": "RPKI origin validation alone protects against any AS_PATH manipulation.",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "ospf-q23",
    "prompt": "Which measures limit the damage of a bad announcement?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Inbound and outbound prefix lists"
      },
      {
        "id": "b",
        "text": "A much longer hold timer"
      },
      {
        "id": "c",
        "text": "Disabling router logs"
      },
      {
        "id": "d",
        "text": "RPKI origin validation"
      },
      {
        "id": "e",
        "text": "A maximum prefix count per neighbour"
      }
    ]
  },
  {
    "id": "ospf-q24",
    "prompt": "Which protection replaces the MD5 option for routing TCP sessions?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "TLS 1.0 added on port 179"
      },
      {
        "id": "b",
        "text": "Telnet with a password"
      },
      {
        "id": "c",
        "text": "Address translation between neighbours"
      },
      {
        "id": "d",
        "text": "TCP-AO, defined by RFC 5925"
      }
    ]
  },
  {
    "id": "ospf-q25",
    "prompt": "What principle does GTSM rely on for a directly connected neighbour?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Refusing announcements whose MED is not zero"
      },
      {
        "id": "b",
        "text": "Refusing packets whose time-to-live has decreased"
      },
      {
        "id": "c",
        "text": "Refusing packets whose size exceeds the MTU of the link"
      },
      {
        "id": "d",
        "text": "Refusing sessions opened outside working hours"
      }
    ]
  },
  {
    "id": "ospf-q26",
    "prompt": "BFD detects a lost neighbour faster than the protocol timers alone.",
    "skills": [
      "route-secu"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "ospf-q27",
    "prompt": "Propose a protection plan for an eBGP session with a provider.",
    "skills": [
      "route-secu"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "ospf-q28",
    "prompt": "Two routes lead to an address: 10.0.0.0/16 and 10.0.5.0/24. Which is used for 10.0.5.9?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The /24 route, because it is more specific"
      },
      {
        "id": "b",
        "text": "The one the router learned first"
      },
      {
        "id": "c",
        "text": "Both, one packet in two"
      },
      {
        "id": "d",
        "text": "The /16 route, because it covers more hosts"
      }
    ]
  },
  {
    "id": "ospf-q29",
    "prompt": "Traffic leaves for a site but no reply comes back. What to suspect first?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A local prefix announced most specifically"
      },
      {
        "id": "b",
        "text": "A missing return route or asymmetric filtering"
      },
      {
        "id": "c",
        "text": "A too small AS number on the provider side"
      },
      {
        "id": "d",
        "text": "A link database too well synchronised"
      }
    ]
  },
  {
    "id": "ospf-q30",
    "prompt": "Which FRRouting command lists OSPF adjacencies?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "command"
  },
  {
    "id": "ospf-q31",
    "prompt": "An established BGP session can still receive no prefix because of a filter.",
    "skills": [
      "route-diag"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "ospf-q32",
    "prompt": "Which signs justify opening a routing incident?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "A sudden jump in received prefixes"
      },
      {
        "id": "b",
        "text": "An OSPF adjacency stable in Full for a month"
      },
      {
        "id": "c",
        "text": "Repeated state changes of a neighbour"
      },
      {
        "id": "d",
        "text": "A more specific prefix than yours from an unknown AS"
      }
    ]
  },
  {
    "id": "ospf-q33",
    "prompt": "After a change, which check best proves the result?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Waiting a day with no user calls"
      },
      {
        "id": "b",
        "text": "Rebooting every router to clear the tables"
      },
      {
        "id": "c",
        "text": "Seeing that the configuration command displayed no syntax error at all on screen"
      },
      {
        "id": "d",
        "text": "Comparing neighbours, prefixes and witness destinations with earlier readings"
      }
    ]
  },
  {
    "id": "ospf-q34",
    "prompt": "Faster convergence is always better, with no drawback.",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "ospf-q35",
    "prompt": "Which algorithm family does RFC 5709 add to OSPFv2 authentication?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An RSA signature on each packet"
      },
      {
        "id": "b",
        "text": "The RC4 stream cipher"
      },
      {
        "id": "c",
        "text": "The SHA functions with HMAC"
      },
      {
        "id": "d",
        "text": "A clear-text password"
      }
    ]
  },
  {
    "id": "ospf-q36",
    "prompt": "Which algorithm does an OSPF router apply to its link database?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La validation RPKI"
      },
      {
        "id": "b",
        "text": "Diffie-Hellman"
      },
      {
        "id": "c",
        "text": "Dijkstra"
      },
      {
        "id": "d",
        "text": "Le tri à bulles"
      }
    ]
  },
  {
    "id": "ospf-q37",
    "prompt": "What does an area border router do?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il ouvre les sessions TCP avec les fournisseurs"
      },
      {
        "id": "b",
        "text": "Il signe les attestations d’origine des préfixes"
      },
      {
        "id": "c",
        "text": "Il traduit les adresses privées vers l’extérieur"
      },
      {
        "id": "d",
        "text": "It links an area to the backbone"
      }
    ]
  },
  {
    "id": "ospf-q38",
    "prompt": "Which of these criteria is compared before AS_PATH length?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’identifiant le plus bas du routeur"
      },
      {
        "id": "b",
        "text": "Local preference"
      },
      {
        "id": "c",
        "text": "Le caractère interne ou externe du pair"
      },
      {
        "id": "d",
        "text": "Le MED reçu du système voisin"
      }
    ]
  },
  {
    "id": "ospf-q39",
    "prompt": "Why limit the number of prefixes received from a neighbour?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To contain a massive leak"
      },
      {
        "id": "b",
        "text": "Pour accélérer l’élection du routeur désigné"
      },
      {
        "id": "c",
        "text": "Pour remplacer le filtrage par listes de préfixes"
      },
      {
        "id": "d",
        "text": "Pour chiffrer le contenu de la session de routage"
      }
    ]
  },
  {
    "id": "ospf-q40",
    "prompt": "Which check precedes studying BGP attributes when a neighbour does not come up?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’aire OSPF déclarée pour cette adresse externe"
      },
      {
        "id": "b",
        "text": "La préférence locale des routes apprises de lui"
      },
      {
        "id": "c",
        "text": "La longueur des chemins reçus du voisin absent"
      },
      {
        "id": "d",
        "text": "Reachability of port 179"
      }
    ]
  },
  {
    "id": "ospf-q41",
    "prompt": "BGP neighbours are configured explicitly and are not discovered automatically.",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "ospf-q42",
    "prompt": "Which acronym names the key infrastructure carrying prefix origin authorisations?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "an acronym"
  }
];
