import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "network-outage-lab",
  "title": "Le deuxième étage n’atteint plus l’intranet",
  "category": "reseau",
  "level": 2,
  "durationMin": 30,
  "module": "B",
  "offensive": false,
  "context": "Depuis une intervention de la veille au soir, les postes du deuxième étage d’une société fictive n’ouvrent plus l’intranet. Le premier étage fonctionne. Un technicien a relevé les informations ci-jointes.",
  "objective": "Comparer un poste sain et un poste en défaut pour désigner la cause et vérifier la correction.",
  "relatedCourses": [
    "b-diagnostic-reseau"
  ],
  "steps": [
    "Listez ce qui fonctionne depuis le poste en défaut.",
    "Comparez les deux configurations.",
    "Répondez aux questions puis lisez le débriefing."
  ]
};
