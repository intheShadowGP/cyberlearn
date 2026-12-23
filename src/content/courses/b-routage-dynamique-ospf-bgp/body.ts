import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "b-routage-dynamique-ospf-bgp",
  "lesson": {
    "intro": "Une table de routage peut être remplie à la main, mais dès que le réseau grandit ou qu’un lien tombe, il faut que les routeurs se parlent. Deux protocoles dominent : OSPF à l’intérieur d’une organisation, BGP entre organisations et, de plus en plus, dans les centres de données. Ils décident par où passe le trafic : une erreur ou une annonce frauduleuse peut l’interrompre ou le détourner.",
    "sections": [
      {
        "id": "principes",
        "title": "Pourquoi un routage dynamique",
        "blocks": [
          {
            "t": "p",
            "text": "Une route statique dit : « pour atteindre ce préfixe, envoie à ce voisin ». Elle est simple, prévisible et sans échange réseau, ce qui est un avantage sur une petite liaison. Mais elle ignore les pannes situées plus loin : le routeur continue d’envoyer des paquets vers un chemin mort tant que personne ne corrige la configuration."
          },
          {
            "t": "p",
            "text": "Un protocole dynamique fait échanger aux routeurs des informations de joignabilité, calcule les meilleurs chemins et les recalcule quand la topologie change. Le temps nécessaire pour que tous les routeurs retrouvent une vision cohérente s’appelle la convergence. Pendant ce délai, des paquets peuvent être perdus ou tourner en boucle, d’où l’importance de le mesurer."
          },
          {
            "t": "def",
            "term": "Protocole intérieur (IGP)",
            "text": "protocole de routage utilisé à l’intérieur d’un même domaine d’administration, comme OSPF ou IS-IS."
          },
          {
            "t": "def",
            "term": "Système autonome (AS)",
            "text": "ensemble de réseaux sous une même politique de routage, identifié par un numéro d’AS."
          },
          {
            "t": "table",
            "head": [
              "Type de routage",
              "Atout",
              "Limite"
            ],
            "rows": [
              [
                "Statique",
                "Simple, prévisible, sans échange",
                "Ne s’adapte pas aux pannes lointaines"
              ],
              [
                "Dynamique intérieur (OSPF)",
                "Convergence automatique",
                "Exige conception et surveillance"
              ],
              [
                "Entre organisations (BGP)",
                "Politique fine à grande échelle",
                "Une erreur se propage loin"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Quand plusieurs sources proposent le même préfixe, le routeur les départage d’abord par une préférence propre au constructeur, appelée distance administrative sur les équipements Cisco, puis par la métrique du protocole. Le préfixe le plus précis l’emporte toujours avant ces comparaisons : une route /24 gagne contre une route /16, quelle que soit leur origine."
          }
        ]
      },
      {
        "id": "ospf",
        "title": "OSPF : une carte partagée du réseau",
        "blocks": [
          {
            "t": "p",
            "text": "OSPF est un protocole à états de liens. Chaque routeur décrit ses interfaces et leurs voisins dans des annonces appelées LSA, qui sont diffusées à tous les routeurs de la même aire. Chacun construit ainsi la même base de données, puis calcule seul l’arbre des plus courts chemins avec l’algorithme de Dijkstra. La métrique est un coût, généralement inversement proportionnel au débit de l’interface."
          },
          {
            "t": "p",
            "text": "OSPF circule directement sur IP, avec le numéro de protocole 89, et utilise des adresses de multidiffusion réservées. Deux voisins doivent s’accorder sur plusieurs paramètres avant d’échanger leurs bases : l’aire, les intervalles Hello et Dead, l’authentification, et le type de réseau. Un seul désaccord et l’adjacence ne monte pas."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Les routeurs échangent des paquets Hello et se découvrent.",
              "Ils comparent leurs paramètres et deviennent voisins.",
              "Ils décrivent puis complètent leurs bases de liens.",
              "Chacun calcule ses plus courts chemins et remplit sa table."
            ]
          },
          {
            "t": "p",
            "text": "Sur un segment Ethernet partagé, OSPF élit un routeur désigné (DR) et un remplaçant (BDR) pour éviter que chaque paire de voisins n’échange toutes les informations. Les autres routeurs ne forment une adjacence complète qu’avec eux : voir deux voisins « 2-Way » entre routeurs ordinaires est donc normal, pas une panne."
          },
          {
            "t": "p",
            "text": "Une adjacence saine affiche l’état « Full ». Un voisin bloqué en « Init » signifie que vous entendez ses Hello mais qu’il n’entend pas les vôtres ; bloqué en « ExStart » ou « Exchange », il faut vérifier en premier la taille maximale de paquet (MTU) des deux côtés, cause fréquente et discrète."
          }
        ]
      },
      {
        "id": "aires",
        "title": "Les aires et la conception OSPF",
        "blocks": [
          {
            "t": "p",
            "text": "Plus la base de liens est grande, plus chaque changement coûte en mémoire et en calcul. OSPF découpe donc le domaine en aires. Toutes les aires se raccordent à l’aire 0, appelée dorsale ; un routeur de bordure d’aire (ABR) relie une aire à la dorsale et peut résumer les préfixes qu’il annonce."
          },
          {
            "t": "p",
            "text": "Le résumé est aussi une mesure de stabilité : la disparition d’un petit réseau à l’intérieur d’une aire n’oblige pas les autres aires à recalculer tant que l’agrégat reste annoncé. Il suppose un plan d’adressage hiérarchique, avec des blocs contigus par site."
          },
          {
            "t": "p",
            "text": "Déclarez passives les interfaces qui mènent aux postes et aux serveurs. Le réseau est alors annoncé, mais aucun Hello n’est émis ni accepté : un poste compromis ne peut pas se faire passer pour un routeur et injecter des routes."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "router ospf\n  ospf router-id 10.0.0.1                 ! identifiant stable du routeur\n  passive-interface default              ! aucune adjacence par défaut\n  no passive-interface eth0              ! seul le lien vers l'autre routeur parle OSPF\n  network 10.0.12.0/30 area 0            ! lien de dorsale\n  network 10.1.10.0/24 area 0            ! réseau utilisateur, annoncé mais passif",
            "caption": "Configuration FRRouting commentée (vtysh)"
          },
          {
            "t": "p",
            "text": "L’authentification empêche d’accepter les paquets d’un équipement qui ne connaît pas la clé. Préférez une authentification cryptographique avec la famille SHA-2, définie pour OSPFv2 par la RFC 5709, plutôt que le mot de passe en clair ou MD5, et prévoyez le renouvellement des clés."
          }
        ]
      },
      {
        "id": "bgp",
        "title": "BGP : le routage entre organisations",
        "blocks": [
          {
            "t": "p",
            "text": "BGP échange des préfixes entre systèmes autonomes. Il ne découvre pas ses voisins : chaque session est configurée explicitement entre deux adresses et transportée sur TCP, port 179. Entre deux AS différents, on parle d’eBGP ; à l’intérieur d’un même AS, d’iBGP."
          },
          {
            "t": "p",
            "text": "C’est un protocole à vecteur de chemins : chaque annonce porte la liste des AS traversés, l’AS_PATH. Un routeur rejette une annonce qui contient déjà son propre numéro, ce qui empêche les boucles. BGP ne cherche pas le chemin le plus rapide : il applique la politique que l’opérateur a décidée."
          },
          {
            "t": "table",
            "head": [
              "Attribut",
              "Préférence",
              "Portée"
            ],
            "rows": [
              [
                "Préférence locale",
                "La plus élevée",
                "Dans votre AS"
              ],
              [
                "AS_PATH",
                "Le plus court",
                "Transmis aux voisins"
              ],
              [
                "Origine",
                "IGP avant incomplète",
                "Transmis avec l’annonce"
              ],
              [
                "MED",
                "Le plus bas",
                "Suggestion au voisin"
              ],
              [
                "eBGP ou iBGP",
                "eBGP préféré",
                "Choix du routeur"
              ]
            ]
          },
          {
            "t": "p",
            "text": "L’ordre exact de départage comporte d’autres critères, variables selon les logiciels, et commence souvent par un poids local propre au constructeur. Retenez l’idée : la préférence locale, choisie par vous pour la sortie, passe avant la longueur du chemin ; le MED n’est qu’une suggestion faite au voisin pour l’entrée."
          },
          {
            "t": "p",
            "text": "L’iBGP ne réannonce pas à un autre pair iBGP une route apprise en iBGP. Il faut donc un maillage complet des routeurs, ou des réflecteurs de routes qui relaient pour les autres. Oublier cette règle donne des routes visibles sur un routeur et absentes sur son voisin."
          },
          {
            "t": "example",
            "title": "Exemple : deux sorties Internet",
            "blocks": [
              {
                "t": "p",
                "text": "Une entreprise est reliée à deux fournisseurs. Elle veut sortir en priorité par le premier : elle attribue à ses routes une préférence locale de 200, et 100 à celles du second. Si le premier lien tombe, sa session BGP expire, ses routes disparaissent et le second chemin devient automatiquement le meilleur."
              }
            ]
          }
        ]
      },
      {
        "id": "filtrage",
        "title": "Filtrer ce qu’on annonce et ce qu’on accepte",
        "blocks": [
          {
            "t": "p",
            "text": "La plupart des grands incidents de routage viennent d’annonces erronées acceptées sans contrôle. Un client qui réannonce à un fournisseur toutes les routes apprises d’un autre fournisseur devient, sans le vouloir, un chemin de transit : c’est une fuite de routes, qui peut saturer son lien et couper des services."
          },
          {
            "t": "p",
            "text": "La RFC 8212 fixe un comportement prudent : sans politique d’import ou d’export explicite sur une session eBGP, un routeur conforme n’accepte ni n’annonce de routes. Vérifiez ce comportement sur vos équipements, car d’anciennes versions acceptent tout par défaut. La RFC 7454 rassemble les bonnes pratiques d’exploitation."
          },
          {
            "t": "list",
            "ordered": false,
            "items": [
              "N’annoncer que vos propres préfixes et ceux de vos clients.",
              "Refuser en entrée les préfixes privés, réservés ou les vôtres.",
              "Limiter le nombre de préfixes reçus par voisin.",
              "Maintenir les listes à partir d’une source de vérité et les relire."
            ]
          },
          {
            "t": "code",
            "lang": "text",
            "code": "ip prefix-list NOS-PREFIXES seq 10 permit 203.0.113.0/24   ! notre bloc (documentation)\nroute-map VERS-FAI permit 10\n  match ip address prefix-list NOS-PREFIXES                ! tout le reste est refusé implicitement\nrouter bgp 64500\n  neighbor 198.51.100.1 remote-as 64501\n  neighbor 198.51.100.1 maximum-prefix 100                 ! garde-fou contre une fuite\n  address-family ipv4 unicast\n    neighbor 198.51.100.1 route-map VERS-FAI out",
            "caption": "Politique eBGP explicite (FRRouting)"
          },
          {
            "t": "p",
            "text": "La validation d’origine par RPKI (RFC 6811) vérifie qu’un AS est autorisé à annoncer un préfixe, d’après des attestations signées. Une annonce « invalide » peut être rejetée. Elle ne valide pas le chemin complet ; les rôles BGP de la RFC 9234 aident à détecter des fuites, et BGPsec (RFC 8205), qui signe le chemin, reste très peu déployé."
          }
        ]
      },
      {
        "id": "sessions",
        "title": "Protéger les sessions et le plan de contrôle",
        "blocks": [
          {
            "t": "p",
            "text": "Une session BGP interrompue retire des milliers de routes. Protégez la connexion TCP avec TCP-AO (RFC 5925), qui remplace l’ancienne option MD5 encore très répandue. Ajoutez le mécanisme GTSM (RFC 5082) : en exigeant une durée de vie IP maximale à l’arrivée, on refuse les paquets envoyés depuis plusieurs sauts de distance."
          },
          {
            "t": "p",
            "text": "Le processeur du routeur est la ressource à défendre. Limitez par des listes de contrôle d’accès les adresses qui peuvent atteindre les ports d’administration et de routage, et mettez en place une limitation de débit du trafic destiné au routeur lui-même, souvent appelée protection du plan de contrôle."
          },
          {
            "t": "p",
            "text": "La détection rapide d’une panne peut s’appuyer sur BFD (RFC 5880), qui échange de petits messages à haute fréquence et avertit OSPF ou BGP bien avant l’expiration de leurs propres délais. Un réglage trop agressif provoque en revanche des coupures sur un lien simplement chargé : mesurez avant de resserrer."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Attention",
            "text": "N’activez jamais une authentification ou un filtre sur une session de production sans fenêtre de maintenance, accès de secours et configuration de retour arrière prête."
          }
        ]
      },
      {
        "id": "diagnostic",
        "title": "Diagnostiquer une panne de routage",
        "blocks": [
          {
            "t": "p",
            "text": "Procédez du bas vers le haut. L’interface est-elle active ? Le voisin répond-il sur le lien ? L’adjacence ou la session est-elle établie ? La route est-elle reçue, puis installée dans la table ? Enfin, le chemin de retour existe-t-il ? Une communication à sens unique est très souvent une route de retour manquante ou un filtrage asymétrique."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "show ip ospf neighbor          ! état des adjacences\nshow ip ospf database          ! annonces connues de l'aire\nshow bgp summary               ! sessions, durée et nombre de préfixes reçus\nshow bgp ipv4 unicast 203.0.113.0/24   ! chemins disponibles pour un préfixe\nshow ip route 203.0.113.0      ! route réellement installée",
            "caption": "Commandes de vérification (FRRouting)"
          },
          {
            "t": "p",
            "text": "Dans un résumé BGP, un nombre dans la dernière colonne indique les préfixes reçus sur une session établie ; un mot comme « Active » ou « Idle » signale au contraire que la session n’est pas montée, « Active » ne voulant pas dire que tout va bien. Vérifiez alors l’adresse du voisin, son numéro d’AS, la joignabilité du port 179 et l’authentification."
          },
          {
            "t": "p",
            "text": "Surveillez en continu le nombre de voisins, les changements d’état, le nombre de préfixes et les annonces de vos blocs vues depuis l’extérieur. Un saut soudain du nombre de préfixes ou un préfixe plus précis que le vôtre annoncé par un AS inconnu doivent déclencher une alerte et une procédure connue à l’avance."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "À retenir",
            "text": "Un routage sûr combine filtres explicites, authentification des sessions, interfaces passives, surveillance et capacité de retour arrière."
          }
        ]
      },
      {
        "id": "conception",
        "title": "Concevoir un changement de routage sans coupure",
        "blocks": [
          {
            "t": "p",
            "text": "Un changement de routage se prépare comme une mise en production. Décrivez l’état attendu avant et après : voisins, nombre de préfixes, chemin préféré pour quelques destinations témoins. Sauvegardez la configuration, prévoyez un accès hors bande et définissez à partir de quel signe vous reviendrez en arrière."
          },
          {
            "t": "p",
            "text": "Testez d’abord sur une maquette ou un laboratoire virtuel avec FRRouting, qui permet de reproduire plusieurs routeurs sur une seule machine. Appliquez ensuite par étapes, un équipement à la fois, en vérifiant après chacune que les destinations témoins répondent dans les deux sens. Une automatisation qui pousse la même erreur sur tous les routeurs transforme une faute de frappe en panne générale."
          },
          {
            "t": "p",
            "text": "Après le changement, comparez les relevés avec ceux d’avant et conservez-les avec la demande de modification. Cette trace explique rapidement un incident survenu plus tard et sert de référence au changement suivant."
          }
        ]
      }
    ],
    "useCases": [
      "Relier plusieurs sites d’une entreprise avec une convergence automatique.",
      "Se connecter à deux fournisseurs d’accès avec une sortie préférée et un secours.",
      "Enquêter sur un détournement ou une fuite de préfixes."
    ],
    "commonMistakes": [
      "Laisser OSPF actif sur les réseaux des utilisateurs.",
      "Ouvrir une session eBGP sans filtre explicite en entrée et en sortie.",
      "Oublier le chemin de retour lors d’un diagnostic."
    ],
    "bestPractices": [
      "Filtrer par listes de préfixes et fixer un nombre maximal de préfixes.",
      "Authentifier les adjacences et sessions, puis surveiller leurs changements d’état.",
      "Préparer le retour arrière et un accès hors bande avant tout changement."
    ],
    "keyPoints": [
      "OSPF partage une carte des liens ; BGP échange des chemins selon une politique.",
      "Le préfixe le plus précis l’emporte sur la source de la route.",
      "La validation RPKI contrôle l’origine, pas tout le chemin."
    ]
  },
  "practice": [
    {
      "id": "adjacence",
      "kind": "guided",
      "title": "Une adjacence OSPF qui ne monte pas",
      "context": [
        {
          "t": "p",
          "text": "Deux routeurs R1 et R2 sont reliés par un lien direct. `show ip ospf neighbor` affiche R2 bloqué en ExStart depuis dix minutes. R1 a une MTU de 1500 sur l’interface, R2 une MTU de 1400."
        }
      ],
      "steps": [
        "Dire ce que prouve l’état ExStart sur les paramètres déjà vérifiés.",
        "Identifier la cause la plus probable et la corriger.",
        "Indiquer comment confirmer le rétablissement."
      ]
    },
    {
      "id": "fuite",
      "kind": "case",
      "title": "Cas pratique : éviter une fuite de routes",
      "context": [
        {
          "t": "p",
          "text": "L’AS 64500 est client de deux fournisseurs (64501 et 64502) et possède le bloc 203.0.113.0/24. Aucune politique de sortie n’est configurée sur ses sessions eBGP, sur un logiciel ancien qui annonce tout par défaut."
        }
      ],
      "steps": [
        "Décrire ce qui se passera lorsqu’il recevra les routes des deux fournisseurs.",
        "Écrire la règle de sortie à appliquer.",
        "Ajouter deux garde-fous indépendants."
      ]
    },
      {
        "id": "cas-changement-routage",
        "kind": "case",
        "title": "Préparer une bascule de fournisseur",
        "context": [
          {
            "t": "p",
            "text": "Le trafic sortant doit passer du fournisseur A au fournisseur B cette nuit."
          }
        ],
        "steps": [
          "Décrire l’état attendu avant et après.",
          "Choisir l’attribut à modifier et justifier.",
          "Fixer le critère de retour arrière."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "RFC 2328 : OSPF version 2",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc2328"
    },
    {
      "title": "RFC 4271 : BGP-4",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc4271"
    },
    {
      "title": "RFC 7454 : sécurité et exploitation de BGP",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc7454"
    },
    {
      "title": "RFC 8212 : politique par défaut en eBGP",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc8212"
    },
    {
      "title": "RFC 6811 : validation d’origine des préfixes",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc6811"
    }
  ]
};
