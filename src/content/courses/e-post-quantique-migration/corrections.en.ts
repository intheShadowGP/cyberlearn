// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "e-post-quantique-migration",
  questions: {
    "pqm-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Shor would break mechanisms based on factoring and the discrete logarithm.",
      "whyWrong": {
        "d": "AES-256 and SHA-3 are only weakened, not broken, by Grover.",
        "b": "Displayed passwords belong to another threat.",
        "c": "The paper medium of a certificate is not targeted by Shor."
      }
    },
    "pqm-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "This is compensated by choosing longer keys, for example 256 bits.",
      "whyWrong": {
        "b": "Grover does not offer an instant total break of symmetric encryption.",
        "c": "Grover protects nothing, it speeds up exhaustive search.",
        "a": "Grover speeds up search, its effect is real."
      }
    },
    "pqm-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "It concerns secrets whose confidentiality must last a long time.",
      "whyWrong": {
        "d": "Deleting data does not describe this adversary strategy.",
        "c": "Decrypting before transmission is not the strategy described.",
        "a": "Password harvesting belongs to another attack."
      }
    },
    "pqm-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "The CBOM extends the software bill of materials to cryptographic uses.",
      "whyWrong": {
        "a": "A CBOM is not an email encryption protocol.",
        "b": "A CBOM is not a type of banking card.",
        "d": "A CBOM is not a programming language."
      }
    },
    "pqm-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) were published in August 2024.",
      "whyWrong": {
        "a": "FIPS 140-3 concerns validation of cryptographic modules.",
        "d": "FIPS 197 describes AES, not ML-KEM.",
        "b": "FIPS 186-5 concerns classical signatures."
      }
    },
    "pqm-q6": {
      "type": "single",
      "correct": "d",
      "explanation": "Longer keys, such as 256 bits, restore a sufficient security margin against Grover’s speed-up.",
      "whyWrong": {
        "c": "40-bit keys would be negligible against any attack.",
        "a": "Doubling passwords does not protect keys.",
        "b": "Removing symmetric encryption would remove protection."
      }
    },
    "pqm-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "A long-lived secret is already exposed to harvesting today, whatever the date of the quantum computer.",
      "whyWrong": {
        "c": "A machine able to break RSA is not deployed everywhere.",
        "b": "Current cryptography remains used and useful today.",
        "d": "The arrival date remains uncertain, which is the starting point."
      }
    },
    "pqm-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "Discovery cross-checks several sources and is kept up to date continuously.",
      "whyWrong": {
        "c": "A company name does not reveal its algorithms.",
        "a": "Waiting for a report leaves the inventory incomplete.",
        "d": "A sales brochure does not reflect real configurations."
      }
    },
    "pqm-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "Fed by development pipelines and scans, the inventory stays alive as systems and suppliers evolve.",
      "whyWrong": {
        "c": "An inventory is meant to be used to decide.",
        "d": "A useful inventory contains actionable details.",
        "b": "Cryptography and its use evolve, hence the update."
      }
    },
    "pqm-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "Secret lifetime, exposure and migration difficulty are cross-checked.",
      "whyWrong": {
        "a": "Data without lasting value does not justify top priority.",
        "c": "Data neither transmitted nor stored is not exposed to harvesting.",
        "b": "An unknown owner is an inventory problem, not a priority criterion."
      }
    },
    "pqm-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "The risk mostly concerns key exchange; signatures require capability at the time of forgery.",
      "whyWrong": {
        "a": "Signature forgery assumes capability at the time of the attack.",
        "b": "Certificate expiry is an operations incident.",
        "d": "Losing a badge belongs to physical security."
      }
    },
    "pqm-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "ML-KEM replaces classical key exchanges based on RSA or Diffie-Hellman against the quantum threat.",
      "whyWrong": {
        "d": "SHA-256 is a hash function, it does not encapsulate a key.",
        "c": "AES-GCM is authenticated symmetric encryption, not an encapsulation mechanism.",
        "a": "CRC32 detects errors, it has no cryptographic role."
      }
    },
    "pqm-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "LMS and XMSS require rigorous state management to avoid any reuse.",
      "whyWrong": {
        "b": "These schemes do use keys.",
        "c": "Their speed is not the reason for the rigour required.",
        "d": "NIST published these schemes, it does not forbid them."
      }
    },
    "pqm-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "This has an impact on latency, protocols and embedded systems.",
      "whyWrong": {
        "b": "These mechanisms do use keys.",
        "a": "They apply to digital systems, not paper.",
        "c": "Several standards are published, even if others are in progress."
      }
    },
    "pqm-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "It reduces risk during the transition, at the price of added size and complexity.",
      "whyWrong": {
        "d": "Hybrid mode keeps classical cryptography.",
        "a": "It generally increases sizes, it does not reduce them.",
        "c": "It exempts from no performance or interoperability test."
      }
    },
    "pqm-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "The pilot reveals incompatibilities, latency and rollback needs.",
      "whyWrong": {
        "a": "An overnight switch prevents any rollback.",
        "b": "Immediately deleting old algorithms breaks partners and equipment.",
        "d": "An in-house implementation multiplies possible flaws."
      }
    },
    "pqm-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "An exception is recorded with a deadline and compensating measures.",
      "whyWrong": {
        "d": "Ignoring hard hardware leaves the risk with no owner.",
        "c": "Not inventorying it makes the exception invisible.",
        "a": "Exposing it more worsens the risk instead of reducing it."
      }
    },
    "pqm-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "History (MD5, SHA-1, SSL) shows that algorithms are retired one day.",
      "whyWrong": {
        "a": "Crypto-agility aims precisely at being able to change.",
        "d": "It does not remove cryptography.",
        "b": "Inventing one’s own algorithm is a bad practice."
      }
    },
    "pqm-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "The third party’s cryptographic roadmap is also required, since exposure goes through its storage chain.",
      "whyWrong": {
        "a": "Long-term data does not justify a low priority.",
        "b": "Delegating storage does not delegate responsibility.",
        "c": "A short certificate renews quickly, which differs from archives."
      }
    },
    "pqm-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "The plan has several flaws: no pilot, no rollback, dependence on a recent algorithm.",
      "whyWrong": {
        "b": "A plan with no pilot or rollback presents real risks.",
        "c": "An extra meeting corrects no flaw of the plan.",
        "d": "Removing tests increases the risk of outage."
      }
    },
    "pqm-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "Hard-coded cryptography slows any future migration; it is fixed through abstraction and configuration.",
      "whyWrong": {
        "a": "Hard-coded cryptography is a brake, not an asset.",
        "d": "It has a strong impact on the cost of a migration.",
        "b": "No legal obligation forbids modifying this code."
      }
    },
    "pqm-q22": {
      "type": "single",
      "correct": "d",
      "explanation": "Documents evolve: a draft may be replaced, hence the requirement to date them.",
      "whyWrong": {
        "c": "A timeline may change between draft and final versions.",
        "b": "An internally invented date has no reference value.",
        "a": "Reference bodies are the source to consult."
      }
    },
    "pqm-q23": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Protocols, certificates, libraries, hardware and suppliers are listed. Cable colour is of no interest.",
      "whyWrong": {
        "a": "Cable colour has no link with the cryptographic inventory."
      }
    },
    "pqm-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Lifetime, exposure, criticality and difficulty guide priority. An aesthetic preference is not part of it.",
      "whyWrong": {
        "a": "An aesthetic preference is not a risk criterion."
      }
    },
    "pqm-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "ML-KEM (FIPS 203), ML-DSA (FIPS 204) and SLH-DSA (FIPS 205). Reinforced MD5 is not in these standards.",
      "whyWrong": {
        "d": "MD5 is obsolete and was not standardized in this series."
      }
    },
    "pqm-q26": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Pilot, hybrid, rollback and verification are expected. Removing monitoring would be imprudent.",
      "whyWrong": {
        "a": "Removing monitoring prevents detecting migration problems."
      }
    },
    "pqm-q27": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Abstraction, configuration and rotation foster agility. Hard-coding destroys it.",
      "whyWrong": {
        "b": "Hard-coding makes changing algorithm costly."
      }
    },
    "pqm-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Grover roughly halves the security level; AES-256 keeps a significant margin."
    },
    "pqm-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "An adversary can capture and store exchanges today to decrypt them later."
    },
    "pqm-q30": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Without an inventory, hard-coded code, dependencies and suppliers are forgotten."
    },
    "pqm-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Proven and validated libraries are preferred, with tests, rather than implementing the mechanism yourself."
    },
    "pqm-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Security remains assured as long as one of the two resists, at the price of size and complexity."
    },
    "pqm-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Documents evolve (final versions, dates); they are dated and to verify before a decision."
    },
    "pqm-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Trust must hold throughout the lifetime of the hardware and its updates."
    },
    "pqm-q35": {
      "type": "short",
      "accepted": [
        "cbom",
        "CBOM"
      ],
      "explanation": "The CBOM extends the software bill of materials to cryptographic uses."
    },
    "pqm-q36": {
      "type": "short",
      "accepted": [
        "shor",
        "Shor",
        "shor’s algorithm",
        "shor's algorithm"
      ],
      "explanation": "Shor’s algorithm would break factoring and discrete logarithm on a sufficiently powerful machine."
    },
    "pqm-q37": {
      "type": "short",
      "accepted": [
        "ml-kem",
        "mlkem",
        "ml kem",
        "ML-KEM"
      ],
      "explanation": "FIPS 203 specifies ML-KEM, a key encapsulation mechanism published by NIST in August 2024."
    },
    "pqm-q38": {
      "type": "short",
      "accepted": [
        "crypto-agility",
        "cryptographic agility",
        "crypto agility",
        "cryptoagility",
        "crypto-agility"
      ],
      "explanation": "Crypto-agility is a survival condition against the evolution of algorithms."
    },
    "pqm-q39": {
      "type": "open",
      "model": "I rank medical archives first: very long-term confidentiality and storage at a third party, hence exposure to harvesting. I check their algorithms, require the third party’s roadmap and assess strong symmetric 256-bit keys and post-quantum mechanisms. Second, signed firmware: fifteen-year life and hard updates, so a suitable signature mechanism and a replaceable root of trust. Third, internal messaging, to monitor, then short certificates, easier to migrate. I record the assumptions and review them.",
      "criteria": [
        "The ranking is justified by lifetime and exposure.",
        "Actions for the first two uses are precise.",
        "The third party’s roadmap is mentioned.",
        "Assumptions are made explicit."
      ],
      "explanation": "Priority comes from secret lifetime, exposure and migration difficulty."
    },
    "pqm-q40": {
      "type": "open",
      "model": "I inventory access and traffic, confirm the high priority, then run a pilot on one site with latency and throughput measurements and an interoperability test with the client. I deploy in waves with the possibility of returning to classical mode, update the PKI and gateways, and document exceptions for hardware that cannot be updated with a replacement plan. I use proven libraries and track coverage indicators.",
      "criteria": [
        "The inventory and priority are cited.",
        "Pilot, measurements and interoperability are described.",
        "Waves and rollback are planned.",
        "Exceptions and proven libraries are mentioned."
      ],
      "explanation": "A migration is gradual, hybrid, measured and reversible, with exceptions documented along the way."
    },
    "pqm-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "Long-lived data can be recorded now and decrypted later, so it has to be handled first.",
      "whyWrong": {
        "c": "Its value disappears after a few minutes.",
        "d": "Data captured today will still be there.",
        "a": "Priority follows how long protection is needed."
      }
    },
    "pqm-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Cryptography also lives in VPNs, code, signatures, backups and embedded equipment."
    }
  },
};
