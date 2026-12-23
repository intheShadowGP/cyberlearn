import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "b-pkt-q1",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-capture"
    ],
    "p": "On a switched network, what does a capture started on your workstation see with no special setup?",
    "o": [
      "Your traffic, broadcasts and part of the multicast",
      "Every conversation exchanged by every host on the whole VLAN",
      "Only the encrypted packets of servers",
      "Only the messages meant for the neighbouring router"
    ],
    "e": "The switch only sends a port the frames addressed to it, plus broadcast and some multicast groups.",
    "w": {
      "1": "That would need a mirror port or a TAP.",
      "2": "The switch does not sort by encryption.",
      "3": "Other hosts’ traffic to the router is not delivered to you."
    }
  },
  {
    "id": "b-pkt-q2",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-capture"
    ],
    "p": "What is the role of a mirror port?",
    "o": [
      "Copy other ports’ traffic to a probe",
      "Encrypt the frames before they are recorded into the file",
      "Block packets judged malicious",
      "Assign addresses to the analysed hosts"
    ],
    "e": "SPAN duplicates chosen traffic to an observation port without changing the original conversations.",
    "w": {
      "1": "No encryption is involved.",
      "2": "Blocking belongs to a firewall or IPS.",
      "3": "Addressing belongs to DHCP."
    }
  },
  {
    "id": "b-pkt-q3",
    "t": "truefalse",
    "d": 2,
    "s": [
      "b-pkt-capture"
    ],
    "p": "A heavily loaded mirror port may drop frames, and the capture is then incomplete.",
    "v": true,
    "e": "The destination port may receive more than its rate; absence from the capture does not prove absence on the network."
  },
  {
    "id": "b-pkt-q4",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-capture"
    ],
    "p": "A packet appears in the client capture but not in the server capture. What do you conclude?",
    "o": [
      "It is lost or filtered somewhere between the two points",
      "The server application refused the request after having received it",
      "The client never actually sent this packet",
      "The DNS resolver returned a wrong answer"
    ],
    "e": "Two captures locate the disappearance. Then examine intermediate devices, bearing address translation in mind.",
    "w": {
      "1": "The application cannot refuse what never arrives.",
      "2": "The client capture shows it was handed to its interface.",
      "3": "The packet is already addressed: resolution has happened."
    }
  },
  {
    "id": "b-pkt-q5",
    "t": "multi",
    "d": 2,
    "s": [
      "b-pkt-capture"
    ],
    "p": "Which information should be noted with a capture? (several answers)",
    "o": [
      "The point where it was taken",
      "The time and the filter used",
      "The brand of the analyst’s screen",
      "The bandwidth advertised by the provider"
    ],
    "k": 2,
    "e": "Without place, time and filter you know neither what the capture could see nor which events to relate it to.",
    "w": {
      "2": "No effect on interpretation.",
      "3": "A sales figure does not describe the capture."
    }
  },
  {
    "id": "b-pkt-q6",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-filter"
    ],
    "p": "What separates a capture filter from a display filter?",
    "o": [
      "The first discards for good, the second hides",
      "The first encrypts the capture file, the second decrypts it afterwards",
      "The first targets IPv4, the second only IPv6",
      "The first is reserved for network devices"
    ],
    "e": "What a capture filter excludes is never written; a display filter can be removed to see everything again.",
    "w": {
      "1": "Neither encrypts.",
      "2": "Both handle IPv4 and IPv6.",
      "3": "Both are used on an analysis machine."
    }
  },
  {
    "id": "b-pkt-q7",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Which Wireshark display filter shows packets of host 10.0.0.5, as source or destination?",
    "o": [
      "`ip.addr == 10.0.0.5`",
      "`host 10.0.0.5`",
      "`ip.src == 10.0.0.5`",
      "`addr: 10.0.0.5`"
    ],
    "e": "`ip.addr` covers both directions. `host` belongs to the BPF capture filter syntax.",
    "w": {
      "1": "That is capture filter syntax.",
      "2": "This only keeps packets sent by the host.",
      "3": "This notation does not exist."
    }
  },
  {
    "id": "b-pkt-q8",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Which BPF capture filter records everything except SSH on port 22?",
    "o": [
      "`not port 22`",
      "`tcp.port != 22`",
      "`drop ssh`",
      "`port 22 off`"
    ],
    "e": "BPF combines primitives with `and`, `or` and `not`. Excluding your own SSH session avoids capturing the remote capture itself.",
    "w": {
      "1": "Wireshark display syntax, not BPF.",
      "2": "`drop` is not a BPF primitive.",
      "3": "This form is not recognised."
    }
  },
  {
    "id": "b-pkt-q9",
    "t": "short",
    "d": 1,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Which tcpdump option disables name resolution? (with the dash)",
    "a": [
      "-n"
    ],
    "e": "`-n` shows numeric addresses: faster, and no DNS query is added by the tool."
  },
  {
    "id": "b-pkt-q10",
    "t": "short",
    "d": 2,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Which tcpdump option writes raw packets to a file? (with the dash)",
    "a": [
      "-w"
    ],
    "e": "`-w file.pcap` saves packets to be replayed with `-r` or opened in Wireshark."
  },
  {
    "id": "b-pkt-q11",
    "t": "truefalse",
    "d": 2,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Removing a display filter brings the hidden packets back.",
    "v": true,
    "e": "The packets remain in the capture; a display filter only changes what is shown on screen."
  },
  {
    "id": "b-pkt-q12",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Which display filter isolates TCP connection requests?",
    "o": [
      "`tcp.flags.syn == 1 && tcp.flags.ack == 0`",
      "`tcp.flags.syn == 1 && tcp.flags.ack == 1`",
      "`tcp.flags.fin == 1 && tcp.flags.ack == 0`",
      "`tcp.flags.reset == 1 && tcp.flags.syn == 0`"
    ],
    "e": "The first segment of an opening carries SYN without ACK; the reply carries both.",
    "w": {
      "1": "This shows the SYN-ACK replies.",
      "2": "FIN is about closing.",
      "3": "RST signals refusal or abort."
    }
  },
  {
    "id": "b-pkt-q13",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "Which flag sequence opens a TCP connection?",
    "o": [
      "SYN, SYN-ACK, ACK",
      "ACK, SYN, SYN-ACK",
      "SYN, ACK, FIN-ACK",
      "RST, SYN-ACK, ACK"
    ],
    "e": "The client proposes, the server accepts and proposes in turn, the client confirms.",
    "w": {
      "1": "An ACK cannot precede the request.",
      "2": "FIN belongs to closing.",
      "3": "RST aborts instead of opening."
    }
  },
  {
    "id": "b-pkt-q14",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "What does an RST-ACK reply to a SYN suggest?",
    "o": [
      "The port is closed or traffic is rejected",
      "The server accepts the request and now waits for data",
      "The SYN packet was lost on the way",
      "The connection is already established and healthy"
    ],
    "e": "An explicit refusal proves that something received the SYN, unlike silence.",
    "w": {
      "1": "Acceptance is a SYN-ACK.",
      "2": "If lost, no reply would come.",
      "3": "No connection is established."
    }
  },
  {
    "id": "b-pkt-q15",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "SYNs are retransmitted with no reply at all. Which hypothesis fits?",
    "o": [
      "A firewall drops them silently",
      "The server closed the session cleanly",
      "The TLS certificate presented by the server has expired",
      "The application returned an HTTP 500 error"
    ],
    "e": "Silence suggests silent filtering, an unreachable host or a routing problem, before any application layer.",
    "w": {
      "1": "Closing assumes an established session.",
      "2": "TLS starts after the TCP connection.",
      "3": "An HTTP error requires an open connection."
    }
  },
  {
    "id": "b-pkt-q16",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "A receiver advertises a zero TCP window. What does it mean?",
    "o": [
      "It cannot accept more data for now",
      "It wants to close the current connection for good",
      "It has detected an attack on the current flow",
      "It asks to switch from TCP to UDP"
    ],
    "e": "The window states the available room. At zero the sender waits: find out why the receiving application is not reading.",
    "w": {
      "1": "Closing uses FIN or RST.",
      "2": "The field plays no security role.",
      "3": "TCP offers no protocol switch."
    }
  },
  {
    "id": "b-pkt-q17",
    "t": "truefalse",
    "d": 1,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "A normal TCP close uses the FIN flag in each direction.",
    "v": true,
    "e": "Each side signals it has nothing more to send, and the other acknowledges."
  },
  {
    "id": "b-pkt-q18",
    "t": "multi",
    "d": 2,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "Which items identify a TCP flow? (several answers)",
    "o": [
      "Both IP addresses",
      "Both ports",
      "The transport protocol",
      "The logged-in user name",
      "The client screen size"
    ],
    "k": 3,
    "e": "Addresses, ports and protocol tell one conversation from another; the user does not appear in these headers.",
    "w": {
      "3": "TCP/IP headers carry no user identity.",
      "4": "Not present on the network at this level."
    }
  },
  {
    "id": "b-pkt-q19",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "Many retransmissions on one flow point to which cause?",
    "o": [
      "Loss or congestion on the path",
      "A mistyped password",
      "A badly declared DNS zone on the queried server",
      "A browser version that is too recent"
    ],
    "e": "TCP resends what is not acknowledged in time: loss, full queues or lost acknowledgements.",
    "w": {
      "1": "Authentication does not cause retransmissions.",
      "2": "Resolution happens before the flow.",
      "3": "The browser does not handle TCP retransmission."
    }
  },
  {
    "id": "b-pkt-q20",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-proto"
    ],
    "p": "What does an NXDOMAIN DNS reply mean?",
    "o": [
      "The requested name does not exist",
      "The requested web server is down",
      "Port 53 is blocked by the client",
      "The reply is end-to-end encrypted"
    ],
    "e": "NXDOMAIN states the domain does not exist according to the queried zone.",
    "w": {
      "1": "DNS says nothing about web server state.",
      "2": "A received reply proves the exchange goes through.",
      "3": "The code has nothing to do with encryption."
    }
  },
  {
    "id": "b-pkt-q21",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-proto"
    ],
    "p": "In a captured HTTPS flow, what often remains visible at TLS opening?",
    "o": [
      "The server name given in the SNI field",
      "The password typed into the form",
      "The full content of the requested page",
      "The user’s session cookies"
    ],
    "e": "SNI is sent in the client’s first message, in clear unless a mechanism encrypts it.",
    "w": {
      "1": "It travels inside the encrypted channel.",
      "2": "The content is encrypted.",
      "3": "Cookies are in the encrypted headers."
    }
  },
  {
    "id": "b-pkt-q22",
    "t": "truefalse",
    "d": 2,
    "s": [
      "b-pkt-proto"
    ],
    "p": "TLS encryption also hides IP addresses and exchanged volumes.",
    "v": false,
    "e": "Addresses, ports, sizes and timing remain observable; TLS protects content."
  },
  {
    "id": "b-pkt-q23",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-proto"
    ],
    "p": "Long and very numerous DNS queries target random subdomains of one domain. What should you do?",
    "o": [
      "Correlate with the host and process before concluding",
      "Immediately declare a confirmed data exfiltration to management",
      "Ignore it, since DNS carries no data",
      "Disable the company-wide resolver"
    ],
    "e": "The pattern suggests DNS tunnelling, but some legitimate products generate such names too. Qualify before acting, proportionately.",
    "w": {
      "1": "A single clue confirms nothing.",
      "2": "Data can be encoded in names.",
      "3": "A global cut would cause a worse incident."
    }
  },
  {
    "id": "b-pkt-q24",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-proto"
    ],
    "p": "What effect does encrypted DNS (DoH or DoT) have on a network capture?",
    "o": [
      "Requested names are no longer directly readable",
      "Connections to servers disappear",
      "Clear-text port 53 is used more",
      "The IP addresses of the client become completely anonymous"
    ],
    "e": "The query is carried in a TLS channel; visibility moves to the endpoint or resolver.",
    "w": {
      "1": "Connections remain observable.",
      "2": "It replaces clear-text port 53.",
      "3": "Addresses stay visible."
    }
  },
  {
    "id": "b-pkt-q25",
    "t": "short",
    "d": 1,
    "s": [
      "b-pkt-proto"
    ],
    "p": "On which port does classic DNS operate?",
    "a": [
      "53"
    ],
    "e": "Classic DNS uses port 53, mostly over UDP and over TCP for large answers."
  },
  {
    "id": "b-pkt-q26",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "Before capturing on a company network, what must you have?",
    "o": [
      "An authorisation stating scope and duration",
      "Mere personal curiosity about a recently reported problem",
      "Physical access to a free network socket",
      "A recent version of the installed analyser"
    ],
    "e": "Technical ability gives no right. Authorisation sets what may be observed, how long and by whom.",
    "w": {
      "1": "Curiosity authorises nothing.",
      "2": "Physical access is not consent.",
      "3": "The tool does not change the law."
    }
  },
  {
    "id": "b-pkt-q27",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "Why treat a capture file as sensitive data?",
    "o": [
      "It may contain credentials and personal data",
      "It changes the configuration of the observed devices",
      "It slows the network while it exists",
      "It can only be opened once"
    ],
    "e": "Clear-text protocols and headers expose secrets and information about people.",
    "w": {
      "1": "Reading a capture configures nothing.",
      "2": "A file at rest uses no bandwidth.",
      "3": "It can be re-read as often as wanted."
    }
  },
  {
    "id": "b-pkt-q28",
    "t": "multi",
    "d": 2,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "Which practices reduce the risk of a capture? (several answers)",
    "o": [
      "Filter as tightly as possible at capture",
      "Set a deletion date for the file",
      "Put the file on a public share",
      "Capture continuously with no time limit"
    ],
    "k": 2,
    "e": "Less data collected and short retention reduce what could leak.",
    "w": {
      "2": "This exposes the whole content to third parties.",
      "3": "This grows the accumulated sensitive volume."
    }
  },
  {
    "id": "b-pkt-q29",
    "t": "truefalse",
    "d": 1,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "Sending a raw capture to an online analysis service has no consequence.",
    "v": false,
    "e": "The file leaves your control with its secrets; it may be kept or shared."
  },
  {
    "id": "b-pkt-q30",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "A capture may serve as evidence. Which approach preserves its value?",
    "o": [
      "Hash it and analyse a copy",
      "Rename the file after each reading",
      "First delete the packets judged useless",
      "Edit it to hide the timestamps"
    ],
    "e": "The hash proves the original has not changed; document who handled it and when.",
    "w": {
      "1": "Renaming provides no integrity proof.",
      "2": "Deleting packets alters the evidence.",
      "3": "Hiding timestamps destroys the timeline."
    }
  },
  {
    "id": "b-pkt-q31",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-capture"
    ],
    "p": "On either side of a network address translation (NAT), what do you observe?",
    "o": [
      "The same connection carries different addresses",
      "Packets are fully decrypted",
      "All the UDP traffic is converted into TCP traffic",
      "Port numbers always disappear"
    ],
    "e": "Translation rewrites addresses and often ports: you must know it to match two captures.",
    "w": {
      "1": "NAT decrypts nothing.",
      "2": "It does not change the transport protocol.",
      "3": "Ports are rewritten, not removed."
    }
  },
  {
    "id": "b-pkt-q32",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-capture"
    ],
    "p": "Which command-line tool is most common for capturing on Linux?",
    "o": [
      "tcpdump",
      "netstat",
      "traceroute",
      "hostname"
    ],
    "e": "tcpdump captures and displays packets from a terminal, and can save them into a file that Wireshark can read.",
    "w": {
      "1": "netstat lists connections without recording packets.",
      "2": "traceroute finds the path to a destination.",
      "3": "hostname prints the machine name."
    }
  },
  {
    "id": "b-pkt-q33",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Which BPF capture filter keeps only traffic to or from the 10.0.0.0/24 network?",
    "o": [
      "`net 10.0.0.0/24`",
      "`ip.addr == 10.0.0.0/24`",
      "`subnet == 10.0.0.0/24`",
      "`range 10.0.0.0 to 10.0.0.255`"
    ],
    "e": "The BPF `net` primitive accepts a prefix and covers both source and destination.",
    "w": {
      "1": "That is display filter syntax.",
      "2": "`subnet` is not a BPF primitive.",
      "3": "BPF does not recognise this notation."
    }
  },
  {
    "id": "b-pkt-q34",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "In tcpdump output, what does `Flags [P.]` denote?",
    "o": [
      "PSH and ACK",
      "SYN and an acknowledgement",
      "Closing then reset",
      "Packet lost then resent"
    ],
    "e": "`P` stands for PSH, asking for the data to be handed to the application, and the dot stands for ACK.",
    "w": {
      "1": "SYN is written `S`.",
      "2": "FIN is written `F` and RST `R`.",
      "3": "Retransmissions are not a TCP flag."
    }
  },
  {
    "id": "b-pkt-q35",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-proto"
    ],
    "p": "Which DNS record maps a name to an IPv6 address?",
    "o": [
      "AAAA",
      "A",
      "MX",
      "PTR (reverse lookup)"
    ],
    "e": "The AAAA record holds an IPv6 address; the A record holds an IPv4 address.",
    "w": {
      "1": "A gives an IPv4 address.",
      "2": "MX names the mail servers.",
      "3": "PTR is used for reverse resolution."
    }
  },
  {
    "id": "b-pkt-q36",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-capture"
    ],
    "p": "What advantage does a TAP have over a mirror port?",
    "o": [
      "It does not depend on the switch load",
      "It automatically decrypts the observed traffic",
      "It removes the need for any authorisation",
      "It filters attacks before they arrive"
    ],
    "e": "The TAP copies the signal on the link itself, without using switch resources or dropping frames on its behalf.",
    "w": {
      "1": "No copying device decrypts.",
      "2": "The legal framework is unchanged.",
      "3": "It observes without filtering."
    }
  },
  {
    "id": "b-pkt-q37",
    "t": "truefalse",
    "d": 3,
    "s": [
      "b-pkt-proto"
    ],
    "p": "A perfectly regular connection interval on its own proves the presence of malware.",
    "v": false,
    "e": "Updates, monitoring or synchronisation produce the same pattern; the originating program must be identified."
  },
  {
    "id": "b-pkt-q38",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "What should be done with a capture once troubleshooting is over?",
    "o": [
      "Delete it according to the retention rule",
      "Keep it forever on a personal computer",
      "Email it to the whole team",
      "Publish it to help other administrators"
    ],
    "e": "Sensitive data that is no longer useful is risk with no benefit: delete it at the planned date.",
    "w": {
      "1": "Unlimited retention raises leak risk.",
      "2": "Sharing multiplies uncontrolled copies.",
      "3": "It would expose credentials and personal data."
    }
  },
  {
    "id": "b-pkt-q39",
    "t": "open",
    "d": 3,
    "s": [
      "b-pkt-tcp",
      "b-pkt-capture"
    ],
    "p": "A user says “the application is slow”. Describe how a capture helps separate network, server and client.",
    "m": "Capture during the problem, ideally on both sides, filtering on hosts and port. Measure opening delay (network), time between request and start of reply (server), retransmissions and zero windows (loss or slow reading), and pauses between a reply and the next request (client).",
    "c": [
      "Describes precise timing measures",
      "Distinguishes at least network and server",
      "Mentions filtering and authorisation"
    ],
    "e": "Where the delays sit in the exchange shows which component is making others wait."
  },
  {
    "id": "b-pkt-q40",
    "t": "open",
    "d": 2,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "A manager asks to “capture all of an employee’s traffic for a month”. What do you answer?",
    "m": "Do not execute on a mere request. Require a legitimate, proportionate purpose, legal and data protection officer advice, the information required by internal rules, and propose less intrusive measures.",
    "c": [
      "Refuses to act without a framework",
      "Raises proportionality and privacy",
      "Proposes an alternative or a decision path"
    ],
    "e": "Monitoring a person is regulated; the decision belongs neither to the technician alone nor to a single manager."
  },
  {
    "id": "b-pkt-q41",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-capture"
    ],
    "p": "Why not open an untrusted capture with administrator rights?",
    "o": [
      "A crafted packet could exploit the analyser",
      "Elevated rights erase the packet timestamps",
      "The file would be automatically replayed on the network",
      "The analyser then refuses to apply filters"
    ],
    "e": "Protocol dissectors process hostile data and have had flaws: limiting rights limits the impact.",
    "w": {
      "1": "Rights do not change timestamps.",
      "2": "Opening a file does not replay it.",
      "3": "Filters work whatever the account."
    }
  }
];
