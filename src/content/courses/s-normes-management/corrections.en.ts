// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-normes-management",
  questions: {
    "nrm-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "A management standard describes a system: policy, risks, controls, audits, improvement. It does not prescribe a particular technology.",
      "whyWrong": {
        "d": "It does not designate a product to buy: it describes the organization.",
        "a": "A standard is voluntary; it is not a European law.",
        "c": "It does not concern a programming language."
      }
    },
    "nrm-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "ISO/IEC 27001 sets the requirements of an ISMS and is certified. ISO/IEC 27002 is a guide to controls and is not certifiable.",
      "whyWrong": {
        "d": "ISO/IEC 27002 is a controls guide and is not certified.",
        "c": "ISO/IEC 27005 is a risk management guide.",
        "b": "ISO 22301 deals with business continuity."
      }
    },
    "nrm-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "The 2022 edition has 93 controls grouped into four themes: organizational, people, physical, technological.",
      "whyWrong": {
        "b": "114 is the number of controls in the former 2013 edition.",
        "d": "27 is the series number, not a number of controls.",
        "a": "150 does not match the published catalogue."
      }
    },
    "nrm-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "ISO 22301 specifies a business continuity management system: continuing or resuming critical activities after a disruption.",
      "whyWrong": {
        "c": "Personal data protection falls under the GDPR.",
        "b": "Penetration testing is not the purpose of this standard.",
        "a": "Host qualification falls under frameworks such as SecNumCloud."
      }
    },
    "nrm-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "The certificate is issued for a three-year cycle, with annual surveillance audits and a recertification audit at the end of the cycle.",
      "whyWrong": {
        "d": "One month is too short for a certification cycle.",
        "a": "Ten years without intermediate audit would not respect the required follow-up.",
        "c": "A six-month cycle does not match the certification scheme."
      }
    },
    "nrm-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "The statement of applicability lists each control, indicates whether it is applicable or excluded and justifies the decision.",
      "whyWrong": {
        "d": "The certification body’s report records audits, not the organization’s choices.",
        "a": "The GDPR record describes personal data processing.",
        "b": "A use charter does not justify Annex A controls."
      }
    },
    "nrm-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "Every exclusion must be justified in the statement of applicability. Lack of justification is a gap against the standard.",
      "whyWrong": {
        "b": "An exclusion without justification is not a good practice.",
        "c": "The auditor can assess the gap, which is found from documents.",
        "d": "There is no automatic exemption."
      }
    },
    "nrm-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "The organizational theme has 37 controls, ahead of technological (34), physical (14) and people (8).",
      "whyWrong": {
        "b": "The “people” theme is the smallest, with 8 controls.",
        "c": "The physical theme has 14 controls.",
        "a": "The technological theme has 34 controls, just fewer than organizational."
      }
    },
    "nrm-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "ISO/IEC 27002 gives implementation guidance. ISO/IEC 27001 requirements are what is audited and certified.",
      "whyWrong": {
        "d": "It is not reserved for public administrations: any organization may use it as a guide.",
        "a": "It is not repealed: it accompanies ISO/IEC 27001.",
        "c": "It does contain security controls, with their guidance."
      }
    },
    "nrm-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "The standard requires assessing and treating risks with a defined and repeatable method, without designating a single one.",
      "whyWrong": {
        "b": "EBIOS Risk Manager is one possible method, not the only one.",
        "d": "A documented in-house method is accepted.",
        "a": "Risk assessment is at the heart of the standard."
      }
    },
    "nrm-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "The four classic options are reducing, accepting, avoiding and transferring the risk, with residual risk validated by its owner.",
      "whyWrong": {
        "a": "Ignoring or hiding a risk is not a recognized treatment.",
        "b": "Auditing and certifying are checks, not treatment options.",
        "c": "Encrypting or backing up are controls, not treatment options."
      }
    },
    "nrm-q12": {
      "type": "single",
      "correct": "a",
      "explanation": "The RPO (recovery point objective) sets the maximum acceptable data loss. The RTO sets the maximum tolerable downtime.",
      "whyWrong": {
        "d": "The maximum tolerable downtime is the RTO.",
        "c": "Hourly cost feeds the impact analysis, it is not the RPO.",
        "b": "The number of backups is not a recovery objective."
      }
    },
    "nrm-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "The BIA measures the consequences of an interruption on each activity and sets priorities and recovery objectives.",
      "whyWrong": {
        "c": "The GDPR DPIA measures risks to individuals, not continuity.",
        "b": "The certification audit verifies the system; it does not measure business impact.",
        "a": "A code review concerns software quality."
      }
    },
    "nrm-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "The COFRAC is the national accreditation body: it assesses the competence of the bodies issuing certificates.",
      "whyWrong": {
        "d": "The CNIL supervises personal data protection.",
        "a": "ENISA is a Union support agency.",
        "c": "CERT-FR assists victims of incidents."
      }
    },
    "nrm-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "Stage 1 reviews documentation and decides whether the organization is ready for stage 2, which verifies implementation on site.",
      "whyWrong": {
        "b": "Customer satisfaction is not the purpose of this audit.",
        "a": "The audit covers the management system, not just one piece of equipment.",
        "d": "Turnover is not a certification criterion."
      }
    },
    "nrm-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "A certificate is valid for its scope. One covering a site proves nothing about an application hosted elsewhere.",
      "whyWrong": {
        "d": "The certificate does not extend to everything the company does.",
        "b": "No ISO certificate equals automatic GDPR compliance.",
        "c": "The certificate may be valid for its scope; it simply does not cover this service."
      }
    },
    "nrm-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "The ISMS provides much useful evidence, but NIS2 has its own requirements: entity qualification, notification deadlines, management accountability.",
      "whyWrong": {
        "a": "No certificate equals automatic compliance with a legal text.",
        "c": "Certification is not forbidden: it can help demonstrate measures.",
        "d": "The age of the certificate does not establish compliance."
      }
    },
    "nrm-q18": {
      "type": "single",
      "correct": "d",
      "explanation": "The link is shown by the trio article, control, evidence. A logo or a title establishes no verifiable correspondence.",
      "whyWrong": {
        "c": "A logo is not evidence of implementation.",
        "a": "Copying a title demonstrates no control.",
        "b": "Documenting after the inspection is too late."
      }
    },
    "nrm-q19": {
      "type": "single",
      "correct": "c",
      "explanation": "Clause 9 covers performance evaluation: monitoring, internal audit and management review.",
      "whyWrong": {
        "a": "Scope belongs to clause 4.",
        "b": "The policy belongs to clause 5 (leadership).",
        "d": "Corrective actions belong to clause 10 (improvement)."
      }
    },
    "nrm-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Residual risk is what remains after treatment; the risk owner formally accepts it.",
      "whyWrong": {
        "b": "The certifier’s invoice is not part of the risk.",
        "c": "Choosing a vendor is a purchasing decision, not risk validation.",
        "d": "The graphic charter has no link with the risk."
      }
    },
    "nrm-q21": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "The four themes are organizational, people, physical and technological. There is no financial theme.",
      "whyWrong": {
        "b": "There is no financial theme in the catalogue."
      }
    },
    "nrm-q22": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Clauses 4 to 10 cover context, leadership, planning, support, operation, evaluation and improvement. A commercial clause does not exist.",
      "whyWrong": {
        "d": "The standard has no commercial clause."
      }
    },
    "nrm-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "BIA, plans and exercises are expected. Removing tests removes the proof that plans work.",
      "whyWrong": {
        "d": "Without an exercise, nothing proves the plan works."
      }
    },
    "nrm-q24": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Scope, dates and body determine the value of the certificate. Graphic appearance has no bearing.",
      "whyWrong": {
        "b": "The appearance of the certificate establishes nothing."
      }
    },
    "nrm-q25": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "DORA and NIS2 contain continuity and recovery requirements. A cookie banner or a phone contract creates none.",
      "whyWrong": {
        "b": "A cookie banner concerns consent.",
        "a": "A phone contract is unrelated to these requirements."
      }
    },
    "nrm-q26": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It is a voluntary standard, enforceable only if a contract, a customer or a text makes it mandatory."
    },
    "nrm-q27": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It attests that a management system meets the standard on a scope. No certification guarantees the absence of incidents."
    },
    "nrm-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The 2022 edition replaced the 2013 edition. Certificates had to migrate before 31 October 2025; check the edition in force."
    },
    "nrm-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Annex A is not exhaustive: the organization may add controls justified by its risks."
    },
    "nrm-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Consistency allows assessments to be compared over time and the treatment plan to be justified."
    },
    "nrm-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It becomes enforceable only through a contract, a customer requirement or a text that makes it mandatory."
    },
    "nrm-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The scope appears on the certificate. You must read it to know what is actually covered."
    },
    "nrm-q33": {
      "type": "short",
      "accepted": [
        "ISMS",
        "isms",
        "SMSI",
        "smsi"
      ],
      "explanation": "The ISMS (SMSI in French) is the system whose requirements ISO/IEC 27001 defines."
    },
    "nrm-q34": {
      "type": "short",
      "accepted": [
        "RTO",
        "rto"
      ],
      "explanation": "The RTO (recovery time objective) sets the maximum tolerable downtime before recovery."
    },
    "nrm-q35": {
      "type": "short",
      "accepted": [
        "SoA",
        "soa",
        "DdA",
        "dda"
      ],
      "explanation": "The statement of applicability (SoA, DdA in French) justifies each inclusion or exclusion of a control."
    },
    "nrm-q36": {
      "type": "short",
      "accepted": [
        "COFRAC",
        "cofrac",
        "the cofrac"
      ],
      "explanation": "The COFRAC accredits conformity assessment bodies, including certification bodies."
    },
    "nrm-q37": {
      "type": "single",
      "correct": "c",
      "explanation": "The plan, do, check, act cycle structures the system: define, implement, check, then correct and improve.",
      "whyWrong": {
        "d": "Buying and replacing does not describe an improvement approach.",
        "b": "Archiving or destroying is not a steering cycle.",
        "a": "Detecting and restoring rather describe incident response."
      }
    },
    "nrm-q38": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The leadership clause requires management commitment, a policy and the assignment of roles."
    },
    "nrm-q39": {
      "type": "open",
      "model": "No, not automatically. The certification attests that an ISMS on a given scope meets the standard. It provides useful evidence: policies, risk analysis, incident management, suppliers. But the GDPR has its own requirements (legal bases, rights, record, notification) and so does NIS2 (entity qualification, deadlines, management accountability). Each requirement must be mapped, linking article, control and evidence, the scope checked and the gap analysis dated.",
      "criteria": [
        "The certification is presented as useful but insufficient.",
        "At least one requirement specific to the GDPR or NIS2 is cited.",
        "The scope question is raised.",
        "An article–control–evidence mapping is recommended."
      ],
      "explanation": "A standard is a means; legal compliance is shown requirement by requirement."
    },
    "nrm-q40": {
      "type": "open",
      "model": "The objectives are an RPO of 15 minutes and an RTO of 4 hours. A nightly backup implies an RPO close to 24 hours, hence a significant gap. I would propose continuous replication and keeping transaction logs to hold an RPO of a few minutes, plus a documented failover exercise to measure the real RTO. The dated exercise report, with measured times and corrective actions, is the evidence an auditor expects.",
      "criteria": [
        "Target RPO and RTO are correctly deduced.",
        "The nightly backup gap is identified.",
        "A technical action to reduce the gap is proposed.",
        "An exercise and dated evidence are mentioned."
      ],
      "explanation": "Recovery objectives are shown through measured exercises, not declarations."
    },
    "nrm-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "A requirement entirely missing is usually major and must be resolved before certification.",
      "whyWrong": {
        "b": "A missing requirement exceeds a suggestion.",
        "a": "There is nothing to praise in this.",
        "c": "Requirements are part of the audit."
      }
    },
    "nrm-q42": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The statement justifies inclusions and exclusions from risk; the auditor checks consistency."
    }
  },
};
