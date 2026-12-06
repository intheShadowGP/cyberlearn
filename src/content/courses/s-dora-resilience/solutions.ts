import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-dora-resilience",
  "practice": {
    "registre-prestataires": {
      "blocks": [
        {
          "t": "p",
          "text": "**(a)** et **(b)** relèvent de services TIC ; **(c)** non : un service de nettoyage n’est pas un service numérique."
        },
        {
          "t": "list",
          "items": [
            "Identité du prestataire et de ses sous-traitants importants.",
            "Services fournis et fonctions soutenues.",
            "Lieux de traitement et de stockage des données.",
            "Dates et durée du contrat, conditions de résiliation.",
            "Indication si la fonction soutenue est critique ou importante."
          ]
        },
        {
          "t": "p",
          "text": "Le moteur de transactions et probablement la lutte contre la fraude soutiennent des **fonctions critiques ou importantes** : clauses renforcées (audit, notification, assistance), tests et **plan de sortie** documentés."
        }
      ]
    },
    "classer-incident": {
      "blocks": [
        {
          "t": "p",
          "text": "Critères : proportion de transactions affectées (15 %), durée (3 heures), criticité du service (paiements) : l’incident est **probablement majeur** ; la décision finale se prend avec les seuils des actes délégués, à relire."
        },
        {
          "t": "list",
          "items": [
            "Notification à l’autorité compétente selon les étapes et délais du texte en vigueur.",
            "Information des clients concernés si leurs intérêts financiers sont affectés.",
            "Notification RGPD uniquement si des données personnelles sont compromises (ce n’est pas le cas ici).",
            "Information du prestataire et exploitation de ses obligations contractuelles de notification."
          ]
        },
        {
          "t": "p",
          "text": "**Preuves** : horodatage de la détection, critères appliqués, décisions, communications, rapport d’analyse des causes et actions correctives."
        }
      ]
    },
    "lecture-contrat": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Clause",
            "Insuffisance",
            "Amendement"
          ],
          "rows": [
            [
              "Audit par rapport seulement",
              "Pas de droit d’audit ni d’accès direct",
              "Droit d’audit et d’accès pour l’entité et l’autorité"
            ],
            [
              "Notification « raisonnable »",
              "Pas de délai défini",
              "Délai chiffré, compatible avec les obligations de l’entité"
            ],
            [
              "Sous-traitants sans préavis",
              "Perte de maîtrise de la chaîne",
              "Préavis, liste à jour et droit d’opposition"
            ],
            [
              "Stockage « ou ailleurs »",
              "Localisation indéterminée",
              "Lieux de traitement précisés"
            ],
            [
              "Résiliation sans aide",
              "Pas de stratégie de sortie",
              "Assistance à la migration, réversibilité des données"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Dans le **registre** : prestataire, sous-traitants, lieux, fonction soutenue, date des contrats et indicateur de criticité."
        }
      ]
    }
  }
};
