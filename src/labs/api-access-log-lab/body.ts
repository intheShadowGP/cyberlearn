import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "api-access-log-lab",
  "hints": [
    "Un 404 ou un 403 ne livre aucune donnée.",
    "Comparez la colonne org à la colonne proprietaire sur les seuls codes 200."
  ],
  "questions": [
    {
      "id": "apil-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "Combien de factures d’autres organisations (PDF compris) ont été servies à u-77 ?",
      "options": [
        {
          "id": "a",
          "text": "Cinq"
        },
        {
          "id": "b",
          "text": "Sept"
        },
        {
          "id": "c",
          "text": "Deux"
        },
        {
          "id": "d",
          "text": "Quatre"
        }
      ]
    },
    {
      "id": "apil-q2",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "Le 403 sur la facture 5005 prouve que le contrôle d’appartenance fonctionne correctement sur cette route."
    },
    {
      "id": "apil-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "La requête PATCH de 10:14:41 puis l’export de 10:15:02 révèlent quel enchaînement ?",
      "options": [
        {
          "id": "a",
          "text": "Contournement de la limite de débit de la passerelle"
        },
        {
          "id": "b",
          "text": "Affectation de masse du rôle puis accès d’administration"
        },
        {
          "id": "c",
          "text": "Vol du témoin de session d’un administrateur réel"
        },
        {
          "id": "d",
          "text": "Injection dans le nom puis exécution de code serveur"
        }
      ]
    },
    {
      "id": "apil-q4",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "api-jetons"
      ],
      "prompt": "Quelles actions de confinement sont adaptées maintenant ?",
      "options": [
        {
          "id": "a",
          "text": "Purger le journal pour ne pas conserver les données"
        },
        {
          "id": "b",
          "text": "Publier les numéros de factures pour avertir"
        },
        {
          "id": "c",
          "text": "Révoquer les jetons de u-77 et suspendre le compte"
        },
        {
          "id": "d",
          "text": "Préserver le journal et l’export avant toute purge"
        }
      ]
    },
    {
      "id": "apil-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "api-abus"
      ],
      "prompt": "Quel test automatisé aurait détecté le défaut principal avant la mise en production ?",
      "options": [
        {
          "id": "a",
          "text": "Mesurer le temps de réponse sous forte charge"
        },
        {
          "id": "b",
          "text": "Vérifier que le certificat TLS n’est pas expiré"
        },
        {
          "id": "c",
          "text": "Contrôler l’orthographe des messages d’erreur"
        },
        {
          "id": "d",
          "text": "Rejouer chaque route avec le jeton d’une autre organisation"
        }
      ]
    }
  ]
};
