import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "upload-review-lab",
  "hints": [
    "Le type annoncé et le nom sont choisis par l’envoyeur.",
    "Un SVG est un document XML qui peut contenir du script."
  ],
  "questions": [
    {
      "id": "url-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "f-upload-validate"
      ],
      "prompt": "Pourquoi le contrôle « image/ » ne suffit-il pas ?",
      "options": [
        {
          "id": "a",
          "text": "Le serveur remplace toujours ce type par le bon"
        },
        {
          "id": "b",
          "text": "Seule la taille du fichier devrait être contrôlée"
        },
        {
          "id": "c",
          "text": "Les images ne possèdent jamais de type MIME"
        },
        {
          "id": "d",
          "text": "Ce type est déclaré par l’expéditeur et se falsifie"
        }
      ]
    },
    {
      "id": "url-q2",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "f-upload-store",
        "f-upload-serve"
      ],
      "prompt": "Quels choix de stockage et de diffusion sont dangereux ?",
      "options": [
        {
          "id": "a",
          "text": "Servir les fichiers sur le domaine de l’application"
        },
        {
          "id": "b",
          "text": "Définir un répertoire réservé aux avatars"
        },
        {
          "id": "c",
          "text": "Réutiliser le nom de fichier envoyé par le client"
        },
        {
          "id": "d",
          "text": "Stocker des images dans un système de fichiers"
        }
      ]
    },
    {
      "id": "url-q3",
      "type": "short",
      "difficulty": 3,
      "skills": [
        "f-xxe-rfi"
      ],
      "prompt": "Quelle vulnérabilité l’option de résolution des entités externes introduit-elle ? (sigle)",
      "placeholder": "sigle"
    },
    {
      "id": "url-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "f-upload-limit"
      ],
      "prompt": "L’absence de taille maximale expose le service à l’épuisement du disque ou de la mémoire."
    }
  ]
};
