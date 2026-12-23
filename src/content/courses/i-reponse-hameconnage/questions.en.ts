// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "i-phish-q1",
    "prompt": "Someone admits clicking a suspicious link. Which reaction serves security?",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Scold them in front of all their colleagues"
      },
      {
        "id": "b",
        "text": "Ask them to say nothing about it"
      },
      {
        "id": "c",
        "text": "Wait for a problem to appear"
      },
      {
        "id": "d",
        "text": "Thank them and collect the facts"
      }
    ]
  },
  {
    "id": "i-phish-q2",
    "prompt": "In what form should the suspicious message be requested?",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Forwarded as an attachment with headers"
      },
      {
        "id": "b",
        "text": "A screenshot quickly taken with a phone"
      },
      {
        "id": "c",
        "text": "A copy of the pasted text only"
      },
      {
        "id": "d",
        "text": "A short spoken summary"
      }
    ]
  },
  {
    "id": "i-phish-q3",
    "prompt": "Which questions set the urgency of a report? (several answers)",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Was an attachment run?"
      },
      {
        "id": "b",
        "text": "What is the favourite meal?"
      },
      {
        "id": "c",
        "text": "What brand is the chair?"
      },
      {
        "id": "d",
        "text": "From which device and when?"
      },
      {
        "id": "e",
        "text": "Was a password typed?"
      }
    ]
  },
  {
    "id": "i-phish-q4",
    "prompt": "Replying to the person who reported encourages future reports.",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q5",
    "prompt": "How should a suspicious link be examined?",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By sending it to colleagues for opinions"
      },
      {
        "id": "b",
        "text": "By posting it on a social network"
      },
      {
        "id": "c",
        "text": "In an isolated environment, never elsewhere"
      },
      {
        "id": "d",
        "text": "By simply clicking it on your usual work computer"
      }
    ]
  },
  {
    "id": "i-phish-q6",
    "prompt": "Why can visiting a link inform the attacker?",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It instantly encrypts the visitor’s whole disk"
      },
      {
        "id": "b",
        "text": "It may carry a recipient identifier"
      },
      {
        "id": "c",
        "text": "It changes the analyst’s password"
      },
      {
        "id": "d",
        "text": "It deletes the original message"
      }
    ]
  },
  {
    "id": "i-phish-q7",
    "prompt": "Why write “hxxps://site[.]invalid” in a report?",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To make the site unreachable"
      },
      {
        "id": "b",
        "text": "To hide the address from the team"
      },
      {
        "id": "c",
        "text": "To prevent an accidental click"
      },
      {
        "id": "d",
        "text": "To encrypt the site address"
      }
    ]
  },
  {
    "id": "i-phish-q8",
    "prompt": "A sender’s display name guarantees their identity.",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q9",
    "prompt": "A suspicious document contains the salary list. Can it be sent to a public analysis service?",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Yes, because these services always stay strictly private"
      },
      {
        "id": "b",
        "text": "Yes, since an infected file has no value"
      },
      {
        "id": "c",
        "text": "Yes, if renamed before sending"
      },
      {
        "id": "d",
        "text": "No, others might then be able to view it"
      }
    ]
  },
  {
    "id": "i-phish-q10",
    "prompt": "In which direction are Received lines read?",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Bottom to top, from the origin"
      },
      {
        "id": "b",
        "text": "Only the first line matters"
      },
      {
        "id": "c",
        "text": "In alphabetical server order"
      },
      {
        "id": "d",
        "text": "Top to bottom, from the origin"
      }
    ]
  },
  {
    "id": "i-phish-q11",
    "prompt": "What does the Reply-To header state?",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The real sending date of the message"
      },
      {
        "id": "b",
        "text": "The address that will receive a reply"
      },
      {
        "id": "c",
        "text": "The first server that relayed the message"
      },
      {
        "id": "d",
        "text": "The result of the DMARC check"
      }
    ]
  },
  {
    "id": "i-phish-q12",
    "prompt": "A message passing SPF, DKIM and DMARC is necessarily legitimate.",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q13",
    "prompt": "SPF passes for envoi.invalid but DMARC fails for the displayed address. Why?",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "SPF always cancels DMARC"
      },
      {
        "id": "b",
        "text": "The recipient changed their password"
      },
      {
        "id": "c",
        "text": "The received message is simply far too large"
      },
      {
        "id": "d",
        "text": "The checked domain is not aligned with From"
      }
    ]
  },
  {
    "id": "i-phish-q14",
    "prompt": "Which acronym names the policy requiring alignment with the displayed domain?",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "i-phish-q15",
    "prompt": "After a report, why look for other recipients?",
    "skills": [
      "i-phish-scope"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To delete their accounts"
      },
      {
        "id": "b",
        "text": "To single out the person at fault"
      },
      {
        "id": "c",
        "text": "A campaign often targets several people"
      },
      {
        "id": "d",
        "text": "To count precisely which mailboxes are full"
      }
    ]
  },
  {
    "id": "i-phish-q16",
    "prompt": "Where should you look for a campaign’s victims? (several answers)",
    "skills": [
      "i-phish-scope"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Mail logs"
      },
      {
        "id": "b",
        "text": "Logs of the network printer"
      },
      {
        "id": "c",
        "text": "Office key register"
      },
      {
        "id": "d",
        "text": "Proxy and DNS logs"
      },
      {
        "id": "e",
        "text": "Directory sign-ins"
      }
    ]
  },
  {
    "id": "i-phish-q17",
    "prompt": "Which item is a reusable indicator of compromise?",
    "skills": [
      "i-phish-scope"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The fake site’s domain"
      },
      {
        "id": "b",
        "text": "The length of the meeting"
      },
      {
        "id": "c",
        "text": "The urgent tone of the message"
      },
      {
        "id": "d",
        "text": "The person’s worry"
      }
    ]
  },
  {
    "id": "i-phish-q18",
    "prompt": "Someone opened the message without clicking or typing anything. What follow-up is proportionate?",
    "skills": [
      "i-phish-scope"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Cut the whole team’s Internet"
      },
      {
        "id": "b",
        "text": "Remove the message and thank them"
      },
      {
        "id": "c",
        "text": "Completely reinstall every computer in the team"
      },
      {
        "id": "d",
        "text": "Close the account permanently"
      }
    ]
  },
  {
    "id": "i-phish-q19",
    "prompt": "Credentials were entered. What is done first on the account?",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Quietly wait for the next account review"
      },
      {
        "id": "b",
        "text": "Only change the signature"
      },
      {
        "id": "c",
        "text": "Delete the whole mailbox"
      },
      {
        "id": "d",
        "text": "Reset it and close sessions"
      }
    ]
  },
  {
    "id": "i-phish-q20",
    "prompt": "What should be checked on a compromised account? (several answers)",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Added authentication methods"
      },
      {
        "id": "b",
        "text": "The signature at the bottom of messages"
      },
      {
        "id": "c",
        "text": "Mail forwarding rules"
      },
      {
        "id": "d",
        "text": "Authorised applications"
      },
      {
        "id": "e",
        "text": "The total size of the mailbox"
      }
    ]
  },
  {
    "id": "i-phish-q21",
    "prompt": "Changing the password is enough to close all already open sessions.",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q22",
    "prompt": "How should an unusual transfer request be verified?",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By calling the number in the message"
      },
      {
        "id": "b",
        "text": "By an already known number, not from the message"
      },
      {
        "id": "c",
        "text": "By replying directly to the email that was received"
      },
      {
        "id": "d",
        "text": "By waiting for a reminder"
      }
    ]
  },
  {
    "id": "i-phish-q23",
    "prompt": "A phishing incident affecting personal data may create notification duties.",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q24",
    "prompt": "What does a useful phishing playbook contain?",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The complete list of the passwords of every account"
      },
      {
        "id": "b",
        "text": "The names of people to blame"
      },
      {
        "id": "c",
        "text": "Who acts, how to reach them and in what order"
      },
      {
        "id": "d",
        "text": "A trap ready to send to staff"
      }
    ]
  },
  {
    "id": "i-phish-q25",
    "prompt": "Two hours after a reset, mail still goes to an unknown address. Likely cause?",
    "skills": [
      "i-phish-respond",
      "i-phish-scope"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A forwarding rule is still in place"
      },
      {
        "id": "b",
        "text": "The new password chosen is far too long"
      },
      {
        "id": "c",
        "text": "The filter removed the message"
      },
      {
        "id": "d",
        "text": "The server clock is off"
      }
    ]
  },
  {
    "id": "i-phish-q26",
    "prompt": "Someone typed their password on a fake page. Describe your first-hour response.",
    "skills": [
      "i-phish-intake",
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "i-phish-q27",
    "prompt": "A message passes DMARC but asks for an unusual payment. How do you reason?",
    "skills": [
      "i-phish-headers",
      "i-phish-examine"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "i-phish-q28",
    "prompt": "What is a deceptive message aiming to steal credentials called? (one word)",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "i-phish-q29",
    "prompt": "A domain “entrepríse.invalid” with an accent imitates yours. Which measure beyond blocking?",
    "skills": [
      "i-phish-scope",
      "i-phish-examine"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Change your whole company’s name without delay"
      },
      {
        "id": "b",
        "text": "Disable all email"
      },
      {
        "id": "c",
        "text": "Publish a shared password"
      },
      {
        "id": "d",
        "text": "Search logs for who contacted it"
      }
    ]
  },
  {
    "id": "i-phish-q30",
    "prompt": "Awareness centred on reporting is more useful than a campaign meant to humiliate.",
    "skills": [
      "i-phish-respond",
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q31",
    "prompt": "Which delay measures the quality of your reaction?",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Between report and containment"
      },
      {
        "id": "b",
        "text": "Between two awareness campaigns"
      },
      {
        "id": "c",
        "text": "Between writing the trap and sending it"
      },
      {
        "id": "d",
        "text": "Between two lunch breaks"
      }
    ]
  },
  {
    "id": "i-phish-q32",
    "prompt": "A QR code on a poster asks you to sign in to email again. What do you do?",
    "skills": [
      "i-phish-intake",
      "i-phish-examine"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Share it with the whole team"
      },
      {
        "id": "b",
        "text": "Scan it to check what the page looks like"
      },
      {
        "id": "c",
        "text": "Do not scan it and report it"
      },
      {
        "id": "d",
        "text": "Type your real password to test"
      }
    ]
  },
  {
    "id": "i-phish-q33",
    "prompt": "You receive a sign-in approval request you did not start. What does it probably mean?",
    "skills": [
      "i-phish-respond",
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Your phone is celebrating an update"
      },
      {
        "id": "b",
        "text": "Someone already knows your password"
      },
      {
        "id": "c",
        "text": "The server is checking its own clock"
      },
      {
        "id": "d",
        "text": "A colleague is sending you a file"
      }
    ]
  },
  {
    "id": "i-phish-q34",
    "prompt": "Approving a repeated prompt just to make it stop has no consequence.",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q35",
    "prompt": "Why provide reporting for texts and calls?",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Phishing also uses these channels"
      },
      {
        "id": "b",
        "text": "To replace email"
      },
      {
        "id": "c",
        "text": "To listen to conversations"
      },
      {
        "id": "d",
        "text": "To count the number of phone plans in use"
      }
    ]
  },
  {
    "id": "i-phish-q36",
    "prompt": "DNS logs can show which devices looked up the fraudulent domain.",
    "skills": [
      "i-phish-scope"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q37",
    "prompt": "The link text shows the intranet address. What should be checked?",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The size of the received message"
      },
      {
        "id": "b",
        "text": "The formatting of the link"
      },
      {
        "id": "c",
        "text": "The number of visible recipients"
      },
      {
        "id": "d",
        "text": "The real destination without clicking"
      }
    ]
  },
  {
    "id": "i-phish-q38",
    "prompt": "The search shows twelve people visited the fake site. How do you prioritise?",
    "skills": [
      "i-phish-scope",
      "i-phish-respond"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No priority at all, everyone can wait until tomorrow"
      },
      {
        "id": "b",
        "text": "In alphabetical order of names"
      },
      {
        "id": "c",
        "text": "Those who typed or ran, then sensitive accounts"
      },
      {
        "id": "d",
        "text": "By length of service"
      }
    ]
  },
  {
    "id": "i-phish-q39",
    "prompt": "A compromised legitimate account can send phishing that passes every authentication check.",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q40",
    "prompt": "What should be recorded from the very first report?",
    "skills": [
      "i-phish-intake",
      "i-phish-scope"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A personal opinion about the person involved"
      },
      {
        "id": "b",
        "text": "Times, actions and observed items"
      },
      {
        "id": "c",
        "text": "The password they had chosen"
      },
      {
        "id": "d",
        "text": "The list of their personal friends"
      }
    ]
  },
  {
    "id": "i-phish-q41",
    "prompt": "Why block the domain at DNS or proxy level?",
    "skills": [
      "i-phish-respond",
      "i-phish-scope"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To stop further visits from the network"
      },
      {
        "id": "b",
        "text": "To reset passwords"
      },
      {
        "id": "c",
        "text": "To remove the site from the Internet"
      },
      {
        "id": "d",
        "text": "To delete the message already received"
      }
    ]
  }
];
