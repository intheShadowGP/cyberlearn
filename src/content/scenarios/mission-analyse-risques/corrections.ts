import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mission-analyse-risques",
  "questions": {
    "misr-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Il décrit un impact redouté sur une valeur métier.",
      "whyWrong": {
        "a": "C’est un fait technique sans impact.",
        "b": "C’est une fonction du service.",
        "c": "C’est une contrainte de l’étude."
      }
    },
    "misr-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Un attaquant maître du compte peut détruire les données et les sauvegardes.",
      "whyWrong": {
        "b": "C’est attendu du service.",
        "c": "Cela concerne l’accès patient, pas la reprise.",
        "d": "Le recours à un prestataire n’est pas en soi le défaut."
      }
    },
    "misr-q3": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Attribution et second facteur réduisent vraisemblance et impact.",
      "whyWrong": {
        "d": "Sans effet sur le risque.",
        "a": "Cela étend l’exposition."
      }
    },
    "misr-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Des risques subsistent ; la direction les accepte ou demande un traitement complémentaire."
    },
    "misr-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Le contexte et les menaces évoluent.",
      "whyWrong": {
        "a": "Il serait trop tard pour prévenir.",
        "b": "Une analyse figée perd sa valeur.",
        "c": "Cette fréquence n’a pas de sens."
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
      "text": "Partir des impacts sur les personnes évite de traiter des menaces théoriques en oubliant le compte partagé ou la sauvegarde non testée."
    }
  ],
  "model": [
    {
      "t": "list",
      "items": [
        "Événements redoutés : divulgation d’un motif (grave) ; agenda indisponible une journée (significatif) ; perte définitive des rendez-vous (grave).",
        "Scénario A : vol du compte partagé, chiffrement des données et des sauvegardes, extorsion. Scénario B : lien SMS sans expiration lu par un proche.",
        "Mesures : comptes individuels avec MFA ; sauvegarde isolée et restauration testée ; lien à durée limitée avec vérification simple ; motif masqué dans les messages.",
        "Résiduel : hameçonnage d’un compte et téléphone partagé ; à accepter explicitement et à suivre."
      ]
    }
  ]
};
