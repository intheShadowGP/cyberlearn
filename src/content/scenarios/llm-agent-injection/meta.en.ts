import type { ActivityMetaText } from '../../types';

export const metaText: ActivityMetaText = {
  "title": "Approach exercise — A support assistant hijacked by a ticket",
  "context": "You are the security lead of a fictional organization (the company “Corvane”). On a Friday, the support team reports that a customer received an email from the organization… that no agent sent. The sending comes from the internal assistant that summarizes tickets. You have three sources to qualify the incident. All data is fictional and synthetic.",
  "objective": "Follow the approach for an AI agent incident: trace the origin of the instruction, recognize an indirect prompt injection, identify the combination of factors that enabled the leak, then choose measures that limit rights rather than relying on the model.",
  "steps": [
    "Read the file (agent log, ticket content, agent configuration).",
    "Answer the questions in order: each one builds on the reasoning of the previous one.",
    "The detailed correction and the debriefing are shown after submission (pass mark 70%)."
  ]
};
