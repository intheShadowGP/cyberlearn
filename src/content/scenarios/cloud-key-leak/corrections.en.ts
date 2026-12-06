import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "cloud-key-leak",
  "questions": {
    "sc-ckl-q1": {
      "type": "short",
      "accepted": [
        "198.51.100.20"
      ],
      "explanation": "Source 1 states that the identity usually runs from **198.51.100.20** (the pipeline runner). Knowing this baseline is what lets you recognize `203.0.113.77` as an abnormal origin.",
      "refs": [
        "Source 1 (alert summary)"
      ]
    },
    "sc-ckl-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "The baseline (source 1) places `ci-deploy` on `198.51.100.20` and in `eu-west-1`. Calls from `203.0.113.77` and in three regions are a clear deviation. A single isolated clue (a name, a result, a read) is not enough to conclude.",
      "whyWrong": {
        "a": "An OK result is also what legitimate use returns.",
        "b": "A read call also happens in normal use.",
        "d": "A technical account is legitimate: its name indicates nothing."
      },
      "refs": [
        "Sources 1 and 2 cross-checked"
      ]
    },
    "sc-ckl-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "Creating an access key for another user gives the attacker access that survives the revocation of `ci-deploy`: that is **persistence**. This key must be revoked along with the first one.",
      "whyWrong": {
        "a": "Creating a key is not reading billing.",
        "b": "Deployment does not go through creating keys for another account.",
        "c": "A scheduled rotation would come from the team, not from an unknown address."
      },
      "refs": [
        "MITRE ATT&CK T1098.001 (Account Manipulation: Additional Cloud Credentials)"
      ]
    },
    "sc-ckl-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Dozens of powerful machines launched within minutes in unused regions, from an unknown address, with a multiplied cost, are the signature of **compute hijacking** (typically cryptocurrency mining).",
      "whyWrong": {
        "a": "A normal scale-up does not come from an unknown address.",
        "b": "A recovery test would be announced and use the usual identity.",
        "d": "The bill follows the machines launched: it is not an error."
      },
      "refs": [
        "MITRE ATT&CK T1496 (Resource Hijacking)"
      ]
    },
    "sc-ckl-q5": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The refusal means a control held, not that the attack is limited. The attempt reveals an **evasion intent** (disabling logging) and the other calls succeeded: key created, machines launched. You must check that the logging trail is intact and treat the incident as active.",
      "refs": [
        "MITRE ATT&CK T1562.008 (Impair Defenses: Disable or Modify Cloud Logs)"
      ]
    },
    "sc-ckl-q6": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Proportionate containment first cuts the attacker’s access (**both** keys), then stops the fraudulent machines while preserving evidence (logs, disks). Deleting the whole account would destroy evidence and legitimate activity.",
      "whyWrong": {
        "a": "Deleting the production account interrupts services and destroys evidence: it is disproportionate."
      },
      "refs": [
        "NIST SP 800-61r2, “Containment, eradication, recovery” phase"
      ]
    },
    "sc-ckl-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "The cause is a durable, very permissive key (`*`) published in a repository. Short-lived tokens, least privilege and secret scanning before publication reduce likelihood and impact. Forbidding public repositories, changing region or cutting logging do not address the cause.",
      "whyWrong": {
        "a": "Forbidding public repositories is disproportionate and does not stop leaks through other channels.",
        "b": "Cutting logging removes the ability to detect and investigate.",
        "c": "The default region does not protect an already exposed key."
      },
      "refs": [
        "Good practice: workload identities, least privilege"
      ]
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "**Reconstruction.** The long-lived `ci-deploy` key was published in a public repository (source 3). Six days later, a third party uses it from `203.0.113.77`: reconnaissance (`ListBuckets`, `ListUsers`), **persistence** (key created for `svc-report`), **compute hijacking** (80 machines in two regions) and an **evasion** attempt (`StopLogging`, refused)."
    },
    {
      "t": "list",
      "ordered": true,
      "items": [
        "**Initial access**: valid credentials exposed in a repository (T1552.001, T1078.004).",
        "**Discovery**: listing of buckets and users.",
        "**Persistence**: second access key (T1098.001).",
        "**Impact**: hijacking of compute resources (T1496).",
        "**Evasion**: attempt to disable logging (T1562.008)."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "text": "The approach: spot the deviation from the **baseline**, read the actions as **intentions** (reconnaissance, persistence, impact, evasion), then contain in a **proportionate** way — revoke *all* the attacker’s keys and stop the machines without destroying evidence."
    },
    {
      "t": "p",
      "text": "**Prevention**: federated identities and ephemeral tokens rather than durable keys, rights limited to the necessary actions, secret scanning before publication, cost and new-region alerts, logging protected in a separate account."
    }
  ]
};
