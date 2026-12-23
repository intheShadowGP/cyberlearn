import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "h-osint-q1",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-scope"
    ],
    "p": "What makes reconnaissance legitimate?",
    "o": [
      "Written agreement on a defined scope",
      "The simple fact that the data is visible",
      "A sincere intention to be helpful",
      "The use of free, widespread tools"
    ],
    "e": "The mandate says who authorises what and when; nothing else replaces it.",
    "w": {
      "1": "Visibility grants no right to explore.",
      "2": "Good intent is not authorisation.",
      "3": "The tool does not change the legal framework."
    }
  },
  {
    "id": "h-osint-q2",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-scope"
    ],
    "p": "You find a third party’s server hosted next to the target. What do you do?",
    "o": [
      "Report it to the client and leave it alone",
      "Include it automatically in the next scan of the scope",
      "Try its default passwords",
      "Publish its address on a forum"
    ],
    "e": "A discovery does not widen authorisation; the client decides what to do.",
    "w": {
      "1": "That third party gave no consent.",
      "2": "That would be a clear intrusion.",
      "3": "That would harm and solve nothing."
    }
  },
  {
    "id": "h-osint-q3",
    "t": "multi",
    "d": 2,
    "s": [
      "h-osint-scope"
    ],
    "p": "What do rules of engagement state? (several answers)",
    "o": [
      "The authorised scope",
      "The testing hours",
      "The stop conditions",
      "The tester’s favourite recipe",
      "The expected score of the flaws"
    ],
    "k": 3,
    "e": "Scope, hours and stop conditions frame the work and protect both parties.",
    "w": {
      "3": "Of no use to frame a test.",
      "4": "A result is not set before testing."
    }
  },
  {
    "id": "h-osint-q4",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-scope"
    ],
    "p": "Personal data found publicly may be kept without limit.",
    "v": false,
    "e": "Data protection law still applies: purpose, minimisation and retention."
  },
  {
    "id": "h-osint-q5",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-osint-scope"
    ],
    "p": "Rules of engagement should name a person to warn if something goes wrong.",
    "v": true,
    "e": "An incident during the test must be stopped and explained without delay."
  },
  {
    "id": "h-osint-q6",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-passive"
    ],
    "p": "Which action is passive?",
    "o": [
      "Consulting a public certificate log",
      "Scanning all the ports of a target server",
      "Sending authentication requests",
      "Guessing thousands of site addresses"
    ],
    "e": "Consulting a third-party source sends no traffic to the target.",
    "w": {
      "1": "Scanning touches the target directly.",
      "2": "Attempts show up in its logs.",
      "3": "Mass enumeration is exploration."
    }
  },
  {
    "id": "h-osint-q7",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-passive"
    ],
    "p": "What does OSINT stand for?",
    "o": [
      "Open source intelligence",
      "Operating system intrusion tool",
      "Office for incident notification",
      "Ordering of internal services"
    ],
    "e": "It means collecting and analysing information accessible without bypassing protection.",
    "w": {
      "1": "OSINT is not a particular program.",
      "2": "No body carries that meaning.",
      "3": "The term refers to intelligence."
    }
  },
  {
    "id": "h-osint-q8",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-passive"
    ],
    "p": "Passive reconnaissance usually leaves few traces at the target.",
    "v": true,
    "e": "Requests go to third parties; the target does not see them in its logs."
  },
  {
    "id": "h-osint-q9",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-passive"
    ],
    "p": "Why record the date and source of each result?",
    "o": [
      "Information ages and must be checkable",
      "To give the final report a more serious length",
      "To avoid cross-checking later",
      "To encrypt the collected data"
    ],
    "e": "The reader must be able to judge freshness and reliability. Undated data cannot be assessed.",
    "w": {
      "1": "Length is not a goal.",
      "2": "The date precisely helps cross-checking.",
      "3": "Writing a date encrypts nothing."
    }
  },
  {
    "id": "h-osint-q10",
    "t": "single",
    "d": 3,
    "s": [
      "h-osint-passive",
      "h-osint-scope"
    ],
    "p": "The mandate only allows passive work. Which action must be refused?",
    "o": [
      "Querying the target web server in bulk",
      "Quietly reading the published job adverts",
      "Searching a name registry",
      "Consulting public certificates"
    ],
    "e": "Bulk requests to the target are active reconnaissance. Volume and target make the difference.",
    "w": {
      "1": "That is a public third-party source.",
      "2": "Looking up a registry is passive.",
      "3": "Those logs are external to the target."
    }
  },
  {
    "id": "h-osint-q11",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-technical"
    ],
    "p": "Which DNS record names the mail servers?",
    "o": [
      "MX",
      "A",
      "NS",
      "CNAME"
    ],
    "e": "MX (Mail eXchanger) indicates the servers receiving the domain’s mail.",
    "w": {
      "1": "A gives an IPv4 address.",
      "2": "NS names the name servers.",
      "3": "CNAME is an alias to another name."
    }
  },
  {
    "id": "h-osint-q12",
    "t": "short",
    "d": 1,
    "s": [
      "h-osint-technical"
    ],
    "p": "Which acronym names the system translating domain names into addresses?",
    "a": [
      "DNS"
    ],
    "e": "DNS, the Domain Name System, also publishes service information."
  },
  {
    "id": "h-osint-q13",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-technical"
    ],
    "p": "What do Certificate Transparency logs reveal?",
    "o": [
      "Names for which a certificate was issued",
      "The passwords chosen by the administrators",
      "The content of exchanged emails",
      "The list of staff on leave"
    ],
    "e": "They show subdomains never announced, sometimes forgotten. It is a valuable source for defenders too.",
    "w": {
      "1": "A certificate holds no password.",
      "2": "The logs see no message.",
      "3": "They carry no staff information."
    }
  },
  {
    "id": "h-osint-q14",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-technical"
    ],
    "p": "A DNS record pointing to an abandoned service may carry a takeover risk.",
    "v": true,
    "e": "A third party may sometimes claim the resource at the provider and answer under your name."
  },
  {
    "id": "h-osint-q15",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-technical"
    ],
    "p": "Which record describes how unauthenticated mail should be handled?",
    "o": [
      "The DMARC policy in TXT",
      "The website’s A record",
      "The zone time to live",
      "The registrar’s name"
    ],
    "e": "DMARC states the wanted policy when SPF and DKIM do not validate the sender.",
    "w": {
      "1": "It only gives an address.",
      "2": "It controls caching.",
      "3": "It identifies a provider."
    }
  },
  {
    "id": "h-osint-q16",
    "t": "multi",
    "d": 2,
    "s": [
      "h-osint-technical"
    ],
    "p": "Which records concern mail protection? (several answers)",
    "o": [
      "SPF",
      "DKIM",
      "DMARC",
      "CNAME",
      "PTR"
    ],
    "k": 3,
    "e": "SPF, DKIM and DMARC help verify the sender and handle spoofing.",
    "w": {
      "3": "It is a name alias.",
      "4": "It is reverse resolution of an address."
    }
  },
  {
    "id": "h-osint-q17",
    "t": "single",
    "d": 3,
    "s": [
      "h-osint-technical",
      "h-osint-report"
    ],
    "p": "A name from a three-year-old certificate no longer answers. What do you say?",
    "o": [
      "Old trace, to confirm with the owner",
      "Server certainly compromised",
      "Exploitable critical flaw",
      "The domain has been stolen by a third party"
    ],
    "e": "No answer proves nothing: state the uncertainty and check the record.",
    "w": {
      "1": "Nothing shows a compromise.",
      "2": "No flaw was observed.",
      "3": "No evidence indicates it."
    }
  },
  {
    "id": "h-osint-q18",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-leaks"
    ],
    "p": "What are a document’s metadata?",
    "o": [
      "Information describing the file",
      "The main text as it shows on the screen",
      "The encryption applied to the disk",
      "The network checksum of the packets"
    ],
    "e": "Author, software or dates may reveal internal details. They can be viewed in the file properties.",
    "w": {
      "1": "That is the content itself.",
      "2": "It does not describe a file.",
      "3": "It concerns transmission, not the document."
    }
  },
  {
    "id": "h-osint-q19",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-leaks"
    ],
    "p": "You find an access key in a public repository. What is the right reaction?",
    "o": [
      "Report it so it gets revoked",
      "Test it to measure its rights",
      "Keep it for a later engagement",
      "Copy it in clear into the report"
    ],
    "e": "An exposed secret is compromised; trying it would be unauthorised access without a mandate. Warn the agreed contact without waiting.",
    "w": {
      "1": "That uses access without consent.",
      "2": "No purpose justifies it.",
      "3": "The report would become a new leak."
    }
  },
  {
    "id": "h-osint-q20",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-osint-leaks"
    ],
    "p": "A job advert may reveal the technologies an organisation uses.",
    "v": true,
    "e": "Requested skills often indicate products and versions. Review job adverts before publication to limit the details."
  },
  {
    "id": "h-osint-q21",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-leaks"
    ],
    "p": "What should be collected to assess phishing risk?",
    "o": [
      "Address format and exposed roles",
      "The whole family life of every employee",
      "Executives’ bank statements",
      "Staff medical history"
    ],
    "e": "These are enough to assess risk without intruding on private life.",
    "w": {
      "1": "Intrusion unrelated to the need.",
      "2": "Illegal and useless collection.",
      "3": "Highly sensitive data, never justified."
    }
  },
  {
    "id": "h-osint-q22",
    "t": "multi",
    "d": 2,
    "s": [
      "h-osint-leaks"
    ],
    "p": "Where can internal information leak? (several answers)",
    "o": [
      "Document metadata",
      "Public code repositories",
      "Published office photos",
      "The memory of a powered-off computer",
      "An unplugged network cable"
    ],
    "k": 3,
    "e": "Published documents, code and images are frequent sources of internal detail.",
    "w": {
      "3": "Nothing there is published outward.",
      "4": "An unplugged cable spreads nothing."
    }
  },
  {
    "id": "h-osint-q23",
    "t": "short",
    "d": 2,
    "s": [
      "h-osint-leaks"
    ],
    "p": "What do you call the information describing a file (author, dates)?",
    "a": [
      "metadata",
      "the metadata"
    ],
    "e": "Metadata is cleaned before publishing a document. Clean them before anything goes online."
  },
  {
    "id": "h-osint-q24",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-report"
    ],
    "p": "What does cross-checking information mean?",
    "o": [
      "Confirming it with an independent source",
      "Copying it twice in a row into the report",
      "Deleting it if it is awkward",
      "Translating it into another language"
    ],
    "e": "Two independent sources raise confidence in the fact. A copy of the same source does not count.",
    "w": {
      "1": "Repetition confirms nothing.",
      "2": "You do not pick facts.",
      "3": "Language does not change reliability."
    }
  },
  {
    "id": "h-osint-q25",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-report"
    ],
    "p": "How should an inferred but unobserved element be presented?",
    "o": [
      "As a hypothesis with its confidence level",
      "As an established, certain and verified fact",
      "By leaving it out altogether",
      "By attributing it to the client"
    ],
    "e": "The reader must know what is proven and what remains to check.",
    "w": {
      "1": "That would mislead the reader.",
      "2": "A useful lead would be lost.",
      "3": "That would be a false attribution."
    }
  },
  {
    "id": "h-osint-q26",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-report"
    ],
    "p": "An organisation’s public exposure stays stable from year to year.",
    "v": false,
    "e": "Every release changes it: the search is repeated. Continuous watching complements one-off searches."
  },
  {
    "id": "h-osint-q27",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-report"
    ],
    "p": "Which action follows the discovery of a forgotten subdomain?",
    "o": [
      "Remove the service and its record",
      "Simply hide it away in the next report",
      "Use it as a test environment",
      "Wait for it to expire by itself"
    ],
    "e": "Removing what is no longer used reduces exposed surface. Then check the name no longer answers.",
    "w": {
      "1": "The risk would remain.",
      "2": "A forgotten, unpatched service would make a very poor test bed.",
      "3": "A record does not vanish on its own."
    }
  },
  {
    "id": "h-osint-q28",
    "t": "single",
    "d": 3,
    "s": [
      "h-osint-report",
      "h-osint-technical"
    ],
    "p": "How can you be quickly warned of a new exposed name on your domain?",
    "o": [
      "Watch newly issued certificates",
      "Patiently wait for the following yearly audit",
      "Restart the DNS server nightly",
      "Disable website encryption"
    ],
    "e": "Public logs report issuance as it happens. An automatic alert is enough to start.",
    "w": {
      "1": "The delay would be far too long.",
      "2": "That shows no new name.",
      "3": "That would weaken security."
    }
  },
  {
    "id": "h-osint-q29",
    "t": "multi",
    "d": 2,
    "s": [
      "h-osint-report"
    ],
    "p": "What is noted for each OSINT finding? (several answers)",
    "o": [
      "The source",
      "The observation date",
      "The confidence level",
      "A guessed password",
      "The energy supplier’s name"
    ],
    "k": 3,
    "e": "Source, date and confidence allow verification and decision.",
    "w": {
      "3": "Guessing a secret is outside reconnaissance.",
      "4": "Information foreign to the finding."
    }
  },
  {
    "id": "h-osint-q30",
    "t": "open",
    "d": 2,
    "s": [
      "h-osint-scope",
      "h-osint-passive"
    ],
    "p": "You are asked to assess a non-profit’s public exposure. Describe your first steps.",
    "m": "Obtain written agreement and scope, name a contact, start with passive sources (DNS, certificates, sites, documents, repositories), record source and date, cross-check, limit personal data, then propose actions.",
    "c": [
      "Authorisation and scope first",
      "Passive sources and traceability",
      "Personal data protection and actions"
    ],
    "e": "Mandate precedes technique, and results must serve protection."
  },
  {
    "id": "h-osint-q31",
    "t": "open",
    "d": 3,
    "s": [
      "h-osint-leaks",
      "h-osint-report"
    ],
    "p": "You find a live secret in the history of an organisation repository. What do you do?",
    "m": "Do not try it, warn the contact at once, recommend revocation then history cleanup, check usage logs, mask the value in the report and propose secret detection before publishing.",
    "c": [
      "Does not try the secret",
      "Revocation first and immediate reporting",
      "Prevention and masking"
    ],
    "e": "Removing the file is not enough: history and copies keep the value."
  },
  {
    "id": "h-osint-q32",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-passive",
      "h-osint-technical"
    ],
    "p": "What do you consult to learn who holds a domain name?",
    "o": [
      "The registry through whois or RDAP",
      "The local password file",
      "The routing table of the local workstation",
      "The browser cache"
    ],
    "e": "Registries publish registration data, sometimes partly redacted.",
    "w": {
      "1": "It concerns the machine’s accounts.",
      "2": "It says where to send packets.",
      "3": "It does not describe ownership of a name."
    }
  },
  {
    "id": "h-osint-q33",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-leaks",
      "h-osint-scope"
    ],
    "p": "Trying a password found online is acceptable if it is to warn the organisation.",
    "v": false,
    "e": "It is unauthorised authentication: reporting is enough to act."
  },
  {
    "id": "h-osint-q34",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-technical",
      "h-osint-leaks"
    ],
    "p": "Why do test environments deserve particular attention?",
    "o": [
      "They are often weaker and forgotten",
      "They are always completely cut off from any network",
      "They never contain data",
      "They are legally off limits"
    ],
    "e": "Copies of real data and debug settings are sometimes there. Hold them to the same standard as production.",
    "w": {
      "1": "Many are exposed on the Internet.",
      "2": "They often receive real copies.",
      "3": "No law protects them by nature."
    }
  },
  {
    "id": "h-osint-q35",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-scope",
      "h-osint-report"
    ],
    "p": "What is the end goal of reconnaissance run by defenders?",
    "o": [
      "Reducing needless exposure",
      "Collecting as much data as possible",
      "Impressing management",
      "Replacing patches"
    ],
    "e": "Every discovery should lead to a decision: remove, protect or accept.",
    "w": {
      "1": "Quantity is not a goal.",
      "2": "Impression is not protection.",
      "3": "Patching remains necessary."
    }
  },
  {
    "id": "h-osint-q36",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-report",
      "h-osint-scope"
    ],
    "p": "How should reconnaissance results be protected?",
    "o": [
      "Limited access, encryption and a deletion date",
      "Publishing on a share open to everyone",
      "Emailing them to the whole company",
      "Keeping them forever on a personal computer"
    ],
    "e": "Put together, public facts describe an attack path and include personal data.",
    "w": {
      "1": "Anyone could exploit them.",
      "2": "Distribution far exceeds the need.",
      "3": "Control and erasure would be lost."
    }
  },
  {
    "id": "h-osint-q37",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-technical",
      "h-osint-report"
    ],
    "p": "How much is data from an Internet indexing service worth?",
    "o": [
      "A lead to check, not a conclusion",
      "A final, always up-to-date proof",
      "Permission to test the server",
      "Information of no interest at all"
    ],
    "e": "Collection may date back months and the address may have changed hands.",
    "w": {
      "1": "Data ages and contains errors.",
      "2": "A third-party index grants no mandate.",
      "3": "It usefully guides verification."
    }
  },
  {
    "id": "h-osint-q38",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-osint-leaks"
    ],
    "p": "An unknown file found during research can safely be opened on your work computer.",
    "v": false,
    "e": "It may be booby-trapped: examine it in an isolated environment."
  },
  {
    "id": "h-osint-q39",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-passive",
      "h-osint-report"
    ],
    "p": "How should a collection start?",
    "o": [
      "With precise questions to answer",
      "By downloading everything that exists",
      "With a full scan of the target",
      "By writing the conclusion"
    ],
    "e": "Clear questions guide which sources to use and tell you when to stop.",
    "w": {
      "1": "You would drown in useless data.",
      "2": "That is active and needs approval.",
      "3": "You would conclude before observing."
    }
  },
  {
    "id": "h-osint-q40",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-scope",
      "h-osint-report"
    ],
    "p": "Ordinary pieces of information put together can be a serious risk.",
    "v": true,
    "e": "Address format, role and calendar allow a convincing message, for example."
  },
  {
    "id": "h-osint-q41",
    "t": "single",
    "d": 3,
    "s": [
      "h-osint-scope",
      "h-osint-technical"
    ],
    "p": "The mandate covers example.org. A certificate reveals a name belonging to an unlisted subsidiary. What now?",
    "o": [
      "Ask whether it falls within scope",
      "Scan it since it belongs to the group",
      "Drop it from the report silently",
      "Test it at night to stay discreet"
    ],
    "e": "Belonging to the group is not authorisation: only the client extends scope, in writing.",
    "w": {
      "1": "Ownership links authorise no testing.",
      "2": "The client needs to know.",
      "3": "Discretion does not replace a mandate."
    }
  },
  {
    "id": "h-osint-q42",
    "t": "multi",
    "d": 2,
    "s": [
      "h-osint-leaks",
      "h-osint-report"
    ],
    "p": "Which measures reduce leaks through published documents? (several answers)",
    "o": [
      "Clean metadata before publishing",
      "Review published images and screenshots",
      "Make files larger",
      "Turn every document into a picture"
    ],
    "k": 2,
    "e": "What is removed before going online can never be collected by an outsider.",
    "w": {
      "2": "Size removes no information.",
      "3": "A picture can keep metadata and visible details."
    }
  }
];
