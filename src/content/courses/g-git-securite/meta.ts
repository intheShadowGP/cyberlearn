import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "g-git-securite",
  "module": "G",
  "topics": [
    "G-code-review",
    "G-supply-chain-security",
    "G-secure-coding"
  ],
  "title": "Git et revue de code : protéger son dépôt",
  "level": 1,
  "durationMin": 70,
  "summary": "Comprendre ce que Git enregistre, éviter d’y déposer des secrets, protéger la branche principale et faire de la revue de code un vrai contrôle de sécurité.",
  "objectives": [
    "Expliquer commits, branches et historique, et ce qui reste après une suppression.",
    "Empêcher l’enregistrement de secrets et réagir s’il a lieu.",
    "Protéger la branche principale par des règles vérifiables.",
    "Mener une revue de code attentive à la sécurité.",
    "Limiter les droits des comptes et des automatisations."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Aucun : savoir ouvrir un terminal suffit"
  ],
  "skills": [
    {
      "id": "g-git-history",
      "label": "Modèle de Git et historique",
      "level": 1
    },
    {
      "id": "g-git-secrets",
      "label": "Secrets dans les dépôts",
      "level": 1
    },
    {
      "id": "g-git-branch",
      "label": "Protection des branches",
      "level": 1
    },
    {
      "id": "g-git-review",
      "label": "Revue de code orientée sécurité",
      "level": 1
    },
    {
      "id": "g-git-access",
      "label": "Accès et automatisations",
      "level": 1
    }
  ],
  "sectionCount": 10,
  "questionCount": 41,
  "quizSize": 10
};
