// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "k8a-q1",
    "prompt": "Which component receives almost all of a cluster’s operations?",
    "skills": [
      "k8-arch"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The node’s network cable"
      },
      {
        "id": "b",
        "text": "The administrator’s screen"
      },
      {
        "id": "c",
        "text": "The API server"
      },
      {
        "id": "d",
        "text": "The operator’s keyboard"
      }
    ]
  },
  {
    "id": "k8a-q2",
    "prompt": "What does the cluster state store notably hold?",
    "skills": [
      "k8-arch"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Configuration and secrets"
      },
      {
        "id": "b",
        "text": "Employees’ passwords in clear text"
      },
      {
        "id": "c",
        "text": "Only video files"
      },
      {
        "id": "d",
        "text": "Only staff photographs"
      }
    ]
  },
  {
    "id": "k8a-q3",
    "prompt": "What is the meaning of the RBAC acronym in Kubernetes?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Container database network"
      },
      {
        "id": "b",
        "text": "Role-based access control"
      },
      {
        "id": "c",
        "text": "Application border router"
      },
      {
        "id": "d",
        "text": "Backup and encryption register"
      }
    ]
  },
  {
    "id": "k8a-q4",
    "prompt": "What happens with no network policy at all?",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "All traffic is blocked"
      },
      {
        "id": "b",
        "text": "Only outbound traffic is allowed"
      },
      {
        "id": "c",
        "text": "Only DNS is allowed"
      },
      {
        "id": "d",
        "text": "All traffic is allowed"
      }
    ]
  },
  {
    "id": "k8a-q5",
    "prompt": "How many Pod Security Standards profiles exist?",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ten"
      },
      {
        "id": "b",
        "text": "Three"
      },
      {
        "id": "c",
        "text": "Only one"
      },
      {
        "id": "d",
        "text": "Five"
      }
    ]
  },
  {
    "id": "k8a-q6",
    "prompt": "Which RBAC characteristic should be remembered?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "There are priority deny rules"
      },
      {
        "id": "b",
        "text": "A single role is enough for the whole cluster"
      },
      {
        "id": "c",
        "text": "Bindings are always useless"
      },
      {
        "id": "d",
        "text": "Additive permissions, no explicit deny"
      }
    ]
  },
  {
    "id": "k8a-q7",
    "prompt": "Why is the right to create pods sensitive?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Because creating a pod is forbidden to all by default"
      },
      {
        "id": "b",
        "text": "Because pods are always public"
      },
      {
        "id": "c",
        "text": "A pod can mount secrets and service account tokens"
      },
      {
        "id": "d",
        "text": "Because a pod consumes no resources"
      }
    ]
  },
  {
    "id": "k8a-q8",
    "prompt": "Which good practice concerns service accounts?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "One account per application with minimal rights"
      },
      {
        "id": "b",
        "text": "A single shared administrator account for every application"
      },
      {
        "id": "c",
        "text": "A token shared between all teams"
      },
      {
        "id": "d",
        "text": "No control of bindings"
      }
    ]
  },
  {
    "id": "k8a-q9",
    "prompt": "Why does a total egress deny often break applications?",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "DNS is blocked too"
      },
      {
        "id": "b",
        "text": "Because pods have no name"
      },
      {
        "id": "c",
        "text": "Because the deny is always temporary"
      },
      {
        "id": "d",
        "text": "Because egress does not exist"
      }
    ]
  },
  {
    "id": "k8a-q10",
    "prompt": "What does effective enforcement of network policies depend on?",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The name of the chosen cluster"
      },
      {
        "id": "b",
        "text": "The ingress controller that exposes the services of the cluster to users"
      },
      {
        "id": "c",
        "text": "The kubectl version the administrator uses"
      },
      {
        "id": "d",
        "text": "The installed network plugin, which must support them"
      }
    ]
  },
  {
    "id": "k8a-q11",
    "prompt": "What is the difference between validating and mutating admission controllers?",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "There is no difference between them"
      },
      {
        "id": "b",
        "text": "Validating rejects, mutating modifies"
      },
      {
        "id": "c",
        "text": "Both work before any authentication"
      },
      {
        "id": "d",
        "text": "Validating modifies, mutating only rejects"
      }
    ]
  },
  {
    "id": "k8a-q12",
    "prompt": "Which Pod Security profile suits critical applications?",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Privileged"
      },
      {
        "id": "b",
        "text": "No profile"
      },
      {
        "id": "c",
        "text": "Restricted"
      },
      {
        "id": "d",
        "text": "A randomly chosen profile"
      }
    ]
  },
  {
    "id": "k8a-q13",
    "prompt": "What risk does an unavailable external admission controller pose?",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Letting requests through or blocking the cluster"
      },
      {
        "id": "b",
        "text": "Making nodes faster"
      },
      {
        "id": "c",
        "text": "Removing the need for logging"
      },
      {
        "id": "d",
        "text": "Automatically encrypting every secret of the cluster"
      }
    ]
  },
  {
    "id": "k8a-q14",
    "prompt": "How are Secrets stored by default?",
    "skills": [
      "k8-secrets"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Destroyed after each read"
      },
      {
        "id": "b",
        "text": "Electronically signed"
      },
      {
        "id": "c",
        "text": "Encrypted with a vendor key"
      },
      {
        "id": "d",
        "text": "Encoded but not encrypted"
      }
    ]
  },
  {
    "id": "k8a-q15",
    "prompt": "Which image practice reduces the impact of a compromise?",
    "skills": [
      "k8-secrets"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Running as root for simplicity of use"
      },
      {
        "id": "b",
        "text": "Non-root and read-only filesystem"
      },
      {
        "id": "c",
        "text": "Mounting the host root inside the pod"
      },
      {
        "id": "d",
        "text": "Disabling all vulnerability scanning tools"
      }
    ]
  },
  {
    "id": "k8a-q16",
    "prompt": "What does the API audit log reveal?",
    "skills": [
      "k8-detect"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The processor usage of every pod"
      },
      {
        "id": "b",
        "text": "The content of network traffic between pods"
      },
      {
        "id": "c",
        "text": "Who did what, when and with which account"
      },
      {
        "id": "d",
        "text": "The price of cluster licences"
      }
    ]
  },
  {
    "id": "k8a-q17",
    "prompt": "Where should the audit log be kept?",
    "skills": [
      "k8-detect"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Outside the cluster, with integrity and defined retention"
      },
      {
        "id": "b",
        "text": "On the personal workstation of one of the cluster administrators"
      },
      {
        "id": "c",
        "text": "Only in a pod of the monitored cluster"
      },
      {
        "id": "d",
        "text": "Nowhere, to save space"
      }
    ]
  },
  {
    "id": "k8a-q18",
    "prompt": "Which signal justifies an immediate alert?",
    "skills": [
      "k8-revue"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The scheduled restart of a test pod"
      },
      {
        "id": "b",
        "text": "The update of the internal documentation"
      },
      {
        "id": "c",
        "text": "A privileged pod created by a service account"
      },
      {
        "id": "d",
        "text": "A dashboard being read by an operator today"
      }
    ]
  },
  {
    "id": "k8a-q19",
    "prompt": "A pipeline account is bound to a role “all verbs, all resources”. What severity?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Not applicable: pipelines are exempt from review"
      },
      {
        "id": "b",
        "text": "Low: a pipeline poses no real risk"
      },
      {
        "id": "c",
        "text": "None: roles are all harmless here"
      },
      {
        "id": "d",
        "text": "Critical: administrator equivalent"
      }
    ]
  },
  {
    "id": "k8a-q20",
    "prompt": "A front-end pod connects directly to the database despite default deny. What to check first?",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The birth date of the project team"
      },
      {
        "id": "b",
        "text": "That the plugin enforces policies"
      },
      {
        "id": "c",
        "text": "The number of pages of the operating manual"
      },
      {
        "id": "d",
        "text": "The colour of the application logo concerned"
      }
    ]
  },
  {
    "id": "k8a-q21",
    "prompt": "Why apply a profile in warning mode first?",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To remove exceptions"
      },
      {
        "id": "b",
        "text": "To permanently disable the control"
      },
      {
        "id": "c",
        "text": "To delay security"
      },
      {
        "id": "d",
        "text": "To see violations before blocking"
      }
    ]
  },
  {
    "id": "k8a-q22",
    "prompt": "Which remediation priority for a cluster whose API is exposed on the internet?",
    "skills": [
      "k8-revue"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Reorganize the namespace names of the project"
      },
      {
        "id": "b",
        "text": "Add colours to the logs of the cluster"
      },
      {
        "id": "c",
        "text": "Restrict access to the API"
      },
      {
        "id": "d",
        "text": "Change the dashboard font in the interface"
      }
    ]
  },
  {
    "id": "k8a-q23",
    "prompt": "Which components belong to the control plane?",
    "skills": [
      "k8-arch"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The controller managers"
      },
      {
        "id": "b",
        "text": "The operator’s keyboard"
      },
      {
        "id": "c",
        "text": "The scheduler"
      },
      {
        "id": "d",
        "text": "The API server"
      }
    ]
  },
  {
    "id": "k8a-q24",
    "prompt": "Which practices reduce RBAC risks?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Periodically reviewing bindings"
      },
      {
        "id": "b",
        "text": "Binding application accounts to administration"
      },
      {
        "id": "c",
        "text": "Limiting roles to a namespace"
      },
      {
        "id": "d",
        "text": "Avoiding wildcards in rules"
      }
    ]
  },
  {
    "id": "k8a-q25",
    "prompt": "Which steps make up a network policy deployment?",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Default deny of ingress and egress"
      },
      {
        "id": "b",
        "text": "Allowing only the necessary flows"
      },
      {
        "id": "c",
        "text": "Allowing all traffic to the internet"
      },
      {
        "id": "d",
        "text": "Explicit allowance of DNS"
      }
    ]
  },
  {
    "id": "k8a-q26",
    "prompt": "Which practices harden the images run in a cluster?",
    "skills": [
      "k8-secrets"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Run as a non-root user"
      },
      {
        "id": "b",
        "text": "Pin the version by digest"
      },
      {
        "id": "c",
        "text": "Use a floating tag without control"
      },
      {
        "id": "d",
        "text": "Mount the root filesystem read-only"
      }
    ]
  },
  {
    "id": "k8a-q27",
    "prompt": "Which signals are suspicious in a cluster?",
    "skills": [
      "k8-detect"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "An interactive shell in a production container"
      },
      {
        "id": "b",
        "text": "A scheduled documentation update"
      },
      {
        "id": "c",
        "text": "A normal read of a dashboard"
      },
      {
        "id": "d",
        "text": "Mass reading of secrets"
      }
    ]
  },
  {
    "id": "k8a-q28",
    "prompt": "Kubernetes isolates applications from each other by default through network policies.",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k8a-q29",
    "prompt": "Kubernetes Secrets are encrypted at rest by default.",
    "skills": [
      "k8-secrets"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k8a-q30",
    "prompt": "An admission controller can impose rules before an object is created.",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k8a-q31",
    "prompt": "A pod receives a service account token mounted by default, even without need.",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k8a-q32",
    "prompt": "An egress deny never blocks DNS.",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k8a-q33",
    "prompt": "Storing the audit log only in the monitored cluster is enough.",
    "skills": [
      "k8-detect"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "k8a-q34",
    "prompt": "A hardening benchmark serves as a checklist but its current version must be checked.",
    "skills": [
      "k8-revue"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "k8a-q35",
    "prompt": "Which Pod Security profile is the most permissive? (one word)",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "one word"
  },
  {
    "id": "k8a-q36",
    "prompt": "Which object grants a role to subjects in a namespace? (one word)",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "one word"
  },
  {
    "id": "k8a-q37",
    "prompt": "Which service must be allowed when all egress is blocked? (three letters)",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "three letters"
  },
  {
    "id": "k8a-q38",
    "prompt": "Which measure protects Secrets stored in the state store? (three words)",
    "skills": [
      "k8-secrets"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "three words"
  },
  {
    "id": "k8a-q39",
    "prompt": "You audit a cluster: exposed API, administrator pipeline account, no network policy, unencrypted secrets. Describe your prioritization.",
    "skills": [
      "k8-revue"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "k8a-q40",
    "prompt": "Design the network policies of a namespace with a front end, an API and a database.",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "k8a-q41",
    "prompt": "What is the problem with this binding?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 3,
    "context": {
      "lang": "yaml",
      "code": "kind: ClusterRoleBinding\nroleRef: cluster-admin\nsubjects: system:serviceaccount:web:default"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Only the logs become unreadable"
      },
      {
        "id": "b",
        "text": "Every web pod inherits full administration"
      },
      {
        "id": "c",
        "text": "The service account can no longer start"
      },
      {
        "id": "d",
        "text": "Networking between namespaces is cut"
      }
    ]
  },
  {
    "id": "k8a-q42",
    "prompt": "As long as no policy exists, these pods accept traffic from others.",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 3,
    "context": {
      "lang": "yaml",
      "code": "# no NetworkPolicy in the namespace"
    },
    "type": "truefalse"
  }
];
