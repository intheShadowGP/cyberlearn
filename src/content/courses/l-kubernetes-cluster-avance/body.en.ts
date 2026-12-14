import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "l-kubernetes-cluster-avance",
  "lesson": {
    "intro": "Kubernetes orchestrates thousands of containers, but **its default configuration is not designed for isolation between tenants**: without a network policy, any pod can reach any pod; an overpowered service account gives the whole cluster to whoever compromises a single pod; a privileged pod allows escaping the container. The previous course laid down container isolation and image hardening; this one covers the **cluster itself**: control plane, access, network, admission, secrets, detection. The definitions of pod security profiles, network policies, role-based access control and admission control were reread on the official documentation on 14 December 2026, from extracted summaries of the pages.",
    "sections": [
      {
        "id": "architecture",
        "title": "Cluster architecture and sensitive components",
        "blocks": [
          {
            "t": "p",
            "text": "A cluster consists of a **control plane** (API server, cluster state store, scheduler, controller managers) and worker **nodes** that run pods (kubelet agent, container runtime). Almost everything goes through the **API server**, which authenticates, authorizes (RBAC) and then applies admission control before recording the state."
          },
          {
            "t": "table",
            "head": [
              "Component",
              "Role",
              "Risk if compromised or exposed"
            ],
            "rows": [
              [
                "**API server**",
                "Entry point of all operations",
                "Total control of the cluster; never expose without strong authentication and network filtering"
              ],
              [
                "**State store (etcd)**",
                "Holds configuration and secrets",
                "Reading all secrets; encryption at rest and restricted access needed"
              ],
              [
                "**Kubelet**",
                "Manages a node’s pods",
                "Command execution in pods, token access; kubelet authentication and authorization to enable"
              ],
              [
                "**Nodes**",
                "Run workloads",
                "Container escape to the host, token theft"
              ],
              [
                "**Web UI or admin tools**",
                "Ease operations",
                "Administration account exposed on the internet"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "The layers",
            "text": "The official security documentation describes protection of the control plane, secrets, workloads (security profiles, runtime classes, network policies), admission control and auditing. The cloud-native layered model is detailed on a page not reread in this session."
          }
        ]
      },
      {
        "id": "rbac",
        "title": "RBAC, service accounts and least privilege",
        "blocks": [
          {
            "t": "p",
            "text": "Role-based access control (**RBAC**) consists of **Role** (additive permissions, limited to a namespace), **ClusterRole** (cluster-wide permissions, or reusable in a namespace) and **bindings** (**RoleBinding** grants a role’s permissions to subjects — users, groups, service accounts — within a namespace; **ClusterRoleBinding** cluster-wide). Permissions are **additive**: there is no explicit deny."
          },
          {
            "t": "table",
            "head": [
              "Risk",
              "Example",
              "Fix"
            ],
            "rows": [
              [
                "Binding to a cluster administrator role",
                "An application service account bound to an administrator role",
                "Role limited to the namespace and useful resources"
              ],
              [
                "Wildcards in rules",
                "“All” verbs or resources",
                "List verbs and resources precisely"
              ],
              [
                "Secret read rights",
                "A pod reads all secrets of the namespace",
                "Limit to named secrets; avoid global read"
              ],
              [
                "Right to create pods or bind roles",
                "Allows indirectly obtaining broader rights",
                "Restrict and monitor these sensitive verbs"
              ],
              [
                "Service account token mounted by default",
                "Each pod receives a token even if it needs none",
                "Disable automatic mounting when unnecessary"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**One service account per application**, with minimal rights.",
              "**Periodic review** of bindings, notably those to administration roles.",
              "**Human authentication** through a central identity provider, with MFA, rather than shared durable certificates or tokens.",
              "**Audit logging** of sensitive API requests."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Creating pods = a lot of power",
            "text": "Whoever can create a pod in a namespace can often make it mount secrets, service account tokens or, without admission control, host volumes. This right must be treated as sensitive."
          },
          {
            "t": "def",
            "term": "RBAC",
            "text": "Role-based access control: roles (Role, ClusterRole) define additive permissions, granted to subjects (users, groups, service accounts) through bindings."
          }
        ]
      },
      {
        "id": "reseau",
        "title": "Network policies: default deny",
        "blocks": [
          {
            "t": "p",
            "text": "Without a network policy, **all inbound and outbound traffic is allowed** between the pods of a namespace (and between namespaces). A **default-deny policy** selects all pods (empty selector) and blocks the declared directions (ingress, egress, or both); policies are then **additive**: explicit allow rules are added. Beware: a total egress deny also blocks **DNS**, which must be explicitly allowed. Enforcement of policies depends on the installed network plugin, which must support them."
          },
          {
            "t": "table",
            "head": [
              "Step",
              "Policy"
            ],
            "rows": [
              [
                "1",
                "Default deny of ingress and egress in each application namespace"
              ],
              [
                "2",
                "Allow DNS to the resolution service"
              ],
              [
                "3",
                "Allow only the necessary flows (front to API, API to database)"
              ],
              [
                "4",
                "Restrict access between namespaces and to the outside (list of destinations)"
              ],
              [
                "5",
                "Test: an unauthorized pod must not reach the database"
              ]
            ]
          },
          {
            "t": "example",
            "title": "Example: three tiers",
            "blocks": [
              {
                "t": "p",
                "text": "A namespace contains a front end, an API and a database. After default deny, you allow: internet to front end, front end to API on its port, API to database on its port, and DNS. A compromised pod in the front end then cannot reach the database, and cannot exfiltrate to the internet if egress is limited."
              }
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Check that it applies",
            "text": "A network policy without a compatible network plugin does nothing and gives false assurance. Any policy deployment is verified by connection tests from an unauthorized pod."
          }
        ]
      },
      {
        "id": "admission-pod-security",
        "title": "Admission control and Pod Security Standards",
        "blocks": [
          {
            "t": "p",
            "text": "**Admission controllers** act after authentication and authorization: **validating** ones accept or reject a request without modifying it; **mutating** ones can modify the resource being created. They let you enforce rules on all objects (allowed images, security profiles, mandatory labels) before their creation."
          },
          {
            "t": "table",
            "head": [
              "Pod Security profile",
              "Principle",
              "Use"
            ],
            "rows": [
              [
                "**Privileged**",
                "Unrestricted",
                "Trusted system workloads (network, storage)"
              ],
              [
                "**Baseline**",
                "Minimal restrictions preventing known privilege escalations",
                "Common applications"
              ],
              [
                "**Restricted**",
                "Strict hardening per best practice: non-root execution, no privilege escalation, seccomp profile, dropped capabilities",
                "Critical applications or less trusted users"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Apply per namespace** the suitable profile, with a warning phase before blocking.",
              "**Forbid** privileged pods, host network or process access, host-path volumes, except justified exceptions.",
              "**Control images**: allowed registries, signatures, immutable tags (see the supply chain course).",
              "**Policies as code** versioned and tested, with dated exception management."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "An admission controller is itself critical",
            "text": "If an external admission controller is unavailable and configured to “let through”, the rules vanish; configured to “block”, it can paralyze the cluster. Plan high availability and failure behaviour."
          },
          {
            "t": "def",
            "term": "Admission controller",
            "text": "Component acting after authentication and authorization and before an object is recorded: validating (accepts or rejects) or mutating (can modify the resource)."
          }
        ]
      },
      {
        "id": "secrets-images",
        "title": "Secrets, images and the execution chain",
        "blocks": [
          {
            "t": "p",
            "text": "Kubernetes **Secrets** are, by default, **encoded and not encrypted** in the state store: anyone who accesses it, or can read them through the API, sees them. You enable **encryption at rest**, restrict access through RBAC, prefer an **external secrets manager** and short-lived tokens, and avoid secrets in environment variables and images."
          },
          {
            "t": "list",
            "items": [
              "**Images**: known provenance, vulnerability scanning, version pinned by digest, non-root user, read-only root filesystem.",
              "**Runtime isolation**: dropping unneeded capabilities, seccomp profile, host isolation profile; hardened runtime class for untrusted workloads.",
              "**Nodes**: minimal system, automated updates, restricted administration access.",
              "**Supply chain**: signing and verification at admission (see the dedicated course)."
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Defence in depth",
            "text": "No layer is enough: a compromised pod must hit a non-root user, a read-only filesystem, a network policy, a service account without rights, and logs that see the attack."
          }
        ]
      },
      {
        "id": "detection-journaux",
        "title": "Runtime detection, audit and observability",
        "blocks": [
          {
            "t": "p",
            "text": "A cluster is monitored at several levels: the **API audit log** (who did what, when, with which account), **application and node logs**, **cluster events**, and **runtime detection** (abnormal behaviour in containers: unexpected shell, access to sensitive files, unusual outbound connection)."
          },
          {
            "t": "table",
            "head": [
              "Signal",
              "Why it is suspicious",
              "Response"
            ],
            "rows": [
              [
                "Creation of a privileged pod by a service account",
                "Escape or escalation attempt",
                "Alert, quarantine, rights review"
              ],
              [
                "Mass reading of secrets",
                "Secret harvesting",
                "Token revocation, investigation of the account"
              ],
              [
                "Interactive shell in a production container",
                "Unplanned access",
                "Session analysis, pod isolation"
              ],
              [
                "Outbound connection to an unknown destination",
                "Exfiltration or command and control",
                "Network blocking, evidence collection"
              ],
              [
                "Mounting of a host volume",
                "Access to the node’s system",
                "Admission blocking, review"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Keep the audit log** outside the cluster, with integrity and defined retention.",
              "**Correlate** with identities (identity provider) and the underlying cloud.",
              "**Prepare procedures**: isolating a pod, rotating a token, rebuilding a node."
            ]
          }
        ]
      },
      {
        "id": "revue-cluster",
        "title": "Running a cluster review",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Map**: versions, namespaces, workloads, network plugins, admission controllers.",
              "**Access**: bindings to administration roles, service accounts, mounted tokens, API server exposure.",
              "**Network**: network policies present and effective, service exposure, egress.",
              "**Workloads**: privileged pods, root users, host volumes, security profiles.",
              "**Secrets and images**: encryption at rest, image sources, signatures, vulnerabilities.",
              "**Logs and detection**: audit enabled, alerts, retention.",
              "**Conclude**: findings prioritized by exploitability and impact, with evidence and a remediation plan."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Hardening benchmarks",
            "text": "Kubernetes hardening benchmarks exist and serve as a checklist. Their current version was not verified in this session: consult the official source before citing a precise requirement."
          }
        ]
      }
    ],
    "useCases": [
      "A platform engineer deploys default-deny network policies without interrupting applications.",
      "A cloud auditor reviews the RBAC bindings and service accounts of a production cluster.",
      "A security engineer enforces Pod Security profiles and admission rules for images.",
      "A SOC analyst writes detections from the API audit log."
    ],
    "commonMistakes": [
      "Thinking Kubernetes **isolates applications by default**.",
      "Binding **application service accounts** to administration roles.",
      "Forgetting **DNS** when blocking egress, or applying network policies **without a compatible plugin**.",
      "Believing **Secrets** are encrypted by default.",
      "Leaving an **admission controller** with no high availability or defined fallback behaviour."
    ],
    "bestPractices": [
      "Default deny on the network, then explicit, tested allowances.",
      "One service account per application, with minimal rights, no unneeded token mounted.",
      "Restricted profile for applications, justified and dated exceptions.",
      "Encryption of secrets at rest and external secrets manager.",
      "Audit log kept outside the cluster and alerts on sensitive actions."
    ],
    "keyPoints": [
      "The API server and the state store are the most sensitive components.",
      "RBAC is additive: no explicit deny; monitor pod creation and secret rights.",
      "Without a network policy all traffic is allowed; an egress deny also blocks DNS.",
      "Three Pod Security profiles: Privileged, Baseline, Restricted.",
      "Admission controllers are validating or mutating.",
      "Secrets are not encrypted by default: enable encryption at rest."
    ]
  },
  "practice": [
    {
      "id": "revue-cluster-mal-configure",
      "kind": "case",
      "title": "Securing a deliberately misconfigured test cluster",
      "context": [
        {
          "t": "p",
          "text": "A test cluster shows: an application service account bound to a cluster administrator role; no network policy; pods running as root, one of them privileged with the host root directory mounted; secrets not encrypted at rest; the API server reachable from the internet; no audit log."
        }
      ],
      "steps": [
        "List the flaws and their impact.",
        "Propose a justified remediation order.",
        "Describe verification after the fix."
      ]
    },
    {
      "id": "revue-rbac",
      "kind": "analysis",
      "title": "Auditing RBAC bindings",
      "context": [
        {
          "t": "p",
          "text": "Three bindings exist: (A) the service account “ci-deploy” is bound to a role allowing all verbs on all cluster resources; (B) the account “app-web” can read the secrets of a single namespace; (C) an operations group can create pods in all namespaces."
        }
      ],
      "steps": [
        "Rank the three bindings by risk.",
        "Propose a fix for each.",
        "State what to monitor in the audit log."
      ]
    },
    {
      "id": "politique-reseau",
      "kind": "guided",
      "title": "Designing three-tier network policies",
      "context": [
        {
          "t": "p",
          "text": "A “shop” namespace contains a front end (port 8080), an API (port 3000) and a database (port 5432). The front end receives traffic from an ingress controller. The API calls an external payment service and the database."
        }
      ],
      "steps": [
        "Describe the policies to apply, in order.",
        "Say what remains to allow for egress.",
        "Describe three validation tests."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Kubernetes security overview",
      "source": "Kubernetes",
      "url": "https://kubernetes.io/docs/concepts/security/"
    },
    {
      "title": "Pod Security Standards",
      "source": "Kubernetes",
      "url": "https://kubernetes.io/docs/concepts/security/pod-security-standards/"
    },
    {
      "title": "Network policies",
      "source": "Kubernetes",
      "url": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
    }
  ]
};
