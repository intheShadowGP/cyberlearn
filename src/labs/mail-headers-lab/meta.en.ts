import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "A user report: reading the headers",
  "context": "An employee reports a message “from management” asking for an urgent transfer. You have its headers, added by your mail server, and the list of recipients found in the logs. Domains are fictitious.",
  "objective": "Qualify the real sender, measure the scope and start the right actions.",
  "steps": [
    "Compare the displayed address, the envelope and the reply address.",
    "Read the SPF, DKIM and DMARC results.",
    "Find who else received the message and who replied."
  ]
};
