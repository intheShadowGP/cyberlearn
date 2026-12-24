import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "f-securite-api",
  "lesson": {
  "intro": "A mobile app, a single-page site or a partner do not ask for pages: they call an API, which answers with data. The graphical interface no longer protects anything, because anyone can write their own requests. Every security rule must therefore be enforced by the server, on every call. This course teaches how to state it, check it and notice attempts to get around it.",
  "sections": [
    {
      "id": "surface",
      "title": "The attack surface of an API",
      "blocks": [
        {
          "t": "p",
          "text": "An API exposes operations on resources: read an invoice, change an address, start a refund. In the REST style, the resource appears in the path and the HTTP method expresses the action. With GraphQL, a single endpoint receives a query that selects the wanted fields. gRPC calls procedures described by a schema. The shape changes, the question stays the same: who is allowed to perform this operation on this data?"
        },
        {
          "t": "p",
          "text": "The interface contract, often an OpenAPI document or a GraphQL schema, describes paths, parameters, types and the authentication mode. It serves as a reference for tests and input validation. But a contract only describes what its authors thought of writing down. Old versions still running, debugging endpoints and internal interfaces exposed by mistake are not always in it."
        },
        {
          "t": "def",
          "term": "API inventory",
          "text": "up-to-date list of the interfaces in service, with their version, owner, network exposure, data handled and authentication mode."
        },
        {
          "t": "p",
          "text": "The inventory is built by cross-checking: the published contract, the gateway configuration, the code that declares routes and above all production logs. A route that is called but absent from the contract is a shadow interface. A route in the contract but never called is a candidate for removal, which shrinks the surface at no cost. Each entry needs a named owner, otherwise nobody will fix it when a flaw is reported."
        },
        {
          "t": "table",
          "head": [
            "Source",
            "What it reveals",
            "Blind spot"
          ],
          "rows": [
            [
              "OpenAPI contract",
              "Planned routes and expected types",
              "Forgotten routes"
            ],
            [
              "Gateway logs",
              "Routes actually called",
              "Routes never requested"
            ],
            [
              "Source code",
              "Declared routes",
              "What the infrastructure adds"
            ]
          ]
        }
      ]
    },
    {
      "id": "objets",
      "title": "Object-level authorization",
      "blocks": [
        {
          "t": "p",
          "text": "The most widespread API flaw fits in one sentence: the server checks that the caller is logged in, but not that the requested object belongs to them. The request `GET /v1/invoices/1042` returns invoice 1042 to any authenticated user. Changing the number is enough to read other people’s. The 2023 OWASP API Security Top 10 ranks this flaw first, under the name *Broken Object Level Authorization*, often shortened to BOLA."
        },
        {
          "t": "p",
          "text": "The fix is to bind every access to the identity established by the server. The lookup covers both the requested identifier and the authorised owner or scope. The filter is in the database query, not in an afterthought test that a developer will forget on the next route. The user identifier comes from the verified session or token, never from a parameter supplied by the client."
        },
        {
          "t": "code",
          "lang": "javascript",
          "code": "// Vulnérable : tout compte connecté lit toute facture\nconst facture = await db.factures.findOne({ id: req.params.id });\n\n// Corrigé : l’organisation vient du jeton vérifié\nconst facture = await db.factures.findOne({\n  id: req.params.id,\n  organisationId: req.auth.organisationId,\n});\nif (!facture) return res.status(404).end();",
          "caption": "Ownership check inside the query"
        },
        {
          "t": "p",
          "text": "Random identifiers, such as version 4 UUIDs, make guessing hard. They do not replace the check: an identifier travels through logs, shared links, exports and messages. Answering 404 rather than 403 also avoids confirming that an object exists, provided it is done the same way on every route."
        },
        {
          "t": "example",
          "title": "A two-account test matrix",
          "blocks": [
            {
              "t": "p",
              "text": "Create two fictitious organisations, A and B, each with one object. Replay every route with A’s token on B’s object: read, update, delete, export, attachment. The expected result is a refusal everywhere. This test is easy to keep in continuous integration, because it does not depend on a tester’s intuition and fails as soon as a new route forgets the filter."
            }
          ]
        }
      ]
    },
    {
      "id": "fonctions",
      "title": "Property-level and function-level authorization",
      "blocks": [
        {
          "t": "p",
          "text": "Owning an object does not grant the right to see or change all of its properties. An API that returns the whole record, relying on the app to display only some fields, discloses the others: internal note, commission rate, password hash. Conversely, an API that copies into the database whatever the client sends lets one write `\"role\": \"admin\"` or `\"balance\": 9999` in a profile update. This is mass assignment."
        },
        {
          "t": "def",
          "term": "Mass assignment",
          "text": "automatic binding of received fields to object attributes, which lets the client change properties they should not control."
        },
        {
          "t": "p",
          "text": "The remedy is an explicit list, per operation and per role, of the fields accepted as input and returned as output. A strict schema rejects unknown properties instead of silently ignoring them, which makes attempts visible. Responses are built from a dedicated output object, so that a column added to the database does not automatically leave on the network."
        },
        {
          "t": "p",
          "text": "Function-level authorization concerns the operation itself. A client who guesses `DELETE /v1/users/7` or `/v1/admin/export` must get nothing, even if no button offers that action. The safe rule is deny by default: a route with no declared policy is inaccessible. Roles are checked in the same place for all routes, by middleware or a policy engine, rather than by conditions scattered through the code."
        },
        {
          "t": "table",
          "head": [
            "Level",
            "Question to ask",
            "Example flaw"
          ],
          "rows": [
            [
              "Function",
              "May this role call the operation?",
              "Open administration route"
            ],
            [
              "Object",
              "Is this object within their scope?",
              "Another customer’s invoice"
            ],
            [
              "Property",
              "Is this field readable or writable?",
              "Role changed through the profile"
            ]
          ]
        }
      ]
    },
    {
      "id": "jetons",
      "title": "Authentication and token validation",
      "blocks": [
        {
          "t": "p",
          "text": "An API generally receives a token in the `Authorization: Bearer` header. The word *bearer* says the essential: whoever holds the token can use it. It must therefore travel only over TLS, stay out of URLs and logs, and expire quickly. An API key identifies a program or a project; it does not prove which user is acting and is not enough for personal data."
        },
        {
          "t": "p",
          "text": "When the token is a signed JWT, the server checks: that the algorithm is one it expects, that the signature is valid with a trusted key, that the issuer is the right one, that the audience designates this API and that the expiry date has not passed. The library must not choose the algorithm from what the token announces. RFC 8725 details in particular the algorithm, issuer and audience checks."
        },
        {
          "t": "code",
          "lang": "json",
          "code": "{\n  \"iss\": \"https://identite.exemple.test\",\n  \"aud\": \"api-facturation\",\n  \"sub\": \"u-8123\",\n  \"scope\": \"factures:lire\",\n  \"exp\": 1798100400\n}",
          "caption": "Useful claims of an access token (fictitious)"
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Reading is not verifying",
          "text": "The content of a signed JWT is only base64url-encoded: anyone can read it. Put no secret in it, and take no decision on claims before verifying the signature."
        },
        {
          "t": "p",
          "text": "The token scope limits what the client program may ask for. It does not replace the ownership check: `invoices:read` allows reading invoices, not all invoices. Between services, prefer workload identities and short-lived tokens, or mutual TLS, to a shared secret nobody rotates. Plan for revocation: after a key theft, you must know who used it and how to replace it without interrupting the service."
        }
      ]
    },
    {
      "id": "limites",
      "title": "Inputs, resources and sensitive flows",
      "blocks": [
        {
          "t": "p",
          "text": "An API performs work on behalf of the caller: it consumes processor, memory, storage and sometimes money, when it sends a text message or queries a paid service. Without bounds, a single client exhausts these resources. Rate is limited per identity and per address, as are body size, items per page, depth and cost of a GraphQL query, and execution time."
        },
        {
          "t": "p",
          "text": "Status 429 *Too Many Requests* says a limit has been reached, and the `Retry-After` header can say when to retry. A per-address limit alone penalises users behind the same NAT and is bypassed with a network of machines. A per-account limit alone lets one try a common password on thousands of accounts. The two complement each other, with thresholds set from observed real usage."
        },
        {
          "t": "p",
          "text": "Some abuse respects every technical rule: booking every slot to resell it, mass-creating accounts for a referral bonus, testing stolen cards on the payment page. The defence is business-level: per-customer caps, delay between two steps, stronger verification above an amount, checking that steps are followed in order. Sensitive flows must therefore be identified before they are exposed."
        },
        {
          "t": "p",
          "text": "Two neighbouring flaws deserve attention. An API that fetches a client-supplied address, to import an image or call a webhook, opens the door to server-side request forgery: it needs a list of allowed destinations and blocking of internal networks. And data received from a partner API remains untrusted input: validate it like a user’s, with a maximum delay and without blindly following redirects."
        }
      ]
    },
    {
      "id": "observer",
      "title": "Detecting abuse and responding",
      "blocks": [
        {
          "t": "p",
          "text": "An attack on an API looks like normal use: well-formed requests, valid token, 200 responses. Detection relies on behaviour. An account that reads hundreds of neighbouring identifiers within minutes, with a succession of 404 then 200, is enumerating. The same token seen from two continents within seconds is probably shared or stolen. A rise in 401 across many accounts from few addresses signals password guessing."
        },
        {
          "t": "code",
          "lang": "text",
          "code": "10:14:02 sub=u-77 org=alpine GET /v1/factures/5001 200 1.2kB\n10:14:02 sub=u-77 org=alpine GET /v1/factures/5002 404\n10:14:03 sub=u-77 org=alpine GET /v1/factures/5003 200 1.1kB owner=boreal\n10:14:03 sub=u-77 org=alpine GET /v1/factures/5004 200 1.3kB owner=cirrus",
          "caption": "Enumeration: other organisations’ objects are served"
        },
        {
          "t": "p",
          "text": "To make this analysis possible, each log entry must carry the identity, organisation, method, route template, object identifier, status code, size and a correlation identifier. It must carry no token, password or full body containing personal data. Also log authorization refusals: they are the most useful traces and are often missing."
        },
        {
          "t": "p",
          "text": "When enumeration is confirmed, cut off the account or token, fix the missing check, then measure the real extent: which other people’s objects were successfully served, since when, and to whom. Disclosed personal data may trigger the duty to notify a breach. Evidence, logs included, is preserved before any purge. Finally, add the two-account test that would have caught the flaw."
        }
      ]
    }
  ],
  "useCases": [
    "Before opening an API to a partner, an architect checks each route’s scope, token lifetime and per-client limits.",
    "A SOC analyst searches gateway logs for accounts reading an abnormal number of distinct identifiers.",
    "A development team adds to its pipeline a test that replays each route with another organisation’s token."
  ],
  "commonMistakes": [
    "Believing that an action missing from the graphical interface is inaccessible.",
    "Checking authentication without checking ownership of the requested object.",
    "Returning the full record and letting the app filter the fields.",
    "Reading token claims without verifying signature, issuer, audience and expiry."
  ],
  "bestPractices": [
    "Keep an API inventory with an owner per interface and retire dead versions.",
    "Deny by default and declare an authorization policy for every route.",
    "Validate inputs and outputs with a schema that rejects unknown fields.",
    "Log identity, object and decision, never writing tokens."
  ],
  "keyPoints": [
    "Every call must be authorised server-side: function, object, then property.",
    "An unpredictable identifier is not access control.",
    "A token proves what its verification establishes, nothing more.",
    "API abuse shows in behaviour, not in the shape of requests."
  ]
},
  "practice": [
  {
    "id": "matrice",
    "kind": "guided",
    "title": "Write the authorization matrix of a route",
    "context": [
      {
        "t": "p",
        "text": "A booking API exposes `GET`, `PATCH` and `DELETE` on `/v1/reservations/{id}`. Three roles exist: customer, hotel front-desk agent and platform administrator."
      }
    ],
    "steps": [
      "For each role and method, state the authorised scope.",
      "List the fields a customer may change.",
      "Write three refusal tests."
    ]
  },
  {
    "id": "journal",
    "kind": "analysis",
    "labId": "api-access-log-lab",
    "title": "Qualify an enumeration in a log",
    "context": [
      {
        "t": "p",
        "text": "Open the related lab: it provides a gateway log and the contract of the route concerned."
      }
    ],
    "steps": [
      "Spot the account whose behaviour differs.",
      "Count the other people’s objects actually served.",
      "Propose containment then the fix."
    ]
  },
  {
    "id": "cas",
    "kind": "case",
    "title": "Case study: the promotion gone in three minutes",
    "context": [
      {
        "t": "p",
        "text": "A shop offers one hundred discount vouchers. All are claimed within three minutes by four hundred accounts created the day before. No technical error appears."
      }
    ],
    "steps": [
      "Name the category of flaw.",
      "Propose three business controls.",
      "Say how to measure their false positives."
    ]
  }
],
  "questions": questions,
  "resources": [
  {
    "title": "OWASP API Security Top 10 (2023)",
    "source": "OWASP",
    "url": "https://owasp.org/API-Security/editions/2023/en/0x11-t10/"
  },
  {
    "title": "RFC 8725: JWT best current practices",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc8725"
  },
  {
    "title": "RFC 6750: OAuth 2.0 bearer tokens",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc6750"
  },
  {
    "title": "RFC 9700: OAuth 2.0 security best current practice",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc9700"
  }
]
};
