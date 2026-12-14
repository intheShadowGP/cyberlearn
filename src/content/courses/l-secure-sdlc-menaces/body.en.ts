import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "l-secure-sdlc-menaces",
  "lesson": {
    "intro": "Most application security tools find **implementation flaws** (an injection, a vulnerable dependency). None finds a **design flaw**: a service that exposes too much data, misplaced trust between two components, authentication missing from an internal flow. These flaws are costly to fix late and are found through **threat modeling**, that is, thinking like the attacker before writing code. This course links the two worlds: it places modeling at the start of the lifecycle, derives requirements and tests from it, and organizes automatic controls (analyses, gates, exceptions) around real risk rather than the number of alerts. The definitions of threat modeling and STRIDE were reread on official sources on 14 December 2026.",
    "sections": [
      {
        "id": "cycle-securise",
        "title": "The secure development lifecycle",
        "blocks": [
          {
            "t": "p",
            "text": "A **secure development lifecycle** (Secure SDLC) does not replace the team’s way of working: it inserts **security activities** into each phase, with owners and evidence. The benefit is economic and technical: the earlier a flaw is detected, the less it costs to fix and the less it reaches production."
          },
          {
            "t": "table",
            "head": [
              "Phase",
              "Security activities",
              "Deliverable or evidence"
            ],
            "rows": [
              [
                "**Requirements**",
                "Security and privacy requirements, data classification, abuse cases",
                "Verifiable requirements, security user stories"
              ],
              [
                "**Design**",
                "Threat modeling, architecture review, component choice",
                "Threat model, architecture decisions"
              ],
              [
                "**Implementation**",
                "Coding rules, static analysis, code review, secrets and dependency management",
                "Analysis reports, reviews"
              ],
              [
                "**Verification**",
                "Security tests, dynamic or interactive analysis, targeted penetration tests",
                "Reports, test evidence"
              ],
              [
                "**Delivery**",
                "Security gates, signing, configuration hardening",
                "Traced release decision"
              ],
              [
                "**Operation**",
                "Monitoring, vulnerability management, incident response, feedback into the backlog",
                "Indicators, incidents, fixes"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Secure SDLC",
            "text": "Software development lifecycle in which security activities (requirements, threat modeling, analyses, tests, release gates, monitoring) are integrated into each phase, with responsibilities and evidence."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Maturity models",
            "text": "Application security maturity models exist (for example OWASP SAMM) to locate a programme and choose priorities. Their content was not reread in this session: use them as a self-assessment grid and consult the official source."
          }
        ]
      },
      {
        "id": "modelisation",
        "title": "Modeling threats: method and flow diagram",
        "blocks": [
          {
            "t": "p",
            "text": "**Threat modeling** is a structured analysis of a representation of the system to highlight security and privacy problems. The Threat Modeling Manifesto reduces it to four questions: **what are we working on? what can go wrong? what are we going to do about it? did we do a good enough job?** It is done as a team, early, and redone when the architecture changes."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Represent the system** with a **data flow diagram**: external entities, processes, data stores, flows, and **trust boundaries** (where the trust level changes: internet / internal network, user / service, tenant A / tenant B).",
              "**Identify threats** on each element and each flow crossing a boundary.",
              "**Decide the response** for each threat: eliminate, reduce (control), transfer or explicitly accept.",
              "**Verify**: each treated threat becomes a requirement or a test."
            ]
          },
          {
            "t": "def",
            "term": "Trust boundary",
            "text": "A line in a system diagram beyond which the trust placed in data and actors changes; flows crossing it are the first to examine."
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "An imperfect diagram beats no diagram",
            "text": "The model does not need to be complete: it must make flows, sensitive data and places where trust is given visible. It is completed through reviews."
          }
        ]
      },
      {
        "id": "stride",
        "title": "STRIDE: looking for threats methodically",
        "blocks": [
          {
            "t": "p",
            "text": "**STRIDE** is a mnemonic for six categories of threats to examine for each element of the diagram. It helps avoid limiting oneself to the threats that come to mind spontaneously."
          },
          {
            "t": "table",
            "head": [
              "Letter",
              "Threat",
              "Property targeted",
              "Example",
              "Typical response"
            ],
            "rows": [
              [
                "**S**",
                "Spoofing",
                "Authenticity",
                "A caller pretends to be an internal service",
                "Strong authentication between services, signed tokens"
              ],
              [
                "**T**",
                "Tampering",
                "Integrity",
                "A price parameter modified on the client side",
                "Server-side validation, signatures, integrity checks"
              ],
              [
                "**R**",
                "Repudiation",
                "Non-repudiation",
                "A user denies having approved an operation",
                "Reliable logging, timestamps, audit trails"
              ],
              [
                "**I**",
                "Information disclosure",
                "Confidentiality",
                "An error message reveals an internal structure",
                "Encryption, access control, minimization, generic errors"
              ],
              [
                "**D**",
                "Denial of service",
                "Availability",
                "A repeated costly request saturates the service",
                "Rate limiting, quotas, scaling, timeouts"
              ],
              [
                "**E**",
                "Elevation of privilege",
                "Authorization",
                "A user reaches an administrator’s function",
                "Server-side access control, least privilege"
              ]
            ]
          },
          {
            "t": "example",
            "title": "Example: a document-sharing service",
            "blocks": [
              {
                "t": "p",
                "text": "A user sends a document to an API, which stores it in an object store and sends a download link. At the internet / API boundary: spoofing (stolen token), tampering (document modified in transit), elevation (access to another tenant’s document by changing an identifier). At the API / storage boundary: disclosure (storage public by mistake) and denial of service (huge files). Each threat turns into a requirement: short-lived token, TLS, per-tenant access control, private storage, size limit."
              }
            ]
          }
        ]
      },
      {
        "id": "exigences-tests",
        "title": "From threat to requirement and test",
        "blocks": [
          {
            "t": "p",
            "text": "A threat with no follow-up is one more document. Each retained threat produces a **verifiable requirement** (“every read request checks that the document belongs to the caller’s tenant”), an **abuse case** (the attack scenario, useful for tests) and a **test** (automatic where possible) linked to the backlog."
          },
          {
            "t": "table",
            "head": [
              "Threat",
              "Requirement",
              "Abuse case",
              "Test"
            ],
            "rows": [
              [
                "Access to another tenant’s document (E, I)",
                "Access control at the level of each object",
                "A user changes the identifier in the URL",
                "Authorization test with two accounts of different tenants"
              ],
              [
                "Document modified in transit (T)",
                "End-to-end encryption and integrity",
                "Interception on an untrusted network",
                "TLS configuration test, hash check"
              ],
              [
                "Denial through huge files (D)",
                "Maximum size and quotas",
                "Repeated upload of large files",
                "Controlled load test"
              ],
              [
                "User denying an action (R)",
                "Timestamped, protected audit log",
                "Dispute over a deletion",
                "Check of log presence and integrity"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Team reflex",
            "text": "Add to the definition of “done”: “new or changed threats have been examined”. An architecture change with no review of the threat model leaves the model outdated."
          }
        ]
      },
      {
        "id": "analyses",
        "title": "SAST, DAST, IAST and composition analysis: what does each tool find?",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Technique",
              "Principle",
              "Strengths",
              "Limits"
            ],
            "rows": [
              [
                "**SAST** (static analysis)",
                "Analyses source code without running it",
                "Early in the cycle; locates the line; covers all code",
                "False positives; does not see the real configuration or runtime context"
              ],
              [
                "**DAST** (dynamic analysis)",
                "Tests the running application from the outside",
                "Sees what an attacker would see; detects configuration errors",
                "Late; coverage limited to explored paths; less precise on the line at fault"
              ],
              [
                "**IAST** (interactive analysis)",
                "Instruments the application during tests to observe data flow",
                "Few false positives; links request and code line",
                "Depends on test coverage; instrumentation to maintain"
              ],
              [
                "**SCA** (software composition)",
                "Inventories dependencies and their known vulnerabilities",
                "Quickly detects vulnerable components",
                "Does not find flaws in in-house code; exploitability to qualify"
              ],
              [
                "**Secrets and IaC**",
                "Looks for keys and infrastructure-as-code misconfigurations",
                "Prevents leaks and exposures",
                "False positives on example values"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "No tool replaces the threat model",
            "text": "Tools find implementation flaws. Neither will see that an internal flow requires no authentication if the code matches the design. The two approaches complement each other."
          }
        ]
      },
      {
        "id": "portes-exceptions",
        "title": "Security gates and exception management",
        "blocks": [
          {
            "t": "p",
            "text": "A **security gate** is a point in the pipeline where delivery is allowed or blocked based on criteria. An effective gate is **risk-based**: it blocks on critical, exploitable findings, warns on the rest, and does not make the number of alerts a criterion."
          },
          {
            "t": "table",
            "head": [
              "Change risk level",
              "Example gate"
            ],
            "rows": [
              [
                "Low (documentation, test)",
                "Automatic analyses in information mode"
              ],
              [
                "Medium (business function)",
                "Block on critical vulnerability or detected secret; mandatory code review"
              ],
              [
                "High (authentication, payment, rights management)",
                "Human security review, updated threat model, mandatory authorization tests"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Exception**: a written waiver, with **owner**, **justification**, **compensating measures**, **expiry date** and **review**.",
              "**No permanent exception**: an exception that never expires is a decision not to fix, to be owned by the right person.",
              "**Exception register** linked to indicators: number, age, criticality.",
              "**Bypasses**: any disabling of a gate is logged and reviewed."
            ]
          }
        ]
      },
      {
        "id": "mesures-equipes",
        "title": "Measuring and animating the programme",
        "blocks": [
          {
            "t": "p",
            "text": "An application security programme is steered with indicators that measure **risk reduction**, not activity. Avoid the raw number of alerts, which rewards noisy tools."
          },
          {
            "t": "table",
            "head": [
              "Indicator",
              "What it measures",
              "Pitfall"
            ],
            "rows": [
              [
                "Fix time by criticality",
                "Responsiveness",
                "Do not mix criticalities"
              ],
              [
                "Share of services with an up-to-date threat model",
                "Design coverage",
                "An old model is not up to date"
              ],
              [
                "Escaped vulnerabilities (found in production)",
                "Effectiveness of upstream controls",
                "Correlate with incidents"
              ],
              [
                "Share of expired exceptions not reviewed",
                "Process discipline",
                "Must tend to zero"
              ],
              [
                "Coverage of automatic security tests",
                "Robustness of controls",
                "Coverage is not quality"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Security champions** in teams: relays for modeling and reviews.",
              "**Targeted training** on the flaws actually observed.",
              "**Lessons learned**: each incident or escaped vulnerability feeds requirements and tests."
            ]
          }
        ]
      },
      {
        "id": "atelier",
        "title": "Workshop: model a service and derive tests",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Frame**: service, security goals, sensitive data.",
              "**Draw** the flow diagram and the trust boundaries.",
              "**Walk through STRIDE** on each flow crossing a boundary.",
              "**Decide**: eliminate, reduce, transfer, accept.",
              "**Write** requirements, abuse cases and tests; link them to the backlog.",
              "**Choose** tools (SAST, SCA, DAST) according to the threats to cover.",
              "**Revise** at each architecture change."
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Expected outcome",
            "text": "A one-to-two-page model, reread by the team, where each treated threat leads to a requirement or a test, and whose last revision date is known."
          }
        ]
      }
    ],
    "useCases": [
      "An architect runs a threat modeling workshop before designing a new service.",
      "An AppSec lead defines the pipeline’s security gates according to the risk of changes.",
      "A developer turns an elevation-of-privilege threat into an automatic authorization test.",
      "A CISO tracks risk-reduction indicators rather than the number of alerts."
    ],
    "commonMistakes": [
      "Relying on **analysis tools** to find **design** flaws.",
      "Producing a **threat model** once, then never updating it.",
      "Setting **gates** on the number of alerts rather than on exploitable risk.",
      "Granting **exceptions** with no owner, compensating measure or expiry.",
      "Neglecting **trust boundaries** and internal flows assumed safe."
    ],
    "bestPractices": [
      "Model threats **early**, as a team, and at each architecture change.",
      "Link each threat to a **requirement** and a **test** in the backlog.",
      "Combine **SAST, SCA, DAST or IAST** according to threats and context.",
      "Adapt **gates** to the change’s risk level.",
      "Measure **risk reduction**, fix time and expired exceptions."
    ],
    "keyPoints": [
      "Tools find implementation flaws; threat modeling finds design flaws.",
      "Four questions: what are we working on, what can go wrong, what do we do, did we do enough.",
      "STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege.",
      "SAST, DAST, IAST and SCA complement each other; none replaces the threat model.",
      "A gate is based on risk; an exception has an owner and an expiry.",
      "Each treated threat produces a requirement or a test."
    ]
  },
  "practice": [
    {
      "id": "modele-menaces-service",
      "kind": "case",
      "title": "Modeling the threats of a booking service",
      "context": [
        {
          "t": "p",
          "text": "A web application lets customers book a slot. The browser calls an API that queries a database and an external payment service, then sends a confirmation email through a messaging service. Administrators access an internal console. The browser and the API are separated by the internet."
        }
      ],
      "steps": [
        "Describe the flow diagram in writing and spot three trust boundaries.",
        "Propose a plausible threat for each STRIDE letter.",
        "Turn three threats into a requirement and a test."
      ]
    },
    {
      "id": "definir-portes",
      "kind": "guided",
      "title": "Defining risk-based security gates",
      "context": [
        {
          "t": "p",
          "text": "Your pipeline runs a static analysis, a composition analysis and a secrets search. Today it blocks as soon as there are more than ten alerts, whatever their severity, and teams bypass the gate by adding undated exceptions."
        }
      ],
      "steps": [
        "Criticize the current rule.",
        "Propose a risk-based rule for two levels of change.",
        "Describe exception management."
      ]
    },
    {
      "id": "choisir-outils",
      "kind": "analysis",
      "title": "Matching threats and analysis techniques",
      "context": [
        {
          "t": "p",
          "text": "For each risk, indicate the most suitable technique among SAST, DAST, IAST, SCA, secrets search, threat model review: **(a)** an embedded vulnerable library; **(b)** an internal flow with no authentication; **(c)** an access key committed by mistake; **(d)** string concatenation in an SQL query; **(e)** a security header missing in production."
        }
      ],
      "steps": [
        "Match each risk with a technique.",
        "Justify in one sentence.",
        "Say what remains uncovered."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Threat Modeling Manifesto",
      "source": "Threat Modeling Manifesto",
      "url": "https://www.threatmodelingmanifesto.org/"
    },
    {
      "title": "Threats and STRIDE categories",
      "source": "Microsoft Learn",
      "url": "https://learn.microsoft.com/azure/security/develop/threat-modeling-tool-threats"
    },
    {
      "title": "OWASP Top 10",
      "source": "OWASP",
      "url": "https://owasp.org/www-project-top-ten/"
    }
  ]
};
