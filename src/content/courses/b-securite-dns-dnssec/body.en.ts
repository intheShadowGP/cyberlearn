import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "b-securite-dns-dnssec",
  "lesson": {
    "intro": "Almost every connection starts with a question to DNS: which address matches this name? Whoever can forge the answer, observe it or take control of the name holds considerable power. This course separates threats and protections: data authenticity with DNSSEC, transport confidentiality with encrypted DNS, server hardening, protection of the domain itself and abuse detection.",
    "sections": [
      {
        "id": "architecture",
        "title": "Who answers what",
        "blocks": [
          {
            "t": "p",
            "text": "A host usually queries a recursive resolver, provided by the company, the access provider or a public service. That resolver finds the answer on its behalf: it asks the root, then the top-level domain servers, then the server authoritative for the requested zone. It caches the answer for the announced duration, called TTL."
          },
          {
            "t": "def",
            "term": "Recursive resolver",
            "text": "server that performs the full lookup on behalf of a client and caches answers."
          },
          {
            "t": "def",
            "term": "Authoritative server",
            "text": "server holding the official data of a zone."
          },
          {
            "t": "p",
            "text": "The two roles should be separated. A server that is authoritative for your zones and also resolves queries for the whole Internet multiplies the risks: cache poisoning, load and attack amplification."
          },
          {
            "t": "table",
            "head": [
              "Threat",
              "What it targets",
              "Main protection"
            ],
            "rows": [
              [
                "Forged answer or poisoned cache",
                "Data integrity",
                "DNSSEC and up-to-date resolvers"
              ],
              [
                "Observing queries",
                "Confidentiality",
                "Encrypted DNS"
              ],
              [
                "Domain takeover",
                "Management of the name",
                "Protected accounts at the registrar"
              ],
              [
                "Server overload",
                "Availability",
                "Several servers, anycast, rate limiting"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Caching explains much behaviour that puzzles diagnosis. After a change, some resolvers keep the old value until the TTL expires while others already see the new one. Before a migration lower the TTL early enough, then raise it once the change has settled. Remember too that the non-existence of a name can itself be cached: a query made too early may keep failing after the record is created."
          },
          {
            "t": "p",
            "text": "To locate a failure, query separately the usual resolver, another resolver and the authoritative server directly. If the authority answers correctly and the resolver does not, look at caching, validation or filtering. If the authority itself answers badly, the problem is in the zone."
          }
        ]
      },
      {
        "id": "dnssec",
        "title": "DNSSEC: signing answers",
        "blocks": [
          {
            "t": "p",
            "text": "DNSSEC, described by RFCs 4033 to 4035, adds signatures to DNS data. A validating resolver checks that the answer really comes from the zone and was not altered on the way. It encrypts nothing: queries and answers remain readable."
          },
          {
            "t": "table",
            "head": [
              "Record",
              "Role"
            ],
            "rows": [
              [
                "DNSKEY",
                "Public keys of the zone"
              ],
              [
                "RRSIG",
                "Signature of a record set"
              ],
              [
                "DS",
                "Digest of the child zone key, published in the parent zone"
              ],
              [
                "NSEC and NSEC3",
                "Proof that a name or type does not exist"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Trust rises from child to parent: the parent publishes a DS record designating the child’s key, and so on up to the root, whose key is the trust anchor configured in resolvers. If the published DS no longer matches the zone keys, validating resolvers reject the answers and the domain becomes unreachable for them."
          },
          {
            "t": "p",
            "text": "Two keys are often used: a key signing key (KSK), designated by the DS, and a zone signing key (ZSK), renewed more often. Signatures expire: a server that stops re-signing eventually makes the zone invalid. Monitoring expiry dates is therefore essential."
          },
          {
            "t": "p",
            "text": "Proof of non-existence deserves attention. Without it an attacker could answer “this name does not exist” for a very real service. NSEC links existing names together and allows enumerating them; NSEC3 publishes hashes instead of names, which makes enumeration less direct without making it impossible for guessable names. Never put sensitive information in a published host name."
          },
          {
            "t": "p",
            "text": "A validating resolver protects the clients that trust it, provided the link between them is itself safe. On an uncontrolled network an intermediary can forge a response carrying the validation flag. This is one more reason to combine validation and encrypted transport."
          }
        ]
      },
      {
        "id": "exploiter",
        "title": "Operating DNSSEC without risking an outage",
        "blocks": [
          {
            "t": "p",
            "text": "Algorithm choice evolves. Since RFC 9904 the reference for requirements is the IANA DNSSEC algorithm registry, and RFC 9905 deprecates SHA-1 based signatures. Consult the registry when deploying rather than a copied table."
          },
          {
            "t": "p",
            "text": "For NSEC3, which avoids disclosing neighbouring names directly, RFC 9276 recommends zero extra iterations and no salt: iterations cost servers and resolvers without really protecting guessable names."
          },
          {
            "t": "p",
            "text": "Rolling the KSK involves the parent zone. Publish the new key, add the new DS, wait for caches to expire, then remove the old one. CDS and CDNSKEY records (RFC 7344 and 8078) allow automating the request to the parent when it supports them."
          },
          {
            "t": "example",
            "title": "Example: an outage after changing host",
            "blocks": [
              {
                "t": "p",
                "text": "A signed domain changes DNS host. The new zone is not signed with the same keys, but the old DS remains at the registry. Validating resolvers reject every answer: the site is unreachable for only some users, which complicates diagnosis. The fix is to remove or replace the DS, then wait for caches to expire."
              }
            ]
          },
          {
            "t": "code",
            "lang": "text",
            "code": "dig +dnssec example.com A        # request RRSIG signatures\ndig DS example.com               # DS published in the parent zone\ndig DNSKEY example.com           # zone keys\n# the \"ad\" flag shows the queried resolver validated the answer",
            "caption": "Checking a DNSSEC chain"
          },
          {
            "t": "p",
            "text": "Before signing a zone, decide who monitors and who acts. Set alerts on signatures near expiry, on differences between the published DS and active keys, and on validation failures seen from an external resolver. Document the rollback procedure, which usually consists of removing the DS then waiting before stopping signing: doing it the other way round worsens the outage."
          }
        ]
      },
      {
        "id": "chiffre",
        "title": "Encrypting transport: DoT, DoH and DoQ",
        "blocks": [
          {
            "t": "p",
            "text": "Unprotected, a DNS query travels in clear on port 53: anyone on the path can read the requested names and try to answer in the server’s place. Three protocols encrypt the exchange between client and resolver."
          },
          {
            "t": "table",
            "head": [
              "Protocol",
              "Transport",
              "Port"
            ],
            "rows": [
              [
                "DoT (RFC 7858)",
                "TLS over TCP",
                "853"
              ],
              [
                "DoH (RFC 8484)",
                "HTTPS requests",
                "443"
              ],
              [
                "DoQ (RFC 9250)",
                "QUIC",
                "853 over UDP"
              ]
            ]
          },
          {
            "t": "p",
            "text": "These protocols protect the path, not the data at the source: the resolver still sees the names and could lie. DNSSEC and encryption are therefore complementary. One attests data origin, the other the confidentiality and integrity of the link to your resolver."
          },
          {
            "t": "p",
            "text": "In a company, an application using its own DoH resolver can bypass internal filtering and logging. Decide a policy: provide an internal encrypted resolver, configure it through device management and frame the others. Blocking without an alternative pushes users to workarounds that are harder to see."
          }
        ]
      },
      {
        "id": "durcir",
        "title": "Hardening servers and the domain",
        "blocks": [
          {
            "t": "p",
            "text": "On a resolver, accept queries only from the networks you serve. A resolver open to the Internet can be used to amplify an attack: a small query with a spoofed source address triggers a much larger answer sent to the victim. Keep the software updated and enable DNSSEC validation."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "server:\n  interface: 10.0.0.53\n  access-control: 10.0.0.0/16 allow     # only our networks\n  access-control: 0.0.0.0/0 refuse      # everything else is refused\n  auto-trust-anchor-file: \"/var/lib/unbound/root.key\"   # DNSSEC validation",
            "caption": "Restricting a resolver (Unbound)"
          },
          {
            "t": "p",
            "text": "On authoritative servers, disable recursion, restrict zone transfers to authenticated secondaries (with TSIG for example) and spread load across several independent servers. An open zone transfer hands an attacker the list of your names."
          },
          {
            "t": "p",
            "text": "The domain itself is often the weak link. Protect the registrar account with strong authentication, few administrators and a transfer lock; monitor name server changes and the renewal date."
          },
          {
            "t": "p",
            "text": "Remove records pointing to abandoned services. A CNAME to a platform whose resource was deleted may let a third party recreate it and publish content under your name: this is subdomain takeover."
          },
          {
            "t": "p",
            "text": "Consider response rate limiting on exposed servers, which reduces their usefulness for amplification, and check that source address filtering is applied at your network’s egress, following the practice known as BCP 38. Both measures mostly protect others, and the collective security of DNS depends on them."
          }
        ]
      },
      {
        "id": "detecter",
        "title": "Detecting abuse in logs",
        "blocks": [
          {
            "t": "p",
            "text": "Resolver logs are a valuable source: they show what machines try to reach, even when traffic is then encrypted. Keep client address, name, type, response code and timestamp, with a justified retention period, since this data reveals personal habits."
          },
          {
            "t": "list",
            "ordered": false,
            "items": [
              "Many NXDOMAIN answers for random names: possible algorithmically generated domains.",
              "Very long and numerous subdomains under one domain: possible tunnel or exfiltration.",
              "Unusually frequent TXT queries: correlate with host and process.",
              "Repeated regular contact with a recent domain: possible command beacon."
            ]
          },
          {
            "t": "p",
            "text": "None of these signs alone proves an attack: some antivirus tools, delivery networks and applications also produce long names. Correlate with the originating process and the network before concluding, and record legitimate exceptions with their reason."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Key point",
            "text": "DNSSEC authenticates data, encrypted DNS protects the path, hardening protects the service, and monitoring reveals abuse."
          }
        ]
      },
      {
        "id": "enquete",
        "title": "Case study: a host that talks too much to DNS",
        "blocks": [
          {
            "t": "p",
            "text": "Monitoring reports that a host sends several thousand queries in an hour to different subdomains of an unknown domain, with long unreadable names. Before isolating anything, record the exact period, domain, types requested, response codes and volume. Then identify the user and the role of the machine."
          },
          {
            "t": "p",
            "text": "Find the originating process with the system team’s tools: an antivirus querying a reputation service sometimes looks like a tunnel. Check the domain’s registration age and reputation from a known source without sending it internal data. Compare with other hosts: are several of them contacting this domain?"
          },
          {
            "t": "p",
            "text": "If the process is unknown or the behaviour unexplained, open an incident, preserve logs before they expire, isolate the host following procedure and block the domain at the resolver. Blocking alone is not enough: the cause stays on the machine. Conclude by writing what is proven, what is assumed and what remains to check."
          }
        ]
      },
      {
        "id": "plan",
        "title": "Action plan for an organisation",
        "blocks": [
          {
            "t": "p",
            "text": "Start with an inventory: which domains you own, at which registrar, which servers are authoritative, which resolvers serve your hosts and who can change them. Many organisations discover forgotten domains and accounts held by someone who left."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Secure registrar and DNS host accounts.",
              "Close resolvers to the outside and disable recursion on authoritative servers.",
              "Enable DNSSEC validation on resolvers.",
              "Sign zones once operation and monitoring are ready.",
              "Log, analyse and periodically review records."
            ]
          },
          {
            "t": "p",
            "text": "The order is not arbitrary: signing a zone without monitoring can cause an outage more likely than the attack it prevents. Validating other people’s answers, however, carries little risk and benefits your users immediately."
          },
          {
            "t": "p",
            "text": "Finally plan continuity: what happens if your DNS host is unavailable? Two providers or distributed servers reduce this risk, provided data stays synchronised and, for a signed zone, signing remains compatible between them."
          }
        ]
      }
    ],
    "useCases": [
      "Protecting a company’s names and users against forgery.",
      "Diagnosing a zone unreachable after a key change.",
      "Investigating suspicious communication from DNS logs."
    ],
    "commonMistakes": [
      "Believing DNSSEC encrypts queries.",
      "Leaving a resolver open to the whole Internet.",
      "Changing DNS host while forgetting the DS record."
    ],
    "bestPractices": [
      "Monitor signature expiry and DS consistency.",
      "Strongly protect the registrar account.",
      "Remove records pointing to deleted resources."
    ],
    "keyPoints": [
      "DNSSEC provides authenticity, not confidentiality.",
      "DoT, DoH and DoQ encrypt the link to the resolver.",
      "The DS in the parent zone links the chain of trust."
    ]
  },
  "practice": [
    {
      "id": "diagnostic",
      "kind": "guided",
      "title": "Diagnosing an invalid zone",
      "context": [
        {
          "t": "p",
          "text": "Since this morning some users cannot reach `exemple.com`. Through a validating resolver `dig exemple.com` returns SERVFAIL; with `dig +cd exemple.com`, which disables validation, the answer arrives."
        }
      ],
      "steps": [
        "Say what the difference between the two commands suggests.",
        "List the checks to run on the chain.",
        "Propose a fix and its delays."
      ]
    },
    {
      "id": "capture",
      "kind": "analysis",
      "title": "Qualifying a name failure in a capture",
      "context": [
        {
          "t": "p",
          "text": "A host “cannot reach anything”. Use the capture analysis lab to isolate what comes from DNS."
        }
      ],
      "steps": [
        "Find the queries and response codes.",
        "Tell a name failure from a connection failure.",
        "Conclude with evidence for each failure."
      ],
      "labId": "pcap-triage-lab"
    },
      {
        "id": "cas-inventaire-domaines",
        "kind": "case",
        "title": "Securing forgotten domains",
        "context": [
          {
            "t": "p",
            "text": "An inventory reveals four domains; two are unused and one points to a deleted service."
          }
        ],
        "steps": [
          "Rank the risks by urgency.",
          "For each domain decide: keep, protect or remove the record.",
          "Name an owner and a review."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "RFC 4033: DNSSEC introduction",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc4033"
    },
    {
      "title": "RFC 9364: DNSSEC (BCP)",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9364"
    },
    {
      "title": "RFC 9904: DNSSEC algorithm recommendations",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9904"
    },
    {
      "title": "RFC 9276: NSEC3 parameters",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9276"
    },
    {
      "title": "RFC 7858: DNS over TLS",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc7858"
    },
    {
      "title": "RFC 8484: DNS over HTTPS",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc8484"
    },
    {
      "title": "RFC 9250: DNS over QUIC",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9250"
    }
  ]
};
