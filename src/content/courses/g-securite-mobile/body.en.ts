import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "g-securite-mobile",
  "lesson": {
  "intro": "A phone holds messages, photos, payment means and often the second authentication factor. It gets lost or stolen, joins unknown networks and runs apps from thousands of authors. The system protects a lot, but it cannot fix an app that writes a token in clear text or trusts everything it receives. This course is for those who build, test or buy a mobile app, with one rule: only analyse apps you own or for which you have written authorisation. The examples are fictitious and can be reproduced on a test device.",
  "sections": [
    {
      "id": "modele",
      "title": "The phone’s protection model",
      "blocks": [
        {
          "t": "p",
          "text": "Android and iOS isolate each app in a sandbox: it has its own file space and cannot read others’. On Android this isolation relies on separate Linux user identifiers and on SELinux. An app reaches the camera, location or contacts only with a permission, the most sensitive of which are requested during use and can be withdrawn."
        },
        {
          "t": "def",
          "term": "Sandbox",
          "text": "system-enforced compartment restricting an app to its own resources and the access it was granted."
        },
        {
          "t": "p",
          "text": "Apps are signed. The signature guarantees that an update comes from the same key holder as the installed version, not that the code is honest. Losing or leaking a signing key is therefore a serious incident. Official stores apply checks, but malicious apps sometimes get through, and installing from an unknown source removes that filter."
        },
        {
          "t": "p",
          "text": "Device encryption protects the data of a powered-off or locked phone, provided a solid unlock code exists. A rooted Android or jailbroken iOS device weakens the sandbox guarantees. An app may try to detect it, but the detection can be bypassed: it slows an attacker and must not be the only defence of a piece of data."
        },
        {
          "t": "table",
          "head": [
            "Protection",
            "What it covers",
            "What it does not cover"
          ],
          "rows": [
            [
              "Sandbox",
              "Reading by another app",
              "Flaws in your own code"
            ],
            [
              "Signature",
              "Update by a third party",
              "Intentions of the author"
            ],
            [
              "Device encryption",
              "Lost, locked phone",
              "Unlocked, compromised app"
            ]
          ]
        }
      ]
    },
    {
      "id": "donnees",
      "title": "Storing data without exposing it",
      "blocks": [
        {
          "t": "p",
          "text": "The best protection for data is not keeping it. Ask for each item: is it needed offline, for how long, and what happens if it leaks? What must stay goes into the app’s private space, never shared storage. Short secrets, such as a refresh token or a key, are protected by the iOS Keychain or by keys managed in Android Keystore."
        },
        {
          "t": "def",
          "term": "Android Keystore",
          "text": "service that generates and keeps keys the app can use without ever receiving their value, with hardware protection when the device offers it."
        },
        {
          "t": "p",
          "text": "The most common leaks come not from the database but from unintended copies: debug logs, app-switcher screenshots, clipboard, keyboard cache, automatic backup and crash reports sent to a third party. Each must be examined. A token written to a log “to debug” often stays there until the released version."
        },
        {
          "t": "code",
          "lang": "kotlin",
          "code": "// À proscrire : secret lisible dans les journaux et les préférences\nLog.d(\"auth\", \"token=$token\")\nprefs.edit().putString(\"token\", token).apply()\n\n// Préférer : chiffrer avec une clé non exportable du Keystore,\n// puis ne conserver que le texte chiffré dans l’espace privé",
          "caption": "Android example of what to fix"
        },
        {
          "t": "p",
          "text": "A key or password written in the code is not a secret: the app is in the user’s hands and can be decompiled. Obfuscation delays reading without preventing it. A key for a paid or administration service must stay on your server, which calls the service on behalf of the authenticated user. If an embedded key has been released, removing it from the code is not enough: it must be revoked."
        }
      ]
    },
    {
      "id": "echanges",
      "title": "Communications and authentication",
      "blocks": [
        {
          "t": "p",
          "text": "All exchanges go over TLS with certificate and name verification. Android blocks clear-text traffic by default for apps targeting recent versions, and iOS applies *App Transport Security*. Exceptions added during development, such as a `usesCleartextTraffic=\"true\"` attribute or accepting every certificate, are classic flaws that survive into production."
        },
        {
          "t": "def",
          "term": "Certificate pinning",
          "text": "restriction by which the app accepts only certain keys or authorities for a given server, beyond the system store."
        },
        {
          "t": "p",
          "text": "Pinning reduces the risk of a fraudulent certificate but creates an outage risk: if the key changes with no backup key planned, the installed app no longer connects. It is decided for high-stakes apps, with a tested rotation procedure. It replaces neither normal validation nor server-side authorization, and a user in control of their device can disable it."
        },
        {
          "t": "p",
          "text": "To sign in with an identity provider, a native app uses the system browser and the authorization code flow with PKCE, as RFC 8252 recommends. An embedded web view would let the app read the typed password. Local biometrics unlock a key or session on the device; they prove nothing to the server unless bound to a cryptographic operation it verifies."
        },
        {
          "t": "p",
          "text": "The server remains the only judge: price, rights, balance and limits are checked there. A modified app can send any request, which brings us back to API security. Tokens must be short-lived, revocable and tied to the user, and logout must invalidate them server-side, not merely erase them from the phone."
        }
      ]
    },
    {
      "id": "entrees",
      "title": "The application’s entry points",
      "blocks": [
        {
          "t": "p",
          "text": "An app receives data from other apps and from links. On Android, an activity, service, receiver or content provider marked `android:exported=\"true\"` can be invoked by any app, unless a permission protects it. Export only what is needed, and treat every received value as untrusted: type, length, expected values and the caller’s right."
        },
        {
          "t": "code",
          "lang": "xml",
          "code": "<activity android:name=\".AdminExportActivity\"\n          android:exported=\"true\" />\n\n<provider android:name=\".NotesProvider\"\n          android:authorities=\"test.exemple.notes\"\n          android:exported=\"false\" />",
          "caption": "A sensitive activity exposed to every app (fictitious)"
        },
        {
          "t": "p",
          "text": "Deep links open a specific screen. A custom scheme such as `myapp://` can be declared by several apps: it must never carry a secret. Verified links, *App Links* on Android and *Universal Links* on iOS, tie the app to a domain you control. Even verified, a link remains input: it must not by itself trigger a payment or an account change."
        },
        {
          "t": "p",
          "text": "Web views deserve the same rigour. Loading a remote page while exposing native functions to JavaScript gives that page, or whoever alters it, the app’s powers. Restrict loaded domains, disable local file access when not needed, and expose no native function to content you do not control."
        }
      ]
    },
    {
      "id": "donnees-perso",
      "title": "Privacy, dependencies and release",
      "blocks": [
        {
          "t": "p",
          "text": "A mobile app easily collects more than needed: device identifiers, precise location, contact list, usage statistics sent by an advertising library. For each collection, note the purpose, the basis that allows it, the retention period and the recipient. The GDPR requires processing only necessary data, and stores require a data collection statement that must match real behaviour, checked by observing the exchanges."
        },
        {
          "t": "p",
          "text": "The build chain is part of the attack surface. The release signing key must be kept outside the code repository, with restricted access and a procedure in case of loss. Dependencies are pinned to known versions, inventoried and monitored. The store build is produced by the pipeline, not on a developer’s machine, and its settings are checked automatically: debugging disabled, clear-text traffic forbidden, exported components matching the expected list."
        },
        {
          "t": "callout",
          "kind": "tip",
          "title": "A simple check to automate",
          "text": "Fail the build if the final manifest contains an exported component missing from an approved list. The check targets the merged manifest, because a library can add its own components and permissions."
        },
        {
          "t": "p",
          "text": "Finally, prepare the response to flaws discovered after release. Not all users update, and a vulnerable version stays installed for months. The server must be able to refuse versions that are too old, revoke tokens and disable a feature remotely. Publish a way to report a vulnerability, and keep a record of distributed versions with their components to know quickly who is affected."
        }
      ]
    },
    {
      "id": "revue",
      "title": "Running an application review",
      "blocks": [
        {
          "t": "p",
          "text": "The OWASP MASVS standard organises requirements by domain: storage, cryptography, authentication, network, platform interaction, code, resilience against reverse engineering and privacy. The related testing guide, MASTG, describes how to verify them. First set the requirement level according to data and functions: a product catalogue and a banking app do not call for the same effort."
        },
        {
          "t": "p",
          "text": "A review combines reading the configuration, reading the code, observing on a test device with fictitious accounts and examining the exchanges with the server. In the `AndroidManifest.xml` file, note permissions, exported components, `debuggable` and `allowBackup` attributes and network configuration. On iOS, read `Info.plist` and transport exceptions."
        },
        {
          "t": "example",
          "title": "Writing an actionable finding",
          "blocks": [
            {
              "t": "p",
              "text": "“The session token is written to the log at each sign-in (version 3.2, sign-in screen). Anyone with access to the log can take over the session for its thirty-day lifetime. Remove the write, add a continuous integration check, shorten the token lifetime and revoke issued tokens.” The finding gives the evidence, impact, condition for exploitation and fix."
            }
          ]
        },
        {
          "t": "p",
          "text": "Severity takes the condition into account: reading a private file often requires a compromised device or a backup, whereas an exported component can be attacked from any installed app. Also check third-party libraries, which inherit your app’s permissions and may collect data you did not intend. Keep an inventory and read their data collection statements."
        }
      ]
    }
  ],
  "useCases": [
    "A team checks before release that no sensitive component is exported and debug mode is off.",
    "A buyer asks a vendor for review evidence on the app that will process its employees’ data.",
    "An analyst examines an internal app after a lost phone to know which data was readable."
  ],
  "commonMistakes": [
    "Putting a secret key in the app and relying on obfuscation.",
    "Accepting all certificates during testing and releasing it that way.",
    "Trusting a check performed only on the phone.",
    "Leaving tokens or personal data in logs."
  ],
  "bestPractices": [
    "Keep only necessary data on the device, protected with the Keychain or Keystore.",
    "Export no component without need and validate every input.",
    "Verify the configuration of the released build, not only the source code.",
    "Plan revocation: tokens, keys and minimum version accepted by the server."
  ],
  "keyPoints": [
    "The sandbox protects from other apps, not from your own mistakes.",
    "Anything inside the app can be read by whoever holds it.",
    "Links, intents and web views are untrusted inputs.",
    "Rights and amounts are decided on the server."
  ]
},
  "practice": [
  {
    "id": "inventaire",
    "kind": "guided",
    "title": "Map the data of an application",
    "context": [
      {
        "t": "p",
        "text": "An expense app stores receipts, the employee’s name, a session token and the last position."
      }
    ],
    "steps": [
      "For each item, say whether it must stay on the device.",
      "State its location and protection.",
      "List three unintended copies to check."
    ]
  },
  {
    "id": "manifeste",
    "kind": "analysis",
    "labId": "mobile-manifest-lab",
    "title": "Review an app’s configuration",
    "context": [
      {
        "t": "p",
        "text": "Open the related lab: manifest, network configuration and log excerpt of a fictitious app."
      }
    ],
    "steps": [
      "Note the dangerous settings.",
      "Rank them by condition of exploitation.",
      "Propose fixes."
    ]
  },
  {
    "id": "cas",
    "kind": "case",
    "title": "Case study: a payment key in the released app",
    "context": [
      {
        "t": "p",
        "text": "A researcher reports that a secret key of your payment provider is in the app available in the store."
      }
    ],
    "steps": [
      "Say what to do within the hour.",
      "Propose the corrected architecture.",
      "Say how to handle old versions."
    ]
  }
],
  "questions": questions,
  "resources": [
  {
    "title": "OWASP MASVS and MASTG",
    "source": "OWASP",
    "url": "https://mas.owasp.org/"
  },
  {
    "title": "Android: security tips for developers",
    "source": "Android Developers",
    "url": "https://developer.android.com/privacy-and-security/security-tips"
  },
  {
    "title": "Android Keystore",
    "source": "Android Developers",
    "url": "https://developer.android.com/privacy-and-security/keystore"
  },
  {
    "title": "RFC 8252: OAuth 2.0 for native apps",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc8252"
  }
]
};
