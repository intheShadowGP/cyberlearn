import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "siem-tuning-lab",
  "questions": {
    "sil-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Six cas atteignent le seuil par compte et un seul est une attaque : un sur six, soit environ 17 %.",
      "whyWrong": {
        "b": "Trois vraies attaques sur six seraient nécessaires.",
        "c": "C’est la part des faux positifs.",
        "d": "Dépasser le seuil n’en fait pas une attaque."
      }
    },
    "sil-q2": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Avec deux échecs par compte, aucun compte n’atteint cinq. Il faut une seconde règle groupée par source qui compte les comptes distincts."
    },
    "sil-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "Exiger un succès après les échecs depuis une source extérieure conserve l’attaque réussie et écarte fautes de frappe internes et scripts. Les échecs des comptes de service sont suivis séparément.",
      "whyWrong": {
        "a": "Le cas 3 (8 échecs) disparaît.",
        "b": "L’attaquant choisit son heure.",
        "d": "C’est justement le signe d’une attaque réussie."
      }
    },
    "sil-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Un test régulier avec un événement synthétique et la surveillance du volume de chaque source détectent une collecte interrompue ou un format modifié, que l’absence d’alerte masquerait.",
      "whyWrong": {
        "a": "Cela ne vérifie pas la détection.",
        "b": "Le silence peut venir d’une source muette.",
        "d": "La relecture ne teste ni la collecte ni le format."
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
        "Règle 1 : échecs puis succès, source externe, priorité haute.",
        "Règle 2 : une source vise plus de N comptes distincts en 10 minutes.",
        "Comptes de service : ticket d’exploitation, pas alerte de sécurité, avec liste d’exceptions datée."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Mesurer précision et attaques manquées avant et après un réglage, et conserver des cas de test rejouables."
    }
  ]
};
