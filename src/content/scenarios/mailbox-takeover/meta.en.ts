import type { ActivityMetaText } from '../../types';

export const metaText: ActivityMetaText = {
  "title": "Approach exercise — Mailbox takeover",
  "context": "You are an administrator of a fictional organization (the company “Lanvier”). On a Wednesday, finance reports that customers received fake billing emails sent from the mailbox of accountant c.moreau. You have three sources to qualify the incident and decide on measures. All data is fictional and synthetic.",
  "objective": "Follow the approach for an account takeover: explain how the MFA was bypassed, spot persistence mechanisms (consent, mailbox rules), cut all access and choose a suitable prevention.",
  "steps": [
    "Read the file (email received, sign-in log, mailbox rules).",
    "Answer the questions in order: each one builds on the reasoning of the previous one.",
    "The detailed correction and the debriefing are shown after submission (pass mark 70%)."
  ]
};
