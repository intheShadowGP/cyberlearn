import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "l-kubernetes-cluster-avance",
  "practice": {
    "revue-cluster-mal-configure": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Flaw",
            "Impact",
            "Fix"
          ],
          "rows": [
            [
              "API server reachable from the internet",
              "Direct target, control of the cluster if credentials are compromised",
              "Restrict network access, strong authentication, filtering"
            ],
            [
              "Service account bound to cluster administration",
              "Compromising one pod gives the whole cluster",
              "Role limited to the namespace and useful resources"
            ],
            [
              "Privileged pod with host root volume",
              "Escape to the node",
              "Forbid through admission, Restricted profile"
            ],
            [
              "No network policy",
              "Free lateral movement and exfiltration",
              "Default deny, explicit allowances, DNS"
            ],
            [
              "Secrets not encrypted at rest",
              "Reading all secrets if the store is accessed",
              "Encryption at rest, secrets manager"
            ],
            [
              "No audit log",
              "No detection or investigation possible",
              "Enable audit, export outside the cluster"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Order**: (1) API exposure and service account rights, (2) privileged pods and profiles, (3) network policies, (4) secrets, (5) audit. **Verification**: replay the tests (an unauthorized pod no longer reaches the database, creating a privileged pod is refused, the service account token cannot read another namespace’s secrets) and check the audit log is present."
        }
      ]
    },
    "revue-rbac": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Binding",
            "Risk",
            "Fix"
          ],
          "rows": [
            [
              "A — all verbs, all resources",
              "Critical: equivalent to cluster administrator for a pipeline account",
              "Role limited to the namespaces and resources deployed; short tokens"
            ],
            [
              "C — pod creation everywhere",
              "High: the right to create pods often allows access to secrets and tokens",
              "Limit to the namespaces concerned, enforce security profiles through admission"
            ],
            [
              "B — reading a namespace’s secrets",
              "Medium: global read of the namespace’s secrets",
              "Limit to named secrets; check necessity"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Audit**: creation of bindings, use of administration roles, mass secret reads, creation of privileged pods, access from unusual addresses."
        }
      ]
    },
    "politique-reseau": {
      "blocks": [
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Default deny of ingress and egress for all pods of the namespace.",
            "Allow DNS to the resolution service.",
            "Allow front-end ingress from the ingress controller on port 8080.",
            "Allow front end to API on port 3000.",
            "Allow API to database on port 5432, and the database to accept only the API.",
            "Allow API egress to the payment service addresses, and nothing else."
          ]
        },
        {
          "t": "p",
          "text": "**Tests**: (1) from a front-end pod, a direct connection to the database is refused; (2) from the API, a connection to any internet address is refused except the payment service; (3) a pod from another namespace does not reach the database. Also check that the network plugin really enforces the policies."
        }
      ]
    }
  }
};
