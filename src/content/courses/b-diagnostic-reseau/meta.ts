import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "b-diagnostic-reseau",
  "module": "B",
  "topics": [
    "B-icmp",
    "B-arp",
    "B-dns",
    "B-dhcp",
    "B-tcp",
    "B-routage",
    "B-modele-tcp-ip"
  ],
  "title": "Diagnostiquer une panne réseau : méthode, outils et preuves",
  "level": 2,
  "durationMin": 120,
  "summary": "Passer de « ça ne marche pas » à une cause démontrée : délimiter le symptôme, tester couche par couche, lire les réponses des outils et documenter la résolution.",
  "objectives": [
    "Formuler un symptôme précis et délimiter son périmètre.",
    "Choisir une stratégie de test et isoler la couche en défaut.",
    "Interpréter les résultats de `ping`, `traceroute`, `ss`, `dig` et `curl`.",
    "Reconnaître les pannes de MTU, de DNS, d’adressage et de filtrage.",
    "Rédiger un compte rendu qui sépare faits, hypothèses et actions."
  ],
  "prerequisites": [
    "b-ipv4-subnetting"
  ],
  "prerequisiteKnowledge": [
    "Adresse, masque et passerelle IPv4",
    "Rôle de TCP, UDP et du DNS"
  ],
  "skills": [
    {
      "id": "diag-methode",
      "label": "Méthode de diagnostic",
      "level": 2
    },
    {
      "id": "diag-local",
      "label": "Diagnostic du lien et de l’adressage",
      "level": 2
    },
    {
      "id": "diag-chemin",
      "label": "Diagnostic du chemin et du filtrage",
      "level": 2
    },
    {
      "id": "diag-service",
      "label": "Diagnostic DNS, transport et application",
      "level": 2
    }
  ],
  "sectionCount": 6,
  "questionCount": 40,
  "quizSize": 10
};
