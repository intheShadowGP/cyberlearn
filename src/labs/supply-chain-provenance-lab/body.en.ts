import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "supply-chain-provenance-lab",
  "hints": [
    "A valid signature proves who signed, not how the artifact was built nor what it contains.",
    "Always compare the provenance digest with the one actually deployed.",
    "A vulnerability listed in an SBOM is not necessarily exploitable: look for the VEX and its justification."
  ],
  "questions": [
    {
      "id": "scprov-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "sp-signature"
      ],
      "prompt": "An image is signed with a developer’s personal key and comes with no provenance attestation. What exactly does this signature prove?",
      "options": [
        {
          "id": "a",
          "text": "Only who signed, not how the artifact was built"
        },
        {
          "id": "b",
          "text": "That the image was built by the organization’s pipeline"
        },
        {
          "id": "c",
          "text": "That the image contains no known vulnerability"
        },
        {
          "id": "d",
          "text": "That the source code was reviewed by two people"
        }
      ]
    },
    {
      "id": "scprov-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "sp-sbom"
      ],
      "prompt": "What is the fundamental difference between an SBOM and a VEX?",
      "options": [
        {
          "id": "a",
          "text": "The SBOM lists a product’s components; the VEX states whether a vulnerability affecting them is actually exploitable in that product"
        },
        {
          "id": "b",
          "text": "The SBOM is signed and the VEX never is"
        },
        {
          "id": "c",
          "text": "The SBOM describes hardware and the VEX describes the network"
        },
        {
          "id": "d",
          "text": "There is no difference, both are lists of vulnerabilities"
        }
      ]
    },
    {
      "id": "scprov-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "sp-slsa"
      ],
      "prompt": "An image’s provenance announces digest sha256:0a0a, but the deployed image bears sha256:e5f6. Which conclusion is the most prudent?",
      "options": [
        {
          "id": "a",
          "text": "The image may have been replaced after the build: reject and investigate"
        },
        {
          "id": "b",
          "text": "Both digests designate the same content, just accept"
        },
        {
          "id": "c",
          "text": "The difference proves that the provenance is valid"
        },
        {
          "id": "d",
          "text": "Only a VEX needs to be added to accept"
        }
      ]
    },
    {
      "id": "scprov-q4",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "sp-deps",
        "sp-sbom"
      ],
      "prompt": "Which clues suggest an impersonated dependency (typosquatting) in an SBOM?",
      "options": [
        {
          "id": "a",
          "text": "A name that differs by only one letter from a widely used library"
        },
        {
          "id": "b",
          "text": "An unknown publisher and a version 1.0.0 published very recently"
        },
        {
          "id": "c",
          "text": "A common open source licence"
        },
        {
          "id": "d",
          "text": "The presence of a README file"
        }
      ]
    },
    {
      "id": "scprov-q5",
      "type": "open",
      "difficulty": 3,
      "skills": [
        "sp-reponse"
      ],
      "prompt": "Write in 4 to 6 lines the decision you would record for auth-gw (critical vulnerability, VEX “under investigation”): decision, reason and next action."
    }
  ]
};
