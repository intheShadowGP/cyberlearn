import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Running an ISO 27001 internal audit: evidence, gaps and findings",
  "context": "You internally audit the information security management system of a fictional SME. The file contains ten pieces of evidence, two of them irrelevant. You select the evidence, classify each area and write the findings yourself: the rubric evaluates rigor, not length.",
  "objective": "Link a requirement, verifiable evidence and a gap, classify its severity and propose a corrective action, without inventing a gap where the situation is conforming.",
  "steps": [
    "Read the evidence file and spot the relevant items for each area.",
    "Classify each area, then write the structured finding: criterion, evidence, gap, risk, cause, action.",
    "Leave the fields of a conforming area empty.",
    "Evaluate yourself, compare with the model finding, then answer the questions."
  ]
};
