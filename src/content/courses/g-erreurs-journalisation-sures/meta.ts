import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "g-erreurs-journalisation-sures",
  "module": "G",
  "topics": [
    "G-secure-coding",
    "G-code-review"
  ],
  "title": "Erreurs et journalisation sûres dans le code",
  "level": 3,
  "durationMin": 75,
  "summary": "Gérer les échecs sans révéler de détails ni laisser le système ouvert, et écrire des journaux utiles sans y déverser de secrets ni permettre leur falsification.",
  "objectives": [
    "Échouer en refusant plutôt qu’en autorisant.",
    "Séparer le message à l’utilisateur du détail destiné à l’équipe.",
    "Libérer les ressources et préserver la cohérence en cas d’échec.",
    "Choisir ce qu’on journalise et ce qu’on n’écrit jamais.",
    "Empêcher l’injection dans les journaux et tester les chemins d’erreur."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Bases de programmation : fonctions, exceptions ou codes de retour"
  ],
  "skills": [
    {
      "id": "g-err-failclosed",
      "label": "Échec sûr",
      "level": 3
    },
    {
      "id": "g-err-messages",
      "label": "Messages et détails",
      "level": 3
    },
    {
      "id": "g-err-resources",
      "label": "Ressources et cohérence",
      "level": 3
    },
    {
      "id": "g-err-logging",
      "label": "Contenu des journaux",
      "level": 3
    },
    {
      "id": "g-err-integrity",
      "label": "Intégrité et tests",
      "level": 3
    }
  ],
  "sectionCount": 10,
  "questionCount": 42,
  "quizSize": 10
};
