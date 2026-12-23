import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "h-reconnaissance-osint",
  "practice": {
    "classer": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Passives : journal de certificats et offre d’emploi ; active : balayage ; essai de mot de passe : authentification non autorisée.",
            "Seul le balayage et l’essai envoient du trafic vers la cible.",
            "Un accord écrit couvrant le balayage, les plages et les horaires."
          ]
        }
      ]
    },
    "recouper": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Faible : source unique et ancienne.",
            "Comparer avec le DNS actuel et demander au responsable des adresses.",
            "« Selon une source du [date], à confirmer » tant que rien ne le corrobore."
          ]
        }
      ]
    },
    "cas-perimetre-osint": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "L’autorisation écrite précise les cibles ; les comptes privés et la vie personnelle sont hors périmètre.",
            "On ne garde que ce qui sert la mission, pour une durée convenue."
          ]
        }
      ]
    }
  }
};
