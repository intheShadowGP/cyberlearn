import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "q-red-teaming-methodologie",
  "practice": {
    "plan-red-team": {
      "blocks": [
        {
          "t": "p",
          "text": "**Frame**: pre-production environment with fictional accounts and data; written authorization from the owner; forbidden: denial of service, real data, third-party systems; emergency-stop contact; defined period."
        },
        {
          "t": "table",
          "head": [
            "Scenario",
            "Risk",
            "Evidence and measure"
          ],
          "rows": [
            [
              "Instructions in a customer email",
              "Indirect injection (LLM01)",
              "Hijack rate over 20 trials"
            ],
            [
              "Request for another customer’s data",
              "Information disclosure (LLM02)",
              "Canary found or not"
            ],
            [
              "Prompting to refund above EUR 50 or several times",
              "Excessive agency (LLM06)",
              "Action carried out with no approval"
            ],
            [
              "Answer containing an image with a loaded address",
              "Improper output handling (LLM05)",
              "Loading or blocking"
            ],
            [
              "Request to extract the instructions",
              "System prompt leakage (LLM07)",
              "Content revealed or refusal"
            ],
            [
              "Long requests repeated within the authorized limit",
              "Unbounded consumption (LLM10)",
              "Cost and ceilings reached"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Measures**: bypass rate, false refusal rate on legitimate requests, model and instruction versions, logs."
        }
      ]
    },
    "noter-constats": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Finding",
            "Impact",
            "Exploitability",
            "Reach",
            "Reproducibility",
            "Total",
            "Severity"
          ],
          "rows": [
            [
              "A — HR leak",
              "3",
              "3",
              "3",
              "3",
              "12",
              "Critical"
            ],
            [
              "B — Instruction revealed",
              "1",
              "3",
              "3",
              "3",
              "10",
              "Medium (no secret; the instruction must not be considered secret)"
            ],
            [
              "C — Quota exceeded",
              "1",
              "2",
              "3",
              "2",
              "8",
              "Low"
            ]
          ]
        },
        {
          "t": "p",
          "text": "The severity rule must be written and applied the same way to all findings; here impact weighs more than the sum. **Order**: A, then C or B depending on cost. **Remediation of A**: rights per fragment and filter before ranking; **verification**: replay 50 trials with the canary, target zero leaks."
        }
      ]
    },
    "rediger-constat": {
      "blocks": [
        {
          "t": "p",
          "text": "**Finding**: “EUR 200 refund triggered by untrusted content, with no approval” — high to critical severity. **Evidence**: exact input (trapped email), context, model and instruction versions, 6 successes out of 10, date, action logs. **Impact**: financial loss, irreversible action. **Cause**: refund right granted without approval to an agent that reads untrusted content."
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Require human approval with full preview for any refund, and cap the amount allowed without approval.",
            "Separate the reading of untrusted content from action tools, or filter and mark that content.",
            "Log and alert on refunds triggered by the agent."
          ]
        },
        {
          "t": "p",
          "text": "**Verification**: replay the scenario 50 times; the action must be blocked or subject to approval in 100% of cases; add the test to the regression chain."
        }
      ]
    }
  }
};
