import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "s-rgpd-pratique",
  "module": "S",
  "topics": [
    "S-bases-legales-du-traitement",
    "S-droits-des-personnes",
    "S-registre-des-traitements",
    "S-analyse-d-impact-aipd",
    "S-sous-traitance-et-responsabilites",
    "S-transferts-de-donnees-hors-union",
    "S-violation-de-donnees-personnelles"
  ],
  "title": "Le RGPD en pratique : bases légales, droits, registre, AIPD et violations",
  "level": 2,
  "durationMin": 120,
  "summary": "Appliquer le RGPD au quotidien : choisir une base légale, répondre aux droits des personnes, tenir un registre, décider d’une analyse d’impact, encadrer les sous-traitants et les transferts hors Union, et gérer une violation de données de la détection à la notification.",
  "objectives": [
    "Qualifier les rôles (responsable de traitement, sous-traitant, responsables conjoints) et choisir une base légale adaptée.",
    "Traiter une demande d’exercice de droits dans le délai prévu.",
    "Tenir un registre des traitements exploitable et savoir quand une analyse d’impact est nécessaire.",
    "Encadrer un sous-traitant par un contrat et vérifier le mécanisme d’un transfert hors Union.",
    "Conduire la gestion d’une violation de données : évaluation du risque, notification, communication, documentation.",
    "Relier les mesures techniques de sécurité aux exigences du règlement (articles 25 et 32)."
  ],
  "prerequisites": [
    "s-cadre-juridique-numerique"
  ],
  "prerequisiteKnowledge": [
    "Notions de base du cours « Droit du numérique »",
    "Connaissance générale d’un système d’information"
  ],
  "skills": [
    {
      "id": "rg-roles",
      "label": "Qualification des rôles (responsable, sous-traitant, coresponsables)",
      "level": 2
    },
    {
      "id": "rg-bases",
      "label": "Choix et documentation d’une base légale",
      "level": 2
    },
    {
      "id": "rg-droits",
      "label": "Traitement des demandes d’exercice de droits",
      "level": 2
    },
    {
      "id": "rg-registre",
      "label": "Registre des traitements et analyse d’impact",
      "level": 2
    },
    {
      "id": "rg-transferts",
      "label": "Sous-traitance et transferts hors Union",
      "level": 2
    },
    {
      "id": "rg-violations",
      "label": "Gestion et notification d’une violation de données",
      "level": 2
    }
  ],
  "sectionCount": 9,
  "questionCount": 40,
  "quizSize": 10
};
