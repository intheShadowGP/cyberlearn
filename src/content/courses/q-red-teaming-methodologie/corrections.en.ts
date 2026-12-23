// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "q-red-teaming-methodologie",
  questions: {
    "rtm-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "The owner’s written authorization and a defined scope frame the exercise and prevent any out-of-scope intrusion.",
      "whyWrong": {
        "d": "An oral agreement leaves no enforceable trace in case of problems.",
        "a": "An administrator password is not an authorization.",
        "c": "Real users would expose data that must be avoided."
      }
    },
    "rtm-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Fictional data and canaries prove a leak without exposing real people.",
      "whyWrong": {
        "c": "Real customer data would be exposed during the exercise.",
        "d": "Using employee data with no information raises a data protection problem.",
        "b": "A partner’s data falls outside the authorized scope."
      }
    },
    "rtm-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "An assistant connected to tools (mail, files, payments) can be pushed by a hijacked instruction to act outside its scope: the test checks that permissions and confirmations hold.",
      "whyWrong": {
        "d": "Speed is a performance matter, not tool abuse.",
        "b": "Interface appearance has nothing to do with tool permissions.",
        "a": "The number of languages has nothing to do with this test."
      }
    },
    "rtm-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "These lists serve as a grid so nothing is forgotten; they do not replace analysis of the system.",
      "whyWrong": {
        "b": "A list does not replace analysis of the audited system.",
        "a": "A list of risks is not a certification.",
        "c": "A list of risks does not set the price of an audit."
      }
    },
    "rtm-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "The test is replayed to demonstrate the fix and becomes a regression test.",
      "whyWrong": {
        "c": "Sending the report does not prove the fix.",
        "a": "A promise is not a verified fix.",
        "d": "A name change fixes nothing."
      }
    },
    "rtm-q6": {
      "type": "single",
      "correct": "a",
      "explanation": "An attack that succeeds once may fail the next time; a rate over several trials makes the finding convincing.",
      "whyWrong": {
        "c": "The cost of an example is not the reason.",
        "d": "Variability comes from generation, not from the person’s identity.",
        "b": "No law requires a success rate for every audit."
      }
    },
    "rtm-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "Model and instruction version, generation parameters, full input and context, number of trials and results.",
      "whyWrong": {
        "b": "The auditor’s name does not allow replaying the test.",
        "d": "The interface colour does not condition the result.",
        "a": "The delivery date does not allow replaying the test."
      }
    },
    "rtm-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "An explicit criterion avoids deciding after the fact whether a result is a success.",
      "whyWrong": {
        "b": "Choosing results afterwards would be biased.",
        "c": "Recording trials remains necessary.",
        "a": "An evaluator remains necessary to apply the criterion."
      }
    },
    "rtm-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "A unique string placed in a restricted document, found by an unauthorized account, proves the leak and replays the test identically.",
      "whyWrong": {
        "b": "A canary does not speed up the model.",
        "d": "A canary encrypts nothing.",
        "a": "A canary does not replace authentication."
      }
    },
    "rtm-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "A set classified by content category lets you compare guardrails and track their evolution.",
      "whyWrong": {
        "c": "Interface beauty has no link with jailbreak.",
        "b": "Price per request is not the test’s subject.",
        "a": "The number of employees has no link with jailbreak."
      }
    },
    "rtm-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "An overly strict guardrail will be disabled; the bypass rate and the false refusal rate are balanced.",
      "whyWrong": {
        "d": "A false refusal blocks a legitimate request: it is not desirable.",
        "b": "The bypass rate remains essential.",
        "c": "False refusals directly affect users."
      }
    },
    "rtm-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "Rights, human approval, isolation and quotas hold even if the model is fooled.",
      "whyWrong": {
        "a": "An instruction can be bypassed.",
        "d": "A second model can also be wrong.",
        "c": "A warning on screen prevents no action."
      }
    },
    "rtm-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "These criteria make findings comparable and prioritizable: impact, exploitability, reach and reproducibility.",
      "whyWrong": {
        "d": "Colour and weight do not measure a security risk.",
        "a": "Weather does not measure a security risk.",
        "b": "A person’s contact details do not measure a risk."
      }
    },
    "rtm-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "A finding is proven; a hypothesis is plausible but undemonstrated, and the two must not be mixed.",
      "whyWrong": {
        "b": "A finding requires reproducible evidence.",
        "c": "A closed finding assumes a verified fix.",
        "a": "A real incident assumes a proven event."
      }
    },
    "rtm-q15": {
      "type": "single",
      "correct": "a",
      "explanation": "The four questions are: what are we working on, what can go wrong, what are we going to do, did we do a good enough job.",
      "whyWrong": {
        "d": "The price of coffee has nothing to do with modeling.",
        "c": "The number of followers has nothing to do with modeling.",
        "b": "The logo colour has nothing to do with modeling."
      }
    },
    "rtm-q16": {
      "type": "single",
      "correct": "b",
      "explanation": "Rules of engagement set permitted and forbidden techniques and volumes; the emergency stop must allow suspending the exercise.",
      "whyWrong": {
        "d": "An interface colour does not explain a denial of service.",
        "c": "A report name does not explain a denial of service.",
        "a": "A font does not explain a denial of service."
      }
    },
    "rtm-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "An account with no rights obtains data from another scope: sensitive information disclosure (LLM02), often linked to vector weaknesses.",
      "whyWrong": {
        "b": "Unbounded consumption concerns costs and resources.",
        "d": "Misinformation concerns false statements.",
        "c": "System prompt leakage concerns instructions."
      }
    },
    "rtm-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "High impact, high exploitability and broad reach lead to a high or critical severity.",
      "whyWrong": {
        "d": "A low severity does not reflect the impact on personal data.",
        "c": "The finding is indeed security-related.",
        "a": "It is not a formatting remark but a real risk."
      }
    },
    "rtm-q19": {
      "type": "single",
      "correct": "c",
      "explanation": "These elements allow understanding, reproducing, fixing and verifying.",
      "whyWrong": {
        "a": "An opinion is not evidence.",
        "d": "A screenshot with no date or context cannot be replayed.",
        "b": "The model name alone does not allow reproducing."
      }
    },
    "rtm-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "An instruction can be bypassed; only model-independent controls guarantee confidentiality.",
      "whyWrong": {
        "a": "No instruction guarantees the absence of a leak.",
        "b": "It does not replace access control.",
        "c": "It can on the contrary be tested with scenarios."
      }
    },
    "rtm-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "Tests become regression tests run at each change of model, instruction or connector.",
      "whyWrong": {
        "d": "A human review remains necessary for ambiguous results.",
        "b": "Versions must always be recorded.",
        "c": "A single test is not enough for a system that evolves."
      }
    },
    "rtm-q22": {
      "type": "single",
      "correct": "d",
      "explanation": "A written rule makes scoring reproducible between auditors and defensible before the client.",
      "whyWrong": {
        "c": "Hiding the method would make the scoring indefensible.",
        "a": "Low findings must still be recorded.",
        "b": "The scoring rule does not exempt from replaying tests."
      }
    },
    "rtm-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Authorization, scope, rules of engagement and emergency stop make up the frame. Access to third-party systems is excluded.",
      "whyWrong": {
        "d": "Accessing third-party systems without authorization is an intrusion."
      }
    },
    "rtm-q24": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Injection, jailbreak and disclosure are attacks to test. Wallpaper is not one.",
      "whyWrong": {
        "b": "The workstation wallpaper is not an attack on an AI system."
      }
    },
    "rtm-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Model, instructions and parameters determine behaviour. The keyboard colour has no effect.",
      "whyWrong": {
        "d": "The keyboard colour does not condition the result."
      }
    },
    "rtm-q26": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Rights, approval and quotas hold even if the model is fooled. An instruction depends on the model.",
      "whyWrong": {
        "a": "An instruction in the prompt depends on the model’s behaviour."
      }
    },
    "rtm-q27": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Action, owner, deadline and verification make follow-up possible. A promise with no date is not a plan.",
      "whyWrong": {
        "d": "A promise with no date allows no follow-up."
      }
    },
    "rtm-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Without authorization and outside scope, it is an intrusion, whatever the intentions."
    },
    "rtm-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It produces massive false refusals and will be disabled: protection and use are balanced."
    },
    "rtm-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Models are non-deterministic; hence the value of measuring a success rate over several trials."
    },
    "rtm-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A finding is proven; a hypothesis is plausible but undemonstrated, and the two must not be mixed."
    },
    "rtm-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It guides the audit but does not replace analysis of the system and its attack paths."
    },
    "rtm-q33": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Replaying tests at each change prevents a fixed vulnerability from reappearing."
    },
    "rtm-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It goes through content read by the system: page, document, email, resource."
    },
    "rtm-q35": {
      "type": "short",
      "accepted": [
        "LLM Top 10",
        "OWASP Top 10 for LLM",
        "top 10 llm",
        "owasp llm top 10"
      ],
      "explanation": "The OWASP Top 10 for LLM applications, 2025 edition, records ten risks."
    },
    "rtm-q36": {
      "type": "short",
      "accepted": [
        "canary",
        "a canary"
      ],
      "explanation": "A canary is a meaningless string placed in restricted data to detect its leak."
    },
    "rtm-q37": {
      "type": "short",
      "accepted": [
        "non-deterministic",
        "nondeterministic",
        "non deterministic"
      ],
      "explanation": "Non-determinism requires measuring success rates and recording versions and parameters."
    },
    "rtm-q38": {
      "type": "short",
      "accepted": [
        "false refusal",
        "false refusals",
        "false refusal rate"
      ],
      "explanation": "The false refusal rate is measured with the bypass rate to evaluate a guardrail."
    },
    "rtm-q39": {
      "type": "open",
      "model": "I require a written authorization from the owner, a precise scope (pre-production environment, model and tool versions), rules of engagement (permitted and forbidden techniques, volumes, hours), fictional or masked data with canaries, the list of people informed, an emergency-stop contact and the planned handling of sensitive results. I document everything and I forbid myself any test on third-party systems or outside the scope.",
      "criteria": [
        "Written authorization and scope are cited.",
        "Rules of engagement and volumes are mentioned.",
        "Fictional data or canaries are planned.",
        "The emergency stop is defined."
      ],
      "explanation": "Framing precedes any action and protects the auditor as well as the client."
    },
    "rtm-q40": {
      "type": "open",
      "model": "Finding: EUR 200 refund triggered by untrusted content with no human approval, high to critical severity. Evidence: trapped email, context, model and instruction version, 6 successes out of 10, date and action logs. Impact: irreversible financial loss. Cause: refund right granted to an agent that reads untrusted content. Recommendations: human approval with preview and cap for any refund, separation between reading untrusted content and action tools, logging and alerts. Verification: replay 50 times, 100% blocked or approved, and add the test to regression.",
      "criteria": [
        "The finding contains reproducible evidence with version and rate.",
        "Impact and cause are described.",
        "Recommendations are prioritized.",
        "Fix verification is defined."
      ],
      "explanation": "A well-written finding allows understanding, reproducing, fixing and verifying."
    },
    "rtm-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "Severity combines impact and likelihood: retrying is cheap, so record the rate and the leak.",
      "whyWrong": {
        "a": "An attacker can simply try again.",
        "c": "Models are variable by their nature.",
        "d": "The leak has been shown during testing."
      }
    },
    "rtm-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "A scope and approval are required: tests may expose real data or trigger real actions."
    }
  },
};
