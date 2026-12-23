import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "j-forensique-windows",
  "practice": {
    "lire": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Devinette de mot de passe réussie, création d’un compte, effacement du journal.",
            "La machine d’origine, la personne, ce qui a suivi l’effacement.",
            "Journaux centralisés, contrôleur de domaine, proxy, Prefetch, MFT."
          ]
        }
      ]
    },
    "preserver": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Isoler ou non, avec le responsable de l’incident, sans éteindre par réflexe.",
            "Mémoire, connexions et processus, puis image du disque.",
            "Heures, personnes, outils, empreintes et détention du matériel."
          ]
        }
      ]
    },
    "labo-windows-triage": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Téléchargement 08:12, exécution 08:13:30, persistance 08:13:34, détection 08:40.",
            "Exfiltration non établie faute de traces réseau."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Plusieurs artefacts indépendants renforcent la conclusion ; aucun n’est parfait seul.",
            "On distingue présence sur disque et exécution."
          ]
        }
      ]
    }
  }
};
