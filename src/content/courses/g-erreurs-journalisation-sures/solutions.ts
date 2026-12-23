import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "g-erreurs-journalisation-sures",
  "practice": {
    "relire": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Messages différents, formulaire journalisé avec le mot de passe, exception renvoyée à l’utilisateur.",
            "Énumération des comptes, fuite des mots de passe, révélation de détails internes.",
            "Message unique, journal avec identifiant seulement, gestionnaire central avec référence."
          ]
        }
      ]
    },
    "tester": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Remplacer le service par un double qui lève ServiceIndisponible.",
            "Résultat faux, une entrée de journal, aucun secret dans celle-ci.",
            "Un double qui ne répond pas avant le délai doit aussi conduire au refus."
          ]
        }
      ]
    },
    "labo-safe-errors": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Échec ouvert, fuite d’information, secret et injection dans le journal.",
            "Le test force une exception et attend un refus."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Qui, quoi, quand, d’où et avec quel résultat, sans mot de passe ni jeton.",
            "Les journaux sont centralisés, protégés en écriture et surveillés."
          ]
        }
      ]
    }
  }
};
