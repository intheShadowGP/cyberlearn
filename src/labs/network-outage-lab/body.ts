import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "network-outage-lab",
  "hints": [
    "Une seule ligne diffère de façon anormale entre les deux postes.",
    "Le changement de 19 h 10 n’est pas forcément celui qui compte."
  ],
  "questions": [
    {
      "id": "netl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-methode"
      ],
      "prompt": "Que prouvent les deux ping réussis depuis le poste en défaut ?",
      "options": [
        {
          "id": "a",
          "text": "Le service web de l’intranet répond aux requêtes"
        },
        {
          "id": "b",
          "text": "La résolution de noms fonctionne sur ce poste"
        },
        {
          "id": "c",
          "text": "Aucun pare-feu n’existe entre les deux réseaux"
        },
        {
          "id": "d",
          "text": "Le lien, la passerelle et la route vers le serveur fonctionnent"
        }
      ]
    },
    {
      "id": "netl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-service"
      ],
      "prompt": "Quelle est la cause la mieux démontrée ?",
      "options": [
        {
          "id": "a",
          "text": "Une mauvaise adresse de serveur DNS est distribuée par DHCP"
        },
        {
          "id": "b",
          "text": "La mise à jour du commutateur a changé le VLAN des ports"
        },
        {
          "id": "c",
          "text": "Le serveur intranet n’écoute plus sur le port 443"
        },
        {
          "id": "d",
          "text": "La passerelle du deuxième étage ne route plus"
        }
      ]
    },
    {
      "id": "netl-q3",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "diag-methode"
      ],
      "prompt": "La mise à jour du commutateur, faite le même soir, prouve à elle seule qu’il est responsable."
    },
    {
      "id": "netl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "diag-local"
      ],
      "prompt": "Après correction de l’étendue, pourquoi certains postes restent-ils en panne ?",
      "options": [
        {
          "id": "a",
          "text": "Le serveur DNS refuse les postes ayant déjà fait une erreur"
        },
        {
          "id": "b",
          "text": "La passerelle mémorise définitivement les réponses DNS"
        },
        {
          "id": "c",
          "text": "Ils conservent l’ancienne option jusqu’au renouvellement du bail"
        },
        {
          "id": "d",
          "text": "Leur carte réseau doit être remplacée après un tel changement"
        }
      ]
    },
    {
      "id": "netl-q5",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "diag-methode"
      ],
      "prompt": "Quelles vérifications ferment correctement le dossier ?",
      "options": [
        {
          "id": "a",
          "text": "Ouvrir l’intranet depuis un poste de l’étage"
        },
        {
          "id": "b",
          "text": "Désactiver le pare-feu pour confirmer"
        },
        {
          "id": "c",
          "text": "Effacer le journal des changements"
        },
        {
          "id": "d",
          "text": "Renouveler un bail et résoudre le nom sans préciser de serveur"
        }
      ]
    }
  ]
};
