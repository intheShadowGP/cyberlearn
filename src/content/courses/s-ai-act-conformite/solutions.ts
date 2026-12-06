import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-ai-act-conformite",
  "practice": {
    "classer-systemes": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Système",
            "Classification",
            "Justification",
            "Obligation clé"
          ],
          "rows": [
            [
              "(a) Assistant de rédaction",
              "Risque minimal",
              "Pas de domaine de l’annexe III ni d’interaction avec le public",
              "Littératie en IA ; RGPD si données personnelles"
            ],
            [
              "(b) Agent conversationnel client",
              "Transparence",
              "Interaction avec des personnes (article 50)",
              "Informer qu’il s’agit d’une IA"
            ],
            [
              "(c) Tri de candidatures",
              "Haut risque",
              "Emploi (annexe III)",
              "Gestion des risques, données, documentation, supervision humaine"
            ],
            [
              "(d) Déduction d’orientation sexuelle",
              "Interdit",
              "Catégorisation biométrique déduisant des caractéristiques sensibles (article 5)",
              "Aucune : la pratique est interdite"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Réserve : la classification dépend de l’usage réel. Si l’assistant (a) était branché sur un processus de sélection, il changerait de catégorie."
        }
      ]
    },
    "roles-chaine": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Laboratoire** : fournisseur d’un **modèle à usage général** (obligations propres de l’article 51 et suivants).",
            "**Start-up** : **fournisseur** du système d’IA final, puisqu’elle le met sur le marché sous sa marque.",
            "**Banque** : **déployeur** du système."
          ]
        },
        {
          "t": "p",
          "text": "**Classification** : l’évaluation de la solvabilité des personnes physiques relève des services essentiels de l’annexe III : **haut risque**."
        },
        {
          "t": "list",
          "items": [
            "Start-up : gestion des risques, gouvernance des données, documentation technique, journalisation, notice, contrôle humain, robustesse et cybersécurité, système de qualité, évaluation de conformité et marquage CE.",
            "Banque : utilisation conforme à la notice, supervision humaine par des personnes compétentes, conservation des journaux sous son contrôle, information des clients, et, selon le cas, analyse d’impact sur les droits fondamentaux."
          ]
        }
      ]
    },
    "tests-article-15": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Menace",
            "Test",
            "Preuve"
          ],
          "rows": [
            [
              "Empoisonnement des données d’entraînement",
              "Contrôle de provenance, détection d’anomalies, audit des jeux de données",
              "Rapport d’audit, traçabilité des sources"
            ],
            [
              "Exemples contradictoires (évasion)",
              "Tests adverses sur des entrées modifiées",
              "Rapport de robustesse, métriques avant et après"
            ],
            [
              "Extraction ou inversion du modèle",
              "Tests de requêtes répétées, limitation d’accès",
              "Journaux, résultats de tests, configuration de limitation"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Les preuves alimentent la **documentation technique** (article 11), le **système de gestion des risques** (article 9) et la section **robustesse et cybersécurité** (article 15) du dossier, avec date, version du modèle et responsables."
        }
      ]
    }
  }
};
