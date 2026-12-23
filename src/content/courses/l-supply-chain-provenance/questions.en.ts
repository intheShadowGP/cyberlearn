// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "scp-q1",
    "prompt": "What is a software supply chain attack?",
    "skills": [
      "sp-menaces"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Compromising an upstream element"
      },
      {
        "id": "b",
        "text": "Stealing a laptop on a night train"
      },
      {
        "id": "c",
        "text": "Sending a phishing email to an employee"
      },
      {
        "id": "d",
        "text": "Saturating a website with a flood of requests"
      }
    ]
  },
  {
    "id": "scp-q2",
    "prompt": "What must the provenance of an artifact let you know?",
    "skills": [
      "sp-menaces"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The colour of the product’s interface"
      },
      {
        "id": "b",
        "text": "The product’s licence price"
      },
      {
        "id": "c",
        "text": "Where, when and how it was produced"
      },
      {
        "id": "d",
        "text": "The number of the product’s users"
      }
    ]
  },
  {
    "id": "scp-q3",
    "prompt": "What does a transitive dependency mean in a software project?",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A dependency removed from the project"
      },
      {
        "id": "b",
        "text": "A dependency installed once a day"
      },
      {
        "id": "c",
        "text": "A dependency written by your team"
      },
      {
        "id": "d",
        "text": "A dependency of one of your dependencies"
      }
    ]
  },
  {
    "id": "scp-q4",
    "prompt": "Which Sigstore tool signs and verifies artifacts?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Rekor"
      },
      {
        "id": "b",
        "text": "Cosign"
      },
      {
        "id": "c",
        "text": "Spdx"
      },
      {
        "id": "d",
        "text": "Fulcio"
      }
    ]
  },
  {
    "id": "scp-q5",
    "prompt": "What does the acronym SBOM designate?",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A mobile office standard for staff"
      },
      {
        "id": "b",
        "text": "A server operations base system"
      },
      {
        "id": "c",
        "text": "A database backup service for companies"
      },
      {
        "id": "d",
        "text": "A software bill of materials"
      }
    ]
  },
  {
    "id": "scp-q6",
    "prompt": "What is dependency confusion?",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A build server goes down"
      },
      {
        "id": "b",
        "text": "A developer forgets their usual password for the registry"
      },
      {
        "id": "c",
        "text": "A public package takes an internal package’s name"
      },
      {
        "id": "d",
        "text": "Two teams write exactly the same code"
      }
    ]
  },
  {
    "id": "scp-q7",
    "prompt": "Why pin a dependency by digest rather than by version number?",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A number can designate other content"
      },
      {
        "id": "b",
        "text": "Because digests are kept secret"
      },
      {
        "id": "c",
        "text": "Because digests are shorter to write down"
      },
      {
        "id": "d",
        "text": "Because version numbers no longer exist"
      }
    ]
  },
  {
    "id": "scp-q8",
    "prompt": "Which practice reduces the risk of a malicious install script?",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Disabling all logging"
      },
      {
        "id": "b",
        "text": "Installing in an environment with no secrets"
      },
      {
        "id": "c",
        "text": "Running the install with administrator rights"
      },
      {
        "id": "d",
        "text": "Installing from a personal workstation"
      }
    ]
  },
  {
    "id": "scp-q9",
    "prompt": "What guarantee does SLSA Build level L2 bring?",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A reproducible build in all cases"
      },
      {
        "id": "b",
        "text": "Provenance signed by the platform"
      },
      {
        "id": "c",
        "text": "No particular guarantee is brought"
      },
      {
        "id": "d",
        "text": "Protection against any code vulnerability"
      }
    ]
  },
  {
    "id": "scp-q10",
    "prompt": "What does Build level L3 protect in addition to L2?",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Tampering only after deployment"
      },
      {
        "id": "b",
        "text": "Typos in the documentation"
      },
      {
        "id": "c",
        "text": "Tampering during the build"
      },
      {
        "id": "d",
        "text": "The interface colour"
      }
    ]
  },
  {
    "id": "scp-q11",
    "prompt": "Where should a production artifact preferably be built?",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "On a dedicated, ephemeral platform"
      },
      {
        "id": "b",
        "text": "On a personal phone"
      },
      {
        "id": "c",
        "text": "On a persistent shared server with secrets"
      },
      {
        "id": "d",
        "text": "On any developer’s workstation"
      }
    ]
  },
  {
    "id": "scp-q12",
    "prompt": "What is Rekor for?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Compressing the published container images"
      },
      {
        "id": "b",
        "text": "Issuing very long-lived certificates"
      },
      {
        "id": "c",
        "text": "Entirely replacing package managers"
      },
      {
        "id": "d",
        "text": "Recording signatures in a log"
      }
    ]
  },
  {
    "id": "scp-q13",
    "prompt": "What is the benefit of an ephemeral signing certificate?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It removes the need for a verification policy"
      },
      {
        "id": "b",
        "text": "The signature can never be verified"
      },
      {
        "id": "c",
        "text": "It makes the artifact reproducible"
      },
      {
        "id": "d",
        "text": "No durable key to protect or steal"
      }
    ]
  },
  {
    "id": "scp-q14",
    "prompt": "An artifact is signed by a compromised pipeline. What can be said?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No identity check is ever needed"
      },
      {
        "id": "b",
        "text": "Signed but malicious: check identity"
      },
      {
        "id": "c",
        "text": "It is necessarily safe because it is signed"
      },
      {
        "id": "d",
        "text": "Signing makes the pipeline totally infallible"
      }
    ]
  },
  {
    "id": "scp-q15",
    "prompt": "Which are two common SBOM formats?",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "CycloneDX and SPDX"
      },
      {
        "id": "b",
        "text": "ZIP and TAR"
      },
      {
        "id": "c",
        "text": "HTML and CSS"
      },
      {
        "id": "d",
        "text": "PDF together with JPEG"
      }
    ]
  },
  {
    "id": "scp-q16",
    "prompt": "What is a VEX for?",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Signing the source code of the delivered product"
      },
      {
        "id": "b",
        "text": "Replacing the SBOM with a simple diagram"
      },
      {
        "id": "c",
        "text": "Saying whether the vulnerability applies"
      },
      {
        "id": "d",
        "text": "Removing vulnerabilities automatically"
      }
    ]
  },
  {
    "id": "scp-q17",
    "prompt": "What is a reproducible build?",
    "skills": [
      "sp-repro"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A build carried out only once"
      },
      {
        "id": "b",
        "text": "A build carried out with no test"
      },
      {
        "id": "c",
        "text": "Two builds give the same artifact"
      },
      {
        "id": "d",
        "text": "A build that fails at every run"
      }
    ]
  },
  {
    "id": "scp-q18",
    "prompt": "What is the first information to look for after a booby-trapped library is announced?",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The colour of the library’s logo"
      },
      {
        "id": "b",
        "text": "Which products and versions embed it"
      },
      {
        "id": "c",
        "text": "The first name of the library’s maintainer"
      },
      {
        "id": "d",
        "text": "The anniversary date of the project concerned"
      }
    ]
  },
  {
    "id": "scp-q19",
    "prompt": "Why revoke and renew secrets after a booby-trapped library?",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Because it speeds up all compilations"
      },
      {
        "id": "b",
        "text": "Because secrets became public for no reason"
      },
      {
        "id": "c",
        "text": "Because secrets always expire the day before"
      },
      {
        "id": "d",
        "text": "They may have exposed them to trapped code"
      }
    ]
  },
  {
    "id": "scp-q20",
    "prompt": "Which order is soundest to respond to a compromised dependency?",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Identify, contain, revoke, rebuild"
      },
      {
        "id": "b",
        "text": "Wait, ignore, be patient, postpone the decision"
      },
      {
        "id": "c",
        "text": "Communicate, forget, wait, start again later"
      },
      {
        "id": "d",
        "text": "Rebuild, ignore, delete, reinstall at once"
      }
    ]
  },
  {
    "id": "scp-q21",
    "prompt": "An organization claims SLSA Build L3. What must it be able to show?",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A mere logo displayed on its website"
      },
      {
        "id": "b",
        "text": "An oral statement from its manager"
      },
      {
        "id": "c",
        "text": "Verifiable attestations"
      },
      {
        "id": "d",
        "text": "A presentation chart with no data at all"
      }
    ]
  },
  {
    "id": "scp-q22",
    "prompt": "Is an SBOM generated once a year ago still useful as is?",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Yes, provided it is nicely presented"
      },
      {
        "id": "b",
        "text": "No, regenerate it and match it"
      },
      {
        "id": "c",
        "text": "Yes, an SBOM never needs updating"
      },
      {
        "id": "d",
        "text": "Yes, because components never change"
      }
    ]
  },
  {
    "id": "scp-q23",
    "prompt": "Which sources of variation must be removed to make a build reproducible?",
    "skills": [
      "sp-repro"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Timestamps, file order and paths"
      },
      {
        "id": "b",
        "text": "The first name of the lead developer"
      },
      {
        "id": "c",
        "text": "The name of the source code repository"
      },
      {
        "id": "d",
        "text": "The colour of the platform’s interface"
      }
    ]
  },
  {
    "id": "scp-q24",
    "prompt": "Which links of the chain are attack surfaces?",
    "skills": [
      "sp-menaces"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The artifact registry"
      },
      {
        "id": "b",
        "text": "Package repositories"
      },
      {
        "id": "c",
        "text": "Build servers"
      },
      {
        "id": "d",
        "text": "The company’s annual party"
      }
    ]
  },
  {
    "id": "scp-q25",
    "prompt": "Which practices protect against malicious dependencies?",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Locking by digest"
      },
      {
        "id": "b",
        "text": "Automatic adoption of the latest version"
      },
      {
        "id": "c",
        "text": "Review of new dependencies"
      },
      {
        "id": "d",
        "text": "An internal control repository"
      }
    ]
  },
  {
    "id": "scp-q26",
    "prompt": "What must a signature verification policy specify?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "That any signature is accepted"
      },
      {
        "id": "b",
        "text": "Which identity may sign what"
      },
      {
        "id": "c",
        "text": "Where verification is applied"
      },
      {
        "id": "d",
        "text": "Which provenance is expected"
      }
    ]
  },
  {
    "id": "scp-q27",
    "prompt": "Which measures strengthen an artifact’s build?",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Build definition reviewed like code"
      },
      {
        "id": "b",
        "text": "Ephemeral environment"
      },
      {
        "id": "c",
        "text": "Building on a developer’s workstation"
      },
      {
        "id": "d",
        "text": "Signing secrets inaccessible to untrusted code"
      }
    ]
  },
  {
    "id": "scp-q28",
    "prompt": "Which elements ease response to a dependency compromise?",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The absence of build logs"
      },
      {
        "id": "b",
        "text": "The absence of provenance"
      },
      {
        "id": "c",
        "text": "The ability to rebuild and redeploy"
      },
      {
        "id": "d",
        "text": "Up-to-date SBOMs"
      }
    ]
  },
  {
    "id": "scp-q29",
    "prompt": "The version number always guarantees the identity of the content installed.",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "scp-q30",
    "prompt": "A signed artifact is necessarily safe.",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "scp-q31",
    "prompt": "A VEX complements an SBOM to indicate the exploitability of a vulnerability.",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "scp-q32",
    "prompt": "Provenance allows tracing an artifact back to its origin.",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "scp-q33",
    "prompt": "A reproducible build allows verifying the artifact without trusting the build server.",
    "skills": [
      "sp-repro"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "scp-q34",
    "prompt": "Freezing a dependency without ever updating it is risk-free.",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "scp-q35",
    "prompt": "You can respond effectively to a booby-trapped library without a component inventory.",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "scp-q36",
    "prompt": "Which SBOM format is the ISO/IEC 5962:2021 standard? (four letters)",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "four letters"
  },
  {
    "id": "scp-q37",
    "prompt": "Which Sigstore component issues ephemeral signing certificates? (one word)",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "one word"
  },
  {
    "id": "scp-q38",
    "prompt": "What does the acronym SLSA stand for? (full English name)",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "full name"
  },
  {
    "id": "scp-q39",
    "prompt": "Which document indicates whether a vulnerability really affects a product? (three letters)",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "three letters"
  },
  {
    "id": "scp-q40",
    "prompt": "A team builds its images on a developer’s workstation, accepts the latest version of all dependencies, signs nothing and has no SBOM. Which risks and which prioritized remediation?",
    "skills": [
      "sp-menaces"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "scp-q41",
    "prompt": "A logging library is announced as booby-trapped. You have SBOMs for 25 services out of 40. Describe the response.",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "scp-q42",
    "prompt": "Should this image be deployed?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "cosign verify: valid signature\nSigner identity: build@unknown-fork"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Yes, provided the image is small"
      },
      {
        "id": "b",
        "text": "Yes, after simply renaming it"
      },
      {
        "id": "c",
        "text": "Yes, any valid signature is enough"
      },
      {
        "id": "d",
        "text": "No, the signer is not the expected one"
      }
    ]
  },
  {
    "id": "scp-q43",
    "prompt": "This inventory tells whether the current version is affected.",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "SBOM generated 14 months ago, application shipped weekly"
    },
    "type": "truefalse"
  }
];
