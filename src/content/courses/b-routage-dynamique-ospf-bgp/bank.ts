import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "ospf-q1",
    "d": 1,
    "s": [
      "ospf-base"
    ],
    "p": "Comment un routeur OSPF obtient-il sa vision du réseau ?",
    "t": "single",
    "o": [
      "En assemblant les annonces d’état de liens de l’aire",
      "En recevant seulement la distance annoncée par chaque voisin",
      "En interrogeant un serveur central des routes",
      "En lisant les numéros d’AS traversés"
    ],
    "e": "Chaque routeur diffuse des LSA dans son aire, construit la même base puis calcule ses plus courts chemins.",
    "w": {
      "1": "C’est le principe du vecteur de distance.",
      "2": "OSPF ne dépend d’aucun serveur central.",
      "3": "L’AS_PATH appartient à BGP."
    }
  },
  {
    "id": "ospf-q2",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "Quel numéro de protocole IP utilise OSPF ?",
    "t": "single",
    "o": [
      "89",
      "179",
      "17",
      "6"
    ],
    "e": "OSPF s’encapsule directement dans IP sous le numéro 89, sans TCP ni UDP.",
    "w": {
      "1": "179 est le port TCP de BGP.",
      "2": "17 désigne UDP.",
      "3": "6 désigne TCP."
    }
  },
  {
    "id": "ospf-q3",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "À quoi sert l’élection d’un routeur désigné sur un segment partagé ?",
    "t": "single",
    "o": [
      "À réduire le nombre d’adjacences complètes à maintenir",
      "À chiffrer les annonces échangées entre tous les voisins du segment",
      "À choisir le chemin Internet le moins coûteux",
      "À remplacer le calcul des plus courts chemins"
    ],
    "e": "Le DR et le BDR centralisent les échanges sur le segment et évitent un maillage complet d’adjacences.",
    "w": {
      "1": "OSPF ne chiffre pas ses annonces.",
      "2": "Le DR n’a aucun rôle vers Internet.",
      "3": "Chaque routeur calcule toujours ses chemins."
    }
  },
  {
    "id": "ospf-q4",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "Deux routeurs ordinaires d’un même segment peuvent rester en état 2-Way sans que ce soit une anomalie.",
    "t": "truefalse",
    "v": true,
    "e": "Ils ne forment une adjacence complète qu’avec le DR et le BDR. Voir 2-Way entre eux est attendu."
  },
  {
    "id": "ospf-q5",
    "d": 1,
    "s": [
      "ospf-base"
    ],
    "p": "Quel est le numéro de l’aire dorsale OSPF ?",
    "t": "short",
    "a": [
      "0",
      "0.0.0.0",
      "zero"
    ],
    "ph": "un nombre",
    "e": "Toutes les autres aires se raccordent à l’aire 0. C’est la dorsale du domaine."
  },
  {
    "id": "ospf-q6",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "Quel est l’effet d’une interface OSPF déclarée passive ?",
    "t": "single",
    "o": [
      "Son réseau est annoncé, sans adjacence sur l’interface",
      "Son réseau disparaît de toutes les annonces de l’aire",
      "Elle reçoit les routes mais n’en émet plus aucune",
      "Elle bascule automatiquement vers BGP"
    ],
    "e": "L’interface passive évite qu’un hôte du réseau devienne voisin OSPF.",
    "w": {
      "1": "Le réseau reste annoncé.",
      "2": "Aucun Hello n’est traité, donc aucun voisin.",
      "3": "Il n’existe pas de telle bascule."
    }
  },
  {
    "id": "ospf-q7",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "Quels paramètres doivent concorder pour former un voisinage OSPF ?",
    "t": "multi",
    "o": [
      "L’identifiant d’aire",
      "Les intervalles Hello et Dead",
      "Le type d’authentification et la clé",
      "Le nom d’hôte des routeurs",
      "La marque du matériel"
    ],
    "k": 3,
    "e": "Aire, temporisateurs et authentification figurent parmi les conditions de voisinage.",
    "w": {
      "3": "Le nom d’hôte n’est pas comparé.",
      "4": "OSPF est un standard interopérable."
    }
  },
  {
    "id": "ospf-q8",
    "d": 3,
    "s": [
      "route-diag"
    ],
    "p": "Un voisin OSPF reste bloqué en ExStart. Que vérifier en premier ?",
    "t": "single",
    "o": [
      "La concordance de la MTU des deux interfaces",
      "La préférence locale configurée dans BGP",
      "La présence d’un enregistrement DNS du voisin",
      "Le nombre maximal de préfixes reçus"
    ],
    "e": "Un écart de MTU bloque typiquement l’échange des descriptions de base.",
    "w": {
      "1": "Elle n’intervient pas dans une adjacence OSPF.",
      "2": "OSPF n’utilise pas le DNS.",
      "3": "Ce garde-fou concerne BGP."
    }
  },
  {
    "id": "ospf-q9",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "Un voisin reste en état Init. Qu’indique cet état ?",
    "t": "single",
    "o": [
      "Ses Hello arrivent, mais les nôtres ne lui parviennent pas",
      "Les deux bases sont déjà synchronisées entre voisins",
      "Le routeur désigné vient d’être élu sur le segment",
      "La session TCP de routage est établie"
    ],
    "e": "En Init, notre identifiant ne figure pas encore dans les Hello reçus.",
    "w": {
      "1": "L’état synchronisé est Full.",
      "2": "Init précède toute élection utile.",
      "3": "OSPF n’utilise pas TCP."
    }
  },
  {
    "id": "ospf-q10",
    "d": 3,
    "s": [
      "ospf-base"
    ],
    "p": "Expliquez pourquoi le résumé de routes entre aires améliore la stabilité.",
    "t": "open",
    "m": "L’agrégat reste annoncé quand un sous-réseau interne disparaît : les autres aires n’ont pas à recalculer, les bases sont plus petites, à condition d’un adressage contigu.",
    "c": [
      "Cite la limitation de la propagation des changements",
      "Mentionne le besoin d’un adressage hiérarchique"
    ],
    "e": "Le résumé contient l’instabilité locale et réduit la taille des bases. Les autres aires voient un préfixe stable."
  },
  {
    "id": "ospf-q11",
    "d": 1,
    "s": [
      "bgp-base"
    ],
    "p": "Quel transport utilise une session BGP ?",
    "t": "single",
    "o": [
      "TCP sur le port 179",
      "UDP sur le port 520",
      "IP protocole 89 direct",
      "UDP sur le port 161"
    ],
    "e": "Les voisins BGP sont configurés explicitement et dialoguent sur TCP 179. Rien n’est découvert automatiquement.",
    "w": {
      "1": "520 est le port de RIP.",
      "2": "C’est le transport d’OSPF.",
      "3": "161 est le port de SNMP."
    }
  },
  {
    "id": "ospf-q12",
    "d": 2,
    "s": [
      "bgp-base"
    ],
    "p": "Comment BGP évite-t-il les boucles entre systèmes autonomes ?",
    "t": "single",
    "o": [
      "En rejetant un AS_PATH qui contient son propre numéro",
      "En élisant un routeur désigné pour chaque système autonome",
      "En limitant chaque annonce à quinze sauts",
      "En chiffrant la liste des systèmes traversés"
    ],
    "e": "La présence de son propre AS dans le chemin révèle une boucle. L’annonce est alors rejetée.",
    "w": {
      "1": "Cette élection est propre à OSPF.",
      "2": "Cette limite est celle de RIP.",
      "3": "L’AS_PATH n’est pas chiffré."
    }
  },
  {
    "id": "ospf-q13",
    "d": 2,
    "s": [
      "bgp-base"
    ],
    "p": "Quel attribut sert à choisir votre sortie préférée dans votre AS ?",
    "t": "single",
    "o": [
      "La préférence locale, la plus élevée",
      "Le MED annoncé au voisin, le plus élevé",
      "Le temporisateur de maintien, le plus court",
      "L’identifiant de routeur, le plus élevé"
    ],
    "e": "La préférence locale est partagée dans l’AS et précède la longueur du chemin.",
    "w": {
      "1": "Le MED suggère une entrée au voisin, et le plus bas est préféré.",
      "2": "Il détecte la perte de session, sans choisir de chemin.",
      "3": "Ce n’est qu’un départage tardif, et le plus bas l’emporte en général."
    }
  },
  {
    "id": "ospf-q14",
    "d": 2,
    "s": [
      "bgp-base"
    ],
    "p": "À préférence locale égale, BGP favorise en général l’AS_PATH le plus court.",
    "t": "truefalse",
    "v": true,
    "e": "La longueur de l’AS_PATH est le critère suivant habituel. Il ne reflète ni le débit ni la latence."
  },
  {
    "id": "ospf-q15",
    "d": 3,
    "s": [
      "bgp-base"
    ],
    "p": "Un routeur réannonce librement à ses pairs iBGP les routes apprises en iBGP.",
    "t": "truefalse",
    "v": false,
    "e": "La règle l’interdit, d’où le maillage complet ou les réflecteurs de routes. Cela évite les boucles à l’intérieur de l’AS."
  },
  {
    "id": "ospf-q16",
    "d": 3,
    "s": [
      "bgp-base"
    ],
    "p": "Une route existe sur R1 mais pas sur R3, tous deux reliés à R2 en iBGP dans le même AS. Quelle cause est probable ?",
    "t": "single",
    "o": [
      "R2 n’est pas réflecteur et le maillage iBGP est incomplet",
      "R3 utilise une aire dorsale OSPF différente de l’aire zéro habituelle",
      "La validation RPKI chiffre la route entre R1 et R2",
      "Le port TCP 89 est filtré entre les routeurs"
    ],
    "e": "Sans réflecteur, une route iBGP n’est pas relayée par R2 vers R3. Il faut un réflecteur ou une session directe entre R1 et R3.",
    "w": {
      "1": "La dorsale est toujours l’aire 0, et cela ne filtre pas iBGP.",
      "2": "RPKI ne chiffre rien.",
      "3": "BGP utilise TCP 179 ; 89 est le protocole d’OSPF."
    }
  },
  {
    "id": "ospf-q17",
    "d": 2,
    "s": [
      "bgp-base"
    ],
    "p": "Comment nomme-t-on la session BGP entre deux systèmes autonomes différents ?",
    "t": "short",
    "a": [
      "eBGP",
      "e-bgp",
      "bgp externe"
    ],
    "ph": "un sigle",
    "e": "On parle d’eBGP entre AS et d’iBGP à l’intérieur d’un AS. Les règles de réannonce diffèrent entre les deux."
  },
  {
    "id": "ospf-q18",
    "d": 1,
    "s": [
      "bgp-base"
    ],
    "p": "Dans un résumé BGP, que signifie l’état Active pour un voisin ?",
    "t": "single",
    "o": [
      "La session n’est pas établie et le routeur essaie encore",
      "La session est établie et échange activement des routes",
      "Le voisin est devenu le routeur désigné du segment",
      "Toutes les routes du voisin ont été validées par RPKI"
    ],
    "e": "Active indique une tentative de connexion, pas un fonctionnement normal. Il faut chercher pourquoi la connexion échoue.",
    "w": {
      "1": "Une session établie affiche le nombre de préfixes reçus.",
      "2": "BGP n’élit pas de routeur désigné.",
      "3": "Cet état ne décrit pas la validation."
    }
  },
  {
    "id": "ospf-q19",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "Qu’est-ce qu’une fuite de routes ?",
    "t": "single",
    "o": [
      "La réannonce de routes au-delà du périmètre prévu",
      "Le vol de la clé d’authentification d’une session",
      "La perte de paquets pendant la convergence du réseau",
      "La publication des préfixes dans un registre"
    ],
    "e": "Une fuite propage des routes apprises d’un voisin vers un autre qui ne devrait pas les recevoir.",
    "w": {
      "1": "C’est une compromission de secret, pas une fuite de routes.",
      "2": "C’est un effet transitoire.",
      "3": "Publier une attestation est une bonne pratique."
    }
  },
  {
    "id": "ospf-q20",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "Que prévoit la RFC 8212 pour une session eBGP sans politique explicite ?",
    "t": "single",
    "o": [
      "Aucune route n’est acceptée ni annoncée",
      "Toutes les routes sont acceptées puis réannoncées",
      "La session est fermée après trente secondes",
      "Seules les routes les plus courtes sont gardées"
    ],
    "e": "Le refus par défaut oblige à décrire explicitement ce qui est échangé. Une erreur d’oubli ne devient ainsi plus une fuite.",
    "w": {
      "1": "C’est l’ancien comportement dangereux.",
      "2": "La session peut rester établie.",
      "3": "La RFC ne prévoit pas ce tri."
    }
  },
  {
    "id": "ospf-q21",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "Que vérifie la validation d’origine RPKI ?",
    "t": "single",
    "o": [
      "Que l’AS d’origine est autorisé à annoncer le préfixe",
      "Que chaque saut du chemin parcouru a signé l’annonce reçue",
      "Que le trafic du préfixe est chiffré de bout en bout",
      "Que le voisin dispose d’une capacité suffisante"
    ],
    "e": "La validation compare l’annonce aux autorisations signées d’origine.",
    "w": {
      "1": "La signature du chemin relève de BGPsec.",
      "2": "RPKI ne chiffre pas le trafic.",
      "3": "La capacité n’est pas contrôlée."
    }
  },
  {
    "id": "ospf-q22",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "La validation RPKI d’origine protège à elle seule contre toute manipulation de l’AS_PATH.",
    "t": "truefalse",
    "v": false,
    "e": "Elle contrôle l’origine, pas la totalité du chemin. Un chemin falsifié avec la bonne origine reste accepté."
  },
  {
    "id": "ospf-q23",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "Quelles mesures limitent les dégâts d’une mauvaise annonce ?",
    "t": "multi",
    "o": [
      "Des listes de préfixes en entrée et en sortie",
      "Un nombre maximal de préfixes par voisin",
      "La validation d’origine RPKI",
      "Un temporisateur de maintien beaucoup plus long",
      "La désactivation des journaux du routeur"
    ],
    "k": 3,
    "e": "Filtres, limites et validation d’origine se complètent. Aucune ne suffit seule.",
    "w": {
      "3": "Il retarde la détection sans filtrer.",
      "4": "Elle supprime la visibilité."
    }
  },
  {
    "id": "ospf-q24",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "Quelle protection remplace l’option MD5 pour les sessions TCP de routage ?",
    "t": "single",
    "o": [
      "TCP-AO, définie par la RFC 5925",
      "TLS 1.0 ajouté au-dessus du port 179",
      "Le protocole Telnet avec mot de passe",
      "La traduction d’adresses entre voisins"
    ],
    "e": "TCP-AO authentifie les segments avec des algorithmes plus robustes et permet le changement de clés.",
    "w": {
      "1": "TLS 1.0 est obsolète et n’est pas ce mécanisme.",
      "2": "Telnet n’authentifie pas les segments TCP.",
      "3": "Le NAT n’authentifie rien."
    }
  },
  {
    "id": "ospf-q25",
    "d": 3,
    "s": [
      "route-secu"
    ],
    "p": "Sur quel principe repose GTSM pour un voisin directement connecté ?",
    "t": "single",
    "o": [
      "Refuser les paquets dont la durée de vie a diminué",
      "Refuser les paquets dont la taille dépasse la MTU du lien",
      "Refuser les annonces dont le MED n’est pas nul",
      "Refuser les sessions ouvertes hors des heures ouvrées"
    ],
    "e": "Un paquet venu de loin traverse des routeurs qui décrémentent sa durée de vie.",
    "w": {
      "1": "La taille ne dit rien de la distance.",
      "2": "Le MED est un attribut de routage.",
      "3": "GTSM n’a pas de notion d’horaire."
    }
  },
  {
    "id": "ospf-q26",
    "d": 1,
    "s": [
      "route-secu"
    ],
    "p": "BFD permet de détecter plus vite la perte d’un voisin que les seuls temporisateurs du protocole.",
    "t": "truefalse",
    "v": true,
    "e": "BFD échange des messages fréquents et avertit le protocole de routage."
  },
  {
    "id": "ospf-q27",
    "d": 3,
    "s": [
      "route-secu"
    ],
    "p": "Proposez un plan de protection d’une session eBGP avec un fournisseur.",
    "t": "open",
    "m": "Filtres explicites en entrée et en sortie, limite de préfixes, authentification TCP-AO ou à défaut MD5, GTSM, validation RPKI, restriction d’accès au port 179, supervision et retour arrière.",
    "c": [
      "Propose des filtres de routes dans les deux sens",
      "Protège la session et prévoit la supervision"
    ],
    "e": "La défense combine filtrage, protection de session et observation. Chaque couche couvre les limites des autres."
  },
  {
    "id": "ospf-q28",
    "d": 1,
    "s": [
      "route-diag"
    ],
    "p": "Deux routes mènent à une adresse : 10.0.0.0/16 et 10.0.5.0/24. Laquelle est utilisée pour 10.0.5.9 ?",
    "t": "single",
    "o": [
      "La route /24, car elle est plus précise",
      "La route /16, car elle couvre davantage d’hôtes",
      "Celle apprise en premier par le routeur",
      "Les deux, un paquet sur deux"
    ],
    "e": "Le plus long préfixe correspondant l’emporte toujours. La préférence entre protocoles ne départage que des préfixes identiques.",
    "w": {
      "1": "La couverture plus large est moins précise.",
      "2": "L’ancienneté n’entre pas avant la précision.",
      "3": "Le partage de charge suppose des préfixes identiques."
    }
  },
  {
    "id": "ospf-q29",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "Le trafic part vers un site mais aucune réponse ne revient. Que soupçonner en priorité ?",
    "t": "single",
    "o": [
      "Une route de retour manquante ou un filtrage asymétrique",
      "Une base de liens trop bien synchronisée entre les aires",
      "Un numéro d’AS trop petit du côté du fournisseur",
      "Un préfixe local annoncé avec la plus longue précision"
    ],
    "e": "Il faut toujours vérifier le chemin dans les deux sens. Le filtrage peut différer selon le sens.",
    "w": {
      "1": "Une synchronisation correcte ne coupe rien.",
      "2": "La valeur du numéro n’a pas cet effet.",
      "3": "C’est une condition normale de routage."
    }
  },
  {
    "id": "ospf-q30",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "Quelle commande FRRouting liste les adjacences OSPF ?",
    "t": "short",
    "a": [
      "show ip ospf neighbor",
      "sh ip ospf neighbor",
      "show ip ospf neigh"
    ],
    "ph": "commande",
    "e": "`show ip ospf neighbor` affiche l’état de chaque voisin. L’état Full indique une adjacence complète."
  },
  {
    "id": "ospf-q31",
    "d": 1,
    "s": [
      "route-diag"
    ],
    "p": "Une session BGP établie peut tout de même ne recevoir aucun préfixe à cause d’un filtre.",
    "t": "truefalse",
    "v": true,
    "e": "L’état de la session et le contenu échangé sont deux vérifications distinctes. Lisez le nombre de préfixes reçus."
  },
  {
    "id": "ospf-q32",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "Quels signes justifient d’ouvrir un incident de routage ?",
    "t": "multi",
    "o": [
      "Un saut soudain du nombre de préfixes reçus",
      "Un préfixe plus précis que le vôtre annoncé par un AS inconnu",
      "Des changements d’état répétés d’un voisin",
      "Une adjacence OSPF stable à l’état Full depuis un mois"
    ],
    "k": 3,
    "e": "Volume, origine et instabilité sont les signaux à surveiller. Chacun appelle une vérification immédiate.",
    "w": {
      "3": "C’est le fonctionnement attendu."
    }
  },
  {
    "id": "ospf-q33",
    "d": 3,
    "s": [
      "route-diag"
    ],
    "p": "Après un changement, quelle vérification prouve le mieux le résultat ?",
    "t": "single",
    "o": [
      "Comparer voisins, préfixes et destinations témoins aux relevés d’avant",
      "Constater que la commande de configuration n’a affiché aucune erreur de syntaxe",
      "Attendre une journée sans recevoir d’appel des utilisateurs",
      "Redémarrer tous les routeurs pour vider les tables"
    ],
    "e": "Les relevés avant et après donnent une preuve comparable. Sans relevé initial, rien ne peut être comparé.",
    "w": {
      "1": "Une syntaxe valide peut produire un routage faux.",
      "2": "L’absence d’appel ne prouve rien.",
      "3": "Cela crée une panne sans apporter de preuve."
    }
  },
  {
    "id": "ospf-q34",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "Une convergence plus rapide est toujours préférable, sans aucune contrepartie.",
    "t": "truefalse",
    "v": false,
    "e": "Des temporisateurs trop agressifs provoquent des fausses pannes sur un lien chargé. Le réglage doit être mesuré sur le lien réel."
  },
  {
    "id": "ospf-q35",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "Quelle famille d’algorithmes la RFC 5709 ajoute-t-elle à l’authentification OSPFv2 ?",
    "t": "single",
    "o": [
      "Les fonctions SHA avec HMAC",
      "Le chiffrement RC4 en continu",
      "La signature RSA sur chaque paquet",
      "Le mot de passe transmis en clair"
    ],
    "e": "La RFC 5709 définit HMAC-SHA pour l’authentification cryptographique d’OSPFv2.",
    "w": {
      "1": "RC4 n’est pas utilisé et est obsolète.",
      "2": "La RFC 5709 ne prévoit pas de signature asymétrique.",
      "3": "Ce mode ancien n’est pas une protection."
    }
  },
  {
    "id": "ospf-q36",
    "d": 1,
    "s": [
      "ospf-base"
    ],
    "p": "Quel algorithme un routeur OSPF applique-t-il à sa base de liens ?",
    "t": "single",
    "o": [
      "Dijkstra",
      "Diffie-Hellman",
      "Le tri à bulles",
      "La validation RPKI"
    ],
    "e": "Dijkstra calcule l’arbre des plus courts chemins à partir de la base. Le calcul est refait quand la topologie change.",
    "w": {
      "1": "C’est un échange de clés.",
      "2": "Il ne calcule aucun chemin.",
      "3": "Elle concerne les annonces BGP."
    }
  },
  {
    "id": "ospf-q37",
    "d": 2,
    "s": [
      "ospf-base"
    ],
    "p": "Que fait un routeur de bordure d’aire ?",
    "t": "single",
    "o": [
      "Il relie une aire à la dorsale",
      "Il traduit les adresses privées vers l’extérieur",
      "Il ouvre les sessions TCP avec les fournisseurs",
      "Il signe les attestations d’origine des préfixes"
    ],
    "e": "L’ABR connecte des aires à l’aire 0 et peut résumer leurs préfixes.",
    "w": {
      "1": "C’est le rôle du NAT.",
      "2": "Cela relève de BGP.",
      "3": "Ces attestations relèvent de RPKI."
    }
  },
  {
    "id": "ospf-q38",
    "d": 2,
    "s": [
      "bgp-base"
    ],
    "p": "Lequel de ces critères est comparé avant la longueur de l’AS_PATH ?",
    "t": "single",
    "o": [
      "La préférence locale",
      "Le MED reçu du système voisin",
      "L’identifiant le plus bas du routeur",
      "Le caractère interne ou externe du pair"
    ],
    "e": "La préférence locale précède la longueur du chemin. Elle exprime votre politique de sortie.",
    "w": {
      "1": "Il intervient plus tard.",
      "2": "C’est un départage tardif.",
      "3": "Ce critère vient après le chemin."
    }
  },
  {
    "id": "ospf-q39",
    "d": 3,
    "s": [
      "route-secu"
    ],
    "p": "Pourquoi limiter le nombre de préfixes reçus d’un voisin ?",
    "t": "single",
    "o": [
      "Pour contenir une fuite massive",
      "Pour chiffrer le contenu de la session de routage",
      "Pour accélérer l’élection du routeur désigné",
      "Pour remplacer le filtrage par listes de préfixes"
    ],
    "e": "Au-delà du seuil, le routeur alerte ou coupe la session. Une fuite ne remplit alors pas la table sans limite.",
    "w": {
      "1": "Une limite ne chiffre rien.",
      "2": "Il n’y en a pas en BGP.",
      "3": "Elle le complète seulement."
    }
  },
  {
    "id": "ospf-q40",
    "d": 2,
    "s": [
      "route-diag"
    ],
    "p": "Quelle vérification précède l’étude des attributs BGP quand un voisin ne monte pas ?",
    "t": "single",
    "o": [
      "La joignabilité du port 179",
      "La longueur des chemins reçus du voisin absent",
      "La préférence locale des routes apprises de lui",
      "L’aire OSPF déclarée pour cette adresse externe"
    ],
    "e": "Il faut d’abord que le transport fonctionne. Vérifiez routage, filtres et écoute du voisin.",
    "w": {
      "1": "Aucun chemin n’est reçu sans session.",
      "2": "Aucune route n’est apprise.",
      "3": "BGP ne dépend pas d’une aire."
    }
  },
  {
    "id": "ospf-q41",
    "d": 1,
    "s": [
      "bgp-base"
    ],
    "p": "Les voisins BGP sont configurés explicitement et ne se découvrent pas automatiquement.",
    "t": "truefalse",
    "v": true,
    "e": "Chaque session est déclarée avec l’adresse et l’AS du voisin. Un voisin non déclaré est ignoré."
  },
  {
    "id": "ospf-q42",
    "d": 2,
    "s": [
      "route-secu"
    ],
    "p": "Quel sigle désigne l’infrastructure de clés qui porte les autorisations d’origine des préfixes ?",
    "t": "short",
    "a": [
      "RPKI"
    ],
    "ph": "un sigle",
    "e": "RPKI porte les attestations signées utilisées pour la validation d’origine."
  }
];
