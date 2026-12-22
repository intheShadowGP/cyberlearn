import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Git and code review: protecting your repository",
  "summary": "Understand what Git records, keep secrets out of it, protect the main branch and make code review a real security control.",
  "objectives": [
    "Explain commits, branches and history, and what remains after a deletion.",
    "Prevent secrets from being recorded and react if it happens.",
    "Protect the main branch with verifiable rules.",
    "Run a security-minded code review.",
    "Limit the rights of accounts and automations."
  ],
  "prerequisiteKnowledge": [
    "None: knowing how to open a terminal is enough"
  ],
  "skills": {
    "g-git-history": "Git model and history",
    "g-git-secrets": "Secrets in repositories",
    "g-git-branch": "Branch protection",
    "g-git-review": "Security-oriented code review",
    "g-git-access": "Access and automation"
  }
};
