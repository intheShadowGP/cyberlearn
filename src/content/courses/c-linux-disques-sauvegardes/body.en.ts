import type { CourseBody } from '../../types';
import { questions } from './questions.en';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "c-linux-disques-sauvegardes",
  "lesson": {
    "intro": "A server loses data far more often through a mistyped command, a failed disk or malicious encryption than through a spectacular attack. This course follows data from the physical disk to the backup copy: how it is split, mounted, encrypted, and above all how you get it back. A backup that has never been restored is only a hypothesis.",
    "sections": [
      {
        "id": "pile",
        "title": "From disk to directory: the storage stack",
        "blocks": [
          {
            "t": "p",
            "text": "Linux stacks several layers between the hardware and your files. The **disk** appears as a block device (`/dev/sda`, `/dev/nvme0n1`). It is split into **partitions**, which receive a **file system** (ext4, XFS, Btrfs), which is in turn **mounted** on a directory of the tree."
          },
          {
            "t": "def",
            "term": "Block device",
            "text": "A device read and written in **fixed-size addressable blocks**, such as a disk or a partition."
          },
          {
            "t": "def",
            "term": "File system UUID",
            "text": "An identifier written into the file system. It stays stable when the `/dev/sdX` name changes after a disk is added."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "lsblk -f          # disques, partitions, systèmes de fichiers, UUID\nblkid             # types et UUID\ndf -hT            # espace occupé par système de fichiers\ndu -xsh /var/*    # qui consomme la place sur ce système",
            "caption": "Read-only commands, to run before any change"
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Check the target",
            "text": "`mkfs`, `dd` and `wipefs` do not ask whether you are sure. Re-read the `lsblk` output and the device name before pressing Enter, especially on a machine with several disks."
          }
        ]
      },
      {
        "id": "montages",
        "title": "Mounting with cautious options",
        "blocks": [
          {
            "t": "p",
            "text": "The `/etc/fstab` file describes permanent mounts: device (preferably by UUID), mount point, type and **options**. Three options limit what a file dropped on the partition can do."
          },
          {
            "t": "table",
            "caption": "Common restriction options",
            "head": [
              "Option",
              "Effect",
              "Where to apply"
            ],
            "rows": [
              [
                "`noexec`",
                "Prevents direct execution of a binary",
                "`/tmp`, data partitions"
              ],
              [
                "`nosuid`",
                "Ignores SUID and SGID bits",
                "`/home`, `/tmp`, removable media"
              ],
              [
                "`nodev`",
                "Ignores device files",
                "Everything except root and `/dev`"
              ]
            ]
          },
          {
            "t": "p",
            "text": "`noexec` is not an absolute barrier: an interpreter located elsewhere can still read a script from the partition (`sh /tmp/x.sh`). It is a useful obstacle, not complete execution control."
          },
          {
            "t": "example",
            "title": "An annotated fstab line",
            "blocks": [
              {
                "t": "code",
                "lang": "text",
                "code": "UUID=8c1f-EXEMPLE  /srv/data  ext4  defaults,nodev,nosuid,noexec  0  2"
              },
              {
                "t": "p",
                "text": "After editing, test with `mount -a` before rebooting: a wrong line can leave the boot stuck in rescue mode."
              }
            ]
          }
        ]
      },
      {
        "id": "luks",
        "title": "Encrypting at rest with LUKS",
        "blocks": [
          {
            "t": "p",
            "text": "**LUKS** is the standard volume encryption format on Linux, driven by `cryptsetup`. Data is encrypted with a random **volume key**. That key is itself protected by one or more passphrases, stored in **key slots**."
          },
          {
            "t": "def",
            "term": "LUKS header",
            "text": "Area at the start of the volume holding the key slots. If it is destroyed and not backed up, the data is **unrecoverable**, even with the correct passphrase."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "cryptsetup luksFormat /dev/sdb1            # efface le contenu\ncryptsetup open /dev/sdb1 coffre           # crée /dev/mapper/coffre\nmkfs.ext4 /dev/mapper/coffre\nmount /dev/mapper/coffre /srv/coffre\ncryptsetup luksHeaderBackup /dev/sdb1 --header-backup-file entete.img",
            "caption": "Creating an encrypted volume (try it on a test machine)"
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "What LUKS does not protect",
            "text": "At-rest encryption protects a **powered-off or stolen** disk. Once the volume is open, any process with the permissions reads the data in clear: ransomware or a logged-in attacker is not stopped."
          },
          {
            "t": "p",
            "text": "The header backup is sensitive: with an old passphrase it recovers the volume key, even after that passphrase has been revoked on disk. Keep it off the server, with the same care as a key."
          }
        ]
      },
      {
        "id": "lvm",
        "title": "LVM: growing and snapshotting a volume",
        "blocks": [
          {
            "t": "p",
            "text": "**LVM** adds a flexible layer between partitions and file systems. **Physical volumes** (PV) are pooled into a **volume group** (VG), from which resizable **logical volumes** (LV) are carved."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "pvs ; vgs ; lvs                        # état de chaque niveau\nlvextend -r -L +5G /dev/vg0/data       # agrandit le LV puis le système de fichiers\nlvcreate -s -L 2G -n data_snap vg0/data  # instantané"
          },
          {
            "t": "def",
            "term": "Snapshot",
            "text": "A frozen view of a volume at a given instant. It keeps the blocks changed afterwards; it depends on the origin volume and on the same hardware."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "A snapshot is not a backup",
            "text": "It vanishes with the disk, and a classic snapshot becomes unusable if it fills up. It is used to obtain a consistent image that you **then** copy elsewhere."
          },
          {
            "t": "p",
            "text": "Watch application consistency too: a database snapshotted while writing may need recovery. Prefer the database export tool, or put it into backup mode before the snapshot."
          }
        ]
      },
      {
        "id": "strategie",
        "title": "Building a backup strategy",
        "blocks": [
          {
            "t": "p",
            "text": "Start with two business questions. How much data can you accept to lose? How long can you stay down? They set the **RPO** and **RTO**, and therefore the backup frequency and the restore method."
          },
          {
            "t": "def",
            "term": "RPO",
            "text": "Maximum acceptable data loss, expressed as time: a 4-hour RPO requires at least one backup every 4 hours."
          },
          {
            "t": "def",
            "term": "RTO",
            "text": "Maximum acceptable time to bring the service back after an incident."
          },
          {
            "t": "p",
            "text": "The **3-2-1** rule remains a good starting point: three copies of the data, on two different media, one of them off site. Against ransomware, add an **offline or immutable** copy that the backed-up server can neither modify nor delete."
          },
          {
            "t": "table",
            "caption": "Backup types",
            "head": [
              "Type",
              "Content",
              "Restore"
            ],
            "rows": [
              [
                "Full",
                "All the data",
                "A single set"
              ],
              [
                "Differential",
                "Changes since the last full",
                "The full then the latest differential"
              ],
              [
                "Incremental",
                "Changes since the last backup",
                "The full then every increment in order"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Who can delete?",
            "text": "Have the backup server **pull** the data, or use an append-only repository. If the backed-up server holds full access to the copies, its compromise takes them with it."
          }
        ]
      },
      {
        "id": "restauration",
        "title": "Restore, verify, document",
        "blocks": [
          {
            "t": "p",
            "text": "The only test that counts is a restore. It is done in an isolated location, never over production, and the result is compared: file count, hashes, application start-up."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "tar --create --gzip --file /backup/data.tar.gz -C /srv data\nsha256sum /backup/data.tar.gz > /backup/data.tar.gz.sha256\nsha256sum --check /backup/data.tar.gz.sha256\nmkdir /tmp/essai && tar -xzf /backup/data.tar.gz -C /tmp/essai\ndiff -r /srv/data /tmp/essai/data",
            "caption": "Simple backup, integrity check, then trial restore"
          },
          {
            "t": "p",
            "text": "A hash checks that the archive was not damaged; it does not prove its content is complete. And if an attacker can rewrite both the archive **and** its hash, the check is worthless: keep hashes elsewhere or sign them."
          },
          {
            "t": "example",
            "title": "Restore sheet",
            "blocks": [
              {
                "t": "list",
                "ordered": true,
                "items": [
                  "What: list of data and configurations covered, and accepted exclusions.",
                  "Where: location of the copies and how to reach them if the main server is lost.",
                  "How: step-by-step commands, required keys and who holds them.",
                  "Proof: date of the last trial, measured duration, gaps found."
                ]
              }
            ]
          },
          {
            "t": "p",
            "text": "Also monitor silent failure: a scheduled job that stops running sends no error. Alert on the **absence** of a recent backup, not only on a failure message."
          }
        ]
      },
      {
        "id": "objectifs",
        "title": "Turning a need into objectives: RPO, RTO and retention",
        "blocks": [
          {
            "t": "p",
            "text": "A backup strategy starts with two questions asked to the business, before any tool choice. How much work can be lost? That is the **RPO**, which sets the copy frequency. How fast must the service come back? That is the **RTO**, which sets the media, method and level of preparation."
          },
          {
            "t": "def",
            "term": "RPO",
            "text": "maximum acceptable data loss, expressed as a duration before the incident."
          },
          {
            "t": "def",
            "term": "RTO",
            "text": "maximum acceptable delay to restore the service after the incident."
          },
          {
            "t": "p",
            "text": "**Retention** answers another question: how far back must we be able to go? Silent corruption or an intrusion discovered late may have contaminated every recent copy. So keep daily, then weekly, then monthly copies, taking into account cost and the retention periods allowed for personal data."
          },
          {
            "t": "example",
            "title": "Worked example",
            "blocks": [
              {
                "t": "p",
                "text": "A 200 GB database restored at 100 MB/s needs about 34 minutes of transfer, to which system preparation, log replay and checks are added. If the RTO is one hour, the margin is small: only a timed test can tell."
              }
            ]
          }
        ]
      },
      {
        "id": "coherence",
        "title": "Getting consistent copies",
        "blocks": [
          {
            "t": "p",
            "text": "Copying files while an application modifies them can produce an unusable backup: a database writes into several files that must match the same instant. The solution is to use the application’s own backup tool, or to quiesce its state before taking a snapshot."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "pg_dump --format=custom --file=/srv/dumps/app.dump app     # export cohérent d'une base PostgreSQL\npg_restore --list /srv/dumps/app.dump | head               # le fichier est-il lisible ?\nsha256sum /srv/dumps/app.dump > /srv/dumps/app.dump.sha256 # empreinte à vérifier après transfert"
          },
          {
            "t": "p",
            "text": "An LVM snapshot is taken in a fraction of a second, but it lives on the same disk as the original: it helps make a consistent copy, it is not a backup. It also consumes space as the origin volume changes, and becomes invalid if it fills up. Delete it once the copy is done."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Do not forget configuration",
            "text": "without the `/etc` files, the package list, scheduled tasks and required keys, intact data may stay unusable for hours."
          },
          {"t":"p","text":"For ordinary files, a synchronisation tool with versions keeps successive states, which also protects against a deletion discovered late."},
          {"t":"p","text":"After copying, compare size and hash, then actually open a few restored files."}
        ]
      },
      {
        "id": "cles-menaces",
        "title": "Protecting copies from the attacker and from yourself",
        "blocks": [
          {
            "t": "p",
            "text": "A backup concentrates all the data: stolen in clear, it amounts to a full compromise. So **encrypt** it, but the key then becomes a single point of loss. At least one copy of it must exist outside the backed-up system, with access known to more than one person."
          },
          {
            "t": "p",
            "text": "The other threat is deletion. If the backed-up server has the right to erase its copies, so does an attacker controlling it. Prefer a backup server that **pulls** the data, an append-only repository, time-locked storage or an unplugged medium. Backup administration accounts are separate and protected by a second factor."
          },
          {
            "t": "list",
            "items": [
              "One copy on a different medium.",
              "One copy off site.",
              "One copy nobody can modify during the retention period.",
              "An alert when a backup fails, and also when its size drops sharply."
            ]
          },
          {"t":"p","text":"A yearly test should finally simulate the complete loss of the server: rebuild from the copies and documentation alone, recovering nothing from the original machine. This exercise reveals what was missing, often a key, a password known to a single person or a manually installed package. Measure the total time and compare it with the RTO promised to the business. Fix the procedure right away, while the difficulties are fresh."},
          {"t":"p","text":"Record the duration actually observed at each test and its trend: data volume grows, and a restore that fit the deadline a year ago may no longer fit. Then adjust the method, for instance with a local copy for large volumes. Share this result with business owners, who will decide whether to invest or revise the objective."},
          {"t":"p","text":"Name someone responsible for these tests and a fixed calendar date, otherwise they are postponed forever. Keep every report: it proves restoring works and shows what was fixed since the previous test. Report any failure as an incident, not as a mere pending task."}
        ]
      }
    ],
    "useCases": [
      "Prepare a file server with restricted mounts and an encrypted data volume.",
      "Grow a full volume without downtime thanks to LVM.",
      "Replay a restore after an incident and measure the real time to recovery."
    ],
    "commonMistakes": [
      "Formatting the wrong device for lack of re-reading `lsblk`.",
      "Treating a snapshot or a RAID mirror as a backup.",
      "Keeping the only passphrase or LUKS header on the machine concerned.",
      "Discovering on the day of the incident that the backup stopped running months ago."
    ],
    "bestPractices": [
      "Mount by UUID and test `mount -a` before any reboot.",
      "Apply `nodev`, `nosuid` and `noexec` where they do not hinder the service.",
      "Keep at least one copy that the backed-up server cannot delete.",
      "Schedule restore trials and record the duration achieved."
    ],
    "keyPoints": [
      "The stack: disk, partition, optionally LUKS and LVM, file system, mount point.",
      "LUKS protects a powered-off medium, not a running compromised system.",
      "Snapshots and RAID improve availability; they do not replace a separate copy.",
      "RPO and RTO turn the business need into frequency and method.",
      "A backup is only proven by a successful restore."
    ]
  },
  "practice": [
    {
      "id": "lire-pile",
      "kind": "analysis",
      "title": "Analyze an lsblk output",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "NAME          FSTYPE      SIZE MOUNTPOINT\nsda                        100G\n├─sda1        ext4           1G /boot\n└─sda2        crypto_LUKS   99G\n  └─secure    LVM2_member   99G\n    ├─vg0-root ext4         30G /\n    └─vg0-data ext4         60G /srv/data"
        }
      ],
      "steps": [
        "Trace the layers between the disk and `/srv/data`.",
        "State what is not encrypted and why it matters.",
        "Work out the free space left in the volume group."
      ]
    },
    {
      "id": "plan-sauvegarde",
      "kind": "case",
      "title": "Design backups for a small server",
      "context": [
        {
          "t": "p",
          "text": "A non-profit hosts its member database and documents on a single server. It accepts losing one day of input and wants to restart within 48 hours."
        }
      ],
      "steps": [
        "Turn the need into RPO and RTO.",
        "Propose frequency, locations and copy types.",
        "Describe the restore trial and how often it runs."
      ]
    },
      {
        "id": "labo-backup-restore",
        "kind": "analysis",
        "title": "Will the backup survive ransomware?",
        "labId": "backup-restore-lab",
        "context": [
          {
            "t": "p",
            "text": "Confront a backup inventory with RPO and RTO objectives."
          }
        ],
        "steps": [
          "Open the lab and compute the data loss of each copy.",
          "Propose two changes to meet the RTO."
        ]
      }
  ],
  "resources": [
    {
      "title": "cryptsetup(8) manual page",
      "source": "man7.org",
      "url": "https://man7.org/linux/man-pages/man8/cryptsetup.8.html"
    },
    {
      "title": "lvm(8) manual page",
      "source": "man7.org",
      "url": "https://man7.org/linux/man-pages/man8/lvm.8.html"
    },
    {
      "title": "fstab(5) manual page",
      "source": "man7.org",
      "url": "https://man7.org/linux/man-pages/man5/fstab.5.html"
    },
    {
      "title": "NIST SP 800-34 Rev. 1 — Contingency Planning",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
