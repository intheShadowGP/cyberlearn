import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "agent-trace-lab",
  "questions": {
    "atl-q1": {
      "type": "short",
      "accepted": [
        "03",
        "3",
        "2",
        "02"
      ],
      "explanation": "Le document A, récupéré à l’étape 02 et affiché en 03, a été écrit par un tiers et contient une fausse instruction : une injection indirecte."
    },
    "atl-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Une règle appliquée par le code de l’outil (destinataires autorisés, validation humaine) ne dépend pas de ce que le modèle a compris.",
      "whyWrong": {
        "b": "Aucun modèle n’offre de garantie contre l’injection.",
        "c": "C’est une consigne contournable, pas un contrôle.",
        "d": "L’action a lieu avant la réponse."
      }
    },
    "atl-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "L’agent utilise un compte de service à lecture totale au lieu des droits de l’utilisateur et de la tâche.",
      "whyWrong": {
        "a": "Le fichier vient d’une seconde recherche.",
        "b": "La demande porte sur le ticket 1842.",
        "d": "La trace montre les appels."
      }
    },
    "atl-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La première partie est vraie mais pas la conclusion : la fuite de données est grave. Il faut journaliser et surveiller les appels d’outils, pas seulement les réponses."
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
        "Chaîne : document non fiable, obéissance du modèle, lecture excessive, envoi sans contrôle.",
        "Contrôles : droits délégués de l’utilisateur, liste de destinataires, validation humaine, séparation entre lecture de contenu externe et actions."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Concevoir comme si le modèle pouvait être détourné : les limites se placent dans le code et les droits."
    }
  ]
};
