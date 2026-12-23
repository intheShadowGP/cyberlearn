import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "g-git-securite",
  "lesson": {
    "intro": "A code repository holds far more than code: configuration, sometimes passwords, and the whole memory of a project. Whoever can write to it can sooner or later change what runs in production. This entry course explains how Git keeps things, why a deleted secret is not really deleted, and how review and branch rules protect the project.",
    "sections": [
      {
        "id": "modele",
        "title": "What Git records",
        "blocks": [
          {
            "t": "p",
            "text": "Git keeps **snapshots** of the project called commits. Each commit references its parent or parents, an author, a date and a message. Its identifier is a hash of all that content: changing the past produces different identifiers."
          },
          {
            "t": "def",
            "term": "Commit",
            "text": "A dated snapshot with an author name, identified by a hash and linked to its parents."
          },
          {
            "t": "def",
            "term": "Branch",
            "text": "A movable label pointing to a commit; creating a branch does not copy files."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "git status                 # ce qui est modifié ou prêt à être enregistré\ngit diff --staged          # ce que contiendra le prochain commit\ngit log --oneline -n 10    # historique récent\ngit log -p -- config.yml   # évolution d’un fichier",
            "caption": "Read before you write"
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "The author name is self-declared",
            "text": "Git accepts any name and address in a commit. Only a verified **signature**, or the platform’s logs, can attribute a change."
          }
        ]
      },
      {
        "id": "secrets",
        "title": "Keeping secrets out of the repository",
        "blocks": [
          {
            "t": "p",
            "text": "Passwords, tokens and keys do not belong in code. The program reads them at run time from the environment or a secrets vault; the repository only holds an example file with dummy values."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "# .gitignore\n.env\n*.pem\n*.key\nsecrets/"
          },
          {
            "t": "p",
            "text": "`.gitignore` only affects files **not yet tracked**. An already recorded file keeps being tracked, and ignoring it erases nothing from the past."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Leaked secret: change it",
            "text": "The first action is to **revoke and replace** the secret. Rewriting history comes afterwards, if worthwhile: clones, copies and caches may exist."
          },
          {
            "t": "p",
            "text": "Secret-scanning tools spot key patterns before pushing or on the platform. They reduce the risk without removing it: an ordinary password matches no pattern."
          },
          {
            "t": "example",
            "title": "Before committing",
            "blocks": [
              {
                "t": "list",
                "ordered": true,
                "items": [
                  "Read the whole `git diff --staged`.",
                  "Add files by name rather than the whole directory.",
                  "Check that no real data appears in test fixtures."
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "branches",
        "title": "Protecting the main branch",
        "blocks": [
          {
            "t": "p",
            "text": "The deployed branch must not receive direct changes. Platforms let you enforce rules: go through a merge request, approval by another person, passing tests, no history rewriting."
          },
          {
            "t": "table",
            "caption": "Rule and risk covered",
            "head": [
              "Rule",
              "What it prevents"
            ],
            "rows": [
              [
                "Required approval",
                "A change seen only by its author"
              ],
              [
                "Passing automated checks",
                "Merging code that breaks the tests"
              ],
              [
                "No force push",
                "Commits silently vanishing"
              ],
              [
                "Re-review after changes",
                "Something slipped in after approval"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Force push",
            "text": "A push that replaces remote history instead of extending it; it can make other people’s work disappear."
          },
          {
            "t": "p",
            "text": "A rule an administrator bypasses without a trace loses its value. Limit exceptions and keep evidence of them."
          }
        ]
      },
      {
        "id": "revue",
        "title": "Code review as a control",
        "blocks": [
          {
            "t": "p",
            "text": "Reviewing is not only hunting for style slips. Ask where data comes from, where it goes, who is allowed to perform the action and what happens on error."
          },
          {
            "t": "list",
            "items": [
              "External input validated before use.",
              "Authorisation check present on every sensitive action.",
              "Queries and commands built without string concatenation.",
              "Errors and logs exposing neither secrets nor personal data.",
              "New dependencies justified and checked."
            ]
          },
          {
            "t": "p",
            "text": "Small merge requests get read; thousands of lines get approved unread. Also watch files that **execute** something: build scripts, pipeline definitions, lock files."
          },
          {
            "t": "example",
            "title": "A useful review comment",
            "blocks": [
              {
                "t": "p",
                "text": "“Here the identifier comes from the URL and the query does not check the owner: a user can read someone else’s invoice. Suggestion: also filter on the logged-in account and add a denial test.”"
              }
            ]
          }
        ]
      },
      {
        "id": "acces",
        "title": "Accounts and automations",
        "blocks": [
          {
            "t": "p",
            "text": "Each person has their own account protected by multi-factor authentication. Write rights are limited to those who need them and removed when they leave. Access tokens and keys get a narrow scope and an expiry date."
          },
          {
            "t": "def",
            "term": "Continuous integration (CI)",
            "text": "Automation that builds and tests code on each change; it executes what the repository asks."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Untrusted code in CI",
            "text": "An external contribution can modify the executed scripts. Do not give deployment secrets to runs triggered by unreviewed code."
          },
          {
            "t": "p",
            "text": "Pin third-party actions and images to a precise version: a movable tag can be redirected to other content without your repository changing."
          }
        ]
      },
      {
        "id": "collaborer",
        "title": "Working together without losing or mixing things",
        "blocks": [
          {
            "t": "p",
            "text": "Work happens on a **short branch** per topic: it starts from an up-to-date main branch, holds one coherent change, then disappears after merging. The longer a branch lives, the more it diverges, and the more conflict resolution becomes a place where mistakes slip through unreviewed."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "git switch -c correctif-facture      # nouvelle branche\ngit add app/factures.py tests/test_factures.py\ngit commit -m \"Vérifie le propriétaire de la facture\"\ngit push -u origin correctif-facture"
          },
          {
            "t": "p",
            "text": "A good message says **why** the change exists, not only what it modifies. Six months later it is what tells you whether an odd line is an oversight or a deliberate safeguard."
          },
          {
            "t": "def",
            "term": "Merge conflict",
            "text": "When two branches changed the same lines; a person must choose the result, which then deserves review like any other change."
          },
          {
            "t": "p",
            "text": "To undo an already shared change, prefer `git revert`, which creates a new inverse commit: history stays intact and everyone sees what was removed and why. Rewriting history is reserved for exceptional cases, decided together and announced to everyone holding a copy of the repository, since each must then restart from the new version without reintroducing the old one through a careless merge."
          }
        ]
      },
      {
        "id": "objets",
        "title": "Why history does not forget",
        "blocks": [
          {
            "t": "p",
            "text": "Git does not store differences to apply but **objects** identified by a hash of their content: files (blobs), trees and commits. A commit points to a complete tree and to its parent or parents. Deleting a file creates a new state without it; previous states remain intact and reachable."
          },
          {
            "t": "def",
            "term": "Reference",
            "text": "a readable name (branch, tag) pointing to a commit and making it reachable."
          },
          {
            "t": "p",
            "text": "Even after a rewrite, old objects may survive: in the local reference log, in colleagues’ clones, in forks and in server caches. That is why a pushed secret must be **revoked**, and rewriting is only a complementary clean-up, coordinated with the whole team."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "git log --all --oneline -- config.env        # quels commits ont touché ce fichier ?\ngit log -S \"API_TOKEN=\" --all --oneline      # quand cette chaîne est-elle apparue ou disparue ?\ngit show 41be770:config.env                  # contenu du fichier à ce commit"
          }
        ]
      },
      {
        "id": "hooks-ci",
        "title": "Automated checks: on the workstation and on the server",
        "blocks": [
          {
            "t": "p",
            "text": "A **hook** is a script Git runs at a precise moment. A pre-commit or pre-push check catches a secret or forbidden file early, but it runs on the workstation: cloning does not install it automatically and it can be bypassed. It helps the developer, it is not a barrier."
          },
          {
            "t": "p",
            "text": "The barrier sits on the server: branch protection rules, mandatory checks before merge, rejection of recognised secrets at push time. Beware of pipelines triggered by an outside contribution: the proposed code runs there. Those runs must hold neither production secrets nor write access to the repository."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Depending on a third-party action",
            "text": "a tag such as `v4` can be moved by its author. Referring to an action by a full commit hash freezes the code executed, at the price of updates to follow."
          }
        ]
      },
      {
        "id": "identite-signature",
        "title": "Who really wrote this commit?",
        "blocks": [
          {
            "t": "p",
            "text": "The name and address written in a commit are declarative: anyone can choose them in their configuration. They prove nothing. **Signing** a commit or tag, with a GPG or SSH key or a certificate, lets you verify that the holder of a known key produced that object."
          },
          {
            "t": "p",
            "text": "A signature attests origin, not quality: a signed commit can introduce a flaw, and a compromised workstation signs on behalf of its owner. So it combines with review, strong account authentication and limited rights. Requiring signatures also means handling lost keys and departures."
          },
          {
            "t": "example",
            "title": "Practical case",
            "blocks": [
              {
                "t": "p",
                "text": "A commit attributed to a colleague on leave appears on a working branch. Without a signature, the displayed author settles nothing. Check the platform audit log, which shows which account actually pushed the commit, from where and with which token, then revoke that token if the push is unexplained."
              }
            ]
          },
          {"t":"p","text":"Protect the signing key with a passphrase or hardware token, and publish the public key through a channel verifiers know. A signature checked with a key whose owner is unknown brings no real assurance."},
          {"t":"p","text":"The platform may also display a “verified” status; make sure you understand exactly what it attests and with which key."}
        ]
      },
      {
        "id": "depot-compromis",
        "title": "Scenario: a contributor account is compromised",
        "blocks": [
          {
            "t": "p",
            "text": "A notification reports an unusual sign-in on a developer’s account, followed by a change to the build file. The priority is to cut access before understanding: suspend the account, revoke its tokens, SSH keys and sessions, then freeze automatic releases."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "List in the audit log every push, merge and setting change by that account.",
              "Compare each change with the request that justifies it.",
              "Check pipeline files, added dependencies and protection rules.",
              "Rotate the secrets the affected runs could access.",
              "Rebuild and republish from a verified version."
            ]
          },
          {
            "t": "p",
            "text": "The case shows why mandatory review and branch protection matter: if a single account could change the pipeline and release without a second pair of eyes, everything produced since the compromise would be in doubt."
          },
          {"t":"p","text":"Lessons learned focus on the cause: reused password, token without expiry, infected workstation? The measures that follow target that cause, for instance phishing-resistant authentication, short-lived tokens limited to one repository, and releases requiring a second person’s approval."},
          {"t":"p","text":"Finally, inform users of your releases if a version may have been altered, with affected versions, the hash of the healthy version and what to do. A long silence worsens the loss of trust and exposes those who installed the doubtful version."},
          {"t":"p","text":"Date each action taken and preserve platform logs before they expire, since their retention is limited and they underpin all later analysis. Assign someone to export them within the first minutes."},
          {"t":"p","text":"Then check that nobody recreated a branch holding the old secret from a local copy."}
        ]
      }
    ],
    "useCases": [
      "Start a project with an example configuration file and branch rules.",
      "React to an access token published by mistake.",
      "Review a merge request adding a route and a dependency."
    ],
    "commonMistakes": [
      "Believing a new commit removing a secret makes it disappear.",
      "Adding everything at once without reading what goes out.",
      "Approving a very large change unread.",
      "Sharing one token across several people and machines."
    ],
    "bestPractices": [
      "Read `git diff --staged` before every commit.",
      "Require review and tests on the main branch.",
      "Revoke any exposed secret first.",
      "Give automations the minimum rights."
    ],
    "keyPoints": [
      "History keeps what has been recorded.",
      "`.gitignore` does not erase what is already tracked.",
      "A commit’s author name does not prove its origin.",
      "Review checks data, authorisation and errors.",
      "CI executes code: protect its secrets."
    ]
  },
  "practice": [
    {
      "id": "relire-diff",
      "kind": "analysis",
      "title": "Review a change",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "+ API_TOKEN = \"tk_live_EXEMPLE_1234\"\n+ def facture(id):\n+     return db.execute(\"SELECT * FROM factures WHERE id=\" + id)"
        }
      ],
      "steps": [
        "List the security problems.",
        "Rank them by urgency.",
        "Write the review comment."
      ]
    },
    {
      "id": "regles-branche",
      "kind": "case",
      "title": "Set the rules of a small project",
      "context": [
        {
          "t": "p",
          "text": "Three people develop a website. The main branch is deployed automatically."
        }
      ],
      "steps": [
        "Propose branch rules.",
        "State who holds deployment secrets.",
        "Plan the emergency procedure."
      ]
    },
      {
        "id": "labo-git-leak",
        "kind": "analysis",
        "title": "A secret in Git history",
        "labId": "git-leak-lab",
        "context": [
          {
            "t": "p",
            "text": "Handle a secret leak end to end."
          }
        ],
        "steps": [
          "Open the lab and find the exposure.",
          "Write the ordered list of actions."
        ]
      }
  ],
  "resources": [
    {
      "title": "Pro Git, the official book",
      "source": "git-scm.com",
      "url": "https://git-scm.com/book/en/v2"
    },
    {
      "title": "gitignore documentation",
      "source": "git-scm.com",
      "url": "https://git-scm.com/docs/gitignore"
    },
    {
      "title": "Protected branches (GitHub documentation)",
      "source": "GitHub",
      "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
    },
    {
      "title": "OWASP cheat sheet: secrets management",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
