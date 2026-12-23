import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "switching-review-lab",
  "hints": [
    "Un port utilisateur ne devrait ni négocier un trunk ni participer au spanning tree comme un commutateur.",
    "Comptez les adresses MAC apprises sur chaque port."
  ],
  "questions": [
    {
      "id": "swl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "b-l2-securite"
      ],
      "prompt": "Quel est le risque principal du port Gi0/2 ?",
      "options": [
        {
          "id": "a",
          "text": "Il refuse tout poste dépourvu de certificat"
        },
        {
          "id": "b",
          "text": "Il chiffre les trames et empêche la supervision"
        },
        {
          "id": "c",
          "text": "Il propose un trunk à toute machine branchée"
        },
        {
          "id": "d",
          "text": "Il est désactivé tant que le VLAN n’est pas choisi"
        }
      ]
    },
    {
      "id": "swl-q2",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "b-vlan"
      ],
      "prompt": "Les quatre adresses MAC apprises sur Gi0/2 en VLAN 1 suggèrent qu’un petit commutateur non prévu y est branché."
    },
    {
      "id": "swl-q3",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "b-l2-securite",
        "b-vlan"
      ],
      "prompt": "Quels réglages faut-il corriger sur le lien montant Gi0/24 ?",
      "options": [
        {
          "id": "a",
          "text": "Le VLAN natif laissé à 1"
        },
        {
          "id": "b",
          "text": "Le mode trunk fixé en dur"
        },
        {
          "id": "c",
          "text": "La présence d’une description"
        },
        {
          "id": "d",
          "text": "La liste des VLAN autorisés ouverte à tous"
        }
      ]
    },
    {
      "id": "swl-q4",
      "type": "short",
      "difficulty": 2,
      "skills": [
        "b-l2-securite"
      ],
      "prompt": "Quelle protection de Gi0/1 désactive le port s’il reçoit une trame de spanning tree ? (un mot)",
      "placeholder": "commande"
    }
  ]
};
