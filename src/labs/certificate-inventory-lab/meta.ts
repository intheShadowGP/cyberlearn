import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "certificate-inventory-lab",
  "title": "Inventaire de certificats : quoi traiter d’abord ?",
  "category": "crypto",
  "level": 2,
  "durationMin": 25,
  "module": "E",
  "offensive": false,
  "context": "Nous sommes le 1er juin 2026. Un relevé liste les certificats trouvés sur les services de l’entreprise. Vous avez une heure pour désigner les urgences.",
  "objective": "Prioriser selon l’échéance, l’usage et la clé, et distinguer expiration et révocation.",
  "relatedCourses": [
    "e-certificats-exploitation",
    "d-windows-server-pki-durcissement"
  ],
  "steps": [
    "Repérez les certificats expirés ou proches de l’échéance.",
    "Vérifiez noms, émetteur et renouvellement.",
    "Traitez l’incident de clé signalé."
  ]
};
