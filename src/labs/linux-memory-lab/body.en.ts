import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "linux-memory-lab",
  "hints": [
    "A kernel thread has PID 2 as parent and no executable on disk.",
    "Walk up the parent chain from the suspicious process."
  ],
  "questions": [
    {
      "id": "lmem-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "j-mem-volatility"
      ],
      "prompt": "What shows that `kworker/u8` (PID 2214) is not a kernel thread?",
      "options": [
        {
          "id": "a",
          "text": "Its name contains a slash followed by a digit"
        },
        {
          "id": "b",
          "text": "Its identifier is higher than that of sshd"
        },
        {
          "id": "c",
          "text": "Its user differs from that of nginx"
        },
        {
          "id": "d",
          "text": "Its parent is a shell and it has an executable in /dev/shm"
        }
      ]
    },
    {
      "id": "lmem-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "j-artefacts-linux"
      ],
      "prompt": "What is the most likely entry point?",
      "options": [
        {
          "id": "a",
          "text": "The application served by nginx"
        },
        {
          "id": "b",
          "text": "An SSH login with the root account"
        },
        {
          "id": "c",
          "text": "A module loaded into the kernel"
        },
        {
          "id": "d",
          "text": "A USB stick plugged into the server"
        }
      ]
    },
    {
      "id": "lmem-q3",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "j-integrite-linux"
      ],
      "prompt": "The executable marked “deleted” is permanently unrecoverable while the process is running."
    },
    {
      "id": "lmem-q4",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "j-chronologie"
      ],
      "prompt": "Which action must come before killing the process?",
      "options": [
        {
          "id": "a",
          "text": "Delete the scheduled task and the folder"
        },
        {
          "id": "b",
          "text": "Update all system packages"
        },
        {
          "id": "c",
          "text": "Copy the executable and compute its hash"
        },
        {
          "id": "d",
          "text": "Reboot the server to start cleanly"
        }
      ]
    },
    {
      "id": "lmem-q5",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "j-artefacts-linux"
      ],
      "prompt": "Which indicators to search for on other servers?",
      "options": [
        {
          "id": "a",
          "text": "A crontab that downloads then runs a script"
        },
        {
          "id": "b",
          "text": "The presence of the sshd process"
        },
        {
          "id": "c",
          "text": "Port 443 listening"
        },
        {
          "id": "d",
          "text": "The address 203.0.113.66"
        }
      ]
    }
  ]
};
