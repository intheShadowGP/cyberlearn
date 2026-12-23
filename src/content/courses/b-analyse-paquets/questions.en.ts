// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "b-pkt-q1",
    "prompt": "On a switched network, what does a capture started on your workstation see with no special setup?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Every conversation exchanged by every host on the whole VLAN"
      },
      {
        "id": "b",
        "text": "Only the messages meant for the neighbouring router"
      },
      {
        "id": "c",
        "text": "Only the encrypted packets of servers"
      },
      {
        "id": "d",
        "text": "Your traffic, broadcasts and part of the multicast"
      }
    ]
  },
  {
    "id": "b-pkt-q2",
    "prompt": "What is the role of a mirror port?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Encrypt the frames before they are recorded into the file"
      },
      {
        "id": "b",
        "text": "Copy other ports’ traffic to a probe"
      },
      {
        "id": "c",
        "text": "Block packets judged malicious"
      },
      {
        "id": "d",
        "text": "Assign addresses to the analysed hosts"
      }
    ]
  },
  {
    "id": "b-pkt-q3",
    "prompt": "A heavily loaded mirror port may drop frames, and the capture is then incomplete.",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q4",
    "prompt": "A packet appears in the client capture but not in the server capture. What do you conclude?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It is lost or filtered somewhere between the two points"
      },
      {
        "id": "b",
        "text": "The client never actually sent this packet"
      },
      {
        "id": "c",
        "text": "The DNS resolver returned a wrong answer"
      },
      {
        "id": "d",
        "text": "The server application refused the request after having received it"
      }
    ]
  },
  {
    "id": "b-pkt-q5",
    "prompt": "Which information should be noted with a capture? (several answers)",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The time and the filter used"
      },
      {
        "id": "b",
        "text": "The point where it was taken"
      },
      {
        "id": "c",
        "text": "The bandwidth advertised by the provider"
      },
      {
        "id": "d",
        "text": "The brand of the analyst’s screen"
      }
    ]
  },
  {
    "id": "b-pkt-q6",
    "prompt": "What separates a capture filter from a display filter?",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The first encrypts the capture file, the second decrypts it afterwards"
      },
      {
        "id": "b",
        "text": "The first targets IPv4, the second only IPv6"
      },
      {
        "id": "c",
        "text": "The first discards for good, the second hides"
      },
      {
        "id": "d",
        "text": "The first is reserved for network devices"
      }
    ]
  },
  {
    "id": "b-pkt-q7",
    "prompt": "Which Wireshark display filter shows packets of host 10.0.0.5, as source or destination?",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`ip.src == 10.0.0.5`"
      },
      {
        "id": "b",
        "text": "`addr: 10.0.0.5`"
      },
      {
        "id": "c",
        "text": "`host 10.0.0.5`"
      },
      {
        "id": "d",
        "text": "`ip.addr == 10.0.0.5`"
      }
    ]
  },
  {
    "id": "b-pkt-q8",
    "prompt": "Which BPF capture filter records everything except SSH on port 22?",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`not port 22`"
      },
      {
        "id": "b",
        "text": "`port 22 off`"
      },
      {
        "id": "c",
        "text": "`drop ssh`"
      },
      {
        "id": "d",
        "text": "`tcp.port != 22`"
      }
    ]
  },
  {
    "id": "b-pkt-q9",
    "prompt": "Which tcpdump option disables name resolution? (with the dash)",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "b-pkt-q10",
    "prompt": "Which tcpdump option writes raw packets to a file? (with the dash)",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "b-pkt-q11",
    "prompt": "Removing a display filter brings the hidden packets back.",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q12",
    "prompt": "Which display filter isolates TCP connection requests?",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`tcp.flags.fin == 1 && tcp.flags.ack == 0`"
      },
      {
        "id": "b",
        "text": "`tcp.flags.syn == 1 && tcp.flags.ack == 0`"
      },
      {
        "id": "c",
        "text": "`tcp.flags.reset == 1 && tcp.flags.syn == 0`"
      },
      {
        "id": "d",
        "text": "`tcp.flags.syn == 1 && tcp.flags.ack == 1`"
      }
    ]
  },
  {
    "id": "b-pkt-q13",
    "prompt": "Which flag sequence opens a TCP connection?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "RST, SYN-ACK, ACK"
      },
      {
        "id": "b",
        "text": "SYN, ACK, FIN-ACK"
      },
      {
        "id": "c",
        "text": "SYN, SYN-ACK, ACK"
      },
      {
        "id": "d",
        "text": "ACK, SYN, SYN-ACK"
      }
    ]
  },
  {
    "id": "b-pkt-q14",
    "prompt": "What does an RST-ACK reply to a SYN suggest?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The server accepts the request and now waits for data"
      },
      {
        "id": "b",
        "text": "The port is closed or traffic is rejected"
      },
      {
        "id": "c",
        "text": "The SYN packet was lost on the way"
      },
      {
        "id": "d",
        "text": "The connection is already established and healthy"
      }
    ]
  },
  {
    "id": "b-pkt-q15",
    "prompt": "SYNs are retransmitted with no reply at all. Which hypothesis fits?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The server closed the session cleanly"
      },
      {
        "id": "b",
        "text": "The TLS certificate presented by the server has expired"
      },
      {
        "id": "c",
        "text": "A firewall drops them silently"
      },
      {
        "id": "d",
        "text": "The application returned an HTTP 500 error"
      }
    ]
  },
  {
    "id": "b-pkt-q16",
    "prompt": "A receiver advertises a zero TCP window. What does it mean?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It cannot accept more data for now"
      },
      {
        "id": "b",
        "text": "It has detected an attack on the current flow"
      },
      {
        "id": "c",
        "text": "It wants to close the current connection for good"
      },
      {
        "id": "d",
        "text": "It asks to switch from TCP to UDP"
      }
    ]
  },
  {
    "id": "b-pkt-q17",
    "prompt": "A normal TCP close uses the FIN flag in each direction.",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q18",
    "prompt": "Which items identify a TCP flow? (several answers)",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The logged-in user name"
      },
      {
        "id": "b",
        "text": "Both ports"
      },
      {
        "id": "c",
        "text": "The transport protocol"
      },
      {
        "id": "d",
        "text": "Both IP addresses"
      },
      {
        "id": "e",
        "text": "The client screen size"
      }
    ]
  },
  {
    "id": "b-pkt-q19",
    "prompt": "Many retransmissions on one flow point to which cause?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A badly declared DNS zone on the queried server"
      },
      {
        "id": "b",
        "text": "A mistyped password"
      },
      {
        "id": "c",
        "text": "A browser version that is too recent"
      },
      {
        "id": "d",
        "text": "Loss or congestion on the path"
      }
    ]
  },
  {
    "id": "b-pkt-q20",
    "prompt": "What does an NXDOMAIN DNS reply mean?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The requested web server is down"
      },
      {
        "id": "b",
        "text": "Port 53 is blocked by the client"
      },
      {
        "id": "c",
        "text": "The reply is end-to-end encrypted"
      },
      {
        "id": "d",
        "text": "The requested name does not exist"
      }
    ]
  },
  {
    "id": "b-pkt-q21",
    "prompt": "In a captured HTTPS flow, what often remains visible at TLS opening?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The server name given in the SNI field"
      },
      {
        "id": "b",
        "text": "The user’s session cookies"
      },
      {
        "id": "c",
        "text": "The full content of the requested page"
      },
      {
        "id": "d",
        "text": "The password typed into the form"
      }
    ]
  },
  {
    "id": "b-pkt-q22",
    "prompt": "TLS encryption also hides IP addresses and exchanged volumes.",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q23",
    "prompt": "Long and very numerous DNS queries target random subdomains of one domain. What should you do?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ignore it, since DNS carries no data"
      },
      {
        "id": "b",
        "text": "Immediately declare a confirmed data exfiltration to management"
      },
      {
        "id": "c",
        "text": "Correlate with the host and process before concluding"
      },
      {
        "id": "d",
        "text": "Disable the company-wide resolver"
      }
    ]
  },
  {
    "id": "b-pkt-q24",
    "prompt": "What effect does encrypted DNS (DoH or DoT) have on a network capture?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Clear-text port 53 is used more"
      },
      {
        "id": "b",
        "text": "Requested names are no longer directly readable"
      },
      {
        "id": "c",
        "text": "The IP addresses of the client become completely anonymous"
      },
      {
        "id": "d",
        "text": "Connections to servers disappear"
      }
    ]
  },
  {
    "id": "b-pkt-q25",
    "prompt": "On which port does classic DNS operate?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "b-pkt-q26",
    "prompt": "Before capturing on a company network, what must you have?",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Physical access to a free network socket"
      },
      {
        "id": "b",
        "text": "Mere personal curiosity about a recently reported problem"
      },
      {
        "id": "c",
        "text": "An authorisation stating scope and duration"
      },
      {
        "id": "d",
        "text": "A recent version of the installed analyser"
      }
    ]
  },
  {
    "id": "b-pkt-q27",
    "prompt": "Why treat a capture file as sensitive data?",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It may contain credentials and personal data"
      },
      {
        "id": "b",
        "text": "It changes the configuration of the observed devices"
      },
      {
        "id": "c",
        "text": "It can only be opened once"
      },
      {
        "id": "d",
        "text": "It slows the network while it exists"
      }
    ]
  },
  {
    "id": "b-pkt-q28",
    "prompt": "Which practices reduce the risk of a capture? (several answers)",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Capture continuously with no time limit"
      },
      {
        "id": "b",
        "text": "Set a deletion date for the file"
      },
      {
        "id": "c",
        "text": "Filter as tightly as possible at capture"
      },
      {
        "id": "d",
        "text": "Put the file on a public share"
      }
    ]
  },
  {
    "id": "b-pkt-q29",
    "prompt": "Sending a raw capture to an online analysis service has no consequence.",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q30",
    "prompt": "A capture may serve as evidence. Which approach preserves its value?",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Rename the file after each reading"
      },
      {
        "id": "b",
        "text": "Hash it and analyse a copy"
      },
      {
        "id": "c",
        "text": "First delete the packets judged useless"
      },
      {
        "id": "d",
        "text": "Edit it to hide the timestamps"
      }
    ]
  },
  {
    "id": "b-pkt-q31",
    "prompt": "On either side of a network address translation (NAT), what do you observe?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "All the UDP traffic is converted into TCP traffic"
      },
      {
        "id": "b",
        "text": "Port numbers always disappear"
      },
      {
        "id": "c",
        "text": "Packets are fully decrypted"
      },
      {
        "id": "d",
        "text": "The same connection carries different addresses"
      }
    ]
  },
  {
    "id": "b-pkt-q32",
    "prompt": "Which command-line tool is most common for capturing on Linux?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "traceroute"
      },
      {
        "id": "b",
        "text": "netstat"
      },
      {
        "id": "c",
        "text": "tcpdump"
      },
      {
        "id": "d",
        "text": "hostname"
      }
    ]
  },
  {
    "id": "b-pkt-q33",
    "prompt": "Which BPF capture filter keeps only traffic to or from the 10.0.0.0/24 network?",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`ip.addr == 10.0.0.0/24`"
      },
      {
        "id": "b",
        "text": "`subnet == 10.0.0.0/24`"
      },
      {
        "id": "c",
        "text": "`range 10.0.0.0 to 10.0.0.255`"
      },
      {
        "id": "d",
        "text": "`net 10.0.0.0/24`"
      }
    ]
  },
  {
    "id": "b-pkt-q34",
    "prompt": "In tcpdump output, what does `Flags [P.]` denote?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Closing then reset"
      },
      {
        "id": "b",
        "text": "PSH and ACK"
      },
      {
        "id": "c",
        "text": "SYN and an acknowledgement"
      },
      {
        "id": "d",
        "text": "Packet lost then resent"
      }
    ]
  },
  {
    "id": "b-pkt-q35",
    "prompt": "Which DNS record maps a name to an IPv6 address?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "AAAA"
      },
      {
        "id": "b",
        "text": "PTR (reverse lookup)"
      },
      {
        "id": "c",
        "text": "MX"
      },
      {
        "id": "d",
        "text": "A"
      }
    ]
  },
  {
    "id": "b-pkt-q36",
    "prompt": "What advantage does a TAP have over a mirror port?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It does not depend on the switch load"
      },
      {
        "id": "b",
        "text": "It automatically decrypts the observed traffic"
      },
      {
        "id": "c",
        "text": "It filters attacks before they arrive"
      },
      {
        "id": "d",
        "text": "It removes the need for any authorisation"
      }
    ]
  },
  {
    "id": "b-pkt-q37",
    "prompt": "A perfectly regular connection interval on its own proves the presence of malware.",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q38",
    "prompt": "What should be done with a capture once troubleshooting is over?",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Email it to the whole team"
      },
      {
        "id": "b",
        "text": "Delete it according to the retention rule"
      },
      {
        "id": "c",
        "text": "Publish it to help other administrators"
      },
      {
        "id": "d",
        "text": "Keep it forever on a personal computer"
      }
    ]
  },
  {
    "id": "b-pkt-q39",
    "prompt": "A user says “the application is slow”. Describe how a capture helps separate network, server and client.",
    "skills": [
      "b-pkt-tcp",
      "b-pkt-capture"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "b-pkt-q40",
    "prompt": "A manager asks to “capture all of an employee’s traffic for a month”. What do you answer?",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "b-pkt-q41",
    "prompt": "Why not open an untrusted capture with administrator rights?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The analyser then refuses to apply filters"
      },
      {
        "id": "b",
        "text": "The file would be automatically replayed on the network"
      },
      {
        "id": "c",
        "text": "Elevated rights erase the packet timestamps"
      },
      {
        "id": "d",
        "text": "A crafted packet could exploit the analyser"
      }
    ]
  }
];
