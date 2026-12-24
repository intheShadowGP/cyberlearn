// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "rdiag-q1",
    "prompt": "Que faut-il faire en premier face à « le réseau ne marche pas » ?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Redémarrer le commutateur le plus proche du poste"
      },
      {
        "id": "b",
        "text": "Préciser qui est touché et depuis quand"
      },
      {
        "id": "c",
        "text": "Désactiver le pare-feu du poste concerné"
      },
      {
        "id": "d",
        "text": "Réinstaller le pilote de la carte réseau"
      }
    ]
  },
  {
    "id": "rdiag-q2",
    "prompt": "Une connexion TCP vers le serveur réussit. Qu’en déduire ?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nom DNS du serveur est forcément correct"
      },
      {
        "id": "b",
        "text": "Aucun paquet n’est perdu sur ce chemin"
      },
      {
        "id": "c",
        "text": "L’application répond correctement aux requêtes"
      },
      {
        "id": "d",
        "text": "Le lien, l’adressage et le routage fonctionnent"
      }
    ]
  },
  {
    "id": "rdiag-q3",
    "prompt": "Modifier plusieurs réglages en même temps accélère et fiabilise le diagnostic.",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q4",
    "prompt": "Une hypothèse utile prédit un résultat qu’un test peut contredire.",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q5",
    "prompt": "Quelle stratégie convient quand une seule application est en défaut ?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Partir de l’application puis descendre"
      },
      {
        "id": "b",
        "text": "Remplacer le routeur principal du site"
      },
      {
        "id": "c",
        "text": "Vérifier d’abord tous les câbles de tout le bâtiment"
      },
      {
        "id": "d",
        "text": "Réattribuer toutes les adresses du réseau"
      }
    ]
  },
  {
    "id": "rdiag-q6",
    "prompt": "Que doit contenir le compte rendu d’une panne résolue ?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "rdiag-q7",
    "prompt": "Un poste affiche l’adresse 169.254.31.7. Qu’est-ce que cela indique ?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le serveur DNS du réseau est arrêté"
      },
      {
        "id": "b",
        "text": "Le poste utilise une adresse publique"
      },
      {
        "id": "c",
        "text": "Aucune réponse DHCP n’a été obtenue"
      },
      {
        "id": "d",
        "text": "La passerelle filtre tout le trafic sortant"
      }
    ]
  },
  {
    "id": "rdiag-q8",
    "prompt": "Que montre cette table de voisinage pour la passerelle 192.0.2.1 ?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "192.0.2.1 dev eth0 FAILED"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Son nom DNS ne peut pas être résolu"
      },
      {
        "id": "b",
        "text": "Elle est jointe et fonctionne normalement"
      },
      {
        "id": "c",
        "text": "Elle répond mais refuse les connexions TCP"
      },
      {
        "id": "d",
        "text": "Elle ne répond pas à la résolution ARP"
      }
    ]
  },
  {
    "id": "rdiag-q9",
    "prompt": "Un masque trop large est configuré sur un poste. Quel effet typique ?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il ne peut plus résoudre aucun nom de domaine"
      },
      {
        "id": "b",
        "text": "Il cherche en ARP des hôtes distants"
      },
      {
        "id": "c",
        "text": "Il perd son adresse au bout de quelques minutes"
      },
      {
        "id": "d",
        "text": "Il envoie tout le trafic local à la passerelle"
      }
    ]
  },
  {
    "id": "rdiag-q10",
    "prompt": "Une adresse matérielle de passerelle qui change peut signaler un doublon d’adresse ou une usurpation ARP.",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q11",
    "prompt": "Une adresse de lien local permet de joindre des sites sur Internet.",
    "skills": [
      "diag-local"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q12",
    "prompt": "Quelle commande Windows affiche adresse, masque, passerelle et serveurs DNS en détail ?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "rdiag-q13",
    "prompt": "Quels éléments vérifier sur un port de commutateur pour un poste sans connectivité ?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Le VLAN d’appartenance du port"
      },
      {
        "id": "b",
        "text": "L’évolution des compteurs d’erreurs"
      },
      {
        "id": "c",
        "text": "La version du navigateur de l’utilisateur"
      },
      {
        "id": "d",
        "text": "L’état du lien et la vitesse négociée"
      }
    ]
  },
  {
    "id": "rdiag-q14",
    "prompt": "Un serveur ne répond pas au ping. Quelle conclusion est correcte ?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le serveur est certainement éteint"
      },
      {
        "id": "b",
        "text": "Le câble du serveur est débranché"
      },
      {
        "id": "c",
        "text": "Rien ne prouve qu’il est arrêté"
      },
      {
        "id": "d",
        "text": "Aucun de ses ports TCP ne répondra"
      }
    ]
  },
  {
    "id": "rdiag-q15",
    "prompt": "Comment lire cette trace ?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "1  192.0.2.1\n2  * * *\n3  203.0.113.10"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le saut 2 ne répond pas, le chemin continue"
      },
      {
        "id": "b",
        "text": "Une boucle de routage se produit au saut 2"
      },
      {
        "id": "c",
        "text": "La destination est injoignable sur ce port"
      },
      {
        "id": "d",
        "text": "Le chemin est coupé au deuxième routeur"
      }
    ]
  },
  {
    "id": "rdiag-q16",
    "prompt": "Sur quoi repose le fonctionnement de traceroute ?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La lecture des tables de routage distantes"
      },
      {
        "id": "b",
        "text": "Un balayage de tous les ports du chemin"
      },
      {
        "id": "c",
        "text": "Des paquets dont le TTL augmente pas à pas"
      },
      {
        "id": "d",
        "text": "Une requête au serveur DNS de chaque saut"
      }
    ]
  },
  {
    "id": "rdiag-q17",
    "prompt": "La connexion s’établit à travers un tunnel, mais les gros transferts se figent. Cause probable ?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "MTU réduite et messages ICMP filtrés"
      },
      {
        "id": "b",
        "text": "Adresse IP du client en double"
      },
      {
        "id": "c",
        "text": "Port du service fermé sur le serveur"
      },
      {
        "id": "d",
        "text": "Nom DNS absent de la zone interne"
      }
    ]
  },
  {
    "id": "rdiag-q18",
    "prompt": "Le chemin de retour d’un paquet est toujours identique à celui de l’aller.",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q19",
    "prompt": "Une règle temporaire ciblée est préférable à la désactivation complète du pare-feu pour un test.",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q20",
    "prompt": "Le serveur reçoit les SYN et répond, le client ne reçoit rien. Où chercher ?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Dans le certificat TLS du serveur web"
      },
      {
        "id": "b",
        "text": "Dans le cache DNS du poste client"
      },
      {
        "id": "c",
        "text": "Dans la configuration de l’application"
      },
      {
        "id": "d",
        "text": "Sur le chemin de retour vers le client"
      }
    ]
  },
  {
    "id": "rdiag-q21",
    "prompt": "Quels résultats sont compatibles avec un filtrage qui jette les paquets en silence ?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Le serveur renvoie une page d’erreur 500"
      },
      {
        "id": "b",
        "text": "Le client reçoit immédiatement un RST"
      },
      {
        "id": "c",
        "text": "La tentative de connexion expire"
      },
      {
        "id": "d",
        "text": "La capture montre des SYN retransmis"
      }
    ]
  },
  {
    "id": "rdiag-q22",
    "prompt": "« Connection refused » signifie le plus souvent que :",
    "skills": [
      "diag-service"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nom demandé n’existe pas dans le DNS"
      },
      {
        "id": "b",
        "text": "La machine répond, le port est fermé"
      },
      {
        "id": "c",
        "text": "La machine est éteinte ou débranchée du réseau"
      },
      {
        "id": "d",
        "text": "Le certificat présenté par le serveur a expiré"
      }
    ]
  },
  {
    "id": "rdiag-q23",
    "prompt": "`dig` renvoie NXDOMAIN. Qu’est-ce que cela veut dire ?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le serveur interrogé a échoué à répondre"
      },
      {
        "id": "b",
        "text": "Le serveur dit que le nom n’existe pas"
      },
      {
        "id": "c",
        "text": "Le serveur interrogé n’a pas pu être joint"
      },
      {
        "id": "d",
        "text": "Le nom existe mais le port 443 est fermé"
      }
    ]
  },
  {
    "id": "rdiag-q24",
    "prompt": "Un service répond en local mais pas depuis le réseau. Que vérifier en premier sur le serveur ?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La version du protocole HTTP du client"
      },
      {
        "id": "b",
        "text": "La taille du disque contenant les journaux"
      },
      {
        "id": "c",
        "text": "La résolution inverse de chaque client"
      },
      {
        "id": "d",
        "text": "L’adresse d’écoute et le pare-feu"
      }
    ]
  },
  {
    "id": "rdiag-q25",
    "prompt": "Où se situe la panne ?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "* Connected to app.exemple.test (203.0.113.10) port 443\n* SSL certificate problem: certificate has expired"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Dans la résolution du nom demandé"
      },
      {
        "id": "b",
        "text": "Dans le port fermé côté serveur"
      },
      {
        "id": "c",
        "text": "Dans la validation du certificat TLS"
      },
      {
        "id": "d",
        "text": "Dans la route vers le serveur distant"
      }
    ]
  },
  {
    "id": "rdiag-q26",
    "prompt": "Utiliser `curl -k` répare un problème de certificat.",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q27",
    "prompt": "Tester l’adresse IP puis le nom permet d’isoler un problème de résolution.",
    "skills": [
      "diag-service"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q28",
    "prompt": "Quelle commande Linux, avec les options `-ltnp`, liste les ports TCP en écoute ? (deux lettres)",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "rdiag-q29",
    "prompt": "Le résolveur DNS d’un poste a changé sans demande. Quel est le bon réflexe ?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Relever l’état et alerter avant de corriger"
      },
      {
        "id": "b",
        "text": "Remettre l’ancienne valeur et ne rien dire"
      },
      {
        "id": "c",
        "text": "Réinstaller le système sans attendre"
      },
      {
        "id": "d",
        "text": "Vider les journaux pour repartir de zéro"
      }
    ]
  },
  {
    "id": "rdiag-q30",
    "prompt": "Pourquoi conserver des mesures en temps normal ?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour éviter de synchroniser les horloges"
      },
      {
        "id": "b",
        "text": "Pour garantir qu’aucune panne ne survient"
      },
      {
        "id": "c",
        "text": "Pour remplacer tous les tests de diagnostic"
      },
      {
        "id": "d",
        "text": "Pour repérer ce qui sort de l’habituel"
      }
    ]
  },
  {
    "id": "rdiag-q31",
    "prompt": "Seuls les postes d’un même VLAN reçoivent une adresse 169.254. Hypothèse la plus cohérente ?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un certificat expiré sur le serveur web"
      },
      {
        "id": "b",
        "text": "Le relais ou l’étendue DHCP de ce VLAN"
      },
      {
        "id": "c",
        "text": "Une panne du fournisseur d’accès Internet"
      },
      {
        "id": "d",
        "text": "Une MTU trop faible sur le tunnel VPN"
      }
    ]
  },
  {
    "id": "rdiag-q32",
    "prompt": "Que signifie SERVFAIL dans une réponse DNS ?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le client a mal saisi son mot de passe"
      },
      {
        "id": "b",
        "text": "Le nom demandé n’existe pas du tout"
      },
      {
        "id": "c",
        "text": "Le serveur n’a pas pu traiter la demande"
      },
      {
        "id": "d",
        "text": "La réponse vient du cache du poste"
      }
    ]
  },
  {
    "id": "rdiag-q33",
    "prompt": "Quel test confirme une réduction de MTU sur un chemin ?",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Des ping sans fragmentation de taille décroissante"
      },
      {
        "id": "b",
        "text": "Un balayage complet des ports de la destination"
      },
      {
        "id": "c",
        "text": "Une requête DNS vers deux résolveurs différents"
      },
      {
        "id": "d",
        "text": "Une résolution inverse de chacun des sauts traversés"
      }
    ]
  },
  {
    "id": "rdiag-q34",
    "prompt": "Des erreurs de trame augmentent sur un port. Que suspecter d’abord ?",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’étendue DHCP du réseau concerné"
      },
      {
        "id": "b",
        "text": "Le certificat du serveur d’application"
      },
      {
        "id": "c",
        "text": "Le câble, le connecteur ou l’optique"
      },
      {
        "id": "d",
        "text": "La table de routage du fournisseur"
      }
    ]
  },
  {
    "id": "rdiag-q35",
    "prompt": "Quelle sortie de `curl -v` indique que la résolution de nom a échoué ?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "SSL certificate problem found"
      },
      {
        "id": "b",
        "text": "Could not resolve host"
      },
      {
        "id": "c",
        "text": "Connection refused on port 443"
      },
      {
        "id": "d",
        "text": "HTTP/1.1 503 Service Unavailable"
      }
    ]
  },
  {
    "id": "rdiag-q36",
    "prompt": "Pourquoi synchroniser les horloges des équipements ?",
    "skills": [
      "diag-methode"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour ordonner les événements de plusieurs journaux"
      },
      {
        "id": "b",
        "text": "Pour réduire la MTU des tunnels chiffrés"
      },
      {
        "id": "c",
        "text": "Pour éviter les conflits d’adresses IP"
      },
      {
        "id": "d",
        "text": "Pour accélérer le routage entre deux sites"
      }
    ]
  },
  {
    "id": "rdiag-q37",
    "prompt": "Un ping réussi prouve que le port 443 du serveur est ouvert.",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q38",
    "prompt": "Un poste sain dans les mêmes conditions est un point de comparaison utile.",
    "skills": [
      "diag-local"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rdiag-q39",
    "prompt": "Quels éléments `curl -v` permet-il d’observer pour une adresse HTTPS ?",
    "skills": [
      "diag-service"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La table ARP du serveur distant"
      },
      {
        "id": "b",
        "text": "Le code de réponse HTTP"
      },
      {
        "id": "c",
        "text": "La connexion à une adresse et à un port"
      },
      {
        "id": "d",
        "text": "La négociation TLS et le certificat"
      }
    ]
  },
  {
    "id": "rdiag-q40",
    "prompt": "Un site est lent uniquement depuis une agence. Décrivez votre démarche.",
    "skills": [
      "diag-chemin"
    ],
    "difficulty": 3,
    "type": "open"
  }
];
