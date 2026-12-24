import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "A fileless process on a Linux server",
  "context": "A fictitious web server uses an abnormal amount of CPU. Before any reboot, a colleague acquired memory and then collected analysis output, reproduced here in simplified form.",
  "objective": "Recognise signs of a malicious process in memory and order the actions that preserve evidence.",
  "steps": [
    "Compare the process list and their parents.",
    "Match executables, connections and persistence.",
    "Answer the questions then read the debriefing."
  ]
};
