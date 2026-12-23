import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "m-crise-cyber-resilience",
  "module": "M",
  "topics": [
    "M-gestion-de-crise-cyber",
    "M-exercices-de-crise"
  ],
  "title": "Gestion de crise d’origine cyber : gouverner, décider, communiquer, reconstruire et s’entraîner",
  "level": 4,
  "durationMin": 140,
  "summary": "Dépasser la réponse à incident : organiser une cellule de crise, décider sous incertitude, communiquer en interne et en externe, gérer les obligations de notification, piloter la reprise en mode dégradé, conduire la reconstruction et la sortie de crise, puis s’entraîner par des exercices.",
  "objectives": [
    "Distinguer un incident, une crise et une situation de continuité, et définir des critères de bascule.",
    "Organiser une cellule de crise avec des rôles, une cadence et des outils hors du système compromis.",
    "Décider sous incertitude en s’appuyant sur des options, des délais et des risques explicites.",
    "Construire une communication de crise cohérente en interne et en externe, et gérer les notifications.",
    "Piloter le mode dégradé, la reprise et la reconstruction des services dans un ordre justifié.",
    "Conduire un retour d’expérience et concevoir des exercices de crise utiles."
  ],
  "prerequisites": [
    "m-gouvernance-operationnelle"
  ],
  "prerequisiteKnowledge": [
    "Cours « Gouvernance opérationnelle : actifs, données, vulnérabilités, fournisseurs et audits »",
    "Notions de réponse à incident et de continuité d’activité"
  ],
  "skills": [
    {
      "id": "cr-bascule",
      "label": "Distinguer incident et crise, critères de bascule",
      "level": 4
    },
    {
      "id": "cr-cellule",
      "label": "Organiser la cellule de crise",
      "level": 4
    },
    {
      "id": "cr-decision",
      "label": "Décider sous incertitude",
      "level": 4
    },
    {
      "id": "cr-comm",
      "label": "Communication de crise et notifications",
      "level": 4
    },
    {
      "id": "cr-reprise",
      "label": "Mode dégradé, reprise et reconstruction",
      "level": 4
    },
    {
      "id": "cr-rex",
      "label": "Retour d’expérience et exercices de crise",
      "level": 4
    }
  ],
  "sectionCount": 7,
  "questionCount": 42,
  "quizSize": 10
};
