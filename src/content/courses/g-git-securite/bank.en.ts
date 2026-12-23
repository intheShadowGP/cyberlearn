import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "g-git-q1",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-history"
    ],
    "p": "What is a Git commit?",
    "o": [
      "A snapshot of the project linked to its parents",
      "A full copy of the production server",
      "An access right granted to a collaborator",
      "An automated test run on every push"
    ],
    "e": "Each commit records a state, an author, a message and the link to the previous state.",
    "w": {
      "1": "Git does not back up the server.",
      "2": "Rights are managed by the platform.",
      "3": "Tests belong to continuous integration."
    }
  },
  {
    "id": "g-git-q2",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-history"
    ],
    "p": "Which command shows what the next commit will contain?",
    "o": [
      "`git diff --staged`",
      "`git log --oneline`",
      "`git branch --list`",
      "`git clone --depth 1`"
    ],
    "e": "The `--staged` option compares the staging area with the last commit.",
    "w": {
      "1": "It lists the past, not the next commit.",
      "2": "It lists branches.",
      "3": "It copies a remote repository."
    }
  },
  {
    "id": "g-git-q3",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-git-history"
    ],
    "p": "The author name written in a commit proves who really wrote it.",
    "v": false,
    "e": "The field is freely configurable; a verified signature or platform logs are needed."
  },
  {
    "id": "g-git-q4",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-history"
    ],
    "p": "What does a branch designate in Git?",
    "o": [
      "A movable label pointing to a commit",
      "A physical copy of all the project files",
      "A remote standby server",
      "A file listing exclusions"
    ],
    "e": "Creating a branch is instant: only a reference is added. The branch moves forward by itself at each new commit.",
    "w": {
      "1": "Files are not duplicated.",
      "2": "A branch is not a machine.",
      "3": "That is what `.gitignore` does."
    }
  },
  {
    "id": "g-git-q5",
    "t": "single",
    "d": 3,
    "s": [
      "g-git-history"
    ],
    "p": "Why does rewriting an old commit change the following identifiers?",
    "o": [
      "Each hash includes the parent’s hash",
      "Git numbers commits one after another",
      "Today’s date is added everywhere",
      "The server assigns new numbers"
    ],
    "e": "The identifier depends on content and parents: the change propagates to all descendants.",
    "w": {
      "1": "Identifiers are hashes, not numbers.",
      "2": "Today’s date does not enter already recorded commits.",
      "3": "Identifiers are computed locally."
    }
  },
  {
    "id": "g-git-q6",
    "t": "short",
    "d": 1,
    "s": [
      "g-git-history"
    ],
    "p": "Which Git command shows the commit history? (two words)",
    "a": [
      "git log"
    ],
    "e": "`git log` lists commits; `--oneline` summarises them and `-p` shows the changes."
  },
  {
    "id": "g-git-q7",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-secrets"
    ],
    "p": "What should be done first after publishing an access token?",
    "o": [
      "Revoke it and issue a new one",
      "Simply delete it in a new commit",
      "Rename the file containing it",
      "Add that file to `.gitignore`"
    ],
    "e": "As long as the token is valid, every copy of the history lets someone use it.",
    "w": {
      "1": "It stays readable in history.",
      "2": "Past content is unchanged.",
      "3": "This has no effect on a tracked file."
    }
  },
  {
    "id": "g-git-q8",
    "t": "truefalse",
    "d": 1,
    "s": [
      "g-git-secrets"
    ],
    "p": "Adding an already tracked file to `.gitignore` removes it from history.",
    "v": false,
    "e": "`.gitignore` only concerns untracked files and changes no past commit."
  },
  {
    "id": "g-git-q9",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-secrets"
    ],
    "p": "Where should a program read a database password?",
    "o": [
      "From the environment or a vault",
      "From a constant in the source code",
      "From the last commit message",
      "From the active branch name"
    ],
    "e": "The secret stays out of the repository and can be changed without editing code.",
    "w": {
      "1": "It would be recorded in history.",
      "2": "Messages are kept and visible.",
      "3": "Branch names are visible in the repository."
    }
  },
  {
    "id": "g-git-q10",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-secrets"
    ],
    "p": "What limitation do secret-scanning tools have?",
    "o": [
      "An ordinary password can slip past them",
      "They delete the code they scan",
      "They require publishing the whole repository",
      "They replace the project’s tests"
    ],
    "e": "They mostly recognise known formats or very random strings. A secret with no particular pattern must therefore be watched for in other ways.",
    "w": {
      "1": "They report without destroying.",
      "2": "Scanning can stay local or private.",
      "3": "They do not test behaviour."
    }
  },
  {
    "id": "g-git-q11",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-secrets"
    ],
    "p": "What should a versioned example configuration file contain?",
    "o": [
      "Variable names and dummy values",
      "The real values of the test environment",
      "The encrypted passwords of each member",
      "A copy of the production `.env` file"
    ],
    "e": "It documents what must be provided without disclosing any value.",
    "w": {
      "1": "Even a test can give access to data.",
      "2": "Encrypted secrets are still exposed secrets.",
      "3": "That would publish production."
    }
  },
  {
    "id": "g-git-q12",
    "t": "multi",
    "d": 2,
    "s": [
      "g-git-secrets"
    ],
    "p": "Which habits reduce the risk of recording a secret? (several answers)",
    "o": [
      "Read the staged changes",
      "Add files by name",
      "Add everything without looking",
      "Disable scanning to go faster"
    ],
    "k": 2,
    "e": "Seeing exactly what goes out avoids shipping a forgotten file.",
    "w": {
      "2": "That is how a `.env` gets published.",
      "3": "That removes a useful safeguard."
    }
  },
  {
    "id": "g-git-q13",
    "t": "truefalse",
    "d": 3,
    "s": [
      "g-git-secrets"
    ],
    "p": "Rewriting history is enough to guarantee a published secret no longer exists anywhere.",
    "v": false,
    "e": "Clones, forks, caches or logs may keep a copy. Only replacing the secret really ends the risk."
  },
  {
    "id": "g-git-q14",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-branch"
    ],
    "p": "Why require approval before merging into the main branch?",
    "o": [
      "So another person sees the change",
      "To reduce the total size of the remote repository",
      "To speed up the site build",
      "To delete old branches"
    ],
    "e": "A second pair of eyes catches mistakes and stops one person slipping in an unnoticed change.",
    "w": {
      "1": "Review does not shrink the repository.",
      "2": "The build is not sped up.",
      "3": "Branch cleanup is something else."
    }
  },
  {
    "id": "g-git-q15",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-branch"
    ],
    "p": "What risk does a force push on a shared branch pose?",
    "o": [
      "Making other people’s commits disappear",
      "Encrypting the repository with no passphrase",
      "Automatically publishing secrets",
      "Permanently locking accounts"
    ],
    "e": "Remote history is replaced by yours: whatever is not in it is no longer referenced.",
    "w": {
      "1": "Git does not encrypt this way.",
      "2": "A force push publishes nothing extra by itself.",
      "3": "Accounts are not affected."
    }
  },
  {
    "id": "g-git-q16",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-git-branch"
    ],
    "p": "Requiring re-review after new commits prevents adding code after approval.",
    "v": true,
    "e": "Without this rule the approval applies to a version that is no longer the merged one."
  },
  {
    "id": "g-git-q17",
    "t": "multi",
    "d": 2,
    "s": [
      "g-git-branch"
    ],
    "p": "Which rules usefully protect a deployed branch? (several answers)",
    "o": [
      "Mandatory merge request",
      "Passing tests before merge",
      "No force push",
      "Direct write for everyone",
      "Unreviewed evening merges"
    ],
    "k": 3,
    "e": "These three rules force a controlled path and preserve history.",
    "w": {
      "3": "It cancels all protection.",
      "4": "The time of day does not waive review."
    }
  },
  {
    "id": "g-git-q18",
    "t": "single",
    "d": 3,
    "s": [
      "g-git-branch"
    ],
    "p": "An urgent fix must ship in the middle of the night and nobody can review. What is the soundest approach?",
    "o": [
      "A recorded exception, then review as soon as possible",
      "Permanently disable branch rules",
      "Share the single administrator account with the whole team",
      "Rewrite history to erase the action"
    ],
    "e": "Emergencies are planned for: keep the trace and catch up on the control afterwards.",
    "w": {
      "1": "Protection would be gone afterwards.",
      "2": "All attribution would be lost.",
      "3": "Erasing traces makes it worse."
    }
  },
  {
    "id": "g-git-q19",
    "t": "short",
    "d": 2,
    "s": [
      "g-git-branch"
    ],
    "p": "Which `git push` option replaces the remote history? (with dashes)",
    "a": [
      "--force",
      "-f"
    ],
    "e": "`git push --force` overwrites the remote reference; forbid it on protected branches."
  },
  {
    "id": "g-git-q20",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-review"
    ],
    "p": "Which question belongs to a security-oriented review?",
    "o": [
      "Who is allowed to perform this action?",
      "Are all the braces nicely aligned?",
      "Is the variable name pretty?",
      "Does the file fit on one screen?"
    ],
    "e": "Missing authorisation is a common flaw that tools detect poorly.",
    "w": {
      "1": "That is automatic formatting.",
      "2": "That is a style preference.",
      "3": "Length is not a security criterion."
    }
  },
  {
    "id": "g-git-q21",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-review"
    ],
    "p": "Why prefer small merge requests?",
    "o": [
      "They actually get read and understood",
      "They never need tests",
      "They let people bypass the branch rules",
      "They erase old history"
    ],
    "e": "A reviewer’s attention drops quickly with volume. Large changes end up approved without having been understood.",
    "w": {
      "1": "A small change can break a lot.",
      "2": "Rules apply just the same.",
      "3": "History is kept."
    }
  },
  {
    "id": "g-git-q22",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-review"
    ],
    "p": "Which file in a merge request deserves particular attention?",
    "o": [
      "The build pipeline definition",
      "A fix in the licence file",
      "An image added to the documentation",
      "A typo fixed in the guide"
    ],
    "e": "That file drives code executed with rights and sometimes secrets.",
    "w": {
      "1": "It executes nothing.",
      "2": "The risk is low compared with a pipeline.",
      "3": "Nothing is executed from it."
    }
  },
  {
    "id": "g-git-q23",
    "t": "single",
    "d": 3,
    "s": [
      "g-git-review"
    ],
    "p": "A route takes an identifier from the URL and returns the matching invoice. Which omission should be flagged?",
    "o": [
      "No ownership check",
      "No comment above it",
      "No caching of the result",
      "No pagination of the results"
    ],
    "e": "Changing the identifier would give access to other people’s invoices.",
    "w": {
      "1": "No security effect.",
      "2": "That is a performance matter.",
      "3": "Pagination does not protect someone else’s invoice."
    }
  },
  {
    "id": "g-git-q24",
    "t": "truefalse",
    "d": 1,
    "s": [
      "g-git-review"
    ],
    "p": "Passing automated tests completely replace human review.",
    "v": false,
    "e": "Tests check what was anticipated; review also looks for what is missing."
  },
  {
    "id": "g-git-q25",
    "t": "multi",
    "d": 2,
    "s": [
      "g-git-review"
    ],
    "p": "What should be checked for a new dependency? (several answers)",
    "o": [
      "Its real usefulness",
      "Its exact name and origin",
      "Its maintenance and advisories",
      "Its position in popularity rankings only",
      "The number of letters in its name"
    ],
    "k": 3,
    "e": "A name almost identical to a well-known library is a common trick.",
    "w": {
      "3": "Popularity proves neither upkeep nor safety.",
      "4": "A logo tells nothing about a library’s safety."
    }
  },
  {
    "id": "g-git-q26",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-access"
    ],
    "p": "Which measure best protects a contributor account?",
    "o": [
      "Multi-factor authentication",
      "A team-shared password",
      "A token with no expiry date",
      "A very large repository"
    ],
    "e": "A stolen password is no longer enough to sign in. A dedicated token can also be revoked without touching other uses.",
    "w": {
      "1": "Sharing removes attribution.",
      "2": "A permanent token stays usable forever.",
      "3": "Size protects nothing."
    }
  },
  {
    "id": "g-git-q27",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-access"
    ],
    "p": "Which setting suits a token used by a publishing script?",
    "o": [
      "Narrow scope and expiry",
      "All rights on all repositories",
      "The account’s main password",
      "A value written into the script"
    ],
    "e": "On a leak, damage is limited in scope and time. Also give it an expiry date that is as short as possible.",
    "w": {
      "1": "A leak would reach everything.",
      "2": "It would open the whole account.",
      "3": "It would be recorded in the repository."
    }
  },
  {
    "id": "g-git-q28",
    "t": "single",
    "d": 3,
    "s": [
      "g-git-access"
    ],
    "p": "Why not give deployment secrets to CI runs of an external contribution?",
    "o": [
      "The proposed code could exfiltrate them",
      "The build would become too slow",
      "The tests could no longer be displayed",
      "The project licence always forbids it"
    ],
    "e": "CI runs the provided scripts: with secrets present, a malicious contributor reads them. This is why such runs are started without sensitive secrets.",
    "w": {
      "1": "Duration is not the issue.",
      "2": "Results remain visible.",
      "3": "No licence covers this."
    }
  },
  {
    "id": "g-git-q29",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-git-access"
    ],
    "p": "A third-party version tag can be redirected to other content without your repository changing.",
    "v": true,
    "e": "Hence the value of pinning to an immutable identifier. The full hash of a commit plays that role of fixed identifier."
  },
  {
    "id": "g-git-q30",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-access"
    ],
    "p": "What should happen to the access of someone leaving the project?",
    "o": [
      "Remove it and revoke their tokens",
      "Keep it in case they return",
      "Hand it over to their replacement",
      "Make it public to the team"
    ],
    "e": "Unused access is risk with no benefit. Every departure should trigger this review without delay.",
    "w": {
      "1": "It remains usable meanwhile.",
      "2": "Each person needs their own credentials.",
      "3": "That multiplies users of one secret."
    }
  },
  {
    "id": "g-git-q31",
    "t": "short",
    "d": 2,
    "s": [
      "g-git-access"
    ],
    "p": "Which acronym names the automation that builds and tests code on each change?",
    "a": [
      "CI"
    ],
    "e": "CI stands for continuous integration. It runs the steps described in the repository on every push."
  },
  {
    "id": "g-git-q32",
    "t": "open",
    "d": 2,
    "s": [
      "g-git-secrets"
    ],
    "p": "A colleague pushed a password and removed it a minute later. Explain what to do.",
    "m": "Treat the password as compromised: change it at once, check usage logs, then possibly clean history with the team’s agreement and add pre-push scanning.",
    "c": [
      "Changes the secret without waiting",
      "Explains history keeps it",
      "Proposes prevention"
    ],
    "e": "A short exposure does not guarantee nobody copied it. Cleaning the history never replaces that change."
  },
  {
    "id": "g-git-q33",
    "t": "open",
    "d": 3,
    "s": [
      "g-git-review",
      "g-git-branch"
    ],
    "p": "Describe how to organise review so it stays a real control rather than a formality.",
    "m": "Small, described changes; a designated reviewer other than the author; a security checklist; attention to executed files; automated checks as a complement; and re-review after changes.",
    "c": [
      "Size and description of changes",
      "Independent reviewer and checklist",
      "Link with branch rules or CI"
    ],
    "e": "Review is worth the time and attention it is allowed. Automated checks help without deciding in the reviewer’s place."
  },
  {
    "id": "g-git-q34",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-history"
    ],
    "p": "Which command undoes an already shared change without rewriting history?",
    "o": [
      "`git revert`",
      "`git reset --hard`",
      "`git push --force`",
      "`git branch -D`"
    ],
    "e": "`git revert` adds a commit that reverses the change: nothing from the past is erased.",
    "w": {
      "1": "It moves the branch and can lose work.",
      "2": "It overwrites remote history.",
      "3": "It deletes a branch label."
    }
  },
  {
    "id": "g-git-q35",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-history",
      "g-git-review"
    ],
    "p": "What should a commit message explain first?",
    "o": [
      "The reason for the change",
      "Every single character changed",
      "The time spent writing it",
      "The model of computer used"
    ],
    "e": "Line details are already in the diff; the motivation is lost if not written down.",
    "w": {
      "1": "The diff already shows those details.",
      "2": "Duration does not help understand the change.",
      "3": "Of no use for maintenance."
    }
  },
  {
    "id": "g-git-q36",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-branch"
    ],
    "p": "Why prefer short-lived branches?",
    "o": [
      "They diverge less from the main branch",
      "They no longer need to be reviewed at all",
      "They bypass required tests",
      "They hide their real author"
    ],
    "e": "Less divergence means fewer conflicts and changes that are easier to review.",
    "w": {
      "1": "Review is still needed.",
      "2": "Rules apply to all.",
      "3": "The author is recorded the same way."
    }
  },
  {
    "id": "g-git-q37",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-git-review"
    ],
    "p": "Resolving a conflict can introduce a mistake and deserves review.",
    "v": true,
    "e": "The resolved result existed in neither of the two branches, so it really is a new change."
  },
  {
    "id": "g-git-q38",
    "t": "truefalse",
    "d": 1,
    "s": [
      "g-git-branch"
    ],
    "p": "Developing directly on the deployed branch is the safest way to work as a team.",
    "v": false,
    "e": "Without a separate branch, no check stands before going live."
  },
  {
    "id": "g-git-q39",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-access",
      "g-git-history"
    ],
    "p": "What does signing a commit bring?",
    "o": [
      "Proof that a given key vouched for it",
      "Encryption of the whole repository",
      "A guarantee the code is flawless",
      "Removal of the secrets it contains"
    ],
    "e": "A signature ties the commit to a key holder; it says nothing about code quality.",
    "w": {
      "1": "Content stays readable.",
      "2": "Signed code can be vulnerable.",
      "3": "It does not change content."
    }
  },
  {
    "id": "g-git-q40",
    "t": "short",
    "d": 1,
    "s": [
      "g-git-secrets"
    ],
    "p": "Which file lists the paths Git should not track?",
    "a": [
      ".gitignore",
      "gitignore"
    ],
    "e": "`.gitignore` applies to untracked files and is versioned with the project."
  },
  {
    "id": "g-git-q41",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-access"
    ],
    "p": "How should a third-party action be referenced so it cannot change unnoticed?",
    "o": [
      "By the full commit identifier",
      "By a “latest” tag",
      "By its main branch name",
      "By its major version number"
    ],
    "e": "A commit identifier designates precise content, unlike a movable tag.",
    "w": {
      "1": "It follows every new release.",
      "2": "The branch advances with each commit.",
      "3": "A version tag can be moved."
    }
  }
];
