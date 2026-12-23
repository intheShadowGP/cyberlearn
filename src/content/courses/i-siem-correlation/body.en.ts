import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "i-siem-correlation",
  "lesson": {
    "intro": "A SIEM gathers the logs of a whole information system to spot what no single machine sees. Badly fed it is expensive and sees nothing; too chatty it drowns the team until alerts are ignored. This course follows an event from its source to an analyst’s decision.",
    "sections": [
      {
        "id": "sources",
        "title": "Start from what you want to detect",
        "blocks": [
          {
            "t": "p",
            "text": "“Collect everything” fills storage without guaranteeing detection. Start from a few feared scenarios, for instance account theft, and look for the logs that would show it."
          },
          {
            "t": "table",
            "caption": "From scenario to source",
            "head": [
              "Scenario",
              "Useful sources"
            ],
            "rows": [
              [
                "Password guessing",
                "Directory, VPN, mail"
              ],
              [
                "Suspicious execution on a host",
                "Process events, EDR"
              ],
              [
                "Data leak",
                "Proxy, DNS, file shares"
              ]
            ]
          },
          {
            "t": "def",
            "term": "SIEM",
            "text": "A platform centralising events, normalising them, making them searchable and raising alerts from rules."
          },
          {
            "t": "p",
            "text": "Also check that the event you want is **actually produced**: many systems do not log everything by default. A rule on a never-emitted event stays green forever."
          }
        ]
      },
      {
        "id": "chaine",
        "title": "From raw line to usable field",
        "blocks": [
          {
            "t": "p",
            "text": "An event is **collected** (agent or network reception), **parsed** to extract fields, **normalised** so the same notions carry the same name everywhere, then **stored** and indexed."
          },
          {
            "t": "def",
            "term": "Normalisation",
            "text": "Mapping fields from different sources onto a common schema: user, source address, action, outcome."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "brut : Failed password for alice from 203.0.113.7 port 50211 ssh2\nnormalisé : user=alice src_ip=203.0.113.7 action=login outcome=failure service=ssh",
            "caption": "The same information, now searchable"
          },
          {
            "t": "p",
            "text": "A product update can change its log format: parsing then fails silently and fields stay empty. Monitor the share of unparsed events."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Logs, not secrets",
            "text": "Logs can contain mistyped passwords, tokens or personal data. Mask at collection, restrict access and set a retention period."
          }
        ]
      },
      {
        "id": "temps",
        "title": "Correct time and live sources",
        "blocks": [
          {
            "t": "p",
            "text": "Correlating means comparing instants. Drifting clocks reverse the order of events. Synchronise all machines with **NTP** and store timestamps with their time zone, ideally in **UTC**."
          },
          {
            "t": "def",
            "term": "NTP",
            "text": "A protocol synchronising clocks over a network."
          },
          {
            "t": "p",
            "text": "Tell event time from reception time: a delay of hours signals a stuck agent, and a rule only looking at the last minutes will miss those events."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Silence is a signal",
            "text": "A source sending nothing may have failed or been deliberately cut. Alert on the absence of expected events."
          }
        ]
      },
      {
        "id": "regles",
        "title": "Thresholds and correlations",
        "blocks": [
          {
            "t": "p",
            "text": "A simple rule reacts to a precise event. A **threshold** rule counts within a time window. A **correlation** links several events, often from different sources, through a common field."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "SI plus de 10 échecs de connexion pour un même compte en 5 minutes\nPUIS une réussite pour ce compte depuis la même adresse dans les 10 minutes\nALORS alerte « compte possiblement deviné » (priorité haute)",
            "caption": "A correlation in pseudo-code"
          },
          {
            "t": "p",
            "text": "**Password spraying** tries few passwords on many accounts: a per-account threshold does not see it. You must also count distinct accounts targeted by one source."
          },
          {
            "t": "def",
            "term": "Sigma",
            "text": "An open format describing detection rules independently of the product, then converted into its language."
          },
          {
            "t": "p",
            "text": "Test each rule by replaying events that must trigger it and others that must not. Without tests you do not know whether it still works."
          }
        ]
      },
      {
        "id": "qualite",
        "title": "Alerts that get handled",
        "blocks": [
          {
            "t": "def",
            "term": "False positive",
            "text": "An alert raised although no malicious activity occurred."
          },
          {
            "t": "p",
            "text": "A useful alert says what happened, to what, why it is suspicious and what to check. Its priority also depends on the value of the target: an administrator account does not weigh like a test account."
          },
          {
            "t": "p",
            "text": "To cut noise, sharpen the rule rather than switching it off. An exception must be **narrow** (this host, this program), justified, dated and reviewed: a broad exclusion becomes the attacker’s blind spot."
          },
          {
            "t": "example",
            "title": "Sharpening a noisy rule",
            "blocks": [
              {
                "t": "p",
                "text": "A rule on night-time logins fires every night because of a backup. Exclude the backup account **only** from its server and during its time slot; any other use of that account is still reported."
              }
            ]
          },
          {
            "t": "p",
            "text": "Measure daily alert volume, the false positive share per rule and time to pick up. A rule that never led to action deserves review."
          }
        ]
      },
      {
        "id": "exploiter",
        "title": "From alert to decision",
        "blocks": [
          {
            "t": "p",
            "text": "An alert is not yet an incident. The analyst starts with **triage**: did the event really happen, does it concern an important target, is there a legitimate explanation? They note what they checked and why they decided, so the next colleague does not start from scratch."
          },
          {
            "t": "def",
            "term": "Triage",
            "text": "A first assessment of an alert to sort it: close, watch or handle as an incident."
          },
          {
            "t": "p",
            "text": "Context saves time: host owner, account role, planned maintenance, recent alerts on the same target. Adding it to the alert automatically avoids searching for it every time."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Confirm the facts in the original logs.",
              "Assess the target and the possible scope.",
              "Seek a legitimate explanation from the owner.",
              "Close with a written reason, or trigger the incident procedure."
            ]
          },
          {
            "t": "p",
            "text": "Every closure feeds rule improvement. A reason that keeps coming back, for instance an inventory tool mistaken for a scan, calls for changing the rule rather than closing it by hand a hundred times."
          },
          {
            "t": "p",
            "text": "Retention is also decided in advance. An intrusion is sometimes discovered months after it began: logs kept a few days can no longer reconstruct it, while unlimited retention is costly and exposes personal data. A short period of fast search and a longer, cheaper archive are often distinguished."
          }
        ]
      }
    ],
    "useCases": [
      "Detect an account takeover from the directory and VPN.",
      "Check daily that all critical sources are sending events.",
      "Sharpen an overly noisy rule without losing detection."
    ],
    "commonMistakes": [
      "Collecting without knowing what to detect.",
      "Ignoring clock drift and time zones.",
      "Excluding a whole server to silence an alert.",
      "Never testing that rules actually fire."
    ],
    "bestPractices": [
      "Start from scenarios and check the events exist.",
      "Normalise fields and monitor parsing failures.",
      "Alert on silent sources.",
      "Version and test detection rules."
    ],
    "keyPoints": [
      "Detection depends first on collected sources.",
      "Normalising lets you correlate different products.",
      "Without reliable time, no reliable timeline.",
      "Per-account thresholds and spraying need different counts.",
      "Exceptions must be narrow and dated."
    ]
  },
  "practice": [
    {
      "id": "lire-evenements",
      "kind": "analysis",
      "title": "Correlate a series of events",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "02:11 vpn  user=marc src=198.51.100.4 outcome=failure  (x14)\n02:14 vpn  user=marc src=198.51.100.4 outcome=success\n02:19 ad   user=marc action=group_add group=Administrateurs\n02:21 proxy user=marc bytes_out=850000000"
        }
      ],
      "steps": [
        "Rebuild the likely scenario.",
        "State which rule would have alerted earliest.",
        "Propose first actions."
      ]
    },
    {
      "id": "regle-silence",
      "kind": "guided",
      "title": "Write a silent-source rule",
      "context": [
        {
          "t": "p",
          "text": "The domain controller normally sends thousands of events per hour."
        }
      ],
      "steps": [
        "Define the alert condition.",
        "Choose the window and priority.",
        "List causes to check."
      ]
    },
      {
        "id": "labo-siem-tuning",
        "kind": "analysis",
        "title": "Tuning a correlation without drowning analysts",
        "labId": "siem-tuning-lab",
        "context": [
          {
            "t": "p",
            "text": "Tune a noisy correlation from cases with known outcomes."
          }
        ],
        "steps": [
          "Open the lab and compute the current precision.",
          "Write the condition of the two new rules in plain words."
        ]
      }
  ],
  "resources": [
    {
      "title": "NIST SP 800-92 — Log Management",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/92/final"
    },
    {
      "title": "OWASP cheat sheet: logging",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
    },
    {
      "title": "Sigma — detection rule format",
      "source": "SigmaHQ",
      "url": "https://github.com/SigmaHQ/sigma"
    },
    {
      "title": "MITRE ATT&CK — password spraying (T1110.003)",
      "source": "MITRE",
      "url": "https://attack.mitre.org/techniques/T1110/003/"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
