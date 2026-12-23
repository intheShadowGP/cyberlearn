import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "upload-review-lab",
  "title": "Revue d’une fonction d’envoi de photo",
  "category": "web",
  "level": 3,
  "durationMin": 25,
  "module": "F",
  "offensive": false,
  "context": "Une application permet d’envoyer une photo de profil. Vous relisez le code (pseudo-code) et la configuration avant mise en production. Aucune requête n’est envoyée à un serveur.",
  "objective": "Trouver les contrôles contournables et proposer une conception sûre.",
  "relatedCourses": [
    "f-televersement-fichiers",
    "f-xxe-rfi-clickjacking-race"
  ],
  "steps": [
    "Listez ce qui vient du client.",
    "Suivez le chemin du fichier jusqu’à son affichage.",
    "Examinez le traitement XML des images vectorielles."
  ]
};
