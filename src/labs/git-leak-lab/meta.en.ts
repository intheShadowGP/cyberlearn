import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "A secret in Git history",
  "context": "An API access token was committed to a repository, then “removed” by a second commit. The repository was pushed to the shared server. The token shown is fake.",
  "objective": "Understand why deleting is not enough and order the remediation.",
  "steps": [
    "Read the commit history.",
    "Find the version that contains the token.",
    "Order the corrective actions."
  ]
};
