import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "compliance-evidence-lab",
  "questions": {
    "cel-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Une procédure approuvée montre ce qui est prévu. Seuls des comptes rendus de revue datés montreraient que la revue a lieu.",
      "whyWrong": {
        "a": "Aucun compte rendu ne l’atteste.",
        "b": "La procédure ne dit rien des résultats.",
        "c": "Une procédure ancienne peut rester en vigueur ; elle n’atteste pas l’exécution."
      }
    },
    "cel-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "Le test existe mais ne couvre pas la base clients : la preuve est partielle sur le périmètre.",
      "whyWrong": {
        "a": "Le périmètre est incomplet.",
        "b": "Un test a bien eu lieu sur le serveur de fichiers.",
        "c": "Le changement d’équipe n’exclut pas une exigence."
      }
    },
    "cel-q3": {
      "type": "short",
      "accepted": [
        "E3",
        "e3"
      ],
      "explanation": "E3 combine un registre récent, des clôtures et une revue signée."
    },
    "cel-q4": {
      "type": "short",
      "accepted": [
        "3",
        "trois"
      ],
      "explanation": "Les trois évaluations de 2023 sont certainement trop anciennes. Celles de 2025 demandent leur date exacte avant de conclure."
    },
    "cel-q5": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Une évaluation de janvier 2025 aurait plus d’un an le 1er juin 2026 : la date précise est nécessaire."
    },
    "cel-q6": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Demander les preuves manquantes et planifier les actions avec un responsable corrige l’écart sans inventer de conformité.",
      "whyWrong": {
        "c": "La décision doit être tracée et justifiée.",
        "d": "C’est une falsification."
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
        "E1 : procédure sans preuve d’exécution. E2 : preuve partielle. E3 : preuve suffisante. E4 : évaluations en partie périmées.",
        "Un constat cite l’exigence, la preuve observée, l’écart et la suite, sans supposer."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Une conformité se démontre par des preuves datées, complètes et dans le bon périmètre."
    }
  ]
};
