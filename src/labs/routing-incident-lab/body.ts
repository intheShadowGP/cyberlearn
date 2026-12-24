import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "routing-incident-lab",
  "hints": [
    "L’authentification doit concorder des deux côtés.",
    "Le préfixe le plus précis l’emporte sur le chemin le plus court."
  ],
  "questions": [
    {
      "id": "rtl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "route-diag"
      ],
      "prompt": "Pourquoi l’adjacence OSPF est-elle tombée ?",
      "options": [
        {
          "id": "a",
          "text": "La MTU diffère entre les deux interfaces"
        },
        {
          "id": "b",
          "text": "Les intervalles Hello ne concordent pas"
        },
        {
          "id": "c",
          "text": "Les deux routeurs sont dans deux aires différentes"
        },
        {
          "id": "d",
          "text": "La clé n’a été changée que d’un seul côté"
        }
      ]
    },
    {
      "id": "rtl-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "bgp-base"
      ],
      "prompt": "Pourquoi le trafic vers 192.0.2.200 part-il vers l’AS 64666 ?",
      "options": [
        {
          "id": "a",
          "text": "Son annonce /25 est plus précise que le /24"
        },
        {
          "id": "b",
          "text": "Son chemin d’AS est plus court que les nôtres"
        },
        {
          "id": "c",
          "text": "Sa préférence locale est plus élevée chez nous"
        },
        {
          "id": "d",
          "text": "Son annonce porte une métrique MED plus faible"
        }
      ]
    },
    {
      "id": "rtl-q3",
      "type": "truefalse",
      "difficulty": 3,
      "skills": [
        "route-secu"
      ],
      "prompt": "Le ROA publié permet à un réseau qui valide l’origine de rejeter l’annonce /25."
    },
    {
      "id": "rtl-q4",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "route-secu"
      ],
      "prompt": "Pourquoi le ROA ne protège-t-il pas tout le monde ?",
      "options": [
        {
          "id": "a",
          "text": "La validation ne concerne que les routes apprises par OSPF"
        },
        {
          "id": "b",
          "text": "Un ROA ne peut jamais fixer de longueur maximale"
        },
        {
          "id": "c",
          "text": "Chaque réseau doit activer le filtrage des annonces invalides"
        },
        {
          "id": "d",
          "text": "Le ROA expire automatiquement au bout d’une heure"
        }
      ]
    },
    {
      "id": "rtl-q5",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "route-secu"
      ],
      "prompt": "Quelles actions sont appropriées pendant le détournement ?",
      "options": [
        {
          "id": "a",
          "text": "Conserver les preuves horodatées des annonces observées"
        },
        {
          "id": "b",
          "text": "Supprimer notre ROA pour simplifier le routage"
        },
        {
          "id": "c",
          "text": "Désactiver l’authentification OSPF sur tous les liens"
        },
        {
          "id": "d",
          "text": "Contacter les fournisseurs et l’AS qui relaie l’annonce"
        }
      ]
    }
  ]
};
