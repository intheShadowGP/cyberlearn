// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "b-diagnostic-reseau",
  questions: {
    "rdiag-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "Bounding the symptom rules out many causes and guides the tests.",
      "whyWrong": {
        "a": "It wipes useful state without a hypothesis.",
        "c": "It exposes the machine and changes a variable.",
        "d": "Nothing points to the driver yet."
      }
    },
    "rdiag-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "The handshake needs a round trip: lower layers work for this flow.",
      "whyWrong": {
        "c": "The service may return errors after connecting.",
        "a": "One may have connected by IP address.",
        "b": "Retransmissions can hide losses."
      }
    },
    "rdiag-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "You no longer know which action had the effect, and a new fault may hide."
    },
    "rdiag-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Without a verifiable prediction, no test can reject or keep it."
    },
    "rdiag-q5": {
      "type": "single",
      "correct": "a",
      "explanation": "Since the rest works, the fault is probably high in the stack: start from the error message.",
      "whyWrong": {
        "c": "Other services prove the links work.",
        "b": "Nothing points to the router.",
        "d": "Other applications use these addresses."
      }
    },
    "rdiag-q6": {
      "type": "open",
      "model": "The symptom and its scope, the tests with results and times, the confirmed cause, the action taken, the verification, unknowns and a prevention measure.",
      "criteria": [
        "Facts and hypotheses kept separate",
        "Original symptom verified",
        "Prevention proposed"
      ],
      "explanation": "A usable report makes recurrence recognisable and avoidable."
    },
    "rdiag-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "It is a link-local address picked by the machine for lack of configuration.",
      "whyWrong": {
        "a": "A missing DNS does not change the interface address.",
        "d": "Outbound filtering does not change addressing.",
        "b": "This block is not routed on the Internet."
      }
    },
    "rdiag-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "State FAILED means ARP requests go unanswered on the segment.",
      "whyWrong": {
        "c": "Without a hardware address, no TCP packet leaves.",
        "a": "The neighbour table has nothing to do with names.",
        "b": "That would be the REACHABLE state."
      }
    },
    "rdiag-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "The machine believes these destinations are neighbours and skips the gateway.",
      "whyWrong": {
        "d": "That is the effect of too narrow a mask.",
        "c": "The mask does not affect lease duration.",
        "a": "Resolution depends on the DNS server reached."
      }
    },
    "rdiag-q10": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Both causes produce this symptom; inventory and context settle it."
    },
    "rdiag-q11": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It is only valid on the segment: routers do not forward it. It only serves to talk to direct neighbours."
    },
    "rdiag-q12": {
      "type": "short",
      "accepted": [
        "ipconfig /all"
      ],
      "explanation": "`ipconfig /all` shows the full configuration of each interface."
    },
    "rdiag-q13": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "State, VLAN and errors cover the most frequent local causes.",
      "whyWrong": {
        "c": "The browser plays no part at the port."
      }
    },
    "rdiag-q14": {
      "type": "single",
      "correct": "c",
      "explanation": "ICMP is often filtered: also test the service port. The result proves nothing about services.",
      "whyWrong": {
        "a": "A firewall may simply ignore the echo.",
        "b": "Nothing locates the cause.",
        "d": "TCP can pass while ICMP is blocked."
      }
    },
    "rdiag-q15": {
      "type": "single",
      "correct": "a",
      "explanation": "Later hops answer: the silent router does forward packets. Only its message is missing.",
      "whyWrong": {
        "d": "A cut would stop hop 3 from answering.",
        "c": "The destination answered at hop 3.",
        "b": "A loop would repeat addresses."
      }
    },
    "rdiag-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "Each router that exhausts the TTL returns a message revealing its address.",
      "whyWrong": {
        "a": "No access to the tables is needed.",
        "d": "DNS only serves to display names.",
        "b": "No port scan is performed."
      }
    },
    "rdiag-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "Small packets pass, large ones are lost without the sender being told.",
      "whyWrong": {
        "d": "The connection would not be set up without resolution.",
        "c": "A closed port would refuse the connection.",
        "b": "Cuts would be independent of size."
      }
    },
    "rdiag-q18": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Routing can be asymmetric: capturing on both sides is sometimes needed."
    },
    "rdiag-q19": {
      "type": "truefalse",
      "correct": true,
      "explanation": "It limits exposure and isolates one variable, provided it is removed afterwards."
    },
    "rdiag-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "Outbound works; the reply is lost between server and client.",
      "whyWrong": {
        "c": "The application has not been reached yet.",
        "a": "TLS starts after the TCP connection.",
        "b": "The SYN already reached the right address."
      }
    },
    "rdiag-q21": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "With no reply, TCP retransmits then gives up. The client never gets an explicit refusal.",
      "whyWrong": {
        "b": "An RST is an explicit refusal.",
        "a": "A 500 error implies a successful connection."
      }
    },
    "rdiag-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "An RST came back: the destination’s stack, or a device, refused.",
      "whyWrong": {
        "c": "A powered-off machine answers nothing: timeout.",
        "a": "The error would concern resolution.",
        "d": "The certificate is examined after connecting."
      }
    },
    "rdiag-q23": {
      "type": "single",
      "correct": "b",
      "explanation": "NXDOMAIN is an answer: the name is declared non-existent. Another resolver may answer differently.",
      "whyWrong": {
        "c": "That would be a timeout with no answer.",
        "a": "That would be SERVFAIL.",
        "d": "DNS does not test ports."
      }
    },
    "rdiag-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "Listening on 127.0.0.1 or a local rule explain this; `ss -ltnp` shows it.",
      "whyWrong": {
        "c": "It does not prevent the TCP connection.",
        "b": "The service answers locally, it works.",
        "a": "The connection fails before any HTTP exchange."
      }
    },
    "rdiag-q25": {
      "type": "single",
      "correct": "c",
      "explanation": "The connection is established, failure occurs during TLS. The message names the certificate.",
      "whyWrong": {
        "a": "The address was obtained before connecting.",
        "d": "The TCP connection proves the route exists.",
        "b": "A closed port would have refused it."
      }
    },
    "rdiag-q26": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The option skips verification: it removes the protection without fixing the certificate."
    },
    "rdiag-q27": {
      "type": "truefalse",
      "correct": true,
      "explanation": "If the address answers and the name does not, resolution is at fault."
    },
    "rdiag-q28": {
      "type": "short",
      "accepted": [
        "ss"
      ],
      "explanation": "`ss -ltnp` lists listening TCP sockets, without name resolution, with processes."
    },
    "rdiag-q29": {
      "type": "single",
      "correct": "a",
      "explanation": "It may be an incident: preserve traces and understand the origin.",
      "whyWrong": {
        "b": "The cause would stay active and unseen.",
        "c": "The evidence would be lost.",
        "d": "That destroys what allows analysis."
      }
    },
    "rdiag-q30": {
      "type": "single",
      "correct": "d",
      "explanation": "Without a baseline, you cannot tell whether a value is abnormal.",
      "whyWrong": {
        "a": "Synchronisation remains necessary.",
        "c": "It complements them without replacing them.",
        "b": "No measurement guarantees that."
      }
    },
    "rdiag-q31": {
      "type": "single",
      "correct": "b",
      "explanation": "The scope equals a VLAN: check what is specific to it. Other VLANs are served normally.",
      "whyWrong": {
        "c": "Internal addressing does not depend on it.",
        "a": "The certificate comes after addressing.",
        "d": "The tunnel does not hand out these addresses."
      }
    },
    "rdiag-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "It is a resolver-side failure, for example an unreachable authoritative server or failed DNSSEC validation.",
      "whyWrong": {
        "b": "That is what NXDOMAIN means.",
        "d": "A cache does not produce this code by itself.",
        "a": "Classic DNS uses no password."
      }
    },
    "rdiag-q33": {
      "type": "single",
      "correct": "a",
      "explanation": "The largest size that passes unfragmented reveals the usable path MTU.",
      "whyWrong": {
        "d": "Names say nothing about sizes.",
        "b": "Port state does not measure packet size.",
        "c": "Resolution does not measure the path."
      }
    },
    "rdiag-q34": {
      "type": "single",
      "correct": "c",
      "explanation": "Damaged frames come from the physical medium or link negotiation.",
      "whyWrong": {
        "a": "DHCP does not damage frames.",
        "b": "It acts far above the link.",
        "d": "Remote routing does not affect this port."
      }
    },
    "rdiag-q35": {
      "type": "single",
      "correct": "b",
      "explanation": "curl stops before any connection when the name cannot be resolved.",
      "whyWrong": {
        "c": "Resolution has then succeeded.",
        "a": "The failure happens during TLS.",
        "d": "An HTTP response proves everything below works."
      }
    },
    "rdiag-q36": {
      "type": "single",
      "correct": "a",
      "explanation": "Without a common time, one cannot establish what came before what.",
      "whyWrong": {
        "d": "Time does not affect routing speed.",
        "b": "MTU depends on encapsulation.",
        "c": "Conflicts depend on addressing."
      }
    },
    "rdiag-q37": {
      "type": "truefalse",
      "correct": false,
      "explanation": "ICMP and TCP are distinct: the port itself must be tested. These are two different tests."
    },
    "rdiag-q38": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A difference in configuration or result often points to the cause."
    },
    "rdiag-q39": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "curl shows the client-side steps, not the server’s internal state.",
      "whyWrong": {
        "a": "The client cannot see the server’s table."
      }
    },
    "rdiag-q40": {
      "type": "open",
      "model": "Bound it (which services, which users, since when), compare with another site, measure latency and loss along the path, check load and errors on the branch link against the baseline, test MTU and DNS resolution, then state a testable hypothesis and document.",
      "criteria": [
        "Scope and comparison",
        "Measurements along the path",
        "Testable hypothesis and written record"
      ],
      "explanation": "Localised slowness is handled by comparing measurements, not by changing settings at random."
    }
  },
};
