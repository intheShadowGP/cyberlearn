// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "g-git-securite",
  questions: {
    "g-git-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "Each commit records a state, an author, a message and the link to the previous state.",
      "whyWrong": {
        "d": "Git does not back up the server.",
        "c": "Rights are managed by the platform.",
        "a": "Tests belong to continuous integration."
      }
    },
    "g-git-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "The `--staged` option compares the staging area with the last commit.",
      "whyWrong": {
        "c": "It lists the past, not the next commit.",
        "a": "It lists branches.",
        "b": "It copies a remote repository."
      }
    },
    "g-git-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The field is freely configurable; a verified signature or platform logs are needed."
    },
    "g-git-q4": {
      "type": "single",
      "correct": "a",
      "explanation": "Creating a branch is instant: only a reference is added. The branch moves forward by itself at each new commit.",
      "whyWrong": {
        "c": "Files are not duplicated.",
        "b": "A branch is not a machine.",
        "d": "That is what `.gitignore` does."
      }
    },
    "g-git-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "The identifier depends on content and parents: the change propagates to all descendants.",
      "whyWrong": {
        "d": "Identifiers are hashes, not numbers.",
        "a": "Today’s date does not enter already recorded commits.",
        "b": "Identifiers are computed locally."
      }
    },
    "g-git-q6": {
      "type": "short",
      "accepted": [
        "git log"
      ],
      "explanation": "`git log` lists commits; `--oneline` summarises them and `-p` shows the changes."
    },
    "g-git-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "As long as the token is valid, every copy of the history lets someone use it.",
      "whyWrong": {
        "c": "It stays readable in history.",
        "a": "Past content is unchanged.",
        "d": "This has no effect on a tracked file."
      }
    },
    "g-git-q8": {
      "type": "truefalse",
      "correct": false,
      "explanation": "`.gitignore` only concerns untracked files and changes no past commit."
    },
    "g-git-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "The secret stays out of the repository and can be changed without editing code.",
      "whyWrong": {
        "d": "It would be recorded in history.",
        "a": "Messages are kept and visible.",
        "b": "Branch names are visible in the repository."
      }
    },
    "g-git-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "They mostly recognise known formats or very random strings. A secret with no particular pattern must therefore be watched for in other ways.",
      "whyWrong": {
        "c": "They report without destroying.",
        "d": "Scanning can stay local or private.",
        "b": "They do not test behaviour."
      }
    },
    "g-git-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "It documents what must be provided without disclosing any value.",
      "whyWrong": {
        "b": "Even a test can give access to data.",
        "c": "Encrypted secrets are still exposed secrets.",
        "a": "That would publish production."
      }
    },
    "g-git-q12": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "Seeing exactly what goes out avoids shipping a forgotten file.",
      "whyWrong": {
        "b": "That is how a `.env` gets published.",
        "c": "That removes a useful safeguard."
      }
    },
    "g-git-q13": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Clones, forks, caches or logs may keep a copy. Only replacing the secret really ends the risk."
    },
    "g-git-q14": {
      "type": "single",
      "correct": "c",
      "explanation": "A second pair of eyes catches mistakes and stops one person slipping in an unnoticed change.",
      "whyWrong": {
        "d": "Review does not shrink the repository.",
        "b": "The build is not sped up.",
        "a": "Branch cleanup is something else."
      }
    },
    "g-git-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "Remote history is replaced by yours: whatever is not in it is no longer referenced.",
      "whyWrong": {
        "b": "Git does not encrypt this way.",
        "a": "A force push publishes nothing extra by itself.",
        "c": "Accounts are not affected."
      }
    },
    "g-git-q16": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Without this rule the approval applies to a version that is no longer the merged one."
    },
    "g-git-q17": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "These three rules force a controlled path and preserve history.",
      "whyWrong": {
        "e": "It cancels all protection.",
        "b": "The time of day does not waive review."
      }
    },
    "g-git-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Emergencies are planned for: keep the trace and catch up on the control afterwards.",
      "whyWrong": {
        "a": "Protection would be gone afterwards.",
        "d": "All attribution would be lost.",
        "c": "Erasing traces makes it worse."
      }
    },
    "g-git-q19": {
      "type": "short",
      "accepted": [
        "--force",
        "-f"
      ],
      "explanation": "`git push --force` overwrites the remote reference; forbid it on protected branches."
    },
    "g-git-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Missing authorisation is a common flaw that tools detect poorly.",
      "whyWrong": {
        "c": "That is automatic formatting.",
        "d": "That is a style preference.",
        "b": "Length is not a security criterion."
      }
    },
    "g-git-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "A reviewer’s attention drops quickly with volume. Large changes end up approved without having been understood.",
      "whyWrong": {
        "d": "A small change can break a lot.",
        "c": "Rules apply just the same.",
        "b": "History is kept."
      }
    },
    "g-git-q22": {
      "type": "single",
      "correct": "c",
      "explanation": "That file drives code executed with rights and sometimes secrets.",
      "whyWrong": {
        "a": "It executes nothing.",
        "d": "The risk is low compared with a pipeline.",
        "b": "Nothing is executed from it."
      }
    },
    "g-git-q23": {
      "type": "single",
      "correct": "b",
      "explanation": "Changing the identifier would give access to other people’s invoices.",
      "whyWrong": {
        "c": "No security effect.",
        "d": "That is a performance matter.",
        "a": "Pagination does not protect someone else’s invoice."
      }
    },
    "g-git-q24": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Tests check what was anticipated; review also looks for what is missing."
    },
    "g-git-q25": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "e"
      ],
      "explanation": "A name almost identical to a well-known library is a common trick.",
      "whyWrong": {
        "a": "Popularity proves neither upkeep nor safety.",
        "d": "A logo tells nothing about a library’s safety."
      }
    },
    "g-git-q26": {
      "type": "single",
      "correct": "d",
      "explanation": "A stolen password is no longer enough to sign in. A dedicated token can also be revoked without touching other uses.",
      "whyWrong": {
        "c": "Sharing removes attribution.",
        "b": "A permanent token stays usable forever.",
        "a": "Size protects nothing."
      }
    },
    "g-git-q27": {
      "type": "single",
      "correct": "c",
      "explanation": "On a leak, damage is limited in scope and time. Also give it an expiry date that is as short as possible.",
      "whyWrong": {
        "d": "A leak would reach everything.",
        "a": "It would open the whole account.",
        "b": "It would be recorded in the repository."
      }
    },
    "g-git-q28": {
      "type": "single",
      "correct": "a",
      "explanation": "CI runs the provided scripts: with secrets present, a malicious contributor reads them. This is why such runs are started without sensitive secrets.",
      "whyWrong": {
        "c": "Duration is not the issue.",
        "d": "Results remain visible.",
        "b": "No licence covers this."
      }
    },
    "g-git-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Hence the value of pinning to an immutable identifier. The full hash of a commit plays that role of fixed identifier."
    },
    "g-git-q30": {
      "type": "single",
      "correct": "d",
      "explanation": "Unused access is risk with no benefit. Every departure should trigger this review without delay.",
      "whyWrong": {
        "b": "It remains usable meanwhile.",
        "a": "Each person needs their own credentials.",
        "c": "That multiplies users of one secret."
      }
    },
    "g-git-q31": {
      "type": "short",
      "accepted": [
        "CI"
      ],
      "explanation": "CI stands for continuous integration. It runs the steps described in the repository on every push."
    },
    "g-git-q32": {
      "type": "open",
      "model": "Treat the password as compromised: change it at once, check usage logs, then possibly clean history with the team’s agreement and add pre-push scanning.",
      "criteria": [
        "Changes the secret without waiting",
        "Explains history keeps it",
        "Proposes prevention"
      ],
      "explanation": "A short exposure does not guarantee nobody copied it. Cleaning the history never replaces that change."
    },
    "g-git-q33": {
      "type": "open",
      "model": "Small, described changes; a designated reviewer other than the author; a security checklist; attention to executed files; automated checks as a complement; and re-review after changes.",
      "criteria": [
        "Size and description of changes",
        "Independent reviewer and checklist",
        "Link with branch rules or CI"
      ],
      "explanation": "Review is worth the time and attention it is allowed. Automated checks help without deciding in the reviewer’s place."
    },
    "g-git-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "`git revert` adds a commit that reverses the change: nothing from the past is erased.",
      "whyWrong": {
        "a": "It moves the branch and can lose work.",
        "c": "It overwrites remote history.",
        "d": "It deletes a branch label."
      }
    },
    "g-git-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "Line details are already in the diff; the motivation is lost if not written down.",
      "whyWrong": {
        "b": "The diff already shows those details.",
        "a": "Duration does not help understand the change.",
        "d": "Of no use for maintenance."
      }
    },
    "g-git-q36": {
      "type": "single",
      "correct": "d",
      "explanation": "Less divergence means fewer conflicts and changes that are easier to review.",
      "whyWrong": {
        "c": "Review is still needed.",
        "b": "Rules apply to all.",
        "a": "The author is recorded the same way."
      }
    },
    "g-git-q37": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The resolved result existed in neither of the two branches, so it really is a new change."
    },
    "g-git-q38": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Without a separate branch, no check stands before going live."
    },
    "g-git-q39": {
      "type": "single",
      "correct": "a",
      "explanation": "A signature ties the commit to a key holder; it says nothing about code quality.",
      "whyWrong": {
        "d": "Content stays readable.",
        "b": "Signed code can be vulnerable.",
        "c": "It does not change content."
      }
    },
    "g-git-q40": {
      "type": "short",
      "accepted": [
        ".gitignore",
        "gitignore"
      ],
      "explanation": "`.gitignore` applies to untracked files and is versioned with the project."
    },
    "g-git-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "A commit identifier designates precise content, unlike a movable tag.",
      "whyWrong": {
        "d": "It follows every new release.",
        "c": "The branch advances with each commit.",
        "a": "A version tag can be moved."
      }
    }
  },
};
