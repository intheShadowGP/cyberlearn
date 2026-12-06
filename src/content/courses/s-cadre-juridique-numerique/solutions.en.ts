import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-cadre-juridique-numerique",
  "practice": {
    "classer-textes": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Document",
            "Nature",
            "Direct legal obligation?"
          ],
          "rows": [
            [
              "1. GDPR",
              "Regulation",
              "Yes"
            ],
            [
              "2. ANSSI hygiene guide",
              "Recommendation",
              "No (good practice; can help demonstrate appropriate measures)"
            ],
            [
              "3. ISO/IEC 27001",
              "Voluntary standard",
              "No, unless a contract or text requires it"
            ],
            [
              "4. NIS2 before transposition",
              "Directive",
              "Not directly: the national transposition law creates the obligations"
            ],
            [
              "5. DORA",
              "Regulation",
              "Yes, for the financial entities and providers concerned"
            ],
            [
              "6. SecNumCloud",
              "Qualification framework",
              "Not in itself; can be required by a customer, a tender or a sector rule"
            ],
            [
              "7. Authority guidelines",
              "Soft law",
              "No, but reflect the interpretation of the authority that supervises"
            ],
            [
              "8. Subcontracting agreement",
              "Contractual obligation",
              "Yes between the parties (contract regime, not law)"
            ]
          ]
        },
        {
          "t": "p",
          "text": "The main trap is a **recommendation** or **standard** presented as an obligation, and a **directive** treated as directly applicable."
        }
      ]
    },
    "lire-article-33": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Question",
            "Answer"
          ],
          "rows": [
            [
              "Purpose",
              "Notification of a personal data breach"
            ],
            [
              "Who?",
              "The controller (not the processor, who informs the controller)"
            ],
            [
              "Obligation",
              "Notify the competent supervisory authority"
            ],
            [
              "Deadline",
              "Without undue delay, where feasible within 72 hours after becoming aware"
            ],
            [
              "Exception",
              "No notification if the breach is unlikely to result in a risk to individuals"
            ],
            [
              "Evidence",
              "Documentation of every breach, with facts, effects and measures taken"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Friday evening**: the clock starts at **awareness**, weekends included; 72 hours are not working days. You therefore need an on-call rota and a ready procedure."
        },
        {
          "t": "p",
          "text": "**No notification**: document the analysis concluding there is no risk (nature of the data, encryption, extent, measures taken) with the date and the decision-maker. An undocumented decision is indefensible."
        }
      ]
    },
    "qui-est-concerne": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Organization",
            "Texts to examine",
            "Why",
            "To verify"
          ],
          "rows": [
            [
              "A. Clinic",
              "GDPR (health data, special category); NIS2 if the health sector and size fall within scope once the French law is adopted; HDS framework for hosting health data",
              "Processing of sensitive data; health sector",
              "Exact status (establishment, size); who actually hosts the data; state of NIS2 transposition"
            ],
            [
              "B. Vendor",
              "GDPR (if personal data is processed); Cyber Resilience Act for products with digital elements (software, application); AI Act if the product embeds AI; ISO/IEC 27001 if required by customers",
              "Manufacturer of digital products sold in the Union",
              "Product category under the CRA; any AI functions; application dates"
            ],
            [
              "C. Bank",
              "DORA (financial entity, ICT provider management); GDPR; NIS2 for aspects not covered according to the planned articulation",
              "Financial sector; outsourcing to a cloud provider",
              "Register of arrangements with ICT providers; any qualification of the provider"
            ]
          ]
        },
        {
          "t": "p",
          "text": "The conclusion always depends on **definitions** and **dates**: this table gives a reading list, not legal advice."
        }
      ]
    }
  }
};
