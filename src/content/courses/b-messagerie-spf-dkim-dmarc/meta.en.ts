import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Protecting your domain’s email: SPF, DKIM and DMARC",
  "summary": "Publish and operate the three mechanisms that let recipients check a message legitimately uses your domain, and understand their limits.",
  "objectives": [
    "Distinguish the envelope address from the displayed address.",
    "Write and review an SPF record.",
    "Explain DKIM signing and selector management.",
    "Deploy DMARC in stages from the reports.",
    "Interpret authentication results without overrating them."
  ],
  "prerequisiteKnowledge": [
    "How DNS works: TXT records and delegation",
    "Sending an email between two servers"
  ],
  "skills": {
    "mail-spf": "SPF and authorised senders",
    "mail-dkim": "DKIM and message signing",
    "mail-dmarc": "DMARC, alignment and reports",
    "mail-analyse": "Reading results and limits"
  }
};
