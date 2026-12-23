import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "upload-review-lab",
  "questions": {
    "url-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Content-Type est fourni par le client et peut annoncer n’importe quoi. Il faut vérifier le contenu et une liste d’extensions autorisées.",
      "whyWrong": {
        "a": "Le code lit la valeur reçue.",
        "b": "La taille ne dit rien du contenu.",
        "c": "Elles en ont un."
      }
    },
    "url-q2": {
      "type": "multi",
      "correct": [
        "a",
        "c"
      ],
      "explanation": "Le nom du client permet la traversée de répertoires et l’écrasement ; servir sur le même domaine donne à un fichier actif accès à l’origine de l’application.",
      "whyWrong": {
        "b": "La séparation n’est pas un défaut en soi.",
        "d": "Acceptable hors de la racine web avec des noms générés."
      }
    },
    "url-q3": {
      "type": "short",
      "accepted": [
        "XXE",
        "xxe"
      ],
      "explanation": "XXE : un document peut faire lire un fichier local ou émettre des requêtes par le serveur. Il faut désactiver DTD et entités externes."
    },
    "url-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Il faut une limite dès la réception, des quotas par compte et une limite sur les dimensions décodées."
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
        "Liste d’extensions et vérification du contenu, réencodage de l’image.",
        "Nom généré, stockage hors de la racine web, domaine séparé et en-têtes adaptés.",
        "Refuser SVG ou le convertir, sans entités externes."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Traiter tout fichier reçu comme hostile jusqu’à sa transformation."
    }
  ]
};
