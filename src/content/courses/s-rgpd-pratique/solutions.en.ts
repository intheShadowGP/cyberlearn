import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-rgpd-pratique",
  "practice": {
    "registre-traitement": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Field",
            "Proposal"
          ],
          "rows": [
            [
              "Purpose",
              "Managing applications and recruitment"
            ],
            [
              "Legal basis",
              "Pre-contractual steps at the person’s request (contract); legitimate interests for the talent pool, with clear information"
            ],
            [
              "Data subjects",
              "Candidates"
            ],
            [
              "Data",
              "Identity, contact details, career, recruiters’ evaluations"
            ],
            [
              "Recipients",
              "Recruiters, tool vendor"
            ],
            [
              "Retention",
              "Defined in advance; beyond the procedure, limited retention offered to the candidate"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Processor**: the tool vendor; an **Article 28 contract** is needed specifying instructions, security, sub-processors and end of service."
        },
        {
          "t": "p",
          "text": "**“Just in case” retention**: it is not a defined period. Set a precise period, inform the candidate and let them object or request deletion; in practice, a short period after the end of the process, or explicit agreement for a longer talent pool."
        }
      ]
    },
    "violation-portable": {
      "blocks": [
        {
          "t": "p",
          "text": "**Qualification**: **confidentiality** breach (unauthorized access possible and confirmed in the logs)."
        },
        {
          "t": "p",
          "text": "**Risk**: identification and contact data, a significant number of people, access by unknown third parties, hence exposure to phishing and impersonation. A risk to individuals exists: **notification to the authority** within 72 hours of awareness (Monday morning). Depending on the risk assessment (severity of consequences), **informing individuals** should be considered, at least with advice on caution."
        },
        {
          "t": "list",
          "items": [
            "Close public access, preserve the logs, identify the period and accesses.",
            "Inform the DPO and management; record the timestamp of awareness.",
            "Document the breach (facts, effects, measures) in the breach register.",
            "Fix the cause (default configuration, access review) and plan a lessons-learned review."
          ]
        }
      ]
    },
    "choisir-base-legale": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Processing",
            "Legal basis",
            "Justification"
          ],
          "rows": [
            [
              "(a) Invoices",
              "Legal obligation",
              "The law requires accounting documents to be kept for a set period"
            ],
            [
              "(b) Newsletter",
              "Consent (or legitimate interest depending on the prospecting context)",
              "Optional processing; the person must be free to choose"
            ],
            [
              "(c) Security logging",
              "Legitimate interests (sometimes legal obligation depending on sector)",
              "Network security; documented balancing with individuals’ rights"
            ]
          ]
        },
        {
          "t": "p",
          "text": "For (b), consent is valid if it is **freely given** (not tied to an unrelated service), **specific**, **informed**, **unambiguous** (positive action, no pre-ticked box) and **as easy to withdraw** as to give. The organization must be able to **prove** it was obtained."
        }
      ]
    }
  }
};
