import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "siem-tuning-lab",
  "title": "Régler une corrélation sans noyer les analystes",
  "category": "soc",
  "level": 2,
  "durationMin": 30,
  "module": "I",
  "offensive": false,
  "context": "Une règle « 5 échecs de connexion en 10 minutes pour un même compte » produit 40 alertes par jour. Vous disposez d’une journée d’événements agrégés et de l’issue réelle de chaque cas.",
  "objective": "Calculer la précision d’une règle et proposer un changement qui ne fait pas disparaître la vraie attaque.",
  "relatedCourses": [
    "i-siem-correlation",
    "i-detection-avancee"
  ],
  "steps": [
    "Comptez les cas signalés par la règle actuelle.",
    "Identifiez l’origine des faux positifs.",
    "Essayez mentalement deux nouvelles conditions."
  ]
};
