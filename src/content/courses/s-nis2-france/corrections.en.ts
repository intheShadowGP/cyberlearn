// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-nis2-france",
  questions: {
    "nis-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "NIS2 is Directive (EU) 2022/2555: its obligations are created by national transposition laws.",
      "whyWrong": {
        "a": "A regulation applies without a national law, which is not the case for NIS2.",
        "d": "An ISO standard is a voluntary document, not an act of the Union.",
        "c": "A recommendation has no binding force, whereas NIS2 is a legal act."
      }
    },
    "nis-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Member States had to transpose the directive before 17 October 2024.",
      "whyWrong": {
        "c": "1 January 2020 predates the adoption of the directive.",
        "b": "12 September 2025 is the Data Act’s application date.",
        "d": "17 January 2025 is DORA’s application date."
      }
    },
    "nis-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "The directive generally applies to entities of at least medium size in the listed sectors, with a few exceptions independent of size.",
      "whyWrong": {
        "d": "It is not limited to very large entities.",
        "a": "Micro-enterprises are in principle out of scope, except special cases.",
        "b": "Private companies are also concerned, not only administrations."
      }
    },
    "nis-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "The early warning is due without undue delay and within 24 hours of becoming aware of the significant incident.",
      "whyWrong": {
        "b": "72 hours is the deadline for the incident notification.",
        "a": "One month is the final report deadline.",
        "c": "One year has nothing to do with the directive’s deadlines."
      }
    },
    "nis-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "Article 20 requires management bodies to approve these measures, oversee their implementation and answer for breaches.",
      "whyWrong": {
        "a": "IT implements, but management approves and oversees.",
        "d": "A cleaning contractor has no role in this approval.",
        "b": "Customers do not decide the entity’s internal measures."
      }
    },
    "nis-q6": {
      "type": "single",
      "correct": "d",
      "explanation": "Classification depends on sector (Annexes I and II) and size. It leads to distinct supervision regimes and penalty ceilings.",
      "whyWrong": {
        "b": "The logo has nothing to do with classification.",
        "c": "The number of servers is not the directive’s criterion.",
        "a": "The country of registration does not determine the category."
      }
    },
    "nis-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "A manufacturer in an Annex II sector of at least medium size is an important entity.",
      "whyWrong": {
        "c": "Essential entities are generally large Annex I entities.",
        "b": "Size and sector put it within the directive’s scope.",
        "d": "The notion of operator of vital importance belongs to another French regime."
      }
    },
    "nis-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "Annex I lists the sectors of high criticality (energy, transport, health, banking, digital infrastructure, administration…).",
      "whyWrong": {
        "a": "An Annex I sector is subject to obligations, not exempt.",
        "c": "The directive creates administrative obligations, not a criminal regime.",
        "d": "Notifying significant incidents is a central obligation."
      }
    },
    "nis-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "Management bodies approve the measures, oversee their implementation and follow training, and can be held accountable.",
      "whyWrong": {
        "b": "Delegation without follow-up does not meet the oversight obligation.",
        "c": "A mere annual contract does not demonstrate oversight.",
        "d": "Waiting for an incident is contrary to the preventive approach."
      }
    },
    "nis-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "Measures must be appropriate and proportionate, based on an all-hazards approach and take into account the state of the art, cost and size.",
      "whyWrong": {
        "b": "The article designates no particular product.",
        "c": "Measures are technical, operational and organizational.",
        "a": "Cryptography on the contrary is among the areas to address."
      }
    },
    "nis-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "The supply chain is one of the listed areas, along with incident handling, continuity, cryptography, access control and multi-factor authentication.",
      "whyWrong": {
        "c": "Brand logos are off topic.",
        "d": "Pricing strategy is not a cybersecurity measure.",
        "a": "Organizing parties is not an Article 21 area."
      }
    },
    "nis-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "The final report is due no later than one month after the incident notification; a progress report applies if the incident continues.",
      "whyWrong": {
        "a": "One hour is an unrealistic deadline, not provided by the directive.",
        "d": "The public does not trigger this obligation.",
        "b": "The initial notification does not replace the final report."
      }
    },
    "nis-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "A significant incident causes or can cause severe operational disruption, financial loss or considerable damage to other persons.",
      "whyWrong": {
        "d": "Not every alert is a significant incident: severity must be qualified.",
        "b": "Power outages alone do not define the notion.",
        "a": "Publicity is not a criterion."
      }
    },
    "nis-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "Important entities are supervised ex post. Essential entities are subject to ex ante supervision.",
      "whyWrong": {
        "c": "Ex ante concerns essential entities.",
        "a": "Authorities do have supervisory powers over important entities.",
        "b": "Supervision is exercised by authorities, not by customers."
      }
    },
    "nis-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "For essential entities, States must provide a ceiling of at least EUR 10 million or 2% of worldwide annual turnover, whichever is higher.",
      "whyWrong": {
        "d": "This ceiling concerns important entities.",
        "a": "A ceiling of a thousand euros would have no deterrent effect.",
        "c": "Minimum ceilings are indeed set by the directive."
      }
    },
    "nis-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "The status changes with the parliamentary procedure. You check the published text and date each conclusion.",
      "whyWrong": {
        "d": "October 2024 is the transposition deadline, not application in France.",
        "b": "Saying it will never apply is an unfounded claim.",
        "c": "Citing penalties without a published text is an unfounded claim."
      }
    },
    "nis-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "Without a transposition law, the directive imposes no direct obligation on organizations, but the State faces proceedings and anticipating is useful.",
      "whyWrong": {
        "a": "Only a regulation applies directly.",
        "c": "A non-transposed directive is not repealed.",
        "b": "Customers and partners may already ask for its requirements."
      }
    },
    "nis-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "Notifications have distinct channels, contents and deadlines. A decision table lets you handle them in parallel.",
      "whyWrong": {
        "b": "The NIS2 notification does not replace the GDPR notification.",
        "d": "The GDPR notification does not replace the NIS2 notification.",
        "a": "Waiting for the end of the investigation exceeds the deadlines."
      }
    },
    "nis-q19": {
      "type": "single",
      "correct": "b",
      "explanation": "Certification helps, but Article 21 must be checked area by area, notably supply chain, governance and notification.",
      "whyWrong": {
        "c": "A certificate never equals automatic compliance with a legal text.",
        "d": "A logo is not evidence.",
        "a": "Age is not a compliance criterion."
      }
    },
    "nis-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Chemicals fall under Annex II, but the size is below the medium-sized threshold: in principle out of scope, unless an inclusion case applies.",
      "whyWrong": {
        "c": "Size is a criterion of the directive for most entities.",
        "d": "Stock exchange listing is not a criterion.",
        "b": "Chemicals are indeed in Annex II."
      }
    },
    "nis-q21": {
      "type": "single",
      "correct": "b",
      "explanation": "Minutes, dated validation, dashboards and training certificates prove that management approves and oversees.",
      "whyWrong": {
        "c": "The team’s leave does not prove governance.",
        "d": "The canteen menu has nothing to do with the subject.",
        "a": "Photographs of offices prove no oversight."
      }
    },
    "nis-q22": {
      "type": "single",
      "correct": "d",
      "explanation": "The ceilings are minimums States must provide. The actual amount results from national law, the circumstances and the authority’s assessment.",
      "whyWrong": {
        "c": "The manager does not set the penalty that concerns them.",
        "b": "The directive targets entities established or active in the Union.",
        "a": "An entity does not determine the ceiling applicable to it."
      }
    },
    "nis-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Incident handling, continuity and cryptography are in the list. Designing a showcase website is not.",
      "whyWrong": {
        "d": "Designing a showcase website is not an Article 21 area."
      }
    },
    "nis-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Early warning, incident notification and final report are provided. A commercial press release is not a notification stage.",
      "whyWrong": {
        "d": "No commercial press release is provided by the directive."
      }
    },
    "nis-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Energy, health and digital infrastructure fall under Annex I. Manufacturing falls under Annex II for certain products, and toys are not among them.",
      "whyWrong": {
        "c": "Toy manufacturing is not an Annex I sector."
      }
    },
    "nis-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Approving, overseeing and training are expected. Hiding an incident breaches the notification obligation.",
      "whyWrong": {
        "d": "Hiding an incident is contrary to the notification obligation."
      }
    },
    "nis-q27": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Anticipating through mapping and gap analysis is useful. Ignoring the subject or deleting evidence is counterproductive.",
      "whyWrong": {
        "c": "Ignoring the subject exposes you to a rushed compliance effort.",
        "d": "Deleting evidence weakens the ability to demonstrate compliance."
      }
    },
    "nis-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It is a directive: obligations are created by Member States’ transposition laws."
    },
    "nis-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The early warning is due within 24 hours of becoming aware of the significant incident."
    },
    "nis-q30": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The former are supervised ex ante, the latter ex post, with different penalty ceilings."
    },
    "nis-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Article 20 provides for approval, oversight and accountability of management bodies."
    },
    "nis-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It covers a large part of the areas, but each area must be checked, notably supply chain and notification."
    },
    "nis-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "No promulgation could be confirmed at this date: the state of the procedure must be checked on Légifrance."
    },
    "nis-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Recipients, contents and deadlines differ: a decision table avoids omissions."
    },
    "nis-q35": {
      "type": "short",
      "accepted": [
        "CSIRT",
        "csirt",
        "the csirt"
      ],
      "explanation": "The CSIRT receives notifications, provides assistance and issues alerts."
    },
    "nis-q36": {
      "type": "short",
      "accepted": [
        "72",
        "72 hours",
        "seventy-two"
      ],
      "explanation": "The incident notification is due within 72 hours of awareness, after the 24-hour early warning."
    },
    "nis-q37": {
      "type": "short",
      "accepted": [
        "MFA",
        "mfa"
      ],
      "explanation": "Article 21 cites multi-factor authentication (MFA) and secured communications."
    },
    "nis-q38": {
      "type": "short",
      "accepted": [
        "essential",
        "essential entities",
        "essential entity"
      ],
      "explanation": "As a general rule, large entities in Annex I sectors are essential entities."
    },
    "nis-q39": {
      "type": "open",
      "model": "I qualify each subsidiary by sector and size. The medical device manufacturer falls under manufacturing (Annex II) and medium or large size: important entity. The IT maintenance company for businesses falls under ICT service management (Annex I) and medium size: probably an important entity, even essential depending on size and the national text. The 30-employee vendor is below thresholds: in principle out of scope, except special cases. I write a dated note, with the reservation that classification depends on the French transposition law, whose state must be checked.",
      "criteria": [
        "Each subsidiary is qualified by sector and size.",
        "Annexes I and II are correctly used.",
        "The reservation on national law is expressed.",
        "The note is dated and to be reviewed."
      ],
      "explanation": "Qualification is done subsidiary by subsidiary, with a reservation on the national text."
    },
    "nis-q40": {
      "type": "open",
      "model": "I note the time of awareness. I qualify the incident: if significant, I send the NIS2 early warning within 24 hours, the incident notification within 72 hours and the final report within the following month. Since personal data is involved, I assess in parallel the GDPR notification to the data protection authority within 72 hours, and informing individuals if the risk is high. I check sector obligations. Before the incident, you need an on-call rota, templates, an escalation chain and a decision table distinguishing the channels.",
      "criteria": [
        "The 24-hour, 72-hour and one-month deadlines are cited.",
        "GDPR notification is distinguished from NIS2 notification.",
        "The on-call rota and escalation chain are mentioned.",
        "A decision table or templates are recommended."
      ],
      "explanation": "Several notifications may apply: they must be distinguished and prepared in advance."
    },
    "nis-q41": {
      "type": "single",
      "correct": "c",
      "explanation": "The directive sets a 24-hour warning, a 72-hour notification and a report within a month.",
      "whyWrong": {
        "b": "The final report comes much later.",
        "d": "That would far exceed the rule.",
        "a": "A significant incident is still reported."
      }
    },
    "nis-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The directive asks management to approve measures, oversee them and follow training."
    }
  },
};
