import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "m-audit-interne-iso27001",
  "lesson": {
    "intro": "Internal audit is the standard’s requirement that gives the management system its ability to correct itself: without it, the organization discovers its gaps on the day of the certification audit, or on the day of an incident. A good audit is neither a witch-hunt nor a formal check: it is a **methodical comparison of reality with criteria**, based on **evidence**, leading to usable findings. This course follows the course of an audit, from preparation to action follow-up, with the auditor’s gestures: asking the right questions, sampling, writing a finding that is beyond dispute. The audit principles described here follow the usual practice of management standards; ISO texts, which are protected, are not reproduced and could not be reread at the course’s verification.",
    "sections": [
      {
        "id": "programme-principes",
        "title": "Audit programme and audit principles",
        "blocks": [
          {
            "t": "p",
            "text": "An **audit programme** plans, over a cycle (generally the duration of the certification), which processes and sites are audited, how often, by whom and with what means. It relies on **risks** and the importance of processes, as well as on previous audit results: a process where gaps were found, or a sensitive one, is audited more often."
          },
          {
            "t": "table",
            "head": [
              "Principle",
              "Practical meaning"
            ],
            "rows": [
              [
                "**Integrity**",
                "The auditor is honest, competent and reports without complacency"
              ],
              [
                "**Impartiality**",
                "They do not audit their own work; findings are faithful, even awkward ones"
              ],
              [
                "**Confidentiality**",
                "Information gathered is used only for the audit"
              ],
              [
                "**Evidence-based approach**",
                "Findings rest on verifiable, sampled elements"
              ],
              [
                "**Risk-based approach**",
                "Effort focuses on what matters most"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Independence",
            "text": "A security manager auditing their own policy is not independent. Internal audit can be entrusted to another team, a colleague from another department or a provider, with trained auditors."
          },
          {
            "t": "def",
            "term": "Internal audit",
            "text": "Systematic, independent and documented examination carried out by the organization on its own management system, to determine to what extent the audit criteria are met, based on evidence."
          }
        ]
      },
      {
        "id": "preparation",
        "title": "Preparing: scope, criteria and audit plan",
        "blocks": [
          {
            "t": "p",
            "text": "An audit is prepared: **objectives** (conformity with the standard, effectiveness of controls, preparing a certification), **scope** (processes, sites, period), **criteria** (the standard’s requirements, the organization’s policy and procedures, legal and contractual requirements) and **plan** (who audits what, with whom, when)."
          },
          {
            "t": "table",
            "head": [
              "Element",
              "Content",
              "Example"
            ],
            "rows": [
              [
                "Objective",
                "What the audit must establish",
                "Check that access management complies with the policy and statement of applicability"
              ],
              [
                "Scope",
                "Processes, sites, period",
                "Access management, joiners and leavers, last six months"
              ],
              [
                "Criteria",
                "Requirements audited",
                "Access control policy, selected controls of the statement of applicability, ISMS clauses"
              ],
              [
                "Methods",
                "Documents, interviews, observation, tests",
                "Review of rights requests, manager interview, test of a departure"
              ],
              [
                "Plan",
                "Schedule, people, duration",
                "Two days, four interviews, sample of thirty accounts"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Preliminary document study**: policy, procedures, risk register, statement of applicability, previous reports.",
              "**List of questions** (checklist) adapted to the scope, without limiting oneself to it: it guides, it does not constrain.",
              "**Informing auditees**: plan sent in advance, people available.",
              "**Competence** of the audit team on the subjects audited."
            ]
          }
        ]
      },
      {
        "id": "conduite",
        "title": "Conducting: opening meeting, evidence and sampling",
        "blocks": [
          {
            "t": "p",
            "text": "The **opening meeting** confirms objectives, scope, plan and rules (confidentiality, contacts). The auditor then collects **audit evidence** through four means: **documents** (policies, records), **interviews** (open questions), **observation** (field practices) and **tests** (trying a procedure)."
          },
          {
            "t": "table",
            "head": [
              "Means",
              "Good practice",
              "Pitfall"
            ],
            "rows": [
              [
                "Documents",
                "Check version, date, approval and real application",
                "Stopping at the existence of a procedure"
              ],
              [
                "Interviews",
                "Open questions (“show me”, “what do you do when…?”)",
                "Closed questions that suggest the answer"
              ],
              [
                "Observation",
                "Ascertain real practice",
                "Practice staged for the audit"
              ],
              [
                "Tests",
                "Run the procedure (an employee leaving, restoring a backup)",
                "Test on a too-simple case"
              ]
            ]
          },
          {
            "t": "p",
            "text": "It is impossible to examine everything: you **sample**. The sample must be **representative** (sites, periods, teams, categories), chosen by the auditor and not by the auditee, and sufficient to conclude. A single gap in a sample may reveal a systemic defect or an isolated case: the sample is widened to determine which."
          },
          {
            "t": "example",
            "title": "Example: auditing the handling of departures",
            "blocks": [
              {
                "t": "p",
                "text": "Criterion: “access rights are removed within 24 hours of departure”. The auditor asks for the list of departures of the last six months (population: 60), picks 15 at random, and compares the departure date to the account deletion date. Out of 15, 3 accounts were deleted after more than a week. They widen the sample, confirm a systemic defect (human resources does not always warn IT) and write a finding."
              }
            ]
          }
        ]
      },
      {
        "id": "constats",
        "title": "Writing evidence-based findings",
        "blocks": [
          {
            "t": "p",
            "text": "A finding compares **evidence** with a **criterion**. It is **factual**, **verifiable** and **unambiguous**. It is classified: **conformity** (the criterion is met), **nonconformity** (the criterion is not met), **observation** or **opportunity for improvement** (not a nonconformity but a point of vigilance)."
          },
          {
            "t": "table",
            "head": [
              "Classification",
              "Common definition",
              "Example"
            ],
            "rows": [
              [
                "**Major nonconformity**",
                "Absence or failure of a required element of the system, or serious doubt about its ability to achieve its objectives",
                "No internal audit carried out in the cycle; no risk assessment"
              ],
              [
                "**Minor nonconformity**",
                "Isolated failure or one with no consequence on the system’s capability",
                "An access review was done three weeks late"
              ],
              [
                "**Observation**",
                "A point that could become a nonconformity",
                "The backup procedure is little known to deputies"
              ],
              [
                "**Strength**",
                "Remarkable practice",
                "Documented quarterly restore exercise"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Structure of a finding",
            "text": "Criterion (requirement or procedure) · Evidence (what was seen, with reference, date, sample) · Gap (what differs) · Consequence or risk. A finding without evidence is an opinion; a finding without criterion is a preference."
          },
          {
            "t": "example",
            "title": "Example of a well-written finding",
            "blocks": [
              {
                "t": "p",
                "text": "**Criterion**: procedure PR-07 requires removal of access rights within 24 hours of a departure. **Evidence**: on a sample of 15 departures out of 60 between June and November, 3 accounts (ref. HR-112, HR-131, HR-140) were deleted 9 to 14 days after departure; the HR department confirms it does not systematically inform IT. **Gap**: non-compliance with PR-07 on 20% of the sample. **Risk**: unauthorized access by people who left the organization. **Classification**: minor or major nonconformity according to the organization’s scale, to be justified."
              }
            ]
          },
          {
            "t": "def",
            "term": "Nonconformity",
            "text": "Failure to meet an audit criterion, found from evidence; classified as major or minor according to its effect on the system’s ability to achieve its objectives."
          }
        ]
      },
      {
        "id": "mesures-declaration",
        "title": "Auditing risks, statement of applicability and controls",
        "blocks": [
          {
            "t": "p",
            "text": "Auditing a security management system covers both the **system** (management requirements) and the **application of controls**. Some audit threads:"
          },
          {
            "t": "table",
            "head": [
              "Theme",
              "Audit questions",
              "Evidence"
            ],
            "rows": [
              [
                "Scope and context",
                "Is the scope defined, justified and consistent with reality?",
                "Scope document, organization chart"
              ],
              [
                "Risk assessment",
                "Is the method documented and consistently applied? Is residual risk accepted by its owner?",
                "Method, register, signed acceptances"
              ],
              [
                "Statement of applicability",
                "Is each control included or excluded with a justification? Does implementation match the statement?",
                "Statement, implementation evidence"
              ],
              [
                "Access control",
                "Are rights granted, reviewed, removed according to procedure?",
                "Sample of requests, reviews, departures"
              ],
              [
                "Backups and continuity",
                "Are backups made and restored successfully?",
                "Logs, restore test reports"
              ],
              [
                "Suppliers",
                "Are critical suppliers assessed and contractually bound?",
                "Assessments, contracts, reviews"
              ],
              [
                "Incidents",
                "Are incidents recorded, analysed, closed with lessons learned?",
                "Register, lessons-learned reports"
              ],
              [
                "Awareness",
                "Are people trained and aware of their obligations?",
                "Plans, attendance, tests"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "From requirement to evidence",
            "text": "For each requirement, ask yourself: what evidence would show that it is true in practice? A document describing a practice does not prove its application."
          }
        ]
      },
      {
        "id": "rapport-actions",
        "title": "Report, closing meeting and corrective actions",
        "blocks": [
          {
            "t": "p",
            "text": "The **closing meeting** presents findings to auditees, checks they are understood and factual, and agrees on follow-up. The **audit report** contains: objectives, scope, criteria, team, dates, method and limits (what was not audited), classified findings with evidence, conclusion on conformity and effectiveness, recommendations. It is given to management and kept."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Correct** the gap (immediate correction when possible).",
              "**Analyse the root cause** (not just the symptom): process, tool, training, responsibility.",
              "**Define the corrective action**: owner, deadline, expected result.",
              "**Verify effectiveness**: the gap does not recur (new sample, later check).",
              "**Close** with evidence and update documentation."
            ]
          },
          {
            "t": "table",
            "head": [
              "Gap",
              "Symptom corrected",
              "Root cause",
              "Corrective action"
            ],
            "rows": [
              [
                "Leavers’ accounts deleted late",
                "Deletion of the 3 accounts",
                "HR does not inform IT",
                "Automatic workflow between HR and IT, monthly check"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Correcting is not correcting the cause",
            "text": "Deleting the three accounts corrects the symptom; without treating the cause (information does not flow), the gap will return at the next audit."
          }
        ]
      },
      {
        "id": "revue-certification",
        "title": "Management review and link with certification",
        "blocks": [
          {
            "t": "p",
            "text": "Audit results (internal and external), the state of corrective actions, indicators, incidents, risks and context changes feed the **management review**, at planned intervals. Management decides there: resources, priorities, objectives, improvements. It keeps a record of its decisions."
          },
          {
            "t": "list",
            "items": [
              "**Before certification**: an internal audit carried out over the whole scope, a held management review and followed corrective actions are expected.",
              "**During the certification cycle**: annual surveillance audits and a renewal audit; gaps are handled according to the certification body’s rules.",
              "**Continual improvement**: trends in findings, recurrence of causes, effectiveness of actions."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Version of the standard",
            "text": "The reference version cited in the management standards course is the 2022 edition; it could not be reread on ISO’s official site and must be reconfirmed before basing an audit on a precise requirement."
          }
        ]
      },
      {
        "id": "exercice-constat",
        "title": "Check yourself: rewording a finding",
        "blocks": [
          {
            "t": "p",
            "text": "“Backups are poorly managed” is not a finding. “The procedure requires a quarterly restore test; no record exists for the last two quarters” links criterion, evidence and gap."
          },
          {"t":"p","text":"The finding does not prescribe the solution: that belongs to the auditee."}
        ]
      }
    ],
    "useCases": [
      "A quality manager plans an ISMS internal audit programme before certification.",
      "An internal auditor conducts the audit of access management and writes the findings.",
      "A CISO presents to management the gaps, their causes and the corrective action plan.",
      "A consultant carries out a mock audit before the certification audit."
    ],
    "commonMistakes": [
      "Auditing **one’s own work**, with no independence.",
      "Stopping at the **existence of a document** without checking its application.",
      "Writing a **finding with no evidence** or identifiable criterion.",
      "Treating the **symptom** of a gap without analysing its cause.",
      "Concluding on a **non-representative sample** or one chosen by the auditee."
    ],
    "bestPractices": [
      "Base the audit programme on **risks** and previous results.",
      "Ask **open questions** and ask to see the practice.",
      "Write each finding with **criterion, evidence, gap and risk**.",
      "Verify the **effectiveness** of corrective actions before closing.",
      "Feed the **management review** with trends, not just lists."
    ],
    "keyPoints": [
      "Internal audit compares reality with criteria, using evidence.",
      "Risk-based programme; independent auditors; confidentiality.",
      "Evidence: documents, interviews, observation, tests; representative sample.",
      "Finding: criterion, evidence, gap, risk; major, minor nonconformity, observation.",
      "Corrective action: correction, root cause, action, effectiveness check.",
      "Results feed the management review and certification preparation."
    ]
  },
  "practice": [
    {
      "id": "audit-documentaire",
      "kind": "case",
      "title": "Carrying out a documentary audit of a fictional ISMS",
      "context": [
        {
          "t": "p",
          "text": "You audit the ISMS of a 120-employee company. The documents provided: a security policy signed three years ago, a risk register dated 18 months ago whose residual risks are not validated, a statement of applicability that excludes secure development controls without justification although the company develops its own software, no internal audit report, and an incident management procedure with no incident recorded in two years."
        }
      ],
      "steps": [
        "Note at least five findings with criterion and evidence.",
        "Classify them (major, minor, observation).",
        "Propose an order of treatment."
      ]
    },
    {
      "id": "echantillonnage",
      "kind": "guided",
      "title": "Designing a sample and writing a finding",
      "context": [
        {
          "t": "p",
          "text": "Criterion: “every privileged right request is approved by the line manager before granting”. Population: 240 privileged right grants over twelve months across four sites. You have one day."
        }
      ],
      "steps": [
        "Propose a justified sample.",
        "Describe the checks.",
        "Write a finding if 6 out of 30 grants have no prior approval."
      ]
    },
    {
      "id": "rapport-actions",
      "kind": "analysis",
      "title": "Writing a corrective action plan",
      "context": [
        {
          "t": "p",
          "text": "Gap found: backup restore tests have not been carried out for eighteen months, contrary to the procedure which requires one per semester. The infrastructure team says it lacks time."
        }
      ],
      "steps": [
        "Distinguish correction, root cause and corrective action.",
        "Propose an effectiveness check.",
        "Say what must be reported to the management review."
      ]
    },
      {
        "id": "labo-constats",
        "kind": "analysis",
        "title": "Writing evidence-based findings",
        "labId": "iso-audit-lab",
        "context": [
          {
            "t": "p",
            "text": "Move from audit method to writing findings."
          }
        ],
        "steps": [
          "Open the lab and select the useful evidence.",
          "Write each finding with requirement, evidence and gap.",
          "Check that no gap is invented."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "ISO/IEC 27001 and 27002 standards: official pages",
      "source": "ISO",
      "url": "https://www.iso.org/isoiec-27001-information-security.html"
    },
    {
      "title": "Accreditation of certification bodies",
      "source": "COFRAC",
      "url": "https://www.cofrac.fr/"
    },
    {
      "title": "EBIOS Risk Manager method",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/la-methode-ebios-risk-manager"
    }
  ]
};
