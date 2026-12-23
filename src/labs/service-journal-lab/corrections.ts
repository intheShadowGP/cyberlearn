import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "service-journal-lab",
  "questions": {
    "sjl-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Le processus ne peut pas écrire sa base : ProtectSystem=strict rend /var/lib en lecture seule pour ce service. Restart=always relance ensuite indéfiniment.",
      "whyWrong": {
        "b": "Un compte de service n’en a pas besoin.",
        "c": "Aucune erreur réseau n’apparaît.",
        "d": "Il est chargé avant l’erreur."
      }
    },
    "sjl-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "StateDirectory=collecteur crée /var/lib/collecteur avec les bons droits et l’ouvre en écriture, sans rouvrir le reste du système.",
      "whyWrong": {
        "a": "La lecture seule resterait, avec beaucoup plus de privilèges.",
        "b": "Tout le système redevient inscriptible selon les droits du compte.",
        "c": "PrivateTmp l’efface à chaque arrêt du service."
      }
    },
    "sjl-q3": {
      "type": "short",
      "accepted": [
        "1"
      ],
      "explanation": "Le journal indique status=1/FAILURE : une sortie en erreur choisie par le programme, pas un signal."
    },
    "sjl-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Entre deux échecs, le service apparaît démarré. Le compteur (ici 14) et les journaux révèlent la boucle."
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "Ce qu’il fallait voir"
    },
    {
      "t": "list",
      "items": [
        "Cause : écriture refusée par le confinement, révélée par la première erreur du cycle.",
        "Correction : StateDirectory, puis `systemctl daemon-reload` et redémarrage.",
        "Prévoir StartLimitBurst et une alerte sur les boucles."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Devant une protection qui bloque, on ouvre précisément ce qui est nécessaire ; on ne retire pas la protection."
    }
  ]
};
