import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "switching-review-lab",
  "title": "Revue d’un commutateur d’accès",
  "category": "reseau",
  "level": 2,
  "durationMin": 25,
  "module": "B",
  "offensive": false,
  "context": "Avant la mise en service d’un étage de bureaux, vous relisez la configuration d’un commutateur d’accès et sa table d’adresses MAC. La syntaxe est celle, simplifiée, d’un commutateur de type Cisco IOS.",
  "objective": "Repérer les réglages qui ouvrent une porte en couche 2 et proposer la correction de chacun.",
  "relatedCourses": [
    "b-commutation-vlan-ipv6"
  ],
  "steps": [
    "Lisez chaque interface et déduisez son rôle.",
    "Cherchez les ports qui peuvent négocier un trunk ou accepter un commutateur.",
    "Croisez avec la table MAC."
  ]
};
