import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "mail-headers-lab",
  "questions": {
    "mhl-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "SPF a validé le domaine d’enveloppe mailer-7.invalid, choisi par l’expéditeur. L’utilisateur voit corp.example, et DMARC échoue faute d’alignement.",
      "whyWrong": {
        "a": "SPF concerne le serveur émetteur.",
        "b": "DMARC en échec indique le contraire.",
        "d": "SPF ne porte pas sur le contenu."
      }
    },
    "mhl-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "La politique publiée est p=none : elle demande des rapports sans demander de mise en quarantaine ni de rejet.",
      "whyWrong": {
        "a": "Sans alignement, SPF ne satisfait pas DMARC.",
        "b": "Il n’y a pas de signature (dkim=none).",
        "d": "Rien ne l’indique."
      }
    },
    "mhl-q3": {
      "type": "short",
      "accepted": [
        "achats@corp.example",
        "achats"
      ],
      "explanation": "Le journal montre un envoi d’achats vers l’adresse de réponse de l’attaquant à 15:05 : c’est la priorité, avec les informations ou paiements éventuellement transmis."
    },
    "mhl-q4": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Contacter les achats et la banque si un paiement est engagé, puis retirer le message des boîtes et bloquer l’adresse de réponse.",
      "whyWrong": {
        "a": "On confirme que l’adresse est lue et on l’alerte.",
        "d": "Ils sont nécessaires à l’enquête."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "Ce qu’il fallait voir"
    },
    {
      "t": "list",
      "items": [
        "Usurpation de l’adresse affichée, réponse détournée vers une messagerie tierce.",
        "Portée : trois destinataires, une réponse.",
        "Faiblesse : DMARC en p=none ; viser quarantine puis reject après analyse des rapports."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Remercier la personne qui signale, et traiter d’abord ceux qui ont déjà agi."
    }
  ]
};
