import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-nis2-france",
  "practice": {
    "qualifier-entite": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Organisation",
            "Raisonnement",
            "Conclusion probable"
          ],
          "rows": [
            [
              "(a) Hôpital privé de 600 salariés",
              "Santé (annexe I) ; grande entité",
              "Entité **essentielle**"
            ],
            [
              "(b) Éditeur de 40 salariés, 6 M€",
              "Les services numériques peuvent relever de l’annexe I ou II selon l’activité (gestion de services TIC entre entreprises, fournisseurs numériques) ; sous les seuils de taille moyenne (moins de 50 salariés et moins de 10 M€)",
              "En principe **hors champ**, sauf cas particulier du texte national ou rôle spécifique (par exemple prestataire désigné)"
            ],
            [
              "(c) Fabricant de dispositifs médicaux de 300 salariés",
              "Fabrication de dispositifs médicaux (annexe II) ; grande entité mais secteur de l’annexe II",
              "Entité **importante**"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Réserve : la classification finale dépend de la **loi de transposition** (seuils, cas d’inclusion, désignations). Il faut dater la conclusion et la revoir à chaque évolution du texte."
        }
      ]
    },
    "chronologie-notification": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Étape",
            "Échéance",
            "Remarque"
          ],
          "rows": [
            [
              "Alerte précoce",
              "Au plus tard mercredi 9 h (24 heures)",
              "Peut être brève : suspicion d’acte malveillant, impact transfrontière éventuel"
            ],
            [
              "Notification d’incident",
              "Au plus tard jeudi 9 h (72 heures)",
              "Évaluation initiale : gravité, impact, indicateurs"
            ],
            [
              "Rapport final",
              "Au plus tard un mois après la notification d’incident",
              "Cause profonde, mesures, impact ; rapport de progression si l’incident dure encore"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Autres obligations** : des données personnelles de salariés sont concernées, donc **évaluation de la notification RGPD** à l’autorité de protection des données (72 heures à partir de la prise de connaissance), éventuellement information des personnes si le risque est élevé ; obligations sectorielles de transport selon les textes applicables."
        },
        {
          "t": "list",
          "items": [
            "Une **chaîne d’escalade** et une astreinte capables de décider la notification, y compris le week-end.",
            "Des **modèles** de notification et la liste des destinataires à jour.",
            "Des **contrats fournisseurs** qui garantissent les informations nécessaires dans des délais compatibles."
          ]
        }
      ]
    },
    "ecart-article-21": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Domaine",
            "État",
            "Écart",
            "Action",
            "Preuve"
          ],
          "rows": [
            [
              "Continuité (sauvegardes, reprise)",
              "Sauvegardes quotidiennes jamais restaurées",
              "Restaurabilité non démontrée",
              "Test de restauration complet et exercice de reprise",
              "Rapport d’exercice daté"
            ],
            [
              "Authentification multifacteur",
              "Administrateurs uniquement",
              "Utilisateurs et accès distants non couverts",
              "Étendre la MFA aux accès distants et aux comptes sensibles",
              "Configuration et taux de couverture"
            ],
            [
              "Chaîne d’approvisionnement",
              "Pas de clause de notification",
              "Fournisseurs critiques non contraints",
              "Avenants avec délais et droit d’audit",
              "Avenants signés, inventaire des fournisseurs critiques"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Priorités** : (1) accès distants et comptes à privilèges (MFA), (2) test de restauration, (3) avenants aux fournisseurs critiques, puis mise à jour de la politique, vieille de trois ans, avec approbation de la direction."
        }
      ]
    }
  }
};
