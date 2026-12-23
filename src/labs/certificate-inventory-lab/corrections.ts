import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "certificate-inventory-lab",
  "questions": {
    "cil-q1": {
      "type": "short",
      "accepted": [
        "5"
      ],
      "explanation": "Le certificat 5 finit le 28 mai 2026, quatre jours avant la date du relevé : les liaisons LDAPS peuvent déjà échouer."
    },
    "cil-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "La clé a pu être copiée : il faut demander la révocation, générer une nouvelle clé et installer un nouveau certificat, sans attendre novembre.",
      "whyWrong": {
        "b": "On ignore si la clé a été copiée.",
        "c": "La clé reste utilisable pour usurper le service.",
        "d": "La clé exposée reste la même."
      }
    },
    "cil-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Le SAN ne contient que srv-web01 : le nom demandé ne correspond pas, même si l’émetteur est reconnu et la date valide.",
      "whyWrong": {
        "b": "Le mode de renouvellement n’influe pas sur la validation.",
        "c": "Elle l’est si elle est déployée dans les magasins de confiance.",
        "d": "Il est valable jusqu’en 2027."
      }
    },
    "cil-q4": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "L’automatisation supprime l’oubli, et une alerte fondée sur le certificat réellement présenté détecte les renouvellements non déployés.",
      "whyWrong": {
        "c": "Les autorités publiques ne le permettent pas et l’exposition s’allonge.",
        "d": "Une fuite toucherait tout."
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
        "Ordre : 5 (panne en cours), 4 (compromission), 1 (trois jours), 3 (nom).",
        "Le 2 est géré par ACME mais doit rester surveillé."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Un inventaire avec propriétaire, échéance et mode de renouvellement évite l’urgence."
    }
  ]
};
