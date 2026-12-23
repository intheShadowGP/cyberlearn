import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "b-messagerie-spf-dkim-dmarc",
  "module": "B",
  "topics": [
    "B-dns"
  ],
  "title": "Protéger la messagerie de son domaine : SPF, DKIM et DMARC",
  "level": 2,
  "durationMin": 110,
  "summary": "Publier et exploiter les trois mécanismes qui permettent aux destinataires de vérifier qu’un message utilise légitimement votre domaine, et comprendre leurs limites.",
  "objectives": [
    "Distinguer l’adresse d’enveloppe de l’adresse affichée.",
    "Écrire et relire un enregistrement SPF.",
    "Expliquer la signature DKIM et la gestion de ses sélecteurs.",
    "Déployer DMARC par étapes à partir des rapports.",
    "Interpréter des résultats d’authentification sans les surestimer."
  ],
  "prerequisites": [
    "b-routage-dns-dhcp-nat"
  ],
  "prerequisiteKnowledge": [
    "Fonctionnement du DNS : enregistrements TXT et délégation",
    "Envoi d’un courriel entre deux serveurs"
  ],
  "skills": [
    {
      "id": "mail-spf",
      "label": "SPF et serveurs autorisés",
      "level": 2
    },
    {
      "id": "mail-dkim",
      "label": "DKIM et signature des messages",
      "level": 2
    },
    {
      "id": "mail-dmarc",
      "label": "DMARC, alignement et rapports",
      "level": 3
    },
    {
      "id": "mail-analyse",
      "label": "Lecture des résultats et limites",
      "level": 2
    }
  ],
  "sectionCount": 8,
  "questionCount": 42,
  "quizSize": 10
};
