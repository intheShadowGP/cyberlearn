// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "h-rapport-remediation",
  questions: {
    "h-rep-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "It explains the risk and expected decisions without technical depth.",
      "whyWrong": {
        "b": "The technical detail is meant for them.",
        "d": "A tool decides nothing.",
        "c": "The report is confidential and internal."
      }
    },
    "h-rep-q2": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It was not examined: the report must say so clearly to avoid false assurance."
    },
    "h-rep-q3": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "e"
      ],
      "explanation": "These say what the results are worth and how far they reach.",
      "whyWrong": {
        "b": "Information with no bearing on result coverage.",
        "d": "Of no use to the reader."
      }
    },
    "h-rep-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "The body stays readable; reference material is available separately.",
      "whyWrong": {
        "b": "It belongs at the beginning.",
        "a": "Critical findings are highlighted.",
        "c": "That document has no place there."
      }
    },
    "h-rep-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Without written authorisation and a defined scope, the test is illegal.",
      "whyWrong": {
        "a": "It grants no right.",
        "d": "Public does not mean testable.",
        "c": "A score describes a flaw, not a right."
      }
    },
    "h-rep-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "Another person can redo the steps and observe the same result.",
      "whyWrong": {
        "d": "Theory does not show the site is affected.",
        "b": "A tool can be wrong.",
        "a": "A rating provides no evidence."
      }
    },
    "h-rep-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "Evidence shows the flaw without reproducing the data; the account must be protected.",
      "whyWrong": {
        "c": "That would worsen the leak.",
        "d": "Out of scope and intrusive.",
        "b": "The secret would spread further."
      }
    },
    "h-rep-q8": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Where, what results and how to fix make the finding actionable.",
      "whyWrong": {
        "e": "Does not help fix anything.",
        "b": "No effect on handling."
      }
    },
    "h-rep-q9": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Output may be a false positive: verify and explain real impact."
    },
    "h-rep-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "Demonstrating does not require copying: limit people’s exposure.",
      "whyWrong": {
        "b": "That would create a leak.",
        "a": "Disproportionate and dangerous collection.",
        "d": "No reason to target people."
      }
    },
    "h-rep-q11": {
      "type": "short",
      "accepted": [
        "false positive",
        "a false positive"
      ],
      "explanation": "A false positive must be ruled out by manual verification before reporting."
    },
    "h-rep-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "It ignores the organisation’s particular context, which must be added.",
      "whyWrong": {
        "c": "The score knows nothing of your finances.",
        "d": "Duration is not part of it.",
        "a": "It judges nobody."
      }
    },
    "h-rep-q13": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The chain must be described, since rating them separately underestimates the risk."
    },
    "h-rep-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "Exposure and data sensitivity raise real impact. Write that reason next to the rating.",
      "whyWrong": {
        "a": "Discovery date measures no risk.",
        "c": "Being hidden does not make it worse.",
        "b": "The base score will not move."
      }
    },
    "h-rep-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "The organisation must be able to react and preserve evidence immediately.",
      "whyWrong": {
        "a": "The intrusion would continue for days.",
        "b": "That is outside your mandate and risky.",
        "c": "Evidence would be destroyed."
      }
    },
    "h-rep-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "The score runs from 0 to 10 with associated qualitative levels.",
      "whyWrong": {
        "b": "That five-step scale belongs to other grids.",
        "c": "The scale is ten times shorter.",
        "d": "CVSS uses no letters."
      }
    },
    "h-rep-q17": {
      "type": "short",
      "accepted": [
        "CVSS"
      ],
      "explanation": "CVSS, the Common Vulnerability Scoring System, gives a common severity language."
    },
    "h-rep-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "It says what to change, where, and can be verified. A developer must be able to act without calling the tester back.",
      "whyWrong": {
        "d": "Nobody knows what to do.",
        "a": "No verifiable action.",
        "b": "That does not treat the cause."
      }
    },
    "h-rep-q19": {
      "type": "single",
      "correct": "b",
      "explanation": "A central mechanism stops the eleventh page repeating the mistake.",
      "whyWrong": {
        "d": "The cause would remain and recur.",
        "a": "The service would be lost.",
        "c": "The address remains reachable."
      }
    },
    "h-rep-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "It reduces risk meanwhile: access restriction, filtering, monitoring.",
      "whyWrong": {
        "b": "The risk would remain whole.",
        "a": "The problem does not vanish.",
        "c": "The score describes the flaw, not the schedule."
      }
    },
    "h-rep-q21": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Verification enables retesting and avoids cosmetic fixes. It also gives a criterion for closing the ticket."
    },
    "h-rep-q22": {
      "type": "short",
      "accepted": [
        "root cause",
        "the root cause"
      ],
      "explanation": "Fixing the root cause prevents the same defect reappearing elsewhere."
    },
    "h-rep-q23": {
      "type": "single",
      "correct": "b",
      "explanation": "Replay the steps and variants to confirm the flaw is gone. It conditions closing the finding.",
      "whyWrong": {
        "c": "It would verify nothing.",
        "a": "Nobody targets the tester during a retest.",
        "d": "It still requires authorisation."
      }
    },
    "h-rep-q24": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The fix may be incomplete or not deployed: only a retest shows it."
    },
    "h-rep-q25": {
      "type": "single",
      "correct": "c",
      "explanation": "Acceptance is a recorded decision, taken at the right level and limited in time.",
      "whyWrong": {
        "d": "Nothing would be recorded or owned.",
        "a": "The risk would be hidden.",
        "b": "Saying nothing is not deciding."
      }
    },
    "h-rep-q26": {
      "type": "multi",
      "correct": [
        "c",
        "d",
        "e"
      ],
      "explanation": "Without owner or date, a finding does not move. The tracking table then becomes readable by all.",
      "whyWrong": {
        "b": "It does not help track the fix.",
        "a": "Helps track nothing."
      }
    },
    "h-rep-q27": {
      "type": "single",
      "correct": "a",
      "explanation": "The fix targeted the example, not the cause: keep the finding open with the variant.",
      "whyWrong": {
        "c": "The variant proves otherwise.",
        "d": "It was right, the fix is incomplete.",
        "b": "The risk still exists."
      }
    },
    "h-rep-q28": {
      "type": "single",
      "correct": "c",
      "explanation": "Anything added by the test is a potential door that must be closed.",
      "whyWrong": {
        "b": "They would become orphan accounts.",
        "d": "That makes no sense and would be serious.",
        "a": "That is exactly the mistake to avoid."
      }
    },
    "h-rep-q29": {
      "type": "open",
      "model": "Clear title, location, steps with two test accounts, observed result, masked evidence, confidentiality impact, server-side fix, verification; high priority because data is personal and exploitation simple.",
      "criteria": [
        "Reproducible steps and protected evidence",
        "Impact and priority justified by context",
        "Verifiable fix"
      ],
      "explanation": "The reader must be able to reproduce, understand the stakes and fix."
    },
    "h-rep-q30": {
      "type": "open",
      "model": "Explain the impact in business terms, propose compensating measures and a staged plan, request written acceptance by the accountable person with a review date, without dramatising or hiding the finding.",
      "criteria": [
        "Presents the risk in understandable terms",
        "Proposes an interim measure",
        "Obtains recorded, dated acceptance"
      ],
      "explanation": "The decision belongs to the organisation, but it must be informed and recorded."
    },
    "h-rep-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "In the wrong hands it is a manual: limit distribution and encrypt exchanges.",
      "whyWrong": {
        "d": "It need not to be sensitive.",
        "c": "A report backs up nothing.",
        "b": "A document does nothing to servers."
      }
    },
    "h-rep-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Deadlines decided together are realistic and owned by those who fix."
    },
    "h-rep-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The recommendation must say what to change and how to check it."
    },
    "h-rep-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "The title says in one sentence what is possible and for whom. Management must understand just by reading it.",
      "whyWrong": {
        "a": "It tells the reader nothing.",
        "b": "Any finding could bear it.",
        "c": "Too vague to act on."
      }
    },
    "h-rep-q35": {
      "type": "single",
      "correct": "b",
      "explanation": "The team points out misunderstood context; the tester stays responsible for conclusions.",
      "whyWrong": {
        "d": "A verified finding is not removed for comfort.",
        "a": "The meeting remains useful after the draft.",
        "c": "Permission comes before testing."
      }
    },
    "h-rep-q36": {
      "type": "single",
      "correct": "a",
      "explanation": "A finding describes a system and behaviour without judging people.",
      "whyWrong": {
        "c": "Targeting a person blocks the fix.",
        "d": "A sweeping judgement suggests no action.",
        "b": "Emotion replaces facts."
      }
    },
    "h-rep-q37": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It situates the risk and avoids undoing a measure that works."
    },
    "h-rep-q38": {
      "type": "single",
      "correct": "c",
      "explanation": "The meeting must produce decisions that someone can then track and check.",
      "whyWrong": {
        "d": "A show leads to no fix.",
        "a": "Appendices are consulted, not read aloud.",
        "b": "Without priorities nothing moves."
      }
    },
    "h-rep-q39": {
      "type": "single",
      "correct": "b",
      "explanation": "The immediate measure reduces exposure while the underlying fix is developed.",
      "whyWrong": {
        "d": "Data would stay exposed for long.",
        "c": "The reaction would be out of proportion.",
        "a": "Decision makers must be informed."
      }
    },
    "h-rep-q40": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Systems keep changing: the date ties the evidence to one precise version."
    },
    "h-rep-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "Exposure, threat or usage evolve and may make acceptance untenable.",
      "whyWrong": {
        "a": "An acceptance is limited in time.",
        "b": "That would be too late to act.",
        "c": "The tester’s career does not change the risk."
      }
    },
    "h-rep-q42": {
      "type": "single",
      "correct": "b",
      "explanation": "A recurring defect shows that cases are fixed, not their cause.",
      "whyWrong": {
        "a": "Thickness says nothing about fixes.",
        "d": "Presentation is not a result.",
        "c": "Meeting time measures nothing here."
      }
    }
  },
};
