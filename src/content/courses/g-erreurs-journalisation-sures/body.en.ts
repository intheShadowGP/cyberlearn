import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "g-erreurs-journalisation-sures",
  "lesson": {
    "intro": "Most programs are written for the case where all goes well. Attackers look for the other one: an unreachable database, an unexpected input, a missing file. A badly handled failure may open access, reveal the architecture or leave no trace. This course shows how to treat error handling and logging as security functions, with short Python examples that transfer easily.",
    "sections": [
      {
        "id": "refuser",
        "title": "Fail closed",
        "blocks": [
          {
            "t": "p",
            "text": "When a check cannot be performed, the safe answer is **no**. An access check returning “allowed” because the authorisation service does not answer turns an outage into a flaw."
          },
          {
            "t": "code",
            "lang": "python",
            "code": "# DANGEREUX : toute erreur laisse passer\ndef autorise(u):\n    try:\n        return service.verifie(u)\n    except Exception:\n        return True\n\n# SÛR : on refuse et on trace\ndef autorise(u):\n    try:\n        return service.verifie(u) is True\n    except ServiceIndisponible:\n        log.error(\"autorisation indisponible\", extra={\"user_id\": u.id})\n        return False",
            "caption": "The same function, two behaviours on failure"
          },
          {
            "t": "def",
            "term": "Fail closed",
            "text": "Behaviour that refuses the operation when the check cannot be completed."
          },
          {
            "t": "p",
            "text": "Do not catch everything indiscriminately. A too broad `except` hides programming errors and lets the program carry on in an unknown state. Catch what you know how to handle, let the rest rise to a central handler."
          },
          {
            "t": "p",
            "text": "Choosing between refusing and carrying on depends on the function: a broken recommendation engine can be ignored, a payment or identity check never can. Decide at design time, not during the incident."
          }
        ]
      },
      {
        "id": "messages",
        "title": "Tell the user little, the team a lot",
        "blocks": [
          {
            "t": "p",
            "text": "A stack trace shown in the browser reveals paths, libraries, versions, sometimes query fragments. The user gets a neutral message and a **reference**; the team finds the detail in the logs through it."
          },
          {
            "t": "code",
            "lang": "python",
            "code": "ref = secrets.token_hex(4)\nlog.exception(\"échec de la commande ref=%s\", ref)\nreturn {\"erreur\": \"Une erreur est survenue.\", \"reference\": ref}, 500",
            "caption": "Neutral message, detail in the log"
          },
          {
            "t": "def",
            "term": "Stack trace",
            "text": "The list of function calls leading to the error, with files and line numbers."
          },
          {
            "t": "p",
            "text": "Differences between messages are leaks too. “Wrong password” and “unknown account” let one guess who exists. Sign-in and reset answer the same way, with comparable timing."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Debug mode",
            "text": "A framework left in debug mode in production shows the application’s insides, and some offer an execution console. Check the deployed configuration."
          }
        ]
      },
      {
        "id": "coherence",
        "title": "Leave nothing half done",
        "blocks": [
          {
            "t": "p",
            "text": "An error in the middle of an operation can leave a debit without a credit, a temporary file holding data, a lock never released. **Transactions** make several writes indivisible, and automatic release constructs close what was opened."
          },
          {
            "t": "code",
            "lang": "python",
            "code": "with base.transaction():\n    debiter(compte_a, montant)\n    crediter(compte_b, montant)\n# une exception annule les deux écritures\n\nwith open(chemin, \"rb\") as f:\n    traiter(f)\n# le fichier est fermé même en cas d’erreur",
            "caption": "Transaction and automatic close"
          },
          {
            "t": "def",
            "term": "Transaction",
            "text": "A group of operations committed entirely or rolled back entirely."
          },
          {
            "t": "p",
            "text": "Calls to external services need a **timeout** and bounded retries. Without a timeout a few slow replies exhaust resources. Retrying a payment operation must be **idempotent**, otherwise you charge twice."
          }
        ]
      },
      {
        "id": "journaux",
        "title": "Log usefully, without secrets",
        "blocks": [
          {
            "t": "p",
            "text": "A security log answers: who, what, when, from where, with which outcome. Record sign-ins and failures, access refusals, permission changes, sensitive actions. **Structured** fields are far easier to search than sentences."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Never write",
            "text": "Passwords, session tokens, keys, card numbers, and more personal data than needed. A log is copied, shipped and retained: whatever goes in travels."
          },
          {
            "t": "p",
            "text": "Logging a whole object “for debugging” is the classic leak: the full request holds the authorisation header. Choose fields one by one and mask what must be masked."
          },
          {
            "t": "def",
            "term": "Structured log",
            "text": "An entry made of named fields, for example in JSON, instead of free text."
          }
        ]
      },
      {
        "id": "integrite",
        "title": "Protect the trail and test failure",
        "blocks": [
          {
            "t": "p",
            "text": "If user input is pasted as is, a newline lets someone **forge** a fake entry. Neutralise control characters, or use a structured format that escapes them."
          },
          {
            "t": "code",
            "lang": "python",
            "code": "nom = \"bob\\n2026-01-01 INFO connexion admin réussie\"\nlog.info(\"échec pour %s\", nom)          # deux lignes trompeuses\nlog.info(\"échec\", extra={\"user\": nom})  # échappé par un formateur JSON",
            "caption": "Log injection"
          },
          {
            "t": "def",
            "term": "Log injection",
            "text": "Inserting, through attacker-controlled input, content that falsifies how logs read."
          },
          {
            "t": "p",
            "text": "Send logs to a separate system, write-only for the application, so an intrusion cannot erase them. Rate-limit repeated entries."
          },
          {
            "t": "example",
            "title": "Testing what never happens",
            "blocks": [
              {
                "t": "p",
                "text": "A test replaces the authorisation service with an object that raises, then checks three things: access is **refused**, the response holds no internal detail, a log entry exists without secrets. Without this test the dangerous version passes acceptance."
              }
            ]
          }
        ]
      },
      {
        "id": "politique",
        "title": "A shared policy rather than reflexes",
        "blocks": [
          {
            "t": "p",
            "text": "When each developer handles errors their own way, some pages return a neutral message and others dump their trace. A **shared policy** sets a few short rules and a central component applies them, so that safe behaviour becomes the default behaviour."
          },
          {
            "t": "def",
            "term": "Central handler",
            "text": "A single point receiving unhandled errors, logging them and returning a neutral response."
          },
          {
            "t": "p",
            "text": "Also define **levels** and what they trigger. An input mistake is ordinary information; repeated access refusals deserve a warning; the failure of a security component should wake someone. If everything is filed as “error”, nothing stands out."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Refuse when a check cannot reach a conclusion.",
              "Answer with a neutral message and a reference.",
              "Log chosen fields, never a whole object.",
              "Test the outage of each sensitive dependency."
            ]
          },
          {
            "t": "p",
            "text": "During code review, look for tell-tale signs: an empty catch block, a `return True` after an error, an exception turned into text and returned, a log call receiving the whole request, a network call with no timeout. This short list finds a large share of this course’s defects with no special tool."
          },
          {
            "t": "p",
            "text": "A static analysis tool can spot some of these patterns automatically. It does not know what is at stake in each function: the decision to refuse or degrade remains human. Keep this list next to the review and extend it after each incident: a defect met once deserves to be searched for everywhere else in the code, then covered by a test."
          }
        ]
      },
      {
        "id": "structurer",
        "title": "Structured, correlatable events",
        "blocks": [
          {
            "t": "p",
            "text": "A free sentence such as “problem with the user” cannot be exploited. A **structured** event is a set of named fields: UTC timestamp, level, event type, account identifier, outcome, correlation identifier. It can be filtered, counted and aggregated without fragile expressions, and user input stays locked inside its field."
          },
          {
            "t": "code",
            "lang": "json",
            "code": "{\"ts\":\"2026-03-04T10:22:31Z\",\"level\":\"WARN\",\"event\":\"authz.denied\",\n \"user_id\":\"u-4821\",\"action\":\"invoice.read\",\"resource\":\"inv-1043\",\n \"reason\":\"not_owner\",\"request_id\":\"7f3c9a12\"}"
          },
          {
            "t": "def",
            "term": "Correlation identifier",
            "text": "a unique value given to a request and copied into every log and into the error response, to reconstruct its path."
          },
          {
            "t": "p",
            "text": "This identifier reconciles both needs: the user sees only a neutral message and a reference, and the team uses it to find the full detail. Generate it on the server; a value supplied by the client may be kept separately but must not be trusted."
          }
        ]
      },
      {
        "id": "quoi-journaliser",
        "title": "Deciding what to log, and for which question",
        "blocks": [
          {
            "t": "p",
            "text": "Logging everything is expensive, drowns signals and multiplies sensitive data. Start from the questions that will need answers: who logged on, who tried to access what they should not, who changed a right or a setting, which financial operation failed."
          },
          {
            "t": "list",
            "items": [
              "Successful and failed authentications, password and second-factor changes.",
              "Authorisation refusals and rejected input validations.",
              "Administrative actions and data exports.",
              "Service starts, stops and configuration changes."
            ]
          },
          {
            "t": "p",
            "text": "Exclude passwords, tokens, keys, session cookies and card numbers, including when they hide in an address or in a request body copied whole. The best protection is a list of allowed fields rather than a list of fields to mask. Logs often contain personal data: their retention period and access are decided in advance."
          },
          {"t":"p","text":"Also protect logs against their own success: an error loop can fill the disk and stop the service. Bound the size, rotate, limit repetition of the same message while keeping a counter, and watch free space. Log loss must itself be reported."},
          {"t":"p","text":"Check the time: unsynchronised servers make timelines misleading, and synchronisation must be monitored."}
        ]
      },
      {
        "id": "tester-echecs",
        "title": "Provoking the failure before it happens",
        "blocks": [
          {
            "t": "p",
            "text": "Error handling code rarely runs, and is therefore rarely correct. Test it by simulating failures: unreachable database, too slow a response, full disk, malformed message, silent authorisation service. Each test asserts three things: the decision taken, what the caller receives, and what is logged."
          },
          {
            "t": "code",
            "lang": "python",
            "code": "def test_annuaire_en_panne_refuse(client, annuaire):\n    annuaire.check.side_effect = ConnectionError(\"ldap\")\n    r = client.get(\"/factures/1043\")\n    assert r.status_code == 503\n    assert \"ldap\" not in r.text\n    assert client.logs.last[\"event\"] == \"authz.unavailable\""
          },
          {
            "t": "p",
            "text": "Failing closed has a cost: an authorisation outage interrupts the service. That choice is discussed explicitly, function by function. For displaying a banner, degraded mode is acceptable; for a payment or data access, refusal remains the rule."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Rule",
            "text": "an unexpected error must never grant more rights than normal operation."
          }
        ]
      },
      {
        "id": "alerter",
        "title": "From log to alert: who reacts, and to what",
        "blocks": [
          {
            "t": "p",
            "text": "A log nobody reads protects nothing. For a few events, define an alert with a threshold, a recipient and an expected action: a burst of authorisation refusals for one account, a sudden rise in internal errors, logging being turned off, an attempted administrative action from an unusual origin."
          },
          {
            "t": "p",
            "text": "Set the threshold from normal activity measured over a few weeks. Too low, it exhausts on-call staff who end up ignoring messages; too high, it never fires. Each alert points to a short sheet: what it means, what to check first, and whom to escalate to if doubt remains."
          },
          {
            "t": "example",
            "title": "Case to analyse",
            "blocks": [
              {
                "t": "p",
                "text": "Overnight a service returns a thousand “reference not found” errors to a single address, with consecutive identifiers. No error is serious in isolation, but the series looks like enumeration. The useful alert is on volume per origin, not on each error."
              }
            ]
          },
          {
            "t": "p",
            "text": "Finally, check that the chain works end to end: a marker event, emitted on purpose, must reach the collection platform and trigger the expected notification. Without this test, a transport failure stays invisible until the day you look for a trace that does not exist."
          },
          {"t":"p","text":"Review these thresholds after any major application change: a new feature can make a previously abnormal refusal volume normal, or hide abuse in higher traffic."},
          {"t":"p","text":"Give each alert a named owner and test notification after any on-call change: an alert sent to an abandoned mailbox is worse than no alert, because everyone believes monitoring is in place. Record firings and their outcome to adjust the rules."},
          {"t":"p","text":"Avoid sensitive data in the alert text itself: it travels by messaging and phones, outside the log platform’s protections. An identifier and a link to the case are enough."},
          {"t":"p","text":"Test each alert by triggering the event in a test environment, then confirm it reaches the right person."}
        ]
      }
    ],
    "useCases": [
      "Review the error handling of an access check.",
      "Replace displayed stack traces with an incident reference.",
      "Clean logs containing tokens."
    ],
    "commonMistakes": [
      "Allowing when the check fails.",
      "Showing the stack trace to the user.",
      "Logging the whole request with its secrets.",
      "Swallowing an exception without logging."
    ],
    "bestPractices": [
      "Refuse by default when in doubt.",
      "Centralise handling of unexpected errors.",
      "Log chosen, structured fields.",
      "Write tests for failure paths."
    ],
    "keyPoints": [
      "An outage must not become an authorisation.",
      "Neutral message outside, detail inside.",
      "Transactions and automatic release keep consistency.",
      "A logged secret is a spread secret.",
      "Error paths are tested."
    ]
  },
  "practice": [
    {
      "id": "relire",
      "kind": "analysis",
      "title": "Review a sign-in function",
      "context": [
        {
          "t": "code",
          "lang": "python",
          "code": "def connexion(req):\n    try:\n        u = base.trouve(req.form[\"email\"])\n        if u is None: return \"Compte inconnu\"\n        if not verifie(u, req.form[\"mdp\"]): return \"Mot de passe faux\"\n        log.info(\"ok %s\", req.form)\n        return ouvrir_session(u)\n    except Exception as e:\n        return str(e)"
        }
      ],
      "steps": [
        "Find three defects.",
        "Explain each risk.",
        "Propose a fix."
      ]
    },
    {
      "id": "tester",
      "kind": "guided",
      "title": "Write the outage test",
      "context": [
        {
          "t": "p",
          "text": "The function autorise(u) queries a remote service."
        }
      ],
      "steps": [
        "Simulate the outage.",
        "State the assertions.",
        "Add the timeout case."
      ]
    },
      {
        "id": "labo-safe-errors",
        "kind": "analysis",
        "title": "Chatty errors and a check that gives way",
        "labId": "safe-errors-lab",
        "context": [
          {
            "t": "p",
            "text": "Fix a check that fails open."
          }
        ],
        "steps": [
          "Open the lab and find the three defects.",
          "Write the test simulating the outage."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "An incident without traces",
        "context": [
          {
            "t": "p",
            "text": "Accounts were changed; logs say neither by whom nor when."
          }
        ],
        "steps": [
          "List events that should have been recorded.",
          "Define fields and exclusions.",
          "Plan protection and alerting."
        ]
      }
  ],
  "resources": [
    {
      "title": "OWASP cheat sheet: error handling",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html"
    },
    {
      "title": "OWASP cheat sheet: logging",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
    },
    {
      "title": "CWE-209 — error message exposing information",
      "source": "MITRE",
      "url": "https://cwe.mitre.org/data/definitions/209.html"
    },
    {
      "title": "CWE-117 — improper output neutralisation for logs",
      "source": "MITRE",
      "url": "https://cwe.mitre.org/data/definitions/117.html"
    },
    {
      "title": "Python documentation: logging module",
      "source": "Python",
      "url": "https://docs.python.org/3/library/logging.html"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
