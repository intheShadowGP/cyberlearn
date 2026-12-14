import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "e-post-quantique-migration",
  "practice": {
    "priorisation-actifs": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Rang",
            "Usage",
            "Justification"
          ],
          "rows": [
            [
              "1",
              "A — archives médicales",
              "Confidentialité de très longue durée, stockage chez un tiers donc exposé à la récolte"
            ],
            [
              "2",
              "C — firmware signé",
              "Durée de vie de quinze ans, mises à jour difficiles : la confiance doit tenir longtemps"
            ],
            [
              "3",
              "D — messagerie interne",
              "Valeur courte mais échanges captables : surveiller"
            ],
            [
              "4",
              "B — certificats TLS courts",
              "Renouvellement fréquent, migration plus simple"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**A** : vérifier les algorithmes de chiffrement et d’échange de clés, évaluer le recours à du symétrique robuste (clés de 256 bits) et à des mécanismes post-quantiques, exiger la feuille de route du tiers.",
            "**C** : prévoir dès maintenant un mécanisme de signature adapté (par exemple hachage à état avec gestion rigoureuse de l’état) et la possibilité de mise à jour de la racine de confiance."
          ]
        },
        {
          "t": "p",
          "text": "Les rangs dépendent des hypothèses ; l’essentiel est de les expliciter et de les revoir."
        }
      ]
    },
    "inventaire-cbom": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Sources** : analyse du code et des dépendances, configurations TLS, scan de certificats, revue de la base et des sauvegardes, trafic réseau, documentation fournisseur."
          ]
        },
        {
          "t": "table",
          "head": [
            "Champ",
            "Exemple"
          ],
          "rows": [
            [
              "Actif et propriétaire",
              "API de paiement, équipe plateforme"
            ],
            [
              "Usage",
              "Échange de clés TLS, signature de jetons"
            ],
            [
              "Algorithme et paramètres",
              "ECDHE, taille de clé, version de protocole"
            ],
            [
              "Bibliothèque et version",
              "Bibliothèque X, version Y"
            ],
            [
              "Durée de vie des données",
              "Sept ans"
            ],
            [
              "Exposition",
              "Trafic externe"
            ],
            [
              "Plan de migration",
              "Pilote hybride au trimestre prochain"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Mise à jour** : alimenter l’inventaire depuis les pipelines de développement et les outils de scan, revue périodique, propriétaire désigné."
        }
      ]
    },
    "plan-migration": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Défaut",
            "Risque",
            "Correction"
          ],
          "rows": [
            [
              "Bascule en une nuit",
              "Panne, retour arrière impossible",
              "Déploiement par vagues, réversible"
            ],
            [
              "Pas de pilote",
              "Incompatibilités et latence inconnues",
              "Pilote avec mesures"
            ],
            [
              "Suppression immédiate des anciens algorithmes",
              "Rupture avec partenaires et équipements",
              "Retrait planifié, exceptions documentées"
            ],
            [
              "Implémentation maison",
              "Failles de mise en œuvre",
              "Bibliothèques éprouvées et validées"
            ],
            [
              "Mode non hybride",
              "Sécurité dépendante d’un algorithme récent",
              "Hybride pendant la transition"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Mode hybride** : si l’un des algorithmes est cassé (cryptanalyse future du récent, ordinateur quantique pour l’ancien), la sécurité reste assurée par l’autre. Il coûte en complexité et en volume, ce qui se mesure en pilote."
        }
      ]
    }
  }
};
