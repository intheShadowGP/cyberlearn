// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "b-analyse-paquets",
  questions: {
    "b-pkt-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "The switch only sends a port the frames addressed to it, plus broadcast and some multicast groups.",
      "whyWrong": {
        "a": "That would need a mirror port or a TAP.",
        "c": "The switch does not sort by encryption.",
        "b": "Other hosts’ traffic to the router is not delivered to you."
      }
    },
    "b-pkt-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "SPAN duplicates chosen traffic to an observation port without changing the original conversations.",
      "whyWrong": {
        "a": "No encryption is involved.",
        "c": "Blocking belongs to a firewall or IPS.",
        "d": "Addressing belongs to DHCP."
      }
    },
    "b-pkt-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The destination port may receive more than its rate; absence from the capture does not prove absence on the network."
    },
    "b-pkt-q4": {
      "type": "single",
      "correct": "a",
      "explanation": "Two captures locate the disappearance. Then examine intermediate devices, bearing address translation in mind.",
      "whyWrong": {
        "d": "The application cannot refuse what never arrives.",
        "b": "The client capture shows it was handed to its interface.",
        "c": "The packet is already addressed: resolution has happened."
      }
    },
    "b-pkt-q5": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Without place, time and filter you know neither what the capture could see nor which events to relate it to.",
      "whyWrong": {
        "d": "No effect on interpretation.",
        "c": "A sales figure does not describe the capture."
      }
    },
    "b-pkt-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "What a capture filter excludes is never written; a display filter can be removed to see everything again.",
      "whyWrong": {
        "a": "Neither encrypts.",
        "b": "Both handle IPv4 and IPv6.",
        "d": "Both are used on an analysis machine."
      }
    },
    "b-pkt-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "`ip.addr` covers both directions. `host` belongs to the BPF capture filter syntax.",
      "whyWrong": {
        "c": "That is capture filter syntax.",
        "a": "This only keeps packets sent by the host.",
        "b": "This notation does not exist."
      }
    },
    "b-pkt-q8": {
      "type": "single",
      "correct": "a",
      "explanation": "BPF combines primitives with `and`, `or` and `not`. Excluding your own SSH session avoids capturing the remote capture itself.",
      "whyWrong": {
        "d": "Wireshark display syntax, not BPF.",
        "c": "`drop` is not a BPF primitive.",
        "b": "This form is not recognised."
      }
    },
    "b-pkt-q9": {
      "type": "short",
      "accepted": [
        "-n"
      ],
      "explanation": "`-n` shows numeric addresses: faster, and no DNS query is added by the tool."
    },
    "b-pkt-q10": {
      "type": "short",
      "accepted": [
        "-w"
      ],
      "explanation": "`-w file.pcap` saves packets to be replayed with `-r` or opened in Wireshark."
    },
    "b-pkt-q11": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The packets remain in the capture; a display filter only changes what is shown on screen."
    },
    "b-pkt-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "The first segment of an opening carries SYN without ACK; the reply carries both.",
      "whyWrong": {
        "d": "This shows the SYN-ACK replies.",
        "a": "FIN is about closing.",
        "c": "RST signals refusal or abort."
      }
    },
    "b-pkt-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "The client proposes, the server accepts and proposes in turn, the client confirms.",
      "whyWrong": {
        "d": "An ACK cannot precede the request.",
        "b": "FIN belongs to closing.",
        "a": "RST aborts instead of opening."
      }
    },
    "b-pkt-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "An explicit refusal proves that something received the SYN, unlike silence.",
      "whyWrong": {
        "a": "Acceptance is a SYN-ACK.",
        "c": "If lost, no reply would come.",
        "d": "No connection is established."
      }
    },
    "b-pkt-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "Silence suggests silent filtering, an unreachable host or a routing problem, before any application layer.",
      "whyWrong": {
        "a": "Closing assumes an established session.",
        "b": "TLS starts after the TCP connection.",
        "d": "An HTTP error requires an open connection."
      }
    },
    "b-pkt-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "The window states the available room. At zero the sender waits: find out why the receiving application is not reading.",
      "whyWrong": {
        "c": "Closing uses FIN or RST.",
        "b": "The field plays no security role.",
        "d": "TCP offers no protocol switch."
      }
    },
    "b-pkt-q17": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Each side signals it has nothing more to send, and the other acknowledges."
    },
    "b-pkt-q18": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Addresses, ports and protocol tell one conversation from another; the user does not appear in these headers.",
      "whyWrong": {
        "a": "TCP/IP headers carry no user identity.",
        "e": "Not present on the network at this level."
      }
    },
    "b-pkt-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "TCP resends what is not acknowledged in time: loss, full queues or lost acknowledgements.",
      "whyWrong": {
        "b": "Authentication does not cause retransmissions.",
        "a": "Resolution happens before the flow.",
        "c": "The browser does not handle TCP retransmission."
      }
    },
    "b-pkt-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "NXDOMAIN states the domain does not exist according to the queried zone.",
      "whyWrong": {
        "a": "DNS says nothing about web server state.",
        "b": "A received reply proves the exchange goes through.",
        "c": "The code has nothing to do with encryption."
      }
    },
    "b-pkt-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "SNI is sent in the client’s first message, in clear unless a mechanism encrypts it.",
      "whyWrong": {
        "d": "It travels inside the encrypted channel.",
        "c": "The content is encrypted.",
        "b": "Cookies are in the encrypted headers."
      }
    },
    "b-pkt-q22": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Addresses, ports, sizes and timing remain observable; TLS protects content."
    },
    "b-pkt-q23": {
      "type": "single",
      "correct": "c",
      "explanation": "The pattern suggests DNS tunnelling, but some legitimate products generate such names too. Qualify before acting, proportionately.",
      "whyWrong": {
        "b": "A single clue confirms nothing.",
        "a": "Data can be encoded in names.",
        "d": "A global cut would cause a worse incident."
      }
    },
    "b-pkt-q24": {
      "type": "single",
      "correct": "b",
      "explanation": "The query is carried in a TLS channel; visibility moves to the endpoint or resolver.",
      "whyWrong": {
        "d": "Connections remain observable.",
        "a": "It replaces clear-text port 53.",
        "c": "Addresses stay visible."
      }
    },
    "b-pkt-q25": {
      "type": "short",
      "accepted": [
        "53"
      ],
      "explanation": "Classic DNS uses port 53, mostly over UDP and over TCP for large answers."
    },
    "b-pkt-q26": {
      "type": "single",
      "correct": "c",
      "explanation": "Technical ability gives no right. Authorisation sets what may be observed, how long and by whom.",
      "whyWrong": {
        "b": "Curiosity authorises nothing.",
        "a": "Physical access is not consent.",
        "d": "The tool does not change the law."
      }
    },
    "b-pkt-q27": {
      "type": "single",
      "correct": "a",
      "explanation": "Clear-text protocols and headers expose secrets and information about people.",
      "whyWrong": {
        "b": "Reading a capture configures nothing.",
        "d": "A file at rest uses no bandwidth.",
        "c": "It can be re-read as often as wanted."
      }
    },
    "b-pkt-q28": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Less data collected and short retention reduce what could leak.",
      "whyWrong": {
        "d": "This exposes the whole content to third parties.",
        "a": "This grows the accumulated sensitive volume."
      }
    },
    "b-pkt-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The file leaves your control with its secrets; it may be kept or shared."
    },
    "b-pkt-q30": {
      "type": "single",
      "correct": "b",
      "explanation": "The hash proves the original has not changed; document who handled it and when.",
      "whyWrong": {
        "a": "Renaming provides no integrity proof.",
        "c": "Deleting packets alters the evidence.",
        "d": "Hiding timestamps destroys the timeline."
      }
    },
    "b-pkt-q31": {
      "type": "single",
      "correct": "d",
      "explanation": "Translation rewrites addresses and often ports: you must know it to match two captures.",
      "whyWrong": {
        "c": "NAT decrypts nothing.",
        "a": "It does not change the transport protocol.",
        "b": "Ports are rewritten, not removed."
      }
    },
    "b-pkt-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "tcpdump captures and displays packets from a terminal, and can save them into a file that Wireshark can read.",
      "whyWrong": {
        "b": "netstat lists connections without recording packets.",
        "a": "traceroute finds the path to a destination.",
        "d": "hostname prints the machine name."
      }
    },
    "b-pkt-q33": {
      "type": "single",
      "correct": "d",
      "explanation": "The BPF `net` primitive accepts a prefix and covers both source and destination.",
      "whyWrong": {
        "a": "That is display filter syntax.",
        "b": "`subnet` is not a BPF primitive.",
        "c": "BPF does not recognise this notation."
      }
    },
    "b-pkt-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "`P` stands for PSH, asking for the data to be handed to the application, and the dot stands for ACK.",
      "whyWrong": {
        "c": "SYN is written `S`.",
        "a": "FIN is written `F` and RST `R`.",
        "d": "Retransmissions are not a TCP flag."
      }
    },
    "b-pkt-q35": {
      "type": "single",
      "correct": "a",
      "explanation": "The AAAA record holds an IPv6 address; the A record holds an IPv4 address.",
      "whyWrong": {
        "d": "A gives an IPv4 address.",
        "c": "MX names the mail servers.",
        "b": "PTR is used for reverse resolution."
      }
    },
    "b-pkt-q36": {
      "type": "single",
      "correct": "a",
      "explanation": "The TAP copies the signal on the link itself, without using switch resources or dropping frames on its behalf.",
      "whyWrong": {
        "b": "No copying device decrypts.",
        "d": "The legal framework is unchanged.",
        "c": "It observes without filtering."
      }
    },
    "b-pkt-q37": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Updates, monitoring or synchronisation produce the same pattern; the originating program must be identified."
    },
    "b-pkt-q38": {
      "type": "single",
      "correct": "b",
      "explanation": "Sensitive data that is no longer useful is risk with no benefit: delete it at the planned date.",
      "whyWrong": {
        "d": "Unlimited retention raises leak risk.",
        "a": "Sharing multiplies uncontrolled copies.",
        "c": "It would expose credentials and personal data."
      }
    },
    "b-pkt-q39": {
      "type": "open",
      "model": "Capture during the problem, ideally on both sides, filtering on hosts and port. Measure opening delay (network), time between request and start of reply (server), retransmissions and zero windows (loss or slow reading), and pauses between a reply and the next request (client).",
      "criteria": [
        "Describes precise timing measures",
        "Distinguishes at least network and server",
        "Mentions filtering and authorisation"
      ],
      "explanation": "Where the delays sit in the exchange shows which component is making others wait."
    },
    "b-pkt-q40": {
      "type": "open",
      "model": "Do not execute on a mere request. Require a legitimate, proportionate purpose, legal and data protection officer advice, the information required by internal rules, and propose less intrusive measures.",
      "criteria": [
        "Refuses to act without a framework",
        "Raises proportionality and privacy",
        "Proposes an alternative or a decision path"
      ],
      "explanation": "Monitoring a person is regulated; the decision belongs neither to the technician alone nor to a single manager."
    },
    "b-pkt-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "Protocol dissectors process hostile data and have had flaws: limiting rights limits the impact.",
      "whyWrong": {
        "c": "Rights do not change timestamps.",
        "b": "Opening a file does not replay it.",
        "a": "Filters work whatever the account."
      }
    }
  },
};
