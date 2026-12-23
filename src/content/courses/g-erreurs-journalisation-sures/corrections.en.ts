// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "g-erreurs-journalisation-sures",
  questions: {
    "g-err-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "With no possible check, refuse: an outage must not become an authorisation.",
      "whyWrong": {
        "b": "The avoided inconvenience costs a security hole.",
        "c": "Their administrator status is not verified either.",
        "d": "Processing would continue with no control at all."
      }
    },
    "g-err-q2": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The program then carries on in an unknown state and real defects stay invisible."
    },
    "g-err-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "A single point logs the error and returns a neutral answer consistently.",
      "whyWrong": {
        "d": "That would lie about the operation succeeding.",
        "a": "Nobody would know it ever happened.",
        "b": "Internal details would be exposed."
      }
    },
    "g-err-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "The function has no security stake: the service can degrade without it.",
      "whyWrong": {
        "c": "Identity would no longer be established.",
        "a": "Data would be open to anyone.",
        "b": "Money could be lost."
      }
    },
    "g-err-q5": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A non-empty string or object would evaluate as true without this strict comparison."
    },
    "g-err-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "A considered choice is coded and tested; a choice under pressure tends to open up.",
      "whyWrong": {
        "a": "Haste pushes towards opening everything.",
        "c": "The damage would already be done.",
        "d": "The failure may happen well before then."
      }
    },
    "g-err-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "The reference allows the detail to be found without revealing anything.",
      "whyWrong": {
        "d": "It reveals paths and libraries.",
        "c": "It describes the database structure.",
        "a": "It often contains secrets."
      }
    },
    "g-err-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "Distinct answers allow accounts to be enumerated. Password reset follows the same rule.",
      "whyWrong": {
        "b": "Speed is not the goal.",
        "c": "Storage is a separate matter.",
        "a": "Failures must on the contrary be logged."
      }
    },
    "g-err-q9": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Skipping the hash computation for an unknown account can be measured from outside."
    },
    "g-err-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "Some even offer a console able to execute code. Check the configuration actually deployed.",
      "whyWrong": {
        "b": "Debugging adds no encryption.",
        "d": "The application keeps working.",
        "a": "Logs are not deleted."
      }
    },
    "g-err-q11": {
      "type": "short",
      "accepted": [
        "stack trace",
        "stacktrace"
      ],
      "explanation": "The stack trace helps the team, but also informs an attacker."
    },
    "g-err-q12": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "These details guide the choice of a suitable attack. Keep it on the server side only.",
      "whyWrong": {
        "a": "A trace holds nothing of the kind.",
        "e": "That data is not in the code."
      }
    },
    "g-err-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Intermediate states such as a debit without credit are avoided.",
      "whyWrong": {
        "b": "Encryption is another mechanism.",
        "c": "Performance is not what it promises.",
        "d": "Identity is checked elsewhere."
      }
    },
    "g-err-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "The context manager releases the resource on exit, for whatever reason.",
      "whyWrong": {
        "a": "A loop repeats and releases nothing.",
        "d": "It performs no action.",
        "c": "It only prints text."
      }
    },
    "g-err-q15": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Blocked requests pile up and hold connections and threads. Set a duration suited to each dependency."
    },
    "g-err-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "A lost reply does not say whether the operation happened: repeating it must have no double effect.",
      "whyWrong": {
        "c": "Message length is not at stake.",
        "d": "The trace remains necessary.",
        "b": "Currency is not concerned."
      }
    },
    "g-err-q17": {
      "type": "short",
      "accepted": [
        "idempotent"
      ],
      "explanation": "Idempotence makes retries after errors harmless. A request identifier helps implement it."
    },
    "g-err-q18": {
      "type": "single",
      "correct": "d",
      "explanation": "Cleanup must be written for the error path as much as for success.",
      "whyWrong": {
        "b": "The data would be exposed.",
        "a": "That would be direct disclosure.",
        "c": "The risk would become lasting."
      }
    },
    "g-err-q19": {
      "type": "single",
      "correct": "c",
      "explanation": "Logs travel and are retained: a written secret stays exposed for long.",
      "whyWrong": {
        "d": "Time is essential to any investigation.",
        "a": "The outcome is the key information.",
        "b": "It attributes without revealing a secret."
      }
    },
    "g-err-q20": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "These facts allow abuse to be spotted and reconstructed. Check intermediary logs as well.",
      "whyWrong": {
        "c": "Noise with no security value.",
        "b": "Informs about no sensitive action."
      }
    },
    "g-err-q21": {
      "type": "single",
      "correct": "d",
      "explanation": "The authorisation header or form password would be copied along.",
      "whyWrong": {
        "c": "Conversion works, which is the problem.",
        "b": "The network is not the issue.",
        "a": "A log does not hold business state."
      }
    },
    "g-err-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "Named fields allow reliable filtering and correlation. A common format simplifies correlation.",
      "whyWrong": {
        "a": "It is often larger.",
        "d": "Structure does not protect content.",
        "c": "Retention still has to be decided."
      }
    },
    "g-err-q23": {
      "type": "truefalse",
      "correct": true,
      "explanation": "What is not written can neither leak nor be copied elsewhere."
    },
    "g-err-q24": {
      "type": "single",
      "correct": "c",
      "explanation": "These fields suffice to detect repeated attempts without exposing a secret.",
      "whyWrong": {
        "b": "The attempted password is often nearly the right one.",
        "d": "A token allows a session to be taken over.",
        "a": "It holds the password in clear."
      }
    },
    "g-err-q25": {
      "type": "single",
      "correct": "a",
      "explanation": "A newline in input creates a line that looks genuine. An investigation may then follow false facts.",
      "whyWrong": {
        "c": "No resource is added.",
        "b": "Encryption is not concerned.",
        "d": "Nothing is fixed, quite the opposite."
      }
    },
    "g-err-q26": {
      "type": "single",
      "correct": "b",
      "explanation": "A structured formatter escapes newlines and keeps the data within its field.",
      "whyWrong": {
        "c": "A line break fits within the first hundred.",
        "d": "That neutralises nothing.",
        "a": "The useful information would be lost."
      }
    },
    "g-err-q27": {
      "type": "truefalse",
      "correct": false,
      "explanation": "An intruder controlling it would erase their trail: shipping must be append-only."
    },
    "g-err-q28": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Refusal, discretion and a trace are the three expected effects. Automate this check in the test pipeline.",
      "whyWrong": {
        "e": "That would leak internal information.",
        "b": "A handled outage needs no restart."
      }
    },
    "g-err-q29": {
      "type": "single",
      "correct": "d",
      "explanation": "The information is kept, frequency included, without saturating storage.",
      "whyWrong": {
        "b": "You would go blind in the middle of an attack.",
        "a": "Evidence would be destroyed.",
        "c": "That exposes details without helping the disk."
      }
    },
    "g-err-q30": {
      "type": "open",
      "model": "The error is swallowed and the action runs without a check. Catch expected errors, refuse, log without secrets, let the rest rise, and add an outage test.",
      "criteria": [
        "Identifies the fail-open",
        "Refuses and logs",
        "Plans a test"
      ],
      "explanation": "The shortest code is the most dangerous here: it turns every failure into consent."
    },
    "g-err-q31": {
      "type": "open",
      "model": "Revoke the affected sessions, fix the code to mask, purge copies according to the rules, restrict access, check for suspicious use and add an automated check.",
      "criteria": [
        "Revokes the tokens",
        "Fixes the source",
        "Handles copies and monitors"
      ],
      "explanation": "The secret has already travelled: fixing the source is not enough, it must be invalidated."
    },
    "g-err-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "Support links the complaint to the technical detail without exposing anything.",
      "whyWrong": {
        "d": "It grants no access.",
        "a": "It does not protect transport.",
        "b": "Traffic is tracked with separate tools."
      }
    },
    "g-err-q33": {
      "type": "single",
      "correct": "a",
      "explanation": "No answer is not consent; retries stay bounded. The refusal policy applies to slowness too.",
      "whyWrong": {
        "d": "Nothing has been confirmed.",
        "c": "The check would never have happened.",
        "b": "That would exhaust resources."
      }
    },
    "g-err-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Each extra item increases the impact of a leak and the legal obligations."
    },
    "g-err-q35": {
      "type": "single",
      "correct": "d",
      "explanation": "Code never executed often holds bugs, and here they affect security.",
      "whyWrong": {
        "a": "A test removes no outage.",
        "b": "Logs remain necessary in production.",
        "c": "Performance is not the point."
      }
    },
    "g-err-q36": {
      "type": "single",
      "correct": "b",
      "explanation": "It makes the safe behaviour the same for every unexpected error in the application.",
      "whyWrong": {
        "d": "With no record nothing can be analysed.",
        "a": "Failure would become a free pass.",
        "c": "Internal information would leak."
      }
    },
    "g-err-q37": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "e"
      ],
      "explanation": "The first three patterns hide the failure, permit the action or disclose internal detail.",
      "whyWrong": {
        "d": "That is good practice instead.",
        "a": "That test protects against the problem."
      }
    },
    "g-err-q38": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Serious events drown in the mass of entries: the levels must tell them apart."
    },
    "g-err-q39": {
      "type": "single",
      "correct": "a",
      "explanation": "While it stays down, checks are either missing or legitimate users are blocked.",
      "whyWrong": {
        "d": "That is an ordinary input mistake.",
        "b": "An isolated case is commonplace.",
        "c": "That is normal operation."
      }
    },
    "g-err-q40": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It spots patterns but knows nothing of each function’s business stake."
    },
    "g-err-q41": {
      "type": "single",
      "correct": "c",
      "explanation": "The timeout frees resources and the planned refusal or degradation applies.",
      "whyWrong": {
        "d": "Resources would eventually run out.",
        "b": "The third party’s load would get worse.",
        "a": "Visibility on the incident would be lost."
      }
    },
    "g-err-q42": {
      "type": "single",
      "correct": "d",
      "explanation": "Without release on the error path, later operations stay blocked.",
      "whyWrong": {
        "a": "A lock does not protect source code.",
        "c": "Hardware is not concerned.",
        "b": "Read permissions are separate."
      }
    }
  },
};
