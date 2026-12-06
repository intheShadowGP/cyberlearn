import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-conformite-multi-referentiels",
  "practice": {
    "classer-elements": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Élément",
            "Nature",
            "Qui est tenu",
            "Preuve"
          ],
          "rows": [
            [
              "RGPD",
              "Règlement",
              "Acteurs dans le champ",
              "Documentation, contrôles"
            ],
            [
              "NIS2",
              "Directive",
              "Selon la loi de transposition",
              "Selon la loi nationale"
            ],
            [
              "ISO/IEC 27001",
              "Norme",
              "Volontaire, sauf exigence externe",
              "Certificat"
            ],
            [
              "Certificat HDS",
              "Certification",
              "Hébergeurs concernés",
              "Certificat d’un organisme accrédité"
            ],
            [
              "SecNumCloud (document)",
              "Référentiel",
              "Volontaire, sauf exigence externe",
              "Référentiel et évaluation"
            ],
            [
              "Qualification d’un prestataire",
              "Qualification",
              "Le prestataire qui la demande",
              "Décision de qualification"
            ],
            [
              "Data Act",
              "Règlement",
              "Acteurs dans le champ",
              "Documentation, contrats"
            ],
            [
              "ISO 22301",
              "Norme",
              "Volontaire, sauf exigence externe",
              "Certificat"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Volontaires par défaut : les normes, le référentiel SecNumCloud et la qualification. La certification HDS est exigée par le droit français pour les hébergeurs concernés."
        }
      ]
    },
    "contrat-cloud": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Clause",
            "Problème",
            "Proposition"
          ],
          "rows": [
            [
              "Préavis de six mois",
              "Le client ne doit pas avoir à donner plus de deux mois",
              "Préavis maximal de deux mois"
            ],
            [
              "Récupération pendant dix jours",
              "Au moins 30 jours de récupération",
              "Période de récupération d’au moins 30 jours"
            ],
            [
              "Frais de sortie de 15 000 euros",
              "Frais de changement supprimés à partir du 12 janvier 2027",
              "Frais encadrés jusqu’à cette date, puis supprimés"
            ],
            [
              "Formats propriétaires",
              "Entrave au changement et à l’interopérabilité",
              "Formats ouverts, documentés, avec assistance"
            ]
          ]
        },
        {
          "t": "p",
          "text": "La suppression des frais dépend de la **date** (12 janvier 2027) : la clause doit prévoir le calendrier. Ajoutez des garanties de sécurité pour l’export et la preuve de suppression après transfert."
        }
      ]
    },
    "plan-priorise": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Texte",
            "Statut au 6 décembre 2026",
            "Priorité"
          ],
          "rows": [
            [
              "RGPD",
              "Applicable",
              "1"
            ],
            [
              "Hébergement de données de santé (HDS)",
              "Exigé pour l’hébergement concerné ; périmètre à vérifier",
              "1"
            ],
            [
              "Cyber Resilience Act (notification)",
              "Applicable depuis le 11 septembre 2026",
              "2"
            ],
            [
              "NIS2",
              "Statut français non confirmé",
              "3 (veille et anticipation)"
            ],
            [
              "AI Act",
              "Haut risque annexe III reporté au 2 décembre 2027 ; qualification à faire",
              "3 (qualification dès maintenant)"
            ],
            [
              "Cyber Resilience Act (autres obligations)",
              "À partir du 11 décembre 2027",
              "4"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**Première preuve** : registre des traitements, contrats de sous-traitance, certificat HDS du fournisseur, procédure de violation de données.",
            "**Ensuite** : procédure de notification du CRA, SBOM automatisée, politique de divulgation.",
            "**Qualification** de la fonction d’IA pour décider de son niveau de risque."
          ]
        }
      ]
    }
  }
};
