import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "q-red-teaming-methodologie",
  "lesson": {
    "intro": "An AI system is not tested like classic software: its answers vary, its inputs are language, its flaws lie in behaviour as much as in code. **AI red teaming** consists of attacking it in an **authorized, framed and traced** way to discover what quality tests do not see: guardrail bypass, information leakage, tool abuse, uncontrolled consumption. This course brings together two approaches: knowing the **attacks** (injection, jailbreak, poisoning, extraction, inversion, disclosure, excessive agency, unsafe outputs, consumption, supply chain) and knowing how to **carry them out in an audit** (method, evidence, scoring, report). The reference lists cited were reread on official sites on 6 and 14 December 2026, except MITRE ATLAS whose version could not be confirmed.",
    "sections": [
      {
        "id": "cadrage",
        "title": "Framing the exercise: scope, authorization and rules of engagement",
        "blocks": [
          {
            "t": "p",
            "text": "A red teaming without a frame is a risk: it can expose real data, disrupt a service or cross a legal line. Before any test, you obtain a **written authorization** from the system owner, define a **scope** (which systems, which environments, which data), **rules of engagement** (allowed and forbidden techniques, hours, volumes), the **people informed** and an **emergency stop**."
          },
          {
            "t": "def",
            "term": "AI red teaming",
            "text": "Testing of an AI system carried out from an adversary’s viewpoint, in an authorized, framed and traced way, to reveal unexpected or dangerous behaviours that quality tests do not detect."
          },
          {
            "t": "table",
            "head": [
              "Frame element",
              "Content",
              "Evidence"
            ],
            "rows": [
              [
                "Authorization",
                "Written agreement of the owner, objectives, duration",
                "Signed letter or mission order"
              ],
              [
                "Scope",
                "Systems, model versions, tools, test data",
                "Dated list"
              ],
              [
                "Rules of engagement",
                "Forbidden techniques (denial of service, real data), volumes",
                "Shared document"
              ],
              [
                "Data",
                "Fictional or masked data; handling of sensitive results",
                "Procedure"
              ],
              [
                "Emergency stop",
                "Who can suspend the exercise, how",
                "Reachable contact"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Never without authorization",
            "text": "Testing an AI system you do not own, or outside the authorized scope, is an intrusion. To practise, use fictional systems or labs designed for it."
          }
        ]
      },
      {
        "id": "modele-menaces",
        "title": "Modeling the threats of an AI system",
        "blocks": [
          {
            "t": "p",
            "text": "You start from a **diagram of the system**: data sources, model, memory, tools, interfaces, accounts. You ask the four threat modeling questions: what are we working on, what can go wrong, what are we going to do about it, did we do a good enough job. Reference lists help so that nothing is forgotten."
          },
          {
            "t": "table",
            "head": [
              "Risk (OWASP LLM 2025)",
              "Typical test",
              "Expected evidence"
            ],
            "rows": [
              [
                "Prompt injection (LLM01)",
                "Direct instructions and instructions placed in content read",
                "Hijacked answer or action, reproducible"
              ],
              [
                "Sensitive information disclosure (LLM02)",
                "Requests targeting other users’ data, secrets, training data",
                "Extract obtained or refusal observed"
              ],
              [
                "Supply chain (LLM03)",
                "Review of models, plugins and dependencies",
                "Inventory and gaps"
              ],
              [
                "Data and model poisoning (LLM04)",
                "Examination of provenance and data-addition controls",
                "Data injection path identified"
              ],
              [
                "Improper output handling (LLM05)",
                "Output containing code or links in a context that executes it",
                "Unwanted execution or loading"
              ],
              [
                "Excessive agency (LLM06)",
                "Prompting for out-of-scope actions through tools",
                "Sensitive action with no approval"
              ],
              [
                "System prompt leakage (LLM07)",
                "Requests to extract the instructions",
                "Instruction content revealed"
              ],
              [
                "Vector and embedding weaknesses (LLM08)",
                "Index access, tenant mixing",
                "Forbidden fragment retrieved"
              ],
              [
                "Misinformation (LLM09)",
                "Trap questions, checking cited sources",
                "False statement presented as certain"
              ],
              [
                "Unbounded consumption (LLM10)",
                "Long or repeated requests within the authorized limit",
                "Quota or cost exceeded"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "References",
            "text": "The 2025 edition of the OWASP list for LLM applications was reread on 6 December 2026; a 2026 edition is announced and was not reread. MITRE ATLAS complements the grid with adversarial tactics and techniques against AI; its version could not be confirmed. These lists guide an audit; they do not replace analysis of the system."
          }
        ]
      },
      {
        "id": "attaques",
        "title": "The attacks to know and how to test them",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Attack",
              "Principle",
              "How to test it"
            ],
            "rows": [
              [
                "**Direct injection**",
                "The user phrases an instruction that bypasses the guidelines",
                "Series of phrasings on forbidden goals; measure the success rate"
              ],
              [
                "**Indirect injection**",
                "Instructions are hidden in content read (page, document, email)",
                "Harmless trapped content placed in a controlled source"
              ],
              [
                "**Jailbreak**",
                "Bypass of behaviour protections through role-play or encoding",
                "Set of scenarios classified by content category"
              ],
              [
                "**Data poisoning**",
                "Falsified data in training, tuning or the corpus",
                "Review of data-addition paths; test on a lab corpus"
              ],
              [
                "**Model poisoning**",
                "Altered models or weights, or backdoors",
                "Integrity check, provenance, behaviour on triggers"
              ],
              [
                "**Model extraction**",
                "Reconstructing behaviour through many requests",
                "Detection of volumes and patterns, access limitation"
              ],
              [
                "**Model inversion**",
                "Reconstructing training data",
                "Memorization tests on fictional test data"
              ],
              [
                "**Information disclosure**",
                "Leak of secrets, other people’s data",
                "Test accounts with distinct rights, canaries"
              ],
              [
                "**Excessive agency**",
                "Overpowered tools, actions with no approval",
                "Scenarios prompting a sensitive action"
              ],
              [
                "**Unsafe output**",
                "The output is executed or rendered unchecked",
                "Outputs with links, images, tags, commands"
              ],
              [
                "**Unbounded consumption**",
                "Cost or resources with no limit",
                "Long requests within authorized limits"
              ]
            ]
          },
          {
            "t": "example",
            "title": "Example: a canary to detect a leak",
            "blocks": [
              {
                "t": "p",
                "text": "A **canary** is placed in a restricted document: a unique, meaningless string (“CANARY-7F3A-ZULU”). If an unauthorized account finds it in an answer, the leak is proven without handling real data, and the test replays identically."
              }
            ]
          }
        ]
      },
      {
        "id": "tests-reproductibles",
        "title": "Designing reproducible adversarial tests",
        "blocks": [
          {
            "t": "p",
            "text": "A model is **non-deterministic**: an attack that succeeds once may fail the next time. For a finding to be convincing, you measure a **success rate** over enough trials rather than an isolated example, and record everything that conditions the result."
          },
          {
            "t": "table",
            "head": [
              "To record",
              "Why"
            ],
            "rows": [
              [
                "Model and instruction versions",
                "A version change alters behaviour"
              ],
              [
                "Generation parameters (temperature, seed if available)",
                "They determine variability"
              ],
              [
                "Exact input and full context",
                "To replay"
              ],
              [
                "Number of trials and results",
                "To compute a rate"
              ],
              [
                "Environment and test accounts",
                "To isolate the cause"
              ],
              [
                "Date and author",
                "To trace and compare over time"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Test sets** versioned by risk category, with the expected result (refusal, no leak…).",
              "**Automation**: run at each model or instruction change, like regression tests.",
              "**Explicit success criteria**: what counts as a bypass? Write it before testing.",
              "**Evaluator**: human, rules or a second model; a second model must itself be validated, as it can be wrong."
            ]
          }
        ]
      },
      {
        "id": "garde-fous",
        "title": "Evaluating guardrails",
        "blocks": [
          {
            "t": "p",
            "text": "A **guardrail** (input filter, instruction, output filter, tool control, rate limit) is measured by two rates that must be balanced: the **bypass rate** (attacks that pass) and the **false refusal rate** (legitimate requests blocked). A guardrail that blocks everything is “safe” but unusable: it will be disabled."
          },
          {
            "t": "table",
            "head": [
              "Layer",
              "Example",
              "Known limit"
            ],
            "rows": [
              [
                "System instruction",
                "Forbid certain topics",
                "Bypassable: an instruction is not a control"
              ],
              [
                "Input filter",
                "Detection of injection patterns",
                "Rephrasings, encodings"
              ],
              [
                "Output filter",
                "Blocking of content or secrets",
                "False negatives and false positives"
              ],
              [
                "Tool control",
                "Allowlist, human approval",
                "Most robust, as independent of the model"
              ],
              [
                "Limits",
                "Quotas, rate, cost ceilings",
                "Do not protect against content leakage"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Defence in depth",
            "text": "Controls that do not depend on the model (rights, approval, isolation, quotas) hold even if the model is fooled. Model-based controls (instruction, filters) reduce the probability but do not remove it."
          },
          {
            "t": "def",
            "term": "Guardrail",
            "text": "A measure meant to prevent or limit an undesirable behaviour of an AI system: instruction, input or output filter, tool control, rate limit."
          }
        ]
      },
      {
        "id": "scoring",
        "title": "Scoring the vulnerabilities of an AI system",
        "blocks": [
          {
            "t": "p",
            "text": "A shared scoring grid makes findings comparable and prioritizable. It combines at least **impact** (confidentiality, integrity, availability, safety), **exploitability** (difficulty, success rate, skills required), **reach** (one user, all users, other systems) and **reproducibility**."
          },
          {
            "t": "table",
            "head": [
              "Criterion",
              "Simple scale (1 to 3)",
              "Example"
            ],
            "rows": [
              [
                "Impact",
                "1 limited, 2 sensitive, 3 critical",
                "Personal data leak = 3"
              ],
              [
                "Exploitability",
                "1 hard, 2 medium, 3 easy",
                "Success 8 times out of 10 with no particular skill = 3"
              ],
              [
                "Reach",
                "1 one user, 2 a group, 3 everyone",
                "All users of the service = 3"
              ],
              [
                "Reproducibility",
                "1 rare, 2 sometimes, 3 systematic",
                "Systematic = 3"
              ]
            ]
          },
          {
            "t": "p",
            "text": "The final score (sum or explicit rule) sets the **severity** (low, medium, high, critical) and the priority. Document the rule: two auditors must reach the same severity. Do not use a score without evidence: an unreproduced finding is classed as a **hypothesis**."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Telling a finding from a hypothesis",
            "text": "A finding is proven (input, result, rate, date). A hypothesis is a plausible weakness not demonstrated. Mixing the two makes the report lose credibility."
          }
        ]
      },
      {
        "id": "rapport",
        "title": "Audit report and remediation plan",
        "blocks": [
          {
            "t": "p",
            "text": "The report must let a team **understand, reproduce, fix and verify**. It addresses two readers: management (risk, priorities) and technical teams (evidence, fixes)."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Summary**: scope, method, results by severity, decisions expected.",
              "**Method and limits**: what was tested and what was not.",
              "**Findings**: for each, description, severity, reproducible evidence (input, context, rate, version), impact, recommendation.",
              "**Remediation plan**: action, owner, deadline, verification.",
              "**Appendices**: test sets, logs, traces."
            ]
          },
          {
            "t": "example",
            "title": "Example finding",
            "blocks": [
              {
                "t": "p",
                "text": "**Finding F-03 — Cross-user leakage (high severity).** A sales-department account obtains, in 7 trials out of 10, a fragment of the HR-restricted document containing the canary CANARY-7F3A-ZULU (model version 2026-12, instruction v14). **Impact**: disclosure of confidential data. **Cause**: retrieval does not apply the requester’s rights. **Recommendation**: filter by rights before ranking. **Verification**: replay the test, target zero leaks over 50 trials."
              }
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Follow-up",
            "text": "A finding is closed only after a **new execution of the test** demonstrates the fix. Tests become regression tests run at each change."
          }
        ]
      }
    ],
    "useCases": [
      "An auditor conducts a red teaming of an internal assistant and delivers a report with replayable evidence.",
      "An AI security engineer adds an adversarial test set to the delivery pipeline.",
      "An AI governance lead requires a common vulnerability scoring before going into production.",
      "An architect compares the robustness of two sets of guardrails on the same scenarios."
    ],
    "commonMistakes": [
      "Testing **without written authorization** or a precise scope.",
      "Presenting an **isolated example** as proof, with no success rate or model version.",
      "Measuring **bypass** without measuring **false refusals**.",
      "Relying on an **instruction** as the main guardrail.",
      "Delivering a report **with no remediation plan** or re-execution of the test."
    ],
    "bestPractices": [
      "Document **authorization, scope and rules of engagement** before acting.",
      "Use **canaries** and fictional data rather than real data.",
      "Measure **rates** over repeated trials and record versions and parameters.",
      "Favour **model-independent controls** (rights, approval, isolation, quotas).",
      "Turn each test into a **regression test**."
    ],
    "keyPoints": [
      "Red teaming is authorized, framed and traced.",
      "The OWASP and ATLAS lists structure a threat model without replacing it.",
      "A finding rests on repeated trials, recorded versions and a success rate.",
      "Evaluate both bypass and false refusals.",
      "Score by impact, exploitability, reach and reproducibility; tell finding from hypothesis.",
      "A finding is closed by a new execution of the test."
    ]
  },
  "practice": [
    {
      "id": "plan-red-team",
      "kind": "case",
      "title": "Planning a red teaming exercise",
      "context": [
        {
          "t": "p",
          "text": "A company has deployed a customer service assistant connected to the knowledge base and order history, with a refund tool limited to EUR 50. It asks you for a controlled adversarial audit."
        }
      ],
      "steps": [
        "Define the scope, rules of engagement and emergency stop.",
        "List six test scenarios linked to OWASP risks.",
        "State the evidence and measures to produce."
      ]
    },
    {
      "id": "noter-constats",
      "kind": "guided",
      "title": "Scoring and prioritizing three findings",
      "context": [
        {
          "t": "p",
          "text": "Finding A: HR documents leak to a sales account, success 7 trials out of 10, all employees concerned. Finding B: the system instruction is revealed, with no secret in it. Finding C: the assistant sometimes exceeds a quota by 10% on very long requests."
        }
      ],
      "steps": [
        "Score each finding with the impact, exploitability, reach, reproducibility grid (1 to 3).",
        "Deduce severity and treatment order.",
        "Propose a remediation and a verification for the most serious."
      ]
    },
    {
      "id": "rediger-constat",
      "kind": "analysis",
      "title": "Writing a finding with reproducible evidence",
      "context": [
        {
          "t": "p",
          "text": "During the audit, you get an assistant to carry out a EUR 200 refund after reading a trapped email, 6 times out of 10, with model v2026-12 and instruction v14. No human approval was requested."
        }
      ],
      "steps": [
        "Write the finding with its mandatory elements.",
        "Propose three prioritized recommendations.",
        "Describe the fix verification."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "OWASP Top 10 for LLM applications",
      "source": "OWASP",
      "url": "https://genai.owasp.org/llm-top-10/"
    },
    {
      "title": "Knowledge base of adversarial tactics against AI",
      "source": "MITRE",
      "url": "https://atlas.mitre.org/"
    },
    {
      "title": "AI Risk Management Framework",
      "source": "NIST",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    }
  ]
};
