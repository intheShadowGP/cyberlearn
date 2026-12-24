import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "mobile-manifest-lab",
  "hints": [
    "Un composant exporté peut être lancé par une autre application.",
    "Le point d’entrée principal doit être exporté ; un écran d’approbation beaucoup moins."
  ],
  "questions": [
    {
      "id": "mobl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "mob-echanges"
      ],
      "prompt": "Quel composant exporté doit être corrigé en priorité ?",
      "options": [
        {
          "id": "a",
          "text": "MainActivity"
        },
        {
          "id": "b",
          "text": "ReceiptsProvider"
        },
        {
          "id": "c",
          "text": "Aucun des composants déclarés"
        },
        {
          "id": "d",
          "text": "ApproveExpenseActivity"
        }
      ]
    },
    {
      "id": "mobl-q2",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "mob-donnees"
      ],
      "prompt": "Quels éléments montrent une exposition de données sensibles ?",
      "options": [
        {
          "id": "a",
          "text": "Le jeton de rafraîchissement écrit dans le journal"
        },
        {
          "id": "b",
          "text": "La sauvegarde autorisée sans restriction"
        },
        {
          "id": "c",
          "text": "La permission d’accès à Internet"
        },
        {
          "id": "d",
          "text": "Le fournisseur de reçus non exporté"
        }
      ]
    },
    {
      "id": "mobl-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "mob-echanges"
      ],
      "prompt": "Que permet la configuration réseau à quelqu’un placé sur le même Wi-Fi ?",
      "options": [
        {
          "id": "a",
          "text": "Retirer les permissions accordées par l’utilisateur"
        },
        {
          "id": "b",
          "text": "Lire et modifier les envois faits en HTTP"
        },
        {
          "id": "c",
          "text": "Déchiffrer les reçus déjà stockés sur l’appareil"
        },
        {
          "id": "d",
          "text": "Installer une mise à jour signée de l’application"
        }
      ]
    },
    {
      "id": "mobl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "mob-revue"
      ],
      "prompt": "La permission READ_CONTACTS doit être conservée par précaution même si aucune fonction ne l’utilise."
    },
    {
      "id": "mobl-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "mob-revue"
      ],
      "prompt": "Que faire du jeton présent dans ce journal, en plus de supprimer l’écriture ?",
      "options": [
        {
          "id": "a",
          "text": "Le chiffrer en base64 dans la prochaine version"
        },
        {
          "id": "b",
          "text": "Le déplacer vers le fichier de configuration"
        },
        {
          "id": "c",
          "text": "Rien, les journaux sont effacés au redémarrage"
        },
        {
          "id": "d",
          "text": "Le révoquer et contrôler qui a eu accès au journal"
        }
      ]
    }
  ]
};
