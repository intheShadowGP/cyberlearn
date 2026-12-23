import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "j-forensique-windows",
  "module": "J",
  "topics": [
    "J-artefacts-windows",
    "J-timeline",
    "J-preservation-des-preuves",
    "J-chaine-de-conservation"
  ],
  "title": "Forensique Windows : artefacts et chronologie",
  "level": 3,
  "durationMin": 80,
  "summary": "Préserver sans altérer, lire les principaux artefacts (journaux, registre, traces d’exécution, système de fichiers), construire une chronologie et conclure avec prudence.",
  "objectives": [
    "Respecter l’ordre de volatilité et la chaîne de conservation.",
    "Exploiter les journaux d’événements utiles.",
    "Identifier des traces d’exécution et de persistance.",
    "Construire une chronologie à partir de sources multiples.",
    "Formuler des conclusions proportionnées aux preuves."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Administration Windows de base, fichiers et processus"
  ],
  "skills": [
    {
      "id": "j-win-preserve",
      "label": "Préservation",
      "level": 3
    },
    {
      "id": "j-win-logs",
      "label": "Journaux",
      "level": 3
    },
    {
      "id": "j-win-execution",
      "label": "Exécution et persistance",
      "level": 3
    },
    {
      "id": "j-win-timeline",
      "label": "Chronologie",
      "level": 3
    },
    {
      "id": "j-win-conclude",
      "label": "Conclusions",
      "level": 3
    }
  ],
  "sectionCount": 10,
  "questionCount": 42,
  "quizSize": 10
};
