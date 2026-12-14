import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Software supply chain: provenance, signing, SBOM, VEX and compromise response",
  "summary": "Securing the chain from source code to the deployed artifact: the chain’s threat model, dependencies and package repositories, build systems, SLSA levels and provenance, signing and transparency, SBOM and VEX, reproducibility, monitoring and compromise response.",
  "objectives": [
    "Map the links of a software delivery chain and the threats on each.",
    "Control risks linked to dependencies and package repositories (dependency confusion, name impersonation, maintainer compromise).",
    "Place SLSA build levels and explain an artifact’s provenance.",
    "Set up signing and verification of artifacts with a transparency log.",
    "Produce and use SBOM and VEX to qualify real exposure to a vulnerability.",
    "Run the response to a chain compromise and prove recovery."
  ],
  "prerequisiteKnowledge": [
    "“DevSecOps: securing the CI/CD pipeline and software supply chain” course",
    "Notions of package managers and digital signatures"
  ],
  "skills": {
    "sp-menaces": "Links of the software chain and threats",
    "sp-deps": "Dependencies and package repositories",
    "sp-slsa": "SLSA, build and provenance",
    "sp-signature": "Signing, transparency and verification policy",
    "sp-sbom": "SBOM and VEX",
    "sp-repro": "Reproducible builds",
    "sp-reponse": "Response to a chain compromise"
  }
};
