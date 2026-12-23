import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Will the backup survive ransomware?",
  "context": "A small company requires losing at most 24 hours of data (RPO) and restarting within 8 hours (RTO). Ransomware encryption is detected on Thursday the 12th at 07:00; the admin account compromise dates back to Monday the 9th.",
  "objective": "Choose a trustworthy restore point and measure the gap against the objectives.",
  "steps": [
    "Read the copy inventory and their protections.",
    "Rule out the copies the attacker could reach.",
    "Compare with the log of the last restore test."
  ]
};
