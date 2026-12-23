import type { ActivityMetaText } from '../../content/types';

export const metaText: ActivityMetaText = {
  "title": "A service that keeps restarting",
  "context": "After an update, the “collecteur” service keeps restarting. You have its systemd unit and a journal extract.",
  "objective": "Find the cause in the journal and fix it without weakening the confinement.",
  "steps": [
    "Read the unit: user, command, protections.",
    "Locate the first error of the cycle in the journal.",
    "Choose the narrowest fix."
  ]
};
