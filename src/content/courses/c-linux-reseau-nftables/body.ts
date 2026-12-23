import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "c-linux-reseau-nftables",
  "lesson": {
    "intro": "Un serveur expose souvent plus de services que son administrateur ne le croit. Un pare-feu local limite ce qui peut l’atteindre, même si le réseau environnant est mal cloisonné. Ce cours montre nftables, le cadre de filtrage actuel du noyau Linux, depuis l’inventaire des ports jusqu’à la vérification du résultat. Toutes les manipulations se font sur vos propres machines, de préférence une machine virtuelle de laboratoire.",
    "sections": [
      {
        "id": "inventaire",
        "title": "Savoir ce qui écoute",
        "blocks": [
          {
            "t": "p",
            "text": "Avant de filtrer, on recense les services qui attendent des connexions. La commande `ss` affiche les sockets en écoute, l’adresse sur laquelle elles écoutent et le processus propriétaire."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "sudo ss -tulpn\n# t : TCP, u : UDP, l : en écoute, p : processus, n : sans résolution de noms",
            "caption": "Lister les services à l’écoute"
          },
          {
            "t": "p",
            "text": "L’adresse compte autant que le port. Un service sur `127.0.0.1` n’est joignable que depuis la machine ; sur `0.0.0.0` ou `[::]`, il l’est depuis toutes les interfaces. Désactiver un service inutile vaut mieux que le masquer derrière une règle."
          },
          {
            "t": "def",
            "term": "Socket en écoute",
            "text": "Point d’entrée réseau ouvert par un processus qui attend des connexions ou des datagrammes."
          },
          {
            "t": "p",
            "text": "Notez pour chaque service qui doit pouvoir le joindre : tout Internet, un réseau d’administration, un serveur applicatif précis. C’est cette matrice de flux que les règles traduiront."
          }
        ]
      },
      {
        "id": "structure",
        "title": "Tables, chaînes et règles",
        "blocks": [
          {
            "t": "p",
            "text": "Avec **nftables**, une **table** regroupe des **chaînes**, qui contiennent des **règles**. La famille de la table indique ce qu’elle traite : `ip`, `ip6` ou `inet` pour les deux. Utiliser `inet` évite d’écrire un filtrage IPv4 et d’oublier IPv6."
          },
          {
            "t": "p",
            "text": "Une chaîne de base est attachée à un **point d’accroche** du noyau : `input` pour ce qui est destiné à la machine, `output` pour ce qu’elle émet, `forward` pour ce qu’elle relaie. Elle porte une priorité et une **politique** appliquée quand aucune règle n’a tranché."
          },
          {
            "t": "def",
            "term": "Verdict",
            "text": "Décision prise par une règle : `accept` laisse passer, `drop` jette en silence, `reject` refuse en répondant."
          },
          {
            "t": "p",
            "text": "Les règles sont lues dans l’ordre et le premier verdict définitif arrête le parcours de la chaîne. Une règle large placée trop haut rend les suivantes inutiles."
          }
        ]
      },
      {
        "id": "ecrire",
        "title": "Un pare-feu d’hôte à refus par défaut",
        "blocks": [
          {
            "t": "p",
            "text": "Le principe est d’**autoriser explicitement** le nécessaire et de refuser le reste. L’exemple suivant autorise la boucle locale, les réponses aux connexions déjà établies, l’ICMP utile, SSH depuis un réseau d’administration et HTTPS pour tous."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "table inet filtre {\n  chain entree {\n    type filter hook input priority filter; policy drop;\n    iif \"lo\" accept\n    ct state established,related accept\n    ct state invalid drop\n    meta l4proto { icmp, ipv6-icmp } accept\n    tcp dport 22 ip saddr 192.0.2.0/24 accept\n    tcp dport 443 accept\n  }\n}",
            "caption": "Exemple de jeu de règles entrant (adresses de documentation)"
          },
          {
            "t": "def",
            "term": "Suivi de connexion",
            "text": "Mémoire des échanges en cours qui permet de reconnaître les réponses (`established`) sans ouvrir de ports entrants."
          },
          {
            "t": "p",
            "text": "Ne bloquez pas tout ICMPv6 : IPv6 en a besoin pour découvrir ses voisins et ajuster la taille des paquets. Le bloquer provoque des pannes difficiles à comprendre."
          },
          {
            "t": "p",
            "text": "Le trafic **sortant** peut aussi être restreint, par exemple pour qu’un serveur applicatif ne joigne que sa base de données et ses mises à jour. C’est plus exigeant, mais cela gêne fortement un intrus qui voudrait télécharger des outils ou exfiltrer des données."
          }
        ]
      },
      {
        "id": "appliquer",
        "title": "Appliquer sans se couper",
        "blocks": [
          {
            "t": "callout",
            "kind": "warn",
            "title": "Vous êtes connecté par SSH",
            "text": "Une politique `drop` appliquée sans règle pour SSH coupe votre propre accès. Prévoyez une console de secours ou un retour arrière automatique avant d’appliquer."
          },
          {
            "t": "p",
            "text": "On écrit les règles dans un fichier, on en vérifie la syntaxe sans l’appliquer, puis on l’applique avec un retour arrière programmé. Si la nouvelle connexion de test échoue, l’ancien jeu revient tout seul."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "{ echo \"flush ruleset\"; sudo nft list ruleset; } > /root/avant.nft\nsudo nft -c -f nouveau.nft          # vérifie seulement\nsudo systemd-run --on-active=120 --unit=retour-pare-feu nft -f /root/avant.nft\nsudo nft -f nouveau.nft\n# tester dans une SECONDE connexion, puis seulement ensuite :\nsudo systemctl stop retour-pare-feu.timer",
            "caption": "Appliquer avec filet de sécurité"
          },
          {
            "t": "p",
            "text": "Le chargement d’un fichier avec `nft -f` est **atomique** : soit tout le jeu est remplacé, soit rien. Il n’existe pas d’instant où le filtrage est à moitié en place."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Outils de plus haut niveau",
            "text": "firewalld ou ufw pilotent le filtrage à votre place. Choisissez un seul gestionnaire : deux outils qui écrivent des règles se contredisent."
          }
        ]
      },
      {
        "id": "verifier",
        "title": "Vérifier, journaliser, conserver",
        "blocks": [
          {
            "t": "p",
            "text": "Un jeu de règles se **teste depuis l’extérieur** : connectez-vous depuis une autre machine aux ports autorisés et à des ports qui doivent être fermés. Lire les règles ne prouve pas qu’elles font ce qu’on imagine."
          },
          {
            "t": "p",
            "text": "Ajoutez `counter` à une règle pour voir combien de paquets elle traite, et `log` avec une **limite de débit** sur ce qui est refusé, sinon un balayage remplit le disque."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "limit rate 5/minute log prefix \"refus-entree: \" counter\ncounter drop",
            "caption": "Journaliser sans se noyer"
          },
          {
            "t": "def",
            "term": "Persistance",
            "text": "Fait que les règles soient rechargées au démarrage, en général par un fichier de configuration et un service activé."
          },
          {
            "t": "p",
            "text": "Des règles chargées à la main disparaissent au redémarrage. Placez-les dans le fichier prévu par la distribution, activez le service, puis **redémarrez une machine de test** pour vérifier qu’elles reviennent."
          },
          {
            "t": "p",
            "text": "Notez enfin que certains logiciels, comme les moteurs de conteneurs, ajoutent leurs propres règles : un port publié par un conteneur peut ne pas passer par votre chaîne d’entrée. Vérifiez toujours de l’extérieur."
          }
        ]
      },
      {
        "id": "methode",
        "title": "Du besoin à la règle : un cas complet",
        "blocks": [
          {
            "t": "p",
            "text": "Voyons la démarche sur un petit serveur qui publie un site web. L’inventaire montre quatre écoutes : le serveur web sur le port 443, SSH sur le port 22, une base de données sur toutes les interfaces et un ancien service de partage que plus personne n’utilise."
          },
          {
            "t": "example",
            "title": "Traiter chaque écoute",
            "blocks": [
              {
                "t": "p",
                "text": "Le partage inutile est **désactivé** et désinstallé. La base n’est utilisée que par le site local : on la configure pour n’écouter que sur `127.0.0.1`. SSH reste, mais réservé au réseau d’administration. Seul le port 443 est ouvert à tous."
              },
              {
                "t": "p",
                "text": "Le pare-feu n’a alors que deux ouvertures à exprimer. Il protège en plus contre l’avenir : si une mise à jour réactive un service, la politique de refus le laisse injoignable en attendant qu’on s’en aperçoive."
              }
            ]
          },
          {
            "t": "p",
            "text": "Chaque règle mérite un **commentaire** qui dit pourquoi elle existe et qui l’a demandée. Six mois plus tard, une ouverture sans explication n’ose plus être retirée par personne et finit par rester pour toujours."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "tcp dport 22 ip saddr 192.0.2.0/24 accept comment \"administration (équipe exploitation)\"",
            "caption": "Une règle qui explique sa raison d’être"
          },
          {
            "t": "p",
            "text": "Enfin, le filtrage local ne remplace ni les mises à jour ni l’authentification forte : un port autorisé reste une porte, et ce qui écoute derrière doit être solide."
          }
        ]
      },
      {
        "id": "paquet-chemin",
        "title": "Le chemin d’un paquet et les accroches de netfilter",
        "blocks": [
          {
            "t": "p",
            "text": "nftables est l’outil qui configure **netfilter**, le mécanisme de filtrage du noyau. Une chaîne « de base » s’accroche à un point précis du trajet d’un paquet, et ce point détermine ce qu’elle voit. Un paquet destiné à la machine traverse `prerouting` puis `input` ; un paquet émis par la machine traverse `output` puis `postrouting` ; un paquet seulement relayé traverse `prerouting`, `forward` et `postrouting`."
          },
          {
            "t": "def",
            "term": "Priorité",
            "text": "nombre qui ordonne plusieurs chaînes attachées à la même accroche ; la plus petite valeur est évaluée en premier."
          },
          {
            "t": "p",
            "text": "Une conséquence piège souvent les débutants : un `accept` dans une chaîne n’arrête pas l’évaluation des autres chaînes de la même accroche. Le paquet doit encore passer les chaînes de priorité supérieure, et un `drop` dans n’importe laquelle est définitif. Lorsqu’un autre outil (pare-feu de distribution, moteur de conteneurs) ajoute ses propres règles, il faut lire l’ensemble avec `nft list ruleset` avant de conclure."
          },
          {
            "t": "p",
            "text": "Les conteneurs illustrent bien ce point. Le trafic vers un port publié par un moteur de conteneurs est souvent traduit en `prerouting` puis passe par `forward`, pas par `input`. Une politique stricte sur `input` ne le bloque donc pas, et l’administrateur croit fermé un service accessible depuis le réseau. La vérification se fait toujours par un essai depuis une autre machine."
          }
        ]
      },
      {
        "id": "ensembles",
        "title": "Ensembles, compteurs et limitation de débit",
        "blocks": [
          {
            "t": "p",
            "text": "Répéter une règle par adresse rend un jeu illisible. Un **ensemble nommé** regroupe des valeurs que l’on modifie sans toucher aux règles, et une règle unique s’y réfère avec `@nom`. Les compteurs indiquent combien de paquets chaque règle a traités, ce qui permet de savoir si une règle sert encore."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "table inet filter {\n  set admins { type ipv4_addr; flags interval; elements = { 10.0.99.0/24 } }\n  chain input {\n    type filter hook input priority 0; policy drop;\n    ct state established,related accept\n    iif \"lo\" accept\n    meta l4proto ipv6-icmp accept\n    tcp dport 22 ip saddr @admins counter accept\n    tcp dport 443 ct state new limit rate 200/second counter accept\n    limit rate 5/minute log prefix \"nft-refus: \"\n  }\n}"
          },
          {
            "t": "p",
            "text": "La limitation de débit protège un service modeste contre une rafale, mais elle s’applique ici globalement : un seul client bruyant peut consommer le quota de tous. Elle complète les protections du service, elle ne remplace ni un répartiteur ni un dispositif anti-déni de service en amont. La journalisation limitée évite, elle, qu’un balayage remplisse le disque."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Persistance",
            "text": "un jeu chargé à la main disparaît au redémarrage. Conservez-le dans le fichier lu au démarrage par votre distribution, versionnez-le, et vérifiez après un redémarrage que les règles sont bien présentes."
          },
          {"t":"p","text":"Les ensembles peuvent aussi recevoir des éléments avec une durée de vie, ce qui permet de bloquer temporairement une source sans devoir penser à la retirer. Cet automatisme doit rester prudent : une adresse partagée par de nombreux utilisateurs, ou usurpée, peut conduire à bloquer des personnes légitimes. On journalise chaque ajout et l’on garde une liste d’exceptions."},
          {"t":"p","text":"Les compteurs se lisent avec `nft list ruleset` et se comparent entre deux dates pour repérer une règle jamais utilisée."}
        ]
      },
      {
        "id": "sortie",
        "title": "Filtrer aussi les connexions sortantes",
        "blocks": [
          {
            "t": "p",
            "text": "On filtre volontiers l’entrée et on laisse la sortie ouverte. Or un programme malveillant ou un service compromis a besoin de **sortir** : télécharger un outil, contacter un serveur de commande, envoyer des données. Une politique de sortie restrictive sur un serveur, dont les besoins sont connus et peu nombreux, réduit fortement cette liberté."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Observer pendant plusieurs jours les destinations réellement contactées, sans rien bloquer.",
              "Lister les besoins : résolveur, horloge, dépôts de mises à jour, supervision, sauvegarde.",
              "Autoriser ces flux, puis journaliser le reste avant de le refuser.",
              "Revoir la liste quand l’application change."
            ]
          },
          {
            "t": "p",
            "text": "La difficulté vient des destinations désignées par un nom : le noyau filtre des adresses, et celles d’un service hébergé changent. Un mandataire sortant autorisant des noms de domaine est alors plus adapté, le pare-feu local n’autorisant que ce mandataire. Sur un poste de travail, ce modèle est généralement trop contraignant : le choix dépend du rôle de la machine."
          },
          {"t":"p","text":"Un refus sortant journalisé est aussi un signal de détection précieux : un serveur qui tente soudain de joindre une destination inconnue mérite une enquête. Avant d’activer la politique, vérifiez que la résolution de noms, la synchronisation de l’heure et les mises à jour de sécurité fonctionnent encore, car leur blocage silencieux peut passer inaperçu pendant des semaines. Prévoyez un test périodique qui confirme qu’une mise à jour peut toujours être téléchargée."},
          {"t":"p","text":"Documentez chaque destination autorisée avec sa raison et son propriétaire : une liste sans justification finit par tout accepter, car personne n’ose retirer une ligne dont il ignore l’usage. Les destinations obsolètes sont supprimées lors de la revue périodique du jeu de règles."},
          {"t":"p","text":"Testez la politique après chaque mise à jour importante du système, car un nouveau composant peut avoir besoin d’une destination supplémentaire. Ajoutez-la alors explicitement, avec sa justification, plutôt que d’élargir toute la sortie."}
        ]
      }
    ],
    "useCases": [
      "Protéger un serveur web en n’exposant que HTTPS et l’administration.",
      "Restreindre l’accès à une base de données aux seuls serveurs applicatifs.",
      "Vérifier l’exposition réelle après l’installation d’un nouveau logiciel."
    ],
    "commonMistakes": [
      "Appliquer une politique de refus sans règle pour sa propre connexion.",
      "Filtrer IPv4 et laisser IPv6 ouvert.",
      "Oublier de rendre les règles persistantes.",
      "Croire les règles sans les tester depuis une autre machine."
    ],
    "bestPractices": [
      "Inventorier et désactiver avant de filtrer.",
      "Refuser par défaut et autoriser par besoin.",
      "Vérifier la syntaxe et prévoir un retour arrière.",
      "Versionner le fichier de règles et commenter chaque ouverture."
    ],
    "keyPoints": [
      "L’adresse d’écoute détermine qui peut joindre un service.",
      "La famille inet couvre IPv4 et IPv6.",
      "Le premier verdict définitif l’emporte dans la chaîne.",
      "Le suivi d’état accepte les réponses sans ouvrir de port.",
      "Seul un test externe prouve le filtrage."
    ]
  },
  "practice": [
    {
      "id": "lire-regles",
      "kind": "analysis",
      "title": "Trouver la règle en trop",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "chain entree {\n  type filter hook input priority filter; policy drop;\n  ct state established,related accept\n  tcp dport 1-65535 accept\n  tcp dport 22 ip saddr 192.0.2.0/24 accept\n}"
        }
      ],
      "steps": [
        "Dites ce qui est réellement ouvert.",
        "Expliquez pourquoi la règle SSH ne sert plus.",
        "Proposez une correction."
      ]
    },
    {
      "id": "ouvrir-base",
      "kind": "guided",
      "title": "Ouvrir une base de données au bon serveur",
      "context": [
        {
          "t": "p",
          "text": "Une base PostgreSQL (port 5432) ne doit être jointe que par le serveur applicatif 198.51.100.10."
        }
      ],
      "steps": [
        "Écrivez la règle.",
        "Indiquez où la placer.",
        "Décrivez le test."
      ]
    },
      {
        "id": "labo-nftables-review",
        "kind": "analysis",
        "title": "Lire un jeu de règles nftables",
        "labId": "nftables-review-lab",
        "context": [
          {
            "t": "p",
            "text": "Un jeu de règles accepte plus que prévu : trouvez pourquoi sans l’exécuter."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et évaluez chaque paquet d’essai.",
          "Réécrivez la chaîne corrigée et la liste des essais négatifs."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "Refondre les règles d’un serveur web",
        "context": [
          {
            "t": "p",
            "text": "Un serveur web accepte tout en entrée ; il doit servir HTTPS et être administré depuis un réseau précis."
          }
        ],
        "steps": [
          "Lister les flux nécessaires, entrants et sortants.",
          "Écrire la politique par défaut et les exceptions.",
          "Prévoir un retour arrière avant application."
        ]
      }
  ],
  "resources": [
    {
      "title": "Wiki nftables — documentation du projet",
      "source": "Netfilter",
      "url": "https://wiki.nftables.org/"
    },
    {
      "title": "Page de manuel nft(8)",
      "source": "Netfilter",
      "url": "https://www.netfilter.org/projects/nftables/manpage.html"
    },
    {
      "title": "Page de manuel ss(8)",
      "source": "man7.org",
      "url": "https://man7.org/linux/man-pages/man8/ss.8.html"
    },
    {
      "title": "NIST SP 800-41 Rév. 1 — Guide des pare-feu",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/41/r1/final"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
