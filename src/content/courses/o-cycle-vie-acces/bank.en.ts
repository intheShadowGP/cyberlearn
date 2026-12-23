import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "o-life-q1",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-jml"
    ],
    "p": "What does the “joiner, mover, leaver” cycle refer to?",
    "o": [
      "Arrival, job change and departure",
      "Installing, updating and removing software",
      "Backup, restore and archiving",
      "Incident detection, response and recovery"
    ],
    "e": "Each of these three events in a person’s life must trigger an action on their access.",
    "w": {
      "1": "That is a software lifecycle.",
      "2": "That concerns data.",
      "3": "That concerns incident handling."
    }
  },
  {
    "id": "o-life-q2",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-jml"
    ],
    "p": "Which step most often causes rights to pile up?",
    "o": [
      "The move to another job",
      "A newcomer’s first sign-in",
      "Renewing a password",
      "Booking annual leave"
    ],
    "e": "Rights for the new job are added without always removing the old ones.",
    "w": {
      "1": "It normally starts from a new account.",
      "2": "It does not change rights.",
      "3": "It adds no privilege."
    }
  },
  {
    "id": "o-life-q3",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-jml"
    ],
    "p": "What is the first action on the account at departure time?",
    "o": [
      "Disable it and close sessions",
      "Delete it with all its data",
      "Give it to the replacement",
      "Wait for the quarterly review"
    ],
    "e": "Disabling cuts access at once while preserving data and traces.",
    "w": {
      "1": "It risks destroying useful material.",
      "2": "Attribution of actions would be lost.",
      "3": "Access would stay open for weeks."
    }
  },
  {
    "id": "o-life-q4",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-jml"
    ],
    "p": "Disabling the directory account guarantees the immediate end of all access.",
    "v": false,
    "e": "Open sessions, application tokens and local accounts on online services may keep working."
  },
  {
    "id": "o-life-q5",
    "t": "multi",
    "d": 2,
    "s": [
      "o-life-jml"
    ],
    "p": "Besides the account, what must be handled when an administrator leaves? (several answers)",
    "o": [
      "Their access keys and tokens",
      "Shared secrets they knew",
      "Scheduled jobs in their name",
      "Emails already read and archived",
      "The weather history"
    ],
    "k": 3,
    "e": "Keys, known secrets and jobs remain active or needed after the account is disabled.",
    "w": {
      "3": "They open no access that needs cutting.",
      "4": "Nothing to do with a person leaving."
    }
  },
  {
    "id": "o-life-q6",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-jml"
    ],
    "p": "Where should the trigger for joiner and leaver actions come from?",
    "o": [
      "From a source of truth such as HR",
      "From the mere memory of the technical team in place",
      "From a newcomer’s complaint",
      "From a yearly audit only"
    ],
    "e": "Linking the business event to the technical action avoids omissions and delays.",
    "w": {
      "1": "That is neither reliable nor traceable.",
      "2": "A departure generates no useful complaint.",
      "3": "The delay would be far too long."
    }
  },
  {
    "id": "o-life-q7",
    "t": "truefalse",
    "d": 1,
    "s": [
      "o-life-jml"
    ],
    "p": "Contractors must also have an access end date.",
    "v": true,
    "e": "Without a date tied to the contract their accounts often persist well after the assignment."
  },
  {
    "id": "o-life-q8",
    "t": "short",
    "d": 2,
    "s": [
      "o-life-jml"
    ],
    "p": "Which three-letter acronym names the joiner, mover, leaver cycle?",
    "a": [
      "JML"
    ],
    "e": "JML stands for joiner, mover and leaver. This is the usual vocabulary of identity management projects."
  },
  {
    "id": "o-life-q9",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-roles"
    ],
    "p": "What does least privilege mean?",
    "o": [
      "Granting only what the task requires",
      "Systematically denying all access to newcomers",
      "Giving everyone the same rights",
      "Reserving IT to managers"
    ],
    "e": "The right is limited to the need, in scope and duration. It applies to people as well as technical accounts.",
    "w": {
      "1": "Nobody could work.",
      "2": "Needs differ between jobs.",
      "3": "Hierarchy does not define technical need."
    }
  },
  {
    "id": "o-life-q10",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-roles"
    ],
    "p": "In RBAC, what are permissions attached to?",
    "o": [
      "To roles",
      "To IP addresses",
      "To passwords",
      "To time zones"
    ],
    "e": "People receive roles, which carry the permissions. Changing role then changes rights in a single step.",
    "w": {
      "1": "Network filtering is something else.",
      "2": "A password authenticates, it does not authorise.",
      "3": "The time zone determines no permission in this model."
    }
  },
  {
    "id": "o-life-q11",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-roles"
    ],
    "p": "Why avoid “copying a colleague’s rights”?",
    "o": [
      "Their accumulated exceptions are copied too",
      "Copying the rights is technically impossible to carry out",
      "The colleague then loses their own rights",
      "It disables access logs"
    ],
    "e": "The colleague may hold rights from old projects unrelated to the job.",
    "w": {
      "1": "Many tools allow it.",
      "2": "Copying removes nothing from the source.",
      "3": "Logs are not affected."
    }
  },
  {
    "id": "o-life-q12",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-roles"
    ],
    "p": "Creating a different role for each person simplifies management.",
    "v": false,
    "e": "That is individual rights under another name; roles must match job functions."
  },
  {
    "id": "o-life-q13",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-roles"
    ],
    "p": "Someone must exceptionally export data for one week. Which grant fits?",
    "o": [
      "A temporary right with an end date",
      "A permanent administrator role over the whole application",
      "An authorised colleague’s account",
      "A right opened to the whole department"
    ],
    "e": "A limited duration stops the exception becoming a forgotten right.",
    "w": {
      "1": "Scope and duration would be excessive.",
      "2": "Actions would no longer be attributable.",
      "3": "That needlessly widens exposure."
    }
  },
  {
    "id": "o-life-q14",
    "t": "single",
    "d": 3,
    "s": [
      "o-life-roles"
    ],
    "p": "A matrix has 300 roles for 120 people. What does that suggest?",
    "o": [
      "The roles need simplifying",
      "Least privilege is necessarily perfect",
      "All accounts should be deleted",
      "No review is needed any more"
    ],
    "e": "More roles than people often means roles created case by case, hard to review.",
    "w": {
      "1": "Apparent fineness can hide overlaps.",
      "2": "That would be disproportionate.",
      "3": "Such a matrix calls for scrutiny."
    }
  },
  {
    "id": "o-life-q15",
    "t": "short",
    "d": 1,
    "s": [
      "o-life-roles"
    ],
    "p": "Which acronym names role-based access control?",
    "a": [
      "RBAC"
    ],
    "e": "RBAC stands for Role-Based Access Control: rights go through roles."
  },
  {
    "id": "o-life-q16",
    "t": "truefalse",
    "d": 1,
    "s": [
      "o-life-roles"
    ],
    "p": "A right that is no longer needed is a risk even if its holder never uses it.",
    "v": true,
    "e": "An attacker taking over the account gets all its rights, used or not. Removing an unneeded right limits what an intrusion can do."
  },
  {
    "id": "o-life-q17",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-request"
    ],
    "p": "Who must never approve an access request?",
    "o": [
      "The person making it",
      "The resource owner",
      "The requester’s manager",
      "A named deputy"
    ],
    "e": "Approving oneself removes any control. Approval must come from someone other than the requester.",
    "w": {
      "1": "They are well placed to do it.",
      "2": "They confirm the need.",
      "3": "A deputy avoids bottlenecks."
    }
  },
  {
    "id": "o-life-q18",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-request"
    ],
    "p": "Which example illustrates separation of duties?",
    "o": [
      "Creating a supplier and paying: two people",
      "The owner of the resource concerned by the request",
      "Changing password every month",
      "Keeping servers in two rooms"
    ],
    "e": "Fraud would then require two people to collude. A second pair of eyes is the whole point of approval.",
    "w": {
      "1": "Hardware adds no control.",
      "2": "That is about authentication.",
      "3": "That is physical redundancy."
    }
  },
  {
    "id": "o-life-q19",
    "t": "single",
    "d": 3,
    "s": [
      "o-life-request"
    ],
    "p": "A three-person non-profit cannot separate accounting duties. Which measure compensates best?",
    "o": [
      "A regular check by another person",
      "A written pledge of trust between members",
      "Removing operation logs",
      "A longer password for everyone"
    ],
    "e": "After-the-fact review on tamper-proof traces makes anomalies detectable.",
    "w": {
      "1": "A promise detects no anomaly.",
      "2": "The means of checking would be lost.",
      "3": "Password length does not check operations."
    }
  },
  {
    "id": "o-life-q20",
    "t": "multi",
    "d": 2,
    "s": [
      "o-life-request"
    ],
    "p": "What should an access request state? (several answers)",
    "o": [
      "The need to be met",
      "The requested scope",
      "The wanted duration",
      "The current password",
      "The person’s length of service"
    ],
    "k": 3,
    "e": "Need, scope and duration allow judgement and scheduled removal.",
    "w": {
      "3": "A password is never communicated.",
      "4": "Seniority justifies no access right."
    }
  },
  {
    "id": "o-life-q21",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-request"
    ],
    "p": "Temporary privileged access shortens the time a compromised account holds that privilege.",
    "v": true,
    "e": "Outside the granted window the account does not hold the elevated right."
  },
  {
    "id": "o-life-q22",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-request"
    ],
    "p": "What role does a resource owner play in approval?",
    "o": [
      "They accept or refuse the risk on their resource",
      "They type the requester’s password themselves on their behalf",
      "They delete other departments’ accounts",
      "They draft employment contracts"
    ],
    "e": "They know the sensitivity of their data and answer for who accesses it.",
    "w": {
      "1": "Nobody types someone else’s secret.",
      "2": "Their scope is their resource.",
      "3": "That is the HR role."
    }
  },
  {
    "id": "o-life-q23",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-accounts"
    ],
    "p": "What is a service account for?",
    "o": [
      "Running an application or a job",
      "Letting a passing visitor sign in to the company network",
      "Replacing employee accounts",
      "Storing workstation backups"
    ],
    "e": "It is a non-human identity with its own rights. It must therefore be inventoried like the others.",
    "w": {
      "1": "That is a guest account.",
      "2": "Each person keeps their account.",
      "3": "An account does not store backup data."
    }
  },
  {
    "id": "o-life-q24",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-accounts"
    ],
    "p": "What is an orphan account?",
    "o": [
      "An active account with no owner",
      "An account created less than a day ago",
      "An account protected by two factors",
      "An account used every morning"
    ],
    "e": "Nobody watches its use or decides on its removal. Find it an owner or disable it without delay.",
    "w": {
      "1": "Age is not the issue.",
      "2": "Strong protection does not make it orphaned.",
      "3": "Regular use says nothing about ownership."
    }
  },
  {
    "id": "o-life-q25",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-accounts"
    ],
    "p": "A shared administrator account lets each action be attributed to a person.",
    "v": false,
    "e": "Logs show the account, not who was using it. Prefer named accounts with temporary elevation of rights."
  },
  {
    "id": "o-life-q26",
    "t": "multi",
    "d": 2,
    "s": [
      "o-life-accounts"
    ],
    "p": "Which measures suit a service account? (several answers)",
    "o": [
      "A named owner",
      "Secrets kept in a vault",
      "Interactive login forbidden",
      "A password posted on the wall",
      "Administrator rights by default"
    ],
    "k": 3,
    "e": "Ownership, a protected secret and restricted use limit the risk.",
    "w": {
      "3": "The secret would be public.",
      "4": "That contradicts least privilege."
    }
  },
  {
    "id": "o-life-q27",
    "t": "single",
    "d": 3,
    "s": [
      "o-life-accounts"
    ],
    "p": "How should an emergency account be framed?",
    "o": [
      "Separate protection, alert on each use and tests",
      "Daily use of the account in order to keep it alive",
      "Password shared with the whole department",
      "No monitoring, to stay discreet"
    ],
    "e": "It must work on the day, and any other use must be seen at once.",
    "w": {
      "1": "It would lose its exceptional nature.",
      "2": "Sharing destroys control.",
      "3": "Abuse would go unnoticed."
    }
  },
  {
    "id": "o-life-q28",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-accounts"
    ],
    "p": "A nightly job runs under the personal account of someone leaving. What is the problem?",
    "o": [
      "It will stop or keep an access that must be cut",
      "It will from now on run twice during every single night",
      "Backups will become public",
      "The network will be saturated by morning"
    ],
    "e": "Disabling breaks the job; not disabling leaves access open. It needs its own account.",
    "w": {
      "1": "Nothing duplicates it.",
      "2": "Nothing gets published.",
      "3": "Load is unchanged."
    }
  },
  {
    "id": "o-life-q29",
    "t": "short",
    "d": 2,
    "s": [
      "o-life-accounts"
    ],
    "p": "What do you call an active account nobody is responsible for? (one word before “account”)",
    "a": [
      "orphan",
      "orphan account"
    ],
    "e": "An orphan account must be assigned to someone or disabled. Clear ownership stops it staying open forever."
  },
  {
    "id": "o-life-q30",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-review"
    ],
    "p": "What is the purpose of an access review?",
    "o": [
      "Confirming each right is still needed",
      "Changing all the users’ passwords at once",
      "Granting everyone the same rights",
      "Replacing backups"
    ],
    "e": "Owners confirm or remove existing access. The review is about legitimacy, not technique.",
    "w": {
      "1": "The review concerns granted rights, not passwords.",
      "2": "That widens access instead of checking it.",
      "3": "Backups are another control."
    }
  },
  {
    "id": "o-life-q31",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-review"
    ],
    "p": "Why are reviews sometimes approved wholesale?",
    "o": [
      "The list is too long and unreadable",
      "The law forbids removing a right already granted to someone",
      "Rights can never change",
      "The reviewer has no account"
    ],
    "e": "Technical labels and thousands of lines discourage examination.",
    "w": {
      "1": "No law forbids it.",
      "2": "They change constantly.",
      "3": "Having an account or not is not what causes wholesale approval."
    }
  },
  {
    "id": "o-life-q32",
    "t": "multi",
    "d": 2,
    "s": [
      "o-life-review"
    ],
    "p": "Which information helps a reviewer decide? (several answers)",
    "o": [
      "The right described in business terms",
      "The date of last use",
      "The deviation from the role",
      "The screen serial number",
      "The office size"
    ],
    "k": 3,
    "e": "Understanding the right, whether it is used and whether it is unusual is enough to decide.",
    "w": {
      "3": "No bearing on whether access is legitimate.",
      "4": "Says nothing about the need."
    }
  },
  {
    "id": "o-life-q33",
    "t": "truefalse",
    "d": 1,
    "s": [
      "o-life-review"
    ],
    "p": "A review is complete once decisions are made, even if no removal is executed.",
    "v": false,
    "e": "Without verified execution the rights to remove stay active."
  },
  {
    "id": "o-life-q34",
    "t": "single",
    "d": 3,
    "s": [
      "o-life-review"
    ],
    "p": "Which element is most often missing from review evidence?",
    "o": [
      "The check that removals actually happened",
      "The complete list of applications",
      "The planned date of the next review",
      "The name of the person running the review"
    ],
    "e": "The decision is recorded; its application must be too. Otherwise the review remains a statement of intent with no effect.",
    "w": {
      "1": "It frames the review without proving its effects.",
      "2": "It attests no removal actually done.",
      "3": "It is usually known and recorded."
    }
  },
  {
    "id": "o-life-q35",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-review"
    ],
    "p": "Which indicator shows how fast departures are handled?",
    "o": [
      "The delay between departure and cut-off",
      "The total number of emails sent by the department",
      "The average meeting length",
      "The size of the directory database"
    ],
    "e": "That delay directly measures the window in which access is wrongly left open. Track it over time and compare it across departments.",
    "w": {
      "1": "It does not measure access.",
      "2": "Meeting length measures nothing about cutting off access.",
      "3": "Size says nothing about delay."
    }
  },
  {
    "id": "o-life-q36",
    "t": "open",
    "d": 2,
    "s": [
      "o-life-jml",
      "o-life-roles"
    ],
    "p": "An employee moves from support to accounting. Describe how to handle their access.",
    "m": "Start from the accounting role, remove support rights, allow a short dated transition if needed, have the new manager and resource owner approve, then check no duty conflict appears.",
    "c": [
      "Removes the old rights",
      "Relies on the new role and an approval",
      "Handles transition or conflicts"
    ],
    "e": "A move is leaving one role as much as joining another. The former support rights are removed at the same time."
  },
  {
    "id": "o-life-q37",
    "t": "open",
    "d": 3,
    "s": [
      "o-life-accounts",
      "o-life-review"
    ],
    "p": "You find 30 service accounts with no owner. How do you proceed without causing an outage?",
    "m": "Inventory their rights and last use, find what uses them in logs, assign owners, gradually disable unused ones with a way back, rotate secrets and make account creation part of a process.",
    "c": [
      "Analyses use before acting",
      "Reversible, gradual disabling",
      "Assigns owners and prevents recurrence"
    ],
    "e": "Disabling rather than deleting allows rolling back if a service depended on the account."
  },
  {
    "id": "o-life-q38",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-review"
    ],
    "p": "What does keeping requests and approvals allow?",
    "o": [
      "Explaining who granted a right and why",
      "Speeding up the processor of the server",
      "Removing the need for reviews",
      "Encrypting typed passwords"
    ],
    "e": "The current directory state says nothing about reasons or the past: only records do.",
    "w": {
      "1": "No effect on hardware.",
      "2": "Reviews remain necessary.",
      "3": "Encryption is another mechanism."
    }
  },
  {
    "id": "o-life-q39",
    "t": "single",
    "d": 3,
    "s": [
      "o-life-request",
      "o-life-review"
    ],
    "p": "Why must grant logs be out of reach of the administrators they describe?",
    "o": [
      "So they cannot erase their own additions",
      "To save disk space",
      "To make every one of their daily sign-ins noticeably faster",
      "To avoid naming an owner"
    ],
    "e": "A record that the person concerned can alter is not a control.",
    "w": {
      "1": "Space is not the point.",
      "2": "Sign-in speed does not depend on it.",
      "3": "Ownership remains essential."
    }
  },
  {
    "id": "o-life-q40",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-review"
    ],
    "p": "Tracing access permits keeping that data with no time limit.",
    "v": false,
    "e": "This is data about people: purpose, retention and access must be defined."
  },
  {
    "id": "o-life-q41",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-request"
    ],
    "p": "An alert on additions to a very sensitive group allows reacting before the next review.",
    "v": true,
    "e": "The review is periodic; the alert reports the event when it happens."
  },
  {
    "id": "o-life-q42",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-jml"
    ],
    "p": "When should a contractor’s access removal be prepared?",
    "o": [
      "From the start, with the end date",
      "After the next security alert",
      "When the final invoice arrives",
      "At the next hardware refresh"
    ],
    "e": "An expiry set at creation acts even if nobody remembers to close the account.",
    "w": {
      "1": "That would be far too late.",
      "2": "Billing does not drive access.",
      "3": "Hardware has no link with the contract."
    }
  }
];
