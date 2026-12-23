import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Tuning a correlation without drowning analysts",
  "context": "A rule “5 failed logons within 10 minutes for the same account” produces 40 alerts a day. You have one day of aggregated events and the real outcome of each case.",
  "objective": "Compute a rule’s precision and propose a change that does not lose the real attack.",
  "steps": [
    "Count the cases flagged by the current rule.",
    "Identify where the false positives come from.",
    "Mentally try two new conditions."
  ]
};
