import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "cloud-key-leak",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Données fictives",
      "text": "Organisation, identités, adresses et horodatages sont inventés pour l'exercice. Les adresses IP appartiennent aux plages réservées à la documentation. Les noms d'appels d'API sont génériques."
    },
    {
      "t": "p",
      "text": "Mardi, 7 h. La société fictive « Orvane » reçoit deux signaux : une alerte de détection sur son compte cloud de production et un message du service financier qui constate une facture journalière **14 fois supérieure** à la normale. Vous ouvrez les trois sources pour qualifier l'incident. **Les réponses s'y trouvent ou s'en déduisent.**"
    },
    {
      "t": "h",
      "text": "Source 1 — Synthèse de l’alerte"
    },
    {
      "t": "table",
      "head": [
        "Champ",
        "Valeur"
      ],
      "rows": [
        [
          "Compte cloud",
          "orvane-prod"
        ],
        [
          "Identité citée",
          "`ci-deploy` (clé d’accès de longue durée, créée il y a 14 mois)"
        ],
        [
          "Règle",
          "Appels d’API depuis une adresse jamais vue pour cette identité"
        ],
        [
          "Origine habituelle de `ci-deploy`",
          "`198.51.100.20` (exécuteur du pipeline), région `eu-west-1` uniquement"
        ],
        [
          "Coût journalier",
          "Multiplié par 14 depuis 02 h"
        ]
      ]
    },
    {
      "t": "h",
      "text": "Source 2 — Journal d’audit des appels d’API (extrait)"
    },
    {
      "t": "code",
      "lang": "text",
      "caption": "Heure · identité · adresse source · région · appel · résultat",
      "code": "02:11:40  ci-deploy  203.0.113.77  eu-west-1   ListBuckets                      OK\n02:11:52  ci-deploy  203.0.113.77  eu-west-1   GetCallerIdentity                OK\n02:12:30  ci-deploy  203.0.113.77  eu-west-1   ListUsers                        OK\n02:14:05  ci-deploy  203.0.113.77  eu-west-1   CreateAccessKey (user=svc-report) OK\n02:16:44  ci-deploy  203.0.113.77  us-east-1   RunInstances x40 (gpu.large)     OK\n02:17:10  ci-deploy  203.0.113.77  ap-south-1  RunInstances x40 (gpu.large)     OK\n02:20:31  ci-deploy  203.0.113.77  eu-west-1   StopLogging (trail=main-trail)   AccessDenied"
    },
    {
      "t": "h",
      "text": "Source 3 — Politique attachée à `ci-deploy` et analyse de secrets"
    },
    {
      "t": "table",
      "head": [
        "Élément",
        "Contenu"
      ],
      "rows": [
        [
          "Actions autorisées",
          "`s3:*`, `ec2:*`, `iam:CreateAccessKey`, `iam:List*`"
        ],
        [
          "Ressources",
          "`*` (toutes)"
        ],
        [
          "Analyse de secrets",
          "La clé de `ci-deploy` figure dans le commit `a1b2c3` du dépôt public « orvane-infra », publié il y a 6 jours"
        ],
        [
          "Journalisation",
          "Piste `main-trail` active dans toutes les régions"
        ]
      ]
    }
  ],
  "questions": [
    {
      "id": "sc-ckl-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "l-iam"
      ],
      "prompt": "D’après la source 1, quelle est l’adresse IP d’origine habituelle de l’identité `ci-deploy` ?",
      "placeholder": "ex. une adresse IPv4"
    },
    {
      "id": "sc-ckl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "l-adv-detection"
      ],
      "prompt": "Qu’est-ce qui indique le plus clairement une utilisation de la clé par un tiers ?",
      "options": [
        {
          "id": "a",
          "text": "Tous les appels du journal ont abouti avec le résultat OK"
        },
        {
          "id": "b",
          "text": "Le journal contient un appel de lecture, `ListBuckets`"
        },
        {
          "id": "c",
          "text": "Les appels viennent d’une adresse et de régions jamais vues pour cette identité, hors du rythme habituel du pipeline"
        },
        {
          "id": "d",
          "text": "L’identité s’appelle `ci-deploy`, un nom qui désigne un compte technique"
        }
      ]
    },
    {
      "id": "sc-ckl-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "l-iam"
      ],
      "prompt": "À 02 h 14, l’appel `CreateAccessKey` pour `svc-report` correspond, dans la démarche de l’attaquant, à quelle intention ?",
      "options": [
        {
          "id": "a",
          "text": "La lecture de la facturation pour estimer le coût de l’attaque"
        },
        {
          "id": "b",
          "text": "Un déploiement ordinaire du pipeline, sans lien avec l’attaque"
        },
        {
          "id": "c",
          "text": "Une rotation planifiée des clés par l’équipe de sécurité"
        },
        {
          "id": "d",
          "text": "La persistance : disposer d’une seconde clé valide si la première est révoquée"
        }
      ]
    },
    {
      "id": "sc-ckl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "l-adv-detection"
      ],
      "prompt": "Que traduisent les lancements `RunInstances x40 (gpu.large)` dans deux régions inhabituelles, associés à une facture multipliée par 14 ?",
      "options": [
        {
          "id": "a",
          "text": "Une montée en charge normale du site pour un pic d’activité"
        },
        {
          "id": "b",
          "text": "Un test de reprise après sinistre planifié par l’équipe"
        },
        {
          "id": "c",
          "text": "Un détournement de capacité de calcul, par exemple pour du minage"
        },
        {
          "id": "d",
          "text": "Une erreur de configuration de la facturation sans lien avec l’attaquant"
        }
      ]
    },
    {
      "id": "sc-ckl-q5",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "l-adv-detection"
      ],
      "prompt": "La tentative `StopLogging` refusée (`AccessDenied`) montre que l’attaquant n’a causé aucun dommage et que l’incident est circonscrit."
    },
    {
      "id": "sc-ckl-q6",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "l-reponse"
      ],
      "prompt": "Quelles mesures de confinement sont appropriées à ce stade ? (plusieurs réponses)",
      "options": [
        {
          "id": "a",
          "text": "Supprimer l’ensemble du compte cloud de production"
        },
        {
          "id": "b",
          "text": "Désactiver la clé de `ci-deploy`"
        },
        {
          "id": "c",
          "text": "Désactiver la clé créée pour `svc-report` à 02 h 14"
        },
        {
          "id": "d",
          "text": "Arrêter les instances non légitimes en conservant les journaux et les disques"
        }
      ]
    },
    {
      "id": "sc-ckl-q7",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "l-adv-identite"
      ],
      "prompt": "Quelle prévention traite le mieux la cause racine de cet incident ?",
      "options": [
        {
          "id": "a",
          "text": "Interdire définitivement l’usage de dépôts de code publics dans l’organisation"
        },
        {
          "id": "b",
          "text": "Désactiver la journalisation pour réduire la facture et les alertes"
        },
        {
          "id": "c",
          "text": "Changer la région par défaut du compte pour dérouter les attaquants"
        },
        {
          "id": "d",
          "text": "Remplacer la clé de longue durée par une identité fédérée à jetons de courte durée, avec des droits restreints et une détection des secrets avant publication"
        }
      ]
    }
  ]
};
