import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Security of AI agents and autonomous tools: MCP, identities, isolation and human approval",
  "summary": "Design and audit an AI agent that calls tools: architecture and action loop, the MCP protocol, agent identities and tokens, isolation and sandboxing, human approval by risk, agent-specific threats (OWASP 2026 list), traceability and emergency stop.",
  "objectives": [
    "Describe an agent’s architecture and the perceive, decide, act loop.",
    "Explain the role of the Model Context Protocol and its security principles, including distrust of tool descriptions.",
    "Define an agent’s identity, permissions and tokens following least privilege and delegation.",
    "Choose an isolation (sandbox, network, files) suited to an agent’s tools.",
    "Build a human approval policy based on impact and reversibility.",
    "Link agent-specific threats to controls and to logging evidence."
  ],
  "prerequisiteKnowledge": [
    "“Security of AI applications: prompt injection, agents and data” course",
    "Notions of APIs, access tokens and OAuth"
  ],
  "skills": {
    "ag-archi": "Agent architecture and action loop",
    "ag-mcp": "Model Context Protocol and trust in tools",
    "ag-identite": "Agent identities, delegation and secrets",
    "ag-isolation": "Isolation and sandboxing of tools",
    "ag-validation": "Graded human approval",
    "ag-menaces": "Agent-specific threats (OWASP agentic 2026)",
    "ag-trace": "Logging, traceability and emergency stop"
  }
};
