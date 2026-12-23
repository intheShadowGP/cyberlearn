import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "nftables-review-lab",
  "hints": [
    "La première règle terminale qui correspond décide.",
    "`ct state established,related` ne concerne que les paquets d’une connexion déjà connue."
  ],
  "questions": [
    {
      "id": "nfl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-nft-structure"
      ],
      "prompt": "Pourquoi SSH est-il accessible depuis Internet ?",
      "options": [
        {
          "id": "a",
          "text": "Une règle antérieure accepte le port 22 sans filtrer la source"
        },
        {
          "id": "b",
          "text": "La règle de boucle locale s’applique à toutes les interfaces"
        },
        {
          "id": "c",
          "text": "La politique par défaut de la chaîne est permissive"
        },
        {
          "id": "d",
          "text": "Le suivi de connexion considère SSH comme établi"
        }
      ]
    },
    {
      "id": "nfl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-nft-policy"
      ],
      "prompt": "Quel est le sort du paquet P4 ?",
      "options": [
        {
          "id": "a",
          "text": "Accepté, faute de règle qui l’interdise"
        },
        {
          "id": "b",
          "text": "Transmis à la chaîne forward"
        },
        {
          "id": "c",
          "text": "Rejeté avec un message ICMP de port fermé"
        },
        {
          "id": "d",
          "text": "Jeté silencieusement par la politique de la chaîne"
        }
      ]
    },
    {
      "id": "nfl-q3",
      "type": "truefalse",
      "difficulty": 3,
      "skills": [
        "c-nft-verify"
      ],
      "prompt": "P5 (ICMPv6) est jeté : « ip protocol icmp » ne couvre que l’IPv4, ce qui peut casser la découverte des voisins IPv6."
    },
    {
      "id": "nfl-q4",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-nft-safety"
      ],
      "prompt": "Comment appliquer la correction sur un serveur distant sans risquer de se couper l’accès ?",
      "options": [
        {
          "id": "a",
          "text": "Vider toutes les règles puis les retaper à la main"
        },
        {
          "id": "b",
          "text": "Vérifier à blanc et programmer un retour arrière automatique"
        },
        {
          "id": "c",
          "text": "Redémarrer le serveur juste après la modification"
        },
        {
          "id": "d",
          "text": "Désactiver le suivi de connexion le temps du changement"
        }
      ]
    }
  ]
};
