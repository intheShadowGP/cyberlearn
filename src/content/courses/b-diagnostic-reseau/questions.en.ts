// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "rdiag-q1",
    "prompt": "What should be done first when told “the network does not work”?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Reboot the switch closest to the machine"
      },
      {
        "id": "b",
        "text": "Establish who is affected, by what and since when"
      },
      {
        "id": "c",
        "text": "Disable the firewall of the affected machine"
      },
      {
        "id": "d",
        "text": "Reinstall the network card driver"
      }
    ]
  },
  {
    "id": "rdiag-q2",
    "prompt": "A TCP connection to the server succeeds. What follows?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The server’s DNS name is necessarily correct"
      },
      {
        "id": "b",
        "text": "No packet is ever lost on this path"
      },
      {
        "id": "c",
        "text": "The application answers requests correctly"
      },
      {
        "id": "d",
        "text": "Link, addressing and routing work on this path"
      }
    ]
  },
  {
    "id": "rdiag-q3",
    "prompt": "Changing several settings at once speeds up and secures the diagnosis.",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q4",
    "prompt": "A useful hypothesis predicts a result that a test can contradict.",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q5",
    "prompt": "Which strategy suits a single failing application?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Start from the application, then go down"
      },
      {
        "id": "b",
        "text": "Replace the site’s main router"
      },
      {
        "id": "c",
        "text": "First check every single cable in the whole building"
      },
      {
        "id": "d",
        "text": "Reassign every address on the network"
      }
    ]
  },
  {
    "id": "rdiag-q6",
    "prompt": "What should the report of a resolved failure contain?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "rdiag-q7",
    "prompt": "A machine shows address 169.254.31.7. What does it indicate?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The network DNS server is stopped"
      },
      {
        "id": "b",
        "text": "The machine uses a public address"
      },
      {
        "id": "c",
        "text": "No DHCP answer was obtained"
      },
      {
        "id": "d",
        "text": "The gateway filters all outbound traffic"
      }
    ]
  },
  {
    "id": "rdiag-q8",
    "prompt": "What does this neighbour table show for gateway 192.0.2.1?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "192.0.2.1 dev eth0 FAILED"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Its DNS name cannot be resolved"
      },
      {
        "id": "b",
        "text": "It is reached and works normally"
      },
      {
        "id": "c",
        "text": "It answers but refuses TCP connections"
      },
      {
        "id": "d",
        "text": "It does not answer ARP resolution"
      }
    ]
  },
  {
    "id": "rdiag-q9",
    "prompt": "Too wide a mask is configured on a machine. What typical effect?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It can no longer resolve any domain name"
      },
      {
        "id": "b",
        "text": "It sends ARP for remote hosts"
      },
      {
        "id": "c",
        "text": "It loses its address after a few minutes"
      },
      {
        "id": "d",
        "text": "It sends all local traffic to the gateway"
      }
    ]
  },
  {
    "id": "rdiag-q10",
    "prompt": "A changing gateway hardware address may signal a duplicate address or ARP spoofing.",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q11",
    "prompt": "A link-local address allows reaching sites on the Internet.",
    "skills": [
      "diag-local"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q12",
    "prompt": "Which Windows command shows address, mask, gateway and DNS servers in detail?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "rdiag-q13",
    "prompt": "What should be checked on a switch port for a machine without connectivity?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The VLAN the port belongs to"
      },
      {
        "id": "b",
        "text": "The trend of error counters"
      },
      {
        "id": "c",
        "text": "The version of the user’s browser"
      },
      {
        "id": "d",
        "text": "Link state and negotiated speed"
      }
    ]
  },
  {
    "id": "rdiag-q14",
    "prompt": "A server does not answer ping. Which conclusion is correct?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The server is certainly powered off"
      },
      {
        "id": "b",
        "text": "The server cable is unplugged"
      },
      {
        "id": "c",
        "text": "One cannot conclude that it is down"
      },
      {
        "id": "d",
        "text": "None of its TCP ports will answer"
      }
    ]
  },
  {
    "id": "rdiag-q15",
    "prompt": "How should this trace be read?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "1  192.0.2.1\n2  * * *\n3  203.0.113.10"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Hop 2 does not answer, the path continues"
      },
      {
        "id": "b",
        "text": "A routing loop occurs at hop 2"
      },
      {
        "id": "c",
        "text": "The destination is unreachable on this port"
      },
      {
        "id": "d",
        "text": "The path is cut at the second router"
      }
    ]
  },
  {
    "id": "rdiag-q16",
    "prompt": "What does traceroute rely on?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Reading remote routing tables"
      },
      {
        "id": "b",
        "text": "A scan of all ports along the path"
      },
      {
        "id": "c",
        "text": "Packets whose TTL grows step by step"
      },
      {
        "id": "d",
        "text": "A query to each hop’s DNS server"
      }
    ]
  },
  {
    "id": "rdiag-q17",
    "prompt": "The connection is established through a tunnel but large transfers freeze. Likely cause?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Reduced MTU with ICMP messages filtered"
      },
      {
        "id": "b",
        "text": "Duplicate client IP address"
      },
      {
        "id": "c",
        "text": "Service port closed on the server"
      },
      {
        "id": "d",
        "text": "DNS name missing from the internal zone"
      }
    ]
  },
  {
    "id": "rdiag-q18",
    "prompt": "The return path of a packet is always the same as the outbound one.",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q19",
    "prompt": "A targeted temporary rule is better than disabling the whole firewall for a test.",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q20",
    "prompt": "The server receives SYNs and replies, the client gets nothing. Where to look?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "In the web server’s TLS certificate"
      },
      {
        "id": "b",
        "text": "In the client’s DNS cache"
      },
      {
        "id": "c",
        "text": "In the application configuration"
      },
      {
        "id": "d",
        "text": "On the return path to the client"
      }
    ]
  },
  {
    "id": "rdiag-q21",
    "prompt": "Which results are consistent with filtering that silently drops packets?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The server returns a 500 error page"
      },
      {
        "id": "b",
        "text": "The client immediately receives an RST"
      },
      {
        "id": "c",
        "text": "The connection attempt times out"
      },
      {
        "id": "d",
        "text": "The capture shows retransmitted SYNs"
      }
    ]
  },
  {
    "id": "rdiag-q22",
    "prompt": "“Connection refused” most often means that:",
    "skills": [
      "diag-service"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The requested name does not exist in DNS"
      },
      {
        "id": "b",
        "text": "The host answers, the port is closed"
      },
      {
        "id": "c",
        "text": "The machine is off or unplugged from the network"
      },
      {
        "id": "d",
        "text": "The certificate shown by the server has expired"
      }
    ]
  },
  {
    "id": "rdiag-q23",
    "prompt": "`dig` returns NXDOMAIN. What does it mean?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The queried server failed to answer"
      },
      {
        "id": "b",
        "text": "The server says the name does not exist"
      },
      {
        "id": "c",
        "text": "The queried server could not be reached"
      },
      {
        "id": "d",
        "text": "The name exists but port 443 is closed"
      }
    ]
  },
  {
    "id": "rdiag-q24",
    "prompt": "A service answers locally but not from the network. What to check first on the server?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The client’s HTTP protocol version"
      },
      {
        "id": "b",
        "text": "The size of the disk holding the logs"
      },
      {
        "id": "c",
        "text": "Reverse resolution for every client"
      },
      {
        "id": "d",
        "text": "Listen address and local firewall"
      }
    ]
  },
  {
    "id": "rdiag-q25",
    "prompt": "Where is the failure?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "* Connected to app.exemple.test (203.0.113.10) port 443\n* SSL certificate problem: certificate has expired"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "In resolution of the requested name"
      },
      {
        "id": "b",
        "text": "In the port being closed on the server"
      },
      {
        "id": "c",
        "text": "In TLS certificate validation"
      },
      {
        "id": "d",
        "text": "In the route to the remote server"
      }
    ]
  },
  {
    "id": "rdiag-q26",
    "prompt": "Using `curl -k` repairs a certificate problem.",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q27",
    "prompt": "Testing the IP address then the name isolates a resolution problem.",
    "skills": [
      "diag-service"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q28",
    "prompt": "Which Linux command, with options `-ltnp`, lists listening TCP ports? (two letters)",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "rdiag-q29",
    "prompt": "A machine’s DNS resolver changed without any request. What is the right reflex?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Record the state and alert before fixing"
      },
      {
        "id": "b",
        "text": "Restore the old value and say nothing"
      },
      {
        "id": "c",
        "text": "Reinstall the system without waiting"
      },
      {
        "id": "d",
        "text": "Wipe the logs to start over"
      }
    ]
  },
  {
    "id": "rdiag-q30",
    "prompt": "Why keep measurements in normal times?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To avoid synchronising clocks"
      },
      {
        "id": "b",
        "text": "To guarantee no failure ever occurs"
      },
      {
        "id": "c",
        "text": "To replace all diagnostic tests"
      },
      {
        "id": "d",
        "text": "To spot what is abnormal"
      }
    ]
  },
  {
    "id": "rdiag-q31",
    "prompt": "Only machines in one VLAN get a 169.254 address. Most consistent hypothesis?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An expired certificate on the web server"
      },
      {
        "id": "b",
        "text": "The DHCP relay or scope of that VLAN"
      },
      {
        "id": "c",
        "text": "A failure of the Internet provider"
      },
      {
        "id": "d",
        "text": "Too small an MTU on the VPN tunnel"
      }
    ]
  },
  {
    "id": "rdiag-q32",
    "prompt": "What does SERVFAIL mean in a DNS answer?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The client mistyped their password"
      },
      {
        "id": "b",
        "text": "The requested name does not exist at all"
      },
      {
        "id": "c",
        "text": "The server could not process the request"
      },
      {
        "id": "d",
        "text": "The answer comes from the machine’s cache"
      }
    ]
  },
  {
    "id": "rdiag-q33",
    "prompt": "Which test confirms a reduced MTU on a path?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Non-fragmentable pings of decreasing size"
      },
      {
        "id": "b",
        "text": "A full scan of the destination’s ports"
      },
      {
        "id": "c",
        "text": "A DNS query to two different resolvers"
      },
      {
        "id": "d",
        "text": "A reverse lookup of each of the hops crossed"
      }
    ]
  },
  {
    "id": "rdiag-q34",
    "prompt": "Frame errors are rising on a port. What to suspect first?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The DHCP scope of the network concerned"
      },
      {
        "id": "b",
        "text": "The certificate of the application server"
      },
      {
        "id": "c",
        "text": "The cable, connector or optics"
      },
      {
        "id": "d",
        "text": "The routing table of the provider"
      }
    ]
  },
  {
    "id": "rdiag-q35",
    "prompt": "Which `curl -v` output shows that name resolution failed?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "SSL certificate problem found"
      },
      {
        "id": "b",
        "text": "Could not resolve host"
      },
      {
        "id": "c",
        "text": "Connection refused on port 443"
      },
      {
        "id": "d",
        "text": "HTTP/1.1 503 Service Unavailable"
      }
    ]
  },
  {
    "id": "rdiag-q36",
    "prompt": "Why synchronise device clocks?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To order events from several logs"
      },
      {
        "id": "b",
        "text": "To reduce the MTU of encrypted tunnels"
      },
      {
        "id": "c",
        "text": "To avoid IP address conflicts"
      },
      {
        "id": "d",
        "text": "To speed up routing between two sites"
      }
    ]
  },
  {
    "id": "rdiag-q37",
    "prompt": "A successful ping proves that port 443 of the server is open.",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q38",
    "prompt": "A healthy machine in the same conditions is a useful comparison point.",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q39",
    "prompt": "Which elements does `curl -v` let you observe for an HTTPS address?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The ARP table of the remote server"
      },
      {
        "id": "b",
        "text": "The HTTP status code"
      },
      {
        "id": "c",
        "text": "The connection to an address and a port"
      },
      {
        "id": "d",
        "text": "TLS negotiation and the certificate"
      }
    ]
  },
  {
    "id": "rdiag-q40",
    "prompt": "A site is slow only from one branch office. Describe your approach.",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 3,
    "type": "open"
  }
];
