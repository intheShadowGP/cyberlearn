// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "mob-q1",
    "prompt": "What is an app sandbox for?",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To verify the honesty of its publisher"
      },
      {
        "id": "b",
        "text": "To encrypt its exchanges with the server"
      },
      {
        "id": "c",
        "text": "To fence it off from other apps’ data"
      },
      {
        "id": "d",
        "text": "To fix flaws in the app’s own code"
      }
    ]
  },
  {
    "id": "mob-q2",
    "prompt": "What does an app signature guarantee?",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "That data is encrypted at rest"
      },
      {
        "id": "b",
        "text": "That an update comes from the same key"
      },
      {
        "id": "c",
        "text": "That the code contains no flaw at all"
      },
      {
        "id": "d",
        "text": "That the publisher is a real company"
      }
    ]
  },
  {
    "id": "mob-q3",
    "prompt": "An app published on an official store is necessarily harmless.",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "mob-q4",
    "prompt": "Detection of a rooted or jailbroken device can be bypassed and must not be the only protection.",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q5",
    "prompt": "Why does an embedded third-party library deserve review?",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It cannot access the network"
      },
      {
        "id": "b",
        "text": "It is always signed by the store"
      },
      {
        "id": "c",
        "text": "It runs outside the system sandbox"
      },
      {
        "id": "d",
        "text": "It inherits the app’s permissions"
      }
    ]
  },
  {
    "id": "mob-q6",
    "prompt": "Which statements about permissions are correct?",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Permissions replace server-side authorization"
      },
      {
        "id": "b",
        "text": "A granted permission protects against code flaws"
      },
      {
        "id": "c",
        "text": "The most sensitive ones can be withdrawn by the user"
      },
      {
        "id": "d",
        "text": "Only the necessary ones should be requested"
      }
    ]
  },
  {
    "id": "mob-q7",
    "prompt": "Where to protect a refresh token on Android?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Encrypted with a Keystore key"
      },
      {
        "id": "b",
        "text": "In the clipboard, then cleared"
      },
      {
        "id": "c",
        "text": "In the source code, as a constant"
      },
      {
        "id": "d",
        "text": "In the shared downloads storage"
      }
    ]
  },
  {
    "id": "mob-q8",
    "prompt": "A secret key obfuscated in the app stays confidential.",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "mob-q9",
    "prompt": "Logs and crash reports can disclose sensitive data.",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q10",
    "prompt": "What is wrong with this code?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "context": {
      "lang": "kotlin",
      "code": "Log.d(\"auth\", \"token=$token\")"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The logging function is too slow here"
      },
      {
        "id": "b",
        "text": "The token is written in clear text to the log"
      },
      {
        "id": "c",
        "text": "The token should be written twice"
      },
      {
        "id": "d",
        "text": "The tag name is too short"
      }
    ]
  },
  {
    "id": "mob-q11",
    "prompt": "What best protects sensitive data not needed offline?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Base64-encode it before writing"
      },
      {
        "id": "b",
        "text": "Keep it in a hidden file"
      },
      {
        "id": "c",
        "text": "Do not keep it on the device"
      },
      {
        "id": "d",
        "text": "Split it across several preferences"
      }
    ]
  },
  {
    "id": "mob-q12",
    "prompt": "Which are unintended copies to check?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The signature of the released app"
      },
      {
        "id": "b",
        "text": "The keyboard input cache"
      },
      {
        "id": "c",
        "text": "The system’s automatic backup"
      },
      {
        "id": "d",
        "text": "App-switcher screenshots"
      }
    ]
  },
  {
    "id": "mob-q13",
    "prompt": "A secret key was released in a version. What first?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Revoke and replace it"
      },
      {
        "id": "b",
        "text": "Remove it from the code and release"
      },
      {
        "id": "c",
        "text": "Rename the variable holding it"
      },
      {
        "id": "d",
        "text": "Wait for phones to update"
      }
    ]
  },
  {
    "id": "mob-q14",
    "prompt": "What is certificate pinning?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Disabling hostname verification"
      },
      {
        "id": "b",
        "text": "Copying the server private key into the app"
      },
      {
        "id": "c",
        "text": "Accepting any certificate shown to the client"
      },
      {
        "id": "d",
        "text": "Accepting only certain keys for a server"
      }
    ]
  },
  {
    "id": "mob-q15",
    "prompt": "Pinning without a backup key can render an installed app unusable.",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q16",
    "prompt": "Why open the system browser to sign in with an identity provider?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sign-in becomes possible offline"
      },
      {
        "id": "b",
        "text": "The server no longer checks the code"
      },
      {
        "id": "c",
        "text": "The app never sees the password"
      },
      {
        "id": "d",
        "text": "The token then never expires"
      }
    ]
  },
  {
    "id": "mob-q17",
    "prompt": "Which acronym names the OAuth extension protecting a native app’s authorization code?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "mob-q18",
    "prompt": "What risk does this declaration create?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "context": {
      "lang": "xml",
      "code": "<activity android:name=\".AdminExport\" android:exported=\"true\" />"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Any app can open this screen"
      },
      {
        "id": "b",
        "text": "Network traffic goes in clear text"
      },
      {
        "id": "c",
        "text": "Only the administrator can open it"
      },
      {
        "id": "d",
        "text": "The screen can never be displayed"
      }
    ]
  },
  {
    "id": "mob-q19",
    "prompt": "A custom URL scheme is reserved for one app and can carry a secret.",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q20",
    "prompt": "What does a verified link (App Links, Universal Links) add?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It encrypts the app’s local storage"
      },
      {
        "id": "b",
        "text": "It ties the app to a controlled domain"
      },
      {
        "id": "c",
        "text": "It makes parameter validation unnecessary"
      },
      {
        "id": "d",
        "text": "It authorises payments without confirmation"
      }
    ]
  },
  {
    "id": "mob-q21",
    "prompt": "A web view loads an external site and exposes a native file-reading function. What risk?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The remote page can no longer be displayed"
      },
      {
        "id": "b",
        "text": "The server loses the ability to check rights"
      },
      {
        "id": "c",
        "text": "The system revokes the app signature"
      },
      {
        "id": "d",
        "text": "The remote page can read the app’s files"
      }
    ]
  },
  {
    "id": "mob-q22",
    "prompt": "An app computes the final price and the server accepts it as is. What flaw?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A badly configured server certificate"
      },
      {
        "id": "b",
        "text": "A business decision left to the client"
      },
      {
        "id": "c",
        "text": "An excessive camera permission"
      },
      {
        "id": "d",
        "text": "A keyboard cache left enabled"
      }
    ]
  },
  {
    "id": "mob-q23",
    "prompt": "Accepting all certificates for testing is harmless even if released that way.",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "mob-q24",
    "prompt": "Which standard organises mobile app security requirements?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "CIS Controls"
      },
      {
        "id": "b",
        "text": "IEC 62443"
      },
      {
        "id": "c",
        "text": "PCI PTS HSM"
      },
      {
        "id": "d",
        "text": "OWASP MASVS"
      }
    ]
  },
  {
    "id": "mob-q25",
    "prompt": "Which file declares an Android app’s components and permissions?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Info.plist"
      },
      {
        "id": "b",
        "text": "package-lock.json"
      },
      {
        "id": "c",
        "text": "AndroidManifest.xml"
      },
      {
        "id": "d",
        "text": "robots.txt"
      }
    ]
  },
  {
    "id": "mob-q26",
    "prompt": "Which Android attribute, left `true`, allows debugging the released build?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "mob-q27",
    "prompt": "What must an actionable review finding contain?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The impact and condition of exploitation"
      },
      {
        "id": "b",
        "text": "The proposed fix"
      },
      {
        "id": "c",
        "text": "The name of the developer at fault"
      },
      {
        "id": "d",
        "text": "The observed evidence and version concerned"
      }
    ]
  },
  {
    "id": "mob-q28",
    "prompt": "A review must cover the distributed build’s configuration, not only the source code.",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q29",
    "prompt": "How would you decide the requirement level for an app?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "mob-q30",
    "prompt": "A work phone is lost. What do you examine for an internal app?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "mob-q31",
    "prompt": "Which finding is easiest to exploit from another installed app?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A sensitive component exported without permission"
      },
      {
        "id": "b",
        "text": "An unencrypted private file of the app"
      },
      {
        "id": "c",
        "text": "A forgotten comment in the source code"
      },
      {
        "id": "d",
        "text": "An old version of an interface icon"
      }
    ]
  },
  {
    "id": "mob-q32",
    "prompt": "What does a locally validated fingerprint prove to the server without a cryptographic link?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The civil identity of the person at the screen"
      },
      {
        "id": "b",
        "text": "Nothing: the server cannot verify it"
      },
      {
        "id": "c",
        "text": "That the device was never compromised"
      },
      {
        "id": "d",
        "text": "That the network in use is trustworthy"
      }
    ]
  },
  {
    "id": "mob-q33",
    "prompt": "What should a well-designed logout do?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Only clear the displayed screen"
      },
      {
        "id": "b",
        "text": "Keep the token for next time"
      },
      {
        "id": "c",
        "text": "Invalidate the token server-side too"
      },
      {
        "id": "d",
        "text": "Change the app icon"
      }
    ]
  },
  {
    "id": "mob-q34",
    "prompt": "Which Apple mechanism keeps an app’s small secrets?",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The Info.plist file"
      },
      {
        "id": "b",
        "text": "The universal clipboard"
      },
      {
        "id": "c",
        "text": "The downloads folder"
      },
      {
        "id": "d",
        "text": "The Keychain"
      }
    ]
  },
  {
    "id": "mob-q35",
    "prompt": "Why plan a server-side minimum accepted version?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To shut out versions with known flaws"
      },
      {
        "id": "b",
        "text": "To encrypt the local database"
      },
      {
        "id": "c",
        "text": "To force users to change phones"
      },
      {
        "id": "d",
        "text": "To remove the need for authentication"
      }
    ]
  },
  {
    "id": "mob-q36",
    "prompt": "Device encryption protects an unlocked, compromised app.",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q37",
    "prompt": "With what should an app be observed during a review?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An app copied without authorisation"
      },
      {
        "id": "b",
        "text": "The personal phone of a real customer"
      },
      {
        "id": "c",
        "text": "A test device and fictitious accounts"
      },
      {
        "id": "d",
        "text": "Users’ production accounts"
      }
    ]
  },
  {
    "id": "mob-q38",
    "prompt": "How to protect a content provider that need not serve other apps?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Encrypt only its authority"
      },
      {
        "id": "b",
        "text": "Give it a long, complex name"
      },
      {
        "id": "c",
        "text": "Put it inside a web view"
      },
      {
        "id": "d",
        "text": "Declare it not exported"
      }
    ]
  },
  {
    "id": "mob-q39",
    "prompt": "What risk does enabled `android:allowBackup` create with sensitive data?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A component exported automatically"
      },
      {
        "id": "b",
        "text": "Data copied off the device"
      },
      {
        "id": "c",
        "text": "A server certificate wrongly accepted"
      },
      {
        "id": "d",
        "text": "A permission granted without asking"
      }
    ]
  },
  {
    "id": "mob-q40",
    "prompt": "Installing an app outside the official store mainly:",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Removes a layer of vetting"
      },
      {
        "id": "b",
        "text": "Makes signing unnecessary"
      },
      {
        "id": "c",
        "text": "Disables the sandbox"
      },
      {
        "id": "d",
        "text": "Wipes the phone data"
      }
    ]
  }
];
