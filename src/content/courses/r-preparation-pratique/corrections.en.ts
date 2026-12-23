// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "r-preparation-pratique",
  questions: {
    "rpp-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "We first define what may be tested, how and with whose agreement: nothing starts without a written framework.",
      "whyWrong": {
        "a": "Exploiting immediately without a framework exceeds the authorization given.",
        "c": "The final report is the last phase, not the first.",
        "b": "That would be unacceptable."
      }
    },
    "rpp-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "A well-known surface (machines, services, versions) avoids random attempts and saves time.",
      "whyWrong": {
        "d": "Enumerating does not remove the need for a report: it prepares leads.",
        "c": "You must stay in scope.",
        "b": "Enumeration is not meant to cut the duration to a few minutes."
      }
    },
    "rpp-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "The weakness is demonstrated with the strict minimum (capture, identified version), with no damage or exposure of data.",
      "whyWrong": {
        "c": "That would be excessive.",
        "a": "That would be harmful.",
        "d": "That would be excessive."
      }
    },
    "rpp-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Crossing the scope exposes you to prosecution. You stop, record the observation and inform the client.",
      "whyWrong": {
        "b": "That is out of scope.",
        "a": "That is out of scope.",
        "d": "Transparency is essential."
      }
    },
    "rpp-q5": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Scope, authorized methods, schedule and contacts are set in writing before any action."
    },
    "rpp-q6": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Quality is judged by the rigor of the framework, the reliability of the findings and the usefulness of the report, not by how spectacular it is."
    },
    "rpp-q7": {
      "type": "short",
      "accepted": [
        "rules of engagement",
        "the rules of engagement"
      ],
      "explanation": "The rules of engagement delimit what is allowed: nothing is done outside them."
    },
    "rpp-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "Sticking to a dead end is the most frequent mistake. A limit set in advance forces you to record the state, move to another lead and come back later if time allows.",
      "whyWrong": {
        "d": "The limit is a personal method choice, not a requirement of the rules.",
        "a": "Finishing early brings no advantage: the aim is to cover more leads.",
        "c": "On the contrary, you record the state of a lead before abandoning it."
      }
    },
    "rpp-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "Notes (command, result, timestamp, capture) are used to reproduce an action and then write the report.",
      "whyWrong": {
        "d": "Notes are not meant to slow the exercise down.",
        "c": "They do not replace prior preparation.",
        "b": "They feed the report."
      }
    },
    "rpp-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "These elements make each action traceable and reproducible, and provide the report’s evidence.",
      "whyWrong": {
        "c": "The target’s name alone does not let you reproduce an action.",
        "a": "A judgment about difficulty is not a usable trace.",
        "b": "The list of installed tools does not document what was done."
      }
    },
    "rpp-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "We set a maximum time, then move on if the lead has not worked out, noting what remains to try.",
      "whyWrong": {
        "b": "Timeboxing does not mean testing all leads at the same time.",
        "a": "That is the opposite.",
        "d": "Breaks are useful."
      }
    },
    "rpp-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "A lead that consumes too much time costs the others: you return to it with new ideas if time permits.",
      "whyWrong": {
        "b": "Switching leads is not meant to prove the first was wrong.",
        "a": "Alphabetical order of targets is not a selection criterion.",
        "d": "Switching leads does not reduce notes: you record each lead’s state."
      }
    },
    "rpp-q13": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Fatigue degrades judgment and multiplies errors: rest is part of the strategy."
    },
    "rpp-q14": {
      "type": "short",
      "accepted": [
        "proof",
        "evidence",
        "a proof"
      ],
      "explanation": "Proof, captured at the moment it appears, is the basis of a reproducible finding."
    },
    "rpp-q15": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Breaks, time limits and notes avoid fatigue and repetition. Working without interruption degrades judgment.",
      "whyWrong": {
        "b": "It degrades judgment."
      }
    },
    "rpp-q16": {
      "type": "open",
      "model": "I devote the first hour to reading the rules, scope and authorized tools, and to preparing a notes template (command, result, time, capture) and an evidence plan. I then enumerate all the targets before going deep into one, and I rank the leads by likelihood and cost. Each lead has a time limit of about an hour; beyond it, I note the state and what remains to try, then move on to the next. I plan regular breaks and a real period of sleep. I reserve the last hours for checking evidence and writing the report, which I feed from the start with my notes.",
      "criteria": [
        "Reading the rules and preparing the notes are planned at the start.",
        "A time limit per lead and a prioritization are described.",
        "Breaks, rest and time reserved for the report are planned."
      ],
      "explanation": "A long test is won through organization as much as through technique."
    },
    "rpp-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "It addresses management: main findings, impact on the organization and decisions to make.",
      "whyWrong": {
        "c": "That is too technical.",
        "a": "They must not be reproduced.",
        "b": "The tools’ source code has no place in an executive summary."
      }
    },
    "rpp-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "A finding described with context, proof and steps makes it possible to confirm the weakness and then verify the fix.",
      "whyWrong": {
        "a": "Reproducibility is not about the report’s length.",
        "c": "The impact must be described.",
        "d": "The method must be described."
      }
    },
    "rpp-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "Ranking by severity guides fix priority. CVSS helps, nuanced by the organization’s context.",
      "whyWrong": {
        "d": "Alphabetical order does not reflect how urgent fixes are.",
        "c": "Discovery date alone does not rank risks.",
        "b": "The number of pages of evidence does not measure severity."
      }
    },
    "rpp-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "It specifies what to do (setting, update, access restriction), by whom and in what order.",
      "whyWrong": {
        "d": "Unusable.",
        "b": "Criticizing people does not produce a corrective action.",
        "c": "A list of products to buy is not a prioritized recommendation."
      }
    },
    "rpp-q21": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The deliverable is the report: without a usable report, good technical work brings nothing to the organization."
    },
    "rpp-q22": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The existence and type of credentials encountered are stated without reproducing them: the report itself must be protected."
    },
    "rpp-q23": {
      "type": "short",
      "accepted": [
        "cvss"
      ],
      "explanation": "CVSS gives a score from 0 to 10; it is nuanced with the organization’s context."
    },
    "rpp-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Summary, scope and findings with recommendations structure the report. Personal data collected has no place in it.",
      "whyWrong": {
        "a": "It does not belong in it."
      }
    },
    "rpp-q25": {
      "type": "single",
      "correct": "c",
      "explanation": "You only train on systems you own or whose training use is expressly authorized.",
      "whyWrong": {
        "a": "That is illegal.",
        "d": "That is illegal.",
        "b": "That is illegal."
      }
    },
    "rpp-q26": {
      "type": "single",
      "correct": "b",
      "explanation": "An isolated lab makes it possible to handle and break things with no consequence outside the intended environment.",
      "whyWrong": {
        "d": "Isolating a lab does not speed up Internet connections.",
        "c": "Isolation does not remove the need for snapshots.",
        "a": "Isolating a lab does not make machines invisible to the user."
      }
    },
    "rpp-q27": {
      "type": "single",
      "correct": "d",
      "explanation": "After a risky manipulation or a failure, you restore the snapshot and start again.",
      "whyWrong": {
        "b": "A snapshot does not encrypt disks.",
        "c": "It is not used to delete logs.",
        "a": "It does not speed up system startup."
      }
    },
    "rpp-q28": {
      "type": "single",
      "correct": "a",
      "explanation": "Learning comes from effort and understanding: you compare your approach and redo it without help.",
      "whyWrong": {
        "c": "You lose the learning effort.",
        "d": "You retain nothing.",
        "b": "You retain nothing."
      }
    },
    "rpp-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The intention to learn does not replace authorization: the personal lab exists to train with no legal risk."
    },
    "rpp-q30": {
      "type": "short",
      "accepted": [
        "ctf",
        "capture the flag"
      ],
      "explanation": "CTFs (Capture The Flag) are authorized challenges, individual or in teams, often timed."
    },
    "rpp-q31": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Goals, documentation and autonomous reproduction consolidate learning. Copying without understanding teaches nothing.",
      "whyWrong": {
        "d": "It teaches nothing."
      }
    },
    "rpp-q32": {
      "type": "open",
      "model": "I set up a few virtual machines on a virtual network isolated from the rest of my network, with no access to real systems. I use targets designed for training or that I install myself, with snapshots to return to a known state. I start with simple targets then increase the difficulty. I set goals per session, note each step as for a report and redo alone what I understood. I use authorized training platforms for variety. I never test a system that does not belong to me or for which I lack authorization.",
      "criteria": [
        "The lab is isolated from the real network.",
        "Authorized targets and snapshots are used.",
        "Progression and documentation of challenges are planned.",
        "The ban on testing unauthorized systems is recalled."
      ],
      "explanation": "A good lab is isolated, reproducible and feeds a documented progression."
    },
    "rpp-q33": {
      "type": "single",
      "correct": "c",
      "explanation": "Written authorization specifies the scope, period and methods: it distinguishes a professional test from an intrusion.",
      "whyWrong": {
        "d": "An oral agreement is not a written, traceable authorization.",
        "b": "A forum cannot authorize.",
        "a": "Good intentions are not enough."
      }
    },
    "rpp-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "It is protected: the report mentions the existence and type of data without reproducing it, in line with the mission’s rules.",
      "whyWrong": {
        "a": "That exposes the data.",
        "d": "That exposes the data.",
        "c": "That exposes the data."
      }
    },
    "rpp-q35": {
      "type": "single",
      "correct": "d",
      "explanation": "Bodies set the permitted tools, forbid outside assistance and require confidentiality of the subject.",
      "whyWrong": {
        "a": "That is forbidden.",
        "c": "That is forbidden.",
        "b": "There are limits."
      }
    },
    "rpp-q36": {
      "type": "single",
      "correct": "a",
      "explanation": "A breach can invalidate the result: the rules must be read before the test and followed.",
      "whyWrong": {
        "c": "They do matter.",
        "b": "They apply to everyone.",
        "d": "They are never lifted."
      }
    },
    "rpp-q37": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The confidentiality agreement applies after the test: disclosing the content exposes you to sanctions."
    },
    "rpp-q38": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Prosecution, loss of reputation and exclusion are possible. An unauthorized test is never rewarded as of right.",
      "whyWrong": {
        "a": "An unauthorized test earns no reward: it exposes you to sanctions."
      }
    },
    "rpp-q39": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Scope, data protection and reporting are expected. Keeping access after the mission is unacceptable.",
      "whyWrong": {
        "c": "It is unacceptable."
      }
    },
    "rpp-q40": {
      "type": "short",
      "accepted": [
        "scope",
        "the scope"
      ],
      "explanation": "The scope sets what can be tested: leaving it engages the tester’s responsibility."
    },
    "rpp-q42": {
      "type": "single",
      "correct": "b",
      "explanation": "Without the command and a timed proof the step cannot be reproduced nor graded.",
      "whyWrong": {
        "a": "It does not help to reproduce the result.",
        "d": "The brand is of no use in this case.",
        "c": "That count documents no proof."
      }
    },
    "rpp-q43": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A time box per path avoids losing everything on one point; return later with fresh eyes."
    }
  },
};
