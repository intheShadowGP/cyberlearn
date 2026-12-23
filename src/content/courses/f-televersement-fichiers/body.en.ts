import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "f-televersement-fichiers",
  "lesson": {
    "intro": "Profile picture, supporting document, attachment: many applications accept files. Each is data chosen by a stranger, written to a disk and later read by others. This course is defensive: it describes risks precisely enough to guard against them, with tests to run only on your own application.",
    "sections": [
      {
        "id": "risques",
        "title": "What can go wrong",
        "blocks": [
          {
            "t": "p",
            "text": "The worst risk is that an uploaded file gets **executed by the server**: if the upload folder is served by a script engine, a file disguised as an image can become a command. Then come script running in another user’s browser, overwriting files, filling the disk and spreading malware."
          },
          {
            "t": "def",
            "term": "Web root",
            "text": "The folder whose content is directly reachable through a site address."
          },
          {
            "t": "p",
            "text": "There are quieter risks too: a picture carrying its author’s GPS position, a document whose metadata reveals an internal username, or a tiny archive that expands to several gigabytes."
          }
        ]
      },
      {
        "id": "valider",
        "title": "Validate on the server",
        "blocks": [
          {
            "t": "p",
            "text": "Everything the browser announces can be changed: name, extension, the `Content-Type` header. A check done in the page is a convenience, never a protection. The server applies an **allow list** of strictly necessary extensions."
          },
          {
            "t": "def",
            "term": "Allow list",
            "text": "A list of what is accepted; everything else is refused by default."
          },
          {
            "t": "p",
            "text": "Then check the content **signature**, the first bytes typical of a format, then, for pictures, decode and save them again with an up-to-date library: this removes appended data and metadata. None of these checks is enough alone."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "extension ∈ {jpg, png}            (liste d’autorisation)\nsignature des premiers octets     (cohérente avec l’extension)\ndécodage puis réencodage          (image seulement)\ntaille ≤ 5 Mo, dimensions bornées",
            "caption": "Check chain for a picture"
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Block lists fail",
            "text": "Refusing a few dangerous extensions always misses a variant, a capital letter or a format the server also interprets."
          }
        ]
      },
      {
        "id": "stocker",
        "title": "Name and store",
        "blocks": [
          {
            "t": "p",
            "text": "Never use the supplied name to write to disk: it may contain `../` and escape the intended folder. Generate a **random identifier**, keep the original name in the database as a mere label, and escape it when displaying."
          },
          {
            "t": "def",
            "term": "Path traversal",
            "text": "Using sequences such as ../ to reach a file outside the allowed folder."
          },
          {
            "t": "p",
            "text": "Store **outside the web root**, ideally in an object service or a separate server, with permissions forbidding execution. The application writes, reads and deletes; nothing else."
          }
        ]
      },
      {
        "id": "servir",
        "title": "Serving and access control",
        "blocks": [
          {
            "t": "p",
            "text": "An HTML or SVG file displayed on the application’s domain can run script with the signed-in user’s rights. Serve uploaded content from a **separate domain** without session cookies, with `Content-Disposition: attachment` when display is not needed and `X-Content-Type-Options: nosniff`."
          },
          {
            "t": "def",
            "term": "nosniff",
            "text": "Tells the browser not to guess a type other than the announced one."
          },
          {
            "t": "p",
            "text": "Each download checks that **this** person may read **this** file. A hard-to-guess identifier does not replace the check: an address gets shared, copied into a log or a history."
          },
          {
            "t": "example",
            "title": "The neighbour’s invoice",
            "blocks": [
              {
                "t": "p",
                "text": "An application serves `/invoices/1042.pdf` to anyone signed in. Changing 1042 to 1041 shows another customer’s invoice. The fix is not to obscure the number but to check ownership on every request."
              }
            ]
          }
        ]
      },
      {
        "id": "limiter",
        "title": "Limits, inspection and tests",
        "blocks": [
          {
            "t": "p",
            "text": "Set a maximum size per file, a quota per account and a number of uploads per minute. For archives, limit the **expanded** size and entry count and refuse paths leaving the folder. Scan files with antivirus before making them available, keeping in mind it does not catch everything."
          },
          {
            "t": "def",
            "term": "Quarantine",
            "text": "A waiting area where a file stays unreachable until checks complete."
          },
          {
            "t": "p",
            "text": "Test on your own application: a refused extension, an accepted extension with another type of content, a name containing `../`, an oversized file, and a download with a second account. Each test has an expected result written beforehand and joins the automated tests."
          },
          {
            "t": "p",
            "text": "Finally, log uploads and refusals with account, size and identifier, without copying the content. Set a retention period and truly delete files no longer needed, backups included according to your policy."
          }
        ]
      },
      {
        "id": "concevoir",
        "title": "Decide what to accept",
        "blocks": [
          {
            "t": "p",
            "text": "The best protection starts before code: which formats are really needed, who may upload, who may read, how long are files kept? An application needing only pictures has no reason to accept office documents or archives."
          },
          {
            "t": "table",
            "caption": "Need and careful choice",
            "head": [
              "Need",
              "Choice"
            ],
            "rows": [
              [
                "Profile picture",
                "JPEG or PNG, re-encoded, size reduced"
              ],
              [
                "Supporting document",
                "PDF or picture, restricted access, download"
              ],
              [
                "Free file sharing",
                "Separate domain, scanning, strict quota"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Document these choices. They justify a refusal to a user, and let you revisit the list when a need changes instead of widening it without thought under ticket pressure. Attach the feature’s owner and the next review date to that document: a forgotten upload area stays open long after its use has gone."
          }
        ]
      },
      {
        "id": "exploiter",
        "title": "Watch the feature over time",
        "blocks": [
          {
            "t": "p",
            "text": "An upload feature safe on release day may stop being so. An image processing library receives fixes, a web server rule changes, a new folder becomes public by mistake. Check dependencies regularly and rerun the refusal tests after every infrastructure change."
          },
          {
            "t": "p",
            "text": "Also watch usage: an account suddenly sending hundreds of files, repeated refusals on the same extension, unusual download volume. These signals show an abuse attempt, or a user needing help; either way, someone should look at them."
          },
          {
            "t": "def",
            "term": "Takedown",
            "text": "An action making a file immediately unreachable pending a decision."
          },
          {
            "t": "p",
            "text": "Finally, plan how to remove a reported file: who decides, how fast, and how copies in caches or delivery networks are found."
          }
        ]
      },
      {
        "id": "formats",
        "title": "Deceptive formats: images, archives, documents",
        "blocks": [
          {
            "t": "p",
            "text": "The first bytes of a file, its “signature”, help recognise its format, but a file can respect an image signature and also contain something else: this is a **polyglot** file. Checking the signature rules out crude mistakes, it does not prove harmlessness."
          },
          {
            "t": "p",
            "text": "For an image, the safest processing is to **decode then re-encode** it with an up-to-date library: only pixels are kept, and metadata, including geolocation, disappears. Decoding itself must be bounded, because a small image can declare huge dimensions and exhaust memory."
          },
          {
            "t": "p",
            "text": "An **archive** raises two problems. Its entries carry names that may contain `../` and write outside the intended directory. And its decompressed size can bear no relation to the received size. Check every resolved path, limit the number of entries, total size and nesting depth, and stop as soon as a limit is crossed."
          },
          {
            "t": "def",
            "term": "Decompression bomb",
            "text": "a small file designed to produce an enormous volume once decompressed."
          }
        ]
      },
      {
        "id": "architecture",
        "title": "An architecture that holds even if a check fails",
        "blocks": [
          {
            "t": "p",
            "text": "No content check is perfect. The design must therefore limit the consequences of an accepted malicious file. The principle is never to let a received file become code, neither on the server nor in the browser."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Receive into a quarantine area, outside the web root and with no execute right.",
              "Analyse and transform in an isolated process, with no access to the internal network.",
              "Publish the transformed version under a generated name, in object storage.",
              "Serve from a separate domain, with restrictive headers."
            ]
          },
          {
            "t": "code",
            "lang": "text",
            "code": "Content-Type: application/octet-stream\nContent-Disposition: attachment; filename=\"document-8f2c.pdf\"\nX-Content-Type-Options: nosniff\nContent-Security-Policy: default-src 'none'; sandbox"
          },
          {
            "t": "p",
            "text": "`nosniff` forbids the browser from guessing a type other than the declared one, and `attachment` avoids direct display. Access remains subject to an authorisation check: a hard-to-guess name does not replace a control. Temporary signed links let the storage serve files without making it public."
          }
        ]
      },
      {
        "id": "verifier-envoi",
        "title": "Testing the feature like an adversary, safely",
        "blocks": [
          {
            "t": "p",
            "text": "Tests are run on a test environment you are responsible for, with harmless files that reveal behaviour without causing damage. The EICAR test file checks that antivirus scanning is wired up without handling real malware."
          },
          {
            "t": "list",
            "items": [
              "Forbidden extension, double extension and unusual case.",
              "Declared type differing from content.",
              "Name containing path separators or very long.",
              "Oversized file, and repeated uploads up to the quota.",
              "Access to another account’s file through its address."
            ]
          },
          {
            "t": "p",
            "text": "Each test expects a precise refusal and a log entry, without revealing technical details to the user. Keep these tests in the automated suite: a library or configuration change can reopen a flaw already fixed."
          }
        ]
      },
      {
        "id": "scenario-revue",
        "title": "Scenario: reviewing a CV submission form",
        "blocks": [
          {
            "t": "p",
            "text": "A company publishes a form accepting CVs. Files land in a shared folder that the recruitment team opens from their workstations. The main risk is not only the server: a booby-trapped document targets the person opening it."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Accept only PDF, with a maximum size and a per-address submission limit.",
              "Scan each file and convert it to a version without active content before viewing.",
              "Store outside the web root, under a generated name, keeping the original name as mere data.",
              "View in a viewer built into the application rather than from a share.",
              "Set a retention period, CVs being personal data."
            ]
          },
          {
            "t": "p",
            "text": "The review ends with the failure scenario: what happens if scanning is unavailable? The file must stay in quarantine, with a clear message to the recruiter, not be released unchecked."
          },
          {"t":"p","text":"Also check permissions: only the recruiters concerned view an opening’s files, and every view is logged. A candidate must never be able to guess the address of another’s document. Finally, plan actual deletion at the deadline, including copies and backups per the defined policy, and an answer to access or erasure requests from candidates. These requirements are tested like the others."},
          {"t":"p","text":"Record review decisions with their author, and accepted risks with a review date. A form change, such as adding a new format, triggers a new full review before release."},
          {"t":"p","text":"Finally, watch upload volumes and refusals: a sudden rise may signal automated abuse of the form."},
          {"t":"p","text":"Redo the review whenever a new file format is accepted."}
        ]
      }
    ],
    "useCases": [
      "Design profile picture uploads.",
      "Audit an existing attachment feature on your own application.",
      "Write refusal tests for an upload form."
    ],
    "commonMistakes": [
      "Trusting the supplied extension or Content-Type.",
      "Writing to disk with the original name.",
      "Storing in a folder where the server runs scripts.",
      "Protecting a file by the obscurity of its address alone."
    ],
    "bestPractices": [
      "Allow list, signature and re-encoding.",
      "Random name and storage outside the web root.",
      "Separate domain, nosniff and access control.",
      "Size limits, quotas and quarantine."
    ],
    "keyPoints": [
      "Everything the client announces can be forged.",
      "An uploaded file must never execute.",
      "The original name is a label, not a path.",
      "Every read checks access rights.",
      "No single check is enough."
    ]
  },
  "practice": [
    {
      "id": "photo",
      "kind": "guided",
      "title": "Design a picture upload",
      "context": [
        {
          "t": "p",
          "text": "Members of an association add a picture to their profile."
        }
      ],
      "steps": [
        "List the checks.",
        "Say where and under which name to store.",
        "Say how to serve the picture."
      ]
    },
    {
      "id": "audit",
      "kind": "analysis",
      "title": "Find the weaknesses",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "si content_type commence par \"image/\" :\n    écrire(\"/var/www/html/uploads/\" + nom_fourni)"
        }
      ],
      "steps": [
        "List the flaws.",
        "Propose the fix.",
        "Write two tests."
      ]
    },
      {
        "id": "labo-upload-review",
        "kind": "analysis",
        "title": "Reviewing a photo upload feature",
        "labId": "upload-review-lab",
        "context": [
          {
            "t": "p",
            "text": "Audit an upload feature before release."
          }
        ],
        "steps": [
          "Open the lab and note every defect.",
          "Propose the new pseudocode."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "Uploading supporting documents",
        "context": [
          {
            "t": "p",
            "text": "A test application must accept PDFs and images from users."
          }
        ],
        "steps": [
          "Define accepted types, size and names.",
          "Choose storage location and delivery method.",
          "Plan scanning and deletion."
        ]
      }
  ],
  "resources": [
    {
      "title": "OWASP — file upload cheat sheet",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html"
    },
    {
      "title": "OWASP — authorization cheat sheet",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    },
    {
      "title": "MDN — Content-Disposition",
      "source": "MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Disposition"
    },
    {
      "title": "CWE-434 — unrestricted upload",
      "source": "MITRE",
      "url": "https://cwe.mitre.org/data/definitions/434.html"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
