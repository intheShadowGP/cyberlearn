import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "nftables-review-lab",
  "hints": [
    "The first matching terminal rule decides.",
    "`ct state established,related` only concerns packets of an already known connection."
  ],
  "questions": [
    {
      "id": "nfl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-nft-structure"
      ],
      "prompt": "Why is SSH reachable from the Internet?",
      "options": [
        {
          "id": "a",
          "text": "An earlier rule accepts port 22 without filtering the source"
        },
        {
          "id": "b",
          "text": "The loopback rule applies to every interface"
        },
        {
          "id": "c",
          "text": "The default policy of the chain is permissive"
        },
        {
          "id": "d",
          "text": "Connection tracking treats SSH as established"
        }
      ]
    },
    {
      "id": "nfl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-nft-policy"
      ],
      "prompt": "What happens to packet P4?",
      "options": [
        {
          "id": "a",
          "text": "Accepted, as no rule forbids it"
        },
        {
          "id": "b",
          "text": "Passed to the forward chain"
        },
        {
          "id": "c",
          "text": "Rejected with an ICMP port unreachable message"
        },
        {
          "id": "d",
          "text": "Silently dropped by the chain policy"
        }
      ]
    },
    {
      "id": "nfl-q3",
      "type": "truefalse",
      "difficulty": 3,
      "skills": [
        "c-nft-verify"
      ],
      "prompt": "P5 (ICMPv6) is dropped: “ip protocol icmp” only covers IPv4, which can break IPv6 neighbor discovery."
    },
    {
      "id": "nfl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-nft-safety"
      ],
      "prompt": "How do you apply the fix on a remote server without risking locking yourself out?",
      "options": [
        {
          "id": "a",
          "text": "Flush every rule then retype them by hand"
        },
        {
          "id": "b",
          "text": "Dry-run the file and schedule an automatic rollback"
        },
        {
          "id": "c",
          "text": "Reboot the server right after the change"
        },
        {
          "id": "d",
          "text": "Disable connection tracking during the change"
        }
      ]
    }
  ]
};
