import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "k-rancongiciel-preparation",
  "module": "K",
  "topics": [
    "K-ransomwares",
    "K-typologie-des-malwares"
  ],
  "title": "Se préparer aux rançongiciels",
  "level": 2,
  "durationMin": 70,
  "summary": "Comprendre le déroulé d’une attaque, fermer les portes d’entrée, protéger les sauvegardes, repérer les signes avant le chiffrement et décider à froid comment réagir.",
  "objectives": [
    "Décrire les étapes d’une attaque par rançongiciel.",
    "Prioriser les mesures qui réduisent le risque d’entrée et de propagation.",
    "Concevoir des sauvegardes résistantes à un attaquant.",
    "Détecter les signes précurseurs.",
    "Préparer la réaction, la reprise et la communication."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Notions de réseau, de comptes et de sauvegarde"
  ],
  "skills": [
    {
      "id": "k-ransom-chain",
      "label": "Déroulé d’une attaque",
      "level": 2
    },
    {
      "id": "k-ransom-prevent",
      "label": "Prévention",
      "level": 2
    },
    {
      "id": "k-ransom-backup",
      "label": "Sauvegardes",
      "level": 2
    },
    {
      "id": "k-ransom-detect",
      "label": "Détection",
      "level": 2
    },
    {
      "id": "k-ransom-respond",
      "label": "Réaction et reprise",
      "level": 2
    }
  ],
  "sectionCount": 11,
  "questionCount": 41,
  "quizSize": 10
};
