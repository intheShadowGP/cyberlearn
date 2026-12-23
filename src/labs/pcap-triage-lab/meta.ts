import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "pcap-triage-lab",
  "title": "Trois pannes dans une capture",
  "category": "reseau",
  "level": 2,
  "durationMin": 25,
  "module": "B",
  "offensive": false,
  "context": "Le support signale que le poste 10.0.20.15 « n’a plus accès à rien ». Une capture de trente secondes a été prise sur le port du poste, avec la résolution de noms désactivée.",
  "objective": "Qualifier séparément chaque échec (nom, filtrage, service fermé) au lieu de conclure à une panne unique.",
  "relatedCourses": [
    "b-analyse-paquets",
    "b-securite-dns-dnssec"
  ],
  "steps": [
    "Repérez les requêtes DNS et leurs réponses.",
    "Suivez chaque tentative de connexion TCP jusqu’à sa réponse, ou à son absence.",
    "Vérifiez ce qui, au contraire, fonctionne."
  ]
};
