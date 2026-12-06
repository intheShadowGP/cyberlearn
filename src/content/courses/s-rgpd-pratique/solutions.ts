import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "s-rgpd-pratique",
  "practice": {
    "registre-traitement": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Rubrique",
            "Proposition"
          ],
          "rows": [
            [
              "Finalité",
              "Gestion des candidatures et recrutement"
            ],
            [
              "Base légale",
              "Mesures précontractuelles prises à la demande de la personne (contrat) ; intérêts légitimes pour le vivier, avec information claire"
            ],
            [
              "Personnes",
              "Candidats"
            ],
            [
              "Données",
              "Identité, coordonnées, parcours, évaluations des recruteurs"
            ],
            [
              "Destinataires",
              "Recruteurs, éditeur de l’outil"
            ],
            [
              "Durée",
              "Définie à l’avance ; au-delà de la procédure, conservation limitée et proposée au candidat"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Sous-traitant** : l’éditeur de l’outil ; il faut un **contrat de l’article 28** précisant instructions, sécurité, sous-traitants ultérieurs et fin de prestation."
        },
        {
          "t": "p",
          "text": "**Conservation « au cas où »** : elle n’est pas une durée définie. Il faut fixer une durée précise, informer le candidat et lui permettre de s’y opposer ou de demander la suppression ; en pratique, une durée courte après la fin du processus, ou un accord explicite pour un vivier plus long."
        }
      ]
    },
    "violation-portable": {
      "blocks": [
        {
          "t": "p",
          "text": "**Qualification** : violation de **confidentialité** (accès non autorisé possible et avéré dans les journaux)."
        },
        {
          "t": "p",
          "text": "**Risque** : données d’identification et de contact, nombre significatif de personnes, accès par des tiers inconnus, donc exposition à l’hameçonnage et à l’usurpation. Le risque pour les personnes existe : **notification à l’autorité** dans les 72 heures suivant la prise de connaissance (lundi matin). Selon l’appréciation du risque (gravité des conséquences), une **information des personnes** est à envisager, au moins avec des conseils de prudence."
        },
        {
          "t": "list",
          "items": [
            "Fermer l’accès public, préserver les journaux, identifier la période et les accès.",
            "Informer le DPO et la direction ; consigner l’horodatage de la prise de connaissance.",
            "Documenter la violation (faits, effets, mesures) dans le registre des violations.",
            "Corriger la cause (configuration par défaut, revue des droits) et planifier un retour d’expérience."
          ]
        }
      ]
    },
    "choisir-base-legale": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Traitement",
            "Base légale",
            "Justification"
          ],
          "rows": [
            [
              "(a) Factures",
              "Obligation légale",
              "La loi impose de conserver les pièces comptables pendant une durée déterminée"
            ],
            [
              "(b) Lettre d’information",
              "Consentement (ou intérêt légitime selon le contexte de prospection)",
              "Traitement facultatif ; la personne doit pouvoir choisir librement"
            ],
            [
              "(c) Journalisation de sécurité",
              "Intérêts légitimes (parfois obligation légale selon le secteur)",
              "Sécurité du réseau ; mise en balance documentée avec les droits des personnes"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Pour (b), le consentement est valable s’il est **libre** (pas conditionné à un service sans rapport), **spécifique**, **éclairé**, **univoque** (action positive, pas de case précochée) et **retirable aussi facilement** qu’il a été donné. L’organisation doit pouvoir **prouver** qu’il a été recueilli."
        }
      ]
    }
  }
};
