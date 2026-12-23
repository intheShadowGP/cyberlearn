// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "l-supply-chain-provenance",
  questions: {
    "scp-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "You reach everyone who depends on the compromised element (dependency, tool, build server), without touching their code directly.",
      "whyWrong": {
        "b": "Stealing a computer is a physical breach, not a chain attack.",
        "d": "Saturating a site is a denial of service, not a chain attack.",
        "c": "Phishing targets an employee, not an element upstream of delivery."
      }
    },
    "scp-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Provenance is a set of verifiable information that traces the artifact back to its origin.",
      "whyWrong": {
        "b": "A licence price is not provenance information.",
        "d": "The number of users is not provenance information.",
        "a": "An interface colour is not provenance information."
      }
    },
    "scp-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "Transitive dependencies make up most of the surface and must be inventoried.",
      "whyWrong": {
        "b": "The installation rhythm does not define a transitive dependency.",
        "c": "An in-house dependency is not transitive by nature.",
        "a": "A removed dependency is no longer a dependency."
      }
    },
    "scp-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "Cosign signs and verifies; Fulcio issues ephemeral certificates; Rekor is the transparency log.",
      "whyWrong": {
        "d": "Fulcio is the certificate authority, not the signing client.",
        "a": "Rekor is the transparency log, not the signing tool.",
        "c": "SPDX is an SBOM format, not a Sigstore tool."
      }
    },
    "scp-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "The SBOM is a structured, machine-readable inventory of an artifact’s components.",
      "whyWrong": {
        "c": "A database backup is not what the SBOM designates.",
        "b": "A server operations system is not what the SBOM designates.",
        "a": "An office standard is not what the SBOM designates."
      }
    },
    "scp-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "The countermeasure uses namespaces, an internal repository first and explicitly configured sources.",
      "whyWrong": {
        "b": "Forgetting a password is not dependency confusion.",
        "a": "A server outage is not dependency confusion.",
        "d": "Code duplication is not dependency confusion."
      }
    },
    "scp-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "The cryptographic digest of the content guarantees the identity of what you install.",
      "whyWrong": {
        "c": "The length of a digest is not the reason for its use.",
        "d": "Versions still exist.",
        "b": "Digests are not secret: they serve to verify."
      }
    },
    "scp-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "An install script runs code: an isolated environment with no secrets limits its effect.",
      "whyWrong": {
        "c": "Administrator rights worsen the impact.",
        "a": "Logging remains necessary.",
        "d": "A personal workstation often contains exposed secrets."
      }
    },
    "scp-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "L2 protects against tampering after the build; L3 also protects during the build.",
      "whyWrong": {
        "c": "L0 corresponds to the absence of guarantee.",
        "a": "Reproducibility is not required at this level.",
        "d": "No SLSA level guarantees the absence of vulnerabilities in the code."
      }
    },
    "scp-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "L3 requires hardened builds: isolated runs and protected signing keys.",
      "whyWrong": {
        "a": "Tampering after deployment is not L3’s subject.",
        "b": "Documentation typos are not a SLSA matter.",
        "d": "Interface colour is not a SLSA matter."
      }
    },
    "scp-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "A dedicated, ephemeral, isolated platform reduces compromise risks and allows producing provenance.",
      "whyWrong": {
        "d": "A developer’s workstation can be compromised.",
        "c": "A shared persistent server accumulates secrets and inherited state.",
        "b": "A personal phone is not a controlled build environment."
      }
    },
    "scp-q12": {
      "type": "single",
      "correct": "d",
      "explanation": "Rekor is an append-only transparency log: signatures become public and verifiable.",
      "whyWrong": {
        "a": "Rekor compresses no images.",
        "b": "Ephemeral certificates are issued by Fulcio.",
        "c": "Rekor does not replace a package manager."
      }
    },
    "scp-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "The short-lived certificate is tied to an identity, for example the pipeline’s.",
      "whyWrong": {
        "b": "An ephemeral signature is verified with the certificate and the log.",
        "a": "A verification policy remains indispensable.",
        "c": "Reproducibility is another property."
      }
    },
    "scp-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "The signature proves who signed, not that the signer is safe; the verification policy must specify who may sign what.",
      "whyWrong": {
        "c": "A signature is not a guarantee of the content’s safety.",
        "d": "A pipeline can always be compromised.",
        "a": "Checking the signer’s identity remains indispensable."
      }
    },
    "scp-q15": {
      "type": "single",
      "correct": "a",
      "explanation": "CycloneDX (ECMA-424 standard) and SPDX (ISO/IEC 5962:2021 standard) are machine-readable.",
      "whyWrong": {
        "d": "SARIF describes analysis results and CVSS rates severity.",
        "c": "HTML and CSS are web page languages.",
        "b": "ZIP and TAR are archive formats."
      }
    },
    "scp-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "The VEX complements the SBOM by stating whether the product is affected, not affected, fixed or under investigation.",
      "whyWrong": {
        "b": "A VEX complements the SBOM, it does not replace it.",
        "a": "It does not sign source code.",
        "d": "It removes no vulnerability."
      }
    },
    "scp-q17": {
      "type": "single",
      "correct": "c",
      "explanation": "It lets a third party verify that the distributed artifact matches the published source code.",
      "whyWrong": {
        "d": "A systematic failure is not reproducibility.",
        "a": "A single build cannot be compared with any other.",
        "b": "The absence of tests has no link with reproducibility."
      }
    },
    "scp-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Matching SBOMs against the faulty version measures the exposure.",
      "whyWrong": {
        "c": "The maintainer’s first name does not help measure exposure.",
        "d": "The anniversary date does not help measure exposure.",
        "a": "The logo does not help measure exposure."
      }
    },
    "scp-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Malicious code run during build or execution may have read environment variables.",
      "whyWrong": {
        "c": "Secrets do not systematically expire the day before.",
        "b": "A credible cause of exposure is needed, here the trapped code.",
        "a": "Renewal does not speed up compilations."
      }
    },
    "scp-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "You identify exposure, block the version, renew secrets, rebuild from a clean source and verify provenance.",
      "whyWrong": {
        "c": "Forgetting and waiting do not handle the compromise.",
        "d": "Rebuilding without identifying exposure or revoking is incomplete.",
        "b": "Waiting and postponing leaves the compromise active."
      }
    },
    "scp-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "Claiming a level requires being able to demonstrate it through attestations produced by the platform.",
      "whyWrong": {
        "a": "A logo proves no build guarantee.",
        "b": "An oral statement cannot be verified.",
        "d": "A chart with no data demonstrates nothing."
      }
    },
    "scp-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "The SBOM reflects a precise artifact; it is generated at each build and monitored continuously.",
      "whyWrong": {
        "c": "An SBOM must follow the artifact’s changes.",
        "d": "Components change at each update.",
        "a": "Presentation does not influence the SBOM’s accuracy."
      }
    },
    "scp-q23": {
      "type": "single",
      "correct": "a",
      "explanation": "Frozen inputs and removal of variations (timestamps, order, paths, machine names) allow obtaining the same digests.",
      "whyWrong": {
        "d": "The interface colour does not influence the artifact produced.",
        "c": "The repository name is not a source of variation of the artifact.",
        "b": "A developer’s first name does not influence the artifact produced."
      }
    },
    "scp-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Repositories, build servers and the registry are links. The annual party is not one.",
      "whyWrong": {
        "d": "The company’s annual party is not a link of the software chain."
      }
    },
    "scp-q25": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Locking, an internal repository and review protect. Automatically adopting the latest version exposes to a booby-trapped version.",
      "whyWrong": {
        "b": "Adopting the latest version without control exposes to a booby-trapped version."
      }
    },
    "scp-q26": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Identity, provenance and place of enforcement define the policy. Accepting any signature empties it of meaning.",
      "whyWrong": {
        "a": "Accepting any signature removes control of identity."
      }
    },
    "scp-q27": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "An ephemeral environment, a reviewed definition and protected secrets strengthen the build. A developer workstation weakens it.",
      "whyWrong": {
        "c": "Building on a developer workstation exposes secrets and the artifact."
      }
    },
    "scp-q28": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "SBOMs and the ability to rebuild speed up the response. Without logs or provenance, nothing is known of the origin.",
      "whyWrong": {
        "a": "Without build logs, no investigation is possible.",
        "b": "Without provenance, you cannot verify where the artifact comes from."
      }
    },
    "scp-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "A version can be republished with other content; the digest guarantees identity."
    },
    "scp-q30": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The signature proves who signed; it does not prove the signer or pipeline is not compromised."
    },
    "scp-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The VEX states whether a known vulnerability of a component really affects the product."
    },
    "scp-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "It describes where, when and how it was produced and is verified through attestations."
    },
    "scp-q33": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A reproducible build lets a third party verify the artifact without trusting the build server."
    },
    "scp-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "A frozen dependency accumulates vulnerabilities: locking is not freezing."
    },
    "scp-q35": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Without an SBOM, exposure cannot be measured and the response is slow and uncertain."
    },
    "scp-q36": {
      "type": "short",
      "accepted": [
        "SPDX",
        "spdx"
      ],
      "explanation": "SPDX is standardized as ISO/IEC 5962:2021; CycloneDX as ECMA-424."
    },
    "scp-q37": {
      "type": "short",
      "accepted": [
        "Fulcio",
        "fulcio"
      ],
      "explanation": "Fulcio is Sigstore’s certificate authority, which ties the certificate to an identity."
    },
    "scp-q38": {
      "type": "short",
      "accepted": [
        "Supply-chain Levels for Software Artifacts",
        "supply chain levels for software artifacts"
      ],
      "explanation": "SLSA is a framework of assurance levels on how software artifacts are built."
    },
    "scp-q39": {
      "type": "short",
      "accepted": [
        "VEX",
        "vex"
      ],
      "explanation": "The VEX qualifies the exploitability of a vulnerability for a given product."
    },
    "scp-q40": {
      "type": "open",
      "model": "The risks are a booby-trapped dependency adopted automatically, a compromised developer workstation or stolen secrets, an artifact replaceable without a signature and the inability to measure exposure in case of an alert. I prioritize building on a dedicated, ephemeral platform with protected secrets, locking dependencies by digest with an internal repository, signing and verification at admission according to an identity policy, immutable tags, then automatic generation of SBOM and VEX.",
      "criteria": [
        "Building on a workstation and secrets are identified.",
        "Locking by digest and the internal repository are cited.",
        "Signing with a verification policy is proposed.",
        "SBOM and VEX are planned."
      ],
      "explanation": "You secure first where the artifact is built, then what goes in, then what comes out."
    },
    "scp-q41": {
      "type": "open",
      "model": "I match the 25 SBOMs against the faulty version to list the services, versions and environments concerned, I block the version in the internal repository, I freeze the deployments concerned, I revoke and renew the secrets builds may have exposed, then I rebuild from a clean version, verifying provenance before redeploying. For the 15 services without SBOM, I analyse their dependency files and images and treat them as concerned until exposure is established. I communicate to teams, to customers with a VEX and to authorities according to applicable texts.",
      "criteria": [
        "Matching SBOMs is cited.",
        "Blocking, revocation and rebuilding are described.",
        "The case of services with no SBOM is handled.",
        "Communication and the VEX are mentioned."
      ],
      "explanation": "The quality of the response depends on the inventory and rebuild capability prepared before the incident."
    },
    "scp-q42": {
      "type": "single",
      "correct": "d",
      "explanation": "Verifying a signature also means requiring the expected identity and issuer in the policy.",
      "whyWrong": {
        "c": "Anyone can sign an image of their own.",
        "a": "Size proves nothing about origin.",
        "b": "Renaming changes nothing in the content."
      }
    },
    "scp-q43": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It describes an old version: produce an SBOM at every build and keep it with that build."
    }
  },
};
