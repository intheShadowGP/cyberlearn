import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "s-nis2-france",
  "module": "S",
  "topics": [
    "S-nis2",
    "S-entites-essentielles-et-importantes",
    "S-mesures-de-gestion-des-risques-nis2",
    "S-notification-d-incident-nis2"
  ],
  "title": "NIS2 : entités concernées, mesures de sécurité, notification d’incident et situation en France",
  "level": 3,
  "durationMin": 130,
  "summary": "Déterminer si une organisation est une entité essentielle ou importante au sens de NIS2, appliquer les mesures de gestion des risques de l’article 21, organiser la notification d’incident en 24 heures, 72 heures et un mois, comprendre la responsabilité des dirigeants et situer l’état de la transposition en France.",
  "objectives": [
    "Déterminer si une organisation relève de NIS2 selon son secteur et sa taille, et la classer en entité essentielle ou importante.",
    "Expliquer les obligations de gouvernance et la responsabilité des organes de direction.",
    "Décliner les mesures de gestion des risques de l’article 21 en mesures concrètes et en preuves.",
    "Organiser la chaîne de notification d’incident : alerte précoce, notification, rapport final.",
    "Décrire la supervision et les sanctions prévues par la directive.",
    "Situer la transposition en France en distinguant la directive, la loi nationale et l’état d’avancement vérifié."
  ],
  "prerequisites": [
    "s-cadre-juridique-numerique",
    "s-normes-management"
  ],
  "prerequisiteKnowledge": [
    "Cours « Droit du numérique » (directive, transposition, autorités)",
    "Notions de gestion des risques et de réponse à incident"
  ],
  "skills": [
    {
      "id": "ni-cadre",
      "label": "Cadre de la directive NIS2 et transposition",
      "level": 3
    },
    {
      "id": "ni-champ",
      "label": "Champ d’application et classification des entités",
      "level": 3
    },
    {
      "id": "ni-gouv",
      "label": "Gouvernance et responsabilité des dirigeants",
      "level": 3
    },
    {
      "id": "ni-mesures",
      "label": "Mesures de gestion des risques (article 21)",
      "level": 3
    },
    {
      "id": "ni-notif",
      "label": "Notification des incidents",
      "level": 3
    },
    {
      "id": "ni-sanctions",
      "label": "Supervision et sanctions",
      "level": 3
    },
    {
      "id": "ni-france",
      "label": "État de la transposition française",
      "level": 3
    }
  ],
  "sectionCount": 9,
  "questionCount": 40,
  "quizSize": 10
};
