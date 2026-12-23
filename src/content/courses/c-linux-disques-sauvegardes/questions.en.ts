// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "c-stor-q1",
    "prompt": "Which command shows disks, partitions, file systems and their UUIDs?",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`du -sh /`"
      },
      {
        "id": "b",
        "text": "`lsblk -f`"
      },
      {
        "id": "c",
        "text": "`ps aux`"
      },
      {
        "id": "d",
        "text": "`free -h`"
      }
    ]
  },
  {
    "id": "c-stor-q2",
    "prompt": "Why identify a mount by UUID rather than `/dev/sdb1` in `/etc/fstab`?",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The `/dev/sdX` name can change with detection order"
      },
      {
        "id": "b",
        "text": "Mounting by UUID noticeably speeds up disk reads"
      },
      {
        "id": "c",
        "text": "The UUID automatically encrypts everything written to the partition"
      },
      {
        "id": "d",
        "text": "`/dev` names are forbidden by the ext4 file system standard"
      }
    ]
  },
  {
    "id": "c-stor-q3",
    "prompt": "Which mount option makes SUID and SGID bits ignored?",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`noexec`"
      },
      {
        "id": "b",
        "text": "`noatime`"
      },
      {
        "id": "c",
        "text": "`nodev`"
      },
      {
        "id": "d",
        "text": "`nosuid`"
      }
    ]
  },
  {
    "id": "c-stor-q4",
    "prompt": "Mounting `/tmp` with `noexec` totally prevents running a script located there.",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q5",
    "prompt": "After editing `/etc/fstab`, what should you do before rebooting?",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Disable secure boot in the firmware settings of the machine"
      },
      {
        "id": "b",
        "text": "Delete the file so the system recreates it"
      },
      {
        "id": "c",
        "text": "Run `mount -a` and fix any reported error"
      },
      {
        "id": "d",
        "text": "Format the affected partitions again"
      }
    ]
  },
  {
    "id": "c-stor-q6",
    "prompt": "Which file describes the permanent mounts of a Linux system? (full path)",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "c-stor-q7",
    "prompt": "`df` shows 100% on `/var` but `du` only finds 40% worth of files. What is the most likely cause?",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The kernel counts every log file twice"
      },
      {
        "id": "b",
        "text": "The `nodev` option reserves half of the space"
      },
      {
        "id": "c",
        "text": "A process still holds a large deleted file open"
      },
      {
        "id": "d",
        "text": "The partition was encrypted live while the service was using it"
      }
    ]
  },
  {
    "id": "c-stor-q8",
    "prompt": "Which scenario does LUKS encryption protect against best?",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Theft of a powered-off computer or disk"
      },
      {
        "id": "b",
        "text": "A file deleted by its own owner"
      },
      {
        "id": "c",
        "text": "Ransomware running on the unlocked system"
      },
      {
        "id": "d",
        "text": "Hardware failure of the disk holding the volume"
      }
    ]
  },
  {
    "id": "c-stor-q9",
    "prompt": "What happens if a LUKS header is destroyed with no backup?",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The passphrase is enough to rebuild the header"
      },
      {
        "id": "b",
        "text": "The data becomes unrecoverable"
      },
      {
        "id": "c",
        "text": "Only the last written file is lost"
      },
      {
        "id": "d",
        "text": "The volume automatically reverts to clear text"
      }
    ]
  },
  {
    "id": "c-stor-q10",
    "prompt": "A LUKS volume can accept several different passphrases.",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q11",
    "prompt": "Which precautions apply to a LUKS header backup? (several answers)",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Regenerate it for every file added to the volume"
      },
      {
        "id": "b",
        "text": "Publish it with the server documentation"
      },
      {
        "id": "c",
        "text": "Keep it somewhere other than the volume concerned"
      },
      {
        "id": "d",
        "text": "Protect it like a secret item"
      }
    ]
  },
  {
    "id": "c-stor-q12",
    "prompt": "Which command-line tool creates and opens a LUKS volume?",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "c-stor-q13",
    "prompt": "What happens with `cryptsetup luksFormat` on a partition holding data?",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Files are encrypted while keeping their content"
      },
      {
        "id": "b",
        "text": "The command refuses any non-empty partition"
      },
      {
        "id": "c",
        "text": "A clear-text rescue copy is placed in the `/root` directory"
      },
      {
        "id": "d",
        "text": "Existing data is no longer accessible"
      }
    ]
  },
  {
    "id": "c-stor-q14",
    "prompt": "In LVM, what is a logical volume carved from?",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Another logical volume"
      },
      {
        "id": "b",
        "text": "A volume group"
      },
      {
        "id": "c",
        "text": "A mount point"
      },
      {
        "id": "d",
        "text": "A process table"
      }
    ]
  },
  {
    "id": "c-stor-q15",
    "prompt": "What does the `-r` option of `lvextend` do?",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It reboots the machine once the extension is finished"
      },
      {
        "id": "b",
        "text": "It shrinks the other volumes of the group"
      },
      {
        "id": "c",
        "text": "It also resizes the file system"
      },
      {
        "id": "d",
        "text": "It replicates the volume to a second server"
      }
    ]
  },
  {
    "id": "c-stor-q16",
    "prompt": "An LVM snapshot stored on the same disk is enough to survive that disk failing.",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q17",
    "prompt": "What happens to a classic LVM snapshot whose reserved space is fully used?",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It becomes invalid and can no longer be used"
      },
      {
        "id": "b",
        "text": "It permanently blocks the origin volume"
      },
      {
        "id": "c",
        "text": "It grows without limit into the system disk"
      },
      {
        "id": "d",
        "text": "It turns into a standalone full backup"
      }
    ]
  },
  {
    "id": "c-stor-q18",
    "prompt": "You want to copy an active database from a snapshot. Which precaution gives a consistent copy?",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Encrypt the snapshot before creating it"
      },
      {
        "id": "b",
        "text": "First remount the origin volume with the `noexec` option turned on"
      },
      {
        "id": "c",
        "text": "Create the snapshot during the write peak"
      },
      {
        "id": "d",
        "text": "Put the database in backup mode or use its export"
      }
    ]
  },
  {
    "id": "c-stor-q19",
    "prompt": "Which items belong to the LVM model? (several answers)",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Routing table"
      },
      {
        "id": "b",
        "text": "Physical volume"
      },
      {
        "id": "c",
        "text": "Key slot"
      },
      {
        "id": "d",
        "text": "Logical volume"
      },
      {
        "id": "e",
        "text": "Volume group"
      }
    ]
  },
  {
    "id": "c-stor-q20",
    "prompt": "In a backup strategy, what does the RPO stand for?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The yearly cost of storing the copies"
      },
      {
        "id": "b",
        "text": "The number of disks the server needs"
      },
      {
        "id": "c",
        "text": "The maximum acceptable data loss"
      },
      {
        "id": "d",
        "text": "The maximum service outage duration"
      }
    ]
  },
  {
    "id": "c-stor-q21",
    "prompt": "A company backs up nightly at 2 a.m. The failure happens at 5 p.m. Which RPO does this setup still meet?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "24 hours"
      },
      {
        "id": "b",
        "text": "1 hour"
      },
      {
        "id": "c",
        "text": "4 hours"
      },
      {
        "id": "d",
        "text": "8 hours"
      }
    ]
  },
  {
    "id": "c-stor-q22",
    "prompt": "What does the 3-2-1 rule require?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Three passwords, two factors, one vault"
      },
      {
        "id": "b",
        "text": "Three copies, two media, one off site"
      },
      {
        "id": "c",
        "text": "Three sites, two teams, one provider"
      },
      {
        "id": "d",
        "text": "Three disks, two servers, one firewall"
      }
    ]
  },
  {
    "id": "c-stor-q23",
    "prompt": "Which measure best protects the copies against ransomware that controls the server?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A remote network share permanently mounted with write access"
      },
      {
        "id": "b",
        "text": "A copy in a second directory of the same volume"
      },
      {
        "id": "c",
        "text": "A RAID mirror between two disks in the machine"
      },
      {
        "id": "d",
        "text": "A copy that this server can neither change nor delete"
      }
    ]
  },
  {
    "id": "c-stor-q24",
    "prompt": "A RAID mirror protects against accidentally deleting a file.",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q25",
    "prompt": "What is needed to restore an incremental chain?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The full backup and every increment in order"
      },
      {
        "id": "b",
        "text": "The last full backup together with any one of the increments"
      },
      {
        "id": "c",
        "text": "Only the first full backup"
      },
      {
        "id": "d",
        "text": "Only the latest available increment"
      }
    ]
  },
  {
    "id": "c-stor-q26",
    "prompt": "What is the main restore advantage of a differential backup?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It takes less space than an incremental backup in every single case"
      },
      {
        "id": "b",
        "text": "It automatically verifies file integrity"
      },
      {
        "id": "c",
        "text": "Two sets are enough: the full and the latest differential"
      },
      {
        "id": "d",
        "text": "It makes the initial full backup unnecessary"
      }
    ]
  },
  {
    "id": "c-stor-q27",
    "prompt": "Why prefer the backup server to “pull” the data?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The transfer always becomes twice as fast"
      },
      {
        "id": "b",
        "text": "The source server has no rights on the copies"
      },
      {
        "id": "c",
        "text": "Encrypting the data becomes unnecessary"
      },
      {
        "id": "d",
        "text": "Restore trials can be dropped"
      }
    ]
  },
  {
    "id": "c-stor-q28",
    "prompt": "Which business information is needed before choosing a strategy? (several answers)",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "The make and model of the disks"
      },
      {
        "id": "b",
        "text": "The expected recovery time"
      },
      {
        "id": "c",
        "text": "The tolerable data loss"
      },
      {
        "id": "d",
        "text": "The users’ browser version"
      }
    ]
  },
  {
    "id": "c-stor-q29",
    "prompt": "How do you prove that a backup is usable?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By comparing its size with yesterday’s"
      },
      {
        "id": "b",
        "text": "By checking that the file exists on disk"
      },
      {
        "id": "c",
        "text": "By reading the scheduled job’s final message"
      },
      {
        "id": "d",
        "text": "By restoring it and checking the result"
      }
    ]
  },
  {
    "id": "c-stor-q30",
    "prompt": "Where should a restore trial be run?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Directly on the personal computer of one of the users"
      },
      {
        "id": "b",
        "text": "On the backup disk itself"
      },
      {
        "id": "c",
        "text": "In an environment isolated from production"
      },
      {
        "id": "d",
        "text": "Directly over the live data"
      }
    ]
  },
  {
    "id": "c-stor-q31",
    "prompt": "Does a matching SHA-256 hash prove the backup is complete?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No: it only shows the archive has not changed"
      },
      {
        "id": "b",
        "text": "No: a hash never detects corruption"
      },
      {
        "id": "c",
        "text": "Yes: it replaces the restore trial"
      },
      {
        "id": "d",
        "text": "Yes: it guarantees all data is present"
      }
    ]
  },
  {
    "id": "c-stor-q32",
    "prompt": "Alerting on the absence of a recent backup usefully complements alerting on failure.",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q33",
    "prompt": "If an attacker can rewrite both the archive and the hash file, the SHA-256 check stays reliable.",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q34",
    "prompt": "A trial shows the restore takes 30 hours against an 8-hour RTO. What should be done?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Reduce the number of retained copies"
      },
      {
        "id": "b",
        "text": "Simply write 8 hours in the report in order to stay compliant"
      },
      {
        "id": "c",
        "text": "Stop the trials that reveal the gap"
      },
      {
        "id": "d",
        "text": "Change the method or have the business revise the target"
      }
    ]
  },
  {
    "id": "c-stor-q35",
    "prompt": "What should a restore sheet contain? (several answers)",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Steps to run and required keys"
      },
      {
        "id": "b",
        "text": "Covered data and exclusions"
      },
      {
        "id": "c",
        "text": "The team’s browsing history"
      },
      {
        "id": "d",
        "text": "Date and result of the last trial"
      },
      {
        "id": "e",
        "text": "The administrator password in clear text"
      }
    ]
  },
  {
    "id": "c-stor-q36",
    "prompt": "Which acronym denotes the maximum acceptable time to restore service?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "c-stor-q37",
    "prompt": "A data disk is added and the server no longer boots normally. What should be checked first?",
    "skills": [
      "c-stor-mount",
      "c-stor-backup"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The protocol version used by the SSH service"
      },
      {
        "id": "b",
        "text": "The `/etc/fstab` entries identified by a `/dev` name"
      },
      {
        "id": "c",
        "text": "The amount of RAM installed on the motherboard"
      },
      {
        "id": "d",
        "text": "The content of the application web server logs"
      }
    ]
  },
  {
    "id": "c-stor-q38",
    "prompt": "A colleague states: “We take hourly snapshots, backups are unnecessary.” Argue your reply.",
    "skills": [
      "c-stor-restore",
      "c-stor-backup"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "c-stor-q39",
    "prompt": "Explain to a manager why “the disk is encrypted” is not enough to protect a running server.",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "c-stor-q40",
    "prompt": "The backup is encrypted. Which risk should be addressed first?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Losing the key would make the copies useless"
      },
      {
        "id": "b",
        "text": "Encryption would prevent any scheduling"
      },
      {
        "id": "c",
        "text": "The copies would become visible on the Internet"
      },
      {
        "id": "d",
        "text": "Restored files would stay read-only"
      }
    ]
  }
];
