import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "s-rgpd-ia-donnees",
  "module": "S",
  "topics": [
    "S-donnees-d-entrainement-et-rgpd",
    "S-bases-legales-du-traitement",
    "S-analyse-d-impact-aipd",
    "S-droits-des-personnes",
    "S-sous-traitance-et-responsabilites"
  ],
  "title": "RGPD et intelligence artificielle : données d’entraînement, prompts, AIPD et décisions automatisées",
  "level": 3,
  "durationMin": 130,
  "summary": "Appliquer le RGPD à un projet d’IA : cartographier les traitements de la constitution du jeu de données à l’inférence, qualifier les rôles, choisir et documenter une base légale par phase, encadrer les données personnelles dans les prompts, réaliser une analyse d’impact, répondre aux droits des personnes et articuler le RGPD avec l’AI Act.",
  "objectives": [
    "Cartographier les traitements de données personnelles d’un projet d’IA, phase par phase.",
    "Qualifier le rôle des acteurs (responsable, sous-traitant, responsables conjoints) autour d’un modèle.",
    "Choisir et documenter une base légale et une finalité pour l’entraînement et pour l’usage.",
    "Encadrer les données personnelles saisies dans les prompts et les journaux.",
    "Conduire une analyse d’impact simplifiée adaptée à un système d’IA.",
    "Répondre aux droits des personnes, y compris face à un modèle entraîné et à une décision automatisée, et articuler avec l’AI Act."
  ],
  "prerequisites": [
    "s-rgpd-pratique"
  ],
  "prerequisiteKnowledge": [
    "Cours « Le RGPD en pratique »",
    "Notions de fonctionnement d’un modèle d’IA (cours Q d’initiation)"
  ],
  "skills": [
    {
      "id": "ri-carto",
      "label": "Cartographie des traitements d’un projet d’IA",
      "level": 3
    },
    {
      "id": "ri-roles",
      "label": "Rôles autour d’un modèle d’IA",
      "level": 3
    },
    {
      "id": "ri-base",
      "label": "Bases légales, finalité et intérêt légitime pour l’IA",
      "level": 3
    },
    {
      "id": "ri-prompts",
      "label": "Données personnelles dans les prompts et les journaux",
      "level": 3
    },
    {
      "id": "ri-aipd",
      "label": "Analyse d’impact d’un système d’IA",
      "level": 3
    },
    {
      "id": "ri-droits",
      "label": "Droits des personnes et décisions automatisées",
      "level": 3
    },
    {
      "id": "ri-articulation",
      "label": "Sécurité, transferts et articulation avec l’AI Act",
      "level": 3
    }
  ],
  "sectionCount": 7,
  "questionCount": 42,
  "quizSize": 10
};
