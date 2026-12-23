import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Reconnaissance and OSINT within an authorised scope",
  "summary": "Inventory what an organisation exposes publicly without exceeding the scope: open sources, domain names, certificates, metadata, verification and exposure reduction.",
  "objectives": [
    "Set scope and rules before any research.",
    "Tell passive from active reconnaissance.",
    "Use DNS, registries and public certificates.",
    "Spot leaks through documents and repositories.",
    "Verify, record and turn results into actions."
  ],
  "prerequisiteKnowledge": [
    "Basics of domain names, IP addresses and HTTPS"
  ],
  "skills": {
    "h-osint-scope": "Scope and legality",
    "h-osint-passive": "Passive and active",
    "h-osint-technical": "DNS and certificates",
    "h-osint-leaks": "Documents, people and repositories",
    "h-osint-report": "Verify and reduce"
  }
};
