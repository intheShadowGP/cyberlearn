import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "k8s-cluster-policy-lab",
  "title": "Durcir un cluster Kubernetes : RBAC, réseau et Pod Security",
  "category": "cloud",
  "level": 4,
  "durationMin": 40,
  "module": "L",
  "offensive": false,
  "context": "Une application web en trois pods (web, api, db) tourne dans l’espace de noms shop. Un test de sécurité a montré que le pod web peut être compromis par une faille applicative. Vous devez configurer les droits RBAC, la NetworkPolicy et le profil Pod Security pour que l’attaquant ne puisse pas rebondir, sans casser l’application.",
  "objective": "Configurer et justifier des défenses en profondeur (RBAC, réseau, admission) face à des scénarios d’attaque, tout en préservant les flux et droits nécessaires.",
  "relatedCourses": [
    "l-kubernetes-cluster-avance",
    "l-conteneurs-kubernetes",
    "l-devsecops-pipeline"
  ],
  "steps": [
    "Lisez l’architecture et les besoins de chaque pod.",
    "Réglez les droits RBAC, la NetworkPolicy et le profil Pod Security.",
    "Lancez l’évaluation : lisez pour chaque attaque pourquoi elle passe ou non.",
    "Itérez jusqu’à bloquer toutes les attaques sans casser l’application, puis répondez aux questions."
  ]
};
