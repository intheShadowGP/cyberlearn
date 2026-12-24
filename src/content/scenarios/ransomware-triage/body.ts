import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "ransomware-triage",
  "mission": {
    "constraints": [
      "La preuve doit être préservée avant toute réinstallation.",
      "La restauration ne commence qu’après éradication ; aucun paiement de rançon n’est une solution du plan."
    ],
    "deliverables": [
      "Le rapport d’incident : vecteur, processus chiffreur, chronologie et périmètre atteint.",
      "Les mesures immédiates de confinement, dans l’ordre.",
      "Le plan de reprise : copie retenue, contrôles avant remise en service, perte de données acceptée."
    ],
    "rubric": [
      {
        "criterion": "Le vecteur et la chronologie sont établis à partir des sources.",
        "points": 25
      },
      {
        "criterion": "Le confinement arrête la propagation sans détruire de preuves.",
        "points": 30
      },
      {
        "criterion": "La copie de restauration est choisie et justifiée, avec la perte de données annoncée.",
        "points": 30
      },
      {
        "criterion": "Des mesures de prévention répondent aux faiblesses observées.",
        "points": 15
      }
    ]
  },
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Données fictives",
      "text": "Organisation, postes, fichiers et horodatages sont inventés pour l'exercice. Aucun code malveillant n'est fourni ; les commandes citées sont réelles mais présentées pour être reconnues, pas exécutées."
    },
    {
      "t": "p",
      "text": "Jeudi, 10 h 08. Des agents ne peuvent plus ouvrir leurs fichiers sur le partage `\\\\FS01\\partage`, et des fichiers portent une extension inconnue. **Les réponses se trouvent dans les trois sources ou s'en déduisent.**"
    },
    {
      "t": "h",
      "text": "Source 1 — Arbre de processus sur PC-RH-03 (EDR)"
    },
    {
      "t": "code",
      "lang": "text",
      "caption": "Heure · processus (parent → enfant)",
      "code": "09:58:12  WINWORD.EXE            ouvre « Candidature_urgente.docm »\n09:58:20   └─ cmd.exe /c powershell -nop -w hidden -enc <chaîne encodée>\n09:58:21       └─ powershell.exe     télécharge « svc_update.exe » dans le dossier temporaire\n10:01:40           └─ vssadmin.exe delete shadows /all /quiet\n10:02:05           └─ svc_update.exe   (processus chiffreur)"
    },
    {
      "t": "h",
      "text": "Source 2 — Activité sur les fichiers du partage (journal du serveur)"
    },
    {
      "t": "table",
      "head": [
        "Heure",
        "Processus (poste source)",
        "Opération",
        "Exemple",
        "Volume"
      ],
      "rows": [
        [
          "10:02:10",
          "`svc_update.exe` (PC-RH-03)",
          "Renommage",
          "`bilan.xlsx` → `bilan.xlsx.lck9`",
          "4 812 fichiers en 6 minutes"
        ],
        [
          "10:02:11",
          "`svc_update.exe` (PC-RH-03)",
          "Création",
          "`LISEZ_MOI_RESTAURATION.txt` dans chaque dossier",
          "212 dossiers"
        ]
      ]
    },
    {
      "t": "h",
      "text": "Source 3 — État des sauvegardes du serveur FS01"
    },
    {
      "t": "table",
      "head": [
        "Sauvegarde",
        "Dernière réussite",
        "Particularité"
      ],
      "rows": [
        [
          "Copie nocturne en ligne",
          "Aujourd’hui 03:00",
          "Dépôt monté en écriture avec un compte de service accessible depuis les postes"
        ],
        [
          "Copie hors ligne (support déconnecté)",
          "Dimanche dernier 03:00",
          "Support rangé hors du réseau, jamais monté en dehors de la sauvegarde"
        ],
        [
          "Points de restauration du volume",
          "Supprimés à 10:01",
          "Supprimés par la commande de la source 1"
        ]
      ]
    }
  ],
  "questions": [
    {
      "id": "sc-rtr-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "k-ini-symptomes"
      ],
      "prompt": "D’après la source 1, quel est le nom du processus chiffreur ?",
      "placeholder": "ex. un nom de fichier exécutable"
    },
    {
      "id": "sc-rtr-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "k-ini-infection"
      ],
      "prompt": "D’après l’arbre de processus, quel est le vecteur d’entrée le plus probable ?",
      "options": [
        {
          "id": "a",
          "text": "Une mise à jour légitime du système d’exploitation installée automatiquement"
        },
        {
          "id": "b",
          "text": "Une attaque par force brute contre le pare-feu de l’organisation"
        },
        {
          "id": "c",
          "text": "Un document Office reçu en candidature dont la macro lance un interpréteur de commandes"
        },
        {
          "id": "d",
          "text": "Une défaillance du disque dur du serveur de fichiers qui corrompt les données"
        }
      ]
    },
    {
      "id": "sc-rtr-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "k-ini-symptomes"
      ],
      "prompt": "À 10 h 01, la commande `vssadmin delete shadows /all /quiet` est lancée avant le chiffrement. Que cherche l’attaquant ?",
      "options": [
        {
          "id": "a",
          "text": "Vérifier l’état de santé du volume avant de commencer"
        },
        {
          "id": "b",
          "text": "Libérer de l’espace disque pour que le chiffrement soit plus rapide"
        },
        {
          "id": "c",
          "text": "Appliquer une mise à jour de sécurité demandée par l’organisation"
        },
        {
          "id": "d",
          "text": "Supprimer les points de restauration du volume pour empêcher une restauration locale facile"
        }
      ]
    },
    {
      "id": "sc-rtr-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "k-ini-reflexes"
      ],
      "prompt": "Payer la rançon garantit la récupération complète des données chiffrées."
    },
    {
      "id": "sc-rtr-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "k-ini-reflexes"
      ],
      "prompt": "Quelle est la première action de confinement adaptée ?",
      "options": [
        {
          "id": "a",
          "text": "Lancer tout de suite une restauration sur FS01 depuis la copie nocturne en ligne"
        },
        {
          "id": "b",
          "text": "Isoler du réseau le poste PC-RH-03 et couper l’accès au partage, en laissant les machines allumées"
        },
        {
          "id": "c",
          "text": "Éteindre brutalement tous les postes et serveurs de l’organisation"
        },
        {
          "id": "d",
          "text": "Supprimer les fichiers portant l’extension `.lck9` pour nettoyer le partage"
        }
      ]
    },
    {
      "id": "sc-rtr-q6",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "k-ini-reflexes"
      ],
      "prompt": "Avant de restaurer, quelles vérifications sont nécessaires ? (plusieurs réponses)",
      "options": [
        {
          "id": "a",
          "text": "Restaurer immédiatement sur le serveur resté connecté au réseau atteint"
        },
        {
          "id": "b",
          "text": "Vérifier que la sauvegarde hors ligne est saine et date d’avant l’infection"
        },
        {
          "id": "c",
          "text": "Établir la portée (autres postes, comptes utilisés) et éradiquer le vecteur avant de reconnecter"
        },
        {
          "id": "d",
          "text": "Évaluer si des données ont été exfiltrées et si une notification est obligatoire"
        }
      ]
    },
    {
      "id": "sc-rtr-q7",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "k-ini-prevention"
      ],
      "prompt": "Quelle combinaison de mesures réduit le mieux l’impact d’un prochain rançongiciel ?",
      "options": [
        {
          "id": "a",
          "text": "Un antivirus plus récent sur chaque poste, sans changer la manière de sauvegarder"
        },
        {
          "id": "b",
          "text": "La suppression du partage de fichiers pour que plus aucun fichier ne soit exposé"
        },
        {
          "id": "c",
          "text": "Une rançon provisionnée chaque année pour réagir plus vite en cas d’attaque"
        },
        {
          "id": "d",
          "text": "Sauvegardes hors ligne ou immuables testées régulièrement, comptes de sauvegarde isolés des postes et blocage des macros venant d’Internet"
        }
      ]
    }
  ]
};
