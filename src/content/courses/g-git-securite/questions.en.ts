// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "g-git-q1",
    "prompt": "What is a Git commit?",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An automated test run on every push"
      },
      {
        "id": "b",
        "text": "A snapshot of the project linked to its parents"
      },
      {
        "id": "c",
        "text": "An access right granted to a collaborator"
      },
      {
        "id": "d",
        "text": "A full copy of the production server"
      }
    ]
  },
  {
    "id": "g-git-q2",
    "prompt": "Which command shows what the next commit will contain?",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`git branch --list`"
      },
      {
        "id": "b",
        "text": "`git clone --depth 1`"
      },
      {
        "id": "c",
        "text": "`git log --oneline`"
      },
      {
        "id": "d",
        "text": "`git diff --staged`"
      }
    ]
  },
  {
    "id": "g-git-q3",
    "prompt": "The author name written in a commit proves who really wrote it.",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-git-q4",
    "prompt": "What does a branch designate in Git?",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A movable label pointing to a commit"
      },
      {
        "id": "b",
        "text": "A remote standby server"
      },
      {
        "id": "c",
        "text": "A physical copy of all the project files"
      },
      {
        "id": "d",
        "text": "A file listing exclusions"
      }
    ]
  },
  {
    "id": "g-git-q5",
    "prompt": "Why does rewriting an old commit change the following identifiers?",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Today’s date is added everywhere"
      },
      {
        "id": "b",
        "text": "The server assigns new numbers"
      },
      {
        "id": "c",
        "text": "Each hash includes the parent’s hash"
      },
      {
        "id": "d",
        "text": "Git numbers commits one after another"
      }
    ]
  },
  {
    "id": "g-git-q6",
    "prompt": "Which Git command shows the commit history? (two words)",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "g-git-q7",
    "prompt": "What should be done first after publishing an access token?",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Rename the file containing it"
      },
      {
        "id": "b",
        "text": "Revoke it and issue a new one"
      },
      {
        "id": "c",
        "text": "Simply delete it in a new commit"
      },
      {
        "id": "d",
        "text": "Add that file to `.gitignore`"
      }
    ]
  },
  {
    "id": "g-git-q8",
    "prompt": "Adding an already tracked file to `.gitignore` removes it from history.",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "g-git-q9",
    "prompt": "Where should a program read a database password?",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "From the last commit message"
      },
      {
        "id": "b",
        "text": "From the active branch name"
      },
      {
        "id": "c",
        "text": "From the environment or a vault"
      },
      {
        "id": "d",
        "text": "From a constant in the source code"
      }
    ]
  },
  {
    "id": "g-git-q10",
    "prompt": "What limitation do secret-scanning tools have?",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "An ordinary password can slip past them"
      },
      {
        "id": "b",
        "text": "They replace the project’s tests"
      },
      {
        "id": "c",
        "text": "They delete the code they scan"
      },
      {
        "id": "d",
        "text": "They require publishing the whole repository"
      }
    ]
  },
  {
    "id": "g-git-q11",
    "prompt": "What should a versioned example configuration file contain?",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A copy of the production `.env` file"
      },
      {
        "id": "b",
        "text": "The real values of the test environment"
      },
      {
        "id": "c",
        "text": "The encrypted passwords of each member"
      },
      {
        "id": "d",
        "text": "Variable names and dummy values"
      }
    ]
  },
  {
    "id": "g-git-q12",
    "prompt": "Which habits reduce the risk of recording a secret? (several answers)",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Read the staged changes"
      },
      {
        "id": "b",
        "text": "Add everything without looking"
      },
      {
        "id": "c",
        "text": "Disable scanning to go faster"
      },
      {
        "id": "d",
        "text": "Add files by name"
      }
    ]
  },
  {
    "id": "g-git-q13",
    "prompt": "Rewriting history is enough to guarantee a published secret no longer exists anywhere.",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "g-git-q14",
    "prompt": "Why require approval before merging into the main branch?",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To delete old branches"
      },
      {
        "id": "b",
        "text": "To speed up the site build"
      },
      {
        "id": "c",
        "text": "So another person sees the change"
      },
      {
        "id": "d",
        "text": "To reduce the total size of the remote repository"
      }
    ]
  },
  {
    "id": "g-git-q15",
    "prompt": "What risk does a force push on a shared branch pose?",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Automatically publishing secrets"
      },
      {
        "id": "b",
        "text": "Encrypting the repository with no passphrase"
      },
      {
        "id": "c",
        "text": "Permanently locking accounts"
      },
      {
        "id": "d",
        "text": "Making other people’s commits disappear"
      }
    ]
  },
  {
    "id": "g-git-q16",
    "prompt": "Requiring re-review after new commits prevents adding code after approval.",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-git-q17",
    "prompt": "Which rules usefully protect a deployed branch? (several answers)",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Passing tests before merge"
      },
      {
        "id": "b",
        "text": "Unreviewed evening merges"
      },
      {
        "id": "c",
        "text": "No force push"
      },
      {
        "id": "d",
        "text": "Mandatory merge request"
      },
      {
        "id": "e",
        "text": "Direct write for everyone"
      }
    ]
  },
  {
    "id": "g-git-q18",
    "prompt": "An urgent fix must ship in the middle of the night and nobody can review. What is the soundest approach?",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Permanently disable branch rules"
      },
      {
        "id": "b",
        "text": "A recorded exception, then review as soon as possible"
      },
      {
        "id": "c",
        "text": "Rewrite history to erase the action"
      },
      {
        "id": "d",
        "text": "Share the single administrator account with the whole team"
      }
    ]
  },
  {
    "id": "g-git-q19",
    "prompt": "Which `git push` option replaces the remote history? (with dashes)",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "g-git-q20",
    "prompt": "Which question belongs to a security-oriented review?",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Who is allowed to perform this action?"
      },
      {
        "id": "b",
        "text": "Does the file fit on one screen?"
      },
      {
        "id": "c",
        "text": "Are all the braces nicely aligned?"
      },
      {
        "id": "d",
        "text": "Is the variable name pretty?"
      }
    ]
  },
  {
    "id": "g-git-q21",
    "prompt": "Why prefer small merge requests?",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "They actually get read and understood"
      },
      {
        "id": "b",
        "text": "They erase old history"
      },
      {
        "id": "c",
        "text": "They let people bypass the branch rules"
      },
      {
        "id": "d",
        "text": "They never need tests"
      }
    ]
  },
  {
    "id": "g-git-q22",
    "prompt": "Which file in a merge request deserves particular attention?",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A fix in the licence file"
      },
      {
        "id": "b",
        "text": "A typo fixed in the guide"
      },
      {
        "id": "c",
        "text": "The build pipeline definition"
      },
      {
        "id": "d",
        "text": "An image added to the documentation"
      }
    ]
  },
  {
    "id": "g-git-q23",
    "prompt": "A route takes an identifier from the URL and returns the matching invoice. Which omission should be flagged?",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No pagination of the results"
      },
      {
        "id": "b",
        "text": "No ownership check"
      },
      {
        "id": "c",
        "text": "No comment above it"
      },
      {
        "id": "d",
        "text": "No caching of the result"
      }
    ]
  },
  {
    "id": "g-git-q24",
    "prompt": "Passing automated tests completely replace human review.",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "g-git-q25",
    "prompt": "What should be checked for a new dependency? (several answers)",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Its position in popularity rankings only"
      },
      {
        "id": "b",
        "text": "Its exact name and origin"
      },
      {
        "id": "c",
        "text": "Its maintenance and advisories"
      },
      {
        "id": "d",
        "text": "The number of letters in its name"
      },
      {
        "id": "e",
        "text": "Its real usefulness"
      }
    ]
  },
  {
    "id": "g-git-q26",
    "prompt": "Which measure best protects a contributor account?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "A very large repository"
      },
      {
        "id": "b",
        "text": "A token with no expiry date"
      },
      {
        "id": "c",
        "text": "A team-shared password"
      },
      {
        "id": "d",
        "text": "Multi-factor authentication"
      }
    ]
  },
  {
    "id": "g-git-q27",
    "prompt": "Which setting suits a token used by a publishing script?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The account’s main password"
      },
      {
        "id": "b",
        "text": "A value written into the script"
      },
      {
        "id": "c",
        "text": "Narrow scope and expiry"
      },
      {
        "id": "d",
        "text": "All rights on all repositories"
      }
    ]
  },
  {
    "id": "g-git-q28",
    "prompt": "Why not give deployment secrets to CI runs of an external contribution?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The proposed code could exfiltrate them"
      },
      {
        "id": "b",
        "text": "The project licence always forbids it"
      },
      {
        "id": "c",
        "text": "The build would become too slow"
      },
      {
        "id": "d",
        "text": "The tests could no longer be displayed"
      }
    ]
  },
  {
    "id": "g-git-q29",
    "prompt": "A third-party version tag can be redirected to other content without your repository changing.",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-git-q30",
    "prompt": "What should happen to the access of someone leaving the project?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Hand it over to their replacement"
      },
      {
        "id": "b",
        "text": "Keep it in case they return"
      },
      {
        "id": "c",
        "text": "Make it public to the team"
      },
      {
        "id": "d",
        "text": "Remove it and revoke their tokens"
      }
    ]
  },
  {
    "id": "g-git-q31",
    "prompt": "Which acronym names the automation that builds and tests code on each change?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "g-git-q32",
    "prompt": "A colleague pushed a password and removed it a minute later. Explain what to do.",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "g-git-q33",
    "prompt": "Describe how to organise review so it stays a real control rather than a formality.",
    "skills": [
      "g-git-review",
      "g-git-branch"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "g-git-q34",
    "prompt": "Which command undoes an already shared change without rewriting history?",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`git reset --hard`"
      },
      {
        "id": "b",
        "text": "`git revert`"
      },
      {
        "id": "c",
        "text": "`git push --force`"
      },
      {
        "id": "d",
        "text": "`git branch -D`"
      }
    ]
  },
  {
    "id": "g-git-q35",
    "prompt": "What should a commit message explain first?",
    "skills": [
      "g-git-history",
      "g-git-review"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The time spent writing it"
      },
      {
        "id": "b",
        "text": "Every single character changed"
      },
      {
        "id": "c",
        "text": "The reason for the change"
      },
      {
        "id": "d",
        "text": "The model of computer used"
      }
    ]
  },
  {
    "id": "g-git-q36",
    "prompt": "Why prefer short-lived branches?",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "They hide their real author"
      },
      {
        "id": "b",
        "text": "They bypass required tests"
      },
      {
        "id": "c",
        "text": "They no longer need to be reviewed at all"
      },
      {
        "id": "d",
        "text": "They diverge less from the main branch"
      }
    ]
  },
  {
    "id": "g-git-q37",
    "prompt": "Resolving a conflict can introduce a mistake and deserves review.",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-git-q38",
    "prompt": "Developing directly on the deployed branch is the safest way to work as a team.",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "g-git-q39",
    "prompt": "What does signing a commit bring?",
    "skills": [
      "g-git-access",
      "g-git-history"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Proof that a given key vouched for it"
      },
      {
        "id": "b",
        "text": "A guarantee the code is flawless"
      },
      {
        "id": "c",
        "text": "Removal of the secrets it contains"
      },
      {
        "id": "d",
        "text": "Encryption of the whole repository"
      }
    ]
  },
  {
    "id": "g-git-q40",
    "prompt": "Which file lists the paths Git should not track?",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "g-git-q41",
    "prompt": "How should a third-party action be referenced so it cannot change unnoticed?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "By its major version number"
      },
      {
        "id": "b",
        "text": "By the full commit identifier"
      },
      {
        "id": "c",
        "text": "By its main branch name"
      },
      {
        "id": "d",
        "text": "By a “latest” tag"
      }
    ]
  }
];
