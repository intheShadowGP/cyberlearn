import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "nftables-review-lab",
  "questions": {
    "nfl-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "La règle « tcp dport { 22, 443 } accept » accepte SSH sans condition de source. La règle restreinte placée après n’est jamais atteinte par ces paquets.",
      "whyWrong": {
        "b": "Elle ne vise que l’interface lo.",
        "c": "La politique est drop.",
        "d": "Une nouvelle connexion est dans l’état new."
      }
    },
    "nfl-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "Aucune règle ne correspond au port 5432 : la politique drop de la chaîne s’applique, sans réponse à l’émetteur.",
      "whyWrong": {
        "a": "C’est le contraire avec une politique drop.",
        "b": "Un paquet destiné au serveur ne passe pas par forward.",
        "c": "Il faudrait une action reject."
      }
    },
    "nfl-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Dans la famille inet, « ip protocol » ne correspond qu’à IPv4. Il faut aussi autoriser les types ICMPv6 nécessaires, dont la découverte de voisins."
    },
    "nfl-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "Vérifier la syntaxe avec « nft -c -f », conserver le jeu actuel et programmer un retour arrière automatique avant d’appliquer : une erreur se corrige seule.",
      "whyWrong": {
        "a": "Avec une politique drop, la session peut être coupée en cours de saisie.",
        "c": "Le redémarrage ne prévient aucune erreur.",
        "d": "La session en cours dépend justement de ce suivi."
      }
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
        "Retirer 22 de l’ensemble de la règle large : « tcp dport 443 accept ».",
        "Conserver la règle SSH restreinte à 10.0.99.0/24.",
        "Ajouter les types ICMPv6 nécessaires."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Tester chaque règle avec des paquets attendus acceptés et attendus refusés : un test uniquement positif n’aurait jamais révélé l’ouverture."
    }
  ]
};
