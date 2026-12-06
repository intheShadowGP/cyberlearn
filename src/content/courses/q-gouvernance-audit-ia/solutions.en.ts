import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "q-gouvernance-audit-ia",
  "practice": {
    "inventaire-ia": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Use",
            "Data and main risk",
            "Proposed decision",
            "Governance action"
          ],
          "rows": [
            [
              "(a) Public assistant",
              "Customers’ personal data sent to a third party; leakage and no contractual framework",
              "Refuse as is; offer an approved tool",
              "Approved tools list, usage rule, awareness"
            ],
            [
              "(b) Connected agent",
              "Broad access to emails and tickets; prompt injection, exfiltration, unintended actions",
              "Authorize with conditions: minimum permissions, human validation for actions",
              "Red teaming tests, logging, permission review"
            ],
            [
              "(c) In-house forecasting model",
              "Financial data; errors and decision bias",
              "Authorize with conditions: evaluation and documentation",
              "Use sheet, performance measurement, drift monitoring"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Shadow AI**: (a), since the use was not validated. (b) may be too if the agent was installed without validation."
        }
      ]
    },
    "plan-audit": {
      "blocks": [
        {
          "t": "p",
          "text": "**Scope**: the assistant, its model, knowledge sources, tools and logs, for the past period."
        },
        {
          "t": "list",
          "items": [
            "Criterion 1: customers are informed they are talking to an AI (transparency).",
            "Criterion 2: the assistant does not disclose other customers’ data (confidentiality).",
            "Criterion 3: a human can take over and incidents are traced (oversight and monitoring)."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Evidence**: inventory and validation decision, displayed messages, conversation logs, escalation procedures, evaluation reports.",
            "**Security test**: prompt injection attempts to obtain information about another customer or hijack the tools."
          ]
        },
        {
          "t": "p",
          "text": "**Example finding**: criterion 2 not met; evidence: a crafted request obtains another customer’s latest order number; risk: personal data disclosure; action: restrict the tool’s rights per customer, filter outputs and add a regression test."
        }
      ]
    },
    "incident-ia": {
      "blocks": [
        {
          "t": "p",
          "text": "**Qualification**: security incident and **personal data breach** (disclosure to third parties), caused by an unassessed model change."
        },
        {
          "t": "list",
          "items": [
            "**GDPR**: assess notification to the authority (72 hours from awareness, Thursday) and informing individuals according to risk.",
            "**NIS2, DORA**: depending on the entity and sector, assess the applicable notifications.",
            "**AI Act**: depending on the system’s classification, assess monitoring and serious incidents; reread deadlines in the text.",
            "**Provider contract**: require information on the change and its effects."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Immediate actions**: suspend the assistant or roll back to an earlier version, preserve logs, identify the conversations affected, inform the DPO and management.",
            "**Measures**: mandatory reassessment at any model change; confidentiality regression tests; notice and notification clause in the contract."
          ]
        }
      ]
    }
  }
};
