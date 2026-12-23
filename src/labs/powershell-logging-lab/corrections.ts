import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "powershell-logging-lab",
  "questions": {
    "psl-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Il télécharge un texte puis l’exécute directement en mémoire avec IEX : aucun fichier de script n’est nécessaire sur le disque.",
      "whyWrong": {
        "b": "Le domaine est étranger à Windows Update et rien n’est vérifié.",
        "c": "C’est le bloc de 10:02.",
        "d": "La journalisation continue de fonctionner ensuite."
      }
    },
    "psl-q2": {
      "type": "short",
      "accepted": [
        "Updater",
        "updater"
      ],
      "explanation": "La valeur « Updater » lance à chaque ouverture de session un exécutable nommé svchost.exe placé dans APPDATA, loin de son emplacement légitime."
    },
    "psl-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La stratégie d’exécution évite les lancements accidentels de fichiers ; ce n’est pas une frontière de sécurité et elle se contourne. Le contrôle d’application et le mode de langage contraint sont plus adaptés."
    },
    "psl-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "Isoler le poste coupe la communication tout en conservant la mémoire et les fichiers pour l’analyse. Le compte doit ensuite être réinitialisé.",
      "whyWrong": {
        "a": "On relance le code malveillant sur un système de production.",
        "c": "Son activité de 10:02 correspond à une tâche d’inventaire normale.",
        "d": "On détruit les preuves."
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
        "10:02 : inventaire par un compte de service, cohérent avec sa fonction.",
        "22:41 : téléchargement, exécution en mémoire, dépôt d’un binaire et persistance.",
        "22:42 : recherche de documents, préparation probable d’un vol ou d’un chiffrement."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "La journalisation des blocs de script rend visible le code réellement exécuté ; protégez ce journal et envoyez-le hors du poste."
    }
  ]
};
