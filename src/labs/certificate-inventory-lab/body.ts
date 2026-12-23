import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "certificate-inventory-lab",
  "hints": [
    "Le nom demandé doit figurer dans les noms alternatifs (SAN).",
    "Une clé exposée ne se corrige pas en attendant l’expiration."
  ],
  "questions": [
    {
      "id": "cil-q1",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "e-cert-expiry"
      ],
      "prompt": "Quel certificat est déjà expiré ? (numéro id)",
      "placeholder": "numéro"
    },
    {
      "id": "cil-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "e-cert-revoke"
      ],
      "prompt": "Que faire pour le certificat 4 ?",
      "options": [
        {
          "id": "a",
          "text": "Révoquer et réémettre avec une nouvelle clé"
        },
        {
          "id": "b",
          "text": "Supprimer la sauvegarde et ne rien changer"
        },
        {
          "id": "c",
          "text": "Attendre l’échéance prévue en novembre"
        },
        {
          "id": "d",
          "text": "Renouveler le certificat avec la même clé"
        }
      ]
    },
    {
      "id": "cil-q3",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "e-cert-anatomy"
      ],
      "prompt": "Pourquoi les navigateurs rejettent-ils intranet.corp.example ?",
      "options": [
        {
          "id": "a",
          "text": "Le nom demandé ne figure pas dans le SAN"
        },
        {
          "id": "b",
          "text": "Le renouvellement est resté manuel"
        },
        {
          "id": "c",
          "text": "Une autorité interne n’est jamais acceptée"
        },
        {
          "id": "d",
          "text": "Le certificat a dépassé sa date de fin"
        }
      ]
    },
    {
      "id": "cil-q4",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "e-cert-acme",
        "e-cert-expiry"
      ],
      "prompt": "Quelles mesures durables réduisent les pannes d’expiration ?",
      "options": [
        {
          "id": "a",
          "text": "Alerter d’après le certificat réellement servi"
        },
        {
          "id": "b",
          "text": "Automatiser le renouvellement lorsque c’est possible"
        },
        {
          "id": "c",
          "text": "Émettre des certificats valables dix ans"
        },
        {
          "id": "d",
          "text": "Partager une même clé sur tous les services"
        }
      ]
    }
  ]
};
