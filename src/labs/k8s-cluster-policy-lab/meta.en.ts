import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Hardening a Kubernetes cluster: RBAC, network and Pod Security",
  "context": "A three-pod web application (web, api, db) runs in the shop namespace. A security test showed that the web pod can be compromised through an application flaw. You must configure RBAC rights, the NetworkPolicy and the Pod Security profile so that the attacker cannot pivot, without breaking the application.",
  "objective": "Configure and justify defence in depth (RBAC, network, admission) against attack scenarios, while preserving the necessary flows and rights.",
  "steps": [
    "Read the architecture and the needs of each pod.",
    "Set the RBAC rights, the NetworkPolicy and the Pod Security profile.",
    "Run the evaluation: read for each attack why it passes or not.",
    "Iterate until all attacks are blocked without breaking the application, then answer the questions."
  ]
};
