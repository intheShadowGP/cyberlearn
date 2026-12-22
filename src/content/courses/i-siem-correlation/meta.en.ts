import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "SIEM: collecting, normalising and correlating logs",
  "summary": "Choose the sources, make timestamps reliable, normalise fields, write useful correlations and keep alerts the team can actually handle.",
  "objectives": [
    "Choose log sources from the threats to detect.",
    "Understand the chain: collection, parsing, normalisation and storage.",
    "Make time reliable and check that no source went silent.",
    "Write threshold and correlation rules.",
    "Reduce noise without hiding incidents."
  ],
  "prerequisiteKnowledge": [
    "Basics of system and network logs"
  ],
  "skills": {
    "i-siem-sources": "Choosing sources",
    "i-siem-pipeline": "Collection and normalisation",
    "i-siem-health": "Time and collection health",
    "i-siem-rules": "Rules and correlation",
    "i-siem-noise": "Alert quality"
  }
};
