import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "mail-headers-lab",
  "title": "Un signalement : lire les en-têtes",
  "category": "soc",
  "level": 1,
  "durationMin": 20,
  "module": "I",
  "offensive": false,
  "context": "Un collaborateur signale un message « de la direction » demandant un virement urgent. Vous avez ses en-têtes, ajoutés par votre serveur de messagerie, et la liste des destinataires trouvés dans les journaux. Les domaines sont fictifs.",
  "objective": "Qualifier l’expéditeur réel, mesurer la portée et lancer les bonnes actions.",
  "relatedCourses": [
    "i-reponse-hameconnage",
    "b-messagerie-spf-dkim-dmarc"
  ],
  "steps": [
    "Comparez l’adresse affichée, l’enveloppe et l’adresse de réponse.",
    "Lisez les résultats SPF, DKIM et DMARC.",
    "Cherchez qui d’autre a reçu le message et qui a répondu."
  ]
};
