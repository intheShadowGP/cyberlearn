import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "h-reconnaissance-osint",
  "module": "H",
  "topics": [
    "H-osint",
    "H-reconnaissance",
    "H-regles-d-engagement"
  ],
  "title": "Reconnaissance et OSINT dans un cadre autorisé",
  "level": 2,
  "durationMin": 70,
  "summary": "Recenser ce qu’une organisation expose publiquement, sans dépasser le périmètre : sources ouvertes, noms de domaine, certificats, métadonnées, vérification et réduction de l’exposition.",
  "objectives": [
    "Fixer le périmètre et les règles avant toute recherche.",
    "Distinguer reconnaissance passive et active.",
    "Exploiter DNS, registres et certificats publics.",
    "Repérer les fuites par les documents et les dépôts.",
    "Vérifier, consigner et transformer les résultats en actions."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Notions de noms de domaine, d’adresses IP et de HTTPS"
  ],
  "skills": [
    {
      "id": "h-osint-scope",
      "label": "Périmètre et légalité",
      "level": 2
    },
    {
      "id": "h-osint-passive",
      "label": "Passif et actif",
      "level": 2
    },
    {
      "id": "h-osint-technical",
      "label": "DNS et certificats",
      "level": 2
    },
    {
      "id": "h-osint-leaks",
      "label": "Documents, personnes et dépôts",
      "level": 2
    },
    {
      "id": "h-osint-report",
      "label": "Vérifier et réduire",
      "level": 2
    }
  ],
  "sectionCount": 10,
  "questionCount": 42,
  "quizSize": 10
};
