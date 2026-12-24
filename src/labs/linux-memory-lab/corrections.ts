import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "linux-memory-lab",
  "questions": {
    "lmem-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Un nom imite un fil noyau, mais la filiation et le chemin en mémoire partagée le trahissent.",
      "whyWrong": {
        "a": "Les vrais fils noyau ont aussi ce format de nom.",
        "b": "Le numéro de processus ne dit rien de sa nature.",
        "c": "Il a au contraire le même utilisateur que nginx."
      }
    },
    "lmem-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "La chaîne nginx puis shell puis exécutable, sous l’utilisateur web, désigne l’application ou le service web.",
      "whyWrong": {
        "b": "Rien ne rattache la chaîne à sshd et l’uid n’est pas 0.",
        "c": "Aucun élément ne montre un module.",
        "d": "Aucun artefact ne le suggère."
      }
    },
    "lmem-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Tant que le processus vit, le contenu reste accessible par `/proc/<pid>/exe` et présent en mémoire."
    },
    "lmem-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "L’arrêt ferait disparaître le binaire supprimé : on le préserve d’abord, après isolement réseau si besoin.",
      "whyWrong": {
        "d": "La mémoire et /dev/shm seraient perdus.",
        "a": "C’est retirer des preuves avant de les relever.",
        "b": "La mise à jour modifie le système analysé."
      }
    },
    "lmem-q5": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "L’adresse distante et la forme de la persistance sont propres à cet incident.",
      "whyWrong": {
        "b": "Ce service est normal.",
        "c": "C’est le fonctionnement attendu d’un serveur web."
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
        "Faux fil noyau lancé par un shell issu de nginx.",
        "Binaire supprimé dans `/dev/shm`, encore récupérable.",
        "Connexion sortante et persistance par crontab du compte web."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Suite",
      "text": "Isoler, préserver, puis rechercher la vulnérabilité applicative ; reconstruire depuis une source saine plutôt que nettoyer à la main."
    }
  ]
};
