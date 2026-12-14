import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Advanced Kubernetes: securing the cluster, access, network and runtime",
  "summary": "Audit and harden a Kubernetes cluster: architecture and control plane, RBAC and service accounts, network policies, admission control and Pod Security Standards, secrets, runtime detection, logging and review of a deliberately misconfigured cluster.",
  "objectives": [
    "Describe a cluster’s architecture and the sensitive control plane components.",
    "Audit RBAC rights and service accounts according to least privilege.",
    "Design network policies with default deny, including egress and DNS.",
    "Apply Pod Security Standards profiles and admission control.",
    "Protect secrets, images and the execution chain of workloads.",
    "Run the review of a misconfigured cluster and prioritize remediation."
  ],
  "prerequisiteKnowledge": [
    "“Containers and Kubernetes: isolation, images and hardening” course",
    "Notions of networking and access control"
  ],
  "skills": {
    "k8-arch": "Cluster architecture and sensitive components",
    "k8-rbac": "RBAC and service accounts",
    "k8-reseau": "Default-deny network policies",
    "k8-admission": "Admission control and Pod Security Standards",
    "k8-secrets": "Secrets, images and execution chain",
    "k8-detect": "Audit and runtime detection",
    "k8-revue": "Cluster review and remediation"
  }
};
