import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "k8s-cluster-policy-lab",
  "questions": {
    "k8policy-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Creating pods means choosing their security parameters. Without admission control (Pod Security profile) or removal of the right, a stolen token can reach the node. Least privilege and admission complement each other.",
      "whyWrong": {
        "b": "The scheduler is not slowed down by a right: the risk is of another kind.",
        "c": "Audit logs are not deleted by this right.",
        "d": "No second token is required: that is precisely the problem."
      }
    },
    "k8policy-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "A default deny also blocks traffic to DNS. Outbound traffic to the cluster DNS must be explicitly allowed, otherwise service names no longer resolve.",
      "whyWrong": {
        "b": "The age of the image has no link with name resolution.",
        "c": "Pod Security does not filter domain names: it controls pod parameters.",
        "d": "The service account token plays no part in name resolution."
      }
    },
    "k8policy-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "The three profiles are Privileged, Baseline and Restricted. Baseline blocks known escalations (privileged container, hostPath…), Restricted also imposes hardening good practices and may require adapting images, for example a non-root base.",
      "whyWrong": {
        "b": "Profiles encrypt nothing: they control pod parameters.",
        "c": "The profiles clearly differ in their level of restriction.",
        "d": "Restricted is the strictest: it does not allow privileged mode."
      }
    },
    "k8policy-q4": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "RBAC least privilege and network segmentation reduce what the attacker can read or reach. Logs help detect, without preventing; widening rights worsens the risk.",
      "whyWrong": {
        "c": "More logs help detect but do not limit the pivot.",
        "d": "A wider ClusterRole increases the attacker’s radius of action."
      }
    },
    "k8policy-q5": {
      "type": "open",
      "model": "Gaps: the web service account reads secrets of all namespaces, can create pods and open shells (exec); no network filtering (direct database access, Internet egress, cloud metadata); no Pod Security profile. Fixes by priority: 1) remove unneeded RBAC rights, keep only reading its configuration; 2) apply a default deny and allow only ingress → web, web → api, api → db and DNS; 3) apply Restricted after rebuilding the database image as non-root, otherwise Baseline. Residual risk: an application flaw remains exploitable in web, but the impact is limited to that pod; monitor API access and denied connections.",
      "criteria": [
        "Gaps are described factually (rights, flows, profile).",
        "Fixes are prioritized and justified by risk.",
        "DNS or the necessary flows are mentioned.",
        "A residual risk and monitoring are stated."
      ],
      "explanation": "A useful review note is factual, prioritized and states the residual risk."
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "A cluster defends itself in **layers**: RBAC to limit what the token can do, NetworkPolicy to limit what a pod can reach, Pod Security to limit what a pod can request. No layer is enough alone: a compromised pod remains an entry point."
    },
    {
      "t": "list",
      "items": [
        "**RBAC**: remove rights on secrets, pod creation and exec when the application does not need them; avoid wide ClusterRoles.",
        "**NetworkPolicy**: without a policy, everything is allowed; with “deny all”, DNS and the necessary flows must be allowed.",
        "**Pod Security**: Baseline forbids known escalations; Restricted goes further but may require adapting images.",
        "**Verify**: test business needs after each hardening step."
      ]
    },
    {
      "t": "callout",
      "kind": "info",
      "title": "Limits of the lab",
      "text": "The engine is a simplified simulation on fictional data: it illustrates principles, not the exact behaviour of a real cluster. Features and profiles must be checked in the official Kubernetes documentation for the version used."
    }
  ]
};
