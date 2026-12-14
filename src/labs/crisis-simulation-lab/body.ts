import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "crisis-simulation-lab",
  "hints": [
    "Un bon message dit ce qui est établi, ce qui est inconnu, ce qui est fait et quand vous reparlerez.",
    "Les délais de notification courent à partir de la prise de connaissance, pas de la certitude complète.",
    "Un RETEX utile se termine par des actions avec un responsable et une échéance."
  ],
  "questions": [
    {
      "id": "crisim-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "cr-bascule"
      ],
      "prompt": "Au premier signe de chiffrement massif, quelle première action est la plus prudente ?",
      "options": [
        {
          "id": "a",
          "text": "Isoler les systèmes touchés du réseau tout en préservant les preuves"
        },
        {
          "id": "b",
          "text": "Tout éteindre et réinstaller immédiatement"
        },
        {
          "id": "c",
          "text": "Attendre de voir si cela s’étend"
        },
        {
          "id": "d",
          "text": "Payer la rançon pour gagner du temps"
        }
      ]
    },
    {
      "id": "crisim-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "cr-cellule",
        "cr-decision"
      ],
      "prompt": "Pourquoi nommer un décideur et des rôles dans la cellule de crise ?",
      "options": [
        {
          "id": "a",
          "text": "Pour éviter les décisions contradictoires et tracer qui décide quoi"
        },
        {
          "id": "b",
          "text": "Pour limiter les réunions à la seule informatique"
        },
        {
          "id": "c",
          "text": "Pour que la direction n’ait pas à être informée"
        },
        {
          "id": "d",
          "text": "Pour retarder les décisions difficiles"
        }
      ]
    },
    {
      "id": "crisim-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "cr-comm"
      ],
      "prompt": "Un dirigeant veut écrire : « Aucune donnée n’a été volée ». Que recommandez-vous ?",
      "options": [
        {
          "id": "a",
          "text": "Ne pas affirmer ce qui n’est pas vérifié ; dire ce qui est établi, ce qui est en cours d’analyse et quand le prochain point aura lieu"
        },
        {
          "id": "b",
          "text": "L’écrire pour rassurer"
        },
        {
          "id": "c",
          "text": "Ne rien dire tant que tout n’est pas résolu"
        },
        {
          "id": "d",
          "text": "Désigner un coupable pour calmer les équipes"
        }
      ]
    },
    {
      "id": "crisim-q4",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "cr-reprise",
        "cr-rex"
      ],
      "prompt": "Quelles pratiques relèvent d’une reprise d’activité maîtrisée après un rançongiciel ?",
      "options": [
        {
          "id": "a",
          "text": "Restaurer par priorités métier"
        },
        {
          "id": "b",
          "text": "Utiliser des sauvegardes vérifiées saines"
        },
        {
          "id": "c",
          "text": "Vérifier l’éradication avant de reconnecter"
        },
        {
          "id": "d",
          "text": "Tout relancer immédiatement pour limiter l’arrêt"
        }
      ]
    },
    {
      "id": "crisim-q5",
      "type": "open",
      "difficulty": 3,
      "skills": [
        "cr-comm",
        "cr-rex"
      ],
      "prompt": "Rédigez en 5 à 8 lignes un message de crise destiné aux 300 collaborateurs, le lundi à 10 h, après la détection du rançongiciel."
    }
  ]
};
