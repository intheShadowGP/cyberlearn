// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "c-nft-q1",
    "prompt": "Quelle commande liste les services en écoute avec leur processus ?",
    "skills": [
      "c-nft-inventory"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "df -h --total"
      },
      {
        "id": "b",
        "text": "ping -c 4 localhost"
      },
      {
        "id": "c",
        "text": "ls -la /etc"
      },
      {
        "id": "d",
        "text": "ss -tulpn"
      }
    ]
  },
  {
    "id": "c-nft-q2",
    "prompt": "Un service écoute sur 127.0.0.1. Qui peut le joindre directement ?",
    "skills": [
      "c-nft-inventory"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Seulement la machine elle-même"
      },
      {
        "id": "b",
        "text": "Tout le réseau local de l’entreprise"
      },
      {
        "id": "c",
        "text": "N’importe quel hôte sur Internet"
      },
      {
        "id": "d",
        "text": "Uniquement le routeur par défaut"
      }
    ]
  },
  {
    "id": "c-nft-q3",
    "prompt": "Désactiver un service inutile est préférable à le masquer derrière une règle de pare-feu.",
    "skills": [
      "c-nft-inventory"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q4",
    "prompt": "Que doit décrire une matrice de flux avant d’écrire les règles ?",
    "skills": [
      "c-nft-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La liste des paquets logiciels installés"
      },
      {
        "id": "b",
        "text": "La marque et le modèle de chaque carte réseau"
      },
      {
        "id": "c",
        "text": "Qui doit joindre quel service et pourquoi"
      },
      {
        "id": "d",
        "text": "Le prix d’achat de chaque serveur"
      }
    ]
  },
  {
    "id": "c-nft-q5",
    "prompt": "Quelles adresses d’écoute exposent un service sur toutes les interfaces ? (plusieurs réponses)",
    "skills": [
      "c-nft-inventory"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "[::]"
      },
      {
        "id": "b",
        "text": "127.0.0.1"
      },
      {
        "id": "c",
        "text": "0.0.0.0"
      },
      {
        "id": "d",
        "text": "[::1]"
      }
    ]
  },
  {
    "id": "c-nft-q6",
    "prompt": "Dans nftables, qu’est-ce qui contient directement les règles ?",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un journal"
      },
      {
        "id": "b",
        "text": "Une chaîne"
      },
      {
        "id": "c",
        "text": "Une interface"
      },
      {
        "id": "d",
        "text": "Un processus"
      }
    ]
  },
  {
    "id": "c-nft-q7",
    "prompt": "Quel est l’intérêt de la famille inet ?",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle accélère la carte réseau"
      },
      {
        "id": "b",
        "text": "Une même table filtre IPv4 et IPv6"
      },
      {
        "id": "c",
        "text": "Elle bloque automatiquement les attaques"
      },
      {
        "id": "d",
        "text": "Elle chiffre tout le trafic sortant de la machine"
      }
    ]
  },
  {
    "id": "c-nft-q8",
    "prompt": "À quel point d’accroche filtrer les connexions destinées à la machine ?",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "postrouting"
      },
      {
        "id": "b",
        "text": "output"
      },
      {
        "id": "c",
        "text": "input"
      },
      {
        "id": "d",
        "text": "forward"
      }
    ]
  },
  {
    "id": "c-nft-q9",
    "prompt": "Que fait le verdict drop ?",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il renvoie le paquet en boucle"
      },
      {
        "id": "b",
        "text": "Il accepte le paquet puis le note dans un journal"
      },
      {
        "id": "c",
        "text": "Il répond par un message de refus"
      },
      {
        "id": "d",
        "text": "Il jette le paquet sans répondre"
      }
    ]
  },
  {
    "id": "c-nft-q10",
    "prompt": "Une règle « accept » large précède une règle « drop » précise. Que se passe-t-il ?",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La règle précise n’est jamais atteinte"
      },
      {
        "id": "b",
        "text": "Les deux s’annulent mutuellement"
      },
      {
        "id": "c",
        "text": "Le noyau refuse de charger le jeu"
      },
      {
        "id": "d",
        "text": "La règle la plus précise finit toujours par l’emporter"
      }
    ]
  },
  {
    "id": "c-nft-q11",
    "prompt": "Comment appelle-t-on l’action par défaut d’une chaîne quand aucune règle n’a tranché ? (mot anglais : p…)",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "c-nft-q12",
    "prompt": "Une règle « reject » informe l’émetteur du refus, contrairement à « drop ».",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q13",
    "prompt": "Quel principe suit un filtrage à refus par défaut ?",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Autoriser le nécessaire, refuser le reste"
      },
      {
        "id": "b",
        "text": "Accepter tout le trafic sauf les menaces déjà connues"
      },
      {
        "id": "c",
        "text": "Ouvrir puis fermer chaque nuit"
      },
      {
        "id": "d",
        "text": "Bloquer uniquement les gros paquets"
      }
    ]
  },
  {
    "id": "c-nft-q14",
    "prompt": "À quoi sert la règle « ct state established,related accept » ?",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Chiffrer les connexions déjà établies"
      },
      {
        "id": "b",
        "text": "Laisser entrer les réponses aux échanges ouverts"
      },
      {
        "id": "c",
        "text": "Couper les sessions trop anciennes"
      },
      {
        "id": "d",
        "text": "Autoriser sans contrôle toute nouvelle connexion entrante"
      }
    ]
  },
  {
    "id": "c-nft-q15",
    "prompt": "Après un refus par défaut, IPv6 ne fonctionne plus du tout. Cause probable ?",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La famille inet traite IPv4 aussi"
      },
      {
        "id": "b",
        "text": "La boucle locale a été autorisée"
      },
      {
        "id": "c",
        "text": "L’ICMPv6 nécessaire a été bloqué"
      },
      {
        "id": "d",
        "text": "Le port 443 est resté ouvert"
      }
    ]
  },
  {
    "id": "c-nft-q16",
    "prompt": "Restreindre le trafic sortant peut gêner un intrus qui veut télécharger des outils.",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q17",
    "prompt": "Quelle règle autorise SSH seulement depuis le réseau 192.0.2.0/24 ?",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "udp dport 22 ip saddr 192.0.2.0/24 accept"
      },
      {
        "id": "b",
        "text": "tcp sport 22 ip saddr 192.0.2.0/24 accept"
      },
      {
        "id": "c",
        "text": "tcp dport 22 ip daddr 192.0.2.0/24 accept"
      },
      {
        "id": "d",
        "text": "tcp dport 22 ip saddr 192.0.2.0/24 accept"
      }
    ]
  },
  {
    "id": "c-nft-q18",
    "prompt": "Quelles règles figurent dans un filtrage entrant raisonnable ? (plusieurs réponses)",
    "skills": [
      "c-nft-policy"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Accepter les connexions établies"
      },
      {
        "id": "b",
        "text": "Accepter tout paquet invalide"
      },
      {
        "id": "c",
        "text": "Accepter tous les ports TCP"
      },
      {
        "id": "d",
        "text": "Accepter la boucle locale"
      },
      {
        "id": "e",
        "text": "Autoriser les services nécessaires"
      }
    ]
  },
  {
    "id": "c-nft-q19",
    "prompt": "Quel est le principal risque d’appliquer « policy drop » par SSH ?",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Couper son propre accès à distance"
      },
      {
        "id": "b",
        "text": "Changer le mot de passe root"
      },
      {
        "id": "c",
        "text": "Arrêter l’horloge du système"
      },
      {
        "id": "d",
        "text": "Effacer définitivement le disque du serveur distant"
      }
    ]
  },
  {
    "id": "c-nft-q20",
    "prompt": "Que fait « nft -c -f fichier » ?",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il compile le noyau du système"
      },
      {
        "id": "b",
        "text": "Il vérifie le fichier sans l’appliquer"
      },
      {
        "id": "c",
        "text": "Il applique le fichier puis le supprime du disque"
      },
      {
        "id": "d",
        "text": "Il copie les règles sur un autre hôte"
      }
    ]
  },
  {
    "id": "c-nft-q21",
    "prompt": "Pourquoi programmer un retour arrière avant d’appliquer des règles à distance ?",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nouveau jeu devient permanent beaucoup plus vite"
      },
      {
        "id": "b",
        "text": "Les journaux sont alors désactivés"
      },
      {
        "id": "c",
        "text": "L’ancien jeu revient même si l’accès est perdu"
      },
      {
        "id": "d",
        "text": "La politique devient accept pour toujours"
      }
    ]
  },
  {
    "id": "c-nft-q22",
    "prompt": "Le chargement d’un jeu complet avec nft -f est atomique.",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q23",
    "prompt": "Faire gérer les règles par deux outils de pare-feu à la fois renforce la sécurité.",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q24",
    "prompt": "Comment confirmer que la nouvelle règle SSH fonctionne sans risque ?",
    "skills": [
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Fermer la session actuelle avant d’essayer la suivante"
      },
      {
        "id": "b",
        "text": "Supprimer le retour arrière avant l’essai"
      },
      {
        "id": "c",
        "text": "Redémarrer le serveur sans tester"
      },
      {
        "id": "d",
        "text": "Ouvrir une seconde connexion en gardant la première"
      }
    ]
  },
  {
    "id": "c-nft-q25",
    "prompt": "Comment prouver qu’un port est bien fermé ?",
    "skills": [
      "c-nft-verify"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Regarder la date du fichier"
      },
      {
        "id": "b",
        "text": "Essayer de s’y connecter depuis une autre machine"
      },
      {
        "id": "c",
        "text": "Compter les lignes de la configuration"
      },
      {
        "id": "d",
        "text": "Relire attentivement le fichier de règles deux fois"
      }
    ]
  },
  {
    "id": "c-nft-q26",
    "prompt": "Pourquoi limiter le débit de la journalisation des refus ?",
    "skills": [
      "c-nft-verify"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un balayage pourrait remplir le disque"
      },
      {
        "id": "b",
        "text": "La limite rend les règles plus permissives"
      },
      {
        "id": "c",
        "text": "Les compteurs cesseraient de fonctionner"
      },
      {
        "id": "d",
        "text": "Le noyau interdit tout journal"
      }
    ]
  },
  {
    "id": "c-nft-q27",
    "prompt": "Quel mot-clé ajouter à une règle pour compter les paquets traités ?",
    "skills": [
      "c-nft-verify"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "c-nft-q28",
    "prompt": "Les règles disparaissent au redémarrage. Qu’a-t-on oublié ?",
    "skills": [
      "c-nft-verify"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Autoriser la boucle locale"
      },
      {
        "id": "b",
        "text": "Ajouter un compteur à chacune des règles écrites"
      },
      {
        "id": "c",
        "text": "Changer la priorité de la chaîne"
      },
      {
        "id": "d",
        "text": "Les enregistrer et activer leur chargement"
      }
    ]
  },
  {
    "id": "c-nft-q29",
    "prompt": "Un port publié par un conteneur passe forcément par la chaîne d’entrée que vous avez écrite.",
    "skills": [
      "c-nft-verify"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q30",
    "prompt": "Le compteur de la règle HTTPS reste à zéro alors que des clients se plaignent. Que conclure ?",
    "skills": [
      "c-nft-verify",
      "c-nft-policy"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le disque du serveur est plein"
      },
      {
        "id": "b",
        "text": "La règle fonctionne parfaitement"
      },
      {
        "id": "c",
        "text": "Les paquets n’atteignent pas cette règle"
      },
      {
        "id": "d",
        "text": "Le chiffrement utilisé par les clients est cassé"
      }
    ]
  },
  {
    "id": "c-nft-q31",
    "prompt": "Que vérifier après un changement de filtrage ? (plusieurs réponses)",
    "skills": [
      "c-nft-verify",
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les ports interdits restent fermés"
      },
      {
        "id": "b",
        "text": "Le nom de l’ordinateur du collègue"
      },
      {
        "id": "c",
        "text": "Les services attendus répondent"
      },
      {
        "id": "d",
        "text": "Le fichier de règles a changé de date"
      },
      {
        "id": "e",
        "text": "Les règles reviennent au redémarrage"
      }
    ]
  },
  {
    "id": "c-nft-q32",
    "prompt": "Vous devez durcir le pare-feu d’un serveur distant en production. Décrivez votre méthode.",
    "skills": [
      "c-nft-policy",
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "c-nft-q33",
    "prompt": "Un scan externe montre un port ouvert que votre fichier de règles n’autorise pas. Comment enquêter ?",
    "skills": [
      "c-nft-inventory",
      "c-nft-verify"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "c-nft-q34",
    "prompt": "Que fait la commande « nft list ruleset » ?",
    "skills": [
      "c-nft-structure",
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle enregistre les règles au démarrage"
      },
      {
        "id": "b",
        "text": "Elle affiche les règles actuellement chargées"
      },
      {
        "id": "c",
        "text": "Elle supprime d’un coup toutes les règles actives"
      },
      {
        "id": "d",
        "text": "Elle teste les ports depuis l’extérieur"
      }
    ]
  },
  {
    "id": "c-nft-q35",
    "prompt": "Qu’apporte un pare-feu d’hôte en plus du pare-feu réseau ?",
    "skills": [
      "c-nft-inventory",
      "c-nft-policy"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le chiffrement de tous les disques"
      },
      {
        "id": "b",
        "text": "Une sauvegarde automatique du serveur"
      },
      {
        "id": "c",
        "text": "Une protection même contre les voisins du réseau"
      },
      {
        "id": "d",
        "text": "La suppression du besoin de toute mise à jour"
      }
    ]
  },
  {
    "id": "c-nft-q36",
    "prompt": "Une table de famille ip filtre aussi le trafic IPv6.",
    "skills": [
      "c-nft-structure"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q37",
    "prompt": "Une base de données n’est utilisée que par un site installé sur le même serveur. Meilleure mesure ?",
    "skills": [
      "c-nft-inventory",
      "c-nft-safety"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La faire écouter sur la boucle locale"
      },
      {
        "id": "b",
        "text": "Retirer son mot de passe"
      },
      {
        "id": "c",
        "text": "L’exposer sur toutes les interfaces du serveur"
      },
      {
        "id": "d",
        "text": "Changer son numéro de port"
      }
    ]
  },
  {
    "id": "c-nft-q38",
    "prompt": "À quoi sert le mot-clé comment dans une règle ?",
    "skills": [
      "c-nft-structure",
      "c-nft-verify"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Chiffrer le contenu de la règle"
      },
      {
        "id": "b",
        "text": "Désactiver temporairement la règle"
      },
      {
        "id": "c",
        "text": "Rendre la règle prioritaire"
      },
      {
        "id": "d",
        "text": "Garder la raison de l’ouverture"
      }
    ]
  },
  {
    "id": "c-nft-q39",
    "prompt": "Un pare-feu local rend inutile la mise à jour des services qu’il autorise.",
    "skills": [
      "c-nft-policy",
      "c-nft-inventory"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q40",
    "prompt": "Une mise à jour réactive un service oublié sur un serveur à refus par défaut. Effet immédiat ?",
    "skills": [
      "c-nft-policy",
      "c-nft-safety"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La mise à jour est annulée par le noyau"
      },
      {
        "id": "b",
        "text": "Il écoute mais reste injoignable du réseau"
      },
      {
        "id": "c",
        "text": "Le pare-feu se désactive automatiquement"
      },
      {
        "id": "d",
        "text": "Il devient accessible depuis tout Internet"
      }
    ]
  },
  {
    "id": "c-nft-q41",
    "prompt": "Une règle « counter drop » compte les paquets puis les jette.",
    "skills": [
      "c-nft-verify",
      "c-nft-structure"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-nft-q42",
    "prompt": "Pourquoi conserver le fichier de règles dans un dépôt versionné ?",
    "skills": [
      "c-nft-safety",
      "c-nft-verify"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Remplacer la sauvegarde des données"
      },
      {
        "id": "b",
        "text": "Éviter de tester depuis l’extérieur"
      },
      {
        "id": "c",
        "text": "Charger les règles plus rapidement"
      },
      {
        "id": "d",
        "text": "Voir les changements et revenir en arrière"
      }
    ]
  }
];
