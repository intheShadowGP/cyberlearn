import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "backup-restore-lab",
  "questions": {
    "brl-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "B dates from Wednesday 02:00, it is immutable and protected by a dedicated key. Since the compromise dates from Monday, its data must still be checked before going back into service.",
      "whyWrong": {
        "a": "Reliable, but it loses almost six days against less than two for B.",
        "b": "It is encrypted.",
        "d": "The snapshots were deleted."
      }
    },
    "brl-q2": {
      "type": "truefalse",
      "correct": false,
      "explanation": "B dates from Wednesday 02:00 and detection from Thursday 07:00: 29 hours of data are missing, more than the 24 targeted."
    },
    "brl-q3": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "The download alone (11 h 20) exceeds the 8-hour RTO, and the decryption key stored on the encrypted NAS may be lost with it.",
      "whyWrong": {
        "c": "The log says ok.",
        "d": "Copy B is immutable for 30 days."
      }
    },
    "brl-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "Without containment and access rotation, the attacker is still present and can encrypt the restored data again. Rebuild on a clean base and preserve evidence.",
      "whyWrong": {
        "a": "Payment guarantees nothing and funds the attack.",
        "c": "Evidence is destroyed and data is restored into a compromised environment.",
        "d": "They may serve as evidence or for later decryption."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "What you needed to see"
    },
    {
      "t": "list",
      "items": [
        "Selected restore point: copy B, checked before going back into service.",
        "RPO missed by 5 hours and RTO threatened by bandwidth: the objectives were not achievable with this setup.",
        "The backup key needs its own offline copy."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Takeaways",
      "text": "A backup is judged by a timed restore, with a copy the everyday admin account can neither modify nor delete."
    }
  ]
};
