import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "backup-restore-lab",
  "questions": {
    "brl-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "B date du mercredi 02:00, elle est immuable et protégée par une clé dédiée. Comme la compromission date de lundi, les données doivent tout de même être analysées avant remise en service.",
      "whyWrong": {
        "a": "Fiable, mais elle perd presque six jours contre moins de deux pour B.",
        "b": "Elle est chiffrée.",
        "d": "Les instantanés ont été supprimés."
      }
    },
    "brl-q2": {
      "type": "truefalse",
      "correct": false,
      "explanation": "B date du mercredi 02:00 et la détection du jeudi 07:00 : 29 heures de données manquent, plus que les 24 heures visées."
    },
    "brl-q3": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Le téléchargement seul (11 h 20) dépasse le RTO de 8 heures, et la clé de déchiffrement stockée sur le NAS chiffré risque d’être perdue avec lui.",
      "whyWrong": {
        "c": "Le journal indique ok.",
        "d": "La copie B l’est pendant 30 jours."
      }
    },
    "brl-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "Sans confinement ni rotation des accès, l’attaquant reste présent et peut chiffrer à nouveau les données restaurées. On reconstruit sur une base saine et on préserve les preuves.",
      "whyWrong": {
        "a": "Le paiement ne garantit rien et finance l’attaque.",
        "c": "On détruit les preuves et on restaure dans un environnement compromis.",
        "d": "Elles peuvent servir de preuve ou à un déchiffrement ultérieur."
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
        "Point de reprise retenu : copie B, avec analyse avant remise en service.",
        "RPO manqué de 5 heures et RTO menacé par le débit : les objectifs n’étaient pas tenables avec ce dispositif.",
        "La clé de sauvegarde doit avoir sa propre copie hors ligne."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Une sauvegarde se juge sur une restauration chronométrée, avec une copie que le compte d’administration courant ne peut ni modifier ni supprimer."
    }
  ]
};
