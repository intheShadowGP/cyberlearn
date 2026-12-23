import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "m-audit-interne-iso27001",
  "practice": {
    "audit-documentaire": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Constat",
            "Critère",
            "Classement"
          ],
          "rows": [
            [
              "Aucun audit interne sur le cycle",
              "Audits internes à intervalles planifiés",
              "Majeur"
            ],
            [
              "Risques résiduels non validés par leurs propriétaires",
              "Acceptation du risque résiduel",
              "Majeur ou mineur selon l’étendue"
            ],
            [
              "Mesures de développement sécurisé exclues sans justification alors que l’entreprise développe",
              "Justification de l’exclusion dans la déclaration d’applicabilité",
              "Majeur : incohérence avec l’activité réelle"
            ],
            [
              "Politique non revue depuis trois ans",
              "Revue de la politique à intervalles planifiés ou en cas de changement",
              "Mineur"
            ],
            [
              "Aucun incident enregistré en deux ans",
              "Enregistrement et analyse des incidents",
              "Observation : à vérifier (absence réelle d’incident ou défaut de détection ou de déclaration)"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Ordre de traitement** : (1) appréciation et acceptation des risques, (2) déclaration d’applicabilité cohérente avec l’activité, (3) programme et réalisation de l’audit interne, (4) revue de la politique, (5) vérification de la détection et de la déclaration d’incidents. Chaque constat doit citer la **référence du document** et la date."
        }
      ]
    },
    "echantillonnage": {
      "blocks": [
        {
          "t": "p",
          "text": "**Échantillon** : 30 attributions choisies par l’auditeur, réparties sur les quatre sites et les douze mois (par exemple 7 à 8 par site, au moins une par trimestre), avec une part de comptes très privilégiés. **Vérifications** : date de la demande, approbateur, date d’attribution, cohérence hiérarchique."
        },
        {
          "t": "p",
          "text": "**Constat** : Critère : procédure d’attribution des droits privilégiés (approbation préalable). Preuve : sur 30 attributions, 6 (soit 20 %) n’ont pas d’approbation antérieure à l’attribution (réf. ticket 1042, 1177, 1193, 1260, 1304, 1311 ; sites B et C). Écart : non-respect de la procédure. Risque : droits privilégiés accordés sans contrôle. Action proposée : élargir l’échantillon pour distinguer un défaut systémique d’un défaut de deux sites."
        }
      ]
    },
    "rapport-actions": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Élément",
            "Proposition"
          ],
          "rows": [
            [
              "Correction",
              "Réaliser immédiatement un test de restauration sur les systèmes critiques et en consigner le résultat"
            ],
            [
              "Cause racine",
              "Charge de travail sans temps dédié, aucun rappel, aucun responsable désigné, aucun indicateur suivi"
            ],
            [
              "Action corrective",
              "Planifier deux tests par an dans le calendrier, désigner un responsable, automatiser un test de restauration, suivre un indicateur de réalisation"
            ],
            [
              "Vérification d’efficacité",
              "Contrôle à six mois : tests réalisés dans les délais et résultats consignés ; échantillon des systèmes critiques"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Revue de direction** : l’écart, son impact potentiel (incapacité à restaurer), la décision sur les ressources, l’indicateur de suivi et la date de clôture prévue."
        }
      ]
    },
    "labo-constats": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Un constat sans preuve vérifiable n’est pas un constat ; une zone conforme se dit conforme.",
            "L’action corrective vise la cause et porte un responsable et une échéance."
          ]
        }
      ]
    }
  }
};
