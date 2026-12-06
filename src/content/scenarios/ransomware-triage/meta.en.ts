import type { ActivityMetaText } from '../../types';

export const metaText: ActivityMetaText = {
  "title": "Approach exercise — Ransomware on a file share",
  "context": "You are the on-call analyst of a fictional organization (the company “Tessin”). On a Thursday at 10:08, several staff report inaccessible files on the shared drive. You have three sources to qualify the incident, protect what can be protected and prepare recovery. All data is fictional and synthetic.",
  "objective": "Follow the approach for ransomware: find the entry vector and the encrypting process, recognize actions that prepare the impact, contain without destroying evidence, then prepare a safe restore.",
  "steps": [
    "Read the file (process tree, file activity, backup status).",
    "Answer the questions in order: each one builds on the reasoning of the previous one.",
    "The detailed correction and the debriefing are shown after submission (pass mark 70%)."
  ]
};
