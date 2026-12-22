import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Linux: disks, encryption and restorable backups",
  "summary": "Partition, mount, encrypt with LUKS, manage LVM volumes and build a backup whose restore has actually been tested.",
  "objectives": [
    "Read the chain of disk, partition, volume, file system and mount point.",
    "Choose mount options that reduce the attack surface.",
    "Explain what LUKS encryption does and does not protect.",
    "Use LVM to grow a volume and take a snapshot.",
    "Define a backup strategy and prove that it can restore."
  ],
  "prerequisiteKnowledge": [
    "Linux command line and basics of users and permissions"
  ],
  "skills": {
    "c-stor-mount": "Disks, file systems and mounts",
    "c-stor-luks": "Volume encryption with LUKS",
    "c-stor-lvm": "Logical volumes and snapshots",
    "c-stor-backup": "Backup strategy",
    "c-stor-restore": "Restore and verification"
  }
};
