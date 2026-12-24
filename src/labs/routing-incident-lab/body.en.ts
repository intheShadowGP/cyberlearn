import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "routing-incident-lab",
  "hints": [
    "Authentication must match on both sides.",
    "The most specific prefix wins over the shortest path."
  ],
  "questions": [
    {
      "id": "rtl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "route-diag"
      ],
      "prompt": "Why did the OSPF adjacency drop?",
      "options": [
        {
          "id": "a",
          "text": "The MTU differs between the two interfaces"
        },
        {
          "id": "b",
          "text": "The Hello intervals do not match"
        },
        {
          "id": "c",
          "text": "The two routers are in different areas"
        },
        {
          "id": "d",
          "text": "The key was changed on one side only"
        }
      ]
    },
    {
      "id": "rtl-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "bgp-base"
      ],
      "prompt": "Why does traffic to 192.0.2.200 go to AS 64666?",
      "options": [
        {
          "id": "a",
          "text": "Its /25 announcement is more specific than the /24"
        },
        {
          "id": "b",
          "text": "Its AS path is shorter than ours"
        },
        {
          "id": "c",
          "text": "Its local preference is higher in our network"
        },
        {
          "id": "d",
          "text": "Its announcement carries a lower MED"
        }
      ]
    },
    {
      "id": "rtl-q3",
      "type": "truefalse",
      "difficulty": 3,
      "skills": [
        "route-secu"
      ],
      "prompt": "The published ROA lets a network doing origin validation reject the /25 announcement."
    },
    {
      "id": "rtl-q4",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "route-secu"
      ],
      "prompt": "Why does the ROA not protect everyone?",
      "options": [
        {
          "id": "a",
          "text": "Validation only applies to routes learned through OSPF"
        },
        {
          "id": "b",
          "text": "A ROA can never set a maximum length"
        },
        {
          "id": "c",
          "text": "Each network must enable filtering of invalid announcements"
        },
        {
          "id": "d",
          "text": "The ROA expires automatically after one hour"
        }
      ]
    },
    {
      "id": "rtl-q5",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "route-secu"
      ],
      "prompt": "Which actions are appropriate during the hijack?",
      "options": [
        {
          "id": "a",
          "text": "Keep timestamped evidence of observed announcements"
        },
        {
          "id": "b",
          "text": "Delete our ROA to simplify routing"
        },
        {
          "id": "c",
          "text": "Disable OSPF authentication on all links"
        },
        {
          "id": "d",
          "text": "Contact our providers and the AS relaying the announcement"
        }
      ]
    }
  ]
};
