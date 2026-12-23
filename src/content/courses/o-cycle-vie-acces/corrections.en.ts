// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "o-cycle-vie-acces",
  questions: {
    "o-life-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "Each of these three events in a person’s life must trigger an action on their access.",
      "whyWrong": {
        "d": "That is a software lifecycle.",
        "c": "That concerns data.",
        "a": "That concerns incident handling."
      }
    },
    "o-life-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "Rights for the new job are added without always removing the old ones.",
      "whyWrong": {
        "c": "It normally starts from a new account.",
        "a": "It does not change rights.",
        "b": "It adds no privilege."
      }
    },
    "o-life-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Disabling cuts access at once while preserving data and traces.",
      "whyWrong": {
        "c": "It risks destroying useful material.",
        "d": "Attribution of actions would be lost.",
        "b": "Access would stay open for weeks."
      }
    },
    "o-life-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Open sessions, application tokens and local accounts on online services may keep working."
    },
    "o-life-q5": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Keys, known secrets and jobs remain active or needed after the account is disabled.",
      "whyWrong": {
        "e": "They open no access that needs cutting.",
        "a": "Nothing to do with a person leaving."
      }
    },
    "o-life-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "Linking the business event to the technical action avoids omissions and delays.",
      "whyWrong": {
        "d": "That is neither reliable nor traceable.",
        "b": "A departure generates no useful complaint.",
        "a": "The delay would be far too long."
      }
    },
    "o-life-q7": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Without a date tied to the contract their accounts often persist well after the assignment."
    },
    "o-life-q8": {
      "type": "short",
      "accepted": [
        "JML"
      ],
      "explanation": "JML stands for joiner, mover and leaver. This is the usual vocabulary of identity management projects."
    },
    "o-life-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "The right is limited to the need, in scope and duration. It applies to people as well as technical accounts.",
      "whyWrong": {
        "c": "Nobody could work.",
        "d": "Needs differ between jobs.",
        "a": "Hierarchy does not define technical need."
      }
    },
    "o-life-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "People receive roles, which carry the permissions. Changing role then changes rights in a single step.",
      "whyWrong": {
        "d": "Network filtering is something else.",
        "b": "A password authenticates, it does not authorise.",
        "c": "The time zone determines no permission in this model."
      }
    },
    "o-life-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "The colleague may hold rights from old projects unrelated to the job.",
      "whyWrong": {
        "b": "Many tools allow it.",
        "a": "Copying removes nothing from the source.",
        "d": "Logs are not affected."
      }
    },
    "o-life-q12": {
      "type": "truefalse",
      "correct": false,
      "explanation": "That is individual rights under another name; roles must match job functions."
    },
    "o-life-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "A limited duration stops the exception becoming a forgotten right.",
      "whyWrong": {
        "a": "Scope and duration would be excessive.",
        "c": "Actions would no longer be attributable.",
        "b": "That needlessly widens exposure."
      }
    },
    "o-life-q14": {
      "type": "single",
      "correct": "a",
      "explanation": "More roles than people often means roles created case by case, hard to review.",
      "whyWrong": {
        "c": "Apparent fineness can hide overlaps.",
        "d": "That would be disproportionate.",
        "b": "Such a matrix calls for scrutiny."
      }
    },
    "o-life-q15": {
      "type": "short",
      "accepted": [
        "RBAC"
      ],
      "explanation": "RBAC stands for Role-Based Access Control: rights go through roles."
    },
    "o-life-q16": {
      "type": "truefalse",
      "correct": true,
      "explanation": "An attacker taking over the account gets all its rights, used or not. Removing an unneeded right limits what an intrusion can do."
    },
    "o-life-q17": {
      "type": "single",
      "correct": "c",
      "explanation": "Approving oneself removes any control. Approval must come from someone other than the requester.",
      "whyWrong": {
        "d": "They are well placed to do it.",
        "a": "They confirm the need.",
        "b": "A deputy avoids bottlenecks."
      }
    },
    "o-life-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Fraud would then require two people to collude. A second pair of eyes is the whole point of approval.",
      "whyWrong": {
        "c": "Hardware adds no control.",
        "d": "That is about authentication.",
        "a": "That is physical redundancy."
      }
    },
    "o-life-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "After-the-fact review on tamper-proof traces makes anomalies detectable.",
      "whyWrong": {
        "c": "A promise detects no anomaly.",
        "b": "The means of checking would be lost.",
        "a": "Password length does not check operations."
      }
    },
    "o-life-q20": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Need, scope and duration allow judgement and scheduled removal.",
      "whyWrong": {
        "d": "A password is never communicated.",
        "e": "Seniority justifies no access right."
      }
    },
    "o-life-q21": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Outside the granted window the account does not hold the elevated right."
    },
    "o-life-q22": {
      "type": "single",
      "correct": "c",
      "explanation": "They know the sensitivity of their data and answer for who accesses it.",
      "whyWrong": {
        "b": "Nobody types someone else’s secret.",
        "d": "Their scope is their resource.",
        "a": "That is the HR role."
      }
    },
    "o-life-q23": {
      "type": "single",
      "correct": "b",
      "explanation": "It is a non-human identity with its own rights. It must therefore be inventoried like the others.",
      "whyWrong": {
        "a": "That is a guest account.",
        "d": "Each person keeps their account.",
        "c": "An account does not store backup data."
      }
    },
    "o-life-q24": {
      "type": "single",
      "correct": "a",
      "explanation": "Nobody watches its use or decides on its removal. Find it an owner or disable it without delay.",
      "whyWrong": {
        "c": "Age is not the issue.",
        "b": "Strong protection does not make it orphaned.",
        "d": "Regular use says nothing about ownership."
      }
    },
    "o-life-q25": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Logs show the account, not who was using it. Prefer named accounts with temporary elevation of rights."
    },
    "o-life-q26": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Ownership, a protected secret and restricted use limit the risk.",
      "whyWrong": {
        "e": "The secret would be public.",
        "b": "That contradicts least privilege."
      }
    },
    "o-life-q27": {
      "type": "single",
      "correct": "d",
      "explanation": "It must work on the day, and any other use must be seen at once.",
      "whyWrong": {
        "c": "It would lose its exceptional nature.",
        "b": "Sharing destroys control.",
        "a": "Abuse would go unnoticed."
      }
    },
    "o-life-q28": {
      "type": "single",
      "correct": "b",
      "explanation": "Disabling breaks the job; not disabling leaves access open. It needs its own account.",
      "whyWrong": {
        "c": "Nothing duplicates it.",
        "d": "Nothing gets published.",
        "a": "Load is unchanged."
      }
    },
    "o-life-q29": {
      "type": "short",
      "accepted": [
        "orphan",
        "orphan account"
      ],
      "explanation": "An orphan account must be assigned to someone or disabled. Clear ownership stops it staying open forever."
    },
    "o-life-q30": {
      "type": "single",
      "correct": "c",
      "explanation": "Owners confirm or remove existing access. The review is about legitimacy, not technique.",
      "whyWrong": {
        "a": "The review concerns granted rights, not passwords.",
        "b": "That widens access instead of checking it.",
        "d": "Backups are another control."
      }
    },
    "o-life-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "Technical labels and thousands of lines discourage examination.",
      "whyWrong": {
        "d": "No law forbids it.",
        "b": "They change constantly.",
        "c": "Having an account or not is not what causes wholesale approval."
      }
    },
    "o-life-q32": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Understanding the right, whether it is used and whether it is unusual is enough to decide.",
      "whyWrong": {
        "b": "No bearing on whether access is legitimate.",
        "c": "Says nothing about the need."
      }
    },
    "o-life-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Without verified execution the rights to remove stay active."
    },
    "o-life-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "The decision is recorded; its application must be too. Otherwise the review remains a statement of intent with no effect.",
      "whyWrong": {
        "b": "It frames the review without proving its effects.",
        "a": "It attests no removal actually done.",
        "c": "It is usually known and recorded."
      }
    },
    "o-life-q35": {
      "type": "single",
      "correct": "b",
      "explanation": "That delay directly measures the window in which access is wrongly left open. Track it over time and compare it across departments.",
      "whyWrong": {
        "c": "It does not measure access.",
        "a": "Meeting length measures nothing about cutting off access.",
        "d": "Size says nothing about delay."
      }
    },
    "o-life-q36": {
      "type": "open",
      "model": "Start from the accounting role, remove support rights, allow a short dated transition if needed, have the new manager and resource owner approve, then check no duty conflict appears.",
      "criteria": [
        "Removes the old rights",
        "Relies on the new role and an approval",
        "Handles transition or conflicts"
      ],
      "explanation": "A move is leaving one role as much as joining another. The former support rights are removed at the same time."
    },
    "o-life-q37": {
      "type": "open",
      "model": "Inventory their rights and last use, find what uses them in logs, assign owners, gradually disable unused ones with a way back, rotate secrets and make account creation part of a process.",
      "criteria": [
        "Analyses use before acting",
        "Reversible, gradual disabling",
        "Assigns owners and prevents recurrence"
      ],
      "explanation": "Disabling rather than deleting allows rolling back if a service depended on the account."
    },
    "o-life-q38": {
      "type": "single",
      "correct": "c",
      "explanation": "The current directory state says nothing about reasons or the past: only records do.",
      "whyWrong": {
        "d": "No effect on hardware.",
        "a": "Reviews remain necessary.",
        "b": "Encryption is another mechanism."
      }
    },
    "o-life-q39": {
      "type": "single",
      "correct": "d",
      "explanation": "A record that the person concerned can alter is not a control.",
      "whyWrong": {
        "b": "Space is not the point.",
        "c": "Sign-in speed does not depend on it.",
        "a": "Ownership remains essential."
      }
    },
    "o-life-q40": {
      "type": "truefalse",
      "correct": false,
      "explanation": "This is data about people: purpose, retention and access must be defined."
    },
    "o-life-q41": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The review is periodic; the alert reports the event when it happens."
    },
    "o-life-q42": {
      "type": "single",
      "correct": "a",
      "explanation": "An expiry set at creation acts even if nobody remembers to close the account.",
      "whyWrong": {
        "b": "That would be far too late.",
        "c": "Billing does not drive access.",
        "d": "Hardware has no link with the contract."
      }
    }
  },
};
