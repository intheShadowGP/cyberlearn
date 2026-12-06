import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "cloud-key-leak",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Fictional data",
      "text": "Organization, identities, addresses and timestamps are invented for the exercise. The IP addresses belong to the ranges reserved for documentation. API call names are generic."
    },
    {
      "t": "p",
      "text": "Tuesday, 7 a.m. The fictional company “Orvane” receives two signals: a detection alert on its production cloud account and a message from finance noticing a daily bill **14 times higher** than normal. You open the three sources to qualify the incident. **The answers are there or can be deduced from them.**"
    },
    {
      "t": "h",
      "text": "Source 1 — Alert summary"
    },
    {
      "t": "table",
      "head": [
        "Field",
        "Value"
      ],
      "rows": [
        [
          "Cloud account",
          "orvane-prod"
        ],
        [
          "Identity cited",
          "`ci-deploy` (long-lived access key, created 14 months ago)"
        ],
        [
          "Rule",
          "API calls from an address never seen for this identity"
        ],
        [
          "Usual origin of `ci-deploy`",
          "`198.51.100.20` (pipeline runner), region `eu-west-1` only"
        ],
        [
          "Daily cost",
          "Multiplied by 14 since 2 a.m."
        ]
      ]
    },
    {
      "t": "h",
      "text": "Source 2 — API audit log (extract)"
    },
    {
      "t": "code",
      "lang": "text",
      "caption": "Time · identity · source address · region · call · result",
      "code": "02:11:40  ci-deploy  203.0.113.77  eu-west-1   ListBuckets                      OK\n02:11:52  ci-deploy  203.0.113.77  eu-west-1   GetCallerIdentity                OK\n02:12:30  ci-deploy  203.0.113.77  eu-west-1   ListUsers                        OK\n02:14:05  ci-deploy  203.0.113.77  eu-west-1   CreateAccessKey (user=svc-report) OK\n02:16:44  ci-deploy  203.0.113.77  us-east-1   RunInstances x40 (gpu.large)     OK\n02:17:10  ci-deploy  203.0.113.77  ap-south-1  RunInstances x40 (gpu.large)     OK\n02:20:31  ci-deploy  203.0.113.77  eu-west-1   StopLogging (trail=main-trail)   AccessDenied"
    },
    {
      "t": "h",
      "text": "Source 3 — Policy attached to `ci-deploy` and secret scan"
    },
    {
      "t": "table",
      "head": [
        "Item",
        "Content"
      ],
      "rows": [
        [
          "Allowed actions",
          "`s3:*`, `ec2:*`, `iam:CreateAccessKey`, `iam:List*`"
        ],
        [
          "Resources",
          "`*` (all)"
        ],
        [
          "Secret scan",
          "The `ci-deploy` key appears in commit `a1b2c3` of the public repository “orvane-infra”, published 6 days ago"
        ],
        [
          "Logging",
          "Trail `main-trail` active in all regions"
        ]
      ]
    }
  ],
  "questions": [
    {
      "id": "sc-ckl-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "l-iam"
      ],
      "prompt": "According to source 1, what is the usual origin IP address of the `ci-deploy` identity?",
      "placeholder": "e.g. an IPv4 address"
    },
    {
      "id": "sc-ckl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "l-adv-detection"
      ],
      "prompt": "What most clearly indicates the key is being used by a third party?",
      "options": [
        {
          "id": "a",
          "text": "All the calls in the log succeeded with the result OK"
        },
        {
          "id": "b",
          "text": "The log contains a read call, `ListBuckets`"
        },
        {
          "id": "c",
          "text": "The calls come from an address and regions never seen for this identity, outside the pipeline’s usual rhythm"
        },
        {
          "id": "d",
          "text": "The identity is named `ci-deploy`, a name that designates a technical account"
        }
      ]
    },
    {
      "id": "sc-ckl-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "l-iam"
      ],
      "prompt": "At 02:14, the `CreateAccessKey` call for `svc-report` corresponds, in the attacker’s approach, to which intention?",
      "options": [
        {
          "id": "a",
          "text": "Reading the billing to estimate the cost of the attack"
        },
        {
          "id": "b",
          "text": "An ordinary pipeline deployment, unrelated to the attack"
        },
        {
          "id": "c",
          "text": "A scheduled key rotation by the security team"
        },
        {
          "id": "d",
          "text": "Persistence: having a second valid key if the first one is revoked"
        }
      ]
    },
    {
      "id": "sc-ckl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "l-adv-detection"
      ],
      "prompt": "What do the `RunInstances x40 (gpu.large)` launches in two unusual regions, combined with a bill multiplied by 14, reveal?",
      "options": [
        {
          "id": "a",
          "text": "A normal scale-up of the site for an activity peak"
        },
        {
          "id": "b",
          "text": "A disaster recovery test planned by the team"
        },
        {
          "id": "c",
          "text": "Hijacking of compute capacity, for example for mining"
        },
        {
          "id": "d",
          "text": "A billing configuration error unrelated to the attacker"
        }
      ]
    },
    {
      "id": "sc-ckl-q5",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "l-adv-detection"
      ],
      "prompt": "The refused `StopLogging` attempt (`AccessDenied`) shows the attacker caused no damage and that the incident is contained."
    },
    {
      "id": "sc-ckl-q6",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "l-reponse"
      ],
      "prompt": "Which containment measures are appropriate at this stage? (several answers)",
      "options": [
        {
          "id": "a",
          "text": "Delete the entire production cloud account"
        },
        {
          "id": "b",
          "text": "Disable the `ci-deploy` key"
        },
        {
          "id": "c",
          "text": "Disable the key created for `svc-report` at 02:14"
        },
        {
          "id": "d",
          "text": "Stop the illegitimate instances while keeping the logs and disks"
        }
      ]
    },
    {
      "id": "sc-ckl-q7",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "l-adv-identite"
      ],
      "prompt": "Which prevention best addresses the root cause of this incident?",
      "options": [
        {
          "id": "a",
          "text": "Permanently forbid the use of public code repositories in the organization"
        },
        {
          "id": "b",
          "text": "Disable logging to reduce the bill and the alerts"
        },
        {
          "id": "c",
          "text": "Change the account’s default region to mislead attackers"
        },
        {
          "id": "d",
          "text": "Replace the long-lived key with a federated identity using short-lived tokens, restricted rights and secret detection before publication"
        }
      ]
    }
  ]
};
