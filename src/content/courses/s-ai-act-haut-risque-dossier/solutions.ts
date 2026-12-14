import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-ai-act-haut-risque-dossier",
  "practice": {
    "dossier-fictif": {
      "blocks": [
        {
          "t": "p",
          "text": "**Classification** : évaluation de la solvabilité des personnes physiques (services essentiels, annexe III) : haut risque ; échéance du 2 décembre 2027 d’après l’omnibus de 2026, à reconfirmer dans le texte consolidé. Rôle : fournisseur."
        },
        {
          "t": "table",
          "head": [
            "Exigence",
            "Écart probable",
            "Preuve à produire"
          ],
          "rows": [
            [
              "Gestion des risques (9)",
              "Pas de registre de risques par groupe",
              "Registre, notation, plan de traitement"
            ],
            [
              "Données (10)",
              "Jeu historique non analysé pour les biais",
              "Fiche de données, analyse de biais par groupe"
            ],
            [
              "Documentation (11)",
              "Dossier technique absent",
              "Dossier structuré versionné"
            ],
            [
              "Journaux (12)",
              "Journalisation partielle",
              "Spécification et échantillons de journaux"
            ],
            [
              "Supervision (14)",
              "Les banques valident sans examen",
              "Notice, procédure de revue, indicateurs de confiance"
            ],
            [
              "Robustesse et cybersécurité (15)",
              "Aucun test adverse",
              "Rapport de tests de robustesse et d’empoisonnement"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Priorité** : (1) analyse de biais et gestion des risques, (2) supervision humaine et notice, (3) journalisation, (4) robustesse et cybersécurité, (5) documentation et système qualité, (6) évaluation de la conformité, déclaration, marquage, enregistrement."
        }
      ]
    },
    "matrice-exigences": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Mesure",
            "Preuve"
          ],
          "rows": [
            [
              "Affichage de l’indice de confiance et des éléments déterminants",
              "Captures de l’interface, notice"
            ],
            [
              "Formation des recruteurs aux limites du système et à la confiance excessive",
              "Plan et journal de formation"
            ],
            [
              "Possibilité d’ignorer ou de modifier le classement sans blocage du processus",
              "Test fonctionnel, procédure"
            ],
            [
              "Procédure d’arrêt du système",
              "Test d’arrêt documenté"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Risque** : validation mécanique de classements en masse, sans examen. Mesures : échantillonnage de contrôle, seuils de revue, indicateurs d’intervention (part de classements modifiés), revue périodique des journaux d’intervention."
        }
      ]
    },
    "plan-surveillance": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Indicateurs** : taux de rejet par groupe de personnes, taux d’intervention humaine, taux d’erreur mesuré sur échantillons, dérive des données d’entrée, plaintes.",
            "**Seuils** d’alerte qui déclenchent une revue formelle ; **responsable** de chaque indicateur."
          ]
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Enregistrer le signalement dans le registre des incidents.",
            "Analyser la dérive : changement de la population candidate, des données d’entrée, de l’environnement du client.",
            "Évaluer l’effet discriminatoire probable et le risque pour les droits fondamentaux.",
            "Prendre des mesures : correction, réentraînement, restriction d’usage, information des déployeurs.",
            "Mettre à jour la gestion des risques et la documentation."
          ]
        },
        {
          "t": "p",
          "text": "**Notification** : si l’analyse conclut à un incident grave (atteinte aux droits fondamentaux), notifier l’autorité de surveillance du marché dans les délais du règlement, à relire dans le texte consolidé ; évaluer aussi le RGPD si des données personnelles sont concernées."
        }
      ]
    }
  }
};
