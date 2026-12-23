import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "i-siem-correlation",
  "module": "I",
  "topics": [
    "I-siem",
    "I-correlation",
    "I-analyse-des-logs",
    "I-alerting"
  ],
  "title": "SIEM : collecter, normaliser et corréler les journaux",
  "level": 2,
  "durationMin": 75,
  "summary": "Choisir les sources, fiabiliser l’horodatage, normaliser les champs, écrire des corrélations utiles et garder des alertes que l’équipe peut réellement traiter.",
  "objectives": [
    "Choisir les sources de journaux à partir des menaces à détecter.",
    "Comprendre la chaîne collecte, analyse, normalisation et stockage.",
    "Fiabiliser l’heure et vérifier qu’aucune source ne s’est tue.",
    "Écrire des règles de seuil et de corrélation.",
    "Réduire le bruit sans masquer les incidents."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Notions de journaux système et de réseau"
  ],
  "skills": [
    {
      "id": "i-siem-sources",
      "label": "Choix des sources",
      "level": 2
    },
    {
      "id": "i-siem-pipeline",
      "label": "Collecte et normalisation",
      "level": 2
    },
    {
      "id": "i-siem-health",
      "label": "Heure et santé de la collecte",
      "level": 2
    },
    {
      "id": "i-siem-rules",
      "label": "Règles et corrélation",
      "level": 2
    },
    {
      "id": "i-siem-noise",
      "label": "Qualité des alertes",
      "level": 2
    }
  ],
  "sectionCount": 11,
  "questionCount": 42,
  "quizSize": 10
};
