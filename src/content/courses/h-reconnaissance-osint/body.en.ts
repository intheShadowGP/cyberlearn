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
      },
      {
        "id": "sources-fiabilite",
        "title": "Cross-checking and rating reliability",
        "blocks": [
          {
            "t": "p",
            "text": "A piece of information found online is not a fact. It may be old, copied from a wrong source, or planted on purpose. The analyst separates what was **observed** (a DNS answer obtained today) from what was **read** (a page announcing that a server exists) and from what is **inferred** (the likely email address format)."
          },
          {
            "t": "p",
            "text": "Each item gets a source, a consultation date and a confidence level. Two sites reusing the same database are not two confirmations. Before attaching an address or domain to the organisation, check that it really owns it: a provider, a former owner or a namesake produce false positives, and testing a third party is outside the mandate."
          },
          {
            "t": "def",
            "term": "External attack surface",
            "text": "the set of an organisation’s elements reachable or exploitable from outside: services, domains, accounts, published information."
          },
          {"t":"p","text":"A simple scale suffices: confirmed by direct observation, likely because two independent sources agree, or to be checked. Apply it to each line before writing."},
          {"t":"p","text":"Keep a dated copy of useful pages, as their content may vanish before the debrief."}
        ]
      },
      {
        "id": "scenario-inventaire",
        "title": "Scenario: mapping a small organisation",
        "blocks": [
          {
            "t": "p",
            "text": "An association gives a written mandate for a passive inventory of its exposure, limited to its domain and public sources. No connection to discovered services is planned. The expected deliverable is not a list of everything found, but the priority points to address."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Collect public DNS records: addresses, mail servers, SPF and DMARC policies.",
              "Search certificate transparency logs to discover subdomains.",
              "Look for published documents and the metadata they contain.",
              "Check the age and ownership of each item.",
              "Classify: remove, protect, monitor."
            ]
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "dig +short MX exemple.org\ndig +short TXT exemple.org\ndig +short TXT _dmarc.exemple.org"
          },
          {
            "t": "p",
            "text": "An `old-intranet` subdomain pointing to a cancelled hosting deserves immediate action: a third party may sometimes claim the abandoned resource and publish under the organisation’s name. A list of staff names calls rather for phishing awareness."
          }
        ]
      },
      {
        "id": "ethique-personnes",
        "title": "People are not targets",
        "blocks": [
          {
            "t": "p",
            "text": "Information about individuals is **personal data**: collecting it is regulated even when it is public. Record only what serves the question asked, for example the function exposed to fraud, without building a file on private life, family or opinions."
          },
          {
            "t": "p",
            "text": "Credentials found in a leak are **never tried**: doing so would be unauthorised access. Report to the sponsor that domain accounts appear in a leak, recommend resetting them and adding a second factor, and do not copy passwords into the report."
          },
          {
            "t": "p",
            "text": "The report itself is sensitive, since it gathers in one document what an attacker would take time to assemble. Send it through a protected channel to a limited number of people, and destroy the collected data at the date set in the mandate."
          }
        ]
      },
      {
        "id": "livrable",
        "title": "Turning collection into decisions",
        "blocks": [
          {
            "t": "p",
            "text": "The sponsor does not need a hundred screenshots. They expect a short list of findings, each with what is exposed, the evidence and its date, the concrete risk, the proposed action and a likely owner. Uncertain items are presented as such, with the check to perform."
          },
          {
            "t": "example",
            "title": "A written finding",
            "blocks": [
              {
                "t": "p",
                "text": "“The subdomain boutique-test.exemple.org answers publicly and appears in a certificate issued last month. No connection was attempted. To be checked by the host: is it a test environment holding real data? If so, take it off the Internet.”"
              }
            ]
          },
          {
            "t": "p",
            "text": "Exposure reduction is tracked over time: repeat the same collection a few months later, with the same method, to measure what disappeared and what appeared. Continuous monitoring of new certificates and DNS changes avoids waiting for the next engagement to discover a forgotten service."
          },
          {"t":"p","text":"End with the limits: sources consulted, period, unverified items and what was deliberately not searched. A sponsor believing the inventory is exhaustive lowers their guard. Finally propose a simple method for the team to repeat the most useful checks themselves."},
          {"t":"p","text":"Deliver the document through an encrypted channel, to named recipients, and agree on its destruction date. An exposure inventory forgotten in a mailbox becomes itself an intelligence source for an attacker. Plan a short oral debrief so priorities are understood and assigned."},
          {"t":"p","text":"For each finding name who can act, internal or at a provider, and the desired deadline. A finding addressed to “IT” in general often goes nowhere. Agree with the sponsor on a date to review the actions taken."},
          {"t":"p","text":"Destroy collected personal data once no longer needed, on the date agreed with the sponsor."}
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
    },
      {
        "id": "cas-perimetre-osint",
        "kind": "case",
        "title": "Scoping an open source search",
        "context": [
          {
            "t": "p",
            "text": "A customer asks to assess its public exposure, employees included."
          }
        ],
        "steps": [
          "Write what is authorised and what is excluded.",
          "Say which personal data to collect and which to avoid.",
          "Set retention and destruction."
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
