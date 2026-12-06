import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-cadre-juridique-numerique",
  "practice": {
    "classer-textes": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Document",
            "Nature",
            "Obligation légale directe ?"
          ],
          "rows": [
            [
              "1. RGPD",
              "Règlement",
              "Oui"
            ],
            [
              "2. Guide d’hygiène de l’ANSSI",
              "Recommandation",
              "Non (bonne pratique ; peut servir à démontrer des mesures appropriées)"
            ],
            [
              "3. ISO/IEC 27001",
              "Norme volontaire",
              "Non, sauf si un contrat ou un texte l’exige"
            ],
            [
              "4. NIS2 avant transposition",
              "Directive",
              "Non directement : la loi nationale de transposition crée les obligations"
            ],
            [
              "5. DORA",
              "Règlement",
              "Oui, pour les entités financières et prestataires visés"
            ],
            [
              "6. SecNumCloud",
              "Référentiel de qualification",
              "Non en soi ; peut être exigé par un client, un appel d’offres ou une règle sectorielle"
            ],
            [
              "7. Lignes directrices d’une autorité",
              "Droit souple",
              "Non, mais reflètent l’interprétation de l’autorité qui contrôle"
            ],
            [
              "8. Contrat de sous-traitance",
              "Obligation contractuelle",
              "Oui entre les parties (régime du contrat, pas de la loi)"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Le piège principal est la **recommandation** et la **norme** présentées comme des obligations, et la **directive** traitée comme directement applicable."
        }
      ]
    },
    "lire-article-33": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Question",
            "Réponse"
          ],
          "rows": [
            [
              "Objet",
              "Notification d’une violation de données personnelles"
            ],
            [
              "Qui ?",
              "Le responsable du traitement (pas le sous-traitant, qui informe le responsable)"
            ],
            [
              "Obligation",
              "Notifier l’autorité de contrôle compétente"
            ],
            [
              "Délai",
              "Sans retard injustifié, si possible dans les 72 heures après avoir pris connaissance"
            ],
            [
              "Exception",
              "Pas de notification si la violation n’est pas susceptible d’engendrer un risque pour les personnes"
            ],
            [
              "Preuve",
              "Documentation de toute violation, avec les faits, les effets et les mesures prises"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Vendredi soir** : le délai court dès la **prise de connaissance**, week-end compris ; les 72 heures ne sont pas des jours ouvrés. Il faut donc une astreinte et une procédure prête à l’avance."
        },
        {
          "t": "p",
          "text": "**Absence de notification** : documenter l’analyse qui conclut à l’absence de risque (nature des données, chiffrement, étendue, mesures prises) avec la date et le décideur. Une décision non documentée est indéfendable."
        }
      ]
    },
    "qui-est-concerne": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Organisation",
            "Textes à examiner",
            "Pourquoi",
            "À vérifier"
          ],
          "rows": [
            [
              "A. Clinique",
              "RGPD (données de santé, catégorie particulière) ; NIS2 si le secteur de la santé et la taille entrent dans le périmètre une fois la loi française adoptée ; référentiel HDS pour l’hébergement de données de santé",
              "Traitement de données sensibles ; secteur de la santé",
              "Statut exact (établissement, taille) ; qui héberge réellement les données ; état de la transposition de NIS2"
            ],
            [
              "B. Éditeur",
              "RGPD (si des données personnelles sont traitées) ; Cyber Resilience Act pour les produits comportant des éléments numériques (logiciel, application) ; AI Act si le produit intègre une IA ; ISO/IEC 27001 si exigée par les clients",
              "Fabricant de produits numériques vendus dans l’Union",
              "Catégorie du produit au regard du CRA ; fonctions d’IA éventuelles ; dates d’application"
            ],
            [
              "C. Banque",
              "DORA (entité financière, gestion des prestataires TIC) ; RGPD ; NIS2 pour les aspects non couverts selon l’articulation prévue",
              "Secteur financier ; externalisation vers un prestataire de cloud",
              "Registre des accords avec les prestataires TIC ; qualification éventuelle du fournisseur"
            ]
          ]
        },
        {
          "t": "p",
          "text": "La conclusion dépend toujours des **définitions** et des **dates** : ce tableau donne la liste de lecture, pas l’avis juridique."
        }
      ]
    }
  }
};
