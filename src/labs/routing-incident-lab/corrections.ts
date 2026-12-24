import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "routing-incident-lab",
  "questions": {
    "rtl-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "R1 signe avec la clé 2 depuis 7 h 57, R2 attend la clé 1 : ses Hello ne sont plus acceptés et le délai Dead expire.",
      "whyWrong": {
        "a": "Les deux MTU valent 1500.",
        "b": "Hello 10 et Dead 40 sont identiques.",
        "c": "Les deux interfaces sont dans l’aire 0."
      }
    },
    "rtl-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "La correspondance du préfixe le plus long s’applique avant toute comparaison d’attributs.",
      "whyWrong": {
        "b": "La longueur du chemin ne départage que des routes du même préfixe.",
        "c": "La préférence locale est interne à chaque AS.",
        "d": "Le MED ne compare pas des préfixes différents."
      }
    },
    "rtl-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’origine 64666 n’est pas autorisée et le /25 dépasse la longueur maximale 24 : l’annonce est invalide."
    },
    "rtl-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Publier un ROA permet la validation ; ce sont les réseaux voisins qui décident de rejeter les routes invalides.",
      "whyWrong": {
        "d": "Sa durée est celle de son certificat, bien plus longue.",
        "a": "La validation d’origine s’applique à BGP.",
        "b": "Le ROA présenté fixe précisément 24."
      }
    },
    "rtl-q5": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "On demande le filtrage en amont et l’on documente. Annoncer des préfixes plus précis peut être envisagé avec les fournisseurs, en tenant compte du ROA.",
      "whyWrong": {
        "b": "Sans ROA, l’annonce ne serait plus marquée invalide.",
        "c": "Cela n’a aucun rapport avec l’annonce externe et affaiblit le réseau."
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
        "Rotation de clé OSPF appliquée d’un seul côté.",
        "Annonce /25 par un AS non autorisé, invalide au regard du ROA.",
        "Deux incidents indépendants : la coïncidence d’horaire n’est pas une preuve."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Prévention",
      "text": "Rotation de clés avec recouvrement, ROA tenus à jour, filtrage des annonces invalides et surveillance externe de ses préfixes."
    }
  ]
};
