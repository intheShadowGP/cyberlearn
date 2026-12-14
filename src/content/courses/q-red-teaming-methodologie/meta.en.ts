import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "AI red teaming: methodology, adversarial testing, scoring and audit report",
  "summary": "Conduct a controlled adversarial audit of an AI system: frame scope and rules of engagement, model threats, design reproducible tests (injection, jailbreak, leakage, tool abuse, consumption), evaluate guardrails, score vulnerabilities, write a report and a remediation plan. This course combines the study of attacks against AI applications and their practice.",
  "objectives": [
    "Frame a red teaming exercise: scope, authorizations, data, rules of engagement, emergency stop.",
    "Build a threat model of an AI system from the OWASP and MITRE ATLAS lists.",
    "Design reproducible adversarial tests and measure their success rate.",
    "Evaluate guardrails by balancing protection and false refusals.",
    "Score an AI vulnerability by impact, exploitability and reach.",
    "Write an audit report with reproducible evidence and a tracked remediation plan."
  ],
  "prerequisiteKnowledge": [
    "“Security of AI applications: prompt injection, agents and data” course",
    "Notions of penetration testing and audit reports"
  ],
  "skills": {
    "rt-cadrage": "Framing an exercise: authorization, scope, rules of engagement",
    "rt-menaces": "Threat model of an AI system (OWASP, ATLAS)",
    "rt-attaques": "Attacks on AI applications and how to test them",
    "rt-tests": "Reproducible adversarial tests and regression",
    "rt-garde": "Guardrail evaluation",
    "rt-scoring": "Scoring AI vulnerabilities",
    "rt-rapport": "Audit report and remediation plan"
  }
};
