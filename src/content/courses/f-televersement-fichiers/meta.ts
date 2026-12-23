import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "f-televersement-fichiers",
  "module": "F",
  "topics": [
    "F-path-traversal",
    "F-securisation-des-api",
    "F-owasp-top-10"
  ],
  "title": "Sécuriser le téléversement de fichiers",
  "level": 3,
  "durationMin": 75,
  "summary": "Recevoir des fichiers sans ouvrir de porte : valider le type, renommer, stocker hors de la racine web, limiter la taille, analyser le contenu et servir les fichiers prudemment.",
  "objectives": [
    "Énumérer les risques d’une fonction de téléversement.",
    "Valider un fichier côté serveur par plusieurs contrôles.",
    "Stocker et nommer les fichiers sans danger.",
    "Servir les fichiers sans qu’ils s’exécutent dans le navigateur.",
    "Contrôler l’accès, la taille et la durée de conservation."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Bases de HTTP et d’une application web"
  ],
  "skills": [
    {
      "id": "f-upload-risk",
      "label": "Risques",
      "level": 3
    },
    {
      "id": "f-upload-validate",
      "label": "Validation",
      "level": 3
    },
    {
      "id": "f-upload-store",
      "label": "Stockage et nommage",
      "level": 3
    },
    {
      "id": "f-upload-serve",
      "label": "Diffusion et accès",
      "level": 3
    },
    {
      "id": "f-upload-limit",
      "label": "Limites et analyse",
      "level": 3
    }
  ],
  "sectionCount": 10,
  "questionCount": 40,
  "quizSize": 10
};
