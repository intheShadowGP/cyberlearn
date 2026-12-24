import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Mobile application security: Android and iOS",
  "summary": "Understand a phone’s protection model, protect an app’s data and exchanges, and run a review based on the OWASP MASVS standard.",
  "objectives": [
    "Explain the sandbox and permissions of Android and iOS.",
    "Choose where and how to store sensitive data.",
    "Protect the app’s communications and entry points.",
    "Distinguish what the client can guarantee from what the server must decide.",
    "Run an application review with prioritised findings."
  ],
  "prerequisiteKnowledge": [
    "Application development basics",
    "Role of HTTPS and of a certificate"
  ],
  "skills": {
    "mob-modele": "Mobile security model",
    "mob-donnees": "On-device data protection",
    "mob-echanges": "Communications and entry points",
    "mob-revue": "Application security review"
  }
};
