import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "pcap-triage-lab",
  "questions": {
    "pcl-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Quatre SYN identiques espacés de 1, 2 puis 4 secondes, sans aucune réponse : la retransmission exponentielle d’une ouverture jamais acquittée. Filtrage silencieux, hôte éteint ou chemin de retour manquant.",
      "whyWrong": {
        "b": "Aucun SYN-ACK : TLS n’a jamais commencé.",
        "c": "Un refus actif se traduirait par un RST en réponse au SYN.",
        "d": "Le nom a été résolu en 10.0.5.10 avant les SYN."
      }
    },
    "pcl-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Le résolveur répond NXDomain : le nom demandé n’existe pas pour lui. Le suffixe « exemple » diffère de « example » utilisé par l’intranet : une faute de saisie ou de configuration.",
      "whyWrong": {
        "a": "Il répond en trois millisecondes.",
        "b": "Requête et réponse passent toutes deux.",
        "d": "Aucune session n’est tentée : le nom n’a pas d’adresse."
      }
    },
    "pcl-q3": {
      "type": "short",
      "accepted": [
        "10.0.5.11"
      ],
      "explanation": "10.0.5.11 répond au SYN par un RST-ACK : l’hôte est joignable, mais rien n’écoute sur 8080, ou un pare-feu rejette explicitement."
    },
    "pcl-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le poste échange correctement avec le résolveur et établit une session avec 10.0.5.12 : la liaison fonctionne. Les trois échecs ont des causes distinctes."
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
        "10.0.5.10:443 : SYN sans réponse, à vérifier sur le pare-feu et sur le serveur.",
        "fichiers.corp.exemple : NXDomain, erreur de nom.",
        "10.0.5.11:8080 : RST, service arrêté ou rejet explicite.",
        "10.0.5.12:443 : connexion établie, le réseau du poste fonctionne."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Décomposer un « tout est cassé » en flux observables, puis demander pour chacun une capture côté serveur ou le journal du pare-feu avant de modifier quoi que ce soit."
    }
  ]
};
