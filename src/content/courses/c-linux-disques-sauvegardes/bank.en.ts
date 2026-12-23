import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "c-stor-q1",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-mount"
    ],
    "p": "Which command shows disks, partitions, file systems and their UUIDs?",
    "o": [
      "`lsblk -f`",
      "`du -sh /`",
      "`ps aux`",
      "`free -h`"
    ],
    "e": "`lsblk -f` shows the block device tree with file system type, label, UUID and mount point.",
    "w": {
      "1": "`du` measures the size used by directories, not the disk layout.",
      "2": "`ps` lists running processes.",
      "3": "`free` describes RAM and swap."
    }
  },
  {
    "id": "c-stor-q2",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-mount"
    ],
    "p": "Why identify a mount by UUID rather than `/dev/sdb1` in `/etc/fstab`?",
    "o": [
      "The `/dev/sdX` name can change with detection order",
      "The UUID automatically encrypts everything written to the partition",
      "Mounting by UUID noticeably speeds up disk reads",
      "`/dev` names are forbidden by the ext4 file system standard"
    ],
    "e": "Disk detection order can change after an addition or reboot; the UUID is attached to the file system itself.",
    "w": {
      "1": "An identifier encrypts nothing.",
      "2": "How the volume is named does not change performance.",
      "3": "`/dev` names are accepted, only less reliable."
    }
  },
  {
    "id": "c-stor-q3",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-mount"
    ],
    "p": "Which mount option makes SUID and SGID bits ignored?",
    "o": [
      "`nosuid`",
      "`noexec`",
      "`nodev`",
      "`noatime`"
    ],
    "e": "With `nosuid`, a SUID binary dropped on the partition does not grant its owner’s privileges.",
    "w": {
      "1": "`noexec` blocks direct execution, it does not specifically handle SUID.",
      "2": "`nodev` neutralises device files.",
      "3": "`noatime` avoids updating access time: a performance setting."
    }
  },
  {
    "id": "c-stor-q4",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-stor-mount"
    ],
    "p": "Mounting `/tmp` with `noexec` totally prevents running a script located there.",
    "v": false,
    "e": "An interpreter located elsewhere can read and run the script (`sh /tmp/x.sh`). The option hinders an attacker without being a complete control."
  },
  {
    "id": "c-stor-q5",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-mount"
    ],
    "p": "After editing `/etc/fstab`, what should you do before rebooting?",
    "o": [
      "Run `mount -a` and fix any reported error",
      "Delete the file so the system recreates it",
      "Format the affected partitions again",
      "Disable secure boot in the firmware settings of the machine"
    ],
    "e": "`mount -a` attempts all declared mounts and reveals an error while the machine is still reachable.",
    "w": {
      "1": "The system does not recreate a deleted `fstab` with your mounts.",
      "2": "Formatting destroys data without validating the syntax.",
      "3": "Secure boot has nothing to do with whether the mount table is valid."
    }
  },
  {
    "id": "c-stor-q6",
    "t": "short",
    "d": 1,
    "s": [
      "c-stor-mount"
    ],
    "p": "Which file describes the permanent mounts of a Linux system? (full path)",
    "a": [
      "/etc/fstab"
    ],
    "e": "`/etc/fstab` lists devices, mount points, types and options applied at boot."
  },
  {
    "id": "c-stor-q7",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-mount"
    ],
    "p": "`df` shows 100% on `/var` but `du` only finds 40% worth of files. What is the most likely cause?",
    "o": [
      "A process still holds a large deleted file open",
      "The partition was encrypted live while the service was using it",
      "The `nodev` option reserves half of the space",
      "The kernel counts every log file twice"
    ],
    "e": "Space of a deleted file is only released when the last descriptor closes. `lsof +L1` helps find the process.",
    "w": {
      "1": "Volume encryption does not create this gap between the tools.",
      "2": "`nodev` reserves no space.",
      "3": "No such double counting exists."
    }
  },
  {
    "id": "c-stor-q8",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-luks"
    ],
    "p": "Which scenario does LUKS encryption protect against best?",
    "o": [
      "Theft of a powered-off computer or disk",
      "Ransomware running on the unlocked system",
      "A file deleted by its own owner",
      "Hardware failure of the disk holding the volume"
    ],
    "e": "With the volume closed, data stays unreadable without the passphrase. Once open, programs access the content in clear.",
    "w": {
      "1": "Ransomware sees the already decrypted files.",
      "2": "Encryption does not prevent an authorised deletion.",
      "3": "Encryption brings no redundancy."
    }
  },
  {
    "id": "c-stor-q9",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-luks"
    ],
    "p": "What happens if a LUKS header is destroyed with no backup?",
    "o": [
      "The data becomes unrecoverable",
      "The passphrase is enough to rebuild the header",
      "Only the last written file is lost",
      "The volume automatically reverts to clear text"
    ],
    "e": "The random volume key only exists in protected form in the header. The passphrase alone cannot recompute it.",
    "w": {
      "1": "The passphrase unlocks the stored key; it does not regenerate it.",
      "2": "Without the key no block can be decrypted.",
      "3": "The blocks stay encrypted on disk."
    }
  },
  {
    "id": "c-stor-q10",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-stor-luks"
    ],
    "p": "A LUKS volume can accept several different passphrases.",
    "v": true,
    "e": "Each key slot protects the same volume key; a passphrase can be added or removed without re-encrypting the data."
  },
  {
    "id": "c-stor-q11",
    "t": "multi",
    "d": 2,
    "s": [
      "c-stor-luks"
    ],
    "p": "Which precautions apply to a LUKS header backup? (several answers)",
    "o": [
      "Keep it somewhere other than the volume concerned",
      "Protect it like a secret item",
      "Publish it with the server documentation",
      "Regenerate it for every file added to the volume"
    ],
    "k": 2,
    "e": "The header recovers the volume, but combined with an old passphrase it gives access to the key again. It changes with key slots, not with files.",
    "w": {
      "2": "Publishing it would offer an offline attack target.",
      "3": "Adding files does not change the header."
    }
  },
  {
    "id": "c-stor-q12",
    "t": "short",
    "d": 1,
    "s": [
      "c-stor-luks"
    ],
    "p": "Which command-line tool creates and opens a LUKS volume?",
    "a": [
      "cryptsetup"
    ],
    "e": "`cryptsetup` drives dm-crypt and the LUKS format: `luksFormat`, `open`, `close`, `luksAddKey`, and so on."
  },
  {
    "id": "c-stor-q13",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-luks"
    ],
    "p": "What happens with `cryptsetup luksFormat` on a partition holding data?",
    "o": [
      "Existing data is no longer accessible",
      "Files are encrypted while keeping their content",
      "A clear-text rescue copy is placed in the `/root` directory",
      "The command refuses any non-empty partition"
    ],
    "e": "`luksFormat` initialises a new volume: previous content must be considered lost. Back up, then copy back.",
    "w": {
      "1": "In-place conversion needs a dedicated operation, not `luksFormat`.",
      "2": "No automatic copy is made.",
      "3": "The command asks for confirmation but accepts a partition that holds data."
    }
  },
  {
    "id": "c-stor-q14",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-lvm"
    ],
    "p": "In LVM, what is a logical volume carved from?",
    "o": [
      "A volume group",
      "A mount point",
      "Another logical volume",
      "A process table"
    ],
    "e": "Physical volumes are pooled into a volume group, the reserve from which logical volumes are created.",
    "w": {
      "1": "The mount point comes later, once the file system exists.",
      "2": "An LV is not normally the reserve for another.",
      "3": "Processes have nothing to do with LVM storage."
    }
  },
  {
    "id": "c-stor-q15",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-lvm"
    ],
    "p": "What does the `-r` option of `lvextend` do?",
    "o": [
      "It also resizes the file system",
      "It reboots the machine once the extension is finished",
      "It replicates the volume to a second server",
      "It shrinks the other volumes of the group"
    ],
    "e": "Without `-r`, the volume grows but the file system keeps its old size.",
    "w": {
      "1": "No reboot is triggered.",
      "2": "LVM does not replicate to another server with this option.",
      "3": "Other volumes are left untouched."
    }
  },
  {
    "id": "c-stor-q16",
    "t": "truefalse",
    "d": 1,
    "s": [
      "c-stor-lvm"
    ],
    "p": "An LVM snapshot stored on the same disk is enough to survive that disk failing.",
    "v": false,
    "e": "The snapshot depends on the origin volume and the same hardware: the failure takes both."
  },
  {
    "id": "c-stor-q17",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-lvm"
    ],
    "p": "What happens to a classic LVM snapshot whose reserved space is fully used?",
    "o": [
      "It becomes invalid and can no longer be used",
      "It grows without limit into the system disk",
      "It permanently blocks the origin volume",
      "It turns into a standalone full backup"
    ],
    "e": "When it can no longer record changed blocks, a classic snapshot is invalidated. Size and monitor it, or remove it after copying.",
    "w": {
      "1": "Automatic extension must be configured and stays bounded by the group.",
      "2": "The origin volume keeps working.",
      "3": "A snapshot stays dependent on its origin."
    }
  },
  {
    "id": "c-stor-q18",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-lvm"
    ],
    "p": "You want to copy an active database from a snapshot. Which precaution gives a consistent copy?",
    "o": [
      "Put the database in backup mode or use its export",
      "Create the snapshot during the write peak",
      "First remount the origin volume with the `noexec` option turned on",
      "Encrypt the snapshot before creating it"
    ],
    "e": "A snapshot freezes blocks, not in-memory transactions. The database mechanisms guarantee a restorable state.",
    "w": {
      "1": "A write peak increases the risk of an inconsistent state.",
      "2": "`noexec` has no effect on data consistency.",
      "3": "You cannot encrypt an object that does not exist yet."
    }
  },
  {
    "id": "c-stor-q19",
    "t": "multi",
    "d": 2,
    "s": [
      "c-stor-lvm"
    ],
    "p": "Which items belong to the LVM model? (several answers)",
    "o": [
      "Physical volume",
      "Volume group",
      "Logical volume",
      "Key slot",
      "Routing table"
    ],
    "k": 3,
    "e": "LVM relies on physical volumes, volume groups and logical volumes. Key slots belong to LUKS.",
    "w": {
      "3": "Key slots are part of the LUKS header.",
      "4": "The routing table is about networking."
    }
  },
  {
    "id": "c-stor-q20",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-backup"
    ],
    "p": "In a backup strategy, what does the RPO stand for?",
    "o": [
      "The maximum acceptable data loss",
      "The maximum service outage duration",
      "The yearly cost of storing the copies",
      "The number of disks the server needs"
    ],
    "e": "The RPO states how far back in time you may have to return; it drives backup frequency.",
    "w": {
      "1": "That is the definition of the RTO.",
      "2": "Cost results from the choices; it is not the RPO.",
      "3": "Hardware sizing is another question."
    }
  },
  {
    "id": "c-stor-q21",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-backup"
    ],
    "p": "A company backs up nightly at 2 a.m. The failure happens at 5 p.m. Which RPO does this setup still meet?",
    "o": [
      "24 hours",
      "1 hour",
      "4 hours",
      "8 hours"
    ],
    "e": "The loss can reach almost 24 hours depending on failure time; here 15 hours. Only a 24-hour RPO is met in every case.",
    "w": {
      "1": "15 hours of input are lost here, far beyond one hour.",
      "2": "A 15-hour loss exceeds 4 hours.",
      "3": "15 hours also exceeds 8 hours."
    }
  },
  {
    "id": "c-stor-q22",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-backup"
    ],
    "p": "What does the 3-2-1 rule require?",
    "o": [
      "Three copies, two media, one off site",
      "Three disks, two servers, one firewall",
      "Three passwords, two factors, one vault",
      "Three sites, two teams, one provider"
    ],
    "e": "Diversity of copies, media and places prevents a single event from destroying everything.",
    "w": {
      "1": "The rule is about data copies, not network architecture.",
      "2": "It does not describe an authentication policy.",
      "3": "It requires neither three sites nor a single provider."
    }
  },
  {
    "id": "c-stor-q23",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-backup"
    ],
    "p": "Which measure best protects the copies against ransomware that controls the server?",
    "o": [
      "A copy that this server can neither change nor delete",
      "A copy in a second directory of the same volume",
      "A RAID mirror between two disks in the machine",
      "A remote network share permanently mounted with write access"
    ],
    "e": "An offline or immutable copy escapes the attacker’s rights; the other three get encrypted along with the source.",
    "w": {
      "1": "The same volume suffers the same encryption.",
      "2": "The mirror immediately replicates the encrypted data.",
      "3": "A writable share is reached like a local disk."
    }
  },
  {
    "id": "c-stor-q24",
    "t": "truefalse",
    "d": 1,
    "s": [
      "c-stor-backup"
    ],
    "p": "A RAID mirror protects against accidentally deleting a file.",
    "v": false,
    "e": "The deletion is replicated to every disk of the mirror. RAID targets availability against hardware failure."
  },
  {
    "id": "c-stor-q25",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-backup"
    ],
    "p": "What is needed to restore an incremental chain?",
    "o": [
      "The full backup and every increment in order",
      "Only the latest available increment",
      "The last full backup together with any one of the increments",
      "Only the first full backup"
    ],
    "e": "Each increment only holds changes since the previous backup: a missing link breaks the chain.",
    "w": {
      "1": "The latest increment only holds the most recent changes.",
      "2": "Intermediate increments are essential.",
      "3": "All later changes would be lost."
    }
  },
  {
    "id": "c-stor-q26",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-backup"
    ],
    "p": "What is the main restore advantage of a differential backup?",
    "o": [
      "Two sets are enough: the full and the latest differential",
      "It takes less space than an incremental backup in every single case",
      "It makes the initial full backup unnecessary",
      "It automatically verifies file integrity"
    ],
    "e": "The differential accumulates changes since the full: a simpler restore, at the price of growing size.",
    "w": {
      "1": "It is generally larger than an increment.",
      "2": "It relies on the full backup.",
      "3": "No verification is implied."
    }
  },
  {
    "id": "c-stor-q27",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-backup"
    ],
    "p": "Why prefer the backup server to “pull” the data?",
    "o": [
      "The source server has no rights on the copies",
      "The transfer always becomes twice as fast",
      "Encrypting the data becomes unnecessary",
      "Restore trials can be dropped"
    ],
    "e": "Compromise of the source server does not give access to the repository. The backup server does become a target to protect strongly.",
    "w": {
      "1": "Transfer direction guarantees no speed gain.",
      "2": "Confidentiality of copies still has to be ensured.",
      "3": "Trials remain essential."
    }
  },
  {
    "id": "c-stor-q28",
    "t": "multi",
    "d": 2,
    "s": [
      "c-stor-backup"
    ],
    "p": "Which business information is needed before choosing a strategy? (several answers)",
    "o": [
      "The tolerable data loss",
      "The expected recovery time",
      "The make and model of the disks",
      "The users’ browser version"
    ],
    "k": 2,
    "e": "Tolerable loss (RPO) and recovery time (RTO) determine frequency, media and restore method.",
    "w": {
      "2": "Hardware comes after the recovery objectives.",
      "3": "Says nothing about acceptable loss or delay."
    }
  },
  {
    "id": "c-stor-q29",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-restore"
    ],
    "p": "How do you prove that a backup is usable?",
    "o": [
      "By restoring it and checking the result",
      "By checking that the file exists on disk",
      "By reading the scheduled job’s final message",
      "By comparing its size with yesterday’s"
    ],
    "e": "Only a checked restore shows that data is complete, readable and usable by the application.",
    "w": {
      "1": "A present file may be empty, truncated or undecryptable.",
      "2": "A reported success does not guarantee the content.",
      "3": "A stable size proves nothing about readability."
    }
  },
  {
    "id": "c-stor-q30",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-restore"
    ],
    "p": "Where should a restore trial be run?",
    "o": [
      "In an environment isolated from production",
      "Directly over the live data",
      "On the backup disk itself",
      "Directly on the personal computer of one of the users"
    ],
    "e": "Isolation avoids overwriting newer data or spreading a malicious file present in the copy.",
    "w": {
      "1": "You risk destroying newer valid data.",
      "2": "It would endanger the copy itself.",
      "3": "It would expose business data outside control."
    }
  },
  {
    "id": "c-stor-q31",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-restore"
    ],
    "p": "Does a matching SHA-256 hash prove the backup is complete?",
    "o": [
      "No: it only shows the archive has not changed",
      "Yes: it guarantees all data is present",
      "Yes: it replaces the restore trial",
      "No: a hash never detects corruption"
    ],
    "e": "The hash compares the archive with itself over time. A file omitted at creation stays missing without the hash noticing.",
    "w": {
      "1": "It knows nothing about what should have been included.",
      "2": "Integrity is not restorability.",
      "3": "It does detect alteration of the archive."
    }
  },
  {
    "id": "c-stor-q32",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-stor-restore"
    ],
    "p": "Alerting on the absence of a recent backup usefully complements alerting on failure.",
    "v": true,
    "e": "A job that no longer starts raises no error; only freshness monitoring reveals it."
  },
  {
    "id": "c-stor-q33",
    "t": "truefalse",
    "d": 3,
    "s": [
      "c-stor-restore"
    ],
    "p": "If an attacker can rewrite both the archive and the hash file, the SHA-256 check stays reliable.",
    "v": false,
    "e": "They simply recompute the hash. Store hashes out of their reach or use a signature."
  },
  {
    "id": "c-stor-q34",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-restore"
    ],
    "p": "A trial shows the restore takes 30 hours against an 8-hour RTO. What should be done?",
    "o": [
      "Change the method or have the business revise the target",
      "Simply write 8 hours in the report in order to stay compliant",
      "Stop the trials that reveal the gap",
      "Reduce the number of retained copies"
    ],
    "e": "The gap is a useful result: either speed up (other media, prioritised restore) or the business explicitly accepts a longer delay.",
    "w": {
      "1": "Declaring a false duration hides the risk.",
      "2": "No longer measuring does not shorten recovery.",
      "3": "Fewer copies do not speed restore and weaken the strategy."
    }
  },
  {
    "id": "c-stor-q35",
    "t": "multi",
    "d": 2,
    "s": [
      "c-stor-restore"
    ],
    "p": "What should a restore sheet contain? (several answers)",
    "o": [
      "Covered data and exclusions",
      "Steps to run and required keys",
      "Date and result of the last trial",
      "The administrator password in clear text",
      "The team’s browsing history"
    ],
    "k": 3,
    "e": "The sheet lets someone else restore. Secrets are referenced (vault, holder), never copied in clear.",
    "w": {
      "3": "A clear-text secret in a document becomes a weakness.",
      "4": "Nothing to do with recovery."
    }
  },
  {
    "id": "c-stor-q36",
    "t": "short",
    "d": 2,
    "s": [
      "c-stor-restore"
    ],
    "p": "Which acronym denotes the maximum acceptable time to restore service?",
    "a": [
      "RTO"
    ],
    "e": "The RTO (Recovery Time Objective) sets the targeted recovery delay; it is checked by timing a trial."
  },
  {
    "id": "c-stor-q37",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-mount",
      "c-stor-backup"
    ],
    "p": "A data disk is added and the server no longer boots normally. What should be checked first?",
    "o": [
      "The `/etc/fstab` entries identified by a `/dev` name",
      "The amount of RAM installed on the motherboard",
      "The protocol version used by the SSH service",
      "The content of the application web server logs"
    ],
    "e": "A new disk can shift `/dev/sdX` names: a mount identified that way then targets the wrong volume or fails at boot.",
    "w": {
      "1": "Adding a data disk does not change the RAM.",
      "2": "SSH plays no part in mounting volumes at boot.",
      "3": "The web server only starts after the mounts."
    }
  },
  {
    "id": "c-stor-q38",
    "t": "open",
    "d": 3,
    "s": [
      "c-stor-restore",
      "c-stor-backup"
    ],
    "p": "A colleague states: “We take hourly snapshots, backups are unnecessary.” Argue your reply.",
    "m": "Snapshots depend on the origin volume and hardware: disk failure, loss of the volume group, fire or an attacker with admin rights destroy them with the data. They help roll back quickly, but separate copies are needed, one offline or immutable, plus restore trials.",
    "c": [
      "Explains the dependency on the same hardware",
      "Gives at least one scenario destroying both",
      "Proposes separate copies and trials"
    ],
    "e": "A snapshot is a consistency and quick rollback tool, not an independent copy."
  },
  {
    "id": "c-stor-q39",
    "t": "open",
    "d": 2,
    "s": [
      "c-stor-luks"
    ],
    "p": "Explain to a manager why “the disk is encrypted” is not enough to protect a running server.",
    "m": "Encryption protects data when the volume is closed, for example after theft. On a running server the volume is open: applications, administrators and attackers with rights read clear data. Access control, patching, monitoring and backups are also needed.",
    "c": [
      "Distinguishes closed and open volume",
      "Names a risk not covered",
      "Proposes complementary measures"
    ],
    "e": "Each measure answers a precise threat; at-rest encryption targets loss or theft of the medium."
  },
  {
    "id": "c-stor-q40",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-restore"
    ],
    "p": "The backup is encrypted. Which risk should be addressed first?",
    "o": [
      "Losing the key would make the copies useless",
      "The copies would become visible on the Internet",
      "Encryption would prevent any scheduling",
      "Restored files would stay read-only"
    ],
    "e": "The key must be kept outside the backed-up system, reachable during a disaster, and its use tested in trials.",
    "w": {
      "1": "Encryption does not publish the copies.",
      "2": "A scheduled job can perfectly well encrypt.",
      "3": "Encryption does not change restored file permissions."
    }
  }
];
