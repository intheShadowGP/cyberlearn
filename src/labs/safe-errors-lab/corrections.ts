import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "safe-errors-lab",
  "questions": {
    "sel-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "La variable vaut vrai au départ et l’exception est avalée : en cas d’échec, la décision reste favorable. La valeur par défaut doit être le refus.",
      "whyWrong": {
        "a": "Arrêté, il ne renvoie rien : une exception est levée.",
        "b": "Le niveau de journal n’influe pas.",
        "d": "Le code HTTP ne prend pas la décision."
      }
    },
    "sel-q2": {
      "type": "multi",
      "correct": [
        "b",
        "d"
      ],
      "explanation": "Le mot de passe ne se journalise jamais, et les détails d’infrastructure ne se renvoient pas au client : un identifiant de corrélation suffit.",
      "whyWrong": {
        "a": "Il est utile à l’audit.",
        "c": "Il est indispensable."
      }
    },
    "sel-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Sans neutralisation des caractères de contrôle, une saisie peut injecter une ligne. Des journaux structurés évitent cette confusion."
    },
    "sel-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "Un délai maximal et un nombre borné de tentatives libèrent les ressources ; la demande est refusée et signalée.",
      "whyWrong": {
        "a": "Les connexions s’accumulent et le service tombe.",
        "c": "C’est la faille observée.",
        "d": "On aggrave la panne."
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
        "allowed = false par défaut ; toute exception refuse.",
        "Réponse générique avec identifiant de corrélation.",
        "Journal structuré, sans secret, entrées neutralisées."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Tester la panne : un contrôle n’est sûr que si son échec a été vérifié."
    }
  ]
};
