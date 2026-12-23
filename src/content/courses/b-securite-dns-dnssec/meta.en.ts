import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Securing DNS: resolvers, DNSSEC, encrypted DNS and detection",
  "summary": "Protect name resolution against forgery, interception, abuse and loss of control of a domain, and know what each mechanism really covers.",
  "objectives": [
    "Describe the roles of resolvers, authoritative servers and caching.",
    "Explain the DNSSEC chain of trust and its limits.",
    "Distinguish DNSSEC from DoT, DoH and DoQ encryption.",
    "Harden a resolver and the management of a domain.",
    "Spot abnormal uses of DNS in logs."
  ],
  "prerequisiteKnowledge": [
    "Name resolution: query, response, A, AAAA, NS, MX and TXT types",
    "Reading a `dig` command"
  ],
  "skills": {
    "dns-arch": "Resolution, authority and caching",
    "dns-dnssec": "DNSSEC chain of trust",
    "dns-chiffre": "Encrypted DNS and its effects",
    "dns-defense": "Hardening and detection"
  }
};
