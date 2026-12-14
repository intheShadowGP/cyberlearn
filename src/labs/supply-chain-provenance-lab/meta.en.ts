import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Admitting or rejecting an artifact: signature, provenance, SBOM and VEX",
  "context": "You are in charge of the production admission gate of a delivery chain. Six fictional artifacts arrive with their evidence bundle: signature, provenance attestation, software bill of materials (SBOM) and exploitability statements (VEX). Some are sound, others illustrate realistic compromises.",
  "objective": "Decide to accept or reject each artifact by combining several pieces of evidence, and justify the main reason without relying on a single check.",
  "steps": [
    "For each artifact, run the signature and provenance checks, then read the SBOM and VEX.",
    "Decide to accept or reject and choose the main reason.",
    "Run the evaluation and read the explanation of the gaps.",
    "Answer the questions and write the reasoned decision."
  ]
};
