import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "pcap-triage-lab",
  "questions": {
    "pcl-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Four identical SYNs spaced 1, 2 then 4 seconds apart with no answer at all: exponential retransmission of an opening never acknowledged. Silent filtering, host down or missing return path.",
      "whyWrong": {
        "b": "No SYN-ACK: TLS never started.",
        "c": "An active refusal would show a RST in reply to the SYN.",
        "d": "The name resolved to 10.0.5.10 before the SYNs."
      }
    },
    "pcl-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "The resolver answers NXDomain: the requested name does not exist for it. The “exemple” suffix differs from the “example” used by the intranet: a typing or configuration mistake.",
      "whyWrong": {
        "a": "It answers within three milliseconds.",
        "b": "Both query and answer get through.",
        "d": "No session is attempted: the name has no address."
      }
    },
    "pcl-q3": {
      "type": "short",
      "accepted": [
        "10.0.5.11"
      ],
      "explanation": "10.0.5.11 answers the SYN with a RST-ACK: the host is reachable but nothing listens on 8080, or a firewall explicitly rejects."
    },
    "pcl-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The workstation exchanges correctly with the resolver and sets up a session with 10.0.5.12: the link works. The three failures have distinct causes."
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "What you needed to see"
    },
    {
      "t": "list",
      "items": [
        "10.0.5.10:443: unanswered SYN, to be checked on the firewall and on the server.",
        "fichiers.corp.exemple: NXDomain, name error.",
        "10.0.5.11:8080: RST, stopped service or explicit rejection.",
        "10.0.5.12:443: connection set up, the workstation’s network works."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "Break “everything is broken” down into observable flows, then ask for a server-side capture or the firewall log for each before changing anything."
    }
  ]
};
