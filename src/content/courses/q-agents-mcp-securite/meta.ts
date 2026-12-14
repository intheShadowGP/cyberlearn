import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "q-agents-mcp-securite",
  "module": "Q",
  "topics": [
    "Q-model-context-protocol",
    "Q-identites-et-permissions-des-agents",
    "Q-securite-des-agents-ia",
    "Q-securite-des-outils-et-connecteurs"
  ],
  "title": "Sécurité des agents d’IA et des outils autonomes : MCP, identités, isolation et validation humaine",
  "level": 4,
  "durationMin": 130,
  "summary": "Concevoir et auditer un agent d’IA qui appelle des outils : architecture et boucle d’action, protocole MCP, identités et jetons des agents, isolation et bac à sable, validation humaine selon le risque, menaces propres aux agents (liste OWASP 2026), traçabilité et arrêt d’urgence.",
  "objectives": [
    "Décrire l’architecture d’un agent et la boucle perception, décision, action.",
    "Expliquer le rôle du Model Context Protocol et ses principes de sécurité, y compris la méfiance envers les descriptions d’outils.",
    "Définir l’identité, les permissions et les jetons d’un agent selon le moindre privilège et la délégation.",
    "Choisir une isolation (bac à sable, réseau, fichiers) adaptée aux outils d’un agent.",
    "Construire une politique de validation humaine fondée sur l’impact et la réversibilité.",
    "Relier les menaces propres aux agents à des contrôles et à des preuves de journalisation."
  ],
  "prerequisites": [
    "q-securite-llm"
  ],
  "prerequisiteKnowledge": [
    "Cours « Sécurité des applications d’IA : injection de prompt, agents et données »",
    "Notions d’API, de jetons d’accès et d’OAuth"
  ],
  "skills": [
    {
      "id": "ag-archi",
      "label": "Architecture d’un agent et boucle d’action",
      "level": 4
    },
    {
      "id": "ag-mcp",
      "label": "Model Context Protocol et confiance envers les outils",
      "level": 4
    },
    {
      "id": "ag-identite",
      "label": "Identités, délégation et secrets des agents",
      "level": 4
    },
    {
      "id": "ag-isolation",
      "label": "Isolation et bac à sable des outils",
      "level": 4
    },
    {
      "id": "ag-validation",
      "label": "Validation humaine graduée",
      "level": 4
    },
    {
      "id": "ag-menaces",
      "label": "Menaces propres aux agents (OWASP agentique 2026)",
      "level": 4
    },
    {
      "id": "ag-trace",
      "label": "Journalisation, traçabilité et arrêt d’urgence",
      "level": 4
    }
  ],
  "sectionCount": 8,
  "questionCount": 40,
  "quizSize": 10
};
