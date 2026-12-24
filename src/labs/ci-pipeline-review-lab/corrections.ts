import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "ci-pipeline-review-lab",
  "questions": {
    "cipl-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Le code de la contribution est extrait puis exécuté par `npm install` et `npm test`, avec secret et droits d’écriture.",
      "whyWrong": {
        "a": "Une machine interne serait ici plus risquée.",
        "b": "C’est l’ordre normal.",
        "c": "Le déclenchement répété n’est pas le problème en soi."
      }
    },
    "cipl-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "L’expression est remplacée dans le script avant son exécution par le shell : le texte devient du code.",
      "whyWrong": {
        "b": "L’injection pourrait y mener grâce aux droits, mais ce n’est pas ce que fait le titre seul.",
        "c": "Le chiffrement au repos n’est pas en cause.",
        "d": "Rien dans l’étape ne renomme le dépôt."
      }
    },
    "cipl-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Une branche change sans prévenir : on fige une action par l’empreinte complète du commit relu."
    },
    "cipl-q4": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "Séparer le test du code non fiable de la publication, et réduire les droits.",
      "whyWrong": {
        "a": "Le code exécuté lit les variables quel que soit leur nom.",
        "b": "Un commentaire ne contraint rien."
      }
    },
    "cipl-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Il faut considérer le secret et le jeton comme compromis, révoquer, puis contrôler ce qui a pu être publié.",
      "whyWrong": {
        "a": "Le secret a peut-être déjà fui.",
        "b": "C’est effacer la preuve.",
        "c": "Sans effet sur la compromission."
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
        "`pull_request_target` combiné à l’extraction du code de la contribution.",
        "Droits `write-all` et secret de publication exposés.",
        "Injection par le titre et action tierce non figée."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Corrections",
      "text": "Utiliser `pull_request` sans secrets pour tester, passer les valeurs non fiables par des variables d’environnement, figer les actions par empreinte, réduire les droits, publier dans un flux séparé et protégé."
    }
  ]
};
