import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "powershell-logging-lab",
  "title": "Lire les blocs de script PowerShell",
  "category": "windows",
  "level": 2,
  "durationMin": 25,
  "module": "D",
  "offensive": false,
  "context": "La journalisation des blocs de script (événement 4104) est activée sur le poste d’une comptable. Une alerte signale une exécution inhabituelle à 22:41. Les commandes sont tronquées et les domaines sont fictifs.",
  "objective": "Distinguer un script d’administration légitime d’une chaîne téléchargement, exécution, persistance.",
  "relatedCourses": [
    "d-powershell-defense"
  ],
  "steps": [
    "Classez les blocs par compte et par heure.",
    "Décrivez ce que fait chaque bloc sans l’exécuter.",
    "Décidez de la première action."
  ]
};
