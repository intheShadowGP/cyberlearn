import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Filtering network traffic on Linux with nftables",
  "summary": "Understand tables, chains and rules, write a default-deny host firewall, apply it without locking yourself out and check that it does what you think.",
  "objectives": [
    "Inventory listening services before filtering.",
    "Read and write an nftables ruleset.",
    "Build a stateful default-deny inbound filter.",
    "Apply rules remotely without losing access.",
    "Test, log and persist the filtering."
  ],
  "prerequisiteKnowledge": [
    "Linux command line, basics of ports and IP addresses"
  ],
  "skills": {
    "c-nft-inventory": "Services and flows",
    "c-nft-structure": "Tables, chains, rules",
    "c-nft-policy": "Policy and state tracking",
    "c-nft-safety": "Safe application",
    "c-nft-verify": "Verification and logging"
  }
};
