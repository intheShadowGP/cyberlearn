import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-rgpd-ia-donnees",
  "practice": {
    "aipd-simplifiee": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Item",
            "Proposal"
          ],
          "rows": [
            [
              "Processing",
              "Possible constitution of a tuning set; inference on applications; logging; external provider (processor)"
            ],
            [
              "Legal basis",
              "Pre-contractual steps at the candidate’s request or legitimate interest depending on the phase, with clear information"
            ],
            [
              "Risks",
              "Discrimination and bias; ranking errors; sensitive data inferred; leak through the provider; lack of transparency; excessive retention"
            ],
            [
              "Measures",
              "Bias tests, representative dataset, real human oversight, right to contest, Article 28 contract, no reuse for the provider’s training, limited retention, protected logging"
            ],
            [
              "Article 22",
              "At stake if the ranking alone determines rejection; human validation must be real, with review of files and ability to contest"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Conclusion**: DPIA required (systematic evaluation of people based on automated processing); the system is also probably **high-risk** under the AI Act (employment), which adds its own requirements; consult the DPO and, if a high risk remains, the authority."
        }
      ]
    },
    "chaine-bases-legales": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Phase",
            "Roles",
            "Legal basis or approach",
            "Safeguards"
          ],
          "rows": [
            [
              "Providing the service (tickets)",
              "Vendor: processor for its customers",
              "Contract with the customer",
              "Customer’s instructions"
            ],
            [
              "Training the model on tickets",
              "Vendor: controller for this new purpose",
              "Compatibility review; legitimate interest with balancing, or customer authorization and instructions; otherwise synthetic or anonymized data",
              "Minimization, identifier filtering, objection, informing customers"
            ],
            [
              "Sending extracts to the model provider",
              "Provider: vendor’s processor",
              "Article 28 contract",
              "No reuse, processing location, sub-processors"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Point of attention: **the vendor is not free to reuse its customers’ data for its own training**: it acts on instructions as a processor, unless it has its own agreement and legal basis."
        }
      ]
    },
    "politique-prompts": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Risks**: disclosure of personal data to a third party with no contract, no control over retention and reuse, no information of individuals, uncontrolled transfers outside the Union."
          ]
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Use limited to a **list of approved tools** under contract.",
            "**Prohibition** of sensitive data and full files in non-approved tools.",
            "**Masking** of identifiers before sending when possible.",
            "Limited **retention** and access, deletion on request.",
            "**Reporting** of any incident and user training."
          ]
        },
        {
          "t": "p",
          "text": "**Evidence**: list of tools and contracts, signed policy, training log, updated record of processing, filtering tests, incident handling procedure."
        }
      ]
    }
  }
};
