import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "c-nft-q1",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-inventory"
    ],
    "p": "Quelle commande liste les services en écoute avec leur processus ?",
    "o": [
      "ss -tulpn",
      "ls -la /etc",
      "df -h --total",
      "ping -c 4 localhost"
    ],
    "e": "ss affiche les sockets ; les options choisissent TCP, UDP, l’écoute, le processus et les numéros.",
    "w": {
      "1": "Cela liste les fichiers de configuration.",
      "2": "Cela mesure l’espace disque occupé.",
      "3": "Cela teste seulement la joignabilité locale."
    }
  },
  {
    "id": "c-nft-q2",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-inventory"
    ],
    "p": "Un service écoute sur 127.0.0.1. Qui peut le joindre directement ?",
    "o": [
      "Seulement la machine elle-même",
      "Tout le réseau local de l’entreprise",
      "N’importe quel hôte sur Internet",
      "Uniquement le routeur par défaut"
    ],
    "e": "L’adresse de boucle locale n’est pas routée hors de la machine. Il faut passer par la machine pour l’atteindre.",
    "w": {
      "1": "Le réseau local n’atteint pas la boucle locale.",
      "2": "Internet n’y a aucun accès direct.",
      "3": "Le routeur est un hôte extérieur comme un autre."
    }
  },
  {
    "id": "c-nft-q3",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-inventory"
    ],
    "p": "Désactiver un service inutile est préférable à le masquer derrière une règle de pare-feu.",
    "v": true,
    "e": "Un service absent ne peut pas être exposé par une erreur de règle ultérieure."
  },
  {
    "id": "c-nft-q4",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-inventory"
    ],
    "p": "Que doit décrire une matrice de flux avant d’écrire les règles ?",
    "o": [
      "Qui doit joindre quel service et pourquoi",
      "La marque et le modèle de chaque carte réseau",
      "La liste des paquets logiciels installés",
      "Le prix d’achat de chaque serveur"
    ],
    "e": "Les règles ne font que traduire des besoins de communication identifiés. Elle sert aussi de référence lors des revues.",
    "w": {
      "1": "Le matériel ne dit rien des besoins.",
      "2": "Un logiciel installé n’exige pas un flux ouvert.",
      "3": "Le coût n’ouvre ni ne ferme un flux."
    }
  },
  {
    "id": "c-nft-q5",
    "t": "multi",
    "d": 2,
    "s": [
      "c-nft-inventory"
    ],
    "p": "Quelles adresses d’écoute exposent un service sur toutes les interfaces ? (plusieurs réponses)",
    "o": [
      "0.0.0.0",
      "[::]",
      "127.0.0.1",
      "[::1]"
    ],
    "k": 2,
    "e": "0.0.0.0 et [::] désignent toutes les adresses IPv4 et IPv6 ; les deux autres sont la boucle locale.",
    "w": {
      "2": "C’est la boucle locale IPv4.",
      "3": "C’est la boucle locale IPv6."
    }
  },
  {
    "id": "c-nft-q6",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-structure"
    ],
    "p": "Dans nftables, qu’est-ce qui contient directement les règles ?",
    "o": [
      "Une chaîne",
      "Une interface",
      "Un processus",
      "Un journal"
    ],
    "e": "L’organisation est table, puis chaînes, puis règles. Cette hiérarchie se lit dans la liste des règles.",
    "w": {
      "1": "C’est un matériel ou une carte virtuelle.",
      "2": "C’est un programme en cours d’exécution.",
      "3": "C’est un enregistrement d’événements."
    }
  },
  {
    "id": "c-nft-q7",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-structure"
    ],
    "p": "Quel est l’intérêt de la famille inet ?",
    "o": [
      "Une même table filtre IPv4 et IPv6",
      "Elle chiffre tout le trafic sortant de la machine",
      "Elle bloque automatiquement les attaques",
      "Elle accélère la carte réseau"
    ],
    "e": "On évite ainsi de laisser IPv6 sans filtrage par oubli. On écrit et maintient un seul jeu de règles.",
    "w": {
      "1": "Le filtrage ne chiffre rien.",
      "2": "Seules les règles écrites s’appliquent.",
      "3": "La famille ne change pas le matériel."
    }
  },
  {
    "id": "c-nft-q8",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-structure"
    ],
    "p": "À quel point d’accroche filtrer les connexions destinées à la machine ?",
    "o": [
      "input",
      "output",
      "forward",
      "postrouting"
    ],
    "e": "input traite ce qui est adressé à l’hôte lui-même. C’est là que se joue l’exposition du serveur.",
    "w": {
      "1": "Il concerne ce que la machine émet.",
      "2": "Il concerne ce que la machine relaie.",
      "3": "Il intervient sur les paquets qui partent."
    }
  },
  {
    "id": "c-nft-q9",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-structure"
    ],
    "p": "Que fait le verdict drop ?",
    "o": [
      "Il jette le paquet sans répondre",
      "Il accepte le paquet puis le note dans un journal",
      "Il répond par un message de refus",
      "Il renvoie le paquet en boucle"
    ],
    "e": "L’émetteur ne reçoit rien et attend jusqu’à expiration. Côté client, la connexion semble simplement bloquée.",
    "w": {
      "1": "C’est accept associé à la journalisation.",
      "2": "C’est le comportement de reject.",
      "3": "Aucun verdict ne fait cela."
    }
  },
  {
    "id": "c-nft-q10",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-structure"
    ],
    "p": "Une règle « accept » large précède une règle « drop » précise. Que se passe-t-il ?",
    "o": [
      "La règle précise n’est jamais atteinte",
      "La règle la plus précise finit toujours par l’emporter",
      "Le noyau refuse de charger le jeu",
      "Les deux s’annulent mutuellement"
    ],
    "e": "Dans une chaîne, les règles sont évaluées dans l’ordre jusqu’au premier verdict définitif.",
    "w": {
      "1": "La précision ne change pas l’ordre.",
      "2": "Le jeu est valide syntaxiquement.",
      "3": "Il n’existe pas d’annulation."
    }
  },
  {
    "id": "c-nft-q11",
    "t": "short",
    "d": 2,
    "s": [
      "c-nft-structure"
    ],
    "p": "Comment appelle-t-on l’action par défaut d’une chaîne quand aucune règle n’a tranché ? (mot anglais : p…)",
    "a": [
      "policy",
      "politique"
    ],
    "e": "La politique (policy) vaut accept ou drop selon la déclaration de la chaîne. Une politique stricte se déclare sur la chaîne."
  },
  {
    "id": "c-nft-q12",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-structure"
    ],
    "p": "Une règle « reject » informe l’émetteur du refus, contrairement à « drop ».",
    "v": true,
    "e": "reject renvoie une erreur ICMP ou un reset TCP selon la règle."
  },
  {
    "id": "c-nft-q13",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-policy"
    ],
    "p": "Quel principe suit un filtrage à refus par défaut ?",
    "o": [
      "Autoriser le nécessaire, refuser le reste",
      "Accepter tout le trafic sauf les menaces déjà connues",
      "Bloquer uniquement les gros paquets",
      "Ouvrir puis fermer chaque nuit"
    ],
    "e": "Un service oublié ou installé plus tard reste fermé tant qu’on ne l’autorise pas.",
    "w": {
      "1": "C’est une liste de blocage, toujours incomplète.",
      "2": "La taille n’est pas un critère de besoin.",
      "3": "L’horaire ne définit pas le besoin."
    }
  },
  {
    "id": "c-nft-q14",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-policy"
    ],
    "p": "À quoi sert la règle « ct state established,related accept » ?",
    "o": [
      "Laisser entrer les réponses aux échanges ouverts",
      "Autoriser sans contrôle toute nouvelle connexion entrante",
      "Chiffrer les connexions déjà établies",
      "Couper les sessions trop anciennes"
    ],
    "e": "Sans elle, les réponses à vos propres requêtes seraient refusées par la politique drop.",
    "w": {
      "1": "Les nouvelles connexions ont l’état new.",
      "2": "Le suivi d’état ne chiffre rien.",
      "3": "La règle accepte, elle ne coupe pas."
    }
  },
  {
    "id": "c-nft-q15",
    "t": "single",
    "d": 3,
    "s": [
      "c-nft-policy"
    ],
    "p": "Après un refus par défaut, IPv6 ne fonctionne plus du tout. Cause probable ?",
    "o": [
      "L’ICMPv6 nécessaire a été bloqué",
      "Le port 443 est resté ouvert",
      "La boucle locale a été autorisée",
      "La famille inet traite IPv4 aussi"
    ],
    "e": "IPv6 utilise ICMPv6 pour la découverte des voisins ; sans lui, plus de communication.",
    "w": {
      "1": "Un port ouvert ne casse pas IPv6.",
      "2": "La boucle locale n’affecte pas le réseau.",
      "3": "Traiter les deux n’est pas une panne."
    }
  },
  {
    "id": "c-nft-q16",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-policy"
    ],
    "p": "Restreindre le trafic sortant peut gêner un intrus qui veut télécharger des outils.",
    "v": true,
    "e": "Sans sortie libre, le téléchargement et l’exfiltration deviennent bien plus difficiles."
  },
  {
    "id": "c-nft-q17",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-policy"
    ],
    "p": "Quelle règle autorise SSH seulement depuis le réseau 192.0.2.0/24 ?",
    "o": [
      "tcp dport 22 ip saddr 192.0.2.0/24 accept",
      "tcp dport 22 ip daddr 192.0.2.0/24 accept",
      "tcp sport 22 ip saddr 192.0.2.0/24 accept",
      "udp dport 22 ip saddr 192.0.2.0/24 accept"
    ],
    "e": "dport est le port de destination et saddr l’adresse source. Inverser les deux champs ouvrirait tout autre chose.",
    "w": {
      "1": "daddr filtre la destination, pas l’origine.",
      "2": "sport est le port côté client, généralement aléatoire.",
      "3": "SSH utilise TCP et non UDP."
    }
  },
  {
    "id": "c-nft-q18",
    "t": "multi",
    "d": 2,
    "s": [
      "c-nft-policy"
    ],
    "p": "Quelles règles figurent dans un filtrage entrant raisonnable ? (plusieurs réponses)",
    "o": [
      "Accepter la boucle locale",
      "Accepter les connexions établies",
      "Autoriser les services nécessaires",
      "Accepter tous les ports TCP",
      "Accepter tout paquet invalide"
    ],
    "k": 3,
    "e": "Le reste est refusé par la politique de la chaîne. Ajoutez ensuite uniquement les besoins recensés.",
    "w": {
      "3": "Cela annule le refus par défaut.",
      "4": "Les paquets invalides sont à rejeter."
    }
  },
  {
    "id": "c-nft-q19",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-safety"
    ],
    "p": "Quel est le principal risque d’appliquer « policy drop » par SSH ?",
    "o": [
      "Couper son propre accès à distance",
      "Effacer définitivement le disque du serveur distant",
      "Changer le mot de passe root",
      "Arrêter l’horloge du système"
    ],
    "e": "Sans règle pour SSH ou pour les connexions établies, la session est perdue.",
    "w": {
      "1": "Le filtrage ne touche pas au stockage.",
      "2": "Aucun mot de passe n’est modifié.",
      "3": "L’horloge n’est pas concernée."
    }
  },
  {
    "id": "c-nft-q20",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-safety"
    ],
    "p": "Que fait « nft -c -f fichier » ?",
    "o": [
      "Il vérifie le fichier sans l’appliquer",
      "Il applique le fichier puis le supprime du disque",
      "Il compile le noyau du système",
      "Il copie les règles sur un autre hôte"
    ],
    "e": "L’option -c demande un contrôle seul, utile avant tout chargement.",
    "w": {
      "1": "Rien n’est appliqué ni supprimé.",
      "2": "Aucune compilation de noyau n’a lieu.",
      "3": "La commande reste locale."
    }
  },
  {
    "id": "c-nft-q21",
    "t": "single",
    "d": 3,
    "s": [
      "c-nft-safety"
    ],
    "p": "Pourquoi programmer un retour arrière avant d’appliquer des règles à distance ?",
    "o": [
      "L’ancien jeu revient même si l’accès est perdu",
      "Le nouveau jeu devient permanent beaucoup plus vite",
      "Les journaux sont alors désactivés",
      "La politique devient accept pour toujours"
    ],
    "e": "La tâche s’exécute sur la machine, indépendamment de votre connexion.",
    "w": {
      "1": "Le retour arrière ne rend rien permanent.",
      "2": "La journalisation n’est pas concernée.",
      "3": "Il restaure l’état précédent, pas accept."
    }
  },
  {
    "id": "c-nft-q22",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-safety"
    ],
    "p": "Le chargement d’un jeu complet avec nft -f est atomique.",
    "v": true,
    "e": "Le jeu est remplacé en entier ou pas du tout, sans état intermédiaire."
  },
  {
    "id": "c-nft-q23",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-safety"
    ],
    "p": "Faire gérer les règles par deux outils de pare-feu à la fois renforce la sécurité.",
    "v": false,
    "e": "Ils se contredisent ou s’écrasent ; le résultat devient imprévisible."
  },
  {
    "id": "c-nft-q24",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-safety"
    ],
    "p": "Comment confirmer que la nouvelle règle SSH fonctionne sans risque ?",
    "o": [
      "Ouvrir une seconde connexion en gardant la première",
      "Fermer la session actuelle avant d’essayer la suivante",
      "Redémarrer le serveur sans tester",
      "Supprimer le retour arrière avant l’essai"
    ],
    "e": "La session existante est acceptée par le suivi d’état : elle ne prouve rien sur les nouvelles.",
    "w": {
      "1": "On perdrait tout moyen de corriger.",
      "2": "L’accès pourrait disparaître au démarrage.",
      "3": "Le filet disparaîtrait au pire moment."
    }
  },
  {
    "id": "c-nft-q25",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-verify"
    ],
    "p": "Comment prouver qu’un port est bien fermé ?",
    "o": [
      "Essayer de s’y connecter depuis une autre machine",
      "Relire attentivement le fichier de règles deux fois",
      "Compter les lignes de la configuration",
      "Regarder la date du fichier"
    ],
    "e": "Seul un essai réel tient compte de toutes les règles actives et du réseau.",
    "w": {
      "1": "La lecture ne montre pas les règles ajoutées ailleurs.",
      "2": "Le nombre de lignes ne prouve rien.",
      "3": "La date ne dit pas ce qui est chargé."
    }
  },
  {
    "id": "c-nft-q26",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-verify"
    ],
    "p": "Pourquoi limiter le débit de la journalisation des refus ?",
    "o": [
      "Un balayage pourrait remplir le disque",
      "La limite rend les règles plus permissives",
      "Le noyau interdit tout journal",
      "Les compteurs cesseraient de fonctionner"
    ],
    "e": "La limite protège le stockage tout en gardant un échantillon utile. Un échantillon limité suffit à voir la tendance des refus.",
    "w": {
      "1": "Elle ne change aucun verdict.",
      "2": "La journalisation est permise.",
      "3": "Les compteurs sont indépendants."
    }
  },
  {
    "id": "c-nft-q27",
    "t": "short",
    "d": 1,
    "s": [
      "c-nft-verify"
    ],
    "p": "Quel mot-clé ajouter à une règle pour compter les paquets traités ?",
    "a": [
      "counter"
    ],
    "e": "counter affiche le nombre de paquets et d’octets dans la liste des règles."
  },
  {
    "id": "c-nft-q28",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-verify"
    ],
    "p": "Les règles disparaissent au redémarrage. Qu’a-t-on oublié ?",
    "o": [
      "Les enregistrer et activer leur chargement",
      "Ajouter un compteur à chacune des règles écrites",
      "Changer la priorité de la chaîne",
      "Autoriser la boucle locale"
    ],
    "e": "La commande nft modifie l’état du noyau en mémoire, qui ne survit pas au redémarrage.",
    "w": {
      "1": "Le compteur ne sert qu’à observer.",
      "2": "La priorité n’assure aucune persistance.",
      "3": "La règle disparaîtrait aussi."
    }
  },
  {
    "id": "c-nft-q29",
    "t": "truefalse",
    "d": 3,
    "s": [
      "c-nft-verify"
    ],
    "p": "Un port publié par un conteneur passe forcément par la chaîne d’entrée que vous avez écrite.",
    "v": false,
    "e": "Le moteur ajoute ses propres règles de traduction et de relais : il faut tester de l’extérieur."
  },
  {
    "id": "c-nft-q30",
    "t": "single",
    "d": 3,
    "s": [
      "c-nft-verify",
      "c-nft-policy"
    ],
    "p": "Le compteur de la règle HTTPS reste à zéro alors que des clients se plaignent. Que conclure ?",
    "o": [
      "Les paquets n’atteignent pas cette règle",
      "Le chiffrement utilisé par les clients est cassé",
      "Le disque du serveur est plein",
      "La règle fonctionne parfaitement"
    ],
    "e": "Ils sont traités plus haut ou bloqués avant la machine : on examine l’ordre et le réseau.",
    "w": {
      "1": "Le compteur ne dit rien du chiffrement.",
      "2": "Aucun indice ne porte sur le disque.",
      "3": "Zéro paquet montre qu’elle ne sert pas."
    }
  },
  {
    "id": "c-nft-q31",
    "t": "multi",
    "d": 2,
    "s": [
      "c-nft-verify",
      "c-nft-safety"
    ],
    "p": "Que vérifier après un changement de filtrage ? (plusieurs réponses)",
    "o": [
      "Les services attendus répondent",
      "Les ports interdits restent fermés",
      "Les règles reviennent au redémarrage",
      "Le fichier de règles a changé de date",
      "Le nom de l’ordinateur du collègue"
    ],
    "k": 3,
    "e": "Fonctionnement, fermeture et persistance couvrent l’essentiel. Ajoutez un essai depuis IPv6 si la machine en a une.",
    "w": {
      "3": "Une date ne prouve pas l’effet des règles.",
      "4": "N’apporte aucune vérification."
    }
  },
  {
    "id": "c-nft-q32",
    "t": "open",
    "d": 2,
    "s": [
      "c-nft-policy",
      "c-nft-safety"
    ],
    "p": "Vous devez durcir le pare-feu d’un serveur distant en production. Décrivez votre méthode.",
    "m": "Inventorier les écoutes et les flux, rédiger un jeu à refus par défaut dans un fichier, vérifier la syntaxe, sauvegarder l’ancien, programmer un retour arrière, appliquer, tester par une nouvelle connexion et depuis l’extérieur, annuler le retour, rendre persistant et documenter.",
    "c": [
      "Inventaire avant écriture",
      "Filet de sécurité avant application",
      "Tests externes et persistance"
    ],
    "e": "La méthode compte autant que les règles : on doit pouvoir revenir en arrière."
  },
  {
    "id": "c-nft-q33",
    "t": "open",
    "d": 3,
    "s": [
      "c-nft-inventory",
      "c-nft-verify"
    ],
    "p": "Un scan externe montre un port ouvert que votre fichier de règles n’autorise pas. Comment enquêter ?",
    "m": "Comparer avec les règles réellement chargées, chercher le processus à l’écoute avec ss, vérifier les règles ajoutées par des conteneurs ou un autre gestionnaire, IPv6, puis corriger à la source et retester.",
    "c": [
      "Regarde les règles chargées et non le fichier",
      "Identifie le processus à l’écoute",
      "Envisage conteneurs, IPv6 ou un autre outil, puis reteste"
    ],
    "e": "L’écart entre intention et réalité se résout en observant l’état réel."
  },
  {
    "id": "c-nft-q34",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-structure",
      "c-nft-safety"
    ],
    "p": "Que fait la commande « nft list ruleset » ?",
    "o": [
      "Elle affiche les règles actuellement chargées",
      "Elle supprime d’un coup toutes les règles actives",
      "Elle teste les ports depuis l’extérieur",
      "Elle enregistre les règles au démarrage"
    ],
    "e": "C’est l’état réel du noyau, qui peut différer du fichier de configuration.",
    "w": {
      "1": "La suppression se fait avec flush ruleset.",
      "2": "La commande ne fait aucun test réseau.",
      "3": "Elle affiche seulement, sans rien écrire."
    }
  },
  {
    "id": "c-nft-q35",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-inventory",
      "c-nft-policy"
    ],
    "p": "Qu’apporte un pare-feu d’hôte en plus du pare-feu réseau ?",
    "o": [
      "Une protection même contre les voisins du réseau",
      "La suppression du besoin de toute mise à jour",
      "Le chiffrement de tous les disques",
      "Une sauvegarde automatique du serveur"
    ],
    "e": "Une machine compromise du même segment ne traverse pas le pare-feu périmétrique.",
    "w": {
      "1": "Les correctifs restent indispensables.",
      "2": "Le filtrage ne chiffre pas le stockage.",
      "3": "Il ne conserve aucune donnée."
    }
  },
  {
    "id": "c-nft-q36",
    "t": "truefalse",
    "d": 1,
    "s": [
      "c-nft-structure"
    ],
    "p": "Une table de famille ip filtre aussi le trafic IPv6.",
    "v": false,
    "e": "La famille ip ne concerne qu’IPv4 ; il faut ip6 ou inet pour IPv6."
  },
  {
    "id": "c-nft-q37",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-inventory",
      "c-nft-safety"
    ],
    "p": "Une base de données n’est utilisée que par un site installé sur le même serveur. Meilleure mesure ?",
    "o": [
      "La faire écouter sur la boucle locale",
      "L’exposer sur toutes les interfaces du serveur",
      "Retirer son mot de passe",
      "Changer son numéro de port"
    ],
    "e": "Le service n’est alors plus joignable de l’extérieur, quelle que soit la configuration du pare-feu.",
    "w": {
      "1": "L’exposition serait maximale sans aucun besoin.",
      "2": "Cela supprime une protection essentielle.",
      "3": "Un balayage retrouve le port en quelques secondes."
    }
  },
  {
    "id": "c-nft-q38",
    "t": "single",
    "d": 1,
    "s": [
      "c-nft-structure",
      "c-nft-verify"
    ],
    "p": "À quoi sert le mot-clé comment dans une règle ?",
    "o": [
      "Garder la raison de l’ouverture",
      "Rendre la règle prioritaire",
      "Désactiver temporairement la règle",
      "Chiffrer le contenu de la règle"
    ],
    "e": "Une ouverture dont on connaît la raison peut être réexaminée puis retirée.",
    "w": {
      "1": "L’ordre seul décide de la priorité.",
      "2": "La règle commentée reste pleinement active.",
      "3": "Le commentaire est affiché en clair."
    }
  },
  {
    "id": "c-nft-q39",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-policy",
      "c-nft-inventory"
    ],
    "p": "Un pare-feu local rend inutile la mise à jour des services qu’il autorise.",
    "v": false,
    "e": "Un port ouvert laisse passer les attaques contre le service : il doit rester corrigé."
  },
  {
    "id": "c-nft-q40",
    "t": "single",
    "d": 3,
    "s": [
      "c-nft-policy",
      "c-nft-safety"
    ],
    "p": "Une mise à jour réactive un service oublié sur un serveur à refus par défaut. Effet immédiat ?",
    "o": [
      "Il écoute mais reste injoignable du réseau",
      "Il devient accessible depuis tout Internet",
      "Le pare-feu se désactive automatiquement",
      "La mise à jour est annulée par le noyau"
    ],
    "e": "Aucune règle ne l’autorise : la politique s’applique, le temps de le désactiver à nouveau.",
    "w": {
      "1": "Il faudrait une règle qui ouvre son port.",
      "2": "Une installation ne coupe pas le filtrage.",
      "3": "Le noyau ne gère pas les mises à jour."
    }
  },
  {
    "id": "c-nft-q41",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-nft-verify",
      "c-nft-structure"
    ],
    "p": "Une règle « counter drop » compte les paquets puis les jette.",
    "v": true,
    "e": "Le compteur est une instruction, le verdict drop termine le traitement."
  },
  {
    "id": "c-nft-q42",
    "t": "single",
    "d": 2,
    "s": [
      "c-nft-safety",
      "c-nft-verify"
    ],
    "p": "Pourquoi conserver le fichier de règles dans un dépôt versionné ?",
    "o": [
      "Voir les changements et revenir en arrière",
      "Charger les règles plus rapidement",
      "Éviter de tester depuis l’extérieur",
      "Remplacer la sauvegarde des données"
    ],
    "e": "L’historique dit qui a ouvert quoi et quand, et fournit une version saine.",
    "w": {
      "1": "La vitesse de chargement n’en dépend pas.",
      "2": "Les essais externes restent nécessaires.",
      "3": "Un fichier de règles ne contient pas les données."
    }
  }
];
