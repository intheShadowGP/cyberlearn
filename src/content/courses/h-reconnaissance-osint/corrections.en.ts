// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "h-reconnaissance-osint",
  questions: {
    "h-osint-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "The mandate says who authorises what and when; nothing else replaces it.",
      "whyWrong": {
        "a": "Visibility grants no right to explore.",
        "c": "Good intent is not authorisation.",
        "b": "The tool does not change the legal framework."
      }
    },
    "h-osint-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "A discovery does not widen authorisation; the client decides what to do.",
      "whyWrong": {
        "d": "That third party gave no consent.",
        "c": "That would be a clear intrusion.",
        "b": "That would harm and solve nothing."
      }
    },
    "h-osint-q3": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Scope, hours and stop conditions frame the work and protect both parties.",
      "whyWrong": {
        "d": "Of no use to frame a test.",
        "e": "A result is not set before testing."
      }
    },
    "h-osint-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Data protection law still applies: purpose, minimisation and retention."
    },
    "h-osint-q5": {
      "type": "truefalse",
      "correct": true,
      "explanation": "An incident during the test must be stopped and explained without delay."
    },
    "h-osint-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "Consulting a third-party source sends no traffic to the target.",
      "whyWrong": {
        "b": "Scanning touches the target directly.",
        "a": "Attempts show up in its logs.",
        "d": "Mass enumeration is exploration."
      }
    },
    "h-osint-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "It means collecting and analysing information accessible without bypassing protection.",
      "whyWrong": {
        "a": "OSINT is not a particular program.",
        "c": "No body carries that meaning.",
        "d": "The term refers to intelligence."
      }
    },
    "h-osint-q8": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Requests go to third parties; the target does not see them in its logs."
    },
    "h-osint-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "The reader must be able to judge freshness and reliability. Undated data cannot be assessed.",
      "whyWrong": {
        "c": "Length is not a goal.",
        "d": "The date precisely helps cross-checking.",
        "a": "Writing a date encrypts nothing."
      }
    },
    "h-osint-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "Bulk requests to the target are active reconnaissance. Volume and target make the difference.",
      "whyWrong": {
        "c": "That is a public third-party source.",
        "b": "Looking up a registry is passive.",
        "d": "Those logs are external to the target."
      }
    },
    "h-osint-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "MX (Mail eXchanger) indicates the servers receiving the domain’s mail.",
      "whyWrong": {
        "b": "A gives an IPv4 address.",
        "c": "NS names the name servers.",
        "a": "CNAME is an alias to another name."
      }
    },
    "h-osint-q12": {
      "type": "short",
      "accepted": [
        "DNS"
      ],
      "explanation": "DNS, the Domain Name System, also publishes service information."
    },
    "h-osint-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "They show subdomains never announced, sometimes forgotten. It is a valuable source for defenders too.",
      "whyWrong": {
        "a": "A certificate holds no password.",
        "d": "The logs see no message.",
        "b": "They carry no staff information."
      }
    },
    "h-osint-q14": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A third party may sometimes claim the resource at the provider and answer under your name."
    },
    "h-osint-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "DMARC states the wanted policy when SPF and DKIM do not validate the sender.",
      "whyWrong": {
        "d": "It only gives an address.",
        "a": "It controls caching.",
        "c": "It identifies a provider."
      }
    },
    "h-osint-q16": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "SPF, DKIM and DMARC help verify the sender and handle spoofing.",
      "whyWrong": {
        "e": "It is a name alias.",
        "b": "It is reverse resolution of an address."
      }
    },
    "h-osint-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "No answer proves nothing: state the uncertainty and check the record.",
      "whyWrong": {
        "c": "Nothing shows a compromise.",
        "b": "No flaw was observed.",
        "a": "No evidence indicates it."
      }
    },
    "h-osint-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "Author, software or dates may reveal internal details. They can be viewed in the file properties.",
      "whyWrong": {
        "d": "That is the content itself.",
        "b": "It does not describe a file.",
        "a": "It concerns transmission, not the document."
      }
    },
    "h-osint-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "An exposed secret is compromised; trying it would be unauthorised access without a mandate. Warn the agreed contact without waiting.",
      "whyWrong": {
        "b": "That uses access without consent.",
        "c": "No purpose justifies it.",
        "d": "The report would become a new leak."
      }
    },
    "h-osint-q20": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Requested skills often indicate products and versions. Review job adverts before publication to limit the details."
    },
    "h-osint-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "These are enough to assess risk without intruding on private life.",
      "whyWrong": {
        "b": "Intrusion unrelated to the need.",
        "c": "Illegal and useless collection.",
        "d": "Highly sensitive data, never justified."
      }
    },
    "h-osint-q22": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "e"
      ],
      "explanation": "Published documents, code and images are frequent sources of internal detail.",
      "whyWrong": {
        "a": "Nothing there is published outward.",
        "d": "An unplugged cable spreads nothing."
      }
    },
    "h-osint-q23": {
      "type": "short",
      "accepted": [
        "metadata",
        "the metadata"
      ],
      "explanation": "Metadata is cleaned before publishing a document. Clean them before anything goes online."
    },
    "h-osint-q24": {
      "type": "single",
      "correct": "c",
      "explanation": "Two independent sources raise confidence in the fact. A copy of the same source does not count.",
      "whyWrong": {
        "b": "Repetition confirms nothing.",
        "a": "You do not pick facts.",
        "d": "Language does not change reliability."
      }
    },
    "h-osint-q25": {
      "type": "single",
      "correct": "b",
      "explanation": "The reader must know what is proven and what remains to check.",
      "whyWrong": {
        "c": "That would mislead the reader.",
        "d": "A useful lead would be lost.",
        "a": "That would be a false attribution."
      }
    },
    "h-osint-q26": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Every release changes it: the search is repeated. Continuous watching complements one-off searches."
    },
    "h-osint-q27": {
      "type": "single",
      "correct": "d",
      "explanation": "Removing what is no longer used reduces exposed surface. Then check the name no longer answers.",
      "whyWrong": {
        "c": "The risk would remain.",
        "b": "A forgotten, unpatched service would make a very poor test bed.",
        "a": "A record does not vanish on its own."
      }
    },
    "h-osint-q28": {
      "type": "single",
      "correct": "a",
      "explanation": "Public logs report issuance as it happens. An automatic alert is enough to start.",
      "whyWrong": {
        "c": "The delay would be far too long.",
        "d": "That shows no new name.",
        "b": "That would weaken security."
      }
    },
    "h-osint-q29": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Source, date and confidence allow verification and decision.",
      "whyWrong": {
        "e": "Guessing a secret is outside reconnaissance.",
        "b": "Information foreign to the finding."
      }
    },
    "h-osint-q30": {
      "type": "open",
      "model": "Obtain written agreement and scope, name a contact, start with passive sources (DNS, certificates, sites, documents, repositories), record source and date, cross-check, limit personal data, then propose actions.",
      "criteria": [
        "Authorisation and scope first",
        "Passive sources and traceability",
        "Personal data protection and actions"
      ],
      "explanation": "Mandate precedes technique, and results must serve protection."
    },
    "h-osint-q31": {
      "type": "open",
      "model": "Do not try it, warn the contact at once, recommend revocation then history cleanup, check usage logs, mask the value in the report and propose secret detection before publishing.",
      "criteria": [
        "Does not try the secret",
        "Revocation first and immediate reporting",
        "Prevention and masking"
      ],
      "explanation": "Removing the file is not enough: history and copies keep the value."
    },
    "h-osint-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "Registries publish registration data, sometimes partly redacted.",
      "whyWrong": {
        "a": "It concerns the machine’s accounts.",
        "b": "It says where to send packets.",
        "d": "It does not describe ownership of a name."
      }
    },
    "h-osint-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It is unauthorised authentication: reporting is enough to act."
    },
    "h-osint-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "Copies of real data and debug settings are sometimes there. Hold them to the same standard as production.",
      "whyWrong": {
        "a": "Many are exposed on the Internet.",
        "c": "They often receive real copies.",
        "d": "No law protects them by nature."
      }
    },
    "h-osint-q35": {
      "type": "single",
      "correct": "d",
      "explanation": "Every discovery should lead to a decision: remove, protect or accept.",
      "whyWrong": {
        "b": "Quantity is not a goal.",
        "a": "Impression is not protection.",
        "c": "Patching remains necessary."
      }
    },
    "h-osint-q36": {
      "type": "single",
      "correct": "b",
      "explanation": "Put together, public facts describe an attack path and include personal data.",
      "whyWrong": {
        "c": "Anyone could exploit them.",
        "a": "Distribution far exceeds the need.",
        "d": "Control and erasure would be lost."
      }
    },
    "h-osint-q37": {
      "type": "single",
      "correct": "a",
      "explanation": "Collection may date back months and the address may have changed hands.",
      "whyWrong": {
        "d": "Data ages and contains errors.",
        "b": "A third-party index grants no mandate.",
        "c": "It usefully guides verification."
      }
    },
    "h-osint-q38": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It may be booby-trapped: examine it in an isolated environment."
    },
    "h-osint-q39": {
      "type": "single",
      "correct": "c",
      "explanation": "Clear questions guide which sources to use and tell you when to stop.",
      "whyWrong": {
        "d": "You would drown in useless data.",
        "a": "That is active and needs approval.",
        "b": "You would conclude before observing."
      }
    },
    "h-osint-q40": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Address format, role and calendar allow a convincing message, for example."
    },
    "h-osint-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "Belonging to the group is not authorisation: only the client extends scope, in writing.",
      "whyWrong": {
        "b": "Ownership links authorise no testing.",
        "a": "The client needs to know.",
        "c": "Discretion does not replace a mandate."
      }
    },
    "h-osint-q42": {
      "type": "multi",
      "correct": [
        "a",
        "c"
      ],
      "explanation": "What is removed before going online can never be collected by an outsider.",
      "whyWrong": {
        "b": "Size removes no information.",
        "d": "A picture can keep metadata and visible details."
      }
    }
  },
};
