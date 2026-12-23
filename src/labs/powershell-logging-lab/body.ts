import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "powershell-logging-lab",
  "hints": [
    "`IEX` exécute une chaîne de caractères reçue ou construite.",
    "Regardez qui lance quoi, et à quelle heure."
  ],
  "questions": [
    {
      "id": "psl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "d-ps-logging"
      ],
      "prompt": "Que fait le bloc de 22:41:03 ?",
      "options": [
        {
          "id": "a",
          "text": "Il télécharge un script et l’exécute en mémoire"
        },
        {
          "id": "b",
          "text": "Il installe un correctif signé par Windows Update"
        },
        {
          "id": "c",
          "text": "Il envoie un inventaire vers un partage interne"
        },
        {
          "id": "d",
          "text": "Il désactive la journalisation PowerShell"
        }
      ]
    },
    {
      "id": "psl-q2",
      "type": "short",
      "difficulty": 2,
      "skills": [
        "d-ps-inventory"
      ],
      "prompt": "Sous quel nom de valeur la persistance est-elle inscrite dans la clé Run ?",
      "placeholder": "nom"
    },
    {
      "id": "psl-q3",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "d-ps-policy"
      ],
      "prompt": "Une stratégie d’exécution « Restricted » aurait, à elle seule, empêché avec certitude cette attaque."
    },
    {
      "id": "psl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "d-ps-safe"
      ],
      "prompt": "Quelle première action est la plus adaptée ?",
      "options": [
        {
          "id": "a",
          "text": "Exécuter à nouveau a.ps1 pour comprendre son effet"
        },
        {
          "id": "b",
          "text": "Isoler le poste du réseau et préserver les preuves"
        },
        {
          "id": "c",
          "text": "Désactiver le compte svc-inventaire"
        },
        {
          "id": "d",
          "text": "Effacer le journal pour limiter la fuite d’informations"
        }
      ]
    }
  ]
};
