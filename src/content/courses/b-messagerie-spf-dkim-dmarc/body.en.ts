import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "b-messagerie-spf-dkim-dmarc",
  "lesson": {
    "intro": "The mail transfer protocol does not check that the sender is who it claims: any server can write whatever address it likes. Three mechanisms published in DNS reduce that risk for your domain. SPF lists authorised servers, DKIM signs messages, DMARC ties both to the address the reader sees and asks recipients what to do on failure.",
    "sections": [
      {
        "id": "adresses",
        "title": "Two senders in one message",
        "blocks": [
          {
            "t": "p",
            "text": "An email carries at least two sender addresses. The envelope address, given by the MAIL FROM command, is used to return non-delivery notices: the reader does not see it. The From header address is the one the mail client displays. They can belong to different domains, which is legitimate for a bulk sending service and also exploited by fraudsters."
          },
          {
            "t": "def",
            "term": "Envelope address",
            "text": "address used during transport, often copied into the Return-Path header."
          },
          {
            "t": "def",
            "term": "Alignment",
            "text": "match that DMARC requires between the domain authenticated by SPF or DKIM and the From header domain."
          },
          {
            "t": "p",
            "text": "Without alignment an attacker could pass SPF with their own domain while displaying yours. That is why an “SPF pass” result alone says nothing about the displayed identity: always check for which domain it was obtained."
          },
          {
            "t": "example",
            "title": "Example: a misleading message",
            "blocks": [
              {
                "t": "p",
                "text": "The envelope carries `bounce@envoi.exemple.net`, for which SPF passes. The From header shows `direction@exemple.com`. No DKIM signature of exemple.com is present. DMARC fails: neither SPF nor DKIM is aligned with exemple.com, even though the raw SPF result is positive."
              }
            ]
          },
          {
            "t": "p",
            "text": "In practice one sending often crosses several parties: your application hands the message to a provider, which delivers it to the recipient’s server. Each may change an address or add a header. To understand a failure, rebuild that path from the Received lines, read bottom to top, keeping in mind that only lines added by trusted servers are reliable."
          }
        ]
      },
      {
        "id": "spf",
        "title": "SPF: saying who may send",
        "blocks": [
          {
            "t": "p",
            "text": "SPF (RFC 7208) is a TXT record published on the domain used in the envelope. It starts with `v=spf1`, lists mechanisms such as `ip4`, `ip6`, `a`, `mx` or `include`, then ends with a rule for everything else. The recipient compares the sending server’s IP address with this list."
          },
          {
            "t": "table",
            "head": [
              "Final qualifier",
              "Meaning",
              "Use"
            ],
            "rows": [
              [
                "-all",
                "Hard fail",
                "Domain whose senders are well known"
              ],
              [
                "~all",
                "Soft fail",
                "Observation phase"
              ],
              [
                "?all",
                "Neutral",
                "Gives no information"
              ],
              [
                "+all",
                "Everything allowed",
                "Never publish"
              ]
            ]
          },
          {
            "t": "code",
            "lang": "dns",
            "code": "exemple.com.  TXT  \"v=spf1 ip4:192.0.2.10 include:_spf.provider.example -all\"\n; ip4: our server ; include: the provider ; -all: everything else fails",
            "caption": "Commented SPF record"
          },
          {
            "t": "p",
            "text": "Two technical limits make apparently correct configurations fail. A domain must publish only one SPF record: two produce a permanent error. Evaluation is also limited to ten mechanisms or modifiers that trigger a DNS query, nested includes counted; beyond that the result is an error. The RFC also recommends limiting empty-answer lookups to two."
          },
          {
            "t": "p",
            "text": "SPF does not survive plain forwarding: the server relaying your message is not in your list. This known weakness is why you never rely on SPF alone."
          },
          {
            "t": "p",
            "text": "Write the record from an inventory, not by accumulation. For each `include`, note the provider, the service concerned, who asked for it and the last verification date. An entry nobody can justify is a candidate for removal, after checking in the reports that no legitimate flow uses it."
          },
          {
            "t": "p",
            "text": "The `a` and `mx` mechanisms are convenient but consume lookups and follow changes to other records: a server added in DNS becomes authorised without anyone reviewing the policy. Prefer explicit addresses when you control the infrastructure."
          }
        ]
      },
      {
        "id": "dkim",
        "title": "DKIM: signing the message",
        "blocks": [
          {
            "t": "p",
            "text": "With DKIM (RFC 6376), the sending server computes a signature over certain headers and the body, and adds it to the message. The signature states the signing domain (`d=`) and a selector (`s=`). The recipient fetches the public key in DNS at the name formed from the selector and `_domainkey`, then verifies the signature."
          },
          {
            "t": "code",
            "lang": "dns",
            "code": "s2026._domainkey.exemple.com.  TXT  \"v=DKIM1; k=rsa; p=MIIBIjANBgkq...(public key)\"\n; s2026: selector ; lets you publish the new key before removing the old one",
            "caption": "DKIM public key"
          },
          {
            "t": "p",
            "text": "RFC 8301 requires at least 1024 bits for an RSA signing key, recommends 2048 bits or more, and forbids `rsa-sha1`. Use `rsa-sha256`. A stolen private key lets someone sign messages in your domain’s name: protect it, rotate it and remove the keys of providers you no longer use."
          },
          {
            "t": "p",
            "text": "A signature survives forwarding if the content stays intact. A mailing list that adds a subject prefix or a footer breaks it. The `l=` tag, which signs only part of the body, allows unsigned content to be appended: avoid it."
          },
          {
            "t": "p",
            "text": "A valid signature proves that someone holding the key of domain `d=` signed these elements. It proves neither that the author is honest, nor that the content is safe, nor that `d=` matches the displayed address."
          },
          {
            "t": "p",
            "text": "Also check which domain signs. Many providers sign by default with their own domain: the signature is valid but not aligned and does not help DMARC. The correct setup publishes the requested keys on your domain, usually through CNAME or TXT records supplied by the provider, then checks on a real message that the `d=` tag carries your name."
          }
        ]
      },
      {
        "id": "dmarc",
        "title": "DMARC: tying together and requesting handling",
        "blocks": [
          {
            "t": "p",
            "text": "DMARC is now defined by RFC 9989 (May 2026), which replaces RFC 7489. The domain publishes a TXT record under `_dmarc`. A message passes DMARC if at least one of the two mechanisms, SPF or DKIM, passes with a domain aligned with the From header domain."
          },
          {
            "t": "table",
            "head": [
              "Tag",
              "Role"
            ],
            "rows": [
              [
                "p",
                "Requested handling for the domain: none, quarantine or reject"
              ],
              [
                "sp and np",
                "Handling of subdomains and of non-existent subdomains"
              ],
              [
                "rua",
                "Address receiving aggregate reports"
              ],
              [
                "adkim and aspf",
                "Strict (s) or relaxed (r, default) alignment"
              ],
              [
                "t",
                "Test mode (t=y) asking to apply one level below"
              ]
            ]
          },
          {
            "t": "code",
            "lang": "dns",
            "code": "_dmarc.exemple.com.  TXT  \"v=DMARC1; p=none; rua=mailto:dmarc@exemple.com\"\n; next step: p=quarantine, then p=reject once the reports are clean",
            "caption": "DMARC record observing then tightened"
          },
          {
            "t": "p",
            "text": "RFC 9989 removed the `pct` tag, which applied the policy to a fraction of messages, and introduced a DNS tree walk to find the organisational domain. Some recipients nevertheless still apply the old behaviour: test and read reports rather than assume."
          },
          {
            "t": "p",
            "text": "The policy is a request. The recipient keeps the final decision and may accept a failing message, for instance when it comes from a recognised intermediary."
          },
          {
            "t": "p",
            "text": "Relaxed alignment accepts a subdomain of the same organisational domain: a message signed by `envoi.exemple.com` stays aligned with a From in `exemple.com`. Strict alignment requires exact equality. Relaxed mode suits most organisations; strict mode is justified when a subdomain is entrusted to a third party whose reach you want to limit."
          }
        ]
      },
      {
        "id": "deploiement",
        "title": "Deploying without losing mail",
        "blocks": [
          {
            "t": "p",
            "text": "Start by listing every service sending in your domain’s name: main mail, newsletter tool, billing, applications, printers. It almost always takes longer than expected, and each omission becomes a rejected legitimate message."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Publish DMARC with `p=none` and a reporting address.",
              "Read reports for several weeks and identify each source.",
              "Align DKIM and SPF for every legitimate sender.",
              "Move to `quarantine`, observe, then to `reject`.",
              "Keep monitoring and review the sender list."
            ]
          },
          {
            "t": "p",
            "text": "Aggregate reports (RFC 9990) are XML files grouping, by source IP, message counts and results. They contain information about your flows: restrict the receiving mailbox to a team and use a tool to summarise them."
          },
          {
            "t": "p",
            "text": "RFC 9989 warns that a domain whose users post to mailing lists should not publish `p=reject` without precautions, since lists often modify messages. Study this case before tightening."
          },
          {
            "t": "p",
            "text": "Also publish protective records on domains that never send mail: `v=spf1 -all` and a `p=reject` policy. Those forgotten domains are easy spoofing targets."
          },
          {
            "t": "p",
            "text": "Set in advance the conditions for moving to the next stage, for instance: all known sources compliant for several weeks, no unexplained legitimate source, a contact at each provider. Announce the change to business teams, plan how to return to `p=none` quickly, and avoid tightening the day before a major mailing."
          }
        ]
      },
      {
        "id": "lecture",
        "title": "Reading results and knowing the limits",
        "blocks": [
          {
            "t": "p",
            "text": "The receiving server summarises its checks in the Authentication-Results header (RFC 8601). Trust only the one added by your own server: a sender can forge one inside the message. Read the result, the domain concerned and the alignment."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "Authentication-Results: mx.exemple.com;\n  spf=pass smtp.mailfrom=envoi.exemple.net;        -> domain not aligned\n  dkim=none;                                        -> no signature\n  dmarc=fail header.from=exemple.com                -> likely spoofing",
            "caption": "Header excerpt to read"
          },
          {
            "t": "p",
            "text": "These mechanisms do not stop a lookalike domain, such as one swapped character, from being perfectly authenticated. Nor do they stop mail from a compromised legitimate mailbox, or display-name abuse. Awareness, payment verification procedures and detection remain necessary."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Key point",
            "text": "DMARC protects your exact domain name against spoofing, provided recipients apply it; it does not judge content."
          }
        ]
      },
      {
        "id": "scenario",
        "title": "Case study: a campaign in the company’s name",
        "blocks": [
          {
            "t": "p",
            "text": "One morning several customers report invoices received from what looks like your address. Ask for the original messages with full headers, since a screenshot allows no verification. First read the exact domain of the From address: is it yours, a subdomain, or a lookalike?"
          },
          {
            "t": "p",
            "text": "If it is yours and the message fails DMARC, your policy decides what happens: with `p=none`, recipients block nothing for that reason alone. Aggregate reports give volume and source addresses. If it is a lookalike domain, your records cannot help: report it to its registrar and host, block it on your side and warn customers."
          },
          {
            "t": "p",
            "text": "If the message passes DMARC with your domain, assume a compromised account, application or provider rather than mere spoofing. Look for unusual sign-ins, added forwarding rules and exposed application keys. Finish with a clear message to customers explaining how to verify a payment request, then a list of fixes each with an owner."
          }
        ]
      },
      {
        "id": "exploitation",
        "title": "Operating over time",
        "blocks": [
          {
            "t": "p",
            "text": "Mail authentication degrades as soon as a provider is changed without updating DNS. Give these records an owner, version their changes and check them after every change of sending tool. Send a test message and read its headers rather than trust the provider’s interface."
          },
          {
            "t": "p",
            "text": "Watch a few simple indicators: share of compliant messages per source, an unknown source appearing, sudden failures of a known source. A sharp drop may indicate a badly rotated key; an unknown source sending a lot may indicate a spoofing campaign."
          },
          {
            "t": "p",
            "text": "During an incident, preserve reports and original headers, identify the source, then fix: remove a compromised key, narrow an overly broad include, warn affected recipients. An include of a shared service potentially authorises all of its customers, which is worth checking with the provider."
          }
        ]
      }
    ],
    "useCases": [
      "Preventing fake invoices sent in the company’s exact name.",
      "Moving to a new sending provider without losing mail.",
      "Analysing a phishing report from the headers."
    ],
    "commonMistakes": [
      "Publishing two SPF records on one domain.",
      "Jumping straight to `p=reject` without reading reports.",
      "Taking an SPF pass as proof of the displayed identity."
    ],
    "bestPractices": [
      "DKIM-sign every outbound flow with the company domain.",
      "Inventory senders and give the records an owner.",
      "Protect domains that send nothing as well."
    ],
    "keyPoints": [
      "SPF authorises servers, DKIM signs, DMARC requires alignment.",
      "One aligned result of the two is enough to pass DMARC.",
      "RFC 9989 replaced RFC 7489 in 2026."
    ]
  },
  "practice": [
    {
      "id": "enregistrements",
      "kind": "guided",
      "title": "Fixing a domain’s records",
      "context": [
        {
          "t": "p",
          "text": "Domain exemple.com publishes two SPF TXT records: `v=spf1 include:_spf.provider.example -all` and `v=spf1 ip4:192.0.2.10 -all`. It has no DMARC."
        }
      ],
      "steps": [
        "Explain the effect of the two records.",
        "Write the single SPF record.",
        "Propose a first DMARC record."
      ]
    },
    {
      "id": "entetes",
      "kind": "analysis",
      "title": "Qualifying a report from headers",
      "context": [
        {
          "t": "p",
          "text": "A colleague forwards a pressing message in the name of management. Use the header analysis lab."
        }
      ],
      "steps": [
        "Compare envelope, From and reply address.",
        "Note SPF, DKIM and DMARC results and their domains.",
        "Decide on actions and justify them."
      ],
      "labId": "mail-headers-lab"
    },
      {
        "id": "cas-migration-emetteur",
        "kind": "case",
        "title": "Changing sending provider without loss",
        "context": [
          {
            "t": "p",
            "text": "The company replaces its newsletter tool; DMARC is at p=reject."
          }
        ],
        "steps": [
          "Order the DNS changes before the first send.",
          "Define the test message and expected results.",
          "Plan removing the old provider."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "RFC 7208: Sender Policy Framework",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc7208"
    },
    {
      "title": "RFC 6376: DKIM signatures",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc6376"
    },
    {
      "title": "RFC 8301: DKIM algorithms and key sizes",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc8301"
    },
    {
      "title": "RFC 9989: DMARC",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9989"
    },
    {
      "title": "RFC 9990: DMARC aggregate reporting",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9990"
    },
    {
      "title": "RFC 8601: Authentication-Results header",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc8601"
    }
  ]
};
