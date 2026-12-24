import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mission-diagnostic-reseau",
  "questions": {
    "misd-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Le journal montre le rejet par la règle par défaut, après la mise à jour de 6 h.",
      "whyWrong": {
        "a": "Le port 443 de la même adresse répond.",
        "b": "La connexion au port 443 traverse la passerelle.",
        "c": "La connexion TCP n’aboutit pas : TLS n’est pas atteint."
      }
    },
    "misd-q2": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le contrat indique le port 8443 : le port 443 ne dit rien de ce service."
    },
    "misd-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Elle ouvre exactement le flux nécessaire.",
      "whyWrong": {
        "c": "C’est l’inverse de l’objectif du changement.",
        "d": "La source et les ports sont trop larges.",
        "a": "La protection disparaîtrait pour tous les flux."
      }
    },
    "misd-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "On teste le flux corrigé puis le symptôme d’origine.",
      "whyWrong": {
        "d": "La passerelle n’a jamais été en cause.",
        "a": "Le défaut pourrait persister sans que vous le sachiez.",
        "b": "Aucun résultat n’est établi."
      }
    },
    "misd-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Le changement ignorait un flux documenté au contrat.",
      "whyWrong": {
        "a": "Cela empêcherait aussi les corrections.",
        "b": "On perdrait une protection utile.",
        "c": "Le prestataire n’est pas en cause."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "Enseignements"
    },
    {
      "t": "p",
      "text": "Un filtrage sortant est une bonne mesure, à condition de partir des flux réellement nécessaires et de prévoir un test après changement."
    }
  ],
  "model": [
    {
      "t": "list",
      "items": [
        "Symptôme : depuis le matin, la caisse 10.30.4.20 n’atteint pas le paiement ; le web fonctionne.",
        "Preuves : DNS correct, 443 joignable, 8443 refusé ; rejets `default-deny` depuis 8 h 12 ; CHG-481 limite la sortie à 443 et 53.",
        "Changement : autoriser 10.30.4.0/24, caisses seulement, vers 203.0.113.50 TCP 8443 ; retour arrière par suppression de la règle.",
        "Prévention : inventaire des flux par équipement et paiement d’essai après tout changement."
      ]
    }
  ]
};
