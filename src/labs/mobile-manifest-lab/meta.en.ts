import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Configuration review of an expense app",
  "context": "Before release, a fictitious team gives you the manifest, network configuration and a log excerpt of its Android expense app, taken from the build meant for the store.",
  "objective": "Spot dangerous settings, rank them by condition of exploitation and propose fixes.",
  "steps": [
    "Read the manifest then the network configuration.",
    "Look for sensitive data in the log.",
    "Answer the questions then read the debriefing."
  ]
};
