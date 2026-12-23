import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "b-analyse-paquets",
  "lesson": {
    "intro": "When two machines do not talk, or talk too much, a packet capture shows what actually travels, without the application’s interpretation. It is a powerful and intrusive instrument: you need to know where to plug it in, how to cut the noise, what to conclude, and what you are allowed to look at. This course teaches reading, not intercepting other people’s traffic.",
    "sections": [
      {
        "id": "point",
        "title": "Choosing where to capture",
        "blocks": [
          {
            "t": "p",
            "text": "A capture only contains what passes in front of the observed interface. On a **switched** network your card receives its own traffic, broadcasts and some multicast, but not your neighbours’ conversations. To see them, a device must copy them to you."
          },
          {
            "t": "def",
            "term": "Mirror port (SPAN)",
            "text": "A switch port configured to receive a **copy** of the traffic of other ports or of a VLAN. Under heavy load, frames may be dropped."
          },
          {
            "t": "def",
            "term": "Network TAP",
            "text": "A box inserted on a link that physically duplicates its signals to the probe, with no switch configuration."
          },
          {
            "t": "p",
            "text": "The chosen point changes the reading: on either side of a device that translates addresses, the same connection does not have the same source. Always note **where** and **when** the capture was taken, with synchronised machine time."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Capture on both sides",
            "text": "To find who loses a packet, capture at the client and server simultaneously: a packet present at departure and missing on arrival places the loss in between."
          }
        ]
      },
      {
        "id": "filtres",
        "title": "Two families of filters",
        "blocks": [
          {
            "t": "p",
            "text": "The **capture filter** (BPF syntax, used by tcpdump) decides what is recorded: what is discarded is lost. Wireshark’s **display filter** hides on screen without destroying anything, with a different syntax based on protocol fields."
          },
          {
            "t": "table",
            "caption": "The same need in both syntaxes",
            "head": [
              "Need",
              "Capture (BPF)",
              "Wireshark display"
            ],
            "rows": [
              [
                "One host",
                "`host 10.0.0.5`",
                "`ip.addr == 10.0.0.5`"
              ],
              [
                "A TCP port",
                "`tcp port 443`",
                "`tcp.port == 443`"
              ],
              [
                "DNS",
                "`port 53`",
                "`dns`"
              ],
              [
                "Exclude SSH",
                "`not port 22`",
                "`!(tcp.port == 22)`"
              ]
            ]
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "tcpdump -D                                  # interfaces disponibles\ntcpdump -ni eth0 host 10.0.0.5 and port 443  # sans résolution de noms\ntcpdump -ni eth0 -w essai.pcap -c 1000       # 1000 paquets dans un fichier\ntcpdump -nr essai.pcap                       # relecture",
            "caption": "Basic tcpdump commands (elevated rights required to capture)"
          },
          {
            "t": "p",
            "text": "The `-n` option avoids name resolution: display is faster, and the capture does not itself generate DNS queries that would pollute what you observe."
          }
        ]
      },
      {
        "id": "tcp",
        "title": "Reading a TCP connection",
        "blocks": [
          {
            "t": "p",
            "text": "A connection opens with three segments: **SYN**, **SYN-ACK**, **ACK**. Data then flows with sequence numbers and acknowledgements, and closing uses **FIN** in each direction. An **RST** cuts it short."
          },
          {
            "t": "table",
            "caption": "What you see, what it suggests",
            "head": [
              "Observation",
              "Lead to check"
            ],
            "rows": [
              [
                "Repeated SYN with no reply",
                "Silent filtering, host down or missing route"
              ],
              [
                "SYN then RST-ACK",
                "Closed port, or a firewall actively rejecting"
              ],
              [
                "Many retransmissions",
                "Packet loss or congestion on the path"
              ],
              [
                "Advertised window of zero",
                "The receiver is no longer reading fast enough"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Stream",
            "text": "All the packets of one conversation, identified by the addresses and ports of both ends and the protocol."
          },
          {
            "t": "example",
            "title": "The site that “does not answer”",
            "blocks": [
              {
                "t": "code",
                "lang": "text",
                "code": "10:02:01.100 IP 10.0.0.5.51000 > 10.0.0.9.8080: Flags [S]\n10:02:02.110 IP 10.0.0.5.51000 > 10.0.0.9.8080: Flags [S]\n10:02:04.140 IP 10.0.0.5.51000 > 10.0.0.9.8080: Flags [S]"
              },
              {
                "t": "p",
                "text": "Three SYNs increasingly spaced, no reply: the server does not receive them, or a filter drops them silently. The application is not yet at fault: the connection does not exist."
              }
            ]
          },
          {
            "t": "p",
            "text": "In Wireshark, “Follow TCP stream” rebuilds the conversation, and the statistics menu summarises the heaviest conversations: start with the overview before reading packet by packet."
          },
          {
            "t": "p",
            "text": "A simple method avoids getting lost: first check that packets leave, then that a reply comes back, then that the connection is established, and only then read what the application exchanges. Each step passed rules out a family of causes and points to the right team."
          },
          {
            "t": "list",
            "items": [
              "No packet sent: look at the host, its route and local firewall.",
              "Packets sent, no reply: look at the path, filtering and server.",
              "Connection established then error: look at the application and its logs."
            ]
          }
        ]
      },
      {
        "id": "dnstls",
        "title": "DNS and encrypted flows",
        "blocks": [
          {
            "t": "p",
            "text": "Classic DNS travels in clear on port 53: you can read the requested name, record type and answer. An **NXDOMAIN** code signals a non-existent name; **SERVFAIL** signals that the resolver could not answer."
          },
          {
            "t": "p",
            "text": "With TLS the content is unreadable, but **metadata** remains visible: addresses, ports, sizes, timing, and often the server name announced at opening (**SNI**), unless that field is encrypted. Encrypted DNS (DoH, DoT) also hides requested names."
          },
          {
            "t": "def",
            "term": "SNI",
            "text": "Server Name Indication in the client’s first TLS message, which lets one server present the right certificate."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Clues, not proof",
            "text": "Very long and frequent DNS queries to one domain may indicate exfiltration, just as a connection at a fixed interval may indicate a beacon. Legitimate software does this too: correlate with the process and logs before concluding."
          }
        ]
      },
      {
        "id": "cadre",
        "title": "Confidentiality, evidence and legal framework",
        "blocks": [
          {
            "t": "callout",
            "kind": "legal",
            "title": "Capturing is a regulated act",
            "text": "Intercepting communications without the right is punished by law (in France, notably article 226-15 of the Criminal Code). Capture only on your own systems or with written authorisation stating the scope, duration and recipients."
          },
          {
            "t": "p",
            "text": "A capture may hold passwords, session tokens and personal data. Treat the file as sensitive data: filter as tightly as possible, restrict access, set a deletion date, and never send a `.pcap` to an online service without knowing what becomes of it."
          },
          {
            "t": "example",
            "title": "Preparing a troubleshooting capture",
            "blocks": [
              {
                "t": "list",
                "ordered": true,
                "items": [
                  "Write down the precise question the capture must answer.",
                  "Obtain the owner’s agreement and inform according to internal rules.",
                  "Filter on the useful hosts and ports only, with a maximum duration or packet count.",
                  "Hash the file if it may serve as evidence, then work on a copy."
                ]
              }
            ]
          },
          {
            "t": "p",
            "text": "Run the analysis on an up-to-date machine: protocol analysers have themselves had vulnerabilities triggered by malicious packets. Do not open an untrusted capture with administrator rights."
          }
        ]
      }
    ],
    "useCases": [
      "Determine whether a fault lies in the network, the firewall or the application.",
      "Check that a supposedly encrypted flow carries nothing in clear.",
      "Confirm or rule out an alert about unusual communication."
    ],
    "commonMistakes": [
      "Capturing with no filter or limit and drowning in gigabytes.",
      "Confusing capture and display filter syntax.",
      "Concluding there is an attack from a single clue.",
      "Sharing a raw capture containing credentials."
    ],
    "bestPractices": [
      "Phrase the question before starting the capture.",
      "Note the capture point, time and filter used.",
      "Use `-n` to avoid adding DNS traffic.",
      "Delete capture files as soon as they are no longer useful."
    ],
    "keyPoints": [
      "On a switched network you need a mirror port or TAP to see others’ traffic.",
      "A capture filter destroys, a display filter hides.",
      "Unanswered SYN and RST do not tell the same story.",
      "Encryption hides content, not all metadata.",
      "A capture is sensitive data, subject to authorisation."
    ]
  },
  "practice": [
    {
      "id": "trois-captures",
      "kind": "analysis",
      "title": "Diagnose three extracts",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "A: client > srv.22: [S]      srv > client: [R.]\nB: client > srv.443: [S]     srv > client: [S.]   client > srv: [.]   client > srv: [F.]\nC: client > 10.0.0.53.53: A? intranet.exemple.\n   10.0.0.53 > client: NXDomain"
        }
      ],
      "steps": [
        "For each extract, state at which step the communication stops.",
        "Propose the next check."
      ]
    },
    {
      "id": "ecrire-filtres",
      "kind": "guided",
      "title": "Write the right filters",
      "context": [
        {
          "t": "p",
          "text": "You must observe the web exchanges between workstation 192.168.1.20 and server 192.168.1.80, without recording anything else."
        }
      ],
      "steps": [
        "Write the BPF capture filter.",
        "Write the display filter showing only connection openings.",
        "Add a size limit to the capture."
      ]
    },
      {
        "id": "labo-pcap-triage",
        "kind": "analysis",
        "title": "Three faults in one capture",
        "labId": "pcap-triage-lab",
        "context": [
          {
            "t": "p",
            "text": "Apply the course method to a capture containing several simultaneous failures."
          }
        ],
        "steps": [
          "Open the lab and classify each flow: successful, refused, unanswered or unknown name.",
          "Write in three lines the next check for each failure."
        ]
      }
  ],
  "resources": [
    {
      "title": "tcpdump manual page",
      "source": "tcpdump.org",
      "url": "https://www.tcpdump.org/manpages/tcpdump.1.html"
    },
    {
      "title": "Capture filter syntax (pcap-filter)",
      "source": "tcpdump.org",
      "url": "https://www.tcpdump.org/manpages/pcap-filter.7.html"
    },
    {
      "title": "Wireshark User’s Guide",
      "source": "Wireshark",
      "url": "https://www.wireshark.org/docs/wsug_html_chunked/"
    },
    {
      "title": "RFC 9293 — TCP",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9293"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
