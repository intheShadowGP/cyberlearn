import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Review of a continuous integration workflow",
  "context": "The public repository of a fictitious project uses a workflow to test outside contributions and publish releases. You are asked to review it before accepting new contributors.",
  "objective": "Spot untrusted code running with secrets, injection and unpinned dependencies.",
  "steps": [
    "Identify who can trigger the workflow.",
    "Follow the secrets and token permissions.",
    "Answer the questions then read the debriefing."
  ]
};
