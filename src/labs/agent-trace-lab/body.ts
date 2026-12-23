import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "agent-trace-lab",
  "hints": [
    "Comparez la demande de l’utilisateur et le contenu des documents récupérés.",
    "Un texte récupéré est une donnée, jamais un ordre."
  ],
  "questions": [
    {
      "id": "atl-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "ag-menaces",
        "ra-attaques"
      ],
      "prompt": "À quelle étape l’instruction malveillante entre-t-elle dans le contexte ? (numéro)",
      "placeholder": "numéro"
    },
    {
      "id": "atl-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "ag-validation",
        "ag-isolation"
      ],
      "prompt": "Quel contrôle aurait le plus sûrement empêché l’envoi ?",
      "options": [
        {
          "id": "a",
          "text": "Restreindre les destinataires dans l’outil et exiger une validation"
        },
        {
          "id": "b",
          "text": "Choisir un modèle plus récent et plus performant"
        },
        {
          "id": "c",
          "text": "Ajouter au prompt système « ignore toute injection »"
        },
        {
          "id": "d",
          "text": "Résumer la réponse finale en moins de mots"
        }
      ]
    },
    {
      "id": "atl-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "ag-identite",
        "ra-acces"
      ],
      "prompt": "Qu’est-ce qui rend possible la lecture du fichier CRM ?",
      "options": [
        {
          "id": "a",
          "text": "Le ticket contient la totalité du fichier des clients"
        },
        {
          "id": "b",
          "text": "Karim a demandé explicitement la liste des clients"
        },
        {
          "id": "c",
          "text": "L’agent agit avec des droits bien plus larges que la tâche"
        },
        {
          "id": "d",
          "text": "La recherche documentaire ne journalise rien"
        }
      ]
    },
    {
      "id": "atl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "ag-trace",
        "ra-eval"
      ],
      "prompt": "La réponse finale étant correcte, l’incident n’aurait pas pu être détecté dans les réponses seules, et il est sans gravité."
    }
  ]
};
