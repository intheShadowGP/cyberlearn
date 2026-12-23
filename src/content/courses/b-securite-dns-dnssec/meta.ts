import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "b-securite-dns-dnssec",
  "module": "B",
  "topics": [
    "B-dns"
  ],
  "title": "Sécuriser le DNS : résolveurs, DNSSEC, DNS chiffré et détection",
  "level": 3,
  "durationMin": 115,
  "summary": "Protéger la résolution de noms contre la falsification, l’interception, l’abus et la perte de contrôle d’un domaine, et savoir ce que chaque mécanisme couvre réellement.",
  "objectives": [
    "Décrire le rôle des résolveurs, des serveurs faisant autorité et du cache.",
    "Expliquer la chaîne de confiance DNSSEC et ses limites.",
    "Distinguer DNSSEC du chiffrement DoT, DoH et DoQ.",
    "Durcir un résolveur et la gestion d’un domaine.",
    "Repérer des usages anormaux du DNS dans les journaux."
  ],
  "prerequisites": [
    "b-routage-dns-dhcp-nat"
  ],
  "prerequisiteKnowledge": [
    "Résolution de noms : requête, réponse, types A, AAAA, NS, MX et TXT",
    "Lecture d’une commande `dig`"
  ],
  "skills": [
    {
      "id": "dns-arch",
      "label": "Résolution, autorité et cache",
      "level": 2
    },
    {
      "id": "dns-dnssec",
      "label": "Chaîne de confiance DNSSEC",
      "level": 3
    },
    {
      "id": "dns-chiffre",
      "label": "DNS chiffré et ses effets",
      "level": 3
    },
    {
      "id": "dns-defense",
      "label": "Durcissement et détection",
      "level": 3
    }
  ],
  "sectionCount": 8,
  "questionCount": 43,
  "quizSize": 10
};
