import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "service-journal-lab",
  "hints": [
    "`ProtectSystem=strict` monte presque tout le système en lecture seule.",
    "Cherchez le mot `denied` ou `Read-only`."
  ],
  "questions": [
    {
      "id": "sjl-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "c-sys-logs"
      ],
      "prompt": "Quelle est la cause des redémarrages ?",
      "options": [
        {
          "id": "a",
          "text": "Le répertoire d’état est en lecture seule pour le service"
        },
        {
          "id": "b",
          "text": "L’utilisateur collecteur n’a pas de mot de passe"
        },
        {
          "id": "c",
          "text": "Le réseau n’est pas encore disponible au démarrage"
        },
        {
          "id": "d",
          "text": "Le fichier de configuration est introuvable"
        }
      ]
    },
    {
      "id": "sjl-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "c-sys-mac",
        "c-sys-services"
      ],
      "prompt": "Quelle correction préserve le mieux le confinement ?",
      "options": [
        {
          "id": "a",
          "text": "Exécuter le service avec User=root"
        },
        {
          "id": "b",
          "text": "Supprimer la directive ProtectSystem"
        },
        {
          "id": "c",
          "text": "Écrire la base dans /tmp"
        },
        {
          "id": "d",
          "text": "Ajouter StateDirectory=collecteur à l’unité"
        }
      ]
    },
    {
      "id": "sjl-q3",
      "type": "short",
      "difficulty": 1,
      "skills": [
        "c-shell"
      ],
      "prompt": "Quel est le code de sortie du processus ? (nombre)",
      "placeholder": "nombre"
    },
    {
      "id": "sjl-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "c-sys-services"
      ],
      "prompt": "Restart=always peut masquer une panne : il faut surveiller le compteur de redémarrages, pas seulement l’état « actif »."
    }
  ]
};
