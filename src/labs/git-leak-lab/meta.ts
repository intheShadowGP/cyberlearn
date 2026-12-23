import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "git-leak-lab",
  "title": "Un secret dans l’historique Git",
  "category": "prog",
  "level": 1,
  "durationMin": 20,
  "module": "G",
  "offensive": false,
  "context": "Un jeton d’accès à une API a été validé dans un dépôt, puis « supprimé » par un second commit. Le dépôt a été poussé sur le serveur partagé. Le jeton affiché est factice.",
  "objective": "Comprendre pourquoi la suppression ne suffit pas et ordonner la remédiation.",
  "relatedCourses": [
    "g-git-securite"
  ],
  "steps": [
    "Lisez l’historique des commits.",
    "Retrouvez la version qui contient le jeton.",
    "Classez les actions correctives."
  ]
};
