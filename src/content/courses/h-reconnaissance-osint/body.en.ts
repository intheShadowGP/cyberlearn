import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "h-reconnaissance-osint",
  "lesson": {
    "intro": "Before attacking, an adversary observes. A defence that does not know what it exposes cannot protect it. This course shows how to inventory that exposure from open sources, for an organisation that asked you in writing, or for your own with its managers’ agreement. The technique is the same on both sides; law and mandate make the difference.",
    "sections": [
      {
        "id": "cadre",
        "title": "The mandate first",
        "blocks": [
          {
            "t": "p",
            "text": "Research, even on public data, is prepared. Write down who authorises it, which domains, addresses and subsidiaries are included, what is excluded, the dates and whom to warn. Without that agreement the exercise is not a test."
          },
          {
            "t": "def",
            "term": "Rules of engagement",
            "text": "A document setting the scope, permitted techniques, hours, contacts and stop conditions."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Public does not mean free to use",
            "text": "Information about people stays protected by data protection law even when freely found. Collect only what the mission justifies, protect it and delete it at the end."
          },
          {
            "t": "p",
            "text": "An asset discovered outside scope, for instance hosting shared with a third party, is reported to the client and not touched. A discovery never widens authorisation by itself."
          }
        ]
      },
      {
        "id": "passif",
        "title": "Passive and active",
        "blocks": [
          {
            "t": "p",
            "text": "**Passive** reconnaissance consults third-party sources without sending traffic to the target: search engines, registries, certificate logs. **Active** reconnaissance queries its systems directly, for example by scanning ports."
          },
          {
            "t": "def",
            "term": "OSINT",
            "text": "Intelligence drawn from open sources, meaning accessible without bypassing any protection."
          },
          {
            "t": "p",
            "text": "The line is sometimes thin: visiting the public site is ordinary, but walking through thousands of guessed addresses is active. A simple rule: if the target can see it in its logs as exploration, it is active and needs matching approval."
          },
          {
            "t": "p",
            "text": "Note the source and date of each result. Information ages: an address seen two years ago may now belong to someone else."
          }
        ]
      },
      {
        "id": "technique",
        "title": "Names, addresses and certificates",
        "blocks": [
          {
            "t": "p",
            "text": "**DNS** says which services a domain advertises: addresses, mail servers, name servers, text records. `SPF`, `DKIM` and `DMARC` records also reveal how mail is protected."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "dig +short A example.org\ndig +short MX example.org\ndig +short TXT _dmarc.example.org\nwhois example.org     # titulaire et dates, souvent masqués",
            "caption": "Common lookups (domain reserved for examples)"
          },
          {
            "t": "p",
            "text": "Certificate authorities publish issued certificates in public **Certificate Transparency** logs. They reveal names nobody announced: test environments, old services, internal tools."
          },
          {
            "t": "def",
            "term": "Certificate Transparency",
            "text": "Public, verifiable logs of issued certificates, allowing unexpected issuance to be detected."
          },
          {
            "t": "p",
            "text": "A subdomain pointing to an abandoned service at a provider can sometimes be taken over by a third party. Such a finding deserves quick action: delete the useless record."
          }
        ]
      },
      {
        "id": "fuites",
        "title": "Documents, people and repositories",
        "blocks": [
          {
            "t": "p",
            "text": "Published documents carry **metadata**: user name, software and version, internal paths. Job adverts describe products in use. Office photos sometimes show a badge or a password on the wall."
          },
          {
            "t": "def",
            "term": "Metadata",
            "text": "Information describing a file: author, dates, software, sometimes geographic position."
          },
          {
            "t": "p",
            "text": "Public code repositories may contain keys or internal addresses. If you find a secret, **do not try it** without explicit authorisation: report it, and the right response is to revoke it."
          },
          {
            "t": "p",
            "text": "Names and email address formats help understand phishing risk. Stay at the necessary level: there is no need to profile an employee’s family to say the address format is predictable."
          }
        ]
      },
      {
        "id": "reduire",
        "title": "Verify then reduce exposure",
        "blocks": [
          {
            "t": "p",
            "text": "A result is not a fact until **cross-checked**. Cross two independent sources, state the confidence level and tell what is observed from what is inferred."
          },
          {
            "t": "table",
            "caption": "From finding to action",
            "head": [
              "Finding",
              "Action"
            ],
            "rows": [
              [
                "Forgotten subdomain",
                "Remove service and record"
              ],
              [
                "Secret in a repository",
                "Revoke, then clean"
              ],
              [
                "Metadata in documents",
                "Clean before publishing"
              ]
            ]
          },
          {
            "t": "example",
            "title": "A finding well handled",
            "blocks": [
              {
                "t": "p",
                "text": "Certificate logs reveal a staging name still online with a login page. The analyst checks it is in scope, notes date and source, warns the owner, without trying to sign in. The team shuts the service that same day."
              }
            ]
          },
          {
            "t": "p",
            "text": "Repeat the search regularly: exposure changes with every release. Watching new certificates for your domains quickly flags what appears unannounced."
          }
        ]
      },
      {
        "id": "organiser",
        "title": "Organising collection and protecting yourself",
        "blocks": [
          {
            "t": "p",
            "text": "Research without method yields an unusable pile of screenshots. Start from precise **questions**, for instance “which services are reachable under our name?”, then keep a notebook: for each answer, the source consulted, the date, what was observed and what remains to check."
          },
          {
            "t": "def",
            "term": "Exposure surface",
            "text": "Everything about an organisation that an outsider can see or reach."
          },
          {
            "t": "p",
            "text": "The collected data is itself sensitive: put together, ordinary facts draw the path of an attack. Keep it in a protected space with limited access, encrypt it if it travels and set its deletion date with the client."
          },
          {
            "t": "p",
            "text": "Also be wary of what you open. A document or link found during research may be booby-trapped, sometimes precisely for the curious. View unknown files in an isolated virtual machine and download only what is useful."
          },
          {
            "t": "p",
            "text": "Third-party indexing services give a quick view of ports and banners observed on the Internet. They are handy and passive, but their data may be old or wrong: they open a lead, never a conclusion. Also check their terms of use before typing client names into them."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Knowing when to stop",
            "text": "When further searching no longer changes the decisions to take, the inventory is sufficient: write up and propose actions."
          }
        ]
      }
    ],
    "useCases": [
      "Inventory an organisation’s exposed names and services.",
      "Assess phishing risk from public information.",
      "Spot secrets published by mistake in a repository."
    ],
    "commonMistakes": [
      "Starting without written authorisation or scope.",
      "Trying a found credential to see if it works.",
      "Collecting personal data useless to the mission.",
      "Presenting an inference as a verified fact."
    ],
    "bestPractices": [
      "Get scope signed before searching.",
      "Start passively and record sources.",
      "Cross-check before concluding.",
      "Attach an action to each finding."
    ],
    "keyPoints": [
      "The mandate sets what is permitted.",
      "Passive: no traffic to the target.",
      "Public certificates reveal forgotten names.",
      "A found secret is revoked, not tried.",
      "Reducing exposure is the goal."
    ]
  },
  "practice": [
    {
      "id": "classer",
      "kind": "guided",
      "title": "Classify actions",
      "context": [
        {
          "t": "p",
          "text": "Planned actions: consult a certificate log; scan ports; read a job advert; try a found password."
        }
      ],
      "steps": [
        "Classify each as passive, active or forbidden without mandate.",
        "Justify.",
        "Say which approval to request."
      ]
    },
    {
      "id": "recouper",
      "kind": "analysis",
      "title": "Cross-check a finding",
      "context": [
        {
          "t": "p",
          "text": "A public database says address 203.0.113.20 hosts an organisation server, from data eighteen months old."
        }
      ],
      "steps": [
        "Assess confidence.",
        "Propose two checks.",
        "Write the report sentence."
      ]
    }
  ],
  "resources": [
    {
      "title": "NIST SP 800-115 — security testing guide",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/115/final"
    },
    {
      "title": "RFC 9162 — Certificate Transparency",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9162"
    },
    {
      "title": "MITRE ATT&CK — reconnaissance (TA0043)",
      "source": "MITRE",
      "url": "https://attack.mitre.org/tactics/TA0043/"
    },
    {
      "title": "CNIL — personal data (French authority)",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/rgpd-de-quoi-parle-t-on"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
