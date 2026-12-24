import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mission-audit-acces",
  "questions": {
    "misa-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Il est chiffré, rattaché au critère et limité à l’échantillon.",
      "whyWrong": {
        "a": "C’est un jugement sur des personnes.",
        "b": "L’échantillon ne permet pas de généraliser.",
        "c": "Aucune preuve ne le montre."
      }
    },
    "misa-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Un accès réussi après le départ peut être une compromission en cours.",
      "whyWrong": {
        "b": "Le délai laisserait l’accès ouvert.",
        "c": "L’accès reste actif pendant ce temps.",
        "d": "L’intention n’est pas requise pour agir."
      }
    },
    "misa-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Sans preuve, la réalisation n’est pas démontrée."
    },
    "misa-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Elle agit sur le mécanisme qui a failli, et se vérifie.",
      "whyWrong": {
        "d": "Un rappel ne change pas le mécanisme.",
        "a": "C’est une correction, pas une action sur la cause.",
        "b": "La forme n’est pas en cause."
      }
    },
    "misa-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "La direction décide à partir d’écarts, d’impacts et d’options.",
      "whyWrong": {
        "a": "Ils restent en annexe et à accès restreint.",
        "b": "L’audit n’évalue pas les personnes.",
        "c": "Un échantillon ne garantit pas cela."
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
      "text": "Un constat tient s’il relie un critère, une preuve et un écart. L’audit n’attend pas pour signaler un risque actif."
    }
  ],
  "model": [
    {
      "t": "list",
      "items": [
        "Constat 1 : P2 et P3 non désactivés à la date du départ (critère PR-07), soit deux sur quatre.",
        "Constat 2 : connexion VPN réussie de p3 le 2 novembre ; incident à qualifier immédiatement.",
        "Constat 3 : revue du troisième trimestre non démontrée.",
        "Actions : désactiver p3 (aujourd’hui, DSI) ; lier la désactivation au processus RH (un mois, DSI et RH, preuve : essai tracé) ; planifier et signer la revue (responsable, preuve : document signé)."
      ]
    }
  ]
};
