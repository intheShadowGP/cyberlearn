import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Post-quantum cryptography: inventory, prioritize and migrate while keeping cryptographic agility",
  "summary": "Understand the quantum threat to cryptography, build a cryptographic inventory, prioritize by secret lifetime, choose standardized mechanisms, plan a gradual migration with hybrid modes, and build cryptographic agility, with a dated and flagged state of standards.",
  "objectives": [
    "Explain what the quantum threat changes for asymmetric and symmetric mechanisms.",
    "Build a cryptographic inventory (CBOM) from systems, protocols and dependencies.",
    "Prioritize assets by confidentiality lifetime and exposure to “harvest now, decrypt later”.",
    "Place standardized post-quantum mechanisms and their uses, without promising unconfirmed timelines.",
    "Plan a staged migration: hybrid, tests, interoperability, performance, rollback.",
    "Build cryptographic agility and the associated governance."
  ],
  "prerequisiteKnowledge": [
    "“Advanced applied cryptography” course",
    "Notions of PKI, TLS, signatures and key exchange"
  ],
  "skills": {
    "pq-menace": "Quantum threat to cryptography",
    "pq-inventaire": "Cryptographic inventory (CBOM)",
    "pq-prio": "Prioritization by lifetime and exposure",
    "pq-mecanismes": "Post-quantum mechanisms and state of standards",
    "pq-migration": "Migration planning and hybrid mode",
    "pq-agilite": "Cryptographic agility and governance"
  }
};
