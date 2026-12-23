import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "h-rapport-remediation",
  "module": "H",
  "topics": [
    "H-reporting",
    "H-remediation",
    "H-gestion-des-preuves"
  ],
  "title": "Rédiger un rapport de test et piloter la remédiation",
  "level": 2,
  "durationMin": 70,
  "summary": "Transformer des constats en décisions : preuves reproductibles, gravité justifiée, recommandations réalisables, suivi des corrections et contre-test.",
  "objectives": [
    "Structurer un rapport pour des lecteurs différents.",
    "Décrire un constat de façon vérifiable et reproductible.",
    "Évaluer la gravité avec le contexte, pas seulement un score.",
    "Formuler des recommandations applicables et priorisées.",
    "Suivre les corrections et vérifier par un contre-test."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Vocabulaire de base des vulnérabilités ; cadre d’autorisation d’un test"
  ],
  "skills": [
    {
      "id": "h-rep-structure",
      "label": "Structure et publics",
      "level": 2
    },
    {
      "id": "h-rep-finding",
      "label": "Constats et preuves",
      "level": 2
    },
    {
      "id": "h-rep-severity",
      "label": "Gravité et priorité",
      "level": 2
    },
    {
      "id": "h-rep-fix",
      "label": "Recommandations",
      "level": 2
    },
    {
      "id": "h-rep-follow",
      "label": "Suivi et contre-test",
      "level": 2
    }
  ],
  "sectionCount": 10,
  "questionCount": 42,
  "quizSize": 10
};
