import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "ci-pipeline-review-lab",
  "hints": [
    "`pull_request_target` s’exécute dans le contexte du dépôt de base.",
    "Le titre d’une contribution est écrit par son auteur."
  ],
  "questions": [
    {
      "id": "cipl-q1",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "l-dso-ci"
      ],
      "prompt": "Quel est le défaut le plus grave de ce flux ?",
      "options": [
        {
          "id": "a",
          "text": "Il utilise une machine hébergée plutôt qu’une machine interne"
        },
        {
          "id": "b",
          "text": "Il lance les tests après l’installation des paquets"
        },
        {
          "id": "c",
          "text": "Il se déclenche aussi à chaque mise à jour de la contribution"
        },
        {
          "id": "d",
          "text": "Il exécute le code d’un inconnu avec les secrets du dépôt"
        }
      ]
    },
    {
      "id": "cipl-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "l-dso-ci"
      ],
      "prompt": "Que permet un titre de contribution forgé ?",
      "options": [
        {
          "id": "a",
          "text": "Injecter des commandes dans l’étape `run`"
        },
        {
          "id": "b",
          "text": "Modifier l’historique de la branche principale sans droits"
        },
        {
          "id": "c",
          "text": "Contourner le chiffrement des secrets au repos"
        },
        {
          "id": "d",
          "text": "Changer le nom du dépôt de base"
        }
      ]
    },
    {
      "id": "cipl-q3",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "l-dso-supply"
      ],
      "prompt": "Référencer une action tierce par `@main` garantit que le code exécuté reste celui qui a été relu."
    },
    {
      "id": "cipl-q4",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "l-dso-pipeline"
      ],
      "prompt": "Quelles corrections réduisent réellement le risque ?",
      "options": [
        {
          "id": "a",
          "text": "Renommer le secret pour qu’il soit moins reconnaissable"
        },
        {
          "id": "b",
          "text": "Ajouter un commentaire demandant de la prudence"
        },
        {
          "id": "c",
          "text": "Tester les contributions externes avec `pull_request`, sans secrets"
        },
        {
          "id": "d",
          "text": "Limiter `permissions` au strict nécessaire par tâche"
        }
      ]
    },
    {
      "id": "cipl-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "l-dso-incident"
      ],
      "prompt": "Une contribution suspecte a déjà déclenché le flux. Première mesure ?",
      "options": [
        {
          "id": "a",
          "text": "Fermer la contribution et attendre un éventuel signalement"
        },
        {
          "id": "b",
          "text": "Supprimer l’historique d’exécution du flux"
        },
        {
          "id": "c",
          "text": "Changer la description publique du projet"
        },
        {
          "id": "d",
          "text": "Révoquer le jeton de publication et vérifier les versions publiées"
        }
      ]
    }
  ]
};
