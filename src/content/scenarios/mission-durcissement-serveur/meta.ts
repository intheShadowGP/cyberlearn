import type { ScenarioMeta } from '../../scenarios';

export const meta: ScenarioMeta = {
  "id": "mission-durcissement-serveur",
  "title": "Mission — Sécuriser un serveur Linux avant mise en ligne",
  "level": 3,
  "durationMin": 50,
  "module": "C",
  "context": "Une association fictive veut exposer son site sur un serveur Linux installé par un bénévole. Vous le relisez avant ouverture.",
  "objective": "Identifier les écarts, les corriger dans un ordre sûr et prouver le résultat.",
  "relatedCourses": [
    "c-linux-permissions",
    "c-linux-reseau-nftables"
  ],
  "steps": [
    "Lisez les ressources et les contraintes.",
    "Rédigez votre livrable avant de regarder l’exemple.",
    "Auto-évaluez-le avec la grille, puis répondez aux questions de vérification."
  ],
  "questionCount": 5,
  "mission": true
};
