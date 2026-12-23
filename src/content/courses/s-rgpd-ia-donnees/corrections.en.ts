// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-rgpd-ia-donnees",
  questions: {
    "rgi-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Dataset constitution, training, testing, inference and logging are distinct processing operations, each with its purpose and legal basis.",
      "whyWrong": {
        "a": "An AI project is not limited to one global processing.",
        "b": "The GDPR applies to AI, with no exception regime.",
        "c": "A configuration file does not describe a processing."
      }
    },
    "rgi-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "Prompts, documents supplied and results fall under the deployment and inference phase.",
      "whyWrong": {
        "a": "Hardware manufacturing has nothing to do with prompts.",
        "c": "Drafting a licence has nothing to do with prompts.",
        "d": "Backing up test servers has nothing to do with prompts."
      }
    },
    "rgi-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "The provider processes data on behalf of its customer; it may however be a controller for its own purposes.",
      "whyWrong": {
        "c": "The end user is not the processor of the processing.",
        "b": "The accountant has no role in this processing.",
        "d": "The delivery driver has no role in processing the data."
      }
    },
    "rgi-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "The legal basis (Article 6) and the purpose are chosen before processing and documented for each phase.",
      "whyWrong": {
        "d": "The product name has no link with lawfulness.",
        "b": "The interface colour has no link with lawfulness.",
        "a": "The number of servers has no link with lawfulness."
      }
    },
    "rgi-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "The AI Act sets requirements on systems; the lawfulness of personal data processing remains subject to GDPR Article 6.",
      "whyWrong": {
        "a": "No processing becomes lawful solely because of the AI Act.",
        "c": "Company size has no effect on this point.",
        "b": "Entry into force does not change this answer."
      }
    },
    "rgi-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "Reuse requires examining compatibility with the original purpose and, if needed, finding a new basis.",
      "whyWrong": {
        "a": "Models have no rule of their own on customer data.",
        "d": "A contract does not forbid all data processing.",
        "c": "Training is not illegal in principle."
      }
    },
    "rgi-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "By determining a purpose itself, it acts as controller for it and must have a legal basis.",
      "whyWrong": {
        "d": "A processor acts only on the customer’s instructions.",
        "b": "A provider is not a supervisory authority.",
        "a": "It does process personal data."
      }
    },
    "rgi-q8": {
      "type": "single",
      "correct": "a",
      "explanation": "They jointly determine purposes and means: an Article 26 arrangement must allocate their responsibilities.",
      "whyWrong": {
        "d": "A processor acts only on instructions.",
        "b": "A processing always has at least one controller.",
        "c": "They are not supervisory authorities."
      }
    },
    "rgi-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "You must document the interest pursued, the necessity and the impact on people and their reasonable expectations.",
      "whyWrong": {
        "b": "Consent is another legal basis.",
        "c": "A vendor’s authorization is not a legal condition.",
        "a": "Legitimate interest is not a free pass."
      }
    },
    "rgi-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "Being accessible online does not remove the obligation of legal basis, information and minimization.",
      "whyWrong": {
        "b": "Public data remains personal data.",
        "a": "Being an employee is not the criterion.",
        "d": "Volume does not exempt from the regulation."
      }
    },
    "rgi-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "An approved offer with contract, processing location and retention makes the compliant route simpler than the wild one.",
      "whyWrong": {
        "c": "A ban with no alternative moves the problem.",
        "d": "Without rules, uses drift.",
        "a": "A collective sanction creates no control."
      }
    },
    "rgi-q12": {
      "type": "single",
      "correct": "a",
      "explanation": "Masking reduces the personal data transmitted; it replaces neither the contract nor informing people.",
      "whyWrong": {
        "b": "Filtering does not encrypt the model conversation.",
        "c": "The processing contract remains necessary.",
        "d": "Informing people remains necessary."
      }
    },
    "rgi-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "The impact assessment is prior and is updated when the processing evolves.",
      "whyWrong": {
        "c": "Waiting for a complaint is too late.",
        "d": "It is not limited to a fixed annual rhythm.",
        "b": "An external provider does not exempt the controller."
      }
    },
    "rgi-q14": {
      "type": "single",
      "correct": "c",
      "explanation": "Bias, errors, sensitive inferences, memorization and extraction are among the risks to individuals.",
      "whyWrong": {
        "a": "A logo colour is not a risk to individuals.",
        "b": "A commercial name is not a risk to individuals.",
        "d": "A licence price is not a risk to individuals."
      }
    },
    "rgi-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "Removing data from a trained model is hard: it must be anticipated (minimization, memorization tests, retraining).",
      "whyWrong": {
        "b": "Access to logs does not present this technical difficulty.",
        "a": "The reply deadline is not the difficulty specific to models.",
        "c": "Initial information is given before processing."
      }
    },
    "rgi-q16": {
      "type": "single",
      "correct": "b",
      "explanation": "It protects against decisions based solely on automated processing, except under framed exceptions with safeguards.",
      "whyWrong": {
        "a": "Article 22 does not prohibit all use of AI.",
        "c": "It does not concern all data collection.",
        "d": "It does not concern storage in the Union."
      }
    },
    "rgi-q17": {
      "type": "single",
      "correct": "c",
      "explanation": "These AI-specific attacks fall under Article 32: measures suited to the risk and the ability to demonstrate it.",
      "whyWrong": {
        "a": "They strengthen the security obligation, they do not extinguish it.",
        "d": "They do not exempt from an impact assessment.",
        "b": "They do not create a transfer outside the Union by themselves."
      }
    },
    "rgi-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "A merely formal human oversight is not enough to leave the scope of Article 22: the review must be real.",
      "whyWrong": {
        "c": "An approval without review is not a real human decision.",
        "a": "Article 22 remains applicable.",
        "d": "The GDPR continues to apply."
      }
    },
    "rgi-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "The two analyses partly overlap: a common file avoids duplicates while keeping each text’s requirements.",
      "whyWrong": {
        "d": "Each text keeps its own requirements.",
        "b": "Writing them with no link creates duplicates and contradictions.",
        "c": "Waiting for an incident contradicts their prior nature."
      }
    },
    "rgi-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "The 2026 omnibus notably postponed the Annex III deadline to 2 December 2027: an unchecked date can become false.",
      "whyWrong": {
        "c": "The GDPR has official dates.",
        "a": "Dates are published in the Official Journal of the Union.",
        "b": "Deployers must also know the deadlines."
      }
    },
    "rgi-q21": {
      "type": "single",
      "correct": "b",
      "explanation": "Ruling out less intrusive alternatives and applying minimization and filtering reduces the impact on people.",
      "whyWrong": {
        "c": "Unlimited retention worsens the impact.",
        "d": "Removing the right to object worsens the impact.",
        "a": "No information worsens the impact."
      }
    },
    "rgi-q22": {
      "type": "single",
      "correct": "a",
      "explanation": "A tracked training (content, dates, participants) proves that usage rules were communicated and understood.",
      "whyWrong": {
        "c": "Training does not replace a processing contract.",
        "b": "Filtering remains useful alongside training.",
        "d": "The record of processing remains mandatory."
      }
    },
    "rgi-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Each phase has its purposes, data and actors. A year-end party is not one.",
      "whyWrong": {
        "d": "The year-end party is not a phase of the AI project."
      }
    },
    "rgi-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Interest, necessity and impact are the central elements. The provider’s turnover is not one.",
      "whyWrong": {
        "a": "The provider’s turnover is not part of the balancing."
      }
    },
    "rgi-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Approved tools, bans and limited retention make up the policy. The right to paste anything contradicts it.",
      "whyWrong": {
        "c": "Allowing everything with no limit removes control over data."
      }
    },
    "rgi-q26": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Human intervention, expressing a view and contesting are expected safeguards. Banning any explanation contradicts them.",
      "whyWrong": {
        "a": "Banning any explanation deprives the person of the means to contest."
      }
    },
    "rgi-q27": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "Both texts apply in parallel; the AI Act is not a legal basis and does not exempt from the GDPR.",
      "whyWrong": {
        "a": "Complying with one text does not exempt from the other.",
        "b": "The AI Act does not replace the GDPR DPIA."
      }
    },
    "rgi-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Each phase has its purpose and must have its documented legal basis."
    },
    "rgi-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "It is a processing and, if the tool is external, a disclosure to a processor or a third party."
    },
    "rgi-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Roles depend on purposes: the contract must reflect this reality."
    },
    "rgi-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The review must be real, with the ability to contest; otherwise the decision may remain solely automated."
    },
    "rgi-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It requires a documented balancing of the interest, necessity and impact."
    },
    "rgi-q33": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Both texts apply in parallel; the AI Act is not a legal basis and does not exempt from the GDPR."
    },
    "rgi-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Complying with the AI Act does not exempt from the GDPR; each text keeps its obligations."
    },
    "rgi-q35": {
      "type": "short",
      "accepted": [
        "DPIA",
        "dpia",
        "AIPD",
        "aipd"
      ],
      "explanation": "The DPIA (AIPD in French) assesses risks to individuals before a high-risk processing."
    },
    "rgi-q36": {
      "type": "short",
      "accepted": [
        "22",
        "article 22",
        "Article 22"
      ],
      "explanation": "Article 22 protects against decisions based solely on automated processing with significant effects."
    },
    "rgi-q37": {
      "type": "short",
      "accepted": [
        "processor",
        "the processor",
        "data processor"
      ],
      "explanation": "The processor acts on the controller’s instructions and is bound by an Article 28 contract."
    },
    "rgi-q38": {
      "type": "short",
      "accepted": [
        "extraction",
        "inversion",
        "model extraction"
      ],
      "explanation": "Model extraction and inversion are AI-specific attacks that fall under Article 32."
    },
    "rgi-q39": {
      "type": "open",
      "model": "I describe the phases and roles: the company is the customers’ processor for the service, but becomes a controller for the new training purpose. I examine the compatibility of purposes, then look for a suitable legal basis, for example legitimate interest with a documented balancing, or customers’ authorization, or synthetic or anonymized data. I apply minimization, identifier filtering, informing customers and a simple right to object. I carry out a DPIA if the risk is high and update the record.",
      "criteria": [
        "Phases and roles are distinguished.",
        "The compatibility of purposes is examined.",
        "A legal basis or alternative is proposed.",
        "Minimization, information and DPIA are mentioned."
      ],
      "explanation": "Reusing customers’ data to train a model is a new purpose that requires its own basis."
    },
    "rgi-q40": {
      "type": "open",
      "model": "I identify the risks: disclosure to a third party with no contract, loss of control over retention and reuse, unframed transfers. I propose a list of approved tools under a processing contract with processing location and limited retention, usage rules that ban sensitive data in non-validated tools, identifier masking, user training, a reporting procedure and an update of the record of processing. I plan evidence: contracts, signed policy, training log and filtering tests.",
      "criteria": [
        "GDPR risks are identified.",
        "A list of approved tools is proposed.",
        "Usage rules and masking are described.",
        "Evidence is listed."
      ],
      "explanation": "The answer combines a legitimate alternative, rules, training and evidence."
    },
    "rgi-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "Health is a special category: without a suitable basis and safeguards, do not send it.",
      "whyWrong": {
        "b": "The wording style raises no issue.",
        "a": "The type of task is not the issue.",
        "c": "Sending data does count as processing."
      }
    },
    "rgi-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The person must be able to obtain human intervention, state their view and contest."
    }
  },
};
