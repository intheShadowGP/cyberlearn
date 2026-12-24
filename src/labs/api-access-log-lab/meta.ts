import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "api-access-log-lab",
  "title": "API de facturation : qui a lu quoi ?",
  "category": "web",
  "level": 3,
  "durationMin": 30,
  "module": "F",
  "offensive": false,
  "context": "Le service de facturation d’un éditeur fictif signale un export inhabituel. Vous disposez d’un extrait du journal de la passerelle et des règles prévues par le contrat de l’API.",
  "objective": "Distinguer les accès légitimes des défauts d’autorisation et mesurer ce qui a réellement fui.",
  "relatedCourses": [
    "f-securite-api"
  ],
  "steps": [
    "Lisez les règles du contrat.",
    "Comparez dans le journal l’organisation de l’appelant et celle du propriétaire.",
    "Répondez aux questions puis lisez le débriefing."
  ]
};
