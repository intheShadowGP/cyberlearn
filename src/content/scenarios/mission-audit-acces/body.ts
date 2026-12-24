import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mission-audit-acces",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Données fictives",
      "text": "Organisation, personnes, adresses et journaux sont inventés pour l’exercice. N’appliquez ces gestes que sur des systèmes que vous êtes autorisé à examiner."
    },
    {
      "t": "p",
      "text": "Procédure interne PR-07, version 3 : « Les comptes d’un collaborateur sortant sont désactivés au plus tard le dernier jour de présence. Une revue des comptes est réalisée chaque trimestre et signée par le responsable. »"
    },
    {
      "t": "table",
      "head": [
        "Personne",
        "Départ",
        "Compte désactivé"
      ],
      "rows": [
        [
          "P1",
          "03/09",
          "03/09"
        ],
        [
          "P2",
          "30/09",
          "14/11"
        ],
        [
          "P3",
          "15/10",
          "non désactivé"
        ],
        [
          "P4",
          "31/10",
          "31/10"
        ]
      ]
    },
    {
      "t": "code",
      "lang": "text",
      "code": "vpn  2026-11-02 22:14  compte=p3  resultat=SUCCES  source=198.51.100.77\nrevue trimestrielle T2 : signee le 04/07\nrevue trimestrielle T3 : aucun document fourni",
      "caption": "Extraits de journaux et de preuves"
    }
  ],
  "mission": {
    "constraints": [
      "Ne notez que ce que les preuves établissent.",
      "Aucun jugement sur les personnes.",
      "La connexion du 2 novembre doit être traitée sans attendre la fin de l’audit."
    ],
    "deliverables": [
      "Trois constats : critère, preuve, écart, impact.",
      "Une synthèse d’une demi-page pour la direction.",
      "Un plan d’actions avec responsable, échéance et preuve attendue."
    ],
    "rubric": [
      {
        "criterion": "Chaque constat cite le critère (PR-07) et la preuve.",
        "points": 30
      },
      {
        "criterion": "La connexion après départ est signalée comme un incident possible.",
        "points": 20
      },
      {
        "criterion": "La synthèse distingue faits et hypothèses.",
        "points": 20
      },
      {
        "criterion": "Les actions traitent la cause et ont une preuve de réalisation.",
        "points": 20
      },
      {
        "criterion": "Aucune affirmation ne dépasse l’échantillon examiné.",
        "points": 10
      }
    ]
  },
  "questions": [
    {
      "id": "misa-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "au-constats"
      ],
      "prompt": "Quel est le constat le mieux formulé ?",
      "options": [
        {
          "id": "a",
          "text": "Le service informatique ne fait jamais son travail"
        },
        {
          "id": "b",
          "text": "Tous les comptes du cabinet sont mal gérés"
        },
        {
          "id": "c",
          "text": "La procédure PR-07 est probablement inutile"
        },
        {
          "id": "d",
          "text": "Deux départs sur quatre examinés n’ont pas respecté PR-07"
        }
      ]
    },
    {
      "id": "misa-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "au-preuves"
      ],
      "prompt": "Comment traiter la connexion VPN du 2 novembre ?",
      "options": [
        {
          "id": "a",
          "text": "Alerter immédiatement pour qualifier un incident"
        },
        {
          "id": "b",
          "text": "L’ajouter en note mineure au rapport final"
        },
        {
          "id": "c",
          "text": "Attendre la prochaine revue trimestrielle"
        },
        {
          "id": "d",
          "text": "L’ignorer faute de preuve d’intention"
        }
      ]
    },
    {
      "id": "misa-q3",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "au-preuves"
      ],
      "prompt": "L’absence de document pour la revue du troisième trimestre ne permet pas de la considérer comme faite."
    },
    {
      "id": "misa-q4",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "au-actions"
      ],
      "prompt": "Quelle action corrective traite le mieux la cause ?",
      "options": [
        {
          "id": "a",
          "text": "Désactiver les deux comptes et clore le dossier"
        },
        {
          "id": "b",
          "text": "Réécrire PR-07 avec une police plus lisible"
        },
        {
          "id": "c",
          "text": "Déclencher la désactivation depuis le processus RH"
        },
        {
          "id": "d",
          "text": "Rappeler par courriel d’être plus attentif"
        }
      ]
    },
    {
      "id": "misa-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "au-revue"
      ],
      "prompt": "Qu’attend la revue de direction de votre synthèse ?",
      "options": [
        {
          "id": "a",
          "text": "La totalité des journaux bruts examinés"
        },
        {
          "id": "b",
          "text": "La liste nominative des collaborateurs fautifs"
        },
        {
          "id": "c",
          "text": "Une garantie qu’aucun autre écart n’existe"
        },
        {
          "id": "d",
          "text": "Les écarts, leur impact et les décisions à prendre"
        }
      ]
    }
  ]
};
