import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-rgpd-ia-donnees",
  "practice": {
    "aipd-simplifiee": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Rubrique",
            "Proposition"
          ],
          "rows": [
            [
              "Traitement",
              "Constitution éventuelle du jeu de réglage ; inférence sur les candidatures ; journalisation ; fournisseur extérieur (sous-traitant)"
            ],
            [
              "Base légale",
              "Mesures précontractuelles à la demande du candidat ou intérêt légitime selon la phase, avec information claire"
            ],
            [
              "Risques",
              "Discrimination et biais ; erreurs de classement ; données sensibles déduites ; fuite via le fournisseur ; absence de transparence ; durée de conservation excessive"
            ],
            [
              "Mesures",
              "Tests de biais, jeu de données représentatif, supervision humaine réelle, droit de contester, contrat de l’article 28, pas de réutilisation pour l’entraînement du fournisseur, durées limitées, journalisation protégée"
            ],
            [
              "Article 22",
              "En jeu si le classement détermine seul le rejet ; la validation humaine doit être réelle, avec examen des dossiers et possibilité de contester"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Conclusion** : AIPD requise (évaluation systématique de personnes fondée sur un traitement automatisé) ; le système est aussi probablement à **haut risque** au sens de l’AI Act (emploi), ce qui ajoute ses propres exigences ; consulter le DPO et, si un risque élevé subsiste, l’autorité."
        }
      ]
    },
    "chaine-bases-legales": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Phase",
            "Rôles",
            "Base légale ou démarche",
            "Garanties"
          ],
          "rows": [
            [
              "Fourniture du service (tickets)",
              "Éditeur : sous-traitant de ses clients",
              "Contrat avec le client",
              "Instructions du client"
            ],
            [
              "Entraînement du modèle sur les tickets",
              "Éditeur : responsable pour cette finalité nouvelle",
              "Examen de la compatibilité ; intérêt légitime avec mise en balance, ou autorisation et instructions du client ; sinon données synthétiques ou anonymisées",
              "Minimisation, filtrage des identifiants, opposition, information des clients"
            ],
            [
              "Envoi d’extraits au fournisseur du modèle",
              "Fournisseur : sous-traitant de l’éditeur",
              "Contrat de l’article 28",
              "Pas de réutilisation, lieu de traitement, sous-traitants ultérieurs"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Point d’attention : **l’éditeur n’est pas libre de réutiliser les données de ses clients pour son propre entraînement** : il agit sur instructions comme sous-traitant, sauf accord et base légale propres."
        }
      ]
    },
    "politique-prompts": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Risques** : communication de données personnelles à un tiers sans contrat, absence de maîtrise de la conservation et de la réutilisation, absence d’information des personnes, transferts hors Union non encadrés."
          ]
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Usage limité à une **liste d’outils approuvés** sous contrat.",
            "**Interdiction** de données sensibles et de dossiers complets dans les outils non approuvés.",
            "**Masquage** des identifiants avant envoi lorsque c’est possible.",
            "**Durée de conservation** et accès limités, suppression à la demande.",
            "**Signalement** de tout incident et formation des utilisateurs."
          ]
        },
        {
          "t": "p",
          "text": "**Preuves** : liste d’outils et contrats, politique signée, journal de formation, registre des traitements mis à jour, tests de filtrage, procédure de gestion des incidents."
        }
      ]
    }
  }
};
