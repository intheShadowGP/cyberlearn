import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "l-secure-sdlc-menaces",
  "practice": {
    "modele-menaces-service": {
      "blocks": [
        {
          "t": "p",
          "text": "**Frontières** : internet / API ; API / service de paiement externe ; réseau applicatif / console d’administration. Éléments : navigateur (entité externe), API (processus), base (magasin), paiement et messagerie (entités externes), console (entité interne)."
        },
        {
          "t": "table",
          "head": [
            "Lettre",
            "Menace plausible"
          ],
          "rows": [
            [
              "S",
              "Un attaquant réutilise un jeton de session volé"
            ],
            [
              "T",
              "Modification du montant dans la requête de réservation"
            ],
            [
              "R",
              "Un administrateur nie avoir annulé une réservation"
            ],
            [
              "I",
              "Une réponse d’API contient les données d’un autre client"
            ],
            [
              "D",
              "Création massive de réservations qui bloque les créneaux"
            ],
            [
              "E",
              "Un client appelle une route d’administration"
            ]
          ]
        },
        {
          "t": "table",
          "head": [
            "Menace",
            "Exigence",
            "Test"
          ],
          "rows": [
            [
              "E : accès à une route d’administration",
              "Contrôle de rôle côté serveur sur chaque route",
              "Test d’autorisation avec un compte client"
            ],
            [
              "T : montant modifié",
              "Le montant est recalculé côté serveur",
              "Test d’intégrité de la requête modifiée"
            ],
            [
              "I : données d’un autre client",
              "Contrôle d’appartenance sur chaque objet",
              "Test avec deux comptes et identifiants échangés"
            ]
          ]
        }
      ]
    },
    "definir-portes": {
      "blocks": [
        {
          "t": "p",
          "text": "**Critique** : le nombre d’alertes mesure le bruit, pas le risque ; une seule vulnérabilité critique exploitable est plus grave que dix avertissements sans effet ; les exceptions sans date deviennent des décisions permanentes non assumées."
        },
        {
          "t": "table",
          "head": [
            "Niveau",
            "Règle"
          ],
          "rows": [
            [
              "Changement courant",
              "Blocage sur secret détecté ou vulnérabilité critique exploitable dans une dépendance utilisée ; le reste en avertissement avec délai de correction"
            ],
            [
              "Changement sensible (authentification, paiement, droits)",
              "Modèle de menaces mis à jour, tests d’autorisation obligatoires, revue de sécurité humaine"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "Exception écrite avec propriétaire, justification, mesures compensatoires et date d’expiration courte.",
            "Registre revu chaque mois ; une exception expirée bloque de nouveau.",
            "Indicateur : nombre d’exceptions échues, qui doit tendre vers zéro."
          ]
        }
      ]
    },
    "choisir-outils": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Risque",
            "Technique",
            "Justification"
          ],
          "rows": [
            [
              "(a) Bibliothèque vulnérable",
              "SCA",
              "Inventorie les dépendances et leurs vulnérabilités connues"
            ],
            [
              "(b) Flux interne sans authentification",
              "Revue du modèle de menaces",
              "Défaut de conception que le code conforme ne signale pas"
            ],
            [
              "(c) Clé commitée",
              "Recherche de secrets",
              "Détecte les motifs de clés et de jetons dans le dépôt"
            ],
            [
              "(d) Concaténation SQL",
              "SAST (et IAST pour confirmer)",
              "Repère le motif dans le code, relie la source à l’appel"
            ],
            [
              "(e) En-tête absent en production",
              "DAST",
              "Observe l’application en fonctionnement"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Non couvert** : un abus de logique métier (par exemple réserver sans payer) échappe aux outils ; il se traite par le modèle de menaces, les cas d’abus et les tests métier."
        }
      ]
    }
  }
};
