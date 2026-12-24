import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "mobile-manifest-lab",
  "questions": {
    "mobl-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Un écran d’approbation ouvert à toute application, sans permission, expose une action sensible. MainActivity est le point d’entrée normal.",
      "whyWrong": {
        "a": "L’activité de lancement doit être exportée pour ouvrir l’application.",
        "b": "Ce fournisseur est déjà non exporté.",
        "c": "L’écran d’approbation est bien exposé."
      }
    },
    "mobl-q2": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Le journal divulgue un secret réutilisable et la sauvegarde peut emporter des fichiers de l’application.",
      "whyWrong": {
        "c": "Cette permission est nécessaire et n’expose rien seule.",
        "d": "C’est le réglage protecteur."
      }
    },
    "mobl-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Le trafic en clair est autorisé et le journal montre un POST en HTTP.",
      "whyWrong": {
        "c": "Le réseau ne donne pas accès au stockage local.",
        "d": "Il faudrait la clé de signature.",
        "a": "Les permissions se gèrent sur l’appareil."
      }
    },
    "mobl-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le moindre privilège impose de la retirer : elle élargit l’impact d’une compromission et la collecte possible."
    },
    "mobl-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Un secret divulgué doit être invalidé ; corriger le code ne rappelle pas les copies.",
      "whyWrong": {
        "a": "Un encodage ne protège rien.",
        "b": "Le fichier serait livré avec l’application.",
        "c": "Ce journal a déjà été copié."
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
        "Écran d’approbation exporté sans permission.",
        "Trafic en clair autorisé, confiance accordée aux certificats ajoutés par l’utilisateur, appel en HTTP.",
        "Mode débogage et sauvegarde activés dans la version candidate.",
        "Jeton dans le journal et permission de contacts inutile."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Corrections",
      "text": "Ne pas exporter l’écran, interdire le clair et les autorités utilisateur en production, désactiver débogage et sauvegarde sensible, retirer la permission, supprimer et révoquer le jeton, puis contrôler ces réglages dans la chaîne de construction."
    }
  ]
};
