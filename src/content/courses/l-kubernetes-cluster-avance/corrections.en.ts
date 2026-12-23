// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "l-kubernetes-cluster-avance",
  questions: {
    "k8a-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "The API server authenticates, authorizes then applies admission before recording state: protecting it is critical.",
      "whyWrong": {
        "b": "The administrator’s screen is not a cluster component.",
        "a": "A network cable is not the component handling operations.",
        "d": "A keyboard is not a cluster component."
      }
    },
    "k8a-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Reading the store allows reading secrets: encryption at rest and restricted access are needed.",
      "whyWrong": {
        "c": "A state store is not meant to hold videos.",
        "b": "No employee password is stored there by default.",
        "d": "A state store is not meant to hold photographs."
      }
    },
    "k8a-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Role-based access control: roles grant permissions to subjects, per namespace or cluster-wide.",
      "whyWrong": {
        "a": "It is not a container database network.",
        "d": "It is not a backup register but an access control model.",
        "c": "It is not a border router but an access control model."
      }
    },
    "k8a-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "By default, no filtering applies: pods can communicate freely.",
      "whyWrong": {
        "a": "Nothing blocks traffic without a policy.",
        "c": "DNS is not the only default allowance.",
        "b": "Inbound traffic is not blocked by default."
      }
    },
    "k8a-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Privileged, Baseline and Restricted, from the most permissive to the most restrictive.",
      "whyWrong": {
        "c": "A single profile would not allow graduating hardening.",
        "d": "Five does not match the published profiles.",
        "a": "Ten does not match the published profiles."
      }
    },
    "k8a-q6": {
      "type": "single",
      "correct": "d",
      "explanation": "You can only add permissions: so limit the roles granted rather than waiting for a deny.",
      "whyWrong": {
        "a": "There is no explicit deny rule.",
        "b": "A single all-powerful role would violate least privilege.",
        "c": "Bindings are what grants roles to subjects."
      }
    },
    "k8a-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "Whoever creates a pod can often make it mount secrets, tokens or, without admission control, host volumes.",
      "whyWrong": {
        "d": "A pod does consume resources.",
        "b": "Pods are not public by default.",
        "a": "Creating a pod is not forbidden to all by default."
      }
    },
    "k8a-q8": {
      "type": "single",
      "correct": "a",
      "explanation": "One account per application allows limiting, tracing and revoking its rights without touching the others.",
      "whyWrong": {
        "b": "A single administrator account maximizes the impact of a compromise.",
        "d": "Without control of bindings, rights drift.",
        "c": "A shared token removes traceability."
      }
    },
    "k8a-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "An egress deny also blocks traffic to the DNS service, which must be explicitly allowed.",
      "whyWrong": {
        "d": "Egress exists: it is the traffic initiated by pods.",
        "b": "Pods have names and addresses.",
        "c": "The deny is not temporary by nature."
      }
    },
    "k8a-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "Without a compatible plugin, a policy does nothing: it gives false assurance.",
      "whyWrong": {
        "c": "kubectl submits objects but enforces no network policy.",
        "b": "Ingress handles incoming traffic, not rules between pods.",
        "a": "The cluster name has no effect on enforcement."
      }
    },
    "k8a-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "Both act after authentication and authorization: one checks, the other can transform the resource.",
      "whyWrong": {
        "d": "It is the mutating one that can modify the resource.",
        "c": "They act after authentication and authorization.",
        "a": "Their roles are indeed different."
      }
    },
    "k8a-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "Restricted applies strict hardening: non-root, no escalation, seccomp, dropped capabilities.",
      "whyWrong": {
        "a": "Privileged imposes no restriction.",
        "b": "With no profile, no hardening is imposed.",
        "d": "A random choice is not a policy."
      }
    },
    "k8a-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Depending on its fallback configuration, an outage disables rules or paralyzes the cluster: plan high availability and failure behaviour.",
      "whyWrong": {
        "b": "An outage does not make nodes faster.",
        "c": "Logging remains necessary.",
        "d": "An outage encrypts nothing."
      }
    },
    "k8a-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "You enable encryption at rest, restrict access through RBAC and prefer an external secrets manager.",
      "whyWrong": {
        "c": "They are not encrypted by default in the store.",
        "a": "They are not destroyed after reading.",
        "b": "They are not electronically signed by default."
      }
    },
    "k8a-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "A compromised pod must hit a non-root user, a read-only filesystem and dropped capabilities.",
      "whyWrong": {
        "a": "Running as root worsens the consequences.",
        "c": "Mounting the host root allows escape.",
        "d": "Disabling scanning increases risk."
      }
    },
    "k8a-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "It allows investigating role creation, privileged pods and secret reads.",
      "whyWrong": {
        "b": "Auditing records API requests, not pod traffic.",
        "d": "Licence prices are not in the audit.",
        "a": "Resource usage belongs to monitoring, not to auditing."
      }
    },
    "k8a-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "An attacker who compromises the cluster could erase logs stored inside it.",
      "whyWrong": {
        "c": "A log inside the monitored cluster can be erased by the attacker.",
        "d": "Without a log, no investigation is possible.",
        "b": "A personal workstation offers neither integrity nor defined retention."
      }
    },
    "k8a-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "Creation of a privileged pod by a service account signals an escape or escalation attempt.",
      "whyWrong": {
        "d": "Reading a dashboard is an ordinary use.",
        "a": "A scheduled restart is not suspicious.",
        "b": "A documentation update is not suspicious."
      }
    },
    "k8a-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "A compromised pipeline would give control of the cluster; limit the role to the namespaces and resources deployed.",
      "whyWrong": {
        "b": "A compromised pipeline is a real attack vector.",
        "c": "Roles grant real permissions.",
        "a": "No exemption exists for pipelines."
      }
    },
    "k8a-q20": {
      "type": "single",
      "correct": "b",
      "explanation": "A policy only has effect if the network plugin supports it; test from an unauthorized pod.",
      "whyWrong": {
        "d": "The logo has no link with policy enforcement.",
        "c": "The manual filters no traffic.",
        "a": "The team’s birth date has no link with filtering."
      }
    },
    "k8a-q21": {
      "type": "single",
      "correct": "d",
      "explanation": "Warning mode reveals non-compliant workloads without interrupting them, before moving to blocking.",
      "whyWrong": {
        "b": "The goal is to enable the control gradually, not to remove it.",
        "c": "Warning prepares blocking, it does not delay security.",
        "a": "Justified exceptions remain necessary."
      }
    },
    "k8a-q22": {
      "type": "single",
      "correct": "c",
      "explanation": "Direct API exposure is an immediate target: network access, strong authentication and filtering come first.",
      "whyWrong": {
        "d": "A font has no security effect.",
        "b": "Colours in logs have no security effect.",
        "a": "Reorganizing names has no immediate security effect."
      }
    },
    "k8a-q23": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "The API server, scheduler and controller managers belong to the control plane; the keyboard does not.",
      "whyWrong": {
        "b": "An operator’s keyboard is not a control plane component."
      }
    },
    "k8a-q24": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Limited roles, precise rules and periodic review reduce risks. Binding to administration worsens them.",
      "whyWrong": {
        "b": "Binding an application account to administration gives too much power."
      }
    },
    "k8a-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Default deny, DNS and necessary flows are expected. Allowing everything to the internet contradicts limiting egress.",
      "whyWrong": {
        "c": "Allowing all outbound traffic cancels the policy’s purpose."
      }
    },
    "k8a-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "The digest fixes the exact content; a non-root user and a read-only filesystem limit what a compromised container can do. A floating tag can change content without your knowledge.",
      "whyWrong": {
        "c": "A floating tag can point to different content at each pull: you no longer know what runs."
      }
    },
    "k8a-q27": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "Mass secret reads and an unplanned shell in production are suspicious; the other two are mundane.",
      "whyWrong": {
        "c": "Reading a dashboard is an ordinary use.",
        "b": "Updating documentation is not suspicious."
      }
    },
    "k8a-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Without a network policy, all traffic is allowed between pods and between namespaces."
    },
    "k8a-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "They are only encoded; encryption at rest must be explicitly enabled by the operator."
    },
    "k8a-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "It acts after authentication and authorization and can accept, reject or modify the request."
    },
    "k8a-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Automatic mounting is disabled when unnecessary, to reduce exposure."
    },
    "k8a-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "DNS is outbound traffic: it must be explicitly allowed when egress is denied."
    },
    "k8a-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "An attacker could erase it: it must be exported outside the cluster."
    },
    "k8a-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The current version was not verified in this session: consult the official source before citing a requirement."
    },
    "k8a-q35": {
      "type": "short",
      "accepted": [
        "privileged",
        "Privileged"
      ],
      "explanation": "Privileged imposes no restriction; it is reserved for trusted system workloads."
    },
    "k8a-q36": {
      "type": "short",
      "accepted": [
        "RoleBinding",
        "rolebinding",
        "role binding"
      ],
      "explanation": "A RoleBinding grants the permissions of a Role or ClusterRole to subjects in a namespace."
    },
    "k8a-q37": {
      "type": "short",
      "accepted": [
        "DNS",
        "dns"
      ],
      "explanation": "DNS is essential to name resolution; a total egress deny also blocks it."
    },
    "k8a-q38": {
      "type": "short",
      "accepted": [
        "encryption at rest",
        "the encryption at rest"
      ],
      "explanation": "Encryption at rest adds to access restriction through RBAC and to an external secrets manager."
    },
    "k8a-q39": {
      "type": "open",
      "model": "I start with the API exposure (network access, strong authentication, filtering) and the pipeline account, which is equivalent to a cluster administrator: I limit it to the namespaces and resources deployed with short tokens. I then handle privileged pods through profiles and admission, then network policies with default deny, DNS and necessary flows, then encryption of secrets at rest and audit outside the cluster. I verify after each fix with replayable tests.",
      "criteria": [
        "API exposure and the administrator account are handled first.",
        "Profiles and admission are cited.",
        "Network policies with DNS are described.",
        "Verification tests are planned."
      ],
      "explanation": "Priority goes to flaws that give control of the cluster, then to containment and detection controls."
    },
    "k8a-q40": {
      "type": "open",
      "model": "I apply a default deny of ingress and egress, allow DNS, then front-end ingress from the ingress controller, the front end to API flow and the API to database flow on their ports, and API egress to strictly necessary addresses. I test that a front-end pod does not reach the database, that a pod from another namespace does not either, and that egress to an unknown destination is refused, checking that the network plugin enforces the policies.",
      "criteria": [
        "Default deny and DNS are cited.",
        "Necessary flows are described.",
        "Egress is limited.",
        "Validation tests are defined."
      ],
      "explanation": "A network policy is designed by default deny, explicit allowances and tests."
    },
    "k8a-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "The default account is mounted in pods, so one web flaw would hand over the cluster.",
      "whyWrong": {
        "c": "The binding adds rights to the account.",
        "a": "Logs are not affected by it.",
        "d": "RBAC does not filter network traffic."
      }
    },
    "k8a-q42": {
      "type": "truefalse",
      "correct": true,
      "explanation": "With no policy all traffic is allowed: set a default deny and then open what is needed."
    }
  },
};
