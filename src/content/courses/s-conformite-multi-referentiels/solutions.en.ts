import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-conformite-multi-referentiels",
  "practice": {
    "classer-elements": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Item",
            "Nature",
            "Who is bound",
            "Evidence"
          ],
          "rows": [
            [
              "GDPR",
              "Regulation",
              "Actors within scope",
              "Documentation, inspections"
            ],
            [
              "NIS2",
              "Directive",
              "According to the transposition law",
              "According to national law"
            ],
            [
              "ISO/IEC 27001",
              "Standard",
              "Voluntary, unless externally required",
              "Certificate"
            ],
            [
              "HDS certificate",
              "Certification",
              "Hosts concerned",
              "Certificate from an accredited body"
            ],
            [
              "SecNumCloud (document)",
              "Framework",
              "Voluntary, unless externally required",
              "Framework and evaluation"
            ],
            [
              "A provider’s qualification",
              "Qualification",
              "The provider requesting it",
              "Qualification decision"
            ],
            [
              "Data Act",
              "Regulation",
              "Actors within scope",
              "Documentation, contracts"
            ],
            [
              "ISO 22301",
              "Standard",
              "Voluntary, unless externally required",
              "Certificate"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Voluntary by default: standards, the SecNumCloud framework and the qualification. HDS certification is required by French law for the hosts concerned."
        }
      ]
    },
    "contrat-cloud": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Clause",
            "Problem",
            "Proposal"
          ],
          "rows": [
            [
              "Six-month notice",
              "The customer must not have to give more than two months",
              "Maximum notice of two months"
            ],
            [
              "Retrieval for ten days",
              "At least 30 days of retrieval",
              "Retrieval period of at least 30 days"
            ],
            [
              "Exit fees of EUR 15,000",
              "Switching charges removed from 12 January 2027",
              "Framed fees until that date, then removed"
            ],
            [
              "Proprietary formats",
              "Hindrance to switching and interoperability",
              "Open, documented formats, with assistance"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Removal of fees depends on the **date** (12 January 2027): the clause must provide for the calendar. Add security guarantees for export and proof of deletion after transfer."
        }
      ]
    },
    "plan-priorise": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Text",
            "Status at 6 December 2026",
            "Priority"
          ],
          "rows": [
            [
              "GDPR",
              "Applicable",
              "1"
            ],
            [
              "Health data hosting (HDS)",
              "Required for the hosting concerned; scope to check",
              "1"
            ],
            [
              "Cyber Resilience Act (notification)",
              "Applicable since 11 September 2026",
              "2"
            ],
            [
              "NIS2",
              "French status unconfirmed",
              "3 (monitoring and anticipation)"
            ],
            [
              "AI Act",
              "Annex III high-risk postponed to 2 December 2027; qualification to do",
              "3 (qualification now)"
            ],
            [
              "Cyber Resilience Act (other obligations)",
              "From 11 December 2027",
              "4"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**First evidence**: record of processing, processing contracts, the provider’s HDS certificate, data breach procedure.",
            "**Then**: CRA notification procedure, automated SBOM, disclosure policy.",
            "**Qualification** of the AI feature to decide its risk level."
          ]
        }
      ]
    }
  }
};
