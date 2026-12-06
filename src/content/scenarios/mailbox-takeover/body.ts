import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mailbox-takeover",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Données fictives",
      "text": "Organisation, comptes, adresses et horodatages sont inventés pour l'exercice. Les adresses IP appartiennent aux plages réservées à la documentation ; les noms de domaine utilisent des suffixes réservés."
    },
    {
      "t": "p",
      "text": "Mercredi, 9 h. Des clients de « Lanvier » ont reçu des courriels de facturation frauduleux depuis la boîte de `c.moreau`, qui affirme n'avoir rien envoyé. **Les réponses se trouvent dans les trois sources ou s'en déduisent.**"
    },
    {
      "t": "h",
      "text": "Source 1 — Courriel reçu par c.moreau la veille (extrait)"
    },
    {
      "t": "table",
      "head": [
        "Champ",
        "Valeur"
      ],
      "rows": [
        [
          "Heure de réception",
          "Mardi 16:38"
        ],
        [
          "Expéditeur affiché",
          "« Service partage de documents »"
        ],
        [
          "Objet",
          "Document partagé : bon de commande à valider"
        ],
        [
          "Lien du bouton",
          "`https://docs-partage.example.invalid/connexion`"
        ],
        [
          "Page ouverte par le lien",
          "Page de connexion identique à celle de la messagerie"
        ]
      ]
    },
    {
      "t": "h",
      "text": "Source 2 — Journal de connexion et d’administration de c.moreau"
    },
    {
      "t": "code",
      "lang": "text",
      "caption": "Heure · adresse source · application · événement · détail",
      "code": "Mar 16:40  203.0.113.10   Webmail   Connexion      mot de passe OK, MFA par notification : approuvée (poste habituel)\nMar 16:52  192.0.2.55     Webmail   Connexion      mot de passe non demandé, MFA satisfaite par jeton de session (poste jamais vu)\nMar 17:03  192.0.2.55     Annuaire  Consentement   application « Lecteur de documents » : lecture et écriture du courrier, accès hors connexion\nMar 17:10  192.0.2.55     Webmail   Règle créée    voir source 3\nMer 08:30  192.0.2.55     Webmail   Envoi          214 messages envoyés en 20 minutes"
    },
    {
      "t": "h",
      "text": "Source 3 — Règles et paramètres de la boîte c.moreau"
    },
    {
      "t": "table",
      "head": [
        "Règle",
        "Condition",
        "Action"
      ],
      "rows": [
        [
          "« Archive »",
          "L’objet contient « facture » ou « virement »",
          "Déplacer vers le dossier « Flux RSS » et marquer comme lu"
        ],
        [
          "« Copie »",
          "Tous les messages reçus",
          "Rediriger vers `collecte@example.invalid`"
        ]
      ]
    }
  ],
  "questions": [
    {
      "id": "sc-mbt-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "o-pra-incident"
      ],
      "prompt": "D’après la source 1, quel est le nom de domaine du lien contenu dans le courriel de la veille ?",
      "placeholder": "ex. un nom de domaine"
    },
    {
      "id": "sc-mbt-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "o-mfa",
        "o-sessions"
      ],
      "prompt": "À 16 h 52, la connexion depuis une adresse jamais vue a réussi sans mot de passe et avec la MFA « satisfaite ». Comment l’expliquer ?",
      "options": [
        {
          "id": "a",
          "text": "Le mot de passe de c.moreau était trop court et a été deviné par force brute"
        },
        {
          "id": "b",
          "text": "L’adresse source appartient en réalité au réseau de l’organisation"
        },
        {
          "id": "c",
          "text": "L’attaquant a volé le jeton de session émis après la validation de la MFA par la victime, via une fausse page qui relaie la connexion"
        },
        {
          "id": "d",
          "text": "La MFA était désactivée sur le compte de c.moreau depuis plusieurs semaines"
        }
      ]
    },
    {
      "id": "sc-mbt-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "o-oauth"
      ],
      "prompt": "À 17 h 03, un consentement est accordé à l’application « Lecteur de documents » (lecture, écriture, accès hors connexion). Quelle est sa conséquence ?",
      "options": [
        {
          "id": "a",
          "text": "Elle remplace la MFA de c.moreau par une authentification plus forte"
        },
        {
          "id": "b",
          "text": "Elle ne peut agir que pendant la session ouverte de c.moreau, puis perd tout accès"
        },
        {
          "id": "c",
          "text": "Elle donne seulement le droit de lire le profil public de c.moreau"
        },
        {
          "id": "d",
          "text": "Elle obtient un accès délégué durable (jeton de rafraîchissement) qui subsiste même après un changement de mot de passe"
        }
      ]
    },
    {
      "id": "sc-mbt-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "o-pra-incident"
      ],
      "prompt": "Pour couper l’accès de l’attaquant, il suffit de réinitialiser le mot de passe de c.moreau."
    },
    {
      "id": "sc-mbt-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "o-pra-incident"
      ],
      "prompt": "Quelle est la finalité des deux règles de la source 3 ?",
      "options": [
        {
          "id": "a",
          "text": "Réduire la taille de la boîte en supprimant les anciens messages"
        },
        {
          "id": "b",
          "text": "Cacher à la victime les réponses des clients et copier ses échanges pour préparer une fraude au virement"
        },
        {
          "id": "c",
          "text": "Classer automatiquement les factures dans un dossier pour faciliter le travail de la comptable"
        },
        {
          "id": "d",
          "text": "Bloquer les courriels indésirables reçus par la comptable"
        }
      ]
    },
    {
      "id": "sc-mbt-q6",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "o-pra-incident"
      ],
      "prompt": "Quelles mesures de remédiation sont appropriées ? (plusieurs réponses)",
      "options": [
        {
          "id": "a",
          "text": "Désactiver la MFA de c.moreau pour qu’elle se reconnecte plus facilement"
        },
        {
          "id": "b",
          "text": "Révoquer les sessions et les jetons de c.moreau, puis réinitialiser ses facteurs"
        },
        {
          "id": "c",
          "text": "Révoquer le consentement de l’application et supprimer les deux règles de la boîte"
        },
        {
          "id": "d",
          "text": "Prévenir les destinataires des faux courriels et vérifier les virements demandés"
        }
      ]
    },
    {
      "id": "sc-mbt-q7",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "o-mfa"
      ],
      "prompt": "Quelle prévention traite le mieux la cause de ce contournement de la MFA ?",
      "options": [
        {
          "id": "a",
          "text": "Allonger les mots de passe et les renouveler tous les trente jours pour tous les comptes"
        },
        {
          "id": "b",
          "text": "Former les utilisateurs une fois par an, sans autre mesure technique"
        },
        {
          "id": "c",
          "text": "Bloquer toutes les connexions provenant de l’étranger pour toute l’organisation"
        },
        {
          "id": "d",
          "text": "Des facteurs résistants à l’hameçonnage (clés de sécurité, passkeys) et une restriction des consentements d’applications par les utilisateurs"
        }
      ]
    }
  ]
};
