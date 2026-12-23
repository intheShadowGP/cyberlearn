import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "c-linux-reseau-nftables",
  "practice": {
    "lire-regles": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Tous les ports TCP, depuis n’importe quelle adresse IPv4 ou IPv6.",
            "La règle large accepte déjà le port 22 avant qu’on l’atteigne.",
            "Supprimer la plage et autoriser uniquement les ports nécessaires, plus la boucle locale."
          ]
        }
      ]
    },
    "ouvrir-base": {
      "blocks": [
        {
          "t": "code",
          "lang": "text",
          "code": "tcp dport 5432 ip saddr 198.51.100.10 accept"
        },
        {
          "t": "list",
          "items": [
            "Dans la chaîne d’entrée à politique drop, après le suivi d’état.",
            "Connexion depuis le serveur applicatif, puis échec attendu depuis une autre machine."
          ]
        }
      ]
    },
    "labo-nftables-review": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "SSH doit disparaître de la règle large ; ICMPv6 doit être traité.",
            "Essais négatifs : SSH depuis une adresse extérieure, port de base de données."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "La politique par défaut refuse ; on autorise les connexions établies, HTTPS et l’administration depuis le seul réseau prévu.",
            "Un retour automatique après délai évite de se couper l’accès."
          ]
        }
      ]
    }
  }
};
