import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "c-linux-reseau-nftables",
  "practice": {
    "lire-regles": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "All TCP ports, from any IPv4 or IPv6 address.",
            "The broad rule already accepts port 22 before it is reached.",
            "Remove the range and allow only the needed ports, plus loopback."
          ]
        }
      ]
    },
    "ouvrir-base": {
      "blocks": [
        {
          "t": "code",
          "lang": "text",
          "code": "tcp dport 5432 ip saddr 198.51.100.10 accept"
        },
        {
          "t": "list",
          "items": [
            "In the drop-policy input chain, after state tracking.",
            "Connect from the application server, then expect failure from another machine."
          ]
        }
      ]
    },
    "labo-nftables-review": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "SSH must be removed from the broad rule; ICMPv6 must be handled.",
            "Negative tests: SSH from an outside address, database port."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Default deny; allow established connections, HTTPS and management only from the intended network.",
            "An automatic revert after a delay avoids locking yourself out."
          ]
        }
      ]
    }
  }
};
