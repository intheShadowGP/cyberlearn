import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Reviewing a photo upload feature",
  "context": "An application lets users upload a profile photo. You review the code (pseudocode) and configuration before release. No request is sent to any server.",
  "objective": "Find the bypassable checks and propose a safe design.",
  "steps": [
    "List what comes from the client.",
    "Follow the file’s path up to its display.",
    "Examine the XML processing of vector images."
  ]
};
