// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "b-pkt-q1",
    "prompt": "Sur un réseau commuté, que voit une capture lancée sur votre poste sans configuration particulière ?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’intégralité des conversations échangées par tous les postes du VLAN"
      },
      {
        "id": "b",
        "text": "Les seuls messages destinés au routeur voisin"
      },
      {
        "id": "c",
        "text": "Uniquement les paquets chiffrés des serveurs"
      },
      {
        "id": "d",
        "text": "Votre trafic, les diffusions et une partie du multicast"
      }
    ]
  },
  {
    "id": "b-pkt-q2",
    "prompt": "Quel est le rôle d’un port miroir ?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Chiffrer les trames avant leur enregistrement dans le fichier"
      },
      {
        "id": "b",
        "text": "Copier le trafic d’autres ports vers une sonde"
      },
      {
        "id": "c",
        "text": "Bloquer les paquets jugés malveillants"
      },
      {
        "id": "d",
        "text": "Attribuer des adresses aux postes analysés"
      }
    ]
  },
  {
    "id": "b-pkt-q3",
    "prompt": "Un port miroir très chargé peut abandonner des trames, la capture n’est alors pas complète.",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q4",
    "prompt": "Un paquet apparaît dans la capture du client mais pas dans celle du serveur. Que conclure ?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il est perdu ou filtré quelque part entre les deux points"
      },
      {
        "id": "b",
        "text": "Le client n’a en réalité jamais émis ce paquet"
      },
      {
        "id": "c",
        "text": "Le résolveur DNS a renvoyé une mauvaise réponse"
      },
      {
        "id": "d",
        "text": "L’application du serveur a refusé la demande après l’avoir reçue"
      }
    ]
  },
  {
    "id": "b-pkt-q5",
    "prompt": "Quelles informations noter avec une capture ? (plusieurs réponses)",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "L’heure et le filtre employé"
      },
      {
        "id": "b",
        "text": "Le point où elle a été prise"
      },
      {
        "id": "c",
        "text": "Le débit annoncé par le fournisseur"
      },
      {
        "id": "d",
        "text": "La marque de l’écran de l’analyste"
      }
    ]
  },
  {
    "id": "b-pkt-q6",
    "prompt": "Quelle différence sépare un filtre de capture d’un filtre d’affichage ?",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le premier chiffre le fichier de capture, le second le déchiffre ensuite"
      },
      {
        "id": "b",
        "text": "Le premier vise IPv4, le second uniquement IPv6"
      },
      {
        "id": "c",
        "text": "Le premier écarte définitivement, le second masque"
      },
      {
        "id": "d",
        "text": "Le premier est réservé aux équipements réseau"
      }
    ]
  },
  {
    "id": "b-pkt-q7",
    "prompt": "Quel filtre d’affichage Wireshark montre les paquets de l’hôte 10.0.0.5, en source ou en destination ?",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`ip.src == 10.0.0.5`"
      },
      {
        "id": "b",
        "text": "`addr: 10.0.0.5`"
      },
      {
        "id": "c",
        "text": "`host 10.0.0.5`"
      },
      {
        "id": "d",
        "text": "`ip.addr == 10.0.0.5`"
      }
    ]
  },
  {
    "id": "b-pkt-q8",
    "prompt": "Quel filtre de capture BPF enregistre tout sauf le SSH sur le port 22 ?",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`not port 22`"
      },
      {
        "id": "b",
        "text": "`port 22 off`"
      },
      {
        "id": "c",
        "text": "`drop ssh`"
      },
      {
        "id": "d",
        "text": "`tcp.port != 22`"
      }
    ]
  },
  {
    "id": "b-pkt-q9",
    "prompt": "Quelle option de tcpdump désactive la résolution des noms ? (avec le tiret)",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "b-pkt-q10",
    "prompt": "Quelle option de tcpdump écrit les paquets bruts dans un fichier ? (avec le tiret)",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "b-pkt-q11",
    "prompt": "Retirer un filtre d’affichage fait réapparaître les paquets masqués.",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q12",
    "prompt": "Quel filtre d’affichage isole les demandes d’ouverture de connexion TCP ?",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`tcp.flags.fin == 1 && tcp.flags.ack == 0`"
      },
      {
        "id": "b",
        "text": "`tcp.flags.syn == 1 && tcp.flags.ack == 0`"
      },
      {
        "id": "c",
        "text": "`tcp.flags.reset == 1 && tcp.flags.syn == 0`"
      },
      {
        "id": "d",
        "text": "`tcp.flags.syn == 1 && tcp.flags.ack == 1`"
      }
    ]
  },
  {
    "id": "b-pkt-q13",
    "prompt": "Quelle suite de drapeaux ouvre une connexion TCP ?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "RST, SYN-ACK, ACK"
      },
      {
        "id": "b",
        "text": "SYN, ACK, FIN-ACK"
      },
      {
        "id": "c",
        "text": "SYN, SYN-ACK, ACK"
      },
      {
        "id": "d",
        "text": "ACK, SYN, SYN-ACK"
      }
    ]
  },
  {
    "id": "b-pkt-q14",
    "prompt": "Que suggère une réponse RST-ACK à un SYN ?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le serveur accepte la demande et attend maintenant des données"
      },
      {
        "id": "b",
        "text": "Le port est fermé ou le trafic est rejeté"
      },
      {
        "id": "c",
        "text": "Le paquet SYN s’est perdu en chemin"
      },
      {
        "id": "d",
        "text": "La connexion est déjà établie et saine"
      }
    ]
  },
  {
    "id": "b-pkt-q15",
    "prompt": "Des SYN sont retransmis sans aucune réponse. Quelle hypothèse est cohérente ?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le serveur a fermé proprement la session"
      },
      {
        "id": "b",
        "text": "Le certificat TLS présenté par le serveur a expiré"
      },
      {
        "id": "c",
        "text": "Un pare-feu les jette silencieusement"
      },
      {
        "id": "d",
        "text": "L’application a renvoyé une erreur HTTP 500"
      }
    ]
  },
  {
    "id": "b-pkt-q16",
    "prompt": "Un destinataire annonce une fenêtre TCP à zéro. Que signifie ce signal ?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il ne peut plus recevoir de données pour le moment"
      },
      {
        "id": "b",
        "text": "Il a détecté une attaque sur le flux en cours"
      },
      {
        "id": "c",
        "text": "Il souhaite fermer définitivement la connexion en cours"
      },
      {
        "id": "d",
        "text": "Il demande de passer du TCP vers le UDP"
      }
    ]
  },
  {
    "id": "b-pkt-q17",
    "prompt": "Une fermeture TCP normale utilise le drapeau FIN dans chaque sens.",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q18",
    "prompt": "Quels éléments identifient un flux TCP ? (plusieurs réponses)",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Le nom de l’utilisateur connecté"
      },
      {
        "id": "b",
        "text": "Les deux ports"
      },
      {
        "id": "c",
        "text": "Le protocole de transport"
      },
      {
        "id": "d",
        "text": "Les deux adresses IP"
      },
      {
        "id": "e",
        "text": "La taille de l’écran du client"
      }
    ]
  },
  {
    "id": "b-pkt-q19",
    "prompt": "De nombreuses retransmissions sur un même flux orientent vers quelle cause ?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une zone DNS mal déclarée sur le serveur interrogé"
      },
      {
        "id": "b",
        "text": "Un mot de passe saisi de façon erronée"
      },
      {
        "id": "c",
        "text": "Une version trop récente du navigateur"
      },
      {
        "id": "d",
        "text": "Des pertes ou une saturation sur le chemin"
      }
    ]
  },
  {
    "id": "b-pkt-q20",
    "prompt": "Que signifie une réponse DNS NXDOMAIN ?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le serveur web demandé est éteint"
      },
      {
        "id": "b",
        "text": "Le port 53 est bloqué par le client"
      },
      {
        "id": "c",
        "text": "La réponse est chiffrée de bout en bout"
      },
      {
        "id": "d",
        "text": "Le nom demandé n’existe pas"
      }
    ]
  },
  {
    "id": "b-pkt-q21",
    "prompt": "Dans un flux HTTPS capturé, qu’est-ce qui reste souvent visible à l’ouverture TLS ?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nom du serveur indiqué par le champ SNI"
      },
      {
        "id": "b",
        "text": "Les cookies de session de l’utilisateur"
      },
      {
        "id": "c",
        "text": "Le contenu complet de la page demandée"
      },
      {
        "id": "d",
        "text": "Le mot de passe saisi dans le formulaire"
      }
    ]
  },
  {
    "id": "b-pkt-q22",
    "prompt": "Le chiffrement TLS masque aussi les adresses IP et les volumes échangés.",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q23",
    "prompt": "Des requêtes DNS longues et très nombreuses visent des sous-domaines aléatoires d’un même domaine. Quelle conduite adopter ?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ignorer, car le DNS ne transporte aucune donnée"
      },
      {
        "id": "b",
        "text": "Déclarer immédiatement une exfiltration confirmée"
      },
      {
        "id": "c",
        "text": "Corréler avec le poste et le processus avant de conclure"
      },
      {
        "id": "d",
        "text": "Désactiver le résolveur de toute l’entreprise"
      }
    ]
  },
  {
    "id": "b-pkt-q24",
    "prompt": "Quel effet a le DNS chiffré (DoH ou DoT) sur une capture réseau ?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le port 53 en clair est davantage utilisé"
      },
      {
        "id": "b",
        "text": "Les noms demandés ne sont plus lisibles directement"
      },
      {
        "id": "c",
        "text": "Les adresses IP du client deviennent anonymes"
      },
      {
        "id": "d",
        "text": "Les connexions vers les serveurs disparaissent"
      }
    ]
  },
  {
    "id": "b-pkt-q25",
    "prompt": "Sur quel port le DNS classique fonctionne-t-il ?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "b-pkt-q26",
    "prompt": "Avant de capturer sur un réseau d’entreprise, que faut-il avoir ?",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un accès physique à une prise réseau libre"
      },
      {
        "id": "b",
        "text": "Une simple curiosité personnelle pour un problème récemment signalé"
      },
      {
        "id": "c",
        "text": "Une autorisation précisant le périmètre et la durée"
      },
      {
        "id": "d",
        "text": "Une version récente de l’analyseur installé"
      }
    ]
  },
  {
    "id": "b-pkt-q27",
    "prompt": "Pourquoi traiter un fichier de capture comme une donnée sensible ?",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il peut contenir identifiants et données personnelles"
      },
      {
        "id": "b",
        "text": "Il modifie la configuration des équipements observés"
      },
      {
        "id": "c",
        "text": "Il ne peut être ouvert qu’une seule fois"
      },
      {
        "id": "d",
        "text": "Il ralentit le réseau tant qu’il existe"
      }
    ]
  },
  {
    "id": "b-pkt-q28",
    "prompt": "Quelles pratiques réduisent le risque lié à une capture ? (plusieurs réponses)",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Capturer en continu sans limite de durée"
      },
      {
        "id": "b",
        "text": "Fixer une date de suppression du fichier"
      },
      {
        "id": "c",
        "text": "Filtrer au plus juste dès la capture"
      },
      {
        "id": "d",
        "text": "Déposer le fichier sur un partage public"
      }
    ]
  },
  {
    "id": "b-pkt-q29",
    "prompt": "Envoyer une capture brute à un service d’analyse en ligne est sans conséquence.",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q30",
    "prompt": "Une capture pourrait servir de preuve. Quelle démarche préserve sa valeur ?",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Renommer le fichier après chaque lecture"
      },
      {
        "id": "b",
        "text": "Calculer son empreinte et analyser une copie"
      },
      {
        "id": "c",
        "text": "Supprimer d’abord les paquets jugés inutiles"
      },
      {
        "id": "d",
        "text": "La modifier pour masquer les horaires"
      }
    ]
  },
  {
    "id": "b-pkt-q31",
    "prompt": "De part et d’autre d’une traduction d’adresses (NAT), que constate-t-on ?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le trafic UDP devient du trafic TCP"
      },
      {
        "id": "b",
        "text": "Les numéros de port disparaissent toujours"
      },
      {
        "id": "c",
        "text": "Les paquets sont entièrement déchiffrés"
      },
      {
        "id": "d",
        "text": "La même connexion porte des adresses différentes"
      }
    ]
  },
  {
    "id": "b-pkt-q32",
    "prompt": "Quel outil en ligne de commande est le plus courant pour capturer sous Linux ?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "traceroute"
      },
      {
        "id": "b",
        "text": "netstat"
      },
      {
        "id": "c",
        "text": "tcpdump"
      },
      {
        "id": "d",
        "text": "hostname"
      }
    ]
  },
  {
    "id": "b-pkt-q33",
    "prompt": "Quel filtre de capture BPF ne garde que le trafic vers ou depuis le réseau 10.0.0.0/24 ?",
    "skills": [
      "b-pkt-filter"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`ip.addr == 10.0.0.0/24`"
      },
      {
        "id": "b",
        "text": "`subnet == 10.0.0.0/24`"
      },
      {
        "id": "c",
        "text": "`range 10.0.0.0 to 10.0.0.255`"
      },
      {
        "id": "d",
        "text": "`net 10.0.0.0/24`"
      }
    ]
  },
  {
    "id": "b-pkt-q34",
    "prompt": "Dans la sortie de tcpdump, que désigne `Flags [P.]` ?",
    "skills": [
      "b-pkt-tcp"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Fermeture puis réinitialisation"
      },
      {
        "id": "b",
        "text": "PSH et ACK"
      },
      {
        "id": "c",
        "text": "SYN et un acquittement"
      },
      {
        "id": "d",
        "text": "Paquet perdu puis retransmis"
      }
    ]
  },
  {
    "id": "b-pkt-q35",
    "prompt": "Quel enregistrement DNS associe un nom à une adresse IPv6 ?",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "AAAA"
      },
      {
        "id": "b",
        "text": "PTR (résolution inverse)"
      },
      {
        "id": "c",
        "text": "MX"
      },
      {
        "id": "d",
        "text": "A"
      }
    ]
  },
  {
    "id": "b-pkt-q36",
    "prompt": "Quel avantage un TAP présente-t-il sur un port miroir ?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il ne dépend pas de la charge du commutateur"
      },
      {
        "id": "b",
        "text": "Il déchiffre automatiquement le trafic observé"
      },
      {
        "id": "c",
        "text": "Il filtre les attaques avant qu’elles arrivent"
      },
      {
        "id": "d",
        "text": "Il supprime le besoin de toute autorisation"
      }
    ]
  },
  {
    "id": "b-pkt-q37",
    "prompt": "Une connexion à intervalle parfaitement régulier prouve à elle seule la présence d’un logiciel malveillant.",
    "skills": [
      "b-pkt-proto"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "b-pkt-q38",
    "prompt": "Que faire d’une capture une fois le dépannage terminé ?",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’envoyer par messagerie à toute l’équipe"
      },
      {
        "id": "b",
        "text": "La supprimer selon la règle de conservation"
      },
      {
        "id": "c",
        "text": "La publier pour aider d’autres administrateurs"
      },
      {
        "id": "d",
        "text": "La garder indéfiniment sur le poste personnel"
      }
    ]
  },
  {
    "id": "b-pkt-q39",
    "prompt": "Un utilisateur dit « l’application est lente ». Décrivez comment une capture aide à séparer le réseau, le serveur et le client.",
    "skills": [
      "b-pkt-tcp",
      "b-pkt-capture"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "b-pkt-q40",
    "prompt": "Un responsable demande de « capturer tout le trafic d’un salarié pendant un mois ». Que répondez-vous ?",
    "skills": [
      "b-pkt-ethics"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "b-pkt-q41",
    "prompt": "Pourquoi ne pas ouvrir une capture non fiable avec les droits d’administrateur ?",
    "skills": [
      "b-pkt-capture"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’analyseur refuse alors d’appliquer les filtres"
      },
      {
        "id": "b",
        "text": "Le fichier serait automatiquement renvoyé sur le réseau"
      },
      {
        "id": "c",
        "text": "Les droits élevés effacent les horodatages des paquets"
      },
      {
        "id": "d",
        "text": "Un paquet piégé pourrait exploiter l’analyseur"
      }
    ]
  }
];
