import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "windows-triage-lab",
  "title": "Chronologie d’un poste Windows",
  "category": "forensic",
  "level": 3,
  "durationMin": 30,
  "module": "J",
  "offensive": false,
  "context": "Un poste a été isolé après une alerte antivirus. Vous disposez d’extraits d’artefacts déjà exportés, avec des horodatages en UTC. Les noms sont fictifs.",
  "objective": "Établir ce qui est prouvé, ce qui est probable et ce qui manque.",
  "relatedCourses": [
    "j-forensique-windows"
  ],
  "steps": [
    "Classez les artefacts par heure.",
    "Distinguez présence d’un fichier et exécution.",
    "Formulez la conclusion avec ses limites."
  ]
};
