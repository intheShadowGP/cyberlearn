import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Three faults in one capture",
  "context": "Support reports that workstation 10.0.20.15 “cannot reach anything”. A thirty-second capture was taken on the workstation’s port, with name resolution disabled.",
  "objective": "Qualify each failure separately (name, filtering, closed service) instead of concluding to a single outage.",
  "steps": [
    "Find the DNS queries and their answers.",
    "Follow each TCP connection attempt to its answer, or to the lack of one.",
    "Check what, on the contrary, does work."
  ]
};
