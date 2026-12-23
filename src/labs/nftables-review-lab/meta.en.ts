import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "Reading an nftables ruleset",
  "context": "A web server must accept HTTPS from anywhere and SSH only from the admin network 10.0.99.0/24. The colleague who wrote the ruleset reports that “SSH works from everywhere”.",
  "objective": "Evaluate the rules in order and predict the fate of specific packets.",
  "steps": [
    "Read the default policy of the chain.",
    "Evaluate the rules top to bottom for each test packet.",
    "Propose the minimal fix."
  ]
};
