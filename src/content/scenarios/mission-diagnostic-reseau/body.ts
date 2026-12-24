import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mission-diagnostic-reseau",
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
      "code": "caisse> ipconfig\n  IPv4 . . . : 10.30.4.20 / 255.255.255.0   passerelle 10.30.4.1   DNS 10.30.0.53\ncaisse> nslookup paiement.exemple.test\n  Address: 203.0.113.50\ncaisse> Test-NetConnection 203.0.113.50 -Port 8443\n  TcpTestSucceeded : False\ncaisse> Test-NetConnection 203.0.113.50 -Port 443\n  TcpTestSucceeded : True",
      "caption": "Source 1 — Relevés depuis la caisse"
    },
    {
      "t": "code",
      "lang": "text",
      "code": "06:00 fw-magasin  policy \"caisse-sortant\" mise a jour (ticket CHG-481)\n08:12 fw-magasin  DROP src=10.30.4.20 dst=203.0.113.50 dport=8443 rule=default-deny\n08:12 fw-magasin  DROP src=10.30.4.20 dst=203.0.113.50 dport=8443 rule=default-deny",
      "caption": "Source 2 — Journal du pare-feu"
    },
    {
      "t": "table",
      "head": [
        "Changement",
        "Contenu"
      ],
      "rows": [
        [
          "CHG-481",
          "Restreindre la sortie des caisses aux ports 443 et 53"
        ],
        [
          "Contrat du prestataire",
          "API de paiement sur le port 8443"
        ]
      ]
    }
  ],
  "mission": {
    "constraints": [
      "La caisse ne doit pas obtenir un accès sortant illimité.",
      "Le magasin est ouvert : pas de redémarrage du pare-feu.",
      "Toute règle ajoutée doit pouvoir être retirée."
    ],
    "deliverables": [
      "Un compte rendu : symptôme, périmètre, tests, cause.",
      "Une demande de changement précise (source, destination, port, retour arrière).",
      "Deux mesures pour éviter la récidive."
    ],
    "rubric": [
      {
        "criterion": "Le symptôme et le périmètre sont énoncés avec l’heure.",
        "points": 20
      },
      {
        "criterion": "La cause est reliée à des preuves des trois sources.",
        "points": 25
      },
      {
        "criterion": "La règle proposée est limitée à la destination et au port nécessaires.",
        "points": 25
      },
      {
        "criterion": "La vérification et le retour arrière sont décrits.",
        "points": 15
      },
      {
        "criterion": "La prévention porte sur le processus de changement.",
        "points": 15
      }
    ]
  },
  "questions": [
    {
      "id": "misd-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-chemin"
      ],
      "prompt": "Quelle est la cause établie ?",
      "options": [
        {
          "id": "a",
          "text": "Le DNS renvoie une mauvaise adresse de paiement"
        },
        {
          "id": "b",
          "text": "La passerelle du magasin ne répond plus"
        },
        {
          "id": "c",
          "text": "Le certificat du prestataire a expiré"
        },
        {
          "id": "d",
          "text": "Le changement CHG-481 bloque le port 8443"
        }
      ]
    },
    {
      "id": "misd-q2",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "diag-service"
      ],
      "prompt": "Le succès sur le port 443 prouve que le service de paiement fonctionne."
    },
    {
      "id": "misd-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-chemin"
      ],
      "prompt": "Quelle règle respecte les contraintes ?",
      "options": [
        {
          "id": "a",
          "text": "Désactivation du refus par défaut pour la journée"
        },
        {
          "id": "b",
          "text": "Caisse vers 203.0.113.50 en TCP 8443, datée et tracée"
        },
        {
          "id": "c",
          "text": "Caisse vers toute destination sur tous les ports"
        },
        {
          "id": "d",
          "text": "Tout le magasin vers 203.0.113.50 sur tous les ports"
        }
      ]
    },
    {
      "id": "misd-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-methode"
      ],
      "prompt": "Comment vérifier la correction ?",
      "options": [
        {
          "id": "a",
          "text": "Attendre que le magasin rappelle"
        },
        {
          "id": "b",
          "text": "Redémarrer la caisse et ne rien tester"
        },
        {
          "id": "c",
          "text": "Retester le port 8443 puis un paiement d’essai"
        },
        {
          "id": "d",
          "text": "Vérifier seulement que le ping de la passerelle répond"
        }
      ]
    },
    {
      "id": "misd-q5",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "diag-methode"
      ],
      "prompt": "Quelle prévention traite la cause profonde ?",
      "options": [
        {
          "id": "a",
          "text": "Interdire tout changement de pare-feu"
        },
        {
          "id": "b",
          "text": "Laisser les caisses sans filtrage sortant"
        },
        {
          "id": "c",
          "text": "Changer de prestataire de paiement"
        },
        {
          "id": "d",
          "text": "Recenser les flux nécessaires avant de restreindre"
        }
      ]
    }
  ]
};
