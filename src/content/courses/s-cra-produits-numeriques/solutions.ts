import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-cra-produits-numeriques",
  "practice": {
    "qualifier-produit": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Produit",
            "Champ et rôle",
            "Point d’attention"
          ],
          "rows": [
            [
              "(a) Caméra connectée",
              "Produit matériel avec éléments numériques : dans le champ ; l’entreprise est **fabricant**",
              "Configuration sécurisée par défaut, mises à jour, SBOM, notification"
            ],
            [
              "(b) Logiciel libre bénévole",
              "En principe hors champ si hors activité commerciale ; une intégration dans un produit commercial change la situation",
              "Les fabricants qui l’intègrent restent responsables ; régime d’intendant selon le soutien"
            ],
            [
              "(c) Application et service cloud",
              "Le service qui fait partie du produit et sans lequel il ne fonctionne pas est une solution de traitement à distance : dans le champ ; **fabricant**",
              "Les composants distants relèvent de l’évaluation et du support"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Réserve : la qualification dépend des faits et doit être documentée et datée ; revoyez-la si le modèle économique change."
        }
      ]
    },
    "chaine-notification": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Étape",
            "Échéance"
          ],
          "rows": [
            [
              "Alerte précoce",
              "Au plus tard samedi 17 h (24 heures)"
            ],
            [
              "Notification",
              "Au plus tard lundi 17 h (72 heures)"
            ],
            [
              "Rapport final",
              "Selon le texte (à relire)"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Les délais courent week-end compris : l’organisation doit disposer d’une astreinte et d’une procédure prête."
        },
        {
          "t": "list",
          "items": [
            "Évaluer **NIS2** si le fabricant est une entité concernée, et le **RGPD** si des données personnelles sont compromises (par exemple flux vidéo).",
            "Actions : fournir une **mesure d’atténuation** (désactiver le service exposé, filtrer), préparer un **correctif signé**, **informer les utilisateurs** des mesures à prendre.",
            "Conserver les **preuves** : horodatages, analyses, décisions."
          ]
        }
      ]
    },
    "sbom-triage": {
      "blocks": [
        {
          "t": "p",
          "text": "Deux produits **utilisent** la version vulnérable ; un seul est **exposé** au réseau : priorité à celui-ci, car l’exploitation y est possible à distance. L’autre est à corriger dans le cycle normal, après analyse de l’exploitabilité."
        },
        {
          "t": "list",
          "items": [
            "Corriger le produit exposé : mise à jour vers la version 2.4.1 ou plus, test, publication d’un correctif signé.",
            "Surveiller l’exploitation éventuelle : si elle est observée, déclencher la notification.",
            "Documenter l’analyse pour le second produit et planifier la correction."
          ]
        },
        {
          "t": "p",
          "text": "**Preuves** : SBOM de chaque version, analyse d’exploitabilité, décisions, correctifs publiés avec leur date, communication aux utilisateurs."
        }
      ]
    }
  }
};
