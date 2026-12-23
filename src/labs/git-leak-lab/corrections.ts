import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "git-leak-lab",
  "questions": {
    "gll-q1": {
      "type": "short",
      "accepted": [
        "41be770"
      ],
      "explanation": "41be770 ajoute la ligne ; 9f3c2a1 la retire mais l’ancien contenu reste accessible par l’historique."
    },
    "gll-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "Seule la révocation rend inoffensives toutes les copies déjà faites. La réécriture d’historique vient ensuite et ne les atteint pas.",
      "whyWrong": {
        "a": "Cela n’agit que sur les fichiers non suivis à venir.",
        "c": "Les clones et les forks gardent le secret valide.",
        "d": "Le jeton a déjà pu être copié."
      }
    },
    "gll-q3": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "Un contrôle de secrets avant envoi bloque la fuite à la source, et les secrets fournis à l’exécution n’ont plus à figurer dans le dépôt.",
      "whyWrong": {
        "a": "Un message n’empêche pas un contenu sensible.",
        "b": "Le secret partirait quand même."
      }
    },
    "gll-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’exposition commence au premier envoi ; il faut vérifier que le jeton n’a pas été employé par un tiers."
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
        "Révoquer, vérifier les usages, puis nettoyer l’historique si nécessaire.",
        "Ajouter .gitignore et un modèle de configuration sans valeur.",
        "Activer un contrôle de secrets côté poste et côté serveur."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Tout secret poussé est considéré comme compromis."
    }
  ]
};
