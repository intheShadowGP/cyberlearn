import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "i-reponse-hameconnage",
  "module": "I",
  "topics": [
    "I-reponse-a-incident",
    "I-investigation",
    "I-playbooks",
    "I-ioc"
  ],
  "title": "Traiter un signalement d’hameçonnage",
  "level": 1,
  "durationMin": 60,
  "summary": "Du message signalé à la clôture : examiner sans risque, lire les en-têtes, mesurer qui a été touché, contenir, remédier et remercier la personne qui a alerté.",
  "objectives": [
    "Recueillir un signalement sans décourager la personne.",
    "Examiner un message, un lien et une pièce jointe sans s’exposer.",
    "Interpréter les principaux en-têtes et résultats d’authentification.",
    "Déterminer qui a reçu, cliqué ou saisi des identifiants.",
    "Contenir, remédier et tirer les enseignements."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Usage courant de la messagerie et du navigateur"
  ],
  "skills": [
    {
      "id": "i-phish-intake",
      "label": "Signalement",
      "level": 1
    },
    {
      "id": "i-phish-examine",
      "label": "Examen sans risque",
      "level": 1
    },
    {
      "id": "i-phish-headers",
      "label": "En-têtes et authentification",
      "level": 1
    },
    {
      "id": "i-phish-scope",
      "label": "Étendue",
      "level": 1
    },
    {
      "id": "i-phish-respond",
      "label": "Confinement et suites",
      "level": 1
    }
  ],
  "sectionCount": 10,
  "questionCount": 41,
  "quizSize": 10
};
