import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "windows-triage-lab",
  "hints": [
    "Un fichier Prefetch indique une exécution.",
    "La marque de zone signale une origine téléchargée, pas une exécution."
  ],
  "questions": [
    {
      "id": "wtl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "j-win-execution"
      ],
      "prompt": "Quel artefact montre que facture.pdf.exe a été exécuté ?",
      "options": [
        {
          "id": "a",
          "text": "L’alerte antivirus survenue à 08:40"
        },
        {
          "id": "b",
          "text": "Le fichier Prefetch avec un compteur d’exécution"
        },
        {
          "id": "c",
          "text": "Le flux Zone.Identifier attaché au fichier"
        },
        {
          "id": "d",
          "text": "L’entrée MFT de création dans Downloads"
        }
      ]
    },
    {
      "id": "wtl-q2",
      "type": "short",
      "difficulty": 2,
      "skills": [
        "j-win-logs"
      ],
      "prompt": "Quel identifiant d’événement signale la tâche planifiée ?",
      "placeholder": "nombre"
    },
    {
      "id": "wtl-q3",
      "type": "truefalse",
      "difficulty": 3,
      "skills": [
        "j-win-conclude"
      ],
      "prompt": "Ces artefacts suffisent à affirmer que des données ont été exfiltrées."
    },
    {
      "id": "wtl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "j-win-preserve",
        "j-win-timeline"
      ],
      "prompt": "Que demander ensuite ?",
      "options": [
        {
          "id": "a",
          "text": "Les journaux du proxy et du DNS avant leur rotation"
        },
        {
          "id": "b",
          "text": "La suppression de la tâche avant toute copie"
        },
        {
          "id": "c",
          "text": "L’ouverture du fichier sur le poste pour le tester"
        },
        {
          "id": "d",
          "text": "Une réinstallation immédiate sans image préalable"
        }
      ]
    }
  ]
};
