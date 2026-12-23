// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "c-linux-disques-sauvegardes",
  questions: {
    "c-stor-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "`lsblk -f` shows the block device tree with file system type, label, UUID and mount point.",
      "whyWrong": {
        "a": "`du` measures the size used by directories, not the disk layout.",
        "c": "`ps` lists running processes.",
        "d": "`free` describes RAM and swap."
      }
    },
    "c-stor-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Disk detection order can change after an addition or reboot; the UUID is attached to the file system itself.",
      "whyWrong": {
        "c": "An identifier encrypts nothing.",
        "b": "How the volume is named does not change performance.",
        "d": "`/dev` names are accepted, only less reliable."
      }
    },
    "c-stor-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "With `nosuid`, a SUID binary dropped on the partition does not grant its owner’s privileges.",
      "whyWrong": {
        "a": "`noexec` blocks direct execution, it does not specifically handle SUID.",
        "c": "`nodev` neutralises device files.",
        "b": "`noatime` avoids updating access time: a performance setting."
      }
    },
    "c-stor-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "An interpreter located elsewhere can read and run the script (`sh /tmp/x.sh`). The option hinders an attacker without being a complete control."
    },
    "c-stor-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "`mount -a` attempts all declared mounts and reveals an error while the machine is still reachable.",
      "whyWrong": {
        "b": "The system does not recreate a deleted `fstab` with your mounts.",
        "d": "Formatting destroys data without validating the syntax.",
        "a": "Secure boot has nothing to do with whether the mount table is valid."
      }
    },
    "c-stor-q6": {
      "type": "short",
      "accepted": [
        "/etc/fstab"
      ],
      "explanation": "`/etc/fstab` lists devices, mount points, types and options applied at boot."
    },
    "c-stor-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "Space of a deleted file is only released when the last descriptor closes. `lsof +L1` helps find the process.",
      "whyWrong": {
        "d": "Volume encryption does not create this gap between the tools.",
        "b": "`nodev` reserves no space.",
        "a": "No such double counting exists."
      }
    },
    "c-stor-q8": {
      "type": "single",
      "correct": "a",
      "explanation": "With the volume closed, data stays unreadable without the passphrase. Once open, programs access the content in clear.",
      "whyWrong": {
        "c": "Ransomware sees the already decrypted files.",
        "b": "Encryption does not prevent an authorised deletion.",
        "d": "Encryption brings no redundancy."
      }
    },
    "c-stor-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "The random volume key only exists in protected form in the header. The passphrase alone cannot recompute it.",
      "whyWrong": {
        "a": "The passphrase unlocks the stored key; it does not regenerate it.",
        "c": "Without the key no block can be decrypted.",
        "d": "The blocks stay encrypted on disk."
      }
    },
    "c-stor-q10": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Each key slot protects the same volume key; a passphrase can be added or removed without re-encrypting the data."
    },
    "c-stor-q11": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "The header recovers the volume, but combined with an old passphrase it gives access to the key again. It changes with key slots, not with files.",
      "whyWrong": {
        "b": "Publishing it would offer an offline attack target.",
        "a": "Adding files does not change the header."
      }
    },
    "c-stor-q12": {
      "type": "short",
      "accepted": [
        "cryptsetup"
      ],
      "explanation": "`cryptsetup` drives dm-crypt and the LUKS format: `luksFormat`, `open`, `close`, `luksAddKey`, and so on."
    },
    "c-stor-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "`luksFormat` initialises a new volume: previous content must be considered lost. Back up, then copy back.",
      "whyWrong": {
        "a": "In-place conversion needs a dedicated operation, not `luksFormat`.",
        "c": "No automatic copy is made.",
        "b": "The command asks for confirmation but accepts a partition that holds data."
      }
    },
    "c-stor-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "Physical volumes are pooled into a volume group, the reserve from which logical volumes are created.",
      "whyWrong": {
        "c": "The mount point comes later, once the file system exists.",
        "a": "An LV is not normally the reserve for another.",
        "d": "Processes have nothing to do with LVM storage."
      }
    },
    "c-stor-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "Without `-r`, the volume grows but the file system keeps its old size.",
      "whyWrong": {
        "a": "No reboot is triggered.",
        "d": "LVM does not replicate to another server with this option.",
        "b": "Other volumes are left untouched."
      }
    },
    "c-stor-q16": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The snapshot depends on the origin volume and the same hardware: the failure takes both."
    },
    "c-stor-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "When it can no longer record changed blocks, a classic snapshot is invalidated. Size and monitor it, or remove it after copying.",
      "whyWrong": {
        "c": "Automatic extension must be configured and stays bounded by the group.",
        "b": "The origin volume keeps working.",
        "d": "A snapshot stays dependent on its origin."
      }
    },
    "c-stor-q18": {
      "type": "single",
      "correct": "d",
      "explanation": "A snapshot freezes blocks, not in-memory transactions. The database mechanisms guarantee a restorable state.",
      "whyWrong": {
        "c": "A write peak increases the risk of an inconsistent state.",
        "b": "`noexec` has no effect on data consistency.",
        "a": "You cannot encrypt an object that does not exist yet."
      }
    },
    "c-stor-q19": {
      "type": "multi",
      "correct": [
        "b",
        "d",
        "e"
      ],
      "explanation": "LVM relies on physical volumes, volume groups and logical volumes. Key slots belong to LUKS.",
      "whyWrong": {
        "c": "Key slots are part of the LUKS header.",
        "a": "The routing table is about networking."
      }
    },
    "c-stor-q20": {
      "type": "single",
      "correct": "c",
      "explanation": "The RPO states how far back in time you may have to return; it drives backup frequency.",
      "whyWrong": {
        "d": "That is the definition of the RTO.",
        "a": "Cost results from the choices; it is not the RPO.",
        "b": "Hardware sizing is another question."
      }
    },
    "c-stor-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "The loss can reach almost 24 hours depending on failure time; here 15 hours. Only a 24-hour RPO is met in every case.",
      "whyWrong": {
        "b": "15 hours of input are lost here, far beyond one hour.",
        "c": "A 15-hour loss exceeds 4 hours.",
        "d": "15 hours also exceeds 8 hours."
      }
    },
    "c-stor-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "Diversity of copies, media and places prevents a single event from destroying everything.",
      "whyWrong": {
        "d": "The rule is about data copies, not network architecture.",
        "a": "It does not describe an authentication policy.",
        "c": "It requires neither three sites nor a single provider."
      }
    },
    "c-stor-q23": {
      "type": "single",
      "correct": "d",
      "explanation": "An offline or immutable copy escapes the attacker’s rights; the other three get encrypted along with the source.",
      "whyWrong": {
        "b": "The same volume suffers the same encryption.",
        "c": "The mirror immediately replicates the encrypted data.",
        "a": "A writable share is reached like a local disk."
      }
    },
    "c-stor-q24": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The deletion is replicated to every disk of the mirror. RAID targets availability against hardware failure."
    },
    "c-stor-q25": {
      "type": "single",
      "correct": "a",
      "explanation": "Each increment only holds changes since the previous backup: a missing link breaks the chain.",
      "whyWrong": {
        "d": "The latest increment only holds the most recent changes.",
        "b": "Intermediate increments are essential.",
        "c": "All later changes would be lost."
      }
    },
    "c-stor-q26": {
      "type": "single",
      "correct": "c",
      "explanation": "The differential accumulates changes since the full: a simpler restore, at the price of growing size.",
      "whyWrong": {
        "a": "It is generally larger than an increment.",
        "d": "It relies on the full backup.",
        "b": "No verification is implied."
      }
    },
    "c-stor-q27": {
      "type": "single",
      "correct": "b",
      "explanation": "Compromise of the source server does not give access to the repository. The backup server does become a target to protect strongly.",
      "whyWrong": {
        "a": "Transfer direction guarantees no speed gain.",
        "c": "Confidentiality of copies still has to be ensured.",
        "d": "Trials remain essential."
      }
    },
    "c-stor-q28": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Tolerable loss (RPO) and recovery time (RTO) determine frequency, media and restore method.",
      "whyWrong": {
        "a": "Hardware comes after the recovery objectives.",
        "d": "Says nothing about acceptable loss or delay."
      }
    },
    "c-stor-q29": {
      "type": "single",
      "correct": "d",
      "explanation": "Only a checked restore shows that data is complete, readable and usable by the application.",
      "whyWrong": {
        "b": "A present file may be empty, truncated or undecryptable.",
        "c": "A reported success does not guarantee the content.",
        "a": "A stable size proves nothing about readability."
      }
    },
    "c-stor-q30": {
      "type": "single",
      "correct": "c",
      "explanation": "Isolation avoids overwriting newer data or spreading a malicious file present in the copy.",
      "whyWrong": {
        "d": "You risk destroying newer valid data.",
        "b": "It would endanger the copy itself.",
        "a": "It would expose business data outside control."
      }
    },
    "c-stor-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "The hash compares the archive with itself over time. A file omitted at creation stays missing without the hash noticing.",
      "whyWrong": {
        "d": "It knows nothing about what should have been included.",
        "c": "Integrity is not restorability.",
        "b": "It does detect alteration of the archive."
      }
    },
    "c-stor-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A job that no longer starts raises no error; only freshness monitoring reveals it."
    },
    "c-stor-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "They simply recompute the hash. Store hashes out of their reach or use a signature."
    },
    "c-stor-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "The gap is a useful result: either speed up (other media, prioritised restore) or the business explicitly accepts a longer delay.",
      "whyWrong": {
        "b": "Declaring a false duration hides the risk.",
        "c": "No longer measuring does not shorten recovery.",
        "a": "Fewer copies do not speed restore and weaken the strategy."
      }
    },
    "c-stor-q35": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "The sheet lets someone else restore. Secrets are referenced (vault, holder), never copied in clear.",
      "whyWrong": {
        "e": "A clear-text secret in a document becomes a weakness.",
        "c": "Nothing to do with recovery."
      }
    },
    "c-stor-q36": {
      "type": "short",
      "accepted": [
        "RTO"
      ],
      "explanation": "The RTO (Recovery Time Objective) sets the targeted recovery delay; it is checked by timing a trial."
    },
    "c-stor-q37": {
      "type": "single",
      "correct": "b",
      "explanation": "A new disk can shift `/dev/sdX` names: a mount identified that way then targets the wrong volume or fails at boot.",
      "whyWrong": {
        "c": "Adding a data disk does not change the RAM.",
        "a": "SSH plays no part in mounting volumes at boot.",
        "d": "The web server only starts after the mounts."
      }
    },
    "c-stor-q38": {
      "type": "open",
      "model": "Snapshots depend on the origin volume and hardware: disk failure, loss of the volume group, fire or an attacker with admin rights destroy them with the data. They help roll back quickly, but separate copies are needed, one offline or immutable, plus restore trials.",
      "criteria": [
        "Explains the dependency on the same hardware",
        "Gives at least one scenario destroying both",
        "Proposes separate copies and trials"
      ],
      "explanation": "A snapshot is a consistency and quick rollback tool, not an independent copy."
    },
    "c-stor-q39": {
      "type": "open",
      "model": "Encryption protects data when the volume is closed, for example after theft. On a running server the volume is open: applications, administrators and attackers with rights read clear data. Access control, patching, monitoring and backups are also needed.",
      "criteria": [
        "Distinguishes closed and open volume",
        "Names a risk not covered",
        "Proposes complementary measures"
      ],
      "explanation": "Each measure answers a precise threat; at-rest encryption targets loss or theft of the medium."
    },
    "c-stor-q40": {
      "type": "single",
      "correct": "a",
      "explanation": "The key must be kept outside the backed-up system, reachable during a disaster, and its use tested in trials.",
      "whyWrong": {
        "c": "Encryption does not publish the copies.",
        "b": "A scheduled job can perfectly well encrypt.",
        "d": "Encryption does not change restored file permissions."
      }
    }
  },
};
