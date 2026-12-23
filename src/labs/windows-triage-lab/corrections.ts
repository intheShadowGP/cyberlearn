import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "windows-triage-lab",
  "questions": {
    "wtl-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "Le fichier Prefetch est créé lorsqu’un programme est lancé, et indique ici une exécution à 08:13:30. La MFT et la marque de zone ne prouvent que la présence et l’origine.",
      "whyWrong": {
        "a": "Elle vise upd.exe.",
        "c": "Il indique une provenance Internet.",
        "d": "Elle prouve que le fichier a existé."
      }
    },
    "wtl-q2": {
      "type": "short",
      "accepted": [
        "4698"
      ],
      "explanation": "4698 journalise la création d’une tâche planifiée, si la stratégie d’audit correspondante est activée."
    },
    "wtl-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Aucun élément réseau n’a été collecté. On peut établir l’exécution et la persistance, pas un transfert de données."
    },
    "wtl-q4": {
      "type": "single",
      "correct": "a",
      "explanation": "Les journaux du proxy et du DNS couvrent la période d’activité et peuvent confirmer des communications ; ils ont souvent une rétention courte.",
      "whyWrong": {
        "b": "On modifie le système sans l’avoir préservé.",
        "c": "On altère les preuves et on relance le code.",
        "d": "Les preuves seraient perdues."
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
        "Prouvé : téléchargement, exécution, tâche planifiée, second binaire.",
        "Probable : upd.exe déposé par facture.pdf.exe (proximité temporelle).",
        "Inconnu : communications et données sorties."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Écrire séparément les faits, les déductions et les inconnues."
    }
  ]
};
