import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "compliance-evidence-lab",
  "hints": [
    "Une procédure prouve une intention, pas une exécution.",
    "Regardez la date et le périmètre de chaque preuve."
  ],
  "questions": [
    {
      "id": "cel-q1",
      "type": "single",
      "difficulty": 1,
      "skills": [
        "nm-logique"
      ],
      "prompt": "Que vaut P1 pour l’exigence E1 ?",
      "options": [
        {
          "id": "a",
          "text": "Elle prouve que les quatre revues de l’année ont été réalisées"
        },
        {
          "id": "b",
          "text": "Elle prouve que tous les comptes inutiles ont été supprimés"
        },
        {
          "id": "c",
          "text": "Elle n’a aucune valeur puisque sa date est ancienne"
        },
        {
          "id": "d",
          "text": "Elle décrit la règle sans prouver son exécution"
        }
      ]
    },
    {
      "id": "cel-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "nm-logique"
      ],
      "prompt": "Quel constat formuler pour E2 ?",
      "options": [
        {
          "id": "a",
          "text": "Conforme, puisqu’un rapport de restauration récent est présent"
        },
        {
          "id": "b",
          "text": "Non conforme, car aucune restauration n’a jamais été essayée"
        },
        {
          "id": "c",
          "text": "Sans objet, la base clients relevant d’une autre équipe"
        },
        {
          "id": "d",
          "text": "Preuve partielle : la base clients n’est pas testée"
        }
      ]
    },
    {
      "id": "cel-q3",
      "type": "short",
      "difficulty": 2,
      "skills": [
        "nm-27001"
      ],
      "prompt": "Quel identifiant d’exigence dispose ici d’une preuve de fonctionnement à jour et complète ?",
      "placeholder": "E0"
    },
    {
      "id": "cel-q4",
      "type": "short",
      "difficulty": 2,
      "skills": [
        "nm-27001"
      ],
      "prompt": "Combien de fournisseurs critiques n’ont pas d’évaluation datant de moins d’un an au 1er juin 2026, d’après P4 ? (nombre minimal certain)",
      "placeholder": "0"
    },
    {
      "id": "cel-q5",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "nm-logique"
      ],
      "prompt": "Une année seule, comme « 2025 », suffit à prouver que l’évaluation date de moins de douze mois."
    },
    {
      "id": "cel-q6",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "nm-27001"
      ],
      "prompt": "Quelles suites sont proportionnées ?",
      "options": [
        {
          "id": "a",
          "text": "Planifier un test de restauration de la base clients avec un responsable"
        },
        {
          "id": "b",
          "text": "Demander les comptes rendus de revue datés pour E1"
        },
        {
          "id": "c",
          "text": "Retirer les exigences non prouvées de la déclaration sans le signaler"
        },
        {
          "id": "d",
          "text": "Antidater un compte rendu pour fermer l’écart"
        }
      ]
    }
  ]
};
