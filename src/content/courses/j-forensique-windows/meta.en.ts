import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Windows forensics: artefacts and timelines",
  "summary": "Preserve without altering, read the main artefacts (logs, registry, execution traces, file system), build a timeline and conclude with caution.",
  "objectives": [
    "Respect the order of volatility and chain of custody.",
    "Use the relevant event logs.",
    "Identify traces of execution and persistence.",
    "Build a timeline from several sources.",
    "State conclusions proportionate to the evidence."
  ],
  "prerequisiteKnowledge": [
    "Basic Windows administration, files and processes"
  ],
  "skills": {
    "j-win-preserve": "Preservation",
    "j-win-logs": "Event logs",
    "j-win-execution": "Execution and persistence",
    "j-win-timeline": "Timeline",
    "j-win-conclude": "Conclusions"
  }
};
