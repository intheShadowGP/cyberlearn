import type { CourseBody } from '../../types';
import { questions } from './questions.en';

export const body: CourseBody = {
  "courseId": "l-supply-chain-provenance",
  "lesson": {
    "intro": "A modern application relies largely on code that you did not write: libraries, base images, build tools, continuous integration actions. Each link is an entry point: an attacker who compromises a maintainer, a package repository or a build server **reaches everyone who depends on it**, without ever touching their code. This course approaches the supply chain through its **evidence**: who built this artifact, with what, from which code (provenance); who signed it and where it is recorded (signing, transparency); what it is made of (SBOM) and what that changes for a given vulnerability (VEX). The course relies on the SLSA 1.2 specification and on Sigstore and in-toto documentation reread on 14 December 2026.",
    "sections": [
      {
        "id": "menaces",
        "title": "The links of the chain and their threats",
        "blocks": [
          {
            "t": "p",
            "text": "The chain can be represented as a series of links, from source to deployment. Each link exposes a different threat, and a defence in one link does not protect the others."
          },
          {
            "t": "table",
            "head": [
              "Link",
              "Typical threat",
              "Control"
            ],
            "rows": [
              [
                "**Source** (repository, maintainers)",
                "Compromised maintainer account, malicious change, unreviewed commit",
                "MFA, mandatory review, branch protection, commit signing"
              ],
              [
                "**Dependencies** (package repositories)",
                "Malicious package, name impersonation, dependency confusion, compromised library",
                "Version locking, internal repository, integrity verification"
              ],
              [
                "**Build** (CI, build servers)",
                "Compromised build server, modified build script, stolen secrets",
                "Ephemeral environment, isolation, least privilege, provenance"
              ],
              [
                "**Artifact** (image, package)",
                "Replacement after build, unsigned artifact",
                "Signing, verification at admission, digests"
              ],
              [
                "**Registry and distribution**",
                "Registry compromise, modified tag",
                "Immutable tags, access control, transparency log"
              ],
              [
                "**Deployment**",
                "Deployment of an unverified artifact",
                "Admission control, provenance policies"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Supply chain attack",
            "text": "Compromise of an upstream element (dependency, tool, build server, distribution) to reach, with no direct intervention, all users of that element."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Think in links",
            "text": "For each deployed artifact, you must be able to answer: where does the code come from, who modified it, who built it, with which dependencies, who signed it, who deployed it. Each unanswered question is an uncontrolled link."
          }
        ]
      },
      {
        "id": "dependances",
        "title": "Dependencies and package repositories",
        "blocks": [
          {
            "t": "p",
            "text": "Direct and **transitive** dependencies (your dependencies’ dependencies) make up most of the surface. Common attacks exploit the trust granted to public repositories."
          },
          {
            "t": "table",
            "head": [
              "Attack",
              "Mechanism",
              "Countermeasure"
            ],
            "rows": [
              [
                "**Name impersonation** (typosquatting)",
                "A package with a name close to a known package contains malicious code",
                "Review of additions, allowlists, maintainer verification"
              ],
              [
                "**Dependency confusion**",
                "A public package with the same name as an internal package is preferred by the manager",
                "Namespaces, internal repository first, explicit source configuration"
              ],
              [
                "**Maintainer compromise**",
                "A stolen account or malicious maintainer publishes a booby-trapped version",
                "Version locking, delay before adoption, abnormal behaviour detection"
              ],
              [
                "**Install scripts**",
                "The package runs code on installation",
                "Disable or isolate scripts, install in an environment with no secrets"
              ],
              [
                "**Abandoned library**",
                "No more fixes if a vulnerability appears",
                "Inventory, monitoring, replacement plan"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Lock files** (versions and digests) versioned and reviewed; updates in batches with tests.",
              "**Internal repository or mirror** acting as a control point (analysis, quarantine, logging).",
              "**Least-dependency principle**: remove what is not essential.",
              "**Regular updates**: locking is not freezing, since a frozen dependency accumulates vulnerabilities."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Pin by digest",
            "text": "A version number can designate different content if the publisher republishes. The cryptographic digest (hash) of the content guarantees the identity of what you install."
          }
        ]
      },
      {
        "id": "construction-slsa",
        "title": "Build systems, SLSA and provenance",
        "blocks": [
          {
            "t": "p",
            "text": "SLSA (“Supply-chain Levels for Software Artifacts”) is a framework of assurance levels on how an artifact was built. Its version 1.2 is approved; it includes a **Build** track and a **Source** track. **Provenance** is the set of verifiable information allowing an artifact to be traced to its origin: where, when and how it was produced."
          },
          {
            "t": "table",
            "head": [
              "Build level",
              "Guarantee",
              "Protects against"
            ],
            "rows": [
              [
                "**L0**",
                "No guarantee",
                "—"
              ],
              [
                "**L1**",
                "Provenance exists: it describes how the package was built",
                "Mistakes; easy to bypass or forge"
              ],
              [
                "**L2**",
                "Build on a hosted platform that generates and signs provenance",
                "Tampering after the build"
              ],
              [
                "**L3**",
                "Hardened builds: isolated runs, protected signing keys",
                "Tampering during the build"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Build on a dedicated platform**, not on a developer’s workstation.",
              "**Ephemeral environment** for each build, with no inherited state.",
              "**Build definition** (pipeline) versioned and reviewed like code.",
              "**Signing secrets** inaccessible to steps that run untrusted code.",
              "**Provenance attestation** produced by the platform and verified before deployment."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "A levels standard, not a label",
            "text": "SLSA describes levels; claiming a level requires being able to demonstrate it through attestations. The details of the Source track were not reread in this session."
          }
        ]
      },
      {
        "id": "signature-transparence",
        "title": "Signing, verification and transparency",
        "blocks": [
          {
            "t": "p",
            "text": "Signing an artifact proves **who** published it and that its content has not changed. The difficulty is key management. Sigstore offers an approach with no durable key: **cosign** signs and verifies artifacts (container images, files, SBOMs); **Fulcio** is a certificate authority issuing short-lived certificates tied to an identity (for example the pipeline’s); **Rekor** is an immutable, append-only transparency log recording signing events. The **in-toto** framework ensures end-to-end integrity by making the steps carried out, by whom and in what order, transparent."
          },
          {
            "t": "table",
            "head": [
              "Component",
              "Role",
              "What it brings"
            ],
            "rows": [
              [
                "Signing (cosign)",
                "Link the artifact to an identity",
                "Authenticity and integrity"
              ],
              [
                "Ephemeral certificate (Fulcio)",
                "Avoid a durable key to protect",
                "Fewer keys to steal, identity tied to the pipeline"
              ],
              [
                "Transparency log (Rekor)",
                "Make the signature public and verifiable",
                "Detection of illegitimate signatures"
              ],
              [
                "Attestations (in-toto)",
                "Prove the steps and their authors",
                "End-to-end chain of evidence"
              ],
              [
                "Verification at admission",
                "Refuse what is not signed or compliant",
                "Effective policy enforcement"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Signing is not enough",
            "text": "An artifact signed by a compromised pipeline is signed. Signing must come with a precise **verification policy**: which identity is allowed to sign what, with which provenance, verified where."
          }
        ]
      },
      {
        "id": "sbom-vex",
        "title": "SBOM and VEX: what is an artifact made of, and am I exposed?",
        "blocks": [
          {
            "t": "p",
            "text": "An **SBOM** (software bill of materials) is the structured, machine-readable inventory of an artifact’s components. The two main formats are **CycloneDX** (ECMA-424 standard) and **SPDX** (ISO/IEC 5962:2021 standard). An SBOM lets you quickly answer: “which of our products contain this vulnerable component?”. A **VEX** (vulnerability exploitability exchange) is a document complementing an SBOM that states whether a vulnerability found **really applies** to the product."
          },
          {
            "t": "def",
            "term": "VEX",
            "text": "Vulnerability exploitability exchange document that complements an SBOM by stating, for a given product, whether a known vulnerability of a component really affects it (affected, not affected, fixed, under investigation) and why."
          },
          {
            "t": "table",
            "head": [
              "Situation",
              "Without VEX",
              "With VEX"
            ],
            "rows": [
              [
                "An embedded library has a published vulnerability",
                "Alert for all customers, manual qualification at each",
                "The vendor states “not affected: the vulnerable function is never called”"
              ],
              [
                "The component is affected",
                "Same alert, with no plan",
                "“Affected” status with the planned fixed version"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Generate the SBOM automatically** at each build, sign it and keep it with the artifact.",
              "**Complete it**: transitive components, base images, build tools.",
              "**Monitor**: continuously match SBOMs against vulnerability databases.",
              "**Qualify**: exploitability depends on context; document the decision."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Link with regulation",
            "text": "The Cyber Resilience Act requires manufacturers to have documented vulnerability management, with a software bill of materials, and notification of actively exploited vulnerabilities from 11 September 2026. The dedicated course details these obligations."
          }
        ]
      },
      {
        "id": "reproductibilite",
        "title": "Reproducible builds and independent verification",
        "blocks": [
          {
            "t": "p",
            "text": "A build is **reproducible** if, from the same sources and the same inputs, two independent builds produce the same artifact (same digests). This lets a third party **verify** that the distributed artifact matches the published source code, without trusting the build server."
          },
          {
            "t": "list",
            "items": [
              "**Frozen inputs**: dependencies locked by digest, base images pinned.",
              "**Sources of variation removed**: timestamps, file order, paths, machine names.",
              "**Build environment described**: tools and versions declared.",
              "**Systematic comparison** of the digests of two independent builds."
            ]
          },
          {
            "t": "p",
            "text": "Perfect reproducibility is hard and not always achievable; it remains a useful goal for critical components, in addition to provenance and signing."
          }
        ]
      },
      {
        "id": "reponse-compromission",
        "title": "Monitoring and responding to a compromise",
        "blocks": [
          {
            "t": "p",
            "text": "When a dependency or a chain tool is compromised, the speed and **precision** of the response depend on what has been prepared: inventory (SBOM), traceability (provenance, logs), ability to rebuild and redeploy."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Detect and qualify**: source of the alert, component concerned, versions affected.",
              "**Identify exposure**: match SBOMs to list the products, versions and environments concerned.",
              "**Contain**: suspend builds, freeze deployments, block the faulty version at the internal repository.",
              "**Revoke and rotate** the secrets builds may have exposed, revoke suspicious certificates and tokens.",
              "**Rebuild** from a clean source, verify provenance, redeploy.",
              "**Verify** no persistence and analyse artifacts already delivered.",
              "**Communicate** to customers, to authorities if an obligation applies, and publish a VEX.",
              "**Learn lessons**: update controls, admission policies and tests."
            ]
          },
          {
            "t": "example",
            "title": "Example: a booby-trapped library",
            "blocks": [
              {
                "t": "p",
                "text": "A version of a popular library is published with code that reads environment variables. The SBOM reveals that 14 services embed it, 3 of them in production. The team blocks the version in the internal repository, revokes tokens builds may have exposed, rebuilds the 3 services from the previous version, verifies their provenance and redeploys. A VEX tells customers which products were affected."
              }
            ]
          }
        ]
      },
      {
        "id": "verifier-avant",
        "title": "Refusing what cannot be verified",
        "blocks": [
          {
            "t": "p",
            "text": "Producing provenance only protects if someone checks it. Verification applies at deployment time: valid signature, expected build identity, expected source repository. A failure blocks and alerts; an exception stays named and dated."
          },
          {"t":"p","text":"Regularly test that an unsigned artefact is indeed refused."}
        ]
      }
    ],
    "useCases": [
      "A platform engineer sets up image signing and verification at admission.",
      "An AppSec lead defines the dependency policy and the internal repository acting as a control point.",
      "A CISO requires a signed SBOM and a VEX for each delivery to a sensitive customer.",
      "An incident response team uses SBOMs to measure exposure to a booby-trapped library."
    ],
    "commonMistakes": [
      "Trusting the **version number** rather than the content **digest**.",
      "Building on **developer workstations** or persistent servers with secrets.",
      "Signing with no **verification policy**: a signed artifact can be malicious.",
      "Producing an **SBOM** without maintaining it or matching it against vulnerabilities.",
      "Not **preparing** rebuilding and redeployment before the incident."
    ],
    "bestPractices": [
      "Lock dependencies **by digest** and go through an internal repository.",
      "Build on a **dedicated**, ephemeral platform with signed provenance.",
      "Sign artifacts and **verify at admission** according to an identity policy.",
      "Generate and sign **SBOM** and **VEX** at each delivery.",
      "Exercise **dependency compromise response** with a realistic scenario."
    ],
    "keyPoints": [
      "Each link of the chain is an independent attack surface.",
      "SLSA 1.2: Build levels L0 to L3; provenance links the artifact to its origin.",
      "Sigstore: cosign, Fulcio, Rekor; in-toto proves the steps.",
      "SBOM: CycloneDX (ECMA-424) or SPDX (ISO/IEC 5962:2021); VEX qualifies exploitability.",
      "A signature only has value with a verification policy.",
      "Response rests on inventory, provenance and rebuild capability."
    ]
  },
  "practice": [
    {
      "id": "analyse-chaine",
      "kind": "case",
      "title": "Analysing a fictional build chain",
      "context": [
        {
          "t": "p",
          "text": "A team builds its images on a developer’s workstation, with a dependency file that accepts “the latest version”. Packages are downloaded from a public repository; images are published with the “latest” tag in a registry where all developers can write; no signature; no SBOM; deployment secrets are in workstation variables."
        }
      ],
      "steps": [
        "Identify at least five risks linked to dependencies and artifacts.",
        "For each, indicate the possible attack.",
        "Propose a prioritized remediation plan."
      ]
    },
    {
      "id": "politique-verification",
      "kind": "guided",
      "title": "Writing a verification policy at admission",
      "context": [
        {
          "t": "p",
          "text": "Your organization signs its images with certificates tied to the identity of its production pipeline. You want the cluster to refuse any image not built by this pipeline."
        }
      ],
      "steps": [
        "List the elements to verify at admission.",
        "Describe the expected behaviour for three cases.",
        "State the evidence to keep."
      ]
    },
    {
      "id": "reponse-bibliotheque-piegee",
      "kind": "analysis",
      "title": "Responding to a booby-trapped library",
      "context": [
        {
          "t": "p",
          "text": "An advisory announces that a version of a logging library was published with code that sends environment variables to an external server. Your organization has 40 services; you have SBOMs for 25 of them."
        }
      ],
      "steps": [
        "Describe the first hours of the response.",
        "Handle the case of the 15 services with no SBOM.",
        "State what to communicate and to whom."
      ]
    },
      {
        "id": "labo-admission",
        "kind": "analysis",
        "title": "Admitting an artefact on evidence",
        "labId": "supply-chain-provenance-lab",
        "context": [
          {
            "t": "p",
            "text": "Apply provenance to a production admission gate."
          }
        ],
        "steps": [
          "Open the lab and examine the six files.",
          "Write the resulting admission rule.",
          "Plan how to handle an exception."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "SLSA specification",
      "source": "SLSA",
      "url": "https://slsa.dev/spec/"
    },
    {
      "title": "Sigstore documentation",
      "source": "Sigstore",
      "url": "https://docs.sigstore.dev/"
    },
    {
      "title": "in-toto framework",
      "source": "in-toto",
      "url": "https://in-toto.io/"
    }
  ]
};
