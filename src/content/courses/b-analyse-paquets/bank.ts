import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "b-pkt-q1",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-capture"
    ],
    "p": "Sur un réseau commuté, que voit une capture lancée sur votre poste sans configuration particulière ?",
    "o": [
      "Votre trafic, les diffusions et une partie du multicast",
      "L’intégralité des conversations échangées par tous les postes du VLAN",
      "Uniquement les paquets chiffrés des serveurs",
      "Les seuls messages destinés au routeur voisin"
    ],
    "e": "Le commutateur n’envoie à un port que les trames qui lui sont destinées, plus la diffusion et certains groupes multicast.",
    "w": {
      "1": "Il faudrait un port miroir ou un TAP pour cela.",
      "2": "Le commutateur ne trie pas selon le chiffrement.",
      "3": "Le trafic vers le routeur des autres postes ne vous est pas transmis."
    }
  },
  {
    "id": "b-pkt-q2",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-capture"
    ],
    "p": "Quel est le rôle d’un port miroir ?",
    "o": [
      "Copier le trafic d’autres ports vers une sonde",
      "Chiffrer les trames avant leur enregistrement dans le fichier",
      "Bloquer les paquets jugés malveillants",
      "Attribuer des adresses aux postes analysés"
    ],
    "e": "Le SPAN duplique le trafic choisi vers un port d’observation, sans modifier les conversations d’origine.",
    "w": {
      "1": "Aucun chiffrement n’intervient.",
      "2": "Le blocage relève d’un pare-feu ou d’un IPS.",
      "3": "L’adressage relève du DHCP."
    }
  },
  {
    "id": "b-pkt-q3",
    "t": "truefalse",
    "d": 2,
    "s": [
      "b-pkt-capture"
    ],
    "p": "Un port miroir très chargé peut abandonner des trames, la capture n’est alors pas complète.",
    "v": true,
    "e": "Le port de destination peut recevoir plus que son débit ; une absence dans la capture ne prouve pas l’absence sur le réseau."
  },
  {
    "id": "b-pkt-q4",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-capture"
    ],
    "p": "Un paquet apparaît dans la capture du client mais pas dans celle du serveur. Que conclure ?",
    "o": [
      "Il est perdu ou filtré quelque part entre les deux points",
      "L’application du serveur a refusé la demande après l’avoir reçue",
      "Le client n’a en réalité jamais émis ce paquet",
      "Le résolveur DNS a renvoyé une mauvaise réponse"
    ],
    "e": "La double capture localise la disparition. Il faut ensuite examiner les équipements intermédiaires, en tenant compte des traductions d’adresses.",
    "w": {
      "1": "L’application ne peut pas refuser ce qui n’arrive pas.",
      "2": "La capture du client montre qu’il l’a remis à son interface.",
      "3": "Le paquet est déjà adressé : la résolution a eu lieu."
    }
  },
  {
    "id": "b-pkt-q5",
    "t": "multi",
    "d": 2,
    "s": [
      "b-pkt-capture"
    ],
    "p": "Quelles informations noter avec une capture ? (plusieurs réponses)",
    "o": [
      "Le point où elle a été prise",
      "L’heure et le filtre employé",
      "La marque de l’écran de l’analyste",
      "Le débit annoncé par le fournisseur"
    ],
    "k": 2,
    "e": "Sans le lieu, l’heure et le filtre, on ne sait ni ce que la capture pouvait voir ni à quels événements la rapprocher.",
    "w": {
      "2": "Sans effet sur l’interprétation.",
      "3": "Un débit commercial ne décrit pas la capture."
    }
  },
  {
    "id": "b-pkt-q6",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Quelle différence sépare un filtre de capture d’un filtre d’affichage ?",
    "o": [
      "Le premier écarte définitivement, le second masque",
      "Le premier chiffre le fichier de capture, le second le déchiffre ensuite",
      "Le premier vise IPv4, le second uniquement IPv6",
      "Le premier est réservé aux équipements réseau"
    ],
    "e": "Ce qu’un filtre de capture exclut n’est jamais écrit ; un filtre d’affichage peut être retiré pour tout revoir.",
    "w": {
      "1": "Aucun des deux ne chiffre.",
      "2": "Les deux gèrent IPv4 et IPv6.",
      "3": "Les deux s’utilisent sur un poste d’analyse."
    }
  },
  {
    "id": "b-pkt-q7",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Quel filtre d’affichage Wireshark montre les paquets de l’hôte 10.0.0.5, en source ou en destination ?",
    "o": [
      "`ip.addr == 10.0.0.5`",
      "`host 10.0.0.5`",
      "`ip.src == 10.0.0.5`",
      "`addr: 10.0.0.5`"
    ],
    "e": "`ip.addr` porte sur les deux sens. `host` appartient à la syntaxe BPF des filtres de capture.",
    "w": {
      "1": "C’est la syntaxe d’un filtre de capture.",
      "2": "Ce filtre ne retient que les paquets émis par l’hôte.",
      "3": "Cette écriture n’existe pas."
    }
  },
  {
    "id": "b-pkt-q8",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Quel filtre de capture BPF enregistre tout sauf le SSH sur le port 22 ?",
    "o": [
      "`not port 22`",
      "`tcp.port != 22`",
      "`drop ssh`",
      "`port 22 off`"
    ],
    "e": "BPF combine les primitives avec `and`, `or` et `not`. Exclure sa propre session SSH évite de capturer la capture distante.",
    "w": {
      "1": "Syntaxe d’affichage de Wireshark, non BPF.",
      "2": "`drop` n’est pas une primitive BPF.",
      "3": "Cette forme n’est pas reconnue."
    }
  },
  {
    "id": "b-pkt-q9",
    "t": "short",
    "d": 1,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Quelle option de tcpdump désactive la résolution des noms ? (avec le tiret)",
    "a": [
      "-n"
    ],
    "e": "`-n` affiche les adresses numériques : plus rapide, et aucune requête DNS n’est ajoutée par l’outil."
  },
  {
    "id": "b-pkt-q10",
    "t": "short",
    "d": 2,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Quelle option de tcpdump écrit les paquets bruts dans un fichier ? (avec le tiret)",
    "a": [
      "-w"
    ],
    "e": "`-w fichier.pcap` enregistre les paquets pour relecture avec `-r` ou dans Wireshark."
  },
  {
    "id": "b-pkt-q11",
    "t": "truefalse",
    "d": 2,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Retirer un filtre d’affichage fait réapparaître les paquets masqués.",
    "v": true,
    "e": "Les paquets restent dans la capture ; seul l’affichage change."
  },
  {
    "id": "b-pkt-q12",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Quel filtre d’affichage isole les demandes d’ouverture de connexion TCP ?",
    "o": [
      "`tcp.flags.syn == 1 && tcp.flags.ack == 0`",
      "`tcp.flags.syn == 1 && tcp.flags.ack == 1`",
      "`tcp.flags.fin == 1 && tcp.flags.ack == 0`",
      "`tcp.flags.reset == 1 && tcp.flags.syn == 0`"
    ],
    "e": "Le premier segment d’une ouverture porte SYN sans ACK ; la réponse porte les deux.",
    "w": {
      "1": "Ce filtre montre les réponses SYN-ACK.",
      "2": "FIN concerne la fermeture.",
      "3": "RST signale un refus ou une coupure."
    }
  },
  {
    "id": "b-pkt-q13",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "Quelle suite de drapeaux ouvre une connexion TCP ?",
    "o": [
      "SYN, SYN-ACK, ACK",
      "ACK, SYN, SYN-ACK",
      "SYN, ACK, FIN-ACK",
      "RST, SYN-ACK, ACK"
    ],
    "e": "Le client propose, le serveur accepte et propose à son tour, le client confirme.",
    "w": {
      "1": "Un ACK ne peut précéder la demande.",
      "2": "FIN appartient à la fermeture.",
      "3": "RST interrompt au lieu d’ouvrir."
    }
  },
  {
    "id": "b-pkt-q14",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "Que suggère une réponse RST-ACK à un SYN ?",
    "o": [
      "Le port est fermé ou le trafic est rejeté",
      "Le serveur accepte la demande et attend maintenant des données",
      "Le paquet SYN s’est perdu en chemin",
      "La connexion est déjà établie et saine"
    ],
    "e": "Une réponse explicite de refus prouve que quelque chose a reçu le SYN, contrairement à un silence.",
    "w": {
      "1": "Une acceptation est un SYN-ACK.",
      "2": "S’il était perdu, aucune réponse ne viendrait.",
      "3": "Aucune connexion n’est établie."
    }
  },
  {
    "id": "b-pkt-q15",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "Des SYN sont retransmis sans aucune réponse. Quelle hypothèse est cohérente ?",
    "o": [
      "Un pare-feu les jette silencieusement",
      "Le serveur a fermé proprement la session",
      "Le certificat TLS présenté par le serveur a expiré",
      "L’application a renvoyé une erreur HTTP 500"
    ],
    "e": "Le silence évoque un filtrage sans réponse, un hôte injoignable ou un problème de route, avant toute couche applicative.",
    "w": {
      "1": "Une fermeture suppose une session établie.",
      "2": "TLS commence après la connexion TCP.",
      "3": "Une erreur HTTP exige une connexion ouverte."
    }
  },
  {
    "id": "b-pkt-q16",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "Un destinataire annonce une fenêtre TCP à zéro. Que signifie ce signal ?",
    "o": [
      "Il ne peut plus recevoir de données pour le moment",
      "Il souhaite fermer définitivement la connexion en cours",
      "Il a détecté une attaque sur le flux en cours",
      "Il demande de passer du TCP vers le UDP"
    ],
    "e": "La fenêtre indique la place disponible. À zéro, l’émetteur attend : chercher pourquoi l’application réceptrice ne lit pas.",
    "w": {
      "1": "La fermeture utilise FIN ou RST.",
      "2": "Le champ n’a pas de rôle de sécurité.",
      "3": "TCP ne propose pas de changer de protocole."
    }
  },
  {
    "id": "b-pkt-q17",
    "t": "truefalse",
    "d": 1,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "Une fermeture TCP normale utilise le drapeau FIN dans chaque sens.",
    "v": true,
    "e": "Chaque côté signale qu’il n’a plus rien à envoyer, et l’autre l’acquitte."
  },
  {
    "id": "b-pkt-q18",
    "t": "multi",
    "d": 2,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "Quels éléments identifient un flux TCP ? (plusieurs réponses)",
    "o": [
      "Les deux adresses IP",
      "Les deux ports",
      "Le protocole de transport",
      "Le nom de l’utilisateur connecté",
      "La taille de l’écran du client"
    ],
    "k": 3,
    "e": "Adresses, ports et protocole distinguent une conversation d’une autre ; l’utilisateur n’apparaît pas dans ces en-têtes.",
    "w": {
      "3": "Les en-têtes TCP/IP ne portent pas d’identité d’utilisateur.",
      "4": "Information absente du réseau à ce niveau."
    }
  },
  {
    "id": "b-pkt-q19",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "De nombreuses retransmissions sur un même flux orientent vers quelle cause ?",
    "o": [
      "Des pertes ou une saturation sur le chemin",
      "Un mot de passe saisi de façon erronée",
      "Une zone DNS mal déclarée sur le serveur interrogé",
      "Une version trop récente du navigateur"
    ],
    "e": "TCP renvoie ce qui n’est pas acquitté à temps : pertes, files saturées ou acquittements perdus.",
    "w": {
      "1": "L’authentification ne provoque pas de retransmissions.",
      "2": "La résolution précède le flux.",
      "3": "Le navigateur ne gère pas la retransmission TCP."
    }
  },
  {
    "id": "b-pkt-q20",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-proto"
    ],
    "p": "Que signifie une réponse DNS NXDOMAIN ?",
    "o": [
      "Le nom demandé n’existe pas",
      "Le serveur web demandé est éteint",
      "Le port 53 est bloqué par le client",
      "La réponse est chiffrée de bout en bout"
    ],
    "e": "NXDOMAIN indique que le domaine n’existe pas selon la zone consultée.",
    "w": {
      "1": "Le DNS ne renseigne pas sur l’état du serveur web.",
      "2": "Une réponse reçue prouve que l’échange passe.",
      "3": "Le code ne concerne pas le chiffrement."
    }
  },
  {
    "id": "b-pkt-q21",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-proto"
    ],
    "p": "Dans un flux HTTPS capturé, qu’est-ce qui reste souvent visible à l’ouverture TLS ?",
    "o": [
      "Le nom du serveur indiqué par le champ SNI",
      "Le mot de passe saisi dans le formulaire",
      "Le contenu complet de la page demandée",
      "Les cookies de session de l’utilisateur"
    ],
    "e": "Le SNI est envoyé dans le premier message du client, en clair sauf mécanisme de chiffrement de ce champ.",
    "w": {
      "1": "Il circule dans le canal chiffré.",
      "2": "Le contenu est chiffré.",
      "3": "Les cookies sont dans les en-têtes chiffrés."
    }
  },
  {
    "id": "b-pkt-q22",
    "t": "truefalse",
    "d": 2,
    "s": [
      "b-pkt-proto"
    ],
    "p": "Le chiffrement TLS masque aussi les adresses IP et les volumes échangés.",
    "v": false,
    "e": "Adresses, ports, tailles et horaires restent observables ; TLS protège le contenu."
  },
  {
    "id": "b-pkt-q23",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-proto"
    ],
    "p": "Des requêtes DNS longues et très nombreuses visent des sous-domaines aléatoires d’un même domaine. Quelle conduite adopter ?",
    "o": [
      "Corréler avec le poste et le processus avant de conclure",
      "Déclarer immédiatement une exfiltration confirmée",
      "Ignorer, car le DNS ne transporte aucune donnée",
      "Désactiver le résolveur de toute l’entreprise"
    ],
    "e": "Le motif évoque un tunnel DNS, mais certains produits légitimes génèrent aussi de tels noms. On qualifie avant d’agir, en proportion.",
    "w": {
      "1": "Un indice isolé ne confirme rien.",
      "2": "Des données peuvent être encodées dans les noms.",
      "3": "La coupure globale causerait un incident plus grave."
    }
  },
  {
    "id": "b-pkt-q24",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-proto"
    ],
    "p": "Quel effet a le DNS chiffré (DoH ou DoT) sur une capture réseau ?",
    "o": [
      "Les noms demandés ne sont plus lisibles directement",
      "Les connexions vers les serveurs disparaissent",
      "Le port 53 en clair est davantage utilisé",
      "Les adresses IP du client deviennent anonymes"
    ],
    "e": "La requête est transportée dans un canal TLS ; la visibilité se déplace vers le poste ou le résolveur.",
    "w": {
      "1": "Les connexions restent observables.",
      "2": "Il remplace le port 53 en clair.",
      "3": "Les adresses restent visibles."
    }
  },
  {
    "id": "b-pkt-q25",
    "t": "short",
    "d": 1,
    "s": [
      "b-pkt-proto"
    ],
    "p": "Sur quel port le DNS classique fonctionne-t-il ?",
    "a": [
      "53"
    ],
    "e": "Le DNS classique utilise le port 53, en UDP le plus souvent et en TCP pour les grandes réponses."
  },
  {
    "id": "b-pkt-q26",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "Avant de capturer sur un réseau d’entreprise, que faut-il avoir ?",
    "o": [
      "Une autorisation précisant le périmètre et la durée",
      "Une simple curiosité personnelle pour un problème récemment signalé",
      "Un accès physique à une prise réseau libre",
      "Une version récente de l’analyseur installé"
    ],
    "e": "La capacité technique ne donne pas le droit. L’autorisation fixe ce qui peut être observé, combien de temps et par qui.",
    "w": {
      "1": "La curiosité n’autorise rien.",
      "2": "L’accès physique ne vaut pas accord.",
      "3": "L’outil ne change pas le droit."
    }
  },
  {
    "id": "b-pkt-q27",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "Pourquoi traiter un fichier de capture comme une donnée sensible ?",
    "o": [
      "Il peut contenir identifiants et données personnelles",
      "Il modifie la configuration des équipements observés",
      "Il ralentit le réseau tant qu’il existe",
      "Il ne peut être ouvert qu’une seule fois"
    ],
    "e": "Les protocoles en clair et les en-têtes exposent des secrets et des informations sur des personnes.",
    "w": {
      "1": "Lire une capture ne configure rien.",
      "2": "Un fichier au repos ne consomme pas de bande passante.",
      "3": "Il se relit autant que voulu."
    }
  },
  {
    "id": "b-pkt-q28",
    "t": "multi",
    "d": 2,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "Quelles pratiques réduisent le risque lié à une capture ? (plusieurs réponses)",
    "o": [
      "Filtrer au plus juste dès la capture",
      "Fixer une date de suppression du fichier",
      "Déposer le fichier sur un partage public",
      "Capturer en continu sans limite de durée"
    ],
    "k": 2,
    "e": "Moins de données collectées et une durée de conservation courte réduisent ce qui pourrait fuiter.",
    "w": {
      "2": "Cela expose tout le contenu à des tiers.",
      "3": "Cela augmente le volume sensible accumulé."
    }
  },
  {
    "id": "b-pkt-q29",
    "t": "truefalse",
    "d": 1,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "Envoyer une capture brute à un service d’analyse en ligne est sans conséquence.",
    "v": false,
    "e": "Le fichier quitte votre maîtrise avec ses secrets ; il peut être conservé ou partagé."
  },
  {
    "id": "b-pkt-q30",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "Une capture pourrait servir de preuve. Quelle démarche préserve sa valeur ?",
    "o": [
      "Calculer son empreinte et analyser une copie",
      "Renommer le fichier après chaque lecture",
      "Supprimer d’abord les paquets jugés inutiles",
      "La modifier pour masquer les horaires"
    ],
    "e": "L’empreinte prouve que l’original n’a pas changé ; on documente qui l’a manipulé et quand.",
    "w": {
      "1": "Renommer n’apporte aucune preuve d’intégrité.",
      "2": "Supprimer des paquets altère la preuve.",
      "3": "Masquer les horaires détruit la chronologie."
    }
  },
  {
    "id": "b-pkt-q31",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-capture"
    ],
    "p": "De part et d’autre d’une traduction d’adresses (NAT), que constate-t-on ?",
    "o": [
      "La même connexion porte des adresses différentes",
      "Les paquets sont entièrement déchiffrés",
      "Le trafic UDP devient du trafic TCP",
      "Les numéros de port disparaissent toujours"
    ],
    "e": "La traduction réécrit adresses et souvent ports : il faut le savoir pour rapprocher deux captures.",
    "w": {
      "1": "Le NAT ne déchiffre rien.",
      "2": "Il ne change pas le protocole de transport.",
      "3": "Les ports sont réécrits, pas supprimés."
    }
  },
  {
    "id": "b-pkt-q32",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-capture"
    ],
    "p": "Quel outil en ligne de commande est le plus courant pour capturer sous Linux ?",
    "o": [
      "tcpdump",
      "netstat",
      "traceroute",
      "hostname"
    ],
    "e": "tcpdump capture et affiche les paquets depuis un terminal, et peut les enregistrer dans un fichier relisible par Wireshark.",
    "w": {
      "1": "netstat liste les connexions sans enregistrer les paquets.",
      "2": "traceroute cherche le chemin vers une destination.",
      "3": "hostname affiche le nom de la machine."
    }
  },
  {
    "id": "b-pkt-q33",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-filter"
    ],
    "p": "Quel filtre de capture BPF ne garde que le trafic vers ou depuis le réseau 10.0.0.0/24 ?",
    "o": [
      "`net 10.0.0.0/24`",
      "`ip.addr == 10.0.0.0/24`",
      "`subnet == 10.0.0.0/24`",
      "`range 10.0.0.0 to 10.0.0.255`"
    ],
    "e": "La primitive `net` de BPF accepte un préfixe et couvre la source comme la destination.",
    "w": {
      "1": "C’est la syntaxe des filtres d’affichage.",
      "2": "`subnet` n’est pas une primitive BPF.",
      "3": "Cette écriture n’est pas reconnue par BPF."
    }
  },
  {
    "id": "b-pkt-q34",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-tcp"
    ],
    "p": "Dans la sortie de tcpdump, que désigne `Flags [P.]` ?",
    "o": [
      "PSH et ACK",
      "SYN et un acquittement",
      "Fermeture puis réinitialisation",
      "Paquet perdu puis retransmis"
    ],
    "e": "`P` représente PSH, qui demande de remettre les données à l’application, et le point représente ACK.",
    "w": {
      "1": "SYN est noté `S`.",
      "2": "FIN est noté `F` et RST `R`.",
      "3": "Les retransmissions ne sont pas un drapeau TCP."
    }
  },
  {
    "id": "b-pkt-q35",
    "t": "single",
    "d": 1,
    "s": [
      "b-pkt-proto"
    ],
    "p": "Quel enregistrement DNS associe un nom à une adresse IPv6 ?",
    "o": [
      "AAAA",
      "A",
      "MX",
      "PTR (résolution inverse)"
    ],
    "e": "L’enregistrement AAAA porte une adresse IPv6 ; l’enregistrement A porte une adresse IPv4.",
    "w": {
      "1": "A désigne une adresse IPv4.",
      "2": "MX désigne les serveurs de messagerie.",
      "3": "PTR sert à la résolution inverse."
    }
  },
  {
    "id": "b-pkt-q36",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-capture"
    ],
    "p": "Quel avantage un TAP présente-t-il sur un port miroir ?",
    "o": [
      "Il ne dépend pas de la charge du commutateur",
      "Il déchiffre automatiquement le trafic observé",
      "Il supprime le besoin de toute autorisation",
      "Il filtre les attaques avant qu’elles arrivent"
    ],
    "e": "Le TAP copie le signal sur le lien lui-même, sans consommer les ressources du commutateur ni abandonner de trames pour lui.",
    "w": {
      "1": "Aucun équipement de copie ne déchiffre.",
      "2": "Le cadre légal reste le même.",
      "3": "Il observe sans filtrer."
    }
  },
  {
    "id": "b-pkt-q37",
    "t": "truefalse",
    "d": 3,
    "s": [
      "b-pkt-proto"
    ],
    "p": "Une connexion à intervalle parfaitement régulier prouve à elle seule la présence d’un logiciel malveillant.",
    "v": false,
    "e": "Des mises à jour, de la supervision ou de la synchronisation produisent le même motif ; il faut identifier le programme à l’origine."
  },
  {
    "id": "b-pkt-q38",
    "t": "single",
    "d": 2,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "Que faire d’une capture une fois le dépannage terminé ?",
    "o": [
      "La supprimer selon la règle de conservation",
      "La garder indéfiniment sur le poste personnel",
      "L’envoyer par messagerie à toute l’équipe",
      "La publier pour aider d’autres administrateurs"
    ],
    "e": "Une donnée sensible devenue inutile est un risque sans bénéfice : on l’efface à la date prévue.",
    "w": {
      "1": "La conservation illimitée accroît le risque de fuite.",
      "2": "La diffusion multiplie les copies incontrôlées.",
      "3": "Elle exposerait identifiants et données personnelles."
    }
  },
  {
    "id": "b-pkt-q39",
    "t": "open",
    "d": 3,
    "s": [
      "b-pkt-tcp",
      "b-pkt-capture"
    ],
    "p": "Un utilisateur dit « l’application est lente ». Décrivez comment une capture aide à séparer le réseau, le serveur et le client.",
    "m": "Capturer pendant le problème, idéalement des deux côtés, avec un filtre sur les hôtes et le port. Mesurer le délai d’ouverture (réseau), le temps entre requête et début de réponse (serveur), les retransmissions et fenêtres à zéro (pertes ou lecture lente), et les pauses entre réponse et requête suivante (client).",
    "c": [
      "Décrit des mesures de temps précises",
      "Distingue au moins réseau et serveur",
      "Mentionne filtre et autorisation"
    ],
    "e": "La position des délais dans l’échange indique quel composant fait attendre."
  },
  {
    "id": "b-pkt-q40",
    "t": "open",
    "d": 2,
    "s": [
      "b-pkt-ethics"
    ],
    "p": "Un responsable demande de « capturer tout le trafic d’un salarié pendant un mois ». Que répondez-vous ?",
    "m": "Ne pas exécuter sur simple demande. Exiger une finalité légitime et proportionnée, l’avis du juriste et du délégué à la protection des données, l’information prévue par les règles internes, et proposer des mesures moins intrusives.",
    "c": [
      "Refuse d’agir sans cadre",
      "Évoque proportionnalité et vie privée",
      "Propose une alternative ou un circuit de décision"
    ],
    "e": "La surveillance d’une personne est encadrée ; la décision ne revient pas au seul technicien ni à un seul responsable."
  },
  {
    "id": "b-pkt-q41",
    "t": "single",
    "d": 3,
    "s": [
      "b-pkt-capture"
    ],
    "p": "Pourquoi ne pas ouvrir une capture non fiable avec les droits d’administrateur ?",
    "o": [
      "Un paquet piégé pourrait exploiter l’analyseur",
      "Les droits élevés effacent les horodatages des paquets",
      "Le fichier serait automatiquement renvoyé sur le réseau",
      "L’analyseur refuse alors d’appliquer les filtres"
    ],
    "e": "Les dissecteurs de protocoles traitent des données hostiles et ont connu des failles : limiter les droits limite l’impact.",
    "w": {
      "1": "Les droits ne modifient pas les horodatages.",
      "2": "Ouvrir un fichier ne le rejoue pas.",
      "3": "Les filtres fonctionnent quel que soit le compte."
    }
  }
];
