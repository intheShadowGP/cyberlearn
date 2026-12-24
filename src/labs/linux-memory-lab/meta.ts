import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "linux-memory-lab",
  "title": "Un processus sans fichier sur un serveur Linux",
  "category": "forensic",
  "level": 3,
  "durationMin": 35,
  "module": "J",
  "offensive": false,
  "context": "Un serveur web fictif consomme anormalement du processeur. Avant tout redémarrage, un collègue a acquis la mémoire puis relevé des sorties d’analyse, reproduites ici sous une forme simplifiée.",
  "objective": "Reconnaître les indices d’un processus malveillant en mémoire et ordonner les gestes qui préservent les preuves.",
  "relatedCourses": [
    "j-memoire-artefacts-linux"
  ],
  "steps": [
    "Comparez la liste des processus et leurs parents.",
    "Rapprochez exécutables, connexions et persistance.",
    "Répondez aux questions puis lisez le débriefing."
  ]
};
