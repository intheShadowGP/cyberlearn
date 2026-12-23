import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Quarterly access review",
  "context": "The finance manager must certify access to their application. You prepare the review from the account export and the HR file.",
  "objective": "Detect orphan accounts, accumulated rights and poorly managed privileged access.",
  "steps": [
    "Match each account to a current person.",
    "Look for incompatible roles.",
    "Examine privileged and shared accounts."
  ]
};
