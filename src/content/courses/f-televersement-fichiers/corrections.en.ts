// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "f-televersement-fichiers",
  questions: {
    "f-upload-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "A file interpreted as a script hands its author control of the server.",
      "whyWrong": {
        "c": "The annoyance has no security consequence.",
        "b": "The annoyance opens no access to the server.",
        "d": "Readability compromises nothing."
      }
    },
    "f-upload-q2": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Availability, victims’ browsers and file integrity are all at stake.",
      "whyWrong": {
        "e": "An upload does not act on the certificate.",
        "c": "Receiving a file does not change DNS."
      }
    },
    "f-upload-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Image metadata can record the place and the device used to take it."
    },
    "f-upload-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "A few kilobytes can turn into gigabytes and fill up the disk.",
      "whyWrong": {
        "d": "Hardware is not targeted that way.",
        "a": "Encryption creates no such volume.",
        "b": "A broken archive does not expand."
      }
    },
    "f-upload-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "A request can be sent without going through the page: only the server decides.",
      "whyWrong": {
        "a": "Page code can be modified.",
        "c": "Encryption does not validate content.",
        "b": "It lets normal uploads through."
      }
    },
    "f-upload-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "Anything not planned is refused, including formats nobody thought of.",
      "whyWrong": {
        "d": "A forgotten variant gets through.",
        "c": "Size says nothing about type.",
        "a": "The criterion has no security meaning."
      }
    },
    "f-upload-q7": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The client writes whatever value it likes: it attests nothing about content."
    },
    "f-upload-q8": {
      "type": "single",
      "correct": "c",
      "explanation": "Only the pixels are kept, in a new file produced by the application.",
      "whyWrong": {
        "d": "No processing judges intent.",
        "a": "The format remains readable.",
        "b": "Decoding a giant image is costly."
      }
    },
    "f-upload-q9": {
      "type": "short",
      "accepted": [
        "signature",
        "magic number"
      ],
      "explanation": "The signature helps spot a file whose content does not match its extension."
    },
    "f-upload-q10": {
      "type": "multi",
      "correct": [
        "b",
        "d",
        "e"
      ],
      "explanation": "Several independent checks make up for the limits of each one.",
      "whyWrong": {
        "c": "The sender chooses it, so it proves nothing.",
        "a": "The client can forge that value."
      }
    },
    "f-upload-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "This avoids collisions, path traversal and booby-trapped names.",
      "whyWrong": {
        "b": "It may contain a hostile path.",
        "d": "Two uploads would overwrite each other.",
        "c": "It would be identical for everyone."
      }
    },
    "f-upload-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "The sequence climbs up the tree and may overwrite a sensitive file.",
      "whyWrong": {
        "a": "A path does not affect speed.",
        "d": "No encryption is triggered.",
        "c": "The size stays the same."
      }
    },
    "f-upload-q13": {
      "type": "short",
      "accepted": [
        "path traversal",
        "directory traversal"
      ],
      "explanation": "Path traversal is prevented by never building a path from user input."
    },
    "f-upload-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "Even a malicious file can then be neither called nor run directly.",
      "whyWrong": {
        "c": "The server might interpret them.",
        "a": "An overwrite would be critical.",
        "b": "Any address would reach them."
      }
    },
    "f-upload-q15": {
      "type": "truefalse",
      "correct": true,
      "explanation": "It helps the user without ever being used to build a path on disk."
    },
    "f-upload-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "Origin isolation protects the signed-in user’s cookies and actions.",
      "whyWrong": {
        "b": "Compression is not involved.",
        "d": "Quotas remain necessary.",
        "a": "Checks remain useful."
      }
    },
    "f-upload-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "A file announced as a picture will not be reinterpreted as script.",
      "whyWrong": {
        "c": "Downloads remain possible.",
        "d": "Encryption is the job of TLS.",
        "a": "A header does not alter the file."
      }
    },
    "f-upload-q18": {
      "type": "single",
      "correct": "d",
      "explanation": "The attachment disposition avoids interpreting the content within the page.",
      "whyWrong": {
        "b": "It governs caching.",
        "a": "It states a language preference.",
        "c": "It controls referrer information."
      }
    },
    "f-upload-q19": {
      "type": "truefalse",
      "correct": true,
      "explanation": "SVG is an active XML format: shown on your domain, its script can run."
    },
    "f-upload-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "History, logs and messages carry addresses: the right must be checked.",
      "whyWrong": {
        "d": "Guessing is not the only way to get it.",
        "b": "TLS protects transit, not authorisation.",
        "c": "Any file type may be sensitive."
      }
    },
    "f-upload-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "The server does not check the resource belongs to the requesting person.",
      "whyWrong": {
        "b": "No command is injected.",
        "d": "The certificate plays no part.",
        "c": "Performance is not concerned."
      }
    },
    "f-upload-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "The limit protects availability of the service for all other users.",
      "whyWrong": {
        "a": "A quota limits, it does not oblige.",
        "c": "Visibility is not involved.",
        "d": "No copy is produced."
      }
    },
    "f-upload-q23": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "These bounds prevent saturation and writing outside the intended area.",
      "whyWrong": {
        "a": "Language creates no danger.",
        "e": "Timing bounds nothing."
      }
    },
    "f-upload-q24": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It lowers the risk but misses recent or targeted threats, so layer checks."
    },
    "f-upload-q25": {
      "type": "short",
      "accepted": [
        "quarantine"
      ],
      "explanation": "Quarantine prevents a file being downloaded before it has been scanned."
    },
    "f-upload-q26": {
      "type": "single",
      "correct": "d",
      "explanation": "Abuse can be investigated without copying sensitive data into logs.",
      "whyWrong": {
        "b": "Logs would become sensitive.",
        "a": "A secret is never logged.",
        "c": "Any inquiry would be impossible."
      }
    },
    "f-upload-q27": {
      "type": "single",
      "correct": "c",
      "explanation": "What is no longer kept can neither leak nor take up any space.",
      "whyWrong": {
        "d": "Leak risk would pile up.",
        "a": "Publishing would expose data.",
        "b": "That does not remove them."
      }
    },
    "f-upload-q28": {
      "type": "single",
      "correct": "b",
      "explanation": "The fewer formats, the less processing and the fewer surprises possible.",
      "whyWrong": {
        "a": "The sender is not trusted.",
        "c": "A browser does not set policy.",
        "d": "Space does not define the need."
      }
    },
    "f-upload-q29": {
      "type": "open",
      "model": "Format list, size limit, signature, quarantine and scanning, random name, storage outside the web root, ownership check on each read, attachment and nosniff headers, logging and retention.",
      "criteria": [
        "Checks on receipt",
        "Safe storage and naming",
        "Verified access and headers"
      ],
      "explanation": "Several independent barriers prevent a single mistake from being enough."
    },
    "f-upload-q30": {
      "type": "open",
      "model": "The extension proves nothing about content and the name can be forged. Add signature, re-encoding, limits, random name, non-executable storage and access control.",
      "criteria": [
        "Explains possible forgery",
        "Proposes additional checks",
        "Covers storage or serving"
      ],
      "explanation": "Defence in depth beats a single filter that is easy to fool."
    },
    "f-upload-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "The second account must be refused: that is the expected result written first.",
      "whyWrong": {
        "d": "That checks no permission.",
        "b": "A cache does not decide access.",
        "c": "Language has no effect on rights."
      }
    },
    "f-upload-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Bound the dimensions before full decoding, not only the file weight."
    },
    "f-upload-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It is precisely what lets an uploaded file turn into a command."
    },
    "f-upload-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "Testing without permission is illegal, even with good intentions in mind.",
      "whyWrong": {
        "b": "Reachability is not permission.",
        "c": "Competition grants no right.",
        "a": "A missing form permits nothing."
      }
    },
    "f-upload-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "Re-encoding discards the added code and, failing that, nothing would run it.",
      "whyWrong": {
        "d": "The first bytes are those of a picture.",
        "b": "An extension does not reveal content.",
        "a": "The sender may be the attacker."
      }
    },
    "f-upload-q36": {
      "type": "single",
      "correct": "d",
      "explanation": "Protection depends on configuration, which may change while the code does not.",
      "whyWrong": {
        "c": "No spontaneous renaming happens.",
        "a": "Accounts are not affected.",
        "b": "A server change retires no format."
      }
    },
    "f-upload-q37": {
      "type": "truefalse",
      "correct": true,
      "explanation": "It processes hostile data: a flaw in decoding can be exploited by an upload."
    },
    "f-upload-q38": {
      "type": "single",
      "correct": "a",
      "explanation": "Copies may stay cached: you must know who acts and how to purge them.",
      "whyWrong": {
        "b": "The file would stay available.",
        "d": "The measure would be disproportionate.",
        "c": "The content would stay reachable at its new address."
      }
    },
    "f-upload-q39": {
      "type": "single",
      "correct": "b",
      "explanation": "Both readings deserve a human look before blocking or widening the list.",
      "whyWrong": {
        "c": "A refusal is not a hardware error.",
        "a": "It measures no performance.",
        "d": "The domain plays no part."
      }
    },
    "f-upload-q40": {
      "type": "short",
      "accepted": [
        "attachment"
      ],
      "explanation": "With attachment the browser offers to save instead of displaying the content."
    }
  },
};
