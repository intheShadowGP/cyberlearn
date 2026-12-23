import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "report-review-lab",
  "questions": {
    "rrl-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "Il nomme la faiblesse, l’objet touché et la condition : le lecteur sait quoi corriger.",
      "whyWrong": {
        "a": "Trop vague pour être attribué.",
        "b": "Aucune information sur la faiblesse.",
        "d": "Référence interne sans sens pour le client."
      }
    },
    "rrl-q2": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "Les données personnelles et bancaires sont masquées, et la démonstration indique les étapes avec des comptes de test pour être rejouée.",
      "whyWrong": {
        "b": "Collecte inutile de données personnelles.",
        "c": "Le constat ne serait plus reproductible."
      }
    },
    "rrl-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Le contrôle d’appartenance côté serveur traite la cause, et le test négatif permet de vérifier la correction.",
      "whyWrong": {
        "b": "Aucune action précise.",
        "c": "La requête directe reste possible.",
        "d": "Deviner devient plus dur mais l’autorisation manque toujours."
      }
    },
    "rrl-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Ici un compte ordinaire suffit et des données bancaires sont lisibles : une gravité élevée se défend, à condition de l’expliquer et de vérifier la remédiation."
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
        "Titre précis, étapes rejouables, preuve minimisée.",
        "Impact formulé : un utilisateur authentifié lit les factures d’autrui, dont des données bancaires.",
        "Correction et critère de clôture."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Un bon constat permet de décider, corriger et vérifier."
    }
  ]
};
