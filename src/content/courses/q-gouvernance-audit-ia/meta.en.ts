import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "AI systems governance and audit: NIST AI RMF, ISO/IEC 42001, red teaming and incidents",
  "summary": "Set up governance for a portfolio of AI systems: inventory and classification, the NIST AI RMF, the ISO/IEC 42001 management system, auditing an AI system, framed red teaming, post-deployment monitoring and incident handling, in connection with the AI Act, OWASP and MITRE ATLAS.",
  "objectives": [
    "Organize AI governance: roles, policy, inventory, validation before deployment.",
    "Apply the four NIST AI RMF functions (govern, map, measure, manage) to a system.",
    "Place ISO/IEC 42001 as a management standard and link it to the AI Act without confusing them.",
    "Conduct the audit of an AI system: scope, criteria, evidence, findings.",
    "Frame an AI red teaming exercise and use its results.",
    "Handle post-deployment monitoring, AI incidents and possible notifications."
  ],
  "prerequisiteKnowledge": [
    "“Security of LLM-based applications” and “AI Act” courses",
    "Notions of risk management"
  ],
  "skills": {
    "qg-gouv": "AI governance and shadow AI",
    "qg-inventaire": "Inventory, classification and validation of AI systems",
    "qg-nist": "NIST AI RMF framework",
    "qg-iso": "ISO/IEC 42001 and link with the AI Act",
    "qg-audit": "Auditing an AI system",
    "qg-redteam": "AI red teaming and threat lists",
    "qg-incidents": "Post-deployment monitoring and AI incidents"
  }
};
