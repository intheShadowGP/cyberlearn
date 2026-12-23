import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Safe error handling and logging in code",
  "summary": "Handle failures without revealing details or leaving the system open, and write useful logs without dumping secrets into them or allowing forgery.",
  "objectives": [
    "Fail closed rather than open.",
    "Separate the user message from the detail meant for the team.",
    "Release resources and keep consistency on failure.",
    "Choose what to log and what never to write.",
    "Prevent log injection and test error paths."
  ],
  "prerequisiteKnowledge": [
    "Programming basics: functions, exceptions or return codes"
  ],
  "skills": {
    "g-err-failclosed": "Failing safely",
    "g-err-messages": "Messages and details",
    "g-err-resources": "Resources and consistency",
    "g-err-logging": "What logs contain",
    "g-err-integrity": "Integrity and testing"
  }
};
