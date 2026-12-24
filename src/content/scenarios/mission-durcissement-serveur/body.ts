import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mission-durcissement-serveur",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Données fictives",
      "text": "Organisation, personnes, adresses et journaux sont inventés pour l’exercice. N’appliquez ces gestes que sur des systèmes que vous êtes autorisé à examiner."
    },
    {
      "t": "code",
      "lang": "text",
      "code": "LISTEN 0.0.0.0:22    sshd\nLISTEN 0.0.0.0:443   nginx\nLISTEN 0.0.0.0:5432  postgres\nsshd_config : PermitRootLogin yes ; PasswordAuthentication yes\nnft list ruleset : (vide)",
      "caption": "Source 1 — Services et configuration"
    },
    {
      "t": "code",
      "lang": "text",
      "code": "-rwxrwxrwx root     root     /var/www/site/deploy.sh\n-rw-r--r-- www-data www-data /var/www/site/.env\ncron root : */10 * * * * /var/www/site/deploy.sh",
      "caption": "Source 2 — Fichiers et tâches"
    },
    {
      "t": "p",
      "text": "Exigences : le site public en HTTPS ; administration par SSH depuis le seul réseau 198.51.100.0/24 ; base de données utilisée uniquement par le site, sur la même machine."
    }
  ],
  "mission": {
    "constraints": [
      "Vous travaillez à distance par SSH : ne vous coupez pas l’accès.",
      "Le site doit rester disponible.",
      "Chaque changement doit être vérifiable et réversible."
    ],
    "deliverables": [
      "La liste priorisée des écarts.",
      "L’ordre des changements avec commandes ou réglages.",
      "Les tests positifs et négatifs prouvant le résultat."
    ],
    "rubric": [
      {
        "criterion": "La tâche planifiée root exécutant un fichier modifiable par tous est classée en priorité.",
        "points": 25
      },
      {
        "criterion": "Le filtrage et SSH répondent aux exigences sans risque de coupure.",
        "points": 25
      },
      {
        "criterion": "La base de données n’écoute plus sur le réseau.",
        "points": 20
      },
      {
        "criterion": "Des tests négatifs prouvent les refus.",
        "points": 20
      },
      {
        "criterion": "Le retour arrière est prévu.",
        "points": 10
      }
    ]
  },
  "questions": [
    {
      "id": "misi-q1",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "c-perm-special"
      ],
      "prompt": "Quel écart permet à un compte web compromis de devenir root ?",
      "options": [
        {
          "id": "a",
          "text": "Le port 443 ouvert à tout Internet"
        },
        {
          "id": "b",
          "text": "Le fichier .env appartenant à www-data"
        },
        {
          "id": "c",
          "text": "La présence du service sshd"
        },
        {
          "id": "d",
          "text": "Un script modifiable par tous exécuté par root"
        }
      ]
    },
    {
      "id": "misi-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-nft-safety"
      ],
      "prompt": "Avant d’appliquer une politique d’entrée en refus par défaut à distance, que faire ?",
      "options": [
        {
          "id": "a",
          "text": "Autoriser SSH et prévoir un retour arrière automatique"
        },
        {
          "id": "b",
          "text": "Vider la table puis ajouter les règles une à une"
        },
        {
          "id": "c",
          "text": "Arrêter sshd pendant la modification"
        },
        {
          "id": "d",
          "text": "Redémarrer pour repartir d’un état propre"
        }
      ]
    },
    {
      "id": "misi-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-hardening"
      ],
      "prompt": "Comment traiter la base de données ?",
      "options": [
        {
          "id": "a",
          "text": "La supprimer du serveur sans remplacement"
        },
        {
          "id": "b",
          "text": "La faire écouter en local seulement, et filtrer aussi"
        },
        {
          "id": "c",
          "text": "Changer son port pour un numéro moins connu"
        },
        {
          "id": "d",
          "text": "La laisser, le mot de passe suffit"
        }
      ]
    },
    {
      "id": "misi-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "c-nft-verify"
      ],
      "prompt": "Un test depuis une adresse non autorisée est nécessaire pour prouver le filtrage SSH."
    },
    {
      "id": "misi-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-users-sudo"
      ],
      "prompt": "Quel réglage SSH convient ?",
      "options": [
        {
          "id": "a",
          "text": "Root autorisé avec un mot de passe plus long"
        },
        {
          "id": "b",
          "text": "Mots de passe seuls sur un autre port"
        },
        {
          "id": "c",
          "text": "Un compte partagé entre tous les bénévoles"
        },
        {
          "id": "d",
          "text": "Root interdit et connexion par clé après vérification"
        }
      ]
    }
  ]
};
