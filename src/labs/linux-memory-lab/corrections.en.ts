import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "linux-memory-lab",
  "questions": {
    "lmem-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "The name imitates a kernel thread, but lineage and the shared-memory path give it away.",
      "whyWrong": {
        "a": "Real kernel threads have this name format too.",
        "b": "The process number says nothing about its nature.",
        "c": "It has in fact the same user as nginx."
      }
    },
    "lmem-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "The chain nginx then shell then executable, under the web user, points to the web application or service.",
      "whyWrong": {
        "b": "Nothing ties the chain to sshd and the uid is not 0.",
        "c": "Nothing shows a module.",
        "d": "No artefact suggests it."
      }
    },
    "lmem-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "While the process lives, the content stays accessible through `/proc/<pid>/exe` and present in memory."
    },
    "lmem-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Killing it would lose the deleted binary: preserve it first, after network isolation if needed.",
      "whyWrong": {
        "d": "Memory and /dev/shm would be lost.",
        "a": "That removes evidence before collecting it.",
        "b": "Updating modifies the system under analysis."
      }
    },
    "lmem-q5": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "The remote address and the shape of the persistence are specific to this incident.",
      "whyWrong": {
        "b": "This service is normal.",
        "c": "This is expected of a web server."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "What to see"
    },
    {
      "t": "list",
      "items": [
        "Fake kernel thread started by a shell spawned from nginx.",
        "Deleted binary in `/dev/shm`, still recoverable.",
        "Outbound connection and persistence through the web account’s crontab."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Next",
      "text": "Isolate, preserve, then look for the application vulnerability; rebuild from a clean source rather than cleaning by hand."
    }
  ]
};
