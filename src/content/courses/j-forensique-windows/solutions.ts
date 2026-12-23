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
    }
  }
};
