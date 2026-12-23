import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "git-leak-lab",
  "hints": [
    "Un commit de suppression n’efface pas le commit précédent.",
    "Demandez-vous qui a déjà pu copier le dépôt."
  ],
  "questions": [
    {
      "id": "gll-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "g-git-history"
      ],
      "prompt": "Quel commit a introduit le jeton ? (identifiant court)",
      "placeholder": "abc1234"
    },
    {
      "id": "gll-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "g-git-secrets"
      ],
      "prompt": "Quelle est la première action ?",
      "options": [
        {
          "id": "a",
          "text": "Ajouter config.env au fichier .gitignore"
        },
        {
          "id": "b",
          "text": "Révoquer le jeton et en émettre un nouveau"
        },
        {
          "id": "c",
          "text": "Réécrire l’historique puis conserver le même jeton"
        },
        {
          "id": "d",
          "text": "Rendre le dépôt privé sans toucher au jeton"
        }
      ]
    },
    {
      "id": "gll-q3",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "g-git-secrets",
        "g-git-branch"
      ],
      "prompt": "Quelles mesures préviennent la récidive ?",
      "options": [
        {
          "id": "a",
          "text": "Messages de commit plus longs et détaillés"
        },
        {
          "id": "b",
          "text": "Commits regroupés une fois par semaine"
        },
        {
          "id": "c",
          "text": "Détection de secrets avant l’envoi au serveur"
        },
        {
          "id": "d",
          "text": "Secrets fournis à l’exécution, hors du dépôt"
        }
      ]
    },
    {
      "id": "gll-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "g-git-access"
      ],
      "prompt": "Les journaux d’utilisation de l’API doivent être examinés depuis la date du commit fautif."
    }
  ]
};
