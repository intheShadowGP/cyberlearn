import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "agent-trace-lab",
  "title": "La trace d’un agent qui a trop fait",
  "category": "ia",
  "level": 3,
  "durationMin": 30,
  "module": "Q",
  "offensive": false,
  "context": "Un assistant interne doit résumer les tickets clients. Il dispose d’une recherche documentaire et d’un outil d’envoi de courriel. La trace d’exécution montre un envoi inattendu. Le contenu est entièrement fictif.",
  "objective": "Identifier l’injection indirecte et les contrôles qui l’auraient arrêtée hors du modèle.",
  "relatedCourses": [
    "q-agents-mcp-securite",
    "q-llm-rag-architecture"
  ],
  "steps": [
    "Suivez chaque étape : entrée, document récupéré, appel d’outil.",
    "Trouvez d’où vient l’instruction suivie.",
    "Placez les contrôles."
  ]
};
