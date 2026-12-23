// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "f-upload-q1",
    "prompt": "What is the worst risk of a poorly protected upload?",
    "skills": [
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Execution of the file by the server"
      },
      {
        "id": "b",
        "text": "An upload wrongly refused to a member"
      },
      {
        "id": "c",
        "text": "A slight delay in displaying the page"
      },
      {
        "id": "d",
        "text": "A file name that is too long to read"
      }
    ]
  },
  {
    "id": "f-upload-q2",
    "prompt": "Which risks does a file upload create? (several answers)",
    "skills": [
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Script in another user’s browser"
      },
      {
        "id": "b",
        "text": "Overwriting existing files"
      },
      {
        "id": "c",
        "text": "A change of the site’s DNS record"
      },
      {
        "id": "d",
        "text": "Filling the disk"
      },
      {
        "id": "e",
        "text": "Expiry of the TLS certificate"
      }
    ]
  },
  {
    "id": "f-upload-q3",
    "prompt": "An uploaded photo may contain its author’s GPS position.",
    "skills": [
      "f-upload-risk"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q4",
    "prompt": "What is a decompression bomb?",
    "skills": [
      "f-upload-risk",
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An archive protected by a password"
      },
      {
        "id": "b",
        "text": "A compressed folder that fails to open"
      },
      {
        "id": "c",
        "text": "A small archive with enormous content"
      },
      {
        "id": "d",
        "text": "A file that heats an idle processor"
      }
    ]
  },
  {
    "id": "f-upload-q5",
    "prompt": "Does an extension check written in page JavaScript protect the server?",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Yes, nobody can ever bypass it"
      },
      {
        "id": "b",
        "text": "No, it prevents any upload at all"
      },
      {
        "id": "c",
        "text": "Yes, provided the page uses HTTPS"
      },
      {
        "id": "d",
        "text": "No, the server must check again"
      }
    ]
  },
  {
    "id": "f-upload-q6",
    "prompt": "Which extension rule is safest?",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Refuse names containing a digit"
      },
      {
        "id": "b",
        "text": "Accept a short, precise list"
      },
      {
        "id": "c",
        "text": "Accept any file smaller than one MB"
      },
      {
        "id": "d",
        "text": "Refuse a list of known extensions"
      }
    ]
  },
  {
    "id": "f-upload-q7",
    "prompt": "The Content-Type header sent by the client proves the file type.",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q8",
    "prompt": "What does re-encoding a received picture achieve?",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It encrypts the picture for other members"
      },
      {
        "id": "b",
        "text": "It removes any need to limit size"
      },
      {
        "id": "c",
        "text": "It strips appended data and metadata"
      },
      {
        "id": "d",
        "text": "It guarantees the author is honest"
      }
    ]
  },
  {
    "id": "f-upload-q9",
    "prompt": "What are the first bytes identifying a file format called? (one word)",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "f-upload-q10",
    "prompt": "Which checks should be combined for a picture? (several answers)",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Type announced by the browser"
      },
      {
        "id": "b",
        "text": "Maximum size"
      },
      {
        "id": "c",
        "text": "Original file name"
      },
      {
        "id": "d",
        "text": "Content signature"
      },
      {
        "id": "e",
        "text": "Allowed extension"
      }
    ]
  },
  {
    "id": "f-upload-q11",
    "prompt": "Which name should the file have on disk?",
    "skills": [
      "f-upload-store"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A random identifier created by the server"
      },
      {
        "id": "b",
        "text": "The exact name chosen by the sender"
      },
      {
        "id": "c",
        "text": "The title of the upload page used"
      },
      {
        "id": "d",
        "text": "The user’s first name followed by surname"
      }
    ]
  },
  {
    "id": "f-upload-q12",
    "prompt": "What can a name containing “../” cause when used as a path?",
    "skills": [
      "f-upload-store",
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Speeding up saving of the file"
      },
      {
        "id": "b",
        "text": "Writing outside the intended folder"
      },
      {
        "id": "c",
        "text": "Reducing the space used on disk"
      },
      {
        "id": "d",
        "text": "Automatically encrypting the content"
      }
    ]
  },
  {
    "id": "f-upload-q13",
    "prompt": "What is the attack using ../ to leave a folder called?",
    "skills": [
      "f-upload-store"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "f-upload-q14",
    "prompt": "Where should received files be kept?",
    "skills": [
      "f-upload-store"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Right next to the configuration file"
      },
      {
        "id": "b",
        "text": "In the web root to keep things fast"
      },
      {
        "id": "c",
        "text": "Inside the site’s own scripts folder"
      },
      {
        "id": "d",
        "text": "Outside the web root, not executable"
      }
    ]
  },
  {
    "id": "f-upload-q15",
    "prompt": "The original name may be kept in the database as a label, escaped on display.",
    "skills": [
      "f-upload-store"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q16",
    "prompt": "Why serve received files from a separate domain?",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Validation becomes unnecessary"
      },
      {
        "id": "b",
        "text": "Files compress better that way"
      },
      {
        "id": "c",
        "text": "A script cannot reach the session"
      },
      {
        "id": "d",
        "text": "Storage becomes unlimited"
      }
    ]
  },
  {
    "id": "f-upload-q17",
    "prompt": "What is the X-Content-Type-Options: nosniff header for?",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Erasing metadata before the file is sent"
      },
      {
        "id": "b",
        "text": "Stopping the browser guessing another type"
      },
      {
        "id": "c",
        "text": "Forbidding any download from the whole site"
      },
      {
        "id": "d",
        "text": "Encrypting the file while it is in transit"
      }
    ]
  },
  {
    "id": "f-upload-q18",
    "prompt": "Which header asks the browser to save rather than display?",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Accept-Language: fr"
      },
      {
        "id": "b",
        "text": "Cache-Control: public"
      },
      {
        "id": "c",
        "text": "Referrer-Policy: strict-origin-when-cross-origin"
      },
      {
        "id": "d",
        "text": "Content-Disposition: attachment"
      }
    ]
  },
  {
    "id": "f-upload-q19",
    "prompt": "An SVG file may contain script.",
    "skills": [
      "f-upload-serve",
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q20",
    "prompt": "File addresses are long and random. Is an access check still needed?",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Yes, an address may leak or be shared"
      },
      {
        "id": "b",
        "text": "No, HTTPS replaces that check entirely"
      },
      {
        "id": "c",
        "text": "Yes, but only for picture files"
      },
      {
        "id": "d",
        "text": "No, nobody could ever possibly guess it"
      }
    ]
  },
  {
    "id": "f-upload-q21",
    "prompt": "Changing an invoice number in the address shows someone else’s. Which flaw?",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Broken access control"
      },
      {
        "id": "b",
        "text": "Command injection into the system"
      },
      {
        "id": "c",
        "text": "Lack of compression on responses"
      },
      {
        "id": "d",
        "text": "Server certificate that has expired"
      }
    ]
  },
  {
    "id": "f-upload-q22",
    "prompt": "Why set a quota per account?",
    "skills": [
      "f-upload-limit"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Forcing everyone to upload some files"
      },
      {
        "id": "b",
        "text": "Stopping one account from filling the disk"
      },
      {
        "id": "c",
        "text": "Making all the files public to everyone"
      },
      {
        "id": "d",
        "text": "Replacing the backups of the service"
      }
    ]
  },
  {
    "id": "f-upload-q23",
    "prompt": "What should be limited when extracting an archive? (several answers)",
    "skills": [
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The language of file names"
      },
      {
        "id": "b",
        "text": "The number of entries"
      },
      {
        "id": "c",
        "text": "Paths leaving the folder"
      },
      {
        "id": "d",
        "text": "The expanded size"
      },
      {
        "id": "e",
        "text": "The time the archive was sent"
      }
    ]
  },
  {
    "id": "f-upload-q24",
    "prompt": "Antivirus detects every malicious file without fail.",
    "skills": [
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q25",
    "prompt": "What is the area where a file waits for checks to finish called? (one word)",
    "skills": [
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "f-upload-q26",
    "prompt": "What should be logged on an upload?",
    "skills": [
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The password of the person uploading"
      },
      {
        "id": "b",
        "text": "The full content of every single file"
      },
      {
        "id": "c",
        "text": "Nothing at all, to save some space"
      },
      {
        "id": "d",
        "text": "Account, size, identifier and decision"
      }
    ]
  },
  {
    "id": "f-upload-q27",
    "prompt": "What should happen to files no longer needed?",
    "skills": [
      "f-upload-limit",
      "f-upload-store"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Publish them to free up permissions"
      },
      {
        "id": "b",
        "text": "Rename them with their original name"
      },
      {
        "id": "c",
        "text": "Delete them after a defined period"
      },
      {
        "id": "d",
        "text": "Keep them forever just to be careful"
      }
    ]
  },
  {
    "id": "f-upload-q28",
    "prompt": "Who decides the formats an upload feature accepts?",
    "skills": [
      "f-upload-risk",
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Each sender at the moment of upload"
      },
      {
        "id": "b",
        "text": "The real need, documented by the team"
      },
      {
        "id": "c",
        "text": "The browser the visitor happens to use"
      },
      {
        "id": "d",
        "text": "The disk space available on that day"
      }
    ]
  },
  {
    "id": "f-upload-q29",
    "prompt": "Describe the safe journey of a supporting document, from upload to download.",
    "skills": [
      "f-upload-store",
      "f-upload-serve"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "f-upload-q30",
    "prompt": "A developer says: “we check the extension, that is fine”. Reply.",
    "skills": [
      "f-upload-validate",
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "f-upload-q31",
    "prompt": "How do you test upload access control on your own application?",
    "skills": [
      "f-upload-risk",
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Read one account’s file from another"
      },
      {
        "id": "b",
        "text": "Clear the cache of the browser used"
      },
      {
        "id": "c",
        "text": "Change the language of the interface"
      },
      {
        "id": "d",
        "text": "Upload exactly the same file twice"
      }
    ]
  },
  {
    "id": "f-upload-q32",
    "prompt": "Decoding an image with huge dimensions can exhaust server memory.",
    "skills": [
      "f-upload-validate",
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q33",
    "prompt": "Making an upload folder executable simplifies security.",
    "skills": [
      "f-upload-store",
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q34",
    "prompt": "On which applications may you try hostile test files?",
    "skills": [
      "f-upload-risk"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sites without any contact form at all"
      },
      {
        "id": "b",
        "text": "Any publicly reachable website at all"
      },
      {
        "id": "c",
        "text": "Only those of direct competitors"
      },
      {
        "id": "d",
        "text": "Your own, or with written permission"
      }
    ]
  },
  {
    "id": "f-upload-q35",
    "prompt": "A file starts like a picture but then holds code. Which defence is the most robust?",
    "skills": [
      "f-upload-validate",
      "f-upload-store"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ask the sender to confirm it"
      },
      {
        "id": "b",
        "text": "Look only at the final extension"
      },
      {
        "id": "c",
        "text": "Re-encode and store non-executable"
      },
      {
        "id": "d",
        "text": "Check only the first few bytes"
      }
    ]
  },
  {
    "id": "f-upload-q36",
    "prompt": "Why rerun upload tests after a server change?",
    "skills": [
      "f-upload-limit",
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Users lose their passwords every time"
      },
      {
        "id": "b",
        "text": "Image formats become obsolete overnight"
      },
      {
        "id": "c",
        "text": "Files change their extension on their own"
      },
      {
        "id": "d",
        "text": "A rule may have made the folder executable"
      }
    ]
  },
  {
    "id": "f-upload-q37",
    "prompt": "The library decoding pictures must be kept up to date.",
    "skills": [
      "f-upload-limit",
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q38",
    "prompt": "An unlawful file is reported. What should have been planned?",
    "skills": [
      "f-upload-serve",
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A fast takedown, caches included"
      },
      {
        "id": "b",
        "text": "A wait until the next yearly audit"
      },
      {
        "id": "c",
        "text": "Simply renaming the file"
      },
      {
        "id": "d",
        "text": "The deletion of every single account"
      }
    ]
  },
  {
    "id": "f-upload-q39",
    "prompt": "What may repeated refusals on the same extension signal?",
    "skills": [
      "f-upload-risk",
      "f-upload-limit"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An improvement in the site’s speed"
      },
      {
        "id": "b",
        "text": "An abuse attempt or a misunderstood need"
      },
      {
        "id": "c",
        "text": "A certain failure of the server disk"
      },
      {
        "id": "d",
        "text": "The expiry of the domain name"
      }
    ]
  },
  {
    "id": "f-upload-q40",
    "prompt": "Which Content-Disposition value asks to save the file? (one word)",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "short"
  }
];
