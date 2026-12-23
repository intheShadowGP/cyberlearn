// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-cadre-juridique-numerique",
  questions: {
    "cjn-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "A regulation is binding in its entirety and directly applicable in every Member State. A directive sets a result to be achieved: each State must transpose it through a national law.",
      "whyWrong": {
        "d": "A regulation also addresses people and companies, not only States.",
        "b": "A regulation is binding in its entirety: it is not a recommendation.",
        "c": "The audience depends on each text’s content, not on the nature of the act."
      }
    },
    "cjn-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "A standard is a technical document produced by a standards body. It is voluntary unless a contract, a customer or a text makes it required, and can be certified by an independent body.",
      "whyWrong": {
        "a": "A European law is adopted by the Union’s legislator; a standard is not.",
        "b": "A decree is an act of national law; an ISO standard is international and voluntary.",
        "d": "An authority’s decision is a supervisory act; it is nothing like a standard."
      }
    },
    "cjn-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "The CNIL is the French data protection authority: it advises, inspects and can sanction (formal notices, fines).",
      "whyWrong": {
        "c": "ENISA is a Union agency providing expertise; it does not fine companies.",
        "a": "The COFRAC accredits conformity assessment bodies; it does not supervise the GDPR.",
        "d": "CERT-FR is ANSSI’s incident response center: it assists victims, it does not sanction."
      }
    },
    "cjn-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "ENISA, the Union’s cybersecurity agency, produces analyses and recommendations and supports Member States. It has no power to sanction companies.",
      "whyWrong": {
        "c": "ENISA has no power to sanction companies.",
        "b": "ISO certifications are issued by certification bodies, not by ENISA.",
        "a": "Regulations are adopted by the European Parliament and the Council."
      }
    },
    "cjn-q5": {
      "type": "single",
      "correct": "a",
      "explanation": "The certification attests, after a third-party audit, that a management system meets the standard on a given scope. It is neither a guarantee against incidents nor automatic legal compliance.",
      "whyWrong": {
        "c": "Compliance with the GDPR or NIS2 is assessed requirement by requirement; the ISO certification does not dispense with it.",
        "b": "No certification guarantees the absence of incidents.",
        "d": "A certification does not exempt from authorities’ inspections."
      }
    },
    "cjn-q6": {
      "type": "single",
      "correct": "d",
      "explanation": "The question “who is bound?” points to the scope and the definitions: they determine whether an organization is concerned.",
      "whyWrong": {
        "b": "The sanction is covered by another question in the grid.",
        "c": "The publication date does not say to whom the obligation applies.",
        "a": "The author of the proposal does not determine the audience of the text."
      }
    },
    "cjn-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "NIS2 is Directive (EU) 2022/2555: it requires a national transposition law. The GDPR, DORA and the AI Act are directly applicable regulations.",
      "whyWrong": {
        "b": "The GDPR is a regulation, directly applicable.",
        "d": "DORA is a regulation, directly applicable.",
        "a": "The AI Act is a regulation, directly applicable."
      }
    },
    "cjn-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "A directive creates obligations for States, which must transpose it. As long as the national law is not adopted, its obligations are not, in principle, directly enforceable against organizations. The Commission can however bring proceedings against the State.",
      "whyWrong": {
        "c": "That is what a regulation does; a directive goes through transposition.",
        "a": "The State must transpose and faces proceedings by the Commission.",
        "d": "Size thresholds depend on the transposition text, not on the lack of transposition."
      }
    },
    "cjn-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "The Commission can adopt delegated and implementing acts to complete a regulation or specify its procedures, within the limits the text sets.",
      "whyWrong": {
        "c": "An ENISA recommendation has no binding legal force.",
        "d": "A prefectoral order is a local act of national law.",
        "b": "An ISO standard is voluntary and does not legally complete a regulation."
      }
    },
    "cjn-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "A recommendation has no binding force of its own, but a contract can make it enforceable between the parties: it then becomes a contractual obligation.",
      "whyWrong": {
        "d": "The contract binds only its signatories; it creates no law for all organizations.",
        "a": "A contract does not turn a guide into an international standard.",
        "b": "A regulation is adopted by the Union’s legislator, not by a contract."
      }
    },
    "cjn-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "The data protection officer (DPO) is the contact point of the data protection authority. The CISO steers security and talks with ANSSI as the case may be.",
      "whyWrong": {
        "c": "The CISO steers security; the CNIL rather addresses the DPO for personal data.",
        "a": "The chief information officer runs IT, without the status of CNIL contact point.",
        "d": "Purchasing has no liaison role with the data protection authority."
      }
    },
    "cjn-q12": {
      "type": "single",
      "correct": "d",
      "explanation": "The COFRAC is the national accreditation body: it assesses the competence of conformity assessment bodies (certification bodies, laboratories), which are the ones issuing certificates.",
      "whyWrong": {
        "b": "Certificates are issued by accredited certification bodies.",
        "c": "GDPR supervision is the CNIL’s job.",
        "a": "European regulations are drafted by the Union’s institutions."
      }
    },
    "cjn-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Notions such as “data breach”, “essential entity” or “AI system” have a precise meaning that decides whether the text concerns the organization. Definitions complement the scope without replacing it.",
      "whyWrong": {
        "d": "Sanctions are in a dedicated chapter, not in the definitions.",
        "b": "The scope and the dates remain separate items to read.",
        "c": "Definitions have legal weight, not just linguistic."
      }
    },
    "cjn-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "The “unless” wording introduces an exception: it limits the obligation to notify to breaches posing a risk to individuals. It is an element to spot in the grid.",
      "whyWrong": {
        "d": "The deadline is expressed by a duration, not by an exception condition.",
        "c": "The competent authority is designated elsewhere in the text.",
        "a": "The amount of a sanction is in a dedicated chapter."
      }
    },
    "cjn-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "The Cyber Resilience Act (Regulation (EU) 2024/2847) sets cybersecurity requirements for products with digital elements placed on the Union market, including software.",
      "whyWrong": {
        "c": "NIS2 targets essential and important entities, not the products themselves.",
        "a": "DORA concerns the financial sector and its ICT providers.",
        "b": "ISO 22301 is a voluntary continuity standard, not imposed by law."
      }
    },
    "cjn-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "DORA targets the digital operational resilience of the financial sector: financial entities and third-party ICT service providers.",
      "whyWrong": {
        "d": "The health sector falls under other texts, such as NIS2 or the HDS framework.",
        "b": "The automotive sector is covered by specific regulations (UNECE R155 and R156).",
        "a": "Administrations fall under other schemes than DORA."
      }
    },
    "cjn-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "The accountability principle requires the controller to implement measures and be able to demonstrate compliance with the regulation: hence the importance of documentation.",
      "whyWrong": {
        "b": "Minimization limits collection to necessary data.",
        "d": "Storage limitation sets retention periods.",
        "c": "Accuracy requires up-to-date data."
      }
    },
    "cjn-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "Every breach must be documented, even if not notified. The analysis concluding there is no risk, with its date and author, is the evidence that lets the decision be defended.",
      "whyWrong": {
        "a": "Recording nothing breaches the obligation to document every breach.",
        "b": "Informing customers does not replace internal documentation.",
        "d": "The decision to notify or not belongs to the controller."
      }
    },
    "cjn-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "A regulation is binding in its entirety and directly applicable in the Member States. It may nevertheless leave States margins (designation of authorities, penalties) specified by national law.",
      "whyWrong": {
        "c": "A regulation contains precise obligations.",
        "a": "A regulation is adopted at Union level, not State by State.",
        "b": "It only overrides national law that contradicts it."
      }
    },
    "cjn-q20": {
      "type": "single",
      "correct": "b",
      "explanation": "The administrative fine is pronounced by the supervisory authority (in France, the CNIL) after an inspection or procedure. Internal audits and reviews help comply; they do not sanction.",
      "whyWrong": {
        "d": "An internal audit is not a sanction procedure.",
        "a": "A guide is a recommendation, not a supervisory procedure.",
        "c": "A management review is an internal steering mechanism."
      }
    },
    "cjn-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "SecNumCloud is an ANSSI framework on which a qualification relies. It is not imposed on everyone: it can be required by a customer, a tender or a sector rule.",
      "whyWrong": {
        "b": "It is not a European regulation but a national framework.",
        "d": "It is not a directive: no transposition is involved.",
        "c": "It is not an ISO standard and it is not mandatory for all."
      }
    },
    "cjn-q22": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Regulations, directives and decisions are legal acts of the Union. An ISO standard is produced by a standards body: it is voluntary.",
      "whyWrong": {
        "a": "An ISO standard is not adopted by the Union’s institutions."
      }
    },
    "cjn-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Supervisory authorities (CNIL, sector authorities) draw their powers from the texts. ENISA has no power to sanction companies and a certification body issues or withdraws a certificate.",
      "whyWrong": {
        "c": "ENISA is a support agency with no power to sanction.",
        "d": "A certification body does not impose fines."
      }
    },
    "cjn-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "The grid looks for the purpose, who is bound, the obligation, the deadline, the exceptions, the evidence and the sanction. The cost of a certification is not an element of the text.",
      "whyWrong": {
        "a": "The cost of a certification is not information contained in the obligation."
      }
    },
    "cjn-q25": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Registers, dated procedures and audit reports are verifiable. An oral commitment leaves no usable trace.",
      "whyWrong": {
        "a": "An oral commitment is not verifiable."
      }
    },
    "cjn-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Depending on the text, a breach can entail an administrative sanction, a civil claim for damages and contractual consequences. It does not entail automatic deregistration or mandatory publication of logs.",
      "whyWrong": {
        "c": "No automatic deregistration is provided for on this ground.",
        "d": "No text provides for publishing all security logs."
      }
    },
    "cjn-q27": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Guides and guidelines are soft law: with no binding force of their own, they help interpret obligations. A regulation and a law are binding texts.",
      "whyWrong": {
        "a": "A regulation is legally binding.",
        "d": "A transposition law is legally binding."
      }
    },
    "cjn-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "This is the essential difference with the directive: a regulation is binding in its entirety and directly applicable."
    },
    "cjn-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "The certification proves that a management system meets the standard. Compliance with the GDPR, NIS2 or DORA is assessed requirement by requirement."
    },
    "cjn-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The 72-hour deadline runs from awareness, weekends included: an on-call rota and a ready procedure are needed."
    },
    "cjn-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "ENISA is a support and expertise agency. Sanctions belong to national supervisory authorities according to the applicable texts."
    },
    "cjn-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "A recommendation does not bind by itself. A contract can however make it enforceable between the parties."
    },
    "cjn-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "You must distinguish adopted, published and applicable texts: staggered application dates or postponements may apply, as with the AI Act or NIS2."
    },
    "cjn-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Complying means respecting and being able to demonstrate. Without documented evidence, the measure is hard to defend in an inspection."
    },
    "cjn-q35": {
      "type": "short",
      "accepted": [
        "CNIL",
        "the CNIL",
        "cnil"
      ],
      "explanation": "The Commission nationale de l’informatique et des libertés (CNIL) advises, inspects and sanctions regarding personal data."
    },
    "cjn-q36": {
      "type": "short",
      "accepted": [
        "transposition",
        "the transposition"
      ],
      "explanation": "Transposition is the act by which a State adopts the national measures needed to achieve the result set by a directive."
    },
    "cjn-q37": {
      "type": "short",
      "accepted": [
        "accountability",
        "responsibility"
      ],
      "explanation": "The accountability principle requires implementing measures and being able to demonstrate compliance with the regulation."
    },
    "cjn-q38": {
      "type": "short",
      "accepted": [
        "COFRAC",
        "the cofrac",
        "cofrac"
      ],
      "explanation": "The French Accreditation Committee (COFRAC) assesses the competence of conformity assessment bodies."
    },
    "cjn-q39": {
      "type": "open",
      "model": "It should first examine the GDPR: it processes health data, a special category, probably as a processor for its customers, with security and notification obligations toward them. It must also check the Cyber Resilience Act, since it makes a software product placed on the Union market, and the HDS framework for hosting health data. Depending on its size and sector, NIS2 may concern it once transposed into French law, which remains to be checked. The AI Act applies only if its software embeds an AI system. It must date each verification and rely on official texts.",
      "criteria": [
        "The GDPR and the processor status are identified.",
        "The Cyber Resilience Act and the HDS framework are cited.",
        "NIS2’s dependence on transposition is mentioned.",
        "Verifying dates and official texts is recommended."
      ],
      "explanation": "The reading list depends on role, sector, size and product type: you do not answer with a single text."
    },
    "cjn-q40": {
      "type": "open",
      "model": "The ISO/IEC 27001 certification attests, after a third-party audit, that a security management system meets a standard on a precise scope. It is an excellent foundation, but it is not legal compliance: the GDPR imposes its own obligations (legal bases, data subject rights, register, impact assessment, breach notification) that the standard does not fully cover, and the certified scope may not include all data processing. It can however help demonstrate appropriate security measures. A requirement-by-requirement gap analysis is therefore needed.",
      "criteria": [
        "The certification is presented as a useful but insufficient foundation.",
        "At least one obligation specific to the GDPR is cited.",
        "The scope question is raised.",
        "A gap analysis is recommended."
      ],
      "explanation": "A voluntary standard and a legal obligation have different purposes, evidence and consequences."
    },
    "cjn-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "A regulation applies as is in member states; a directive sets a goal transposed into law.",
      "whyWrong": {
        "d": "Both acts are legally binding.",
        "a": "No rule of that kind exists.",
        "c": "A regulation can target companies."
      }
    },
    "cjn-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Verifiable items are needed: approved policies, logs, minutes and test results."
    }
  },
};
