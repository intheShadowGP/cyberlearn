import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "linux-memory-lab",
  "hints": [
    "Un fil noyau a pour parent le PID 2 et aucun exécutable sur disque.",
    "Remontez la chaîne des parents à partir du processus suspect."
  ],
  "questions": [
    {
      "id": "lmem-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "j-mem-volatility"
      ],
      "prompt": "Qu’est-ce qui montre que `kworker/u8` (PID 2214) n’est pas un fil du noyau ?",
      "options": [
        {
          "id": "a",
          "text": "Son nom contient une barre oblique suivie d’un chiffre"
        },
        {
          "id": "b",
          "text": "Son identifiant est supérieur à celui de sshd"
        },
        {
          "id": "c",
          "text": "Son utilisateur est différent de celui de nginx"
        },
        {
          "id": "d",
          "text": "Son parent est un shell et il a un exécutable dans /dev/shm"
        }
      ]
    },
    {
      "id": "lmem-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "j-artefacts-linux"
      ],
      "prompt": "Quel est le point d’entrée le plus probable ?",
      "options": [
        {
          "id": "a",
          "text": "L’application servie par nginx"
        },
        {
          "id": "b",
          "text": "Une connexion SSH avec le compte root"
        },
        {
          "id": "c",
          "text": "Un module chargé dans le noyau"
        },
        {
          "id": "d",
          "text": "Une clé USB branchée sur le serveur"
        }
      ]
    },
    {
      "id": "lmem-q3",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "j-integrite-linux"
      ],
      "prompt": "L’exécutable marqué « deleted » est définitivement irrécupérable tant que le processus tourne."
    },
    {
      "id": "lmem-q4",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "j-chronologie"
      ],
      "prompt": "Quelle action doit précéder l’arrêt du processus ?",
      "options": [
        {
          "id": "a",
          "text": "Supprimer la tâche planifiée et le dossier"
        },
        {
          "id": "b",
          "text": "Mettre à jour tous les paquets du système"
        },
        {
          "id": "c",
          "text": "Copier l’exécutable et calculer son empreinte"
        },
        {
          "id": "d",
          "text": "Redémarrer le serveur pour repartir proprement"
        }
      ]
    },
    {
      "id": "lmem-q5",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "j-artefacts-linux"
      ],
      "prompt": "Quels indicateurs chercher sur les autres serveurs ?",
      "options": [
        {
          "id": "a",
          "text": "Une crontab qui télécharge puis exécute un script"
        },
        {
          "id": "b",
          "text": "La présence du processus sshd"
        },
        {
          "id": "c",
          "text": "Le port 443 en écoute"
        },
        {
          "id": "d",
          "text": "L’adresse 203.0.113.66"
        }
      ]
    }
  ]
};
