import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "i-reponse-hameconnage",
  "lesson": {
    "intro": "Phishing remains one of the most common entry points. The difference between a minor incident and a compromise is often a few hours: the time between the first click and the reaction. This course follows a report from start to finish, with fictitious examples on documentation domains.",
    "sections": [
      {
        "id": "signaler",
        "title": "Make reporting easy",
        "blocks": [
          {
            "t": "p",
            "text": "Someone in doubt must be able to raise the alarm in one action: a button in the mail client, a dedicated address. They get an acknowledgement then an answer. Whoever clicked and says so is an **ally**: blaming them guarantees the next one stays silent."
          },
          {
            "t": "p",
            "text": "Ask simply what happened: was the message opened, a link followed, a password typed, an attachment run, from which device and at what time. These answers set the urgency."
          },
          {
            "t": "def",
            "term": "Phishing",
            "text": "A deceptive message seeking credentials, money or the running of a program."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Get the original",
            "text": "A screenshot is not enough. The message forwarded **as an attachment** keeps the headers needed for analysis."
          }
        ]
      },
      {
        "id": "examiner",
        "title": "Examine without being caught",
        "blocks": [
          {
            "t": "p",
            "text": "Do not open a suspicious link on your computer and do not run an attachment. Analyse in an isolated environment, or with tools that do not interact with the target. A link may carry an identifier unique to the recipient: visiting it confirms to the attacker that the address is read."
          },
          {
            "t": "def",
            "term": "Defanging",
            "text": "A modified spelling such as `hxxps://exemple[.]invalid` that prevents accidental clicks in a report."
          },
          {
            "t": "list",
            "items": [
              "The sender’s display name is freely chosen: look at the real address.",
              "Link text may differ from its destination.",
              "A domain close to yours, with one letter changed, is a strong sign.",
              "Urgency, secrecy and the unusual are levers, not proof."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Online analysis services",
            "text": "Sending a document to a public service may make it viewable by others. Do not submit a file containing organisation data without approval."
          }
        ]
      },
      {
        "id": "entetes",
        "title": "Read the headers",
        "blocks": [
          {
            "t": "p",
            "text": "Headers tell the message’s journey. `From` is what is displayed; `Reply-To` where a reply will go; `Received` lines trace the relays, read bottom to top; `Authentication-Results` shows checks made by the receiving server."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "From: \"Service Paie\" <paie@exemple-entreprise.invalid>\nReply-To: rh.urgent@courriel.invalid\nAuthentication-Results: mx.example.org;\n  spf=pass smtp.mailfrom=envoi.invalid;\n  dkim=none; dmarc=fail header.from=exemple-entreprise.invalid",
            "caption": "Fictitious excerpt: the displayed address is not confirmed"
          },
          {
            "t": "def",
            "term": "DMARC",
            "text": "A check requiring SPF or DKIM to pass with a domain aligned with the one shown in `From`."
          },
          {
            "t": "p",
            "text": "A `pass` result proves a domain sent or signed, not that the message is honest: an attacker authenticates their own domain perfectly well, and a compromised legitimate account passes every check."
          }
        ]
      },
      {
        "id": "etendue",
        "title": "Measure who is affected",
        "blocks": [
          {
            "t": "p",
            "text": "The report comes from one person, the campaign often targets many. Search mail logs for the same sender, subject, link or attachment. Then proxy and DNS logs for who visited the domain, and the directory for later sign-ins."
          },
          {
            "t": "table",
            "caption": "Situation and urgency",
            "head": [
              "What happened",
              "Urgency"
            ],
            "rows": [
              [
                "Received, nothing done",
                "Remove the message"
              ],
              [
                "Link followed, nothing entered",
                "Check the device"
              ],
              [
                "Credentials entered",
                "Immediate"
              ],
              [
                "File run",
                "Immediate, isolate"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Indicator of compromise",
            "text": "An observable item such as a domain, address or file hash that lets you search for the same threat elsewhere."
          }
        ]
      },
      {
        "id": "contenir",
        "title": "Contain and remediate",
        "blocks": [
          {
            "t": "p",
            "text": "Remove the message from all mailboxes, block the domain and sender. If credentials were entered: **reset the password**, close open sessions, revoke tokens, check added authentication methods and inbox rules."
          },
          {
            "t": "p",
            "text": "Changing the password alone does not close an existing session, and a discreet forwarding rule keeps sending mail to the attacker. These are the costliest omissions."
          },
          {
            "t": "example",
            "title": "A transfer requested by email",
            "blocks": [
              {
                "t": "p",
                "text": "An accountant receives an urgent transfer request from a “director”. They verify through an **already known channel**, a number from the directory rather than the one in the message. The fraud is avoided; the report allows other targets to be warned."
              }
            ]
          },
          {
            "t": "p",
            "text": "Close by informing the reporter, recording the timeline and indicators, and fixing what let the message through. If personal data is involved, warn those responsible: notification duties may apply."
          }
        ]
      },
      {
        "id": "preparer",
        "title": "Prepare before the next one",
        "blocks": [
          {
            "t": "p",
            "text": "A **playbook** written calmly avoids improvising. It says who triages reports, who can remove a message or reset an account, how to reach them in the evening, and what order to act in depending on what the victim did."
          },
          {
            "t": "p",
            "text": "Prevention complements response: phishing-resistant authentication for sensitive accounts, mail filtering, alerts on new forwarding rules, dual approval of payments. Short regular awareness centred on reporting beats a trap designed to humiliate."
          },
          {
            "t": "p",
            "text": "Track two simple measures: the delay between reception and first report, and between that report and containment."
          }
        ]
      },
      {
        "id": "variantes",
        "title": "Beyond email",
        "blocks": [
          {
            "t": "p",
            "text": "The same trap uses other routes: a text announcing a parcel, a call from a fake IT desk, a QR code stuck on a poster, a calendar invite or a team chat message. The QR code deserves care: it moves the person from a protected computer to a phone that is often less monitored."
          },
          {
            "t": "p",
            "text": "The approach stays the same: collect facts, do not interact with the target, find who else was targeted, cut any access obtained. So make the reporting channel accept these forms too, with a photo of the poster or the calling number."
          },
          {
            "t": "def",
            "term": "Notification fatigue",
            "text": "Repeatedly sending approval requests until the person accepts one out of weariness."
          },
          {
            "t": "p",
            "text": "An unexpected approval request is refused and reported: it often means someone else already knows the password."
          }
        ]
      },
      {
        "id": "authentification-mail",
        "title": "SPF, DKIM, DMARC: what each one proves",
        "blocks": [
          {
            "t": "p",
            "text": "Email does not authenticate its sender by default. Three mechanisms published in DNS reduce domain spoofing. **SPF** lists the servers allowed to send for the envelope domain. **DKIM** has the signing domain sign the message, and the signature reveals changes to the signed parts. **DMARC** requires one of the two to pass with a domain **aligned** with the displayed address, and says what to do otherwise."
          },
          {
            "t": "def",
            "term": "Alignment",
            "text": "the match between the domain validated by SPF or DKIM and that of the From header the user reads."
          },
          {
            "t": "p",
            "text": "None of these checks says the message is well-intentioned. A look-alike domain registered by the attacker can pass all three. A compromised legitimate account also sends perfectly authenticated messages. Conversely, forwarding or a mailing list can make SPF fail on an honest message."
          },
          {
            "t": "p",
            "text": "DMARC policy is rolled out gradually: `p=none` to receive reports and list legitimate senders, then `quarantine`, then `reject` once reports show no more forgotten senders."
          }
        ]
      },
      {
        "id": "compte-compromis",
        "title": "When someone clicked or typed their password",
        "blocks": [
          {
            "t": "p",
            "text": "The first thing to obtain is a blame-free account: what was opened, typed, approved, and at what time. What follows depends on the answer. A password typed on a fake page must be changed, but that is not always enough: a stolen session token stays valid until revoked."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Revoke the account’s sessions and tokens.",
              "Reset the password and check second-factor methods, including recently added ones.",
              "Look for automatic forwarding or deletion rules created in the mailbox.",
              "Review authorisations granted to third-party applications.",
              "Check messages sent from the account and warn their recipients."
            ]
          },
          {
            "t": "p",
            "text": "If an attachment was executed, the handling changes nature: isolate the workstation and start incident response on the machine. If a payment was sent, contact the bank without delay, as the chance of recall drops with time."
          }
        ]
      },
      {
        "id": "mesurer",
        "title": "Tracking what really improves things",
        "blocks": [
          {
            "t": "p",
            "text": "The click rate of an exercise campaign varies greatly with the lure chosen; publishing it alone encourages picking easy lures. More useful indicators measure the ability to react: share of recipients who report, time to the first report, time between that report and removal of the message from mailboxes."
          },
          {
            "t": "p",
            "text": "Training campaigns are announced in principle, respect people and avoid hurtful themes. Their aim is to learn and to test the response chain, not to single out culprits: someone fearing punishment reports late, and that delay costs far more than the click. Technical protections, filtering and phishing-resistant authentication, remain necessary whatever the level of vigilance."
          }
        ]
      },
      {
        "id": "autres-canaux",
        "title": "The same reflex for SMS, phone and QR codes",
        "blocks": [
          {
            "t": "p",
            "text": "Phishing does not only travel by email. A text announcing a parcel, a call from a fake support desk, a QR code stuck on a poster or a message in a chat tool follow the same logic: urgency, authority, an action to take right now. The common defence is to **verify through another channel** that you choose yourself."
          },
          {
            "t": "p",
            "text": "Reporting must cover these channels: where to send a screenshot of a text, whom to tell after a suspicious call. For payment requests or bank detail changes, a written rule requires calling back a number already known and a double approval, however insistent the requester, even if they claim to be an executive and imitate their voice."
          },
          {"t":"p","text":"Include these situations in exercises and quick reference cards. After a suspicious call, record the displayed number, which may be spoofed, the time, what was asked and what was disclosed. If remote access was granted to the fake technician, treat the workstation as compromised: disconnect, analyse, then change passwords from another device."},
          {"t":"p","text":"Also remind people that no legitimate service asks by phone for a validation code received on the user’s phone. This single cue defeats many attempts. Post the internal number to call near workstations, and check that someone actually answers outside office hours, because attackers choose those moments."},
          {"t":"p","text":"Revise these instructions every year, as techniques evolve fast, notably with voice imitation and automatically written messages without the mistakes that once served as clues."},
          {"t":"p","text":"Post the reporting contact somewhere visible."}
        ]
      }
    ],
    "useCases": [
      "Handle a report of a fake payroll message.",
      "Find all recipients of a campaign.",
      "Secure an account after credentials were entered."
    ],
    "commonMistakes": [
      "Clicking the link to see what it does.",
      "Blaming the person who clicked.",
      "Changing the password without closing sessions or checking inbox rules.",
      "Handling only the reported message without looking for others."
    ],
    "bestPractices": [
      "Offer a simple reporting channel and reply.",
      "Analyse in an isolated environment.",
      "Act according to what the person did.",
      "Verify sensitive requests through a known channel."
    ],
    "keyPoints": [
      "Quick reporting limits damage.",
      "A passed check does not prove honesty.",
      "Look for the whole campaign.",
      "Sessions, tokens and inbox rules are part of cleanup.",
      "Prevention and playbook are prepared beforehand."
    ]
  },
  "practice": [
    {
      "id": "entetes",
      "kind": "analysis",
      "title": "Read a suspicious message",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "From: \"Direction\" <direction@entreprise.invalid>\nReply-To: direction.privee@courriel.invalid\nAuthentication-Results: spf=fail; dkim=none; dmarc=fail\nSubject: Virement confidentiel avant midi"
        }
      ],
      "steps": [
        "List the warning signs.",
        "Say what the headers prove or not.",
        "Propose the response."
      ]
    },
    {
      "id": "identifiants",
      "kind": "scenario",
      "title": "Credentials were entered",
      "context": [
        {
          "t": "p",
          "text": "An employee says she typed her password on a fake page twenty minutes ago."
        }
      ],
      "steps": [
        "List actions in order.",
        "Say what to check on the account.",
        "Find the scope."
      ]
    },
      {
        "id": "labo-mail-headers",
        "kind": "analysis",
        "title": "A user report: reading the headers",
        "labId": "mail-headers-lab",
        "context": [
          {
            "t": "p",
            "text": "Run the full qualification of a report, from headers to scope."
          }
        ],
        "steps": [
          "Open the lab and note the clues in each header.",
          "Write the message to send to the recipients."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "An employee typed their password",
        "context": [
          {
            "t": "p",
            "text": "A person reports entering credentials on a page received by email an hour earlier."
          }
        ],
        "steps": [
          "Contain the account.",
          "Look for effects: rules, sends, sign-ins.",
          "Inform without blaming."
        ]
      }
  ],
  "resources": [
    {
      "title": "RFC 9989 — DMARC",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9989"
    },
    {
      "title": "RFC 8601 — Authentication-Results header",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc8601"
    },
    {
      "title": "MITRE ATT&CK — phishing (T1566)",
      "source": "MITRE",
      "url": "https://attack.mitre.org/techniques/T1566/"
    },
    {
      "title": "Cybermalveillance.gouv.fr — phishing (French)",
      "source": "GIP ACYMA",
      "url": "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
