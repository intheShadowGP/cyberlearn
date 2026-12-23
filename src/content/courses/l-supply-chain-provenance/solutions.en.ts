import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "l-supply-chain-provenance",
  "practice": {
    "analyse-chaine": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Risk",
            "Possible attack",
            "Fix"
          ],
          "rows": [
            [
              "“Latest version” dependencies",
              "Booby-trapped version adopted automatically",
              "Locking by digest, reviewed updates"
            ],
            [
              "Direct public repository",
              "Name impersonation, dependency confusion",
              "Internal repository, namespaces, explicit sources"
            ],
            [
              "Build on a workstation",
              "Compromised workstation, stolen secrets, non-reproducible artifact",
              "Dedicated platform, ephemeral environment, provenance"
            ],
            [
              "“latest” tag modifiable by all",
              "Image replaced after publication",
              "Immutable tags, limited write rights"
            ],
            [
              "No signature",
              "Inauthentic image deployed",
              "Signing and verification at admission"
            ],
            [
              "No SBOM",
              "Impossible to measure exposure to a booby-trapped library",
              "Signed SBOM generated at each build"
            ],
            [
              "Secrets on the workstation",
              "Theft of deployment secrets",
              "Vault, short tokens, secrets absent from untrusted steps"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Priority**: (1) build on a dedicated platform and secrets, (2) locking and internal repository, (3) signing and verification, (4) immutable tags, (5) SBOM and VEX."
        }
      ]
    },
    "politique-verification": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Valid signature** recorded in the transparency log.",
            "**Signer identity**: the production pipeline, not another repository or a workstation.",
            "**Provenance**: attestation stating the expected source, repository and build definition.",
            "**Reference by digest** and not by a modifiable tag."
          ]
        },
        {
          "t": "table",
          "head": [
            "Case",
            "Behaviour"
          ],
          "rows": [
            [
              "Image signed by the production pipeline",
              "Admitted"
            ],
            [
              "Image signed by another repository of the organization",
              "Refused: identity not authorized for this space"
            ],
            [
              "Unsigned image or one referenced by tag",
              "Refused"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Evidence**: versioned policy, admission logs (admitted and refused), dated exceptions, a regression test that tries to deploy an unsigned image."
        }
      ]
    },
    "reponse-bibliotheque-piegee": {
      "blocks": [
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Match the 25 SBOMs against the faulty version to list the services and environments concerned.",
            "Block the version in the internal repository and freeze deployments of the services concerned.",
            "Revoke and renew the secrets present in environments where the version runs or builds.",
            "Rebuild from the clean version, verify provenance, redeploy."
          ]
        },
        {
          "t": "p",
          "text": "**Services with no SBOM**: analyse their dependency files and images (on-the-fly inventory), then equip them with automatically generated SBOMs; until exposure is established, treat them as potentially concerned."
        },
        {
          "t": "list",
          "items": [
            "**Internal**: teams concerned, management, CISO, data protection if personal data may have leaked.",
            "**External**: customers concerned with a VEX per product; authorities according to applicable texts (GDPR, NIS2, DORA, Cyber Resilience Act), rereading deadlines in the texts."
          ]
        }
      ]
    },
    "labo-admission": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "A valid signature is not enough: signer identity, provenance, components and exploitability combine.",
            "An exception is dated, justified, time-limited and approved."
          ]
        }
      ]
    }
  }
};
