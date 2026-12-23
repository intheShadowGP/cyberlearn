// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "l-secure-sdlc-menaces",
  questions: {
    "sds-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "The earlier a flaw is found, the less it costs to fix and the less it reaches production.",
      "whyWrong": {
        "b": "Production on the contrary needs security and monitoring.",
        "a": "Late tests remain useful but are not enough.",
        "c": "A design flaw never disappears without a fix."
      }
    },
    "sds-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "The four Threat Modeling Manifesto questions: what are we working on, what can go wrong, what are we going to do about it, did we do a good enough job.",
      "whyWrong": {
        "b": "A project cost is not the manifesto’s first question.",
        "d": "Choosing a tool comes after the analysis, not before.",
        "c": "Holidays have no link with modeling."
      }
    },
    "sds-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Flows crossing a trust boundary (internet to internal network, user to service) are the first to examine.",
      "whyWrong": {
        "a": "It is a line in the system diagram, not a physical wall.",
        "c": "A contract between suppliers is not a trust boundary.",
        "d": "A naming rule has no link with trust."
      }
    },
    "sds-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Spoofing designates identity impersonation; the property targeted is authenticity.",
      "whyWrong": {
        "a": "Backup storage is not a STRIDE category.",
        "d": "Server security is not the meaning of this letter.",
        "b": "Document signing is not the meaning of this letter."
      }
    },
    "sds-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "SCA inventories components and matches their versions with known vulnerabilities.",
      "whyWrong": {
        "b": "DAST tests the running application, not dependencies.",
        "d": "The interface colour has no link with dependencies.",
        "a": "A load test measures performance, not dependency vulnerabilities."
      }
    },
    "sds-q6": {
      "type": "single",
      "correct": "a",
      "explanation": "Design produces the threat model and architecture decisions; penetration tests come later.",
      "whyWrong": {
        "d": "A final penetration report belongs to verification.",
        "c": "A commercial plan does not belong to the security lifecycle.",
        "b": "A maintenance contract belongs to operation."
      }
    },
    "sds-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "If the design omits authentication, code implementing it faithfully shows no detectable defect.",
      "whyWrong": {
        "c": "Analysis tools do not handle diagrams, which does not explain the flaw.",
        "d": "Source code is not encrypted for analysis tools.",
        "a": "Nothing forbids design in companies."
      }
    },
    "sds-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "Each threat receives an explicit decision, then becomes a requirement or a test.",
      "whyWrong": {
        "a": "Removing a threat from the diagram does not treat it.",
        "c": "Postponing without a decision leaves the risk open.",
        "b": "Entrusting it to an unknown is not a treatment."
      }
    },
    "sds-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "Repudiation is handled through reliable, timestamped, protected logging.",
      "whyWrong": {
        "a": "Spoofing concerns the authenticity of an identity.",
        "d": "Disclosure concerns confidentiality.",
        "b": "Denial of service concerns availability."
      }
    },
    "sds-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "The typical response is server-side access control and least privilege.",
      "whyWrong": {
        "a": "Tampering concerns the integrity of data.",
        "c": "Repudiation concerns proof of an action.",
        "b": "Denial of service concerns availability."
      }
    },
    "sds-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "A verifiable requirement describes a behaviour a test can confirm or refute.",
      "whyWrong": {
        "d": "“Very safe” cannot be tested.",
        "c": "A future promise cannot be verified.",
        "b": "Goodwill cannot be tested."
      }
    },
    "sds-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "An abuse case turns a threat into an attack scenario, the basis of a test.",
      "whyWrong": {
        "c": "An abuse case replaces no authentication control.",
        "a": "It does not prove the absence of threats.",
        "d": "It does not measure network speed."
      }
    },
    "sds-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "DAST sees what an attacker would see and detects configuration errors.",
      "whyWrong": {
        "b": "SAST analyses code without running it.",
        "d": "SCA inventories dependencies.",
        "c": "Architecture review is a design activity."
      }
    },
    "sds-q14": {
      "type": "single",
      "correct": "c",
      "explanation": "Interactive analysis observes data flow during tests; it depends on the coverage of those tests.",
      "whyWrong": {
        "d": "IAST relies on tests, it does not remove them.",
        "a": "It does not replace the threat model.",
        "b": "It on the contrary requires instrumentation."
      }
    },
    "sds-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "An effective gate blocks on critical, exploitable findings, and warns on the rest.",
      "whyWrong": {
        "b": "The number of alerts measures tool noise.",
        "a": "Mood is not a security criterion.",
        "c": "Message length measures no risk."
      }
    },
    "sds-q16": {
      "type": "single",
      "correct": "b",
      "explanation": "An exception with no expiry becomes a decision not to fix, not owned.",
      "whyWrong": {
        "c": "An oral agreement with no date cannot be tracked.",
        "d": "A permanent exception hides an untreated risk.",
        "a": "Without written justification, no review is possible."
      }
    },
    "sds-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "Fix time reflects responsiveness on risks, provided criticalities are not mixed.",
      "whyWrong": {
        "a": "The number of pages does not measure risk.",
        "c": "The number of tools does not measure risk.",
        "d": "Meeting duration does not measure risk."
      }
    },
    "sds-q18": {
      "type": "single",
      "correct": "a",
      "explanation": "It is a design flaw: it is spotted by examining flows and trust boundaries.",
      "whyWrong": {
        "b": "The site colour has nothing to do with this flaw.",
        "d": "A load test measures performance, not authentication.",
        "c": "A secrets search detects keys, not missing authentication."
      }
    },
    "sds-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Access to unauthorized data combines disclosure and elevation (access beyond one’s rights).",
      "whyWrong": {
        "a": "Repudiation concerns proof of an action.",
        "b": "A denial of service does not make data readable.",
        "c": "Spoofing is not at issue: the user is genuine."
      }
    },
    "sds-q20": {
      "type": "single",
      "correct": "c",
      "explanation": "The gate is modulated by the change’s risk: human review, updated threat model and authorization tests.",
      "whyWrong": {
        "d": "Gates are not all identical: they depend on risk.",
        "b": "Sensitive changes exist.",
        "a": "Tools apply to all changes."
      }
    },
    "sds-q21": {
      "type": "single",
      "correct": "d",
      "explanation": "An expired exception not reviewed shows a process that is not applied.",
      "whyWrong": {
        "c": "An up-to-date threat model is an objective to maximize.",
        "b": "Test coverage is an objective to increase.",
        "a": "The number of trained champions is an objective to increase."
      }
    },
    "sds-q22": {
      "type": "single",
      "correct": "a",
      "explanation": "The link between threat, requirement, test and ticket ensures each treatment decision is followed through to a verification.",
      "whyWrong": {
        "c": "Code review remains useful alongside tests.",
        "b": "Requirements must remain documented to be verifiable.",
        "d": "Follow-up is not meant to delay deliveries."
      }
    },
    "sds-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Tests, dynamic analysis and targeted tests verify security. The pricing policy is not part of it.",
      "whyWrong": {
        "d": "The pricing policy is not a security verification activity."
      }
    },
    "sds-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Entities, processes, stores, flows and boundaries make up the diagram. A supplies catalogue is not part of it.",
      "whyWrong": {
        "d": "The supplies catalogue is not an element of the flow diagram."
      }
    },
    "sds-q25": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Validation, integrity and encryption limit tampering. Trusting the client is the source of the problem.",
      "whyWrong": {
        "a": "Trusting client parameters is precisely what allows tampering."
      }
    },
    "sds-q26": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "SAST, SCA and secrets search find implementation flaws. A design flaw escapes tools.",
      "whyWrong": {
        "b": "A design flaw with no code error escapes tools."
      }
    },
    "sds-q27": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Champions and lessons learned embed security in teams; counting alerts or avoiding training weakens it.",
      "whyWrong": {
        "a": "Counting only alerts rewards noisy tools.",
        "d": "Avoiding training deprives teams of the needed skills."
      }
    },
    "sds-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It is done early, as a team, and redone when the architecture changes."
    },
    "sds-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Tools find implementation flaws; design is verified by the threat model."
    },
    "sds-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "It amounts to deciding not to fix without anyone owning or reviewing it."
    },
    "sds-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Otherwise the threat model remains a document with no effect on the software."
    },
    "sds-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "The six categories force a methodical examination of each element of the diagram."
    },
    "sds-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "It rewards noisy tools; fix times, expired exceptions and escaped vulnerabilities are preferred."
    },
    "sds-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Internal flows often cross trust boundaries and deserve the same examination."
    },
    "sds-q35": {
      "type": "short",
      "accepted": [
        "STRIDE",
        "stride"
      ],
      "explanation": "STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege."
    },
    "sds-q36": {
      "type": "short",
      "accepted": [
        "SAST",
        "sast"
      ],
      "explanation": "SAST analyses source code without running it; it locates the line but produces false positives."
    },
    "sds-q37": {
      "type": "short",
      "accepted": [
        "trust boundary",
        "the trust boundary"
      ],
      "explanation": "An exception with no expiry date amounts to deciding not to fix, without anyone owning or reviewing it."
    },
    "sds-q38": {
      "type": "short",
      "accepted": [
        "security gate",
        "gate",
        "a security gate"
      ],
      "explanation": "A security gate rests on exploitable risk and not on the number of alerts."
    },
    "sds-q39": {
      "type": "open",
      "model": "I frame the service and the sensitive data, then draw the flow diagram with entities, processes, stores and trust boundaries (internet to API, API to payment, application network to administration console). I examine each flow crossing a boundary with STRIDE, decide for each threat to eliminate, reduce, transfer or accept, then write requirements, abuse cases and tests linked to the backlog. I then choose analysis tools according to the threats and revise the model at each change.",
      "criteria": [
        "The flow diagram and boundaries are described.",
        "STRIDE is applied to flows crossing a boundary.",
        "A decision is made per threat.",
        "Requirements, abuse cases and tests are linked to the backlog."
      ],
      "explanation": "Modeling produces requirements and tests, not just a document."
    },
    "sds-q40": {
      "type": "open",
      "model": "The rule measures noise, not risk. I propose to block on a detected secret or a critical exploitable vulnerability, to warn on the rest with a fix deadline, and to reinforce sensitive changes (authentication, payment, rights) with an updated threat model, authorization tests and human review. Exceptions become written, with owner, compensating measures and short expiry, tracked in a register reviewed monthly, with an indicator of expired exceptions that must tend to zero.",
      "criteria": [
        "The critique of the alert-count rule is made.",
        "A risk-based rule is proposed.",
        "Sensitive changes are reinforced.",
        "Exception management is described."
      ],
      "explanation": "An effective gate rests on exploitable risk and controlled exceptions."
    },
    "sds-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "Without reliable records an author can deny the act: log identity, action and time safely.",
      "whyWrong": {
        "c": "The service answers normally here.",
        "d": "No data leaks in this case.",
        "a": "No extra right is being obtained."
      }
    },
    "sds-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Everything would be blocked: stop new serious defects and handle the backlog with a plan."
    }
  },
};
