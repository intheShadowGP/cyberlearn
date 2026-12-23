import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "s-ai-act-haut-risque-dossier",
  "module": "S",
  "topics": [
    "S-dossier-de-conformite-des-systemes-a-haut-risque",
    "S-obligations-des-fournisseurs-et-deployeurs",
    "S-classification-des-systemes-d-ia"
  ],
  "title": "AI Act : constituer le dossier de conformité d’un système d’IA à haut risque",
  "level": 4,
  "durationMin": 140,
  "summary": "Passer de la classification à la mise en conformité opérationnelle d’un système d’IA à haut risque : exigences des articles 9 à 15, système de gestion de la qualité, évaluation de la conformité, déclaration, marquage et enregistrement, surveillance après commercialisation, incidents graves et conservation de la documentation.",
  "objectives": [
    "Confirmer qu’un système est à haut risque et déterminer l’échéance applicable à une date donnée.",
    "Traduire chaque exigence des articles 9 à 15 en mesures, en responsables et en preuves.",
    "Structurer la documentation technique et la conservation des journaux.",
    "Décrire les étapes de l’évaluation de la conformité, de la déclaration de conformité, du marquage et de l’enregistrement.",
    "Organiser la surveillance après commercialisation et la gestion des incidents graves.",
    "Construire un dossier de conformité fictif et un plan d’actions priorisé."
  ],
  "prerequisites": [
    "s-ai-act-conformite"
  ],
  "prerequisiteKnowledge": [
    "Cours « AI Act : classer un système d’IA, qualifier son rôle et appliquer les obligations »",
    "Notions de gestion des risques et de documentation technique"
  ],
  "skills": [
    {
      "id": "hr-cadrage",
      "label": "Cadrage, classification et échéances d’un système à haut risque",
      "level": 4
    },
    {
      "id": "hr-risques",
      "label": "Gestion des risques et gouvernance des données (articles 9 et 10)",
      "level": 4
    },
    {
      "id": "hr-docs",
      "label": "Documentation technique et journalisation (articles 11 et 12)",
      "level": 4
    },
    {
      "id": "hr-supervision",
      "label": "Transparence et supervision humaine (articles 13 et 14)",
      "level": 4
    },
    {
      "id": "hr-robust",
      "label": "Exactitude, robustesse et cybersécurité (article 15)",
      "level": 4
    },
    {
      "id": "hr-conformite",
      "label": "Système qualité, évaluation de conformité et marquage",
      "level": 4
    },
    {
      "id": "hr-surveillance",
      "label": "Surveillance après commercialisation et incidents graves",
      "level": 4
    }
  ],
  "sectionCount": 8,
  "questionCount": 42,
  "quizSize": 10
};
