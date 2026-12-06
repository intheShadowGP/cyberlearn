import type { ActivityMetaText } from '../../types';

export const metaText: ActivityMetaText = {
  "title": "Approach exercise — Cloud access key published by mistake",
  "context": "You are the security lead of a fictional organization (the company “Orvane”). On a Tuesday morning, a detection alert and an abnormal bill target the production cloud account. You have three sources to qualify the incident and decide on the first measures. All data is fictional and synthetic.",
  "objective": "Follow the approach for a cloud identity compromise: spot the abnormal use of a key, qualify the attacker’s actions (reconnaissance, persistence, compute hijacking, evasion), decide on proportionate containment and lasting prevention.",
  "steps": [
    "Read the file (alert summary, audit log, policy and secret scan).",
    "Answer the questions in order: each one builds on the reasoning of the previous one.",
    "The detailed correction and the debriefing are shown after submission (pass mark 70%)."
  ]
};
