import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "service-journal-lab",
  "title": "Un service qui redémarre sans cesse",
  "category": "linux",
  "level": 3,
  "durationMin": 25,
  "module": "C",
  "offensive": false,
  "context": "Après une mise à jour, le service de collecte « collecteur » redémarre en boucle. Vous disposez de son unité systemd et d’un extrait du journal.",
  "objective": "Trouver la cause dans le journal et corriger sans affaiblir le confinement.",
  "relatedCourses": [
    "c-systemd-journaux-confinement",
    "c-shell-paquets-automatisation"
  ],
  "steps": [
    "Lisez l’unité : utilisateur, commande, protections.",
    "Repérez la première erreur du cycle dans le journal.",
    "Choisissez la correction la plus étroite."
  ]
};
