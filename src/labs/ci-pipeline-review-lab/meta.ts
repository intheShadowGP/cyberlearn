import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "ci-pipeline-review-lab",
  "title": "Revue d’un flux d’intégration continue",
  "category": "cloud",
  "level": 3,
  "durationMin": 30,
  "module": "L",
  "offensive": false,
  "context": "Le dépôt public d’un projet fictif utilise un flux d’intégration pour tester les contributions externes et publier les versions. On vous demande une revue avant d’accepter de nouveaux contributeurs.",
  "objective": "Repérer l’exécution de code non fiable avec des secrets, l’injection et les dépendances non figées.",
  "relatedCourses": [
    "l-devsecops-pipeline"
  ],
  "steps": [
    "Identifiez qui peut déclencher le flux.",
    "Suivez les secrets et les droits du jeton.",
    "Répondez aux questions puis lisez le débriefing."
  ]
};
