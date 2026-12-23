import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "PowerShell for defenders",
  "summary": "Query a system with objects, filter logs, understand what execution policy does and does not protect, enable logging and limit administrative rights.",
  "objectives": [
    "Work with objects through the pipeline.",
    "Query processes, services, accounts and logs.",
    "Place execution policy and script signing.",
    "Enable the useful logging.",
    "Write careful scripts and delegate only what is needed."
  ],
  "prerequisiteKnowledge": [
    "Basic Windows administration"
  ],
  "skills": {
    "d-ps-pipeline": "Objects and pipeline",
    "d-ps-inventory": "Inventory and logs",
    "d-ps-policy": "Policy and signing",
    "d-ps-logging": "Logging",
    "d-ps-safe": "Safe scripts and delegation"
  }
};
