import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "network-outage-lab",
  "questions": {
    "netl-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "They validate the IP path for ICMP, saying nothing about the name or service.",
      "whyWrong": {
        "a": "ICMP does not test a web service.",
        "b": "The pings target addresses.",
        "c": "A firewall may allow ICMP and filter other flows."
      }
    },
    "netl-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "The distributed DNS does not answer, the right one does, and the scope was changed at 19:40.",
      "whyWrong": {
        "b": "Addressing and gateway are correct.",
        "c": "The TCP connection to port 443 succeeds.",
        "d": "The server on another network is reached."
      }
    },
    "netl-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Closeness in time suggests a lead; the tests contradict it: link and neighbourhood work."
    },
    "netl-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Options come with the lease: only a lease renewal applies the fix.",
      "whyWrong": {
        "d": "No hardware is involved.",
        "a": "A resolver does not exclude machines for that.",
        "b": "The gateway routes, it does not resolve for them."
      }
    },
    "netl-q5": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "Check the distributed configuration, then the original symptom.",
      "whyWrong": {
        "b": "The firewall is not at fault.",
        "c": "This log enabled the diagnosis."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "What to see"
    },
    {
      "t": "list",
      "items": [
        "IP path and port 443 work: the service is not at fault.",
        "The distributed DNS server (`10.20.9.53`) does not answer; `10.20.0.53` does.",
        "The floor’s scope was changed the day before: the DNS option is wrong."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Fix and prevention",
      "text": "Fix the option, renew leases, verify from a machine on the floor, then add review of scope changes and monitoring of resolution."
    }
  ]
};
