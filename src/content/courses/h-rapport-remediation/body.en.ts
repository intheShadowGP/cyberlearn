import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "h-rapport-remediation",
  "lesson": {
    "intro": "The value of a penetration test lies not in what the tester achieved but in what the organisation fixes afterwards. A confused report leaves the flaws in place. This course shows how to write findings that are understood, verifiable and actionable, within an engagement authorised in writing.",
    "sections": [
      {
        "id": "lecteurs",
        "title": "One report, several readers",
        "blocks": [
          {
            "t": "p",
            "text": "Management wants to know the risk and what to decide. The technical team wants to know where, how and what to change. A single block of text serves neither: separate the **executive summary** from the **technical detail**."
          },
          {
            "t": "table",
            "caption": "Usual structure",
            "head": [
              "Part",
              "Content"
            ],
            "rows": [
              [
                "Summary",
                "Main risks, trend, decisions expected"
              ],
              [
                "Scope and method",
                "What was tested, when, with which limits"
              ],
              [
                "Findings",
                "One by one, with evidence and fix"
              ],
              [
                "Appendices",
                "Tools, logs, actions to undo"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Executive summary",
            "text": "A short, jargon-free summary letting a decision maker understand the risk and choose."
          },
          {
            "t": "p",
            "text": "Also write **what was not tested**: an excluded system, lack of time, an unavailable access. No finding on an unexamined part does not mean it is sound."
          }
        ]
      },
      {
        "id": "constat",
        "title": "A finding that can be verified",
        "blocks": [
          {
            "t": "p",
            "text": "A good finding answers: what, where, how to reproduce it, what it allows, how to fix it. Someone who did not attend the test must be able to redo it."
          },
          {
            "t": "example",
            "title": "A written finding",
            "blocks": [
              {
                "t": "p",
                "text": "**Title**: a customer can read another’s invoice. **Where**: invoice download page of the test application. **Steps**: sign in with customer account A, replace the invoice number with one from account B. **Result**: B’s invoice is displayed. **Impact**: disclosure of all customers’ personal data. **Fix**: check server-side that the invoice belongs to the signed-in person."
              }
            ]
          },
          {
            "t": "def",
            "term": "Evidence",
            "text": "A dated item showing the observed behaviour: request and response, screenshot, log extract."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Evidence must not become a leak",
            "text": "Mask passwords, tokens and personal data, take the minimum needed to demonstrate, and protect the report as a sensitive document."
          }
        ]
      },
      {
        "id": "gravite",
        "title": "Severity: a score and a context",
        "blocks": [
          {
            "t": "p",
            "text": "**CVSS** describes the characteristics of a vulnerability and gives a score from 0 to 10. It is a useful common language, but the base score does not know your organisation: the value of the data, real exposure, existing protections."
          },
          {
            "t": "def",
            "term": "Base score",
            "text": "A CVSS rating computed from intrinsic properties of the flaw, ignoring the particular context."
          },
          {
            "t": "p",
            "text": "State the **priority** with its reason: “medium score, but high priority because the page is public and holds health data”. Also report **chains**: two modest weaknesses together may give full access."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Report without waiting",
            "text": "A critical exploitable flaw or signs of a real intrusion are reported immediately to the agreed contact, without waiting for the final report."
          }
        ]
      },
      {
        "id": "corriger",
        "title": "Recommend what can be done",
        "blocks": [
          {
            "t": "p",
            "text": "“Improve security” helps nobody. A recommendation says **what to change**, **where**, and how to **check** it is done. Distinguish the immediate measure that reduces risk from the underlying fix that treats the cause."
          },
          {
            "t": "def",
            "term": "Root cause",
            "text": "The underlying reason for a flaw, whose correction prevents it reappearing elsewhere."
          },
          {
            "t": "p",
            "text": "If the same mistake appears on ten pages, ten separate findings hide the real problem: a shared authorisation check is missing. Group them and treat the cause."
          },
          {
            "t": "p",
            "text": "Ask the teams what is feasible. A perfect fix impossible for a year must come with a **compensating measure** applicable now."
          }
        ]
      },
      {
        "id": "suivre",
        "title": "Follow through to proof of fix",
        "blocks": [
          {
            "t": "p",
            "text": "Each finding gets an **owner**, a **due date** and a status. Deadlines depend on priority and are decided with the organisation, not imposed by the tester."
          },
          {
            "t": "def",
            "term": "Retest",
            "text": "A new check, after the fix, that the faulty behaviour can no longer be reproduced and nothing equivalent remains."
          },
          {
            "t": "p",
            "text": "A closed ticket is not proof. The retest replays the steps, then tries variants: another value, another method, another page sharing the same logic."
          },
          {
            "t": "p",
            "text": "When an organisation decides not to fix, it **accepts the risk** in writing: who, why, until when. An accepted risk is reviewed on the planned date."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Clean up",
            "text": "List the accounts, files and changes created during the test and confirm their removal."
          }
        ]
      },
      {
        "id": "restituer",
        "title": "Presenting results and getting decisions",
        "blocks": [
          {
            "t": "p",
            "text": "A report reads better after a **debrief**: a short meeting where the tester explains the main findings, answers questions and corrects their own mistakes. Send the technical team a draft before the final version: they will point out a misunderstood environment or a protection that was missed."
          },
          {
            "t": "def",
            "term": "Debrief",
            "text": "A meeting presenting the results, where findings are explained and next steps decided."
          },
          {
            "t": "p",
            "text": "Tone matters. A finding targets a system, not a person. “The authorisation check is missing” lets work move on; “the developer did a bad job” ends the discussion and encourages hiding problems next time."
          },
          {
            "t": "p",
            "text": "Start with what needs a decision, also mention what held up well, and end with dated next steps, each assigned to a named person. Record disagreements instead of erasing them: a team may dispute a severity, and the report then keeps both views with their arguments, so the reader can judge. Management remembers three priorities, rarely forty."
          },
          {
            "t": "example",
            "title": "A useful summary",
            "blocks": [
              {
                "t": "p",
                "text": "“A customer can view every other customer’s invoices. We recommend closing downloads until the fix, planned within two weeks. Administrator access withstood our attempts. Decision requested: authorise the temporary shutdown.”"
              }
            ]
          }
        ]
      },
      {
        "id": "synthese",
        "title": "Writing the summary for decision makers",
        "blocks": [
          {
            "t": "p",
            "text": "The summary is often the only part management reads. It answers four questions in one page: what is at risk, how badly, what to do first, and what the test did not cover. It speaks of consequences for the business, not vulnerability names."
          },
          {
            "t": "example",
            "title": "Two wordings",
            "blocks": [
              {
                "t": "p",
                "text": "“An IDOR is present on the billing API.”"
              },
              {
                "t": "p",
                "text": "“Any logged-in customer can view other customers’ invoices, including their bank details; the fix is a server-side check, to be handled this week.”"
              }
            ]
          },
          {
            "t": "p",
            "text": "**Limits** must be written plainly: tested scope, duration, accounts provided, exclusions. A report without a serious finding does not prove that a system is secure; it says what was not found, under those conditions."
          }
        ]
      },
      {
        "id": "cvss-contexte",
        "title": "From score to priority",
        "blocks": [
          {
            "t": "p",
            "text": "**CVSS** describes the technical characteristics of a vulnerability: attack vector, complexity, privileges and interaction required, impacts on confidentiality, integrity and availability. It does not know your organisation. Two flaws with the same score can have opposite urgency."
          },
          {
            "t": "p",
            "text": "Priority adds context: is the service exposed to the Internet, is exploitation observed in the wild, is the affected data sensitive, is there a verified compensating protection? Lists of actively exploited vulnerabilities, such as CISA’s KEV catalogue, and probability estimates such as EPSS give complementary clues, without replacing judgement."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "A score alone cannot be discussed",
            "text": "keep the full vector and explain any gap between technical severity and chosen priority, so a reader can challenge the reasoning."
          }
        ]
      },
      {
        "id": "plan-remediation",
        "title": "Building a tracked remediation plan",
        "blocks": [
          {
            "t": "p",
            "text": "A finding without owner or date stays open. The plan attaches to each one an action, an owner, a deadline tied to priority, and a **verification criterion**. Distinguish the immediate fix, which reduces risk (disable a feature, filter), from the root fix, which removes the cause."
          },
          {
            "t": "list",
            "items": [
              "Group findings sharing a cause: a missing authorisation library often explains several.",
              "Look for the same defect elsewhere, beyond the cases the test found.",
              "Add an automated test that fails if the defect returns.",
              "Have any unfixed risk accepted in writing, with a review date."
            ]
          },
          {
            "t": "p",
            "text": "The retest replays the original demonstration and a few variants. Blocking only the request quoted in the report is not a fix. The status then becomes “fixed and verified”, “partially fixed” or “open”, with matching evidence."
          }
        ]
      }
    ],
    "useCases": [
      "Present management with the three decisions to take after an audit.",
      "Write a finding a developer can reproduce alone.",
      "Organise follow-up and retesting of fixes."
    ],
    "commonMistakes": [
      "Pasting raw tool output as the report.",
      "Prioritising on the score alone.",
      "Including passwords or real data in evidence.",
      "Treating a closed ticket as a fixed flaw."
    ],
    "bestPractices": [
      "Separate summary and detail.",
      "Give reproduction steps and dated evidence.",
      "Justify priority with context.",
      "Retest and record accepted risks."
    ],
    "keyPoints": [
      "A report serves to decide and to fix.",
      "What was not tested must be stated.",
      "The CVSS score does not replace context.",
      "Treating the cause prevents recurrence.",
      "Only retesting confirms the fix."
    ]
  },
  "practice": [
    {
      "id": "reecrire",
      "kind": "guided",
      "title": "Rewrite an unusable finding",
      "context": [
        {
          "t": "p",
          "text": "A draft says: “XSS flaw on the site. Critical. To be fixed.”"
        }
      ],
      "steps": [
        "List what is missing.",
        "Propose the full structure.",
        "Justify the severity."
      ]
    },
    {
      "id": "prioriser",
      "kind": "case",
      "title": "Prioritise three findings",
      "context": [
        {
          "t": "p",
          "text": "A: server banner revealing the version. B: reading other patients’ records by changing a number. C: missing security header on a static help page."
        }
      ],
      "steps": [
        "Rank them.",
        "Justify each in one sentence.",
        "Say which to report immediately."
      ]
    },
      {
        "id": "labo-report-review",
        "kind": "analysis",
        "title": "Reviewing a finding before delivery",
        "labId": "report-review-lab",
        "context": [
          {
            "t": "p",
            "text": "Rewrite a weak finding."
          }
        ],
        "steps": [
          "Open the lab and list the draft’s defects.",
          "Write the corrected version."
        ]
      }
  ],
  "resources": [
    {
      "title": "FIRST — CVSS 4.0 specification",
      "source": "FIRST",
      "url": "https://www.first.org/cvss/v4-0/specification-document"
    },
    {
      "title": "NIST SP 800-115 — security testing guide",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/115/final"
    },
    {
      "title": "OWASP Web Security Testing Guide — reporting",
      "source": "OWASP",
      "url": "https://owasp.org/www-project-web-security-testing-guide/"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
