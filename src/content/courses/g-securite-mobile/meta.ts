import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "g-securite-mobile",
  "module": "G",
  "topics": [
    "G-securite-des-applications-mobiles",
    "G-secure-coding",
    "G-code-review"
  ],
  "title": "Sécurité des applications mobiles : Android et iOS",
  "level": 3,
  "durationMin": 130,
  "summary": "Comprendre le modèle de protection d’un téléphone, protéger les données et les échanges d’une application, et conduire une revue appuyée sur le référentiel OWASP MASVS.",
  "objectives": [
    "Expliquer le bac à sable et les permissions d’Android et d’iOS.",
    "Choisir où et comment stocker une donnée sensible.",
    "Protéger les communications et les points d’entrée de l’application.",
    "Distinguer ce que le client peut garantir de ce que le serveur doit décider.",
    "Conduire une revue d’application avec des constats hiérarchisés."
  ],
  "prerequisites": [
    "g-code-securise-bases"
  ],
  "prerequisiteKnowledge": [
    "Notions de développement d’application",
    "Rôle de HTTPS et d’un certificat"
  ],
  "skills": [
    {
      "id": "mob-modele",
      "label": "Modèle de sécurité mobile",
      "level": 2
    },
    {
      "id": "mob-donnees",
      "label": "Protection des données sur l’appareil",
      "level": 3
    },
    {
      "id": "mob-echanges",
      "label": "Communications et points d’entrée",
      "level": 3
    },
    {
      "id": "mob-revue",
      "label": "Revue de sécurité d’une application",
      "level": 3
    }
  ],
  "sectionCount": 6,
  "questionCount": 40,
  "quizSize": 10
};
