import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Secure SDLC and threat modeling: designing security before testing it",
  "summary": "Integrate security into every phase of the development lifecycle: model the threats of a service with a flow diagram and the STRIDE method, derive requirements and tests, choose between static, dynamic and interactive analysis, define risk-based security gates, manage exceptions and measure the programme.",
  "objectives": [
    "Place security activities in the phases of a secure development lifecycle.",
    "Model the threats of a service: flow diagram, trust boundaries, STRIDE method.",
    "Turn threats into requirements, abuse cases and verifiable tests.",
    "Distinguish SAST, DAST, IAST and composition analysis, and choose where to place them.",
    "Define risk-based security gates and controlled exception management.",
    "Measure an application security programme with useful indicators."
  ],
  "prerequisiteKnowledge": [
    "“Code security: basics” course",
    "Notions of a continuous integration pipeline"
  ],
  "skills": {
    "sd-cycle": "Secure development lifecycle",
    "sd-modele": "Threat modeling: flow diagram and trust boundaries",
    "sd-stride": "STRIDE method",
    "sd-exigences": "Requirements, abuse cases and tests derived from threats",
    "sd-outils": "SAST, DAST, IAST and composition analysis",
    "sd-portes": "Security gates and exception management",
    "sd-mesures": "Application security programme indicators"
  }
};
