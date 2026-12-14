import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "iso-audit-lab",
  "questions": {
    "isoaud-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "A statement is a lead, not evidence. The auditor looks for objective, verifiable evidence (report, log) before concluding, whether to validate or to record a gap.",
      "whyWrong": {
        "b": "Relying on words alone removes the independence of the control.",
        "c": "Concluding without seeking the evidence is also a method fault.",
        "d": "The auditor records facts, they do not estimate them."
      }
    },
    "isoaud-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "A finding links a requirement (PR-07, 24 hours) to a verifiable fact (3 of 15, measured delays). General or personal wordings are neither verifiable nor actionable.",
      "whyWrong": {
        "b": "Too vague: no fact or requirement cited.",
        "c": "Judgement of people, with no requirement or evidence.",
        "d": "No requirement, no fact, no actionable action."
      }
    },
    "isoaud-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Making backups does not prove that restoration works. The repeated absence of the required test undermines the objective. Major is justified by repetition and scope, according to the audit programme’s classification criteria.",
      "whyWrong": {
        "b": "Successful backups do not demonstrate restoration.",
        "c": "Three missed cycles exceed a mere observation.",
        "d": "Classification is the auditor’s call under the audit criteria, not subject to the auditee’s agreement."
      }
    },
    "isoaud-q4": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Evidence is verifiable, sourced, dated and linked to a requirement. Choosing evidence that suits the auditee ruins the audit’s independence and impartiality.",
      "whyWrong": {
        "d": "Evidence chosen to suit the auditee is a bias, not evidence."
      }
    },
    "isoaud-q5": {
      "type": "open",
      "model": "Criterion: the backup policy requires a restoration test every six months. Evidence: no test report for 18 months, while the log shows 365 successful backups over 12 months. Gap: the ability to restore has not been demonstrated for three cycles. Risk: prolonged unavailability or data loss during an incident. Probable cause: test neither planned nor assigned. Action: plan a test, name an owner, record the results and check at the next due date. Classification: major, because the central requirement is repeatedly not applied.",
      "criteria": [
        "The criterion cites the reference requirement (six-monthly restoration test).",
        "The evidence is a verifiable, quantified fact (18 months, no report).",
        "The risk is linked to a concrete consequence for the organization.",
        "A probable cause and a corrective action with an owner or deadline are proposed.",
        "The classification is justified by the repetition and scope of the gap."
      ],
      "explanation": "A good finding holds five linked elements: criterion, evidence, gap, risk, action."
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "An audit finding **links a requirement to verifiable evidence** and draws a gap from it. Classification (major, minor, improvement opportunity) depends on the scope and repetition of the gap, according to criteria defined by the audit programme."
    },
    {
      "t": "list",
      "items": [
        "**Objective evidence**: verifiable, dated, sourced, linked to the requirement.",
        "**Conforming area**: document the evidence, do not manufacture a gap.",
        "**Cause and action**: without them the finding does not allow a lasting fix.",
        "**Independence**: the auditor does not pick evidence that suits the auditee."
      ]
    },
    {
      "t": "callout",
      "kind": "info",
      "title": "Limits of the lab",
      "text": "The company, its procedures and findings are fictional. The automatic rubric does not judge writing quality: compare yourself with the model finding. Requirements of ISO/IEC 27001 and ISO 19011 must be read in the official texts."
    }
  ]
};
