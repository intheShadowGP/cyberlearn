import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "access-review-lab",
  "title": "Revue d’accès trimestrielle",
  "category": "systeme",
  "level": 2,
  "durationMin": 25,
  "module": "O",
  "offensive": false,
  "context": "Le responsable financier doit certifier les accès à son application. Vous préparez la revue à partir de l’extraction des comptes et du fichier des ressources humaines.",
  "objective": "Détecter les comptes orphelins, les droits cumulés et les accès à privilèges mal gérés.",
  "relatedCourses": [
    "o-cycle-vie-acces",
    "o-comptes-privileges-pam",
    "o-acces-pratique"
  ],
  "steps": [
    "Rapprochez chaque compte d’une personne présente.",
    "Cherchez les rôles incompatibles.",
    "Examinez les comptes à privilèges et génériques."
  ]
};
