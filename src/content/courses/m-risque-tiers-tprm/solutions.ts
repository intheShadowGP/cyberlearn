import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "m-risque-tiers-tprm",
  "practice": {
    "portefeuille-fournisseurs": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Tiers",
            "Criticité",
            "Justification"
          ],
          "rows": [
            [
              "A — hébergeur facturation",
              "Critique",
              "Données sensibles, impact majeur d’une interruption, remplacement long"
            ],
            [
              "C — infogérant administrateur",
              "Critique",
              "Accès administrateur : rebond possible vers tous les systèmes"
            ],
            [
              "D — gestion de projet en ligne",
              "Important",
              "Documents internes ; souscription sans validation : à régulariser"
            ],
            [
              "B — nettoyage",
              "Standard",
              "Aucun accès aux systèmes ni aux données"
            ],
            [
              "E — papier",
              "Standard",
              "Impact faible et substituabilité immédiate"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**Pour A et C** : questionnaire recoupé, certificat avec périmètre (vérifié), rapport d’audit ou test, clauses de notification, d’audit et de sortie, accès administrateur limité, journalisé et revu, revue annuelle.",
            "**Pour D** : régularisation (contrat, localisation, durée de conservation), évaluation légère, inventaire."
          ]
        },
        {
          "t": "p",
          "text": "**Concentration** : si A et C reposent sur le même hébergeur d’infrastructure, une défaillance commune est possible : cartographier les sous-traitants, prévoir un plan de sortie et des sauvegardes hors du fournisseur."
        }
      ]
    },
    "relecture-contrat": {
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
              "Délai raisonnable",
              "Aucun délai chiffré",
              "Notification sous un délai compatible avec vos obligations"
            ],
            [
              "Audit par rapport seulement",
              "Pas de contrôle direct",
              "Droit d’audit et d’accès pour vous et les autorités"
            ],
            [
              "Sous-traitants sans préavis",
              "Perte de maîtrise de la chaîne",
              "Préavis, liste à jour, droit d’opposition"
            ],
            [
              "Stockage « ailleurs »",
              "Localisation indéterminée",
              "Lieux de traitement précisés"
            ],
            [
              "Résiliation sans assistance",
              "Pas de stratégie de sortie",
              "Assistance à la migration, réversibilité des données"
            ],
            [
              "Plafond de responsabilité faible",
              "Dommage hors proportion avec le plafond",
              "Plafond relevé pour les incidents de sécurité, assurance"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**En cas de refus** : documenter le risque résiduel et sa décision d’acceptation par le propriétaire, ajouter des mesures compensatoires (chiffrement avec clés maîtrisées, sauvegardes hors du fournisseur, surveillance renforcée), et préparer un plan de sortie."
        }
      ]
    },
    "plan-sortie": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Déclencheurs** : rachat défavorable, incident majeur, rupture ou non-renouvellement de contrat, évolution réglementaire, hausse de coût inacceptable, perte de certification."
          ]
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Exporter régulièrement les données dans un format ouvert, avec leur modèle.",
            "Identifier le service de remplacement (second fournisseur ou solution interne).",
            "Prévoir la période de transition contractuelle et l’assistance.",
            "Définir les rôles : décision, migration, communication, contrôle.",
            "Préparer la suppression vérifiable des données chez l’ancien fournisseur."
          ]
        },
        {
          "t": "p",
          "text": "**Preuve** : exercice annuel de restauration des données dans un environnement de test, rapport avec temps mesuré, anomalies et actions correctives."
        }
      ]
    }
  }
};
