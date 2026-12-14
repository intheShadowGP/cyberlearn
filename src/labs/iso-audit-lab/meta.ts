import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "iso-audit-lab",
  "title": "Mener un audit interne ISO 27001 : preuves, écarts et constats",
  "category": "grc",
  "level": 3,
  "durationMin": 45,
  "module": "M",
  "offensive": false,
  "context": "Vous auditez en interne le système de management de la sécurité de l’information d’une PME fictive. Le dossier contient dix éléments de preuve, dont deux sans rapport. Vous sélectionnez les preuves, classez chaque zone et rédigez vous-même les constats : le barème évalue la rigueur, pas la longueur.",
  "objective": "Relier une exigence, une preuve vérifiable et un écart, classer sa gravité et proposer une action corrective, sans inventer d’écart là où la situation est conforme.",
  "relatedCourses": [
    "m-audit-interne-iso27001"
  ],
  "steps": [
    "Lisez le dossier de preuves et repérez les éléments pertinents pour chaque zone.",
    "Classez chaque zone, puis rédigez le constat structuré : critère, preuve, écart, risque, cause, action.",
    "Laissez vides les champs d’une zone conforme.",
    "Évaluez-vous, comparez avec le constat modèle, puis répondez aux questions."
  ]
};
