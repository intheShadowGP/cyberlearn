// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-dora-resilience",
  questions: {
    "dor-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "DORA is Regulation (EU) 2022/2554: it applies directly in all Member States, without a transposition law.",
      "whyWrong": {
        "c": "NIS2 is a directive; DORA needs no transposition.",
        "b": "A standard is a voluntary document, not an act of the Union.",
        "d": "DORA contains binding obligations, not mere recommendations."
      }
    },
    "dor-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "DORA has applied since 17 January 2025: financial entities must therefore already meet its requirements.",
      "whyWrong": {
        "c": "17 October 2024 is NIS2’s transposition deadline.",
        "d": "12 September 2025 is the Data Act’s application date.",
        "a": "1 August 2024 is the AI Act’s entry into force."
      }
    },
    "dor-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "DORA targets the digital operational resilience of the financial sector and the ICT third-party providers serving it.",
      "whyWrong": {
        "a": "Health falls rather under NIS2 and frameworks such as HDS.",
        "b": "Automotive falls under other specific regulations.",
        "c": "Local authorities fall under other schemes."
      }
    },
    "dor-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Outsourcing does not transfer responsibility: the entity remains fully responsible for its compliance.",
      "whyWrong": {
        "a": "The provider has contractual obligations, but regulatory responsibility stays with the entity.",
        "b": "There is no accountability gap in case of outsourcing.",
        "d": "The end customer is not responsible for the entity’s compliance."
      }
    },
    "dor-q5": {
      "type": "single",
      "correct": "a",
      "explanation": "The framework is documented and reviewed at least annually, and after major incidents.",
      "whyWrong": {
        "c": "Ten years is far too long for a risk framework.",
        "b": "A framework never reviewed would become obsolete.",
        "d": "Waiting for a penalty is contrary to the preventive approach."
      }
    },
    "dor-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "For financial entities, DORA is the sector regime for resilience and incidents; other texts such as the GDPR continue to apply.",
      "whyWrong": {
        "a": "The two texts are linked: DORA specifies the regime for financial entities.",
        "d": "DORA does not exempt from the GDPR or other applicable texts.",
        "c": "DORA is a regulation: it applies without awaiting NIS2’s transposition."
      }
    },
    "dor-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "Critical or important functions call for reinforced clauses, tests, exit plans and greater management attention.",
      "whyWrong": {
        "a": "It exempts from no notification obligation.",
        "d": "Incident classification remains necessary.",
        "b": "It has no pricing role."
      }
    },
    "dor-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "The framework includes backups, tested restores and continuity and recovery plans.",
      "whyWrong": {
        "a": "Access control on the contrary is part of protection.",
        "c": "Deleting logs prevents analysis and proof.",
        "b": "Recovery plans are a requirement, not an option."
      }
    },
    "dor-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "Classification applies criteria (clients, duration, spread, losses, criticality) to know whether an incident is major.",
      "whyWrong": {
        "b": "A report’s colour has no link with classification.",
        "a": "A provider’s price is not an incident criterion.",
        "c": "Directors’ pay is unrelated."
      }
    },
    "dor-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "Channels, recipients, contents and deadlines are distinct: a decision table lets you handle both notifications.",
      "whyWrong": {
        "b": "The DORA notification does not replace the GDPR notification.",
        "d": "The GDPR notification does not replace the DORA notification.",
        "a": "Waiting a year far exceeds all deadlines."
      }
    },
    "dor-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "Clients are informed when the incident affects their financial interests, with possible protective measures.",
      "whyWrong": {
        "b": "Confidentiality does not allow silence about an impact on clients.",
        "c": "A newspaper does not trigger this obligation.",
        "d": "A one-year duration is not the criterion."
      }
    },
    "dor-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "Tests are performed by independent parties, with follow-up and correction of findings.",
      "whyWrong": {
        "c": "The development team would test its own work without independence.",
        "a": "An unsupervised provider does not guarantee independence.",
        "d": "The testing programme is a requirement."
      }
    },
    "dor-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "TLPT stands for “threat-led penetration testing”: advanced tests carried out for certain entities on their critical functions.",
      "whyWrong": {
        "a": "It is not a programming language, but a testing method.",
        "d": "It is not a provider contract: it is a kind of test.",
        "b": "It is not a tax, but a security testing method."
      }
    },
    "dor-q14": {
      "type": "single",
      "correct": "a",
      "explanation": "The register, using templates set by Implementing Regulation (EU) 2024/2956, describes arrangements, providers, supported functions, locations and subcontractors.",
      "whyWrong": {
        "d": "An authentication secret has no place in a register.",
        "b": "The register does not list customers, but ICT service arrangements.",
        "c": "Internal elections have no link with the register."
      }
    },
    "dor-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "The ESAs designate critical providers and exercise oversight at European level.",
      "whyWrong": {
        "c": "An entity has no power to designate critical providers at Union level.",
        "d": "A customer vote is not the mechanism.",
        "a": "Self-declaration is not enough to designate a critical provider."
      }
    },
    "dor-q16": {
      "type": "single",
      "correct": "d",
      "explanation": "Audit right, notification, assistance, controlled location and an exit strategy are expected for critical functions.",
      "whyWrong": {
        "c": "Forbidding notification breaches DORA’s requirements.",
        "b": "Processing locations must be specified, not freely changed.",
        "a": "Incident assistance is among the expected clauses."
      }
    },
    "dor-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "Without assistance or reversibility, the entity cannot leave the provider without interrupting its services: the exit strategy is untenable.",
      "whyWrong": {
        "a": "The contract’s language is not the resilience problem.",
        "b": "The number of pages does not affect reversibility.",
        "c": "The logo has no link with exit."
      }
    },
    "dor-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "Certification provides useful evidence, but DORA has its own requirements: register, incidents, advanced tests, contracts.",
      "whyWrong": {
        "d": "A certificate never equals automatic compliance with a regulation.",
        "b": "DORA forbids no certification.",
        "a": "The certificate’s age has no effect on compliance."
      }
    },
    "dor-q19": {
      "type": "single",
      "correct": "b",
      "explanation": "Deadlines and contents are specified by the regulation and its acts: reread them in the text in force and date the procedure.",
      "whyWrong": {
        "d": "Texts do not change every week without publication.",
        "c": "Deadlines do exist in the notification scheme.",
        "a": "Texts are public: secrecy is not at issue."
      }
    },
    "dor-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Management bears responsibility for the framework: it approves it, oversees it, sets the budget and trains.",
      "whyWrong": {
        "b": "Tests are performed by qualified, independent parties.",
        "d": "Day-to-day management is operational, not management’s role.",
        "c": "Contract drafting is for purchasing and legal, under its oversight."
      }
    },
    "dor-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "The GDPR applies in parallel as soon as personal data is involved, with notification to the data protection authority.",
      "whyWrong": {
        "c": "The Cyber Resilience Act targets digital products.",
        "b": "The Data Act concerns data access and provider switching.",
        "d": "General product safety concerns consumer products."
      }
    },
    "dor-q22": {
      "type": "single",
      "correct": "d",
      "explanation": "Findings must be followed up and corrected through to closure: a test without remediation does not strengthen resilience.",
      "whyWrong": {
        "c": "A report archived without action does not reduce risk.",
        "a": "Findings are sensitive information, not meant for the press.",
        "b": "Follow-up completes the testing programme; it does not replace it."
      }
    },
    "dor-q23": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Credit institutions, insurers and crypto-asset providers are covered. A voluntary music school is not.",
      "whyWrong": {
        "b": "A voluntary music school is not a financial entity."
      }
    },
    "dor-q24": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Assessments, scenarios and penetration are part of the programme, which is periodic, not one-off.",
      "whyWrong": {
        "b": "A single test is not a periodic programme."
      }
    },
    "dor-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Providers, supported functions, locations and subcontractors are recorded. Passwords have no place there.",
      "whyWrong": {
        "d": "An authentication secret has no place in a register."
      }
    },
    "dor-q26": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Clients, transactions, duration and service criticality are criteria. Weather is not one.",
      "whyWrong": {
        "a": "Weather is not a classification criterion."
      }
    },
    "dor-q27": {
      "type": "multi",
      "correct": [
        "b",
        "d"
      ],
      "explanation": "A single table links texts, authorities, deadlines and evidence to avoid omissions in a crisis.",
      "whyWrong": {
        "c": "The canteen menu has no link with crisis management.",
        "a": "Gifts have no link with crisis management."
      }
    },
    "dor-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It is a regulation: it applies directly in Member States, with no national transposition law to wait for."
    },
    "dor-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Outsourcing does not transfer responsibility: the entity remains accountable for its compliance."
    },
    "dor-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Article 28, paragraph 3, requires keeping this register, using the templates of Implementing Regulation (EU) 2024/2956."
    },
    "dor-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Notifications are independent: if personal data is involved, the GDPR is added."
    },
    "dor-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It provides useful evidence but does not dispense with checking each DORA requirement."
    },
    "dor-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "They concern certain entities identified on impact and maturity criteria."
    },
    "dor-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "They are set by the regulation and its delegated acts, which may be specified or amended."
    },
    "dor-q35": {
      "type": "short",
      "accepted": [
        "2022/2554",
        "2554/2022",
        "regulation 2022/2554"
      ],
      "explanation": "DORA is Regulation (EU) 2022/2554 of 14 December 2022, applicable since 17 January 2025."
    },
    "dor-q36": {
      "type": "short",
      "accepted": [
        "register of information",
        "the register of information",
        "information register"
      ],
      "explanation": "The Article 28 register of information lists arrangements, providers, functions and subcontractors."
    },
    "dor-q37": {
      "type": "short",
      "accepted": [
        "threat",
        "threat-led"
      ],
      "explanation": "TLPT: advanced threat-led penetration testing, reserved for certain entities."
    },
    "dor-q38": {
      "type": "short",
      "accepted": [
        "operational resilience",
        "digital operational resilience",
        "digital resilience"
      ],
      "explanation": "Digital operational resilience is DORA’s subject: keeping services running despite disruptions."
    },
    "dor-q39": {
      "type": "open",
      "model": "I qualify the service: the payment engine supports a critical function. I assess the provider before contract: security, resilience, subcontractors, location. I reread the contract with the DORA grid: service description, processing locations, service levels, incident assistance, notification in compatible deadlines, audit and access rights for the bank and the authority, termination and reversibility. I build an exit strategy, update the register of information and have management approve the decision. I plan failover tests.",
      "criteria": [
        "The critical nature of the function is identified.",
        "The expected clauses are cited (audit, notification, exit).",
        "The register of information is updated.",
        "Management and tests are mentioned."
      ],
      "explanation": "Outsourcing a critical function requires assessment, a reinforced contract, register, exit and approval."
    },
    "dor-q40": {
      "type": "open",
      "model": "I log the incident with timestamps. I apply the classification criteria: share of transactions affected, duration, criticality of payments, client impact. The incident is probably major, which I confirm with the delegated acts’ thresholds in force. I notify the competent authority following the text’s stages and deadlines, inform clients if their financial interests are affected and assess the GDPR only if personal data is compromised. I keep the evidence and prepare the root-cause report and corrective actions.",
      "criteria": [
        "The classification criteria are applied.",
        "Notification to the authority and informing clients are mentioned.",
        "The GDPR is assessed without being systematic.",
        "Evidence and root-cause analysis are cited."
      ],
      "explanation": "Classification comes before notification, which follows the stages and deadlines of the text in force."
    },
    "dor-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "Apply the classification criteria, then notify the competent authority within the set deadlines.",
      "whyWrong": {
        "c": "Major incidents have short deadlines.",
        "a": "Unavailability alone can qualify it.",
        "d": "The financial entity stays responsible."
      }
    },
    "dor-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "DORA requires audit rights and an exit strategy for critical or important functions."
    }
  },
};
