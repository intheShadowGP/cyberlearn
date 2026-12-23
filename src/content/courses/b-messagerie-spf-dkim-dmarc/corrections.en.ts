// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "b-messagerie-spf-dkim-dmarc",
  questions: {
    "mailauth-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "SPF lists the addresses and servers authorised for the envelope domain.",
      "whyWrong": {
        "b": "The public key used to verify the signatures on messages",
        "d": "The handling requested for messages that fail the checks",
        "c": "The list of recipients allowed to reply to the domain"
      }
    },
    "mailauth-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "SPF concerns the envelope (or HELO) identity, not what the reader sees.",
      "whyWrong": {
        "d": "The domain of the address shown in the From header",
        "c": "The domain of the reply address chosen by the author",
        "a": "The domain of the DNS server hosting the recipient zone"
      }
    },
    "mailauth-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "RFC 7208 forbids a check selecting more than one record. The two identities may differ.",
      "whyWrong": {
        "d": "Automatic merging of both lists by the recipient",
        "a": "Use of only the most recent record in the zone",
        "b": "A doubling of the ten-lookup limit that applies"
      }
    },
    "mailauth-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "Beyond ten, includes counted, the result is a permanent error.",
      "whyWrong": {
        "b": "Two",
        "a": "Fifty",
        "c": "No limit"
      }
    },
    "mailauth-q5": {
      "type": "truefalse",
      "correct": false,
      "explanation": "`+all` allows any server to send: the protection disappears."
    },
    "mailauth-q6": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The relaying server is not in the original domain’s list. The mail concerned is then no longer authenticated by SPF."
    },
    "mailauth-q7": {
      "type": "short",
      "accepted": [
        "v=spf1"
      ],
      "explanation": "The version `v=spf1` identifies the record among the domain’s TXT records."
    },
    "mailauth-q8": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "A short, checked list within the lookup limit stays reliable.",
      "whyWrong": {
        "e": "Adding `+all` to avoid rejections",
        "b": "Publishing a second backup record"
      }
    },
    "mailauth-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "Verification confirms the integrity of the parts signed by the key holder.",
      "whyWrong": {
        "b": "That the author of the message is a trustworthy person",
        "c": "That the message was encrypted end to end to the reader",
        "a": "That the attachments contain no malicious software at all"
      }
    },
    "mailauth-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "The `s=` and `d=` tags build the key’s DNS name. A missing or different key makes verification fail.",
      "whyWrong": {
        "b": "In a certificate attached in clear to every message sent",
        "d": "In the Authentication-Results header added by the sender",
        "c": "In a central directory run by the mail providers"
      }
    },
    "mailauth-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "The selector allows one key per service and rotation without disruption.",
      "whyWrong": {
        "d": "To choose which recipients receive a signed message",
        "c": "To define the policy applied to failing messages",
        "a": "To list the IP addresses authorised to send mail"
      }
    },
    "mailauth-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "At least 1024 bits are required and 2048 recommended; `rsa-sha1` is banned.",
      "whyWrong": {
        "d": "512 bits",
        "a": "768 bits",
        "b": "Exactly 1024 bits"
      }
    },
    "mailauth-q13": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Modifying the signed body changes the hash and verification fails."
    },
    "mailauth-q14": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It signs only the start of the body and lets unsigned content be added."
    },
    "mailauth-q15": {
      "type": "short",
      "accepted": [
        "d=",
        "d"
      ],
      "explanation": "The `d=` tag names the domain claiming the signature. The old selector stays published during the transition."
    },
    "mailauth-q16": {
      "type": "open",
      "model": "Publish the new key under a new selector, wait for propagation, sign with it, keep the old one while in-transit messages are delivered, then remove it.",
      "criteria": [
        "Publishes the new key before using it",
        "Removes the old one after a delay"
      ],
      "explanation": "Temporary coexistence of both keys avoids verification failures."
    },
    "mailauth-q17": {
      "type": "single",
      "correct": "c",
      "explanation": "One of the two mechanisms aligned with the displayed domain is enough.",
      "whyWrong": {
        "d": "SPF and DKIM both passing, whatever domain is concerned",
        "a": "A valid envelope address and an identical reply address",
        "b": "A valid signature from any domain that exists in the DNS"
      }
    },
    "mailauth-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "RFC 9989, published in May 2026, obsoletes RFC 7489 and 9091.",
      "whyWrong": {
        "c": "RFC 7489",
        "a": "RFC 7208",
        "d": "RFC 6376"
      }
    },
    "mailauth-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "`p=none` lets you receive reports without changing mail handling.",
      "whyWrong": {
        "d": "Immediate rejection of every message failing DMARC",
        "b": "Quarantine of the messages that are not DKIM signed",
        "c": "Disabling the reports that are sent to the domain"
      }
    },
    "mailauth-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "In test mode the applied policy is one level below the published one.",
      "whyWrong": {
        "b": "Reject twice as many messages as without the test tag",
        "c": "Ignore the record entirely and produce no report at all",
        "a": "Reject only the messages from non-existent subdomains"
      }
    },
    "mailauth-q21": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Partial application by percentage was removed in favour of test mode."
    },
    "mailauth-q22": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It is a request from the domain owner; the recipient decides."
    },
    "mailauth-q23": {
      "type": "single",
      "correct": "c",
      "explanation": "The XML reports summarise message counts and results per IP address.",
      "whyWrong": {
        "a": "A full copy of the text of every failing message",
        "d": "The passwords of the accounts that sent the messages",
        "b": "The list of recipients who opened the emails"
      }
    },
    "mailauth-q24": {
      "type": "short",
      "accepted": [
        "_dmarc"
      ],
      "explanation": "The name is `_dmarc` followed by the domain, with a TXT record."
    },
    "mailauth-q25": {
      "type": "single",
      "correct": "a",
      "explanation": "Without a sender inventory, legitimate messages would be refused.",
      "whyWrong": {
        "d": "Remove DKIM signing from applications to simplify",
        "b": "Publish a second SPF record to serve as a backup",
        "c": "Ask recipients to switch off their mail filtering"
      }
    },
    "mailauth-q26": {
      "type": "multi",
      "correct": [
        "b",
        "d"
      ],
      "explanation": "Declaring that no sending is legitimate makes spoofing easier to refuse.",
      "whyWrong": {
        "a": "Publishing nothing to stay discreet",
        "c": "Adding `+all` to the domain’s SPF"
      }
    },
    "mailauth-q27": {
      "type": "single",
      "correct": "b",
      "explanation": "Only the header added by trusted infrastructure is usable. Full vigilance is still needed.",
      "whyWrong": {
        "d": "The first one found at the bottom of the message, from anyone",
        "a": "The one the sender copied into the body of the email",
        "c": "Any of them as long as it holds at least one pass"
      }
    },
    "mailauth-q28": {
      "type": "single",
      "correct": "d",
      "explanation": "Authentication covers the domain actually used, however misleading.",
      "whyWrong": {
        "c": "The message is safe since all the checks have passed",
        "a": "DMARC is misconfigured at the recipient and needs redoing",
        "b": "The DKIM signature was copied from the original domain"
      }
    },
    "mailauth-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "It uses authorised infrastructure: detection must look for other signs."
    },
    "mailauth-q30": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Addresses and results show where the message really comes from.",
      "whyWrong": {
        "a": "The colour of the displayed signature",
        "e": "The length of the subject line"
      }
    },
    "mailauth-q31": {
      "type": "open",
      "model": "Verify through a known independent channel without using contact details from the message; follow the account-change procedure; report the doubt; authentication does not cover a compromised mailbox.",
      "criteria": [
        "Verifies through an independent channel",
        "Does not conclude safety from DMARC alone"
      ],
      "explanation": "A human procedure complements technical checks. Human verification remains essential."
    },
    "mailauth-q32": {
      "type": "single",
      "correct": "d",
      "explanation": "Without alignment, the validated domain may be the attacker’s.",
      "whyWrong": {
        "a": "SPF only works between two servers of the same company",
        "c": "The result expires before the reader opens the message",
        "b": "It is always written by the sender and not the server"
      }
    },
    "mailauth-q33": {
      "type": "single",
      "correct": "a",
      "explanation": "A changed A record would authorise a new server without any review of the SPF policy.",
      "whyWrong": {
        "c": "The `a` mechanism is banned by the current SPF specification",
        "d": "Explicit addresses encrypt the exchanges between the servers",
        "b": "Recipients systematically ignore a published `a` mechanism"
      }
    },
    "mailauth-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "Signing must be set up with your domain for DKIM to contribute to DMARC.",
      "whyWrong": {
        "a": "The message passes DMARC since the signature is cryptographically valid",
        "d": "The recipient replaces the signature with one of the displayed domain",
        "c": "The provider’s DMARC policy applies to your own domain"
      }
    },
    "mailauth-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "Relaxed mode compares organisational domains and therefore accepts subdomains.",
      "whyWrong": {
        "a": "A signature from a domain that looks like the displayed one",
        "b": "A signature from any provider listed in the SPF record",
        "d": "No signature, if the reply address belongs to the domain"
      }
    },
    "mailauth-q36": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A subdomain is no longer enough when `adkim=s` or `aspf=s` is published."
    },
    "mailauth-q37": {
      "type": "single",
      "correct": "c",
      "explanation": "Servers add their line above the earlier ones. Other sources of information do not replace it.",
      "whyWrong": {
        "a": "From top to bottom, each server writing at the end",
        "d": "In alphabetical order of the server names",
        "b": "Only the middle line, which is the signed one"
      }
    },
    "mailauth-q38": {
      "type": "single",
      "correct": "b",
      "explanation": "Successful authentication shows authorised infrastructure was used.",
      "whyWrong": {
        "d": "Plain spoofing of the From header from an unknown server",
        "a": "A lookalike domain registered by a fraudster the day before",
        "c": "A display error in the recipients’ mail reading software"
      }
    },
    "mailauth-q39": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The original message with its full headers is required. Reading therefore reverses the display order."
    },
    "mailauth-q40": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "The decision relies on reports and a prepared rollback. The reports help identify the exact source.",
      "whyWrong": {
        "c": "A big mailing goes out tomorrow",
        "b": "Reports were never opened"
      }
    },
    "mailauth-q41": {
      "type": "short",
      "accepted": [
        "rua",
        "rua="
      ],
      "explanation": "The `rua` tag says where aggregate reports are sent. A picture does not contain that information."
    },
    "mailauth-q42": {
      "type": "open",
      "model": "Obtain the originals, read the exact domain and results, tell spoofing, lookalike and compromise apart, act accordingly, warn customers and track fixes.",
      "criteria": [
        "Asks for original headers",
        "Tells the three cases apart and adapts"
      ],
      "explanation": "The domain and the results direct the response. You must also be able to roll back quickly."
    }
  },
};
