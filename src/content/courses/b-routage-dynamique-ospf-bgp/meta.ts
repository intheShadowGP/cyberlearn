import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "b-routage-dynamique-ospf-bgp",
  "module": "B",
  "topics": [
    "B-ospf",
    "B-bgp",
    "B-routage"
  ],
  "title": "Routage dynamique : OSPF, BGP et protection du plan de routage",
  "level": 3,
  "durationMin": 120,
  "summary": "Comprendre comment les routeurs apprennent leurs chemins avec OSPF et BGP, diagnostiquer une adjacence et protéger ces échanges contre l’erreur et la malveillance.",
  "objectives": [
    "Distinguer protocoles à états de liens et à vecteur de chemins.",
    "Expliquer la formation d’une adjacence OSPF et le rôle des aires.",
    "Prédire le meilleur chemin à partir des principaux attributs BGP.",
    "Protéger les sessions et filtrer les routes annoncées et reçues.",
    "Diagnostiquer une panne de routage par une démarche ordonnée."
  ],
  "prerequisites": [
    "b-routage-dns-dhcp-nat"
  ],
  "prerequisiteKnowledge": [
    "Adressage IPv4, préfixes et table de routage",
    "Lecture d’une commande de routeur ou de FRRouting"
  ],
  "skills": [
    {
      "id": "ospf-base",
      "label": "Fonctionnement d’OSPF et aires",
      "level": 2
    },
    {
      "id": "bgp-base",
      "label": "Sessions BGP et choix du chemin",
      "level": 3
    },
    {
      "id": "route-secu",
      "label": "Protection et filtrage du routage",
      "level": 3
    },
    {
      "id": "route-diag",
      "label": "Diagnostic du routage",
      "level": 3
    }
  ],
  "sectionCount": 8,
  "questionCount": 42,
  "quizSize": 10
};
