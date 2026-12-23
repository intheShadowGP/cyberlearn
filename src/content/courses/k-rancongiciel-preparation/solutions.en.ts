import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "k-rancongiciel-preparation",
  "practice": {
    "budget": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Remote access, reachable backup, shared account.",
            "Second factor, rotated offline copy, named accounts.",
            "Logon without second factor refused, timed restore, account list reviewed."
          ]
        }
      ]
    },
    "crise": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Isolate, convene the crisis team, preserve, protect backups, warn external contacts.",
            "Wipe, reboot at random, restore onto a still compromised network.",
            "Identity and network, then critical services, then the rest."
          ]
        }
      ]
    },
    "labo-backup-restore": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "A and D depend on the compromised admin account.",
            "Containment, evidence preservation, secret rotation, clean rebuild."
          ]
        }
      ]
    }
  }
};
