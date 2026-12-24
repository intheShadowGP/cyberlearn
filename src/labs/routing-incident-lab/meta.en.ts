import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "A lost adjacency and a hijacked prefix",
  "context": "The operator of a fictitious network notes two anomalies the same morning: an OSPF neighbour no longer comes up, and part of the Internet sends the traffic of its block to another autonomous system. AS numbers and prefixes are reserved for documentation.",
  "objective": "Diagnose the adjacency, recognise a more-specific-prefix hijack and choose suitable protections.",
  "steps": [
    "Compare the parameters of the two OSPF interfaces.",
    "Read the BGP table seen from a collector.",
    "Answer the questions then read the debriefing."
  ]
};
