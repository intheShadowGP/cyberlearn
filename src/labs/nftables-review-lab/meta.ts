import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "nftables-review-lab",
  "title": "Lire un jeu de règles nftables",
  "category": "linux",
  "level": 2,
  "durationMin": 25,
  "module": "C",
  "offensive": false,
  "context": "Un serveur web doit accepter HTTPS de partout et SSH depuis le seul réseau d’administration 10.0.99.0/24. Le collègue qui a écrit le jeu de règles signale que « SSH marche de partout ».",
  "objective": "Évaluer les règles dans l’ordre et prévoir le sort de paquets précis.",
  "relatedCourses": [
    "c-linux-reseau-nftables"
  ],
  "steps": [
    "Lisez la politique par défaut de la chaîne.",
    "Évaluez les règles de haut en bas pour chaque paquet d’essai.",
    "Proposez la correction minimale."
  ]
};
