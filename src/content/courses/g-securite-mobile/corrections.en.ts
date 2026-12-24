// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "g-securite-mobile",
  questions: {
    "mob-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "The system limits each app to its own resources and granted access.",
      "whyWrong": {
        "d": "The sandbox does not analyse code.",
        "b": "That is the role of TLS.",
        "a": "No technical mechanism guarantees that."
      }
    },
    "mob-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "It links successive versions to the same key holder. It says nothing about code quality.",
      "whyWrong": {
        "c": "A signed app can still be flawed.",
        "a": "Signing does not encrypt data.",
        "d": "A key can be created by anyone."
      }
    },
    "mob-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Store checks reduce the risk without eliminating it. Care is still needed before installing."
    },
    "mob-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "It runs on a device the attacker controls. They can therefore neutralise it."
    },
    "mob-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Its code acts with the same rights as yours and may collect data.",
      "whyWrong": {
        "c": "It stays within the app process.",
        "b": "It is included in your signature.",
        "a": "It can open connections like the app."
      }
    },
    "mob-q6": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "Least privilege also applies to mobile permissions. Ask for the useful minimum only.",
      "whyWrong": {
        "b": "A permission grants access, it fixes nothing.",
        "a": "The server decides independently of the phone."
      }
    },
    "mob-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "The key is not exportable and the ciphertext stays in private space.",
      "whyWrong": {
        "d": "That storage is readable by other apps.",
        "c": "Code can be decompiled and the token is per user.",
        "b": "The clipboard is shared between apps."
      }
    },
    "mob-q8": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Obfuscation delays reading but does not prevent it. An embedded key must be considered public."
    },
    "mob-q9": {
      "type": "truefalse",
      "correct": true,
      "explanation": "They are unintended copies, sometimes sent to third parties."
    },
    "mob-q10": {
      "type": "single",
      "correct": "b",
      "explanation": "Anyone with access to the log obtains the token. A log is not a safe place.",
      "whyWrong": {
        "a": "Performance is not the issue.",
        "d": "The tag has no security effect.",
        "c": "Repeating it would worsen the leak."
      }
    },
    "mob-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "What is not stored cannot leak from the device. This is also the minimisation principle.",
      "whyWrong": {
        "b": "A hidden file is still readable.",
        "d": "The pieces can be reassembled.",
        "a": "Encoding is not encryption."
      }
    },
    "mob-q12": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "These mechanisms duplicate data without explicit action from business code.",
      "whyWrong": {
        "a": "The signature contains no user data."
      }
    },
    "mob-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Old copies remain readable: only revocation makes them useless.",
      "whyWrong": {
        "b": "The key stays valid in distributed copies.",
        "c": "The value can still be extracted.",
        "d": "An attacker does not wait for updates."
      }
    },
    "mob-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "The app restricts trust beyond the system store. It is a deliberate restriction.",
      "whyWrong": {
        "c": "That is the opposite of a restriction.",
        "b": "The private key never leaves the server.",
        "a": "That would be a serious flaw."
      }
    },
    "mob-q15": {
      "type": "truefalse",
      "correct": true,
      "explanation": "If the server key changes, the old app refuses to connect. Rotation must be planned in advance."
    },
    "mob-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "Typing happens outside the app, as RFC 8252 recommends. The password stays with the provider.",
      "whyWrong": {
        "a": "The network is still required.",
        "b": "The code is still checked, with PKCE.",
        "d": "Lifetime stays limited."
      }
    },
    "mob-q17": {
      "type": "short",
      "accepted": [
        "pkce"
      ],
      "explanation": "PKCE binds the code to a temporary secret created by the app that started the flow."
    },
    "mob-q18": {
      "type": "single",
      "correct": "a",
      "explanation": "An exported component without permission accepts calls from other apps.",
      "whyWrong": {
        "c": "No permission restricts the call.",
        "d": "The screen remains displayable.",
        "b": "The attribute has nothing to do with the network."
      }
    },
    "mob-q19": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Several apps can declare the same scheme. Nothing guarantees which app receives it."
    },
    "mob-q20": {
      "type": "single",
      "correct": "b",
      "explanation": "The system verifies the association between domain and app. Received data still needs validation.",
      "whyWrong": {
        "c": "Parameters remain untrusted input.",
        "a": "Storage is not concerned.",
        "d": "A sensitive action is always confirmed."
      }
    },
    "mob-q21": {
      "type": "single",
      "correct": "d",
      "explanation": "The page’s JavaScript gets the powers the app exposes. Expose nothing to uncontrolled content.",
      "whyWrong": {
        "a": "Display is not prevented.",
        "c": "The signature is unaffected.",
        "b": "Server checks remain."
      }
    },
    "mob-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "A modified app can send any price. The server must recompute the amount.",
      "whyWrong": {
        "a": "The certificate does not change the logic.",
        "c": "The permission is unrelated to the price.",
        "d": "The cache does not decide the amount."
      }
    },
    "mob-q23": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Any intermediary can then read and alter the exchanges. The protection of TLS disappears."
    },
    "mob-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "MASVS defines requirements, MASTG describes the related tests.",
      "whyWrong": {
        "a": "These are general organisational safeguards.",
        "c": "It targets hardware modules.",
        "b": "It targets industrial systems."
      }
    },
    "mob-q25": {
      "type": "single",
      "correct": "c",
      "explanation": "The manifest lists components, permissions and app attributes.",
      "whyWrong": {
        "a": "That is the iOS configuration file.",
        "b": "It locks JavaScript dependencies.",
        "d": "It guides web crawlers."
      }
    },
    "mob-q26": {
      "type": "short",
      "accepted": [
        "debuggable",
        "android:debuggable"
      ],
      "explanation": "`android:debuggable` must be disabled in the distributed build."
    },
    "mob-q27": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Evidence, impact, condition and fix allow decision and action.",
      "whyWrong": {
        "c": "A finding targets the flaw, not a person."
      }
    },
    "mob-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The build may add settings not seen when reading code. The produced package must therefore be examined."
    },
    "mob-q29": {
      "type": "open",
      "model": "By inventorying data and functions, the impact of a leak or fraud, applicable obligations and plausible threats, then choosing which MASVS domains to verify and how deeply.",
      "criteria": [
        "Sensitive data and functions",
        "Impact and threats",
        "Explicit choice of checks"
      ],
      "explanation": "Effort is proportionate to risk, in writing. The decision and its reasons are recorded."
    },
    "mob-q30": {
      "type": "open",
      "model": "What data was kept and how it was protected, whether lock and encryption were active, sessions and tokens to revoke, access made since the loss and available remote wipe.",
      "criteria": [
        "Local data and protection",
        "Session revocation",
        "Checking access since the loss"
      ],
      "explanation": "The response combines device, app and server. None of the three is enough alone."
    },
    "mob-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "The call is direct, with no compromised device. A malicious app is enough.",
      "whyWrong": {
        "b": "The sandbox protects it from other apps.",
        "d": "An icon grants no access to anything.",
        "c": "It is not reachable at run time."
      }
    },
    "mob-q32": {
      "type": "single",
      "correct": "b",
      "explanation": "Without a verified cryptographic operation, it is merely a client claim.",
      "whyWrong": {
        "a": "Local biometrics transmit no such proof.",
        "c": "Biometrics do not attest integrity.",
        "d": "The network is outside this check."
      }
    },
    "mob-q33": {
      "type": "single",
      "correct": "c",
      "explanation": "Otherwise a copied token would remain usable after logout. The server must refuse it afterwards.",
      "whyWrong": {
        "a": "The session would stay active.",
        "d": "The icon has no effect.",
        "b": "That is the opposite of logging out."
      }
    },
    "mob-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "The Keychain is designed for secrets, with protection classes.",
      "whyWrong": {
        "c": "It is designed for shared files.",
        "a": "It ships with the app and is readable.",
        "b": "It is shared between apps and devices."
      }
    },
    "mob-q35": {
      "type": "single",
      "correct": "a",
      "explanation": "Not all users update: the server can refuse a dangerous version.",
      "whyWrong": {
        "c": "The server cannot impose hardware on anyone.",
        "d": "Authentication remains necessary.",
        "b": "The server does not act on the local database."
      }
    },
    "mob-q36": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Once unlocked, the system decrypts data for authorised processes."
    },
    "mob-q37": {
      "type": "single",
      "correct": "c",
      "explanation": "This avoids exposing real data and leaving the authorised scope.",
      "whyWrong": {
        "b": "Personal data would be exposed.",
        "d": "Tests could harm people.",
        "a": "That is outside the legal framework."
      }
    },
    "mob-q38": {
      "type": "single",
      "correct": "d",
      "explanation": "`android:exported=\"false\"` forbids access by other apps. This is the setting to check during review.",
      "whyWrong": {
        "b": "A name can be found in the manifest.",
        "c": "That makes no technical sense.",
        "a": "The authority is public in the manifest."
      }
    },
    "mob-q39": {
      "type": "single",
      "correct": "b",
      "explanation": "Backup may carry off app files: disable or restrict it. Sensitive data must be excluded from it.",
      "whyWrong": {
        "c": "Backup does not affect TLS.",
        "d": "Permissions are separate.",
        "a": "Component export is separate."
      }
    },
    "mob-q40": {
      "type": "single",
      "correct": "a",
      "explanation": "The app is still sandboxed and signed, but has had no store vetting.",
      "whyWrong": {
        "c": "Sandboxing still applies.",
        "d": "No wipe takes place.",
        "b": "A signature is still required."
      }
    }
  },
};
