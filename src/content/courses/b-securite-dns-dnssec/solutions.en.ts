import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "b-securite-dns-dnssec",
  "practice": {
    "diagnostic": {
      "blocks": [
        {
          "t": "p",
          "text": "The answer exists but validation fails: the problem is DNSSEC, not a missing name."
        },
        {
          "t": "p",
          "text": "Compare the parent zone DS with the DNSKEYs and check RRSIG expiry dates."
        },
        {
          "t": "p",
          "text": "Fix the DS or re-sign, then wait for caches to expire; disabling validation for users is not a fix."
        }
      ]
    },
    "capture": {
      "blocks": [
        {
          "t": "p",
          "text": "Each failure is qualified separately: a DNS error answer does not explain a TCP refusal or silence."
        },
        {
          "t": "p",
          "text": "The evidence is the quoted packet, with its time and response code."
        }
      ]
    },
    "cas-inventaire-domaines": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "The record pointing to a deleted service comes first because a third party may claim it.",
            "Keep and protect an unused domain rather than let it expire, to prevent its reuse."
          ]
        }
      ]
    }
  }
};
