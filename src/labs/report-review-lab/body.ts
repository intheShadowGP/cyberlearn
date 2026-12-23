import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "report-review-lab",
  "hints": [
    "Le lecteur doit pouvoir reproduire sans vous appeler.",
    "Un rapport ne doit pas devenir une nouvelle fuite."
  ],
  "questions": [
    {
      "id": "rrl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "h-rep-finding"
      ],
      "prompt": "Quel titre est le plus utile ?",
      "options": [
        {
          "id": "a",
          "text": "Problème de sécurité sur le serveur de production"
        },
        {
          "id": "b",
          "text": "Vulnérabilité critique à corriger de toute urgence"
        },
        {
          "id": "c",
          "text": "Lecture des factures d’autrui par changement d’identifiant"
        },
        {
          "id": "d",
          "text": "Résultat numéro trois du test de mercredi"
        }
      ]
    },
    {
      "id": "rrl-q2",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "h-rep-structure",
        "h-rep-finding"
      ],
      "prompt": "Que faut-il changer dans la preuve ?",
      "options": [
        {
          "id": "a",
          "text": "Masquer l’identité et l’IBAN dans la capture"
        },
        {
          "id": "b",
          "text": "Ajouter cent autres factures pour convaincre"
        },
        {
          "id": "c",
          "text": "Retirer la requête pour ne rien divulguer"
        },
        {
          "id": "d",
          "text": "Décrire les étapes avec deux comptes de test"
        }
      ]
    },
    {
      "id": "rrl-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "h-rep-fix"
      ],
      "prompt": "Quelle recommandation est actionnable ?",
      "options": [
        {
          "id": "a",
          "text": "Vérifier côté serveur le propriétaire et tester le refus"
        },
        {
          "id": "b",
          "text": "Renforcer globalement la sécurité de l’application"
        },
        {
          "id": "c",
          "text": "Masquer le bouton d’accès dans l’interface web"
        },
        {
          "id": "d",
          "text": "Remplacer les numéros par des identifiants aléatoires seuls"
        }
      ]
    },
    {
      "id": "rrl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "h-rep-severity",
        "h-rep-follow"
      ],
      "prompt": "La gravité doit être justifiée par les conditions d’exploitation et les données touchées, puis le constat retesté après correction."
    }
  ]
};
