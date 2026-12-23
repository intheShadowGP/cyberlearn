import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "pcap-triage-lab",
  "hints": [
    "Filtrez la capture sur une adresse ou un port à la fois.",
    "Des SYN répétés sans réponse et un RST ne racontent pas la même chose."
  ],
  "questions": [
    {
      "id": "pcl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "b-pkt-tcp"
      ],
      "prompt": "Que montre la tentative vers 10.0.5.10:443 ?",
      "options": [
        {
          "id": "a",
          "text": "Aucune réponse : filtrage silencieux, hôte éteint ou route de retour absente"
        },
        {
          "id": "b",
          "text": "La connexion est établie puis le certificat est rejeté"
        },
        {
          "id": "c",
          "text": "Le serveur refuse activement la connexion sur ce port"
        },
        {
          "id": "d",
          "text": "Le résolveur DNS n’a pas su traduire le nom"
        }
      ]
    },
    {
      "id": "pcl-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "b-pkt-proto"
      ],
      "prompt": "Pourquoi fichiers.corp.exemple échoue-t-il ?",
      "options": [
        {
          "id": "a",
          "text": "Le serveur DNS est injoignable depuis ce poste"
        },
        {
          "id": "b",
          "text": "Le port 53 est filtré par le pare-feu du poste"
        },
        {
          "id": "c",
          "text": "Le nom n’existe pas : suffixe « exemple » au lieu de « example »"
        },
        {
          "id": "d",
          "text": "Le serveur de fichiers a rejeté la session TCP"
        }
      ]
    },
    {
      "id": "pcl-q3",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "b-pkt-tcp"
      ],
      "prompt": "Quelle adresse refuse activement la connexion ? (adresse IPv4)",
      "placeholder": "a.b.c.d"
    },
    {
      "id": "pcl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "b-pkt-capture"
      ],
      "prompt": "Cette capture prouve que le câble ou la carte réseau du poste est défectueux."
    }
  ]
};
