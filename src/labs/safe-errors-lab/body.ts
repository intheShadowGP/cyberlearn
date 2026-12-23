import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "safe-errors-lab",
  "hints": [
    "Que vaut la décision quand la vérification ne peut pas avoir lieu ?",
    "Une entrée non neutralisée peut fabriquer une fausse ligne."
  ],
  "questions": [
    {
      "id": "sel-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "g-err-failclosed"
      ],
      "prompt": "Pourquoi des requêtes ont-elles été autorisées pendant la panne ?",
      "options": [
        {
          "id": "a",
          "text": "L’annuaire renvoie toujours vrai quand il est arrêté"
        },
        {
          "id": "b",
          "text": "Le journal de niveau info désactive le contrôle"
        },
        {
          "id": "c",
          "text": "La décision vaut « autorisé » par défaut et l’erreur est ignorée"
        },
        {
          "id": "d",
          "text": "Le code 500 autorise implicitement la requête"
        }
      ]
    },
    {
      "id": "sel-q2",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "g-err-messages",
        "g-err-logging"
      ],
      "prompt": "Quelles informations ne devraient pas apparaître ?",
      "options": [
        {
          "id": "a",
          "text": "Le résultat de la décision d’autorisation"
        },
        {
          "id": "b",
          "text": "L’adresse de l’annuaire renvoyée au client"
        },
        {
          "id": "c",
          "text": "Un horodatage dans chaque ligne du journal"
        },
        {
          "id": "d",
          "text": "Le mot de passe écrit dans le journal"
        }
      ]
    },
    {
      "id": "sel-q3",
      "type": "truefalse",
      "difficulty": 3,
      "skills": [
        "g-err-integrity"
      ],
      "prompt": "La ligne « connexion réussie pour user=admin » peut avoir été fabriquée par un nom d’utilisateur contenant un saut de ligne."
    },
    {
      "id": "sel-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "g-err-resources"
      ],
      "prompt": "Que faut-il prévoir lorsque l’annuaire est lent ou indisponible ?",
      "options": [
        {
          "id": "a",
          "text": "Une attente illimitée jusqu’au retour de l’annuaire"
        },
        {
          "id": "b",
          "text": "Un délai borné, puis un refus signalé à la supervision"
        },
        {
          "id": "c",
          "text": "Une autorisation temporaire pour tous les comptes"
        },
        {
          "id": "d",
          "text": "Des tentatives continues sans aucune pause"
        }
      ]
    }
  ]
};
