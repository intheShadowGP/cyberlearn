import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "siem-tuning-lab",
  "hints": [
    "La précision est la part des alertes qui sont de vraies attaques.",
    "Une attaque par pulvérisation touche beaucoup de comptes avec peu d’essais chacun."
  ],
  "questions": [
    {
      "id": "sil-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "i-siem-noise"
      ],
      "prompt": "Sur les cas 1 à 5 et 7 signalés par la règle, quelle est sa précision ?",
      "options": [
        {
          "id": "a",
          "text": "Environ 17 % : une attaque pour six alertes"
        },
        {
          "id": "b",
          "text": "Environ 50 % : la moitié des alertes sont utiles"
        },
        {
          "id": "c",
          "text": "Environ 83 % : presque toutes sont justes"
        },
        {
          "id": "d",
          "text": "100 % : chaque cas dépasse bien le seuil"
        }
      ]
    },
    {
      "id": "sil-q2",
      "type": "truefalse",
      "difficulty": 3,
      "skills": [
        "i-siem-rules"
      ],
      "prompt": "La règle actuelle ne détecte pas la pulvérisation du cas 6."
    },
    {
      "id": "sil-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "i-siem-rules"
      ],
      "prompt": "Quel changement réduit le bruit sans perdre le cas 3 ?",
      "options": [
        {
          "id": "a",
          "text": "Porter le seuil à cinquante échecs par compte"
        },
        {
          "id": "b",
          "text": "Désactiver la règle pendant les heures ouvrées"
        },
        {
          "id": "c",
          "text": "Exiger échecs puis succès depuis une source externe au réseau"
        },
        {
          "id": "d",
          "text": "Ignorer tout compte ayant fini par se connecter"
        }
      ]
    },
    {
      "id": "sil-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "i-siem-health"
      ],
      "prompt": "Comment savoir que la règle fonctionne encore dans un mois ?",
      "options": [
        {
          "id": "a",
          "text": "Augmenter la durée de conservation des journaux"
        },
        {
          "id": "b",
          "text": "Considérer le silence comme la preuve que tout va bien"
        },
        {
          "id": "c",
          "text": "Injecter un événement de test et surveiller le volume des sources"
        },
        {
          "id": "d",
          "text": "Relire le texte de la règle une fois par an"
        }
      ]
    }
  ]
};
