import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "access-review-lab",
  "hints": [
    "Un départ sans désactivation crée un compte orphelin.",
    "Saisir et approuver un paiement ne doivent pas revenir à la même personne."
  ],
  "questions": [
    {
      "id": "arl-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "o-life-review"
      ],
      "prompt": "Quel compte appartient à une personne partie ?",
      "placeholder": "compte"
    },
    {
      "id": "arl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "o-life-roles"
      ],
      "prompt": "Pourquoi les rôles de b.leroy posent-ils problème ?",
      "options": [
        {
          "id": "a",
          "text": "La double authentification est absente sur ce compte"
        },
        {
          "id": "b",
          "text": "Une personne seule peut saisir puis approuver un paiement"
        },
        {
          "id": "c",
          "text": "La mutation interdit toute connexion à l’application"
        },
        {
          "id": "d",
          "text": "Le compte n’a pas été utilisé depuis six mois"
        }
      ]
    },
    {
      "id": "arl-q3",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "o-priv-inventaire",
        "o-pam-outils"
      ],
      "prompt": "Quels constats concernent les accès à privilèges ?",
      "options": [
        {
          "id": "a",
          "text": "Un administrateur appartient à l’informatique"
        },
        {
          "id": "b",
          "text": "Un compte générique « admin » est utilisé"
        },
        {
          "id": "c",
          "text": "Les administrateurs n’ont pas de second facteur"
        },
        {
          "id": "d",
          "text": "Un rôle de lecture est attribué en comptabilité"
        }
      ]
    },
    {
      "id": "arl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "o-pra-sensibles"
      ],
      "prompt": "Si le responsable valide toute la liste sans commentaire, la revue a rempli son objectif."
    }
  ]
};
