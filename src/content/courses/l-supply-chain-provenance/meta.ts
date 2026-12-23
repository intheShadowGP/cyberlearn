import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "l-supply-chain-provenance",
  "module": "L",
  "topics": [
    "L-slsa-et-provenance",
    "L-signature-des-artefacts",
    "L-vex",
    "L-ci-cd",
    "G-supply-chain-security",
    "G-software-composition-analysis",
    "G-gestion-des-dependances"
  ],
  "title": "Chaîne d’approvisionnement logicielle : provenance, signature, SBOM, VEX et réponse à compromission",
  "level": 4,
  "durationMin": 140,
  "summary": "Sécuriser la chaîne qui va du code source à l’artefact déployé : modèle de menaces de la chaîne, dépendances et dépôts de paquets, systèmes de construction, niveaux SLSA et provenance, signature et transparence, SBOM et VEX, reproductibilité, surveillance et réponse à une compromission.",
  "objectives": [
    "Cartographier les maillons d’une chaîne de livraison logicielle et les menaces sur chacun.",
    "Maîtriser les risques liés aux dépendances et aux dépôts de paquets (confusion de dépendance, usurpation de nom, compromission de mainteneur).",
    "Situer les niveaux de construction SLSA et expliquer la provenance d’un artefact.",
    "Mettre en place signature et vérification des artefacts avec un journal de transparence.",
    "Produire et exploiter SBOM et VEX pour qualifier l’exposition réelle à une vulnérabilité.",
    "Conduire la réponse à une compromission de la chaîne et prouver le rétablissement."
  ],
  "prerequisites": [
    "l-devsecops-pipeline"
  ],
  "prerequisiteKnowledge": [
    "Cours « DevSecOps : sécuriser la chaîne CI/CD et la chaîne d’approvisionnement logicielle »",
    "Notions de gestionnaires de paquets et de signatures numériques"
  ],
  "skills": [
    {
      "id": "sp-menaces",
      "label": "Maillons de la chaîne logicielle et menaces",
      "level": 4
    },
    {
      "id": "sp-deps",
      "label": "Dépendances et dépôts de paquets",
      "level": 4
    },
    {
      "id": "sp-slsa",
      "label": "SLSA, construction et provenance",
      "level": 4
    },
    {
      "id": "sp-signature",
      "label": "Signature, transparence et politique de vérification",
      "level": 4
    },
    {
      "id": "sp-sbom",
      "label": "SBOM et VEX",
      "level": 4
    },
    {
      "id": "sp-repro",
      "label": "Constructions reproductibles",
      "level": 4
    },
    {
      "id": "sp-reponse",
      "label": "Réponse à une compromission de la chaîne",
      "level": 4
    }
  ],
  "sectionCount": 8,
  "questionCount": 43,
  "quizSize": 10
};
