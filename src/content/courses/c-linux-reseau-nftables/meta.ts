import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "c-linux-reseau-nftables",
  "module": "C",
  "topics": [
    "C-nftables",
    "C-iptables",
    "C-durcissement"
  ],
  "title": "Filtrer le réseau sous Linux avec nftables",
  "level": 2,
  "durationMin": 75,
  "summary": "Comprendre tables, chaînes et règles, écrire un pare-feu d’hôte à refus par défaut, l’appliquer sans se couper et vérifier qu’il fait ce qu’on croit.",
  "objectives": [
    "Inventorier les services à l’écoute avant de filtrer.",
    "Lire et écrire un jeu de règles nftables.",
    "Construire un filtrage entrant à refus par défaut avec suivi d’état.",
    "Appliquer des règles à distance sans perdre l’accès.",
    "Tester, journaliser et rendre le filtrage persistant."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Ligne de commande Linux, notions de ports et d’adresses IP"
  ],
  "skills": [
    {
      "id": "c-nft-inventory",
      "label": "Services et flux",
      "level": 2
    },
    {
      "id": "c-nft-structure",
      "label": "Tables, chaînes, règles",
      "level": 2
    },
    {
      "id": "c-nft-policy",
      "label": "Politique et suivi d’état",
      "level": 2
    },
    {
      "id": "c-nft-safety",
      "label": "Application sans coupure",
      "level": 2
    },
    {
      "id": "c-nft-verify",
      "label": "Vérification et journalisation",
      "level": 2
    }
  ],
  "sectionCount": 9,
  "questionCount": 42,
  "quizSize": 10
};
