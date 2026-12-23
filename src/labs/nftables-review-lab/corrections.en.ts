import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "nftables-review-lab",
  "questions": {
    "nfl-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "The “tcp dport { 22, 443 } accept” rule accepts SSH with no source condition. The restricted rule placed after it is never reached by those packets.",
      "whyWrong": {
        "b": "It only targets the lo interface.",
        "c": "The policy is drop.",
        "d": "A new connection is in state new."
      }
    },
    "nfl-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "No rule matches port 5432: the chain’s drop policy applies, with no reply to the sender.",
      "whyWrong": {
        "a": "The opposite is true with a drop policy.",
        "b": "A packet addressed to the server does not go through forward.",
        "c": "That would require a reject action."
      }
    },
    "nfl-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "In the inet family, “ip protocol” only matches IPv4. The required ICMPv6 types, including neighbor discovery, must be allowed too."
    },
    "nfl-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "Check syntax with “nft -c -f”, keep the current ruleset and schedule an automatic rollback before applying: a mistake fixes itself.",
      "whyWrong": {
        "a": "With a drop policy, the session can be cut while typing.",
        "c": "Rebooting prevents no mistake.",
        "d": "The current session relies precisely on that tracking."
      }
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
        "Remove 22 from the broad rule: “tcp dport 443 accept”.",
        "Keep the SSH rule restricted to 10.0.99.0/24.",
        "Add the required ICMPv6 types."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "Test every rule with packets expected to pass and expected to fail: a positive-only test would never have revealed the opening."
    }
  ]
};
