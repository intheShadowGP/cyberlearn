import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "routing-incident-lab",
  "title": "Une adjacence tombée et un préfixe détourné",
  "category": "reseau",
  "level": 3,
  "durationMin": 35,
  "module": "B",
  "offensive": false,
  "context": "L’opérateur d’un réseau fictif constate deux anomalies le même matin : un voisin OSPF ne remonte plus, et une partie d’Internet envoie le trafic de son bloc vers un autre système autonome. Numéros d’AS et préfixes sont réservés à la documentation.",
  "objective": "Diagnostiquer l’adjacence, reconnaître un détournement par préfixe plus précis et choisir les protections adaptées.",
  "relatedCourses": [
    "b-routage-dynamique-ospf-bgp"
  ],
  "steps": [
    "Comparez les paramètres des deux interfaces OSPF.",
    "Lisez la table BGP vue depuis un collecteur.",
    "Répondez aux questions puis lisez le débriefing."
  ]
};
