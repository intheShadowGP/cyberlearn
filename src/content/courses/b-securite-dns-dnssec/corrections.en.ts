// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "b-securite-dns-dnssec",
  questions: {
    "dnssec-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "The recursive resolver walks the hierarchy and caches answers for its clients.",
      "whyWrong": {
        "d": "The server authoritative for the requested domain",
        "a": "The root server, which knows every address",
        "b": "The registrar of the domain name"
      }
    },
    "dnssec-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "The TTL sets how long a resolver may reuse an answer without asking again.",
      "whyWrong": {
        "a": "The number of routers the query may cross before being dropped",
        "c": "The expiry date of the domain name at the registry",
        "b": "The validity period of the zone’s DNSSEC signature"
      }
    },
    "dnssec-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Open recursion on an authoritative server exposes its cache and enables abuse."
    },
    "dnssec-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "DNSSEC signs zone data so the answer can be verified. The host itself consults no other machine.",
      "whyWrong": {
        "d": "Confidentiality of the names each user requests",
        "c": "Permanent availability of the signed zone’s servers",
        "a": "The honesty of the website the name leads to"
      }
    },
    "dnssec-q5": {
      "type": "single",
      "correct": "a",
      "explanation": "The DS holds a digest of the child key and links the chain of trust.",
      "whyWrong": {
        "c": "RRSIG",
        "b": "NSEC",
        "d": "CNAME"
      }
    },
    "dnssec-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "Each signed record set has its RRSIG signature with dates. A change therefore stays invisible for a while.",
      "whyWrong": {
        "c": "To declare the authorised mail servers of the domain",
        "a": "To prove that a requested name does not exist in the zone",
        "d": "To publish the public key used by the child zone"
      }
    },
    "dnssec-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "The chain of trust is broken for those that validate, hence a partial outage.",
      "whyWrong": {
        "c": "Validating resolvers ignore the DS and accept the new zone",
        "a": "The parent zone re-signs the child zone by itself",
        "b": "All resolvers, validating or not, become unreachable"
      }
    },
    "dnssec-q8": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The data is signed, not encrypted: queries remain visible. The queries, however, remain readable."
    },
    "dnssec-q9": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Iterations cost computation without really protecting guessable names."
    },
    "dnssec-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "RFC 9904 moves the requirement source to IANA registries, easier to keep current.",
      "whyWrong": {
        "c": "The fixed table contained in RFC 8624 of 2019",
        "b": "The documentation of each individual registrar",
        "d": "The list of algorithms accepted by web browsers"
      }
    },
    "dnssec-q11": {
      "type": "short",
      "accepted": [
        "ad",
        "AD"
      ],
      "explanation": "The `ad` flag (authenticated data) is only trustworthy if the link to the resolver is."
    },
    "dnssec-q12": {
      "type": "open",
      "model": "Publish the new key, add its DS in the parent zone, wait for caches to expire, then remove the old DS and key, monitoring validation.",
      "criteria": [
        "Introduces the new key before removing the old one",
        "Accounts for caches and the parent DS"
      ],
      "explanation": "Coexistence and waiting for caches avoid breaking the chain."
    },
    "dnssec-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "RFC 7858 assigns port 853 to DNS over TLS. A validating resolver uses it to walk down the chain.",
      "whyWrong": {
        "b": "53",
        "a": "443",
        "d": "993"
      }
    },
    "dnssec-q14": {
      "type": "single",
      "correct": "a",
      "explanation": "DoH carries DNS queries inside HTTPS, mixing them with other web traffic.",
      "whyWrong": {
        "c": "It uses a DNSSEC signature that hides the names",
        "d": "It replaces names with addresses before sending",
        "b": "It travels over ICMP, which is seldom monitored"
      }
    },
    "dnssec-q15": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Encryption protects the path to the resolver, which decrypts the query."
    },
    "dnssec-q16": {
      "type": "truefalse",
      "correct": false,
      "explanation": "DoT protects the link to the resolver; DNSSEC attests the origin of zone data."
    },
    "dnssec-q17": {
      "type": "short",
      "accepted": [
        "quic"
      ],
      "explanation": "DoQ carries DNS over QUIC, itself on top of UDP, on port 853."
    },
    "dnssec-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Resolution goes through a third party, outside the organisation’s controls.",
      "whyWrong": {
        "c": "It makes every internal zone signed with DNSSEC",
        "a": "It also encrypts the application traffic after the query",
        "d": "It stops the external resolver from seeing the requested names"
      }
    },
    "dnssec-q19": {
      "type": "multi",
      "correct": [
        "c",
        "d",
        "e"
      ],
      "explanation": "Offering a controlled encrypted path avoids workarounds and keeps visibility.",
      "whyWrong": {
        "a": "Letting each application choose alone",
        "b": "Cutting all encryption with no alternative"
      }
    },
    "dnssec-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "A small query with a spoofed source triggers a much larger answer to the victim.",
      "whyWrong": {
        "c": "It automatically publishes its users’ passwords",
        "a": "It signs false records with the keys of the root",
        "b": "It forces all clients to use port 53 over TCP"
      }
    },
    "dnssec-q21": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A transfer copies the whole zone: restrict it to authenticated secondaries."
    },
    "dnssec-q22": {
      "type": "short",
      "accepted": [
        "TSIG"
      ],
      "explanation": "TSIG signs messages between servers with a shared secret. It protects the path, not the data at its source."
    },
    "dnssec-q23": {
      "type": "single",
      "correct": "c",
      "explanation": "The record points to a free resource that someone else can recreate under your name.",
      "whyWrong": {
        "a": "An attacker guesses the password of a secondary name server",
        "d": "A resolver keeps an old address in its cache for too long",
        "b": "A signed zone expires because signatures were not renewed"
      }
    },
    "dnssec-q24": {
      "type": "single",
      "correct": "a",
      "explanation": "Data can be encoded in the queried names; correlate with the process.",
      "whyWrong": {
        "b": "A single A query to the company’s official website",
        "c": "Answers cached with a time to live of one day",
        "d": "A resolver that correctly validates the signatures"
      }
    },
    "dnssec-q25": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Legitimate software produces them too: correlate before concluding."
    },
    "dnssec-q26": {
      "type": "multi",
      "correct": [
        "b",
        "d",
        "e"
      ],
      "explanation": "A protected account, lock and monitoring reduce takeover. The two mechanisms therefore complement each other.",
      "whyWrong": {
        "c": "A password shared by the whole team",
        "a": "Removing the renewal date"
      }
    },
    "dnssec-q27": {
      "type": "open",
      "model": "Inventory domains and servers, protect admin accounts, close resolvers and enable validation, log and review records.",
      "criteria": [
        "Starts with an inventory",
        "Protects accounts and service, then monitors"
      ],
      "explanation": "Low-risk, high-effect steps come first. It avoids TCP’s connection set-up delays."
    },
    "dnssec-q28": {
      "type": "single",
      "correct": "c",
      "explanation": "NXDOMAIN means the requested name does not exist in the zone.",
      "whyWrong": {
        "b": "SERVFAIL",
        "d": "REFUSED",
        "a": "NOERROR"
      }
    },
    "dnssec-q29": {
      "type": "single",
      "correct": "b",
      "explanation": "`+cd` asks to skip validation: if the answer then arrives, validation is what fails.",
      "whyWrong": {
        "d": "The name does not exist and the answer comes from the host’s local cache",
        "a": "The resolver is open to the Internet and refuses as a protective measure",
        "c": "The encrypted transport is broken between the host and the authoritative server"
      }
    },
    "dnssec-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "This speeds up resolution and explains the delay before a change is visible everywhere."
    },
    "dnssec-q31": {
      "type": "single",
      "correct": "d",
      "explanation": "A short TTL before the change limits how long the old address is served.",
      "whyWrong": {
        "a": "Raise it sharply the day before to stabilise resolution",
        "c": "Remove it from all the records of the zone concerned",
        "b": "Leave it as is, since resolvers ignore that parameter"
      }
    },
    "dnssec-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "The difference between the two answers places the problem in the resolver.",
      "whyWrong": {
        "d": "The zone content, since the resolver copies it as it is",
        "a": "The registrar account, which has necessarily been compromised",
        "b": "The users’ web browser, which cannot read the answer"
      }
    },
    "dnssec-q33": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A query made too early may keep failing after the record is created."
    },
    "dnssec-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "Hashes make enumeration less direct without making it impossible.",
      "whyWrong": {
        "a": "NSEC3 encrypts the whole zone with the parent domain’s key",
        "d": "NSEC3 removes the proof that the requested name does not exist",
        "c": "NSEC3 prevents anyone from guessing a predictable name"
      }
    },
    "dnssec-q35": {
      "type": "single",
      "correct": "a",
      "explanation": "The parent must stop announcing a signed chain before signatures disappear.",
      "whyWrong": {
        "c": "Stop signing at once, then remove the DS within the month",
        "d": "Delete the DNSKEYs while keeping the DS as a backup",
        "b": "Change host without touching anything in the parent zone"
      }
    },
    "dnssec-q36": {
      "type": "truefalse",
      "correct": false,
      "explanation": "An intermediary can forge both answer and flag: the link must be protected."
    },
    "dnssec-q37": {
      "type": "single",
      "correct": "d",
      "explanation": "Reducing the volume sent back to one target lowers amplification.",
      "whyWrong": {
        "c": "The time during which resolvers keep the answers in cache",
        "b": "The number of zones that the server is able to host",
        "a": "The size of the signing keys used by the zone"
      }
    },
    "dnssec-q38": {
      "type": "single",
      "correct": "c",
      "explanation": "Legitimate software can behave similarly; the process often settles it.",
      "whyWrong": {
        "b": "Reinstall the host at once to prevent any spread",
        "d": "Send the suspicious domain a query containing internal data",
        "a": "Turn off resolver logging in order to lighten its load"
      }
    },
    "dnssec-q39": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The cause stays on the machine: it must be found and treated."
    },
    "dnssec-q40": {
      "type": "short",
      "accepted": [
        "ttl"
      ],
      "explanation": "The TTL (time to live) comes with every record served. The rest of the hierarchy is not involved."
    },
    "dnssec-q41": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "e"
      ],
      "explanation": "These three signals announce or reveal a broken chain of trust.",
      "whyWrong": {
        "d": "The colour of the website home page",
        "c": "The number of employees of the company"
      }
    },
    "dnssec-q42": {
      "type": "single",
      "correct": "a",
      "explanation": "A usable alternative reduces the temptation to bypass the policy.",
      "whyWrong": {
        "c": "Because blocking external resolvers makes DNSSEC stop working",
        "d": "Because an internal resolver removes the need for logging",
        "b": "Because browsers refuse any resolver that is not encrypted"
      }
    },
    "dnssec-q43": {
      "type": "single",
      "correct": "d",
      "explanation": "Queried names are potentially personal data: limit retention.",
      "whyWrong": {
        "c": "They necessarily contain the users’ passwords",
        "a": "They lose their accuracy after only a few hours",
        "b": "They stop DNSSEC validation when they grow large"
      }
    }
  },
};
