import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "f-upload-q1",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-risk"
    ],
    "p": "What is the worst risk of a poorly protected upload?",
    "o": [
      "Execution of the file by the server",
      "A slight delay in displaying the page",
      "An upload wrongly refused to a member",
      "A file name that is too long to read"
    ],
    "e": "A file interpreted as a script hands its author control of the server.",
    "w": {
      "1": "The annoyance has no security consequence.",
      "2": "The annoyance opens no access to the server.",
      "3": "Readability compromises nothing."
    }
  },
  {
    "id": "f-upload-q2",
    "t": "multi",
    "d": 2,
    "s": [
      "f-upload-risk"
    ],
    "p": "Which risks does a file upload create? (several answers)",
    "o": [
      "Filling the disk",
      "Script in another user’s browser",
      "Overwriting existing files",
      "Expiry of the TLS certificate",
      "A change of the site’s DNS record"
    ],
    "k": 3,
    "e": "Availability, victims’ browsers and file integrity are all at stake.",
    "w": {
      "3": "An upload does not act on the certificate.",
      "4": "Receiving a file does not change DNS."
    }
  },
  {
    "id": "f-upload-q3",
    "t": "truefalse",
    "d": 1,
    "s": [
      "f-upload-risk"
    ],
    "p": "An uploaded photo may contain its author’s GPS position.",
    "v": true,
    "e": "Image metadata can record the place and the device used to take it."
  },
  {
    "id": "f-upload-q4",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-risk",
      "f-upload-limit"
    ],
    "p": "What is a decompression bomb?",
    "o": [
      "A small archive with enormous content",
      "A file that heats an idle processor",
      "An archive protected by a password",
      "A compressed folder that fails to open"
    ],
    "e": "A few kilobytes can turn into gigabytes and fill up the disk.",
    "w": {
      "1": "Hardware is not targeted that way.",
      "2": "Encryption creates no such volume.",
      "3": "A broken archive does not expand."
    }
  },
  {
    "id": "f-upload-q5",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-validate"
    ],
    "p": "Does an extension check written in page JavaScript protect the server?",
    "o": [
      "No, the server must check again",
      "Yes, nobody can ever bypass it",
      "Yes, provided the page uses HTTPS",
      "No, it prevents any upload at all"
    ],
    "e": "A request can be sent without going through the page: only the server decides.",
    "w": {
      "1": "Page code can be modified.",
      "2": "Encryption does not validate content.",
      "3": "It lets normal uploads through."
    }
  },
  {
    "id": "f-upload-q6",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-validate"
    ],
    "p": "Which extension rule is safest?",
    "o": [
      "Accept a short, precise list",
      "Refuse a list of known extensions",
      "Accept any file smaller than one MB",
      "Refuse names containing a digit"
    ],
    "e": "Anything not planned is refused, including formats nobody thought of.",
    "w": {
      "1": "A forgotten variant gets through.",
      "2": "Size says nothing about type.",
      "3": "The criterion has no security meaning."
    }
  },
  {
    "id": "f-upload-q7",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-validate"
    ],
    "p": "The Content-Type header sent by the client proves the file type.",
    "v": false,
    "e": "The client writes whatever value it likes: it attests nothing about content."
  },
  {
    "id": "f-upload-q8",
    "t": "single",
    "d": 3,
    "s": [
      "f-upload-validate"
    ],
    "p": "What does re-encoding a received picture achieve?",
    "o": [
      "It strips appended data and metadata",
      "It guarantees the author is honest",
      "It encrypts the picture for other members",
      "It removes any need to limit size"
    ],
    "e": "Only the pixels are kept, in a new file produced by the application.",
    "w": {
      "1": "No processing judges intent.",
      "2": "The format remains readable.",
      "3": "Decoding a giant image is costly."
    }
  },
  {
    "id": "f-upload-q9",
    "t": "short",
    "d": 2,
    "s": [
      "f-upload-validate"
    ],
    "p": "What are the first bytes identifying a file format called? (one word)",
    "a": [
      "signature",
      "magic number"
    ],
    "e": "The signature helps spot a file whose content does not match its extension."
  },
  {
    "id": "f-upload-q10",
    "t": "multi",
    "d": 2,
    "s": [
      "f-upload-validate"
    ],
    "p": "Which checks should be combined for a picture? (several answers)",
    "o": [
      "Allowed extension",
      "Content signature",
      "Maximum size",
      "Original file name",
      "Type announced by the browser"
    ],
    "k": 3,
    "e": "Several independent checks make up for the limits of each one.",
    "w": {
      "3": "The sender chooses it, so it proves nothing.",
      "4": "The client can forge that value."
    }
  },
  {
    "id": "f-upload-q11",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-store"
    ],
    "p": "Which name should the file have on disk?",
    "o": [
      "A random identifier created by the server",
      "The exact name chosen by the sender",
      "The user’s first name followed by surname",
      "The title of the upload page used"
    ],
    "e": "This avoids collisions, path traversal and booby-trapped names.",
    "w": {
      "1": "It may contain a hostile path.",
      "2": "Two uploads would overwrite each other.",
      "3": "It would be identical for everyone."
    }
  },
  {
    "id": "f-upload-q12",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-store",
      "f-upload-risk"
    ],
    "p": "What can a name containing “../” cause when used as a path?",
    "o": [
      "Writing outside the intended folder",
      "Speeding up saving of the file",
      "Automatically encrypting the content",
      "Reducing the space used on disk"
    ],
    "e": "The sequence climbs up the tree and may overwrite a sensitive file.",
    "w": {
      "1": "A path does not affect speed.",
      "2": "No encryption is triggered.",
      "3": "The size stays the same."
    }
  },
  {
    "id": "f-upload-q13",
    "t": "short",
    "d": 2,
    "s": [
      "f-upload-store"
    ],
    "p": "What is the attack using ../ to leave a folder called?",
    "a": [
      "path traversal",
      "directory traversal"
    ],
    "e": "Path traversal is prevented by never building a path from user input."
  },
  {
    "id": "f-upload-q14",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-store"
    ],
    "p": "Where should received files be kept?",
    "o": [
      "Outside the web root, not executable",
      "Inside the site’s own scripts folder",
      "Right next to the configuration file",
      "In the web root to keep things fast"
    ],
    "e": "Even a malicious file can then be neither called nor run directly.",
    "w": {
      "1": "The server might interpret them.",
      "2": "An overwrite would be critical.",
      "3": "Any address would reach them."
    }
  },
  {
    "id": "f-upload-q15",
    "t": "truefalse",
    "d": 1,
    "s": [
      "f-upload-store"
    ],
    "p": "The original name may be kept in the database as a label, escaped on display.",
    "v": true,
    "e": "It helps the user without ever being used to build a path on disk."
  },
  {
    "id": "f-upload-q16",
    "t": "single",
    "d": 3,
    "s": [
      "f-upload-serve"
    ],
    "p": "Why serve received files from a separate domain?",
    "o": [
      "A script cannot reach the session",
      "Files compress better that way",
      "Storage becomes unlimited",
      "Validation becomes unnecessary"
    ],
    "e": "Origin isolation protects the signed-in user’s cookies and actions.",
    "w": {
      "1": "Compression is not involved.",
      "2": "Quotas remain necessary.",
      "3": "Checks remain useful."
    }
  },
  {
    "id": "f-upload-q17",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-serve"
    ],
    "p": "What is the X-Content-Type-Options: nosniff header for?",
    "o": [
      "Stopping the browser guessing another type",
      "Forbidding any download from the whole site",
      "Encrypting the file while it is in transit",
      "Erasing metadata before the file is sent"
    ],
    "e": "A file announced as a picture will not be reinterpreted as script.",
    "w": {
      "1": "Downloads remain possible.",
      "2": "Encryption is the job of TLS.",
      "3": "A header does not alter the file."
    }
  },
  {
    "id": "f-upload-q18",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-serve"
    ],
    "p": "Which header asks the browser to save rather than display?",
    "o": [
      "Content-Disposition: attachment",
      "Cache-Control: public",
      "Accept-Language: fr",
      "Referrer-Policy: strict-origin-when-cross-origin"
    ],
    "e": "The attachment disposition avoids interpreting the content within the page.",
    "w": {
      "1": "It governs caching.",
      "2": "It states a language preference.",
      "3": "It controls referrer information."
    }
  },
  {
    "id": "f-upload-q19",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-serve",
      "f-upload-risk"
    ],
    "p": "An SVG file may contain script.",
    "v": true,
    "e": "SVG is an active XML format: shown on your domain, its script can run."
  },
  {
    "id": "f-upload-q20",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-serve"
    ],
    "p": "File addresses are long and random. Is an access check still needed?",
    "o": [
      "Yes, an address may leak or be shared",
      "No, nobody could ever possibly guess it",
      "No, HTTPS replaces that check entirely",
      "Yes, but only for picture files"
    ],
    "e": "History, logs and messages carry addresses: the right must be checked.",
    "w": {
      "1": "Guessing is not the only way to get it.",
      "2": "TLS protects transit, not authorisation.",
      "3": "Any file type may be sensitive."
    }
  },
  {
    "id": "f-upload-q21",
    "t": "single",
    "d": 3,
    "s": [
      "f-upload-serve"
    ],
    "p": "Changing an invoice number in the address shows someone else’s. Which flaw?",
    "o": [
      "Broken access control",
      "Command injection into the system",
      "Server certificate that has expired",
      "Lack of compression on responses"
    ],
    "e": "The server does not check the resource belongs to the requesting person.",
    "w": {
      "1": "No command is injected.",
      "2": "The certificate plays no part.",
      "3": "Performance is not concerned."
    }
  },
  {
    "id": "f-upload-q22",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-limit"
    ],
    "p": "Why set a quota per account?",
    "o": [
      "Stopping one account from filling the disk",
      "Forcing everyone to upload some files",
      "Making all the files public to everyone",
      "Replacing the backups of the service"
    ],
    "e": "The limit protects availability of the service for all other users.",
    "w": {
      "1": "A quota limits, it does not oblige.",
      "2": "Visibility is not involved.",
      "3": "No copy is produced."
    }
  },
  {
    "id": "f-upload-q23",
    "t": "multi",
    "d": 2,
    "s": [
      "f-upload-limit"
    ],
    "p": "What should be limited when extracting an archive? (several answers)",
    "o": [
      "The expanded size",
      "The number of entries",
      "Paths leaving the folder",
      "The language of file names",
      "The time the archive was sent"
    ],
    "k": 3,
    "e": "These bounds prevent saturation and writing outside the intended area.",
    "w": {
      "3": "Language creates no danger.",
      "4": "Timing bounds nothing."
    }
  },
  {
    "id": "f-upload-q24",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-limit"
    ],
    "p": "Antivirus detects every malicious file without fail.",
    "v": false,
    "e": "It lowers the risk but misses recent or targeted threats, so layer checks."
  },
  {
    "id": "f-upload-q25",
    "t": "short",
    "d": 2,
    "s": [
      "f-upload-limit"
    ],
    "p": "What is the area where a file waits for checks to finish called? (one word)",
    "a": [
      "quarantine"
    ],
    "e": "Quarantine prevents a file being downloaded before it has been scanned."
  },
  {
    "id": "f-upload-q26",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-limit"
    ],
    "p": "What should be logged on an upload?",
    "o": [
      "Account, size, identifier and decision",
      "The full content of every single file",
      "The password of the person uploading",
      "Nothing at all, to save some space"
    ],
    "e": "Abuse can be investigated without copying sensitive data into logs.",
    "w": {
      "1": "Logs would become sensitive.",
      "2": "A secret is never logged.",
      "3": "Any inquiry would be impossible."
    }
  },
  {
    "id": "f-upload-q27",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-limit",
      "f-upload-store"
    ],
    "p": "What should happen to files no longer needed?",
    "o": [
      "Delete them after a defined period",
      "Keep them forever just to be careful",
      "Publish them to free up permissions",
      "Rename them with their original name"
    ],
    "e": "What is no longer kept can neither leak nor take up any space.",
    "w": {
      "1": "Leak risk would pile up.",
      "2": "Publishing would expose data.",
      "3": "That does not remove them."
    }
  },
  {
    "id": "f-upload-q28",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-risk",
      "f-upload-validate"
    ],
    "p": "Who decides the formats an upload feature accepts?",
    "o": [
      "The real need, documented by the team",
      "Each sender at the moment of upload",
      "The browser the visitor happens to use",
      "The disk space available on that day"
    ],
    "e": "The fewer formats, the less processing and the fewer surprises possible.",
    "w": {
      "1": "The sender is not trusted.",
      "2": "A browser does not set policy.",
      "3": "Space does not define the need."
    }
  },
  {
    "id": "f-upload-q29",
    "t": "open",
    "d": 3,
    "s": [
      "f-upload-store",
      "f-upload-serve"
    ],
    "p": "Describe the safe journey of a supporting document, from upload to download.",
    "m": "Format list, size limit, signature, quarantine and scanning, random name, storage outside the web root, ownership check on each read, attachment and nosniff headers, logging and retention.",
    "c": [
      "Checks on receipt",
      "Safe storage and naming",
      "Verified access and headers"
    ],
    "e": "Several independent barriers prevent a single mistake from being enough."
  },
  {
    "id": "f-upload-q30",
    "t": "open",
    "d": 2,
    "s": [
      "f-upload-validate",
      "f-upload-risk"
    ],
    "p": "A developer says: “we check the extension, that is fine”. Reply.",
    "m": "The extension proves nothing about content and the name can be forged. Add signature, re-encoding, limits, random name, non-executable storage and access control.",
    "c": [
      "Explains possible forgery",
      "Proposes additional checks",
      "Covers storage or serving"
    ],
    "e": "Defence in depth beats a single filter that is easy to fool."
  },
  {
    "id": "f-upload-q31",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-risk",
      "f-upload-serve"
    ],
    "p": "How do you test upload access control on your own application?",
    "o": [
      "Read one account’s file from another",
      "Upload exactly the same file twice",
      "Clear the cache of the browser used",
      "Change the language of the interface"
    ],
    "e": "The second account must be refused: that is the expected result written first.",
    "w": {
      "1": "That checks no permission.",
      "2": "A cache does not decide access.",
      "3": "Language has no effect on rights."
    }
  },
  {
    "id": "f-upload-q32",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-validate",
      "f-upload-limit"
    ],
    "p": "Decoding an image with huge dimensions can exhaust server memory.",
    "v": true,
    "e": "Bound the dimensions before full decoding, not only the file weight."
  },
  {
    "id": "f-upload-q33",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-store",
      "f-upload-serve"
    ],
    "p": "Making an upload folder executable simplifies security.",
    "v": false,
    "e": "It is precisely what lets an uploaded file turn into a command."
  },
  {
    "id": "f-upload-q34",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-risk"
    ],
    "p": "On which applications may you try hostile test files?",
    "o": [
      "Your own, or with written permission",
      "Any publicly reachable website at all",
      "Only those of direct competitors",
      "Sites without any contact form at all"
    ],
    "e": "Testing without permission is illegal, even with good intentions in mind.",
    "w": {
      "1": "Reachability is not permission.",
      "2": "Competition grants no right.",
      "3": "A missing form permits nothing."
    }
  },
  {
    "id": "f-upload-q35",
    "t": "single",
    "d": 3,
    "s": [
      "f-upload-validate",
      "f-upload-store"
    ],
    "p": "A file starts like a picture but then holds code. Which defence is the most robust?",
    "o": [
      "Re-encode and store non-executable",
      "Check only the first few bytes",
      "Look only at the final extension",
      "Ask the sender to confirm it"
    ],
    "e": "Re-encoding discards the added code and, failing that, nothing would run it.",
    "w": {
      "1": "The first bytes are those of a picture.",
      "2": "An extension does not reveal content.",
      "3": "The sender may be the attacker."
    }
  },
  {
    "id": "f-upload-q36",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-limit",
      "f-upload-risk"
    ],
    "p": "Why rerun upload tests after a server change?",
    "o": [
      "A rule may have made the folder executable",
      "Files change their extension on their own",
      "Users lose their passwords every time",
      "Image formats become obsolete overnight"
    ],
    "e": "Protection depends on configuration, which may change while the code does not.",
    "w": {
      "1": "No spontaneous renaming happens.",
      "2": "Accounts are not affected.",
      "3": "A server change retires no format."
    }
  },
  {
    "id": "f-upload-q37",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-limit",
      "f-upload-validate"
    ],
    "p": "The library decoding pictures must be kept up to date.",
    "v": true,
    "e": "It processes hostile data: a flaw in decoding can be exploited by an upload."
  },
  {
    "id": "f-upload-q38",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-serve",
      "f-upload-limit"
    ],
    "p": "An unlawful file is reported. What should have been planned?",
    "o": [
      "A fast takedown, caches included",
      "A wait until the next yearly audit",
      "The deletion of every single account",
      "Simply renaming the file"
    ],
    "e": "Copies may stay cached: you must know who acts and how to purge them.",
    "w": {
      "1": "The file would stay available.",
      "2": "The measure would be disproportionate.",
      "3": "The content would stay reachable at its new address."
    }
  },
  {
    "id": "f-upload-q39",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-risk",
      "f-upload-limit"
    ],
    "p": "What may repeated refusals on the same extension signal?",
    "o": [
      "An abuse attempt or a misunderstood need",
      "A certain failure of the server disk",
      "An improvement in the site’s speed",
      "The expiry of the domain name"
    ],
    "e": "Both readings deserve a human look before blocking or widening the list.",
    "w": {
      "1": "A refusal is not a hardware error.",
      "2": "It measures no performance.",
      "3": "The domain plays no part."
    }
  },
  {
    "id": "f-upload-q40",
    "t": "short",
    "d": 2,
    "s": [
      "f-upload-serve"
    ],
    "p": "Which Content-Disposition value asks to save the file? (one word)",
    "a": [
      "attachment"
    ],
    "e": "With attachment the browser offers to save instead of displaying the content."
  }
];
