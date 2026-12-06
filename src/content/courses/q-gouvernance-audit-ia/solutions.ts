import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "q-gouvernance-audit-ia",
  "practice": {
    "inventaire-ia": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Usage",
            "Données et risque principal",
            "Décision proposée",
            "Action de gouvernance"
          ],
          "rows": [
            [
              "(a) Assistant public",
              "Données personnelles de clients envoyées à un tiers ; fuite et absence de cadre contractuel",
              "Refuser en l’état ; proposer un outil approuvé",
              "Liste d’outils approuvés, règle d’usage, sensibilisation"
            ],
            [
              "(b) Agent connecté",
              "Accès étendu aux courriels et tickets ; injection de requêtes, exfiltration, actions non voulues",
              "Autoriser sous conditions : droits minimaux, validation humaine pour les actions",
              "Tests de red teaming, journalisation, revue des droits"
            ],
            [
              "(c) Modèle de prévision interne",
              "Données financières ; erreurs et biais de décision",
              "Autoriser sous conditions : évaluation et documentation",
              "Fiche d’usage, mesure de performance, surveillance de la dérive"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**IA fantôme** : (a), puisque l’usage n’a pas été validé. (b) peut l’être aussi si l’agent a été installé sans validation."
        }
      ]
    },
    "plan-audit": {
      "blocks": [
        {
          "t": "p",
          "text": "**Périmètre** : l’assistant, son modèle, ses sources de connaissances, ses outils et ses journaux, pour la période écoulée."
        },
        {
          "t": "list",
          "items": [
            "Critère 1 : les clients sont informés qu’ils échangent avec une IA (transparence).",
            "Critère 2 : l’assistant ne divulgue pas de données d’autres clients (confidentialité).",
            "Critère 3 : un humain peut reprendre la main et les incidents sont tracés (supervision et suivi)."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Preuves** : inventaire et décision de validation, messages affichés, journaux de conversations, procédures d’escalade, rapports d’évaluation.",
            "**Test de sécurité** : tentatives d’injection de requêtes pour obtenir des informations sur un autre client ou détourner les outils."
          ]
        },
        {
          "t": "p",
          "text": "**Exemple de constat** : critère 2 non rempli ; preuve : une requête manipulée obtient le dernier numéro de commande d’un autre client ; risque : divulgation de données personnelles ; action : restreindre les droits de l’outil par client, filtrer les sorties et ajouter un test de non-régression."
        }
      ]
    },
    "incident-ia": {
      "blocks": [
        {
          "t": "p",
          "text": "**Qualification** : incident de sécurité et de **violation de données personnelles** (divulgation à des tiers), causé par un changement de modèle non réévalué."
        },
        {
          "t": "list",
          "items": [
            "**RGPD** : évaluer la notification à l’autorité (72 heures à partir de la prise de connaissance, jeudi) et l’information des personnes selon le risque.",
            "**NIS2, DORA** : selon l’entité et le secteur, évaluer les notifications applicables.",
            "**AI Act** : selon la classification du système, évaluer le suivi et les incidents graves ; relire les délais dans le texte.",
            "**Contrat du fournisseur** : exiger les informations sur le changement et ses effets."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Actions immédiates** : suspendre l’assistant ou repasser à une version antérieure, préserver les journaux, identifier les conversations touchées, informer le DPO et la direction.",
            "**Mesures** : réévaluation obligatoire à tout changement de modèle ; tests de non-régression de confidentialité ; clause de préavis et de notification dans le contrat."
          ]
        }
      ]
    }
  }
};
