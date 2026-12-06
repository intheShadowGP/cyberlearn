import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "ot-modbus-alert",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Données fictives",
      "text": "Organisation, équipements, adresses et horodatages sont inventés pour l'exercice. Les adresses IP appartiennent à des plages privées ou réservées à la documentation. Les numéros de fonction Modbus cités sont ceux du protocole."
    },
    {
      "t": "p",
      "text": "Mardi, 8 h 15. La sonde passive de la station « Marnel-Nord » (qui observe une copie du trafic, sans rien émettre) lève deux alertes sur l'automate de pompage `API-PUMP1`. **Les réponses se trouvent dans les trois sources ou s'en déduisent.**"
    },
    {
      "t": "h",
      "text": "Source 1 — Alertes de la sonde passive"
    },
    {
      "t": "table",
      "head": [
        "Heure",
        "Source",
        "Destination",
        "Protocole et fonction",
        "Alerte"
      ],
      "rows": [
        [
          "08:12:04",
          "`10.30.0.5`",
          "`API-PUMP1` (`10.20.1.10`)",
          "Modbus/TCP, fonction 6 (écriture d’un registre)",
          "Écriture depuis une source jamais vue, registre 40021 (consigne de pression) mis à 0"
        ],
        [
          "08:14:31",
          "`10.30.0.5`",
          "`API-PUMP1` (`10.20.1.10`)",
          "Modbus/TCP, fonction 16 (écriture de plusieurs registres)",
          "Écriture de 4 registres de paramètres de régulation"
        ]
      ]
    },
    {
      "t": "h",
      "text": "Source 2 — Journal de la passerelle d’accès distant"
    },
    {
      "t": "code",
      "lang": "text",
      "caption": "Heure · compte · adresse source · événement",
      "code": "Mar 07:55:12  maint_sous_traitant  203.0.113.30  Connexion VPN acceptée (mot de passe, sans second facteur)\nMar 07:56:40  maint_sous_traitant  203.0.113.30  Session bureau à distance vers 10.30.0.5 (poste d’ingénierie EWS-02)\nMar 08:11:58  maint_sous_traitant  203.0.113.30  Outil de configuration automates lancé sur EWS-02\nMaintenance planifiée du prestataire : vendredi 14:00 à 16:00 (calendrier d’exploitation)"
    },
    {
      "t": "h",
      "text": "Source 3 — Zones, conduits et règle de pare-feu concernée"
    },
    {
      "t": "table",
      "head": [
        "Élément",
        "Contenu"
      ],
      "rows": [
        [
          "Zone Supervision",
          "`10.30.0.0/24` (postes d’ingénierie et de supervision, dont `EWS-02` = `10.30.0.5`)"
        ],
        [
          "Zone Procédé",
          "`10.20.1.0/24` (automates, dont `API-PUMP1` = `10.20.1.10`)"
        ],
        [
          "Règle Supervision → Procédé",
          "Modbus/TCP (port 502), **toutes fonctions** autorisées"
        ],
        [
          "Besoin métier de la supervision",
          "Lecture de mesures et d’états (fonctions de lecture) en continu"
        ]
      ]
    }
  ],
  "questions": [
    {
      "id": "sc-otm-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "n-detection"
      ],
      "prompt": "D’après la source 1, quelle est l’adresse IP source des écritures Modbus ?",
      "placeholder": "ex. une adresse IPv4"
    },
    {
      "id": "sc-otm-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "n-modbus"
      ],
      "prompt": "Pourquoi des écritures Modbus depuis un poste de la zone Supervision sont-elles préoccupantes ?",
      "options": [
        {
          "id": "a",
          "text": "Les écritures ne sont jamais utilisées en exploitation normale et sont donc interdites par le protocole"
        },
        {
          "id": "b",
          "text": "La fonction 6 n’agit que sur la mémoire de la sonde et non sur l’automate"
        },
        {
          "id": "c",
          "text": "Modbus n’authentifie pas les commandes : toute machine qui atteint l’automate peut modifier une consigne qui agit sur le procédé physique"
        },
        {
          "id": "d",
          "text": "Modbus chiffre les écritures, ce qui empêche la sonde de comprendre ce qui est modifié"
        }
      ]
    },
    {
      "id": "sc-otm-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "n-ini-reflexes"
      ],
      "prompt": "Qu’est-ce qui indique le plus nettement que l’accès distant ne correspond pas à l’intervention du prestataire ?",
      "options": [
        {
          "id": "a",
          "text": "La connexion VPN a été acceptée par la passerelle d’accès distant"
        },
        {
          "id": "b",
          "text": "Le compte porte le nom d’un prestataire, ce qui est toujours suspect en soi"
        },
        {
          "id": "c",
          "text": "La session utilise un outil de configuration, que le prestataire ne manipule jamais"
        },
        {
          "id": "d",
          "text": "La connexion a lieu un mardi à 7 h 55 alors que la maintenance est planifiée le vendredi, avec un mot de passe seul et sans second facteur"
        }
      ]
    },
    {
      "id": "sc-otm-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "n-ini-priorites"
      ],
      "prompt": "La meilleure première réaction est de redémarrer immédiatement l’automate `API-PUMP1` pour effacer les valeurs modifiées."
    },
    {
      "id": "sc-otm-q5",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "n-segment"
      ],
      "prompt": "Quelle faiblesse de la règle « Supervision → Procédé » (source 3) a rendu l’écriture possible ?",
      "options": [
        {
          "id": "a",
          "text": "Elle relie deux zones, alors que les zones ne doivent jamais communiquer entre elles"
        },
        {
          "id": "b",
          "text": "Elle autorise toutes les fonctions Modbus alors que la supervision n’a besoin que de la lecture"
        },
        {
          "id": "c",
          "text": "Elle utilise le port 502, qui est interdit dans les environnements industriels"
        },
        {
          "id": "d",
          "text": "Elle impose le chiffrement, ce que les automates ne savent pas traiter"
        }
      ]
    },
    {
      "id": "sc-otm-q6",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "n-ini-reflexes",
        "n-ini-priorites"
      ],
      "prompt": "Quelles mesures sont appropriées à ce stade, en lien avec l’exploitation ? (plusieurs réponses)",
      "options": [
        {
          "id": "a",
          "text": "Éteindre toute la station de pompage immédiatement, sans prévenir l’exploitation"
        },
        {
          "id": "b",
          "text": "Couper la session du prestataire et désactiver son compte d’accès distant"
        },
        {
          "id": "c",
          "text": "Faire vérifier l’état du procédé par l’exploitation et passer en fonctionnement manuel si nécessaire"
        },
        {
          "id": "d",
          "text": "Bloquer temporairement les fonctions d’écriture Modbus vers les automates sur le pare-feu"
        }
      ]
    },
    {
      "id": "sc-otm-q7",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "n-segment",
        "n-detection"
      ],
      "prompt": "Quelle prévention durable répond le mieux à l’ensemble de l’incident ?",
      "options": [
        {
          "id": "a",
          "text": "Remplacer tous les automates par des modèles plus récents avant la fin de l’année"
        },
        {
          "id": "b",
          "text": "Imposer des mots de passe plus longs sur le protocole Modbus entre les équipements"
        },
        {
          "id": "c",
          "text": "Désactiver la sonde passive pour éviter les fausses alertes et alléger l’exploitation"
        },
        {
          "id": "d",
          "text": "Accès distant par un bastion avec second facteur, autorisation à la demande et enregistrement, plus filtrage des fonctions Modbus et détection par ligne de base"
        }
      ]
    }
  ]
};
