import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Billing API: who read what?",
  "context": "The billing service of a fictitious vendor reports an unusual export. You have an excerpt of the gateway log and the rules intended by the API contract.",
  "objective": "Tell legitimate access from authorization flaws and measure what actually leaked.",
  "steps": [
    "Read the contract rules.",
    "Compare the caller’s organisation with the owner’s in the log.",
    "Answer the questions then read the debriefing."
  ]
};
