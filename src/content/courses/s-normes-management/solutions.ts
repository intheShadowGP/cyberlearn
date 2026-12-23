import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-normes-management",
  "practice": {
    "declaration-applicabilite": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Mesure",
            "Décision",
            "Justification",
            "Preuve"
          ],
          "rows": [
            [
              "Accès physique des centres de données",
              "Applicable par délégation",
              "L’hébergeur exploite les centres ; la société vérifie ses garanties",
              "Attestations et rapports de l’hébergeur, clauses du contrat"
            ],
            [
              "Développement sécurisé",
              "Applicable",
              "Développement interne du produit",
              "Politique de développement, revues de code, tests de sécurité"
            ],
            [
              "Sauvegarde des informations",
              "Applicable",
              "La perte de données clients aurait un impact critique",
              "Politique de sauvegarde, journaux de sauvegarde, tests de restauration"
            ]
          ]
        },
        {
          "t": "p",
          "text": "La mesure physique n’est **pas exclue** : elle est couverte par la gestion du fournisseur. Exclure sans expliquer serait une non-conformité ; il faut montrer comment le risque est maîtrisé via le contrat et les preuves obtenues."
        },
        {
          "t": "p",
          "text": "Le risque résiduel justifiant la sauvegarde : perte ou corruption des données de production (panne, erreur, rançongiciel). Sans test de restauration, la mesure n’est pas démontrée."
        }
      ]
    },
    "bia-continuite": {
      "blocks": [
        {
          "t": "p",
          "text": "**RTO cible** : au plus 4 heures. **RPO cible** : au plus 15 minutes."
        },
        {
          "t": "p",
          "text": "**Écart** : une sauvegarde nocturne implique un RPO d’environ 24 heures, très supérieur à 15 minutes. Le RTO réel est à mesurer par un exercice de restauration."
        },
        {
          "t": "list",
          "items": [
            "**Réplication** continue de la base de données et journaux transactionnels pour tenir un RPO de quelques minutes.",
            "**Exercice de bascule** documenté, mesurant le temps réel de reprise."
          ]
        },
        {
          "t": "p",
          "text": "**Preuve** : rapport d’exercice daté avec temps mesurés, anomalies et actions correctives ; c’est ce qu’un auditeur d’ISO 22301 examinera."
        }
      ]
    },
    "lire-certificat": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Périmètre** : le certificat couvre une activité de centre de données à Lyon, pas l’application ni l’hébergement parisien.",
            "**Édition de la norme** et **dates** de validité.",
            "**Organisme de certification** et son accréditation.",
            "**Déclaration d’applicabilité** associée."
          ]
        },
        {
          "t": "p",
          "text": "Le certificat **ne suffit pas** : il ne couvre pas le service qui traitera vos données. Un certificat sur un périmètre voisin ne prouve rien sur le périmètre réellement utilisé."
        },
        {
          "t": "list",
          "items": [
            "Certificat ou rapport couvrant l’application et son hébergement.",
            "Pour des données de santé : vérifier si l’hébergement relève du référentiel HDS (cours dédié).",
            "Contrat de sous-traitance RGPD, audits ou questionnaires de sécurité, résultats de tests."
          ]
        }
      ]
    },
    "labo-compliance-evidence": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Distinguez intention, exécution et périmètre pour chaque exigence.",
            "Aucune conclusion ne va au-delà de la preuve disponible."
          ]
        }
      ]
    }
  }
};
