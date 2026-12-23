import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "h-rapport-remediation",
  "practice": {
    "reecrire": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "L’emplacement, les étapes, la preuve, l’impact et la correction.",
            "Titre, emplacement, reproduction avec une valeur de démonstration inoffensive, résultat, impact, correction, vérification.",
            "Dépend de qui peut être visé, de la session volée possible et de l’exposition de la page."
          ]
        }
      ]
    },
    "prioriser": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "B, puis loin derrière A et C.",
            "B expose des données de santé ; A aide un attaquant sans rien ouvrir ; C a un impact très limité sur une page statique.",
            "B, sans attendre la remise du rapport."
          ]
        }
      ]
    },
    "labo-report-review": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Titre, preuve, impact et correction sont tous à reprendre.",
            "Minimiser les données et ajouter un critère de retest."
          ]
        }
      ]
    }
  }
};
