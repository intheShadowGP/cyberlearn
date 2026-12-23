// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "ospf-q1",
    "prompt": "Comment un routeur OSPF obtient-il sa vision du réseau ?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "En recevant seulement la distance annoncée par chaque voisin"
      },
      {
        "id": "b",
        "text": "En lisant les numéros d’AS traversés"
      },
      {
        "id": "c",
        "text": "En interrogeant un serveur central des routes"
      },
      {
        "id": "d",
        "text": "En assemblant les annonces d’état de liens de l’aire"
      }
    ]
  },
  {
    "id": "ospf-q2",
    "prompt": "Quel numéro de protocole IP utilise OSPF ?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "89"
      },
      {
        "id": "b",
        "text": "6"
      },
      {
        "id": "c",
        "text": "17"
      },
      {
        "id": "d",
        "text": "179"
      }
    ]
  },
  {
    "id": "ospf-q3",
    "prompt": "À quoi sert l’élection d’un routeur désigné sur un segment partagé ?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À choisir le chemin Internet le moins coûteux"
      },
      {
        "id": "b",
        "text": "À réduire le nombre d’adjacences complètes à maintenir"
      },
      {
        "id": "c",
        "text": "À chiffrer les annonces échangées entre tous les voisins du segment"
      },
      {
        "id": "d",
        "text": "À remplacer le calcul des plus courts chemins"
      }
    ]
  },
  {
    "id": "ospf-q4",
    "prompt": "Deux routeurs ordinaires d’un même segment peuvent rester en état 2-Way sans que ce soit une anomalie.",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "ospf-q5",
    "prompt": "Quel est le numéro de l’aire dorsale OSPF ?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "un nombre"
  },
  {
    "id": "ospf-q6",
    "prompt": "Quel est l’effet d’une interface OSPF déclarée passive ?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle reçoit les routes mais n’en émet plus aucune"
      },
      {
        "id": "b",
        "text": "Son réseau disparaît de toutes les annonces de l’aire"
      },
      {
        "id": "c",
        "text": "Son réseau est annoncé, sans adjacence sur l’interface"
      },
      {
        "id": "d",
        "text": "Elle bascule automatiquement vers BGP"
      }
    ]
  },
  {
    "id": "ospf-q7",
    "prompt": "Quels paramètres doivent concorder pour former un voisinage OSPF ?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les intervalles Hello et Dead"
      },
      {
        "id": "b",
        "text": "Le nom d’hôte des routeurs"
      },
      {
        "id": "c",
        "text": "La marque du matériel"
      },
      {
        "id": "d",
        "text": "L’identifiant d’aire"
      },
      {
        "id": "e",
        "text": "Le type d’authentification et la clé"
      }
    ]
  },
  {
    "id": "ospf-q8",
    "prompt": "Un voisin OSPF reste bloqué en ExStart. Que vérifier en premier ?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nombre maximal de préfixes reçus"
      },
      {
        "id": "b",
        "text": "La concordance de la MTU des deux interfaces"
      },
      {
        "id": "c",
        "text": "La préférence locale configurée dans BGP"
      },
      {
        "id": "d",
        "text": "La présence d’un enregistrement DNS du voisin"
      }
    ]
  },
  {
    "id": "ospf-q9",
    "prompt": "Un voisin reste en état Init. Qu’indique cet état ?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les deux bases sont déjà synchronisées entre voisins"
      },
      {
        "id": "b",
        "text": "La session TCP de routage est établie"
      },
      {
        "id": "c",
        "text": "Ses Hello arrivent, mais les nôtres ne lui parviennent pas"
      },
      {
        "id": "d",
        "text": "Le routeur désigné vient d’être élu sur le segment"
      }
    ]
  },
  {
    "id": "ospf-q10",
    "prompt": "Expliquez pourquoi le résumé de routes entre aires améliore la stabilité.",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "ospf-q11",
    "prompt": "Quel transport utilise une session BGP ?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "IP protocole 89 direct"
      },
      {
        "id": "b",
        "text": "UDP sur le port 520"
      },
      {
        "id": "c",
        "text": "UDP sur le port 161"
      },
      {
        "id": "d",
        "text": "TCP sur le port 179"
      }
    ]
  },
  {
    "id": "ospf-q12",
    "prompt": "Comment BGP évite-t-il les boucles entre systèmes autonomes ?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "En rejetant un AS_PATH qui contient son propre numéro"
      },
      {
        "id": "b",
        "text": "En limitant chaque annonce à quinze sauts"
      },
      {
        "id": "c",
        "text": "En chiffrant la liste des systèmes traversés"
      },
      {
        "id": "d",
        "text": "En élisant un routeur désigné pour chaque système autonome"
      }
    ]
  },
  {
    "id": "ospf-q13",
    "prompt": "Quel attribut sert à choisir votre sortie préférée dans votre AS ?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’identifiant de routeur, le plus élevé"
      },
      {
        "id": "b",
        "text": "La préférence locale, la plus élevée"
      },
      {
        "id": "c",
        "text": "Le MED annoncé au voisin, le plus élevé"
      },
      {
        "id": "d",
        "text": "Le temporisateur de maintien, le plus court"
      }
    ]
  },
  {
    "id": "ospf-q14",
    "prompt": "À préférence locale égale, BGP favorise en général l’AS_PATH le plus court.",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "ospf-q15",
    "prompt": "Un routeur réannonce librement à ses pairs iBGP les routes apprises en iBGP.",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "ospf-q16",
    "prompt": "Une route existe sur R1 mais pas sur R3, tous deux reliés à R2 en iBGP dans le même AS. Quelle cause est probable ?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "R2 n’est pas réflecteur et le maillage iBGP est incomplet"
      },
      {
        "id": "b",
        "text": "Le port TCP 89 est filtré entre les routeurs"
      },
      {
        "id": "c",
        "text": "La validation RPKI chiffre la route entre R1 et R2"
      },
      {
        "id": "d",
        "text": "R3 utilise une aire dorsale OSPF différente de l’aire zéro habituelle"
      }
    ]
  },
  {
    "id": "ospf-q17",
    "prompt": "Comment nomme-t-on la session BGP entre deux systèmes autonomes différents ?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un sigle"
  },
  {
    "id": "ospf-q18",
    "prompt": "Dans un résumé BGP, que signifie l’état Active pour un voisin ?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La session est établie et échange activement des routes"
      },
      {
        "id": "b",
        "text": "Le voisin est devenu le routeur désigné du segment"
      },
      {
        "id": "c",
        "text": "Toutes les routes du voisin ont été validées par RPKI"
      },
      {
        "id": "d",
        "text": "La session n’est pas établie et le routeur essaie encore"
      }
    ]
  },
  {
    "id": "ospf-q19",
    "prompt": "Qu’est-ce qu’une fuite de routes ?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La perte de paquets pendant la convergence du réseau"
      },
      {
        "id": "b",
        "text": "La publication des préfixes dans un registre"
      },
      {
        "id": "c",
        "text": "La réannonce de routes au-delà du périmètre prévu"
      },
      {
        "id": "d",
        "text": "Le vol de la clé d’authentification d’une session"
      }
    ]
  },
  {
    "id": "ospf-q20",
    "prompt": "Que prévoit la RFC 8212 pour une session eBGP sans politique explicite ?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucune route n’est acceptée ni annoncée"
      },
      {
        "id": "b",
        "text": "Seules les routes les plus courtes sont gardées"
      },
      {
        "id": "c",
        "text": "Toutes les routes sont acceptées puis réannoncées"
      },
      {
        "id": "d",
        "text": "La session est fermée après trente secondes"
      }
    ]
  },
  {
    "id": "ospf-q21",
    "prompt": "Que vérifie la validation d’origine RPKI ?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Que le voisin dispose d’une capacité suffisante"
      },
      {
        "id": "b",
        "text": "Que chaque saut du chemin parcouru a signé l’annonce reçue"
      },
      {
        "id": "c",
        "text": "Que l’AS d’origine est autorisé à annoncer le préfixe"
      },
      {
        "id": "d",
        "text": "Que le trafic du préfixe est chiffré de bout en bout"
      }
    ]
  },
  {
    "id": "ospf-q22",
    "prompt": "La validation RPKI d’origine protège à elle seule contre toute manipulation de l’AS_PATH.",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "ospf-q23",
    "prompt": "Quelles mesures limitent les dégâts d’une mauvaise annonce ?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Des listes de préfixes en entrée et en sortie"
      },
      {
        "id": "b",
        "text": "Un temporisateur de maintien beaucoup plus long"
      },
      {
        "id": "c",
        "text": "La désactivation des journaux du routeur"
      },
      {
        "id": "d",
        "text": "La validation d’origine RPKI"
      },
      {
        "id": "e",
        "text": "Un nombre maximal de préfixes par voisin"
      }
    ]
  },
  {
    "id": "ospf-q24",
    "prompt": "Quelle protection remplace l’option MD5 pour les sessions TCP de routage ?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "TLS 1.0 ajouté au-dessus du port 179"
      },
      {
        "id": "b",
        "text": "Le protocole Telnet avec mot de passe"
      },
      {
        "id": "c",
        "text": "La traduction d’adresses entre voisins"
      },
      {
        "id": "d",
        "text": "TCP-AO, définie par la RFC 5925"
      }
    ]
  },
  {
    "id": "ospf-q25",
    "prompt": "Sur quel principe repose GTSM pour un voisin directement connecté ?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Refuser les annonces dont le MED n’est pas nul"
      },
      {
        "id": "b",
        "text": "Refuser les paquets dont la durée de vie a diminué"
      },
      {
        "id": "c",
        "text": "Refuser les paquets dont la taille dépasse la MTU du lien"
      },
      {
        "id": "d",
        "text": "Refuser les sessions ouvertes hors des heures ouvrées"
      }
    ]
  },
  {
    "id": "ospf-q26",
    "prompt": "BFD permet de détecter plus vite la perte d’un voisin que les seuls temporisateurs du protocole.",
    "skills": [
      "route-secu"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "ospf-q27",
    "prompt": "Proposez un plan de protection d’une session eBGP avec un fournisseur.",
    "skills": [
      "route-secu"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "ospf-q28",
    "prompt": "Deux routes mènent à une adresse : 10.0.0.0/16 et 10.0.5.0/24. Laquelle est utilisée pour 10.0.5.9 ?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La route /24, car elle est plus précise"
      },
      {
        "id": "b",
        "text": "Celle apprise en premier par le routeur"
      },
      {
        "id": "c",
        "text": "Les deux, un paquet sur deux"
      },
      {
        "id": "d",
        "text": "La route /16, car elle couvre davantage d’hôtes"
      }
    ]
  },
  {
    "id": "ospf-q29",
    "prompt": "Le trafic part vers un site mais aucune réponse ne revient. Que soupçonner en priorité ?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un préfixe local annoncé avec la plus longue précision"
      },
      {
        "id": "b",
        "text": "Une route de retour manquante ou un filtrage asymétrique"
      },
      {
        "id": "c",
        "text": "Un numéro d’AS trop petit du côté du fournisseur"
      },
      {
        "id": "d",
        "text": "Une base de liens trop bien synchronisée entre les aires"
      }
    ]
  },
  {
    "id": "ospf-q30",
    "prompt": "Quelle commande FRRouting liste les adjacences OSPF ?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "commande"
  },
  {
    "id": "ospf-q31",
    "prompt": "Une session BGP établie peut tout de même ne recevoir aucun préfixe à cause d’un filtre.",
    "skills": [
      "route-diag"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "ospf-q32",
    "prompt": "Quels signes justifient d’ouvrir un incident de routage ?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Un saut soudain du nombre de préfixes reçus"
      },
      {
        "id": "b",
        "text": "Une adjacence OSPF stable à l’état Full depuis un mois"
      },
      {
        "id": "c",
        "text": "Des changements d’état répétés d’un voisin"
      },
      {
        "id": "d",
        "text": "Un préfixe plus précis que le vôtre annoncé par un AS inconnu"
      }
    ]
  },
  {
    "id": "ospf-q33",
    "prompt": "Après un changement, quelle vérification prouve le mieux le résultat ?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Attendre une journée sans recevoir d’appel des utilisateurs"
      },
      {
        "id": "b",
        "text": "Redémarrer tous les routeurs pour vider les tables"
      },
      {
        "id": "c",
        "text": "Constater que la commande de configuration n’a affiché aucune erreur de syntaxe"
      },
      {
        "id": "d",
        "text": "Comparer voisins, préfixes et destinations témoins aux relevés d’avant"
      }
    ]
  },
  {
    "id": "ospf-q34",
    "prompt": "Une convergence plus rapide est toujours préférable, sans aucune contrepartie.",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "ospf-q35",
    "prompt": "Quelle famille d’algorithmes la RFC 5709 ajoute-t-elle à l’authentification OSPFv2 ?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La signature RSA sur chaque paquet"
      },
      {
        "id": "b",
        "text": "Le chiffrement RC4 en continu"
      },
      {
        "id": "c",
        "text": "Les fonctions SHA avec HMAC"
      },
      {
        "id": "d",
        "text": "Le mot de passe transmis en clair"
      }
    ]
  },
  {
    "id": "ospf-q36",
    "prompt": "Quel algorithme un routeur OSPF applique-t-il à sa base de liens ?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La validation RPKI"
      },
      {
        "id": "b",
        "text": "Diffie-Hellman"
      },
      {
        "id": "c",
        "text": "Dijkstra"
      },
      {
        "id": "d",
        "text": "Le tri à bulles"
      }
    ]
  },
  {
    "id": "ospf-q37",
    "prompt": "Que fait un routeur de bordure d’aire ?",
    "skills": [
      "ospf-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il ouvre les sessions TCP avec les fournisseurs"
      },
      {
        "id": "b",
        "text": "Il signe les attestations d’origine des préfixes"
      },
      {
        "id": "c",
        "text": "Il traduit les adresses privées vers l’extérieur"
      },
      {
        "id": "d",
        "text": "Il relie une aire à la dorsale"
      }
    ]
  },
  {
    "id": "ospf-q38",
    "prompt": "Lequel de ces critères est comparé avant la longueur de l’AS_PATH ?",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’identifiant le plus bas du routeur"
      },
      {
        "id": "b",
        "text": "La préférence locale"
      },
      {
        "id": "c",
        "text": "Le caractère interne ou externe du pair"
      },
      {
        "id": "d",
        "text": "Le MED reçu du système voisin"
      }
    ]
  },
  {
    "id": "ospf-q39",
    "prompt": "Pourquoi limiter le nombre de préfixes reçus d’un voisin ?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour contenir une fuite massive"
      },
      {
        "id": "b",
        "text": "Pour accélérer l’élection du routeur désigné"
      },
      {
        "id": "c",
        "text": "Pour remplacer le filtrage par listes de préfixes"
      },
      {
        "id": "d",
        "text": "Pour chiffrer le contenu de la session de routage"
      }
    ]
  },
  {
    "id": "ospf-q40",
    "prompt": "Quelle vérification précède l’étude des attributs BGP quand un voisin ne monte pas ?",
    "skills": [
      "route-diag"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’aire OSPF déclarée pour cette adresse externe"
      },
      {
        "id": "b",
        "text": "La préférence locale des routes apprises de lui"
      },
      {
        "id": "c",
        "text": "La longueur des chemins reçus du voisin absent"
      },
      {
        "id": "d",
        "text": "La joignabilité du port 179"
      }
    ]
  },
  {
    "id": "ospf-q41",
    "prompt": "Les voisins BGP sont configurés explicitement et ne se découvrent pas automatiquement.",
    "skills": [
      "bgp-base"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "ospf-q42",
    "prompt": "Quel sigle désigne l’infrastructure de clés qui porte les autorisations d’origine des préfixes ?",
    "skills": [
      "route-secu"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un sigle"
  }
];
