import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "b-analyse-paquets",
  "module": "B",
  "topics": [
    "B-analyse-de-paquets",
    "B-wireshark",
    "B-tcp",
    "B-dns"
  ],
  "title": "Analyse de paquets : lire une capture avec tcpdump et Wireshark",
  "level": 2,
  "durationMin": 75,
  "summary": "Capturer au bon endroit, filtrer, suivre une conversation et reconnaître dans une capture les pannes et les comportements suspects les plus courants.",
  "objectives": [
    "Choisir un point de capture et comprendre ce qu’il permet de voir.",
    "Écrire des filtres de capture et des filtres d’affichage.",
    "Suivre l’ouverture, le déroulement et la fermeture d’une connexion TCP.",
    "Interpréter les échanges DNS et les métadonnées d’un flux chiffré.",
    "Manipuler une capture en respectant la confidentialité et la loi."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Modèles OSI et TCP/IP, adresses IP et ports"
  ],
  "skills": [
    {
      "id": "b-pkt-capture",
      "label": "Point et méthode de capture",
      "level": 2
    },
    {
      "id": "b-pkt-filter",
      "label": "Filtres de capture et d’affichage",
      "level": 2
    },
    {
      "id": "b-pkt-tcp",
      "label": "Lecture des connexions TCP",
      "level": 2
    },
    {
      "id": "b-pkt-proto",
      "label": "DNS et flux chiffrés",
      "level": 2
    },
    {
      "id": "b-pkt-ethics",
      "label": "Confidentialité et cadre légal",
      "level": 2
    }
  ],
  "sectionCount": 8,
  "questionCount": 41,
  "quizSize": 10
};
