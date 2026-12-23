import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "safe-errors-lab",
  "title": "Erreurs bavardes et contrôle qui cède",
  "category": "prog",
  "level": 3,
  "durationMin": 20,
  "module": "G",
  "offensive": false,
  "context": "Un service d’autorisation a laissé passer des requêtes pendant une panne de l’annuaire. Vous avez le pseudo-code, une réponse renvoyée au client et un extrait de journal. Les valeurs sont factices.",
  "objective": "Faire échouer en sécurité et journaliser sans exposer de secret.",
  "relatedCourses": [
    "g-erreurs-journalisation-sures"
  ],
  "steps": [
    "Lisez le bloc de gestion d’exception.",
    "Cherchez ce que le client apprend.",
    "Vérifiez le contenu du journal."
  ]
};
