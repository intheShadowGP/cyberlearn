import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "k8s-cluster-policy-lab",
  "hints": [
    "Start with the question: what can the attacker do with the web service account token alone?",
    "A right that web does not strictly need must be removed, not just monitored.",
    "Default deny is powerful but also blocks necessary flows: list them before enabling it."
  ],
  "questions": [
    {
      "id": "k8policy-q1",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "k8-rbac"
      ],
      "prompt": "Why is the “pods: create” right on the web service account dangerous if web is compromised?",
      "options": [
        {
          "id": "a",
          "text": "The attacker can launch a pod with the options they choose, for example privileged or with a host mount, if admission does not forbid it"
        },
        {
          "id": "b",
          "text": "It slows down the pod scheduler of the whole cluster"
        },
        {
          "id": "c",
          "text": "It automatically deletes the namespace’s audit logs"
        },
        {
          "id": "d",
          "text": "It forces a second authentication token to be provided on each call"
        }
      ]
    },
    {
      "id": "k8policy-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "k8-reseau"
      ],
      "prompt": "After enabling “deny all” with only web → api and api → db ticked, web can no longer reach api by its service name. What is the most likely cause?",
      "options": [
        {
          "id": "a",
          "text": "Name resolution is cut because cluster DNS is no longer allowed outbound"
        },
        {
          "id": "b",
          "text": "The api image is too old to respond"
        },
        {
          "id": "c",
          "text": "The Restricted profile blocks all domain names"
        },
        {
          "id": "d",
          "text": "The web service account lost its token"
        }
      ]
    },
    {
      "id": "k8policy-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "k8-admission"
      ],
      "prompt": "What is the main difference between the Baseline and Restricted Pod Security profiles?",
      "options": [
        {
          "id": "a",
          "text": "Baseline forbids known escalations while remaining compatible with most applications; Restricted adds hardening requirements such as running without root"
        },
        {
          "id": "b",
          "text": "Baseline encrypts volumes whereas Restricted does not"
        },
        {
          "id": "c",
          "text": "Both profiles are identical, only the name differs"
        },
        {
          "id": "d",
          "text": "Restricted allows privileged mode on simple request"
        }
      ]
    },
    {
      "id": "k8policy-q4",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "k8-rbac",
        "k8-reseau"
      ],
      "prompt": "Which of these measures limit an attacker’s pivot from the compromised web pod?",
      "options": [
        {
          "id": "a",
          "text": "Removing the service account’s secret-reading rights"
        },
        {
          "id": "b",
          "text": "Blocking the web → db and web → cloud metadata flows"
        },
        {
          "id": "c",
          "text": "Increasing the size of log files"
        },
        {
          "id": "d",
          "text": "Giving web a wider ClusterRole to ease debugging"
        }
      ]
    },
    {
      "id": "k8policy-q5",
      "type": "open",
      "difficulty": 3,
      "skills": [
        "k8-revue"
      ],
      "prompt": "Write in 5 to 8 lines the review note you would attach to this application’s production request: gaps found, prioritized fixes and residual risk."
    }
  ]
};
