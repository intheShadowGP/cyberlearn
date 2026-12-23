import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "backup-restore-lab",
  "hints": [
    "Une copie accessible avec le compte compromis n’est pas une copie isolée.",
    "Le RPO se mesure entre la copie retenue et l’incident."
  ],
  "questions": [
    {
      "id": "brl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-stor-backup"
      ],
      "prompt": "Quelle copie permet la perte de données la plus faible tout en restant fiable ?",
      "options": [
        {
          "id": "a",
          "text": "C, antérieure à la compromission"
        },
        {
          "id": "b",
          "text": "A, la plus récente des copies disponibles"
        },
        {
          "id": "c",
          "text": "B, immuable et protégée par une clé distincte"
        },
        {
          "id": "d",
          "text": "D, prise une heure avant la détection"
        }
      ]
    },
    {
      "id": "brl-q2",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "k-ransom-backup"
      ],
      "prompt": "En restaurant la copie B, l’entreprise respecte son RPO de 24 heures."
    },
    {
      "id": "brl-q3",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "c-stor-restore",
        "k-ransom-backup"
      ],
      "prompt": "Quels obstacles au redémarrage le test d’octobre annonçait-il ?",
      "options": [
        {
          "id": "a",
          "text": "Le temps de téléchargement dépasse à lui seul le RTO"
        },
        {
          "id": "b",
          "text": "La clé de la sauvegarde est stockée sur le NAS touché"
        },
        {
          "id": "c",
          "text": "La vérification des empreintes avait échoué"
        },
        {
          "id": "d",
          "text": "La copie testée n’était pas immuable"
        }
      ]
    },
    {
      "id": "brl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "k-ransom-respond"
      ],
      "prompt": "Que faire avant de restaurer ?",
      "options": [
        {
          "id": "a",
          "text": "Payer la rançon pour comparer les deux méthodes"
        },
        {
          "id": "b",
          "text": "Confiner, renouveler les secrets et préparer des systèmes sains"
        },
        {
          "id": "c",
          "text": "Restaurer immédiatement par-dessus les serveurs chiffrés"
        },
        {
          "id": "d",
          "text": "Supprimer les copies chiffrées pour libérer de l’espace"
        }
      ]
    }
  ]
};
