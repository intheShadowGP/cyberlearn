// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-rgpd-pratique",
  questions: {
    "rgp-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "The controller decides the why and the how. The processor acts only on its documented instructions.",
      "whyWrong": {
        "b": "The processor executes; if it decides purposes, it becomes a controller for that processing.",
        "d": "The authority checks compliance; it does not define processing.",
        "c": "The data subject exercises rights over their data without deciding the processing."
      }
    },
    "rgp-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "The host processes data on behalf of its customer and on its instructions: it is a processor and must comply with Article 28 and security obligations.",
      "whyWrong": {
        "d": "It does not decide purposes, so it is not a controller.",
        "b": "It has no supervisory power over organizations.",
        "a": "A processor has its own obligations; it is not a mere third party."
      }
    },
    "rgp-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "Article 6 lists six: consent, contract, legal obligation, vital interests, public interest task, legitimate interests.",
      "whyWrong": {
        "a": "Three is too few: the list covers more situations.",
        "c": "Nine does not match Article 6’s list.",
        "b": "Twelve does not match Article 6’s list either."
      }
    },
    "rgp-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "Article 12 provides for an answer within one month of receiving the request, extendable by two months in the cases provided.",
      "whyWrong": {
        "a": "Forty-eight hours is not a period provided by the regulation.",
        "c": "One year is far too long for the default answer.",
        "d": "Seventy-two hours is the breach notification deadline, not the rights deadline."
      }
    },
    "rgp-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "The deadline runs as soon as the controller becomes aware of the breach, weekends included. One does not wait for the end of the investigation or a working day.",
      "whyWrong": {
        "b": "The real date of the attack may be earlier; it does not trigger the deadline.",
        "d": "Waiting for the end of the investigation would delay notification, which can be completed later.",
        "a": "The regulation does not speak of working days."
      }
    },
    "rgp-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "When several organizations jointly determine purposes and means, they are joint controllers and define their respective responsibilities (Article 26).",
      "whyWrong": {
        "a": "A processor does not act on purposes it determines itself.",
        "c": "Size does not determine qualification: the decisions taken do.",
        "d": "The regulation applies as soon as personal data is processed."
      }
    },
    "rgp-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "The law requires keeping these documents: legal obligation grounds the processing, with no need and no possibility to ask for consent.",
      "whyWrong": {
        "b": "Consent does not fit an obligation imposed by law.",
        "c": "Vital interests target emergencies, unrelated to accounting.",
        "d": "Public interest tasks concern public bodies in their mission."
      }
    },
    "rgp-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "Consent must be freely given. Facing an employer, dependence can prevent a real refusal: contract or legal obligation is often preferred.",
      "whyWrong": {
        "c": "Consent is not prohibited: it is simply ill-suited in this context.",
        "b": "The employee can refuse where consent is the basis chosen.",
        "a": "Proof is possible; freedom is the problem."
      }
    },
    "rgp-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "Consent requires a clear positive act, for a precise purpose and after information. A pre-ticked box or silence is not consent.",
      "whyWrong": {
        "d": "A pre-ticked box does not express a positive act.",
        "a": "General consent to future uses is not specific.",
        "b": "Silence is not an unambiguous act."
      }
    },
    "rgp-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "The right to erasure has exceptions, including a legal retention obligation. You delete the rest and explain, within the period, what is kept and why.",
      "whyWrong": {
        "c": "Not replying breaches the obligation to answer within the period.",
        "a": "Destroying invoices subject to legal retention would be a fault.",
        "b": "Waiting without replying does not meet the duty to inform the person."
      }
    },
    "rgp-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "Article 12 allows this extension because of complexity or number of requests, provided the person is informed in the first month with the reasons.",
      "whyWrong": {
        "c": "The organization’s holidays are not a provided reason.",
        "b": "The person does not have to justify a rights request.",
        "d": "Internal lack of resources is not a reason provided by the regulation."
      }
    },
    "rgp-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "The record describes each processing: purpose, categories of people and data, recipients, transfers, retention periods and security measures in general terms.",
      "whyWrong": {
        "d": "An authentication secret has no place in a record.",
        "c": "The record describes processing; it does not reproduce the data itself.",
        "a": "Vulnerabilities belong to risk management, not to the record."
      }
    },
    "rgp-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "The exemption for fewer than 250 people does not apply if processing poses a risk, is not occasional or concerns special categories: almost all organizations keep a record.",
      "whyWrong": {
        "c": "The threshold has exceptions that make it rarely applicable.",
        "b": "The number of customers is not the regulation’s criterion.",
        "a": "Stock exchange listing is not a criterion."
      }
    },
    "rgp-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "The DPIA is prior: it assesses risks and measures before deployment, for high-risk processing.",
      "whyWrong": {
        "d": "Waiting for an incident is too late: the assessment serves to prevent them.",
        "a": "The data subject does not trigger the DPIA.",
        "c": "The obligation targets high-risk processing, not all processing."
      }
    },
    "rgp-q15": {
      "type": "single",
      "correct": "a",
      "explanation": "Risk is assessed from the individuals’ viewpoint: a leak that costs the organization little may be serious for them.",
      "whyWrong": {
        "c": "Turnover is a possible consequence, not the subject of the assessment.",
        "d": "The manager’s reputation is not part of the regulation’s reasoning.",
        "b": "The cost of backups is an operations matter."
      }
    },
    "rgp-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "Robust encryption, with an uncompromised key, can make the risk unlikely. The decision not to notify must be documented.",
      "whyWrong": {
        "a": "Notification is not mandatory when the breach is unlikely to result in a risk.",
        "b": "Every breach must be documented, even if not notified.",
        "d": "Informing individuals is required if the risk is high, which is not the case here."
      }
    },
    "rgp-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "Under Article 33.2, the processor notifies the controller, who then assesses notification to the authority.",
      "whyWrong": {
        "a": "The processor does not wait for a request from the authority.",
        "d": "Informing individuals is the controller’s job, depending on the risk.",
        "c": "Waiting for the end of the investigation would delay notification, which must be without undue delay."
      }
    },
    "rgp-q18": {
      "type": "single",
      "correct": "a",
      "explanation": "Article 34 requires communication to individuals in case of high risk, with exceptions such as effective encryption of the data.",
      "whyWrong": {
        "d": "A mere anomaly with no risk to individuals does not justify this communication.",
        "b": "The obligation exists without waiting for a request from the authority.",
        "c": "Notifying the authority does not replace informing individuals in case of high risk."
      }
    },
    "rgp-q19": {
      "type": "single",
      "correct": "c",
      "explanation": "One first checks for an adequacy decision, then appropriate safeguards, and only then derogations, which are strictly interpreted.",
      "whyWrong": {
        "b": "Derogations are strictly interpreted and come last.",
        "d": "An oral commitment is not a mechanism provided by Chapter V.",
        "a": "Remote access from abroad is itself a transfer."
      }
    },
    "rgp-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "Remote viewing from a country outside the European Economic Area is a transfer. The controller must ensure a suitable mechanism.",
      "whyWrong": {
        "b": "Remote access is enough to constitute a transfer, even without copying.",
        "a": "Technical support is concerned like other processing.",
        "c": "The controller remains accountable for the lawfulness of the transfer."
      }
    },
    "rgp-q21": {
      "type": "single",
      "correct": "b",
      "explanation": "Legitimate interests require balancing the interest pursued against individuals’ rights and expectations, and being able to demonstrate it.",
      "whyWrong": {
        "d": "Consent is another legal basis, not a condition of this one.",
        "c": "No prior authorization from the authority is required.",
        "a": "A contract is another legal basis, not a condition of this one."
      }
    },
    "rgp-q22": {
      "type": "single",
      "correct": "a",
      "explanation": "Article 35 cites systematic large-scale monitoring of a publicly accessible area among the cases requiring a DPIA.",
      "whyWrong": {
        "c": "A greetings file poses a low risk to individuals.",
        "b": "A limited internal directory is not, in itself, high risk.",
        "d": "Keeping invoices rests on a low-risk legal obligation."
      }
    },
    "rgp-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Consent, contract and legitimate interests are among the six legal bases. The team’s curiosity is not a ground.",
      "whyWrong": {
        "d": "It is not a basis provided by Article 6."
      }
    },
    "rgp-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Access, rectification and objection are Chapter III rights. The amount of fines is for the supervisory authority.",
      "whyWrong": {
        "a": "The person does not determine the authority’s sanctions."
      }
    },
    "rgp-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Containing, assessing risk and documenting are expected. Destroying logs would be a fault: they serve to understand and prove.",
      "whyWrong": {
        "c": "Destroying logs prevents analysing and demonstrating the response."
      }
    },
    "rgp-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "The contract specifies instructions, security, sub-processors, assistance and the fate of data. The processor cannot freely reuse the data.",
      "whyWrong": {
        "c": "The processor acts only on the controller’s instructions."
      }
    },
    "rgp-q27": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "The nature, scale and sensitivity of the data guide the decision. The supplier’s business characteristics do not measure risk to individuals.",
      "whyWrong": {
        "c": "A branding detail is unrelated to risk.",
        "d": "The vendor’s size does not measure risk to individuals."
      }
    },
    "rgp-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "There is no default basis: you choose among six according to the situation. Consent is often unsuitable, for example in employment."
    },
    "rgp-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Article 33.5 requires documenting every breach, with its facts, effects and measures taken, whether notified or not."
    },
    "rgp-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Copying data is not necessary: viewing from a third country is enough to constitute a transfer."
    },
    "rgp-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The period runs from receipt of the request. No working-day rule delays the starting point."
    },
    "rgp-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "An organization that actually decides purposes is a controller, whatever name it bears in the contract."
    },
    "rgp-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It measures risk to individuals’ rights and freedoms. Risk to the organization is a separate subject."
    },
    "rgp-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "This is the Article 8 rule; France set the age at 15 for direct online services."
    },
    "rgp-q35": {
      "type": "short",
      "accepted": [
        "processor",
        "the processor",
        "data processor"
      ],
      "explanation": "The processor processes on behalf of the controller and determines neither purposes nor means."
    },
    "rgp-q36": {
      "type": "short",
      "accepted": [
        "DPIA",
        "dpia",
        "AIPD",
        "aipd"
      ],
      "explanation": "The DPIA (AIPD in French) is required before processing likely to result in a high risk (Article 35)."
    },
    "rgp-q37": {
      "type": "short",
      "accepted": [
        "72",
        "72 hours",
        "seventy-two"
      ],
      "explanation": "Article 33 sets a deadline of 72 hours, where feasible, from becoming aware."
    },
    "rgp-q38": {
      "type": "short",
      "accepted": [
        "adequacy decision",
        "an adequacy decision",
        "adequacy"
      ],
      "explanation": "The Article 45 adequacy decision allows a transfer without further safeguards to the country or framework concerned."
    },
    "rgp-q39": {
      "type": "open",
      "model": "I first contain the incident: close the exposure, preserve logs. I note the time of awareness, which starts the 72-hour clock, weekends included. I inform the DPO and management and qualify the breach: confidentiality, nature of data, number of people. I assess risk to individuals: contact details enable phishing, so a risk exists and I notify the CNIL before the deadline. I consider informing individuals depending on severity. I document everything in the breach register and fix the cause.",
      "criteria": [
        "The starting point of the deadline (awareness, weekends included) is specified.",
        "Containment and preservation of evidence are cited.",
        "The risk assessment for individuals underpins the decision to notify.",
        "Documentation and fixing the cause are mentioned."
      ],
      "explanation": "The answer must link timeline, risk assessment, notification and documentation."
    },
    "rgp-q40": {
      "type": "open",
      "model": "I qualify roles: the company is the controller, the vendor the processor. I check the Article 28 contract: instructions, security, sub-processors, assistance with rights, breach notification, fate of data at contract end. I check the hosting location and remote access, hence any transfers outside the Union and their mechanism. I review security guarantees and retention periods, update the record and assess whether a DPIA is needed.",
      "criteria": [
        "Controller and processor roles are qualified.",
        "Article 28 clauses are cited.",
        "Transfers outside the Union and their mechanism are examined.",
        "Updating the record or the DPIA is mentioned."
      ],
      "explanation": "Choosing a vendor is a compliance act: roles, contract, transfers and evidence."
    },
    "rgp-q41": {
      "type": "single",
      "correct": "c",
      "explanation": "Notify within 72 hours where there is risk; the breach is always documented in any case.",
      "whyWrong": {
        "b": "The legal deadline is counted in hours.",
        "d": "The duty does not depend on a complaint.",
        "a": "An accidental disclosure does count."
      }
    },
    "rgp-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "A reply is due within a month, extendable in some cases provided the person is told."
    }
  },
};
