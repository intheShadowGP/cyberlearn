import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "c-linux-disques-sauvegardes",
  "practice": {
    "lire-pile": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "`sda` → `sda2` (LUKS) → `secure` (opened volume, used as PV) → `vg0` → `vg0-data` (ext4) → `/srv/data`.",
            "`/boot` is in clear: someone with physical access can alter the boot loader or boot image, hence the value of secure boot.",
            "99 GB − 30 − 60 = about 9 GB free, usable to extend a volume or create a snapshot."
          ]
        }
      ]
    },
    "plan-sauvegarde": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "RPO 24 hours, RTO 48 hours.",
            "Daily database export then encrypted file backup; one local copy, one remote append-only copy, a weekly offline rotation.",
            "Every quarter, restore onto a blank machine, open the application, compare record counts and note the duration."
          ]
        }
      ]
    },
    "labo-backup-restore": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "B: 29 hours lost. C: about six days.",
            "Local immutable copy for bulk data, timed restore test, offline key."
          ]
        }
      ]
    }
  }
};
