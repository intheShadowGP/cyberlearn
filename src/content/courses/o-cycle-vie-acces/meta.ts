import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "o-cycle-vie-acces",
  "module": "O",
  "topics": [
    "O-iam",
    "O-rbac",
    "O-least-privilege"
  ],
  "title": "Cycle de vie des accès : arrivées, mutations, départs et revues",
  "level": 2,
  "durationMin": 70,
  "summary": "Donner les bons droits à l’arrivée, les ajuster à chaque changement de poste, les retirer au départ et vérifier régulièrement qu’ils restent justifiés.",
  "objectives": [
    "Décrire le cycle arrivée, mutation, départ et ses responsables.",
    "Construire des rôles simples à partir des besoins du poste.",
    "Organiser demandes, approbations et séparation des tâches.",
    "Traiter les comptes non humains et les comptes orphelins.",
    "Mener une revue d’accès qui produit de vraies décisions."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Notions de compte, de mot de passe et de droits"
  ],
  "skills": [
    {
      "id": "o-life-jml",
      "label": "Arrivées, mutations, départs",
      "level": 2
    },
    {
      "id": "o-life-roles",
      "label": "Rôles et moindre privilège",
      "level": 2
    },
    {
      "id": "o-life-request",
      "label": "Demandes et séparation des tâches",
      "level": 2
    },
    {
      "id": "o-life-accounts",
      "label": "Comptes particuliers",
      "level": 2
    },
    {
      "id": "o-life-review",
      "label": "Revues et preuves",
      "level": 2
    }
  ],
  "sectionCount": 10,
  "questionCount": 42,
  "quizSize": 10
};
