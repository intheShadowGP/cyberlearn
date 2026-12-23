import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "b-analyse-paquets",
  "practice": {
    "trois-captures": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "A: connection refused. Check that the SSH service listens and the firewall rule (reject).",
            "B: the connection opens, then the client closes it without sending data: look at the client logs.",
            "C: the name does not exist for this resolver. Check spelling, zone and resolver used."
          ]
        }
      ]
    },
    "ecrire-filtres": {
      "blocks": [
        {
          "t": "code",
          "lang": "bash",
          "code": "tcpdump -ni eth0 -c 5000 -w web.pcap \"host 192.168.1.20 and host 192.168.1.80 and (tcp port 80 or tcp port 443)\""
        },
        {
          "t": "p",
          "text": "Display filter: `tcp.flags.syn == 1 && tcp.flags.ack == 0`. `-c` bounds the packet count."
        }
      ]
    },
    "labo-pcap-triage": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Unanswered: check filtering and capture on the server side.",
            "Refused: check the service is listening. Unknown name: check the typing and the DNS zone."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Separating delays shows whether the lag comes from naming, network or server.",
            "A single-side capture does not show what happens beyond; a second measurement may be needed."
          ]
        }
      ]
    }
  }
};
