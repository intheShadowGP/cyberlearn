import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Chatty errors and a check that gives way",
  "context": "An authorisation service let requests through during a directory outage. You have the pseudocode, a response returned to the client and a log extract. Values are fake.",
  "objective": "Fail securely and log without exposing secrets.",
  "steps": [
    "Read the exception handling block.",
    "Look at what the client learns.",
    "Check the log content."
  ]
};
