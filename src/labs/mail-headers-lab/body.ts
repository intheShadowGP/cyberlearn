import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "mail-headers-lab",
  "hints": [
    "SPF porte sur le domaine de l’enveloppe, pas nécessairement sur celui que vous voyez.",
    "DMARC exige que le domaine validé soit aligné avec celui de l’en-tête From."
  ],
  "questions": [
    {
      "id": "mhl-q1",
      "type": "single",
      "difficulty": 1,
      "skills": [
        "i-phish-headers"
      ],
      "prompt": "Pourquoi spf=pass ne rassure-t-il pas ?",
      "options": [
        {
          "id": "a",
          "text": "Il ne s’applique qu’aux pièces jointes reçues"
        },
        {
          "id": "b",
          "text": "Il prouve que la direction a bien envoyé le message"
        },
        {
          "id": "c",
          "text": "Il valide le domaine d’enveloppe, différent de l’adresse affichée"
        },
        {
          "id": "d",
          "text": "Il certifie que le contenu du message a été modifié"
        }
      ]
    },
    {
      "id": "mhl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "i-phish-examine"
      ],
      "prompt": "Pourquoi le message a-t-il été livré malgré dmarc=fail ?",
      "options": [
        {
          "id": "a",
          "text": "SPF en succès annule obligatoirement DMARC"
        },
        {
          "id": "b",
          "text": "La signature DKIM était valide et l’emporte"
        },
        {
          "id": "c",
          "text": "La politique DMARC publiée est « none »"
        },
        {
          "id": "d",
          "text": "Le destinataire avait ajouté l’expéditeur à ses contacts"
        }
      ]
    },
    {
      "id": "mhl-q3",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "i-phish-scope"
      ],
      "prompt": "Quelle boîte a répondu à l’attaquant ? (adresse)",
      "placeholder": "adresse"
    },
    {
      "id": "mhl-q4",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "i-phish-respond"
      ],
      "prompt": "Quelles actions immédiates sont pertinentes ?",
      "options": [
        {
          "id": "a",
          "text": "Répondre à l’attaquant pour le prévenir d’une enquête"
        },
        {
          "id": "b",
          "text": "Appeler les achats et bloquer tout virement en cours"
        },
        {
          "id": "c",
          "text": "Retirer le message des boîtes et bloquer l’adresse de réponse"
        },
        {
          "id": "d",
          "text": "Supprimer les journaux liés au message signalé"
        }
      ]
    }
  ]
};
