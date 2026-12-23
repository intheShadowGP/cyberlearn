// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "c-linux-reseau-nftables",
  questions: {
    "c-nft-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "ss affiche les sockets ; les options choisissent TCP, UDP, l’écoute, le processus et les numéros.",
      "whyWrong": {
        "c": "Cela liste les fichiers de configuration.",
        "a": "Cela mesure l’espace disque occupé.",
        "b": "Cela teste seulement la joignabilité locale."
      }
    },
    "c-nft-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "L’adresse de boucle locale n’est pas routée hors de la machine. Il faut passer par la machine pour l’atteindre.",
      "whyWrong": {
        "b": "Le réseau local n’atteint pas la boucle locale.",
        "c": "Internet n’y a aucun accès direct.",
        "d": "Le routeur est un hôte extérieur comme un autre."
      }
    },
    "c-nft-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un service absent ne peut pas être exposé par une erreur de règle ultérieure."
    },
    "c-nft-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Les règles ne font que traduire des besoins de communication identifiés. Elle sert aussi de référence lors des revues.",
      "whyWrong": {
        "b": "Le matériel ne dit rien des besoins.",
        "a": "Un logiciel installé n’exige pas un flux ouvert.",
        "d": "Le coût n’ouvre ni ne ferme un flux."
      }
    },
    "c-nft-q5": {
      "type": "multi",
      "correct": [
        "a",
        "c"
      ],
      "explanation": "0.0.0.0 et [::] désignent toutes les adresses IPv4 et IPv6 ; les deux autres sont la boucle locale.",
      "whyWrong": {
        "b": "C’est la boucle locale IPv4.",
        "d": "C’est la boucle locale IPv6."
      }
    },
    "c-nft-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "L’organisation est table, puis chaînes, puis règles. Cette hiérarchie se lit dans la liste des règles.",
      "whyWrong": {
        "c": "C’est un matériel ou une carte virtuelle.",
        "d": "C’est un programme en cours d’exécution.",
        "a": "C’est un enregistrement d’événements."
      }
    },
    "c-nft-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "On évite ainsi de laisser IPv6 sans filtrage par oubli. On écrit et maintient un seul jeu de règles.",
      "whyWrong": {
        "d": "Le filtrage ne chiffre rien.",
        "c": "Seules les règles écrites s’appliquent.",
        "a": "La famille ne change pas le matériel."
      }
    },
    "c-nft-q8": {
      "type": "single",
      "correct": "c",
      "explanation": "input traite ce qui est adressé à l’hôte lui-même. C’est là que se joue l’exposition du serveur.",
      "whyWrong": {
        "b": "Il concerne ce que la machine émet.",
        "d": "Il concerne ce que la machine relaie.",
        "a": "Il intervient sur les paquets qui partent."
      }
    },
    "c-nft-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "L’émetteur ne reçoit rien et attend jusqu’à expiration. Côté client, la connexion semble simplement bloquée.",
      "whyWrong": {
        "b": "C’est accept associé à la journalisation.",
        "c": "C’est le comportement de reject.",
        "a": "Aucun verdict ne fait cela."
      }
    },
    "c-nft-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "Dans une chaîne, les règles sont évaluées dans l’ordre jusqu’au premier verdict définitif.",
      "whyWrong": {
        "d": "La précision ne change pas l’ordre.",
        "c": "Le jeu est valide syntaxiquement.",
        "b": "Il n’existe pas d’annulation."
      }
    },
    "c-nft-q11": {
      "type": "short",
      "accepted": [
        "policy",
        "politique"
      ],
      "explanation": "La politique (policy) vaut accept ou drop selon la déclaration de la chaîne. Une politique stricte se déclare sur la chaîne."
    },
    "c-nft-q12": {
      "type": "truefalse",
      "correct": true,
      "explanation": "reject renvoie une erreur ICMP ou un reset TCP selon la règle."
    },
    "c-nft-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Un service oublié ou installé plus tard reste fermé tant qu’on ne l’autorise pas.",
      "whyWrong": {
        "b": "C’est une liste de blocage, toujours incomplète.",
        "d": "La taille n’est pas un critère de besoin.",
        "c": "L’horaire ne définit pas le besoin."
      }
    },
    "c-nft-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "Sans elle, les réponses à vos propres requêtes seraient refusées par la politique drop.",
      "whyWrong": {
        "d": "Les nouvelles connexions ont l’état new.",
        "a": "Le suivi d’état ne chiffre rien.",
        "c": "La règle accepte, elle ne coupe pas."
      }
    },
    "c-nft-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "IPv6 utilise ICMPv6 pour la découverte des voisins ; sans lui, plus de communication.",
      "whyWrong": {
        "d": "Un port ouvert ne casse pas IPv6.",
        "b": "La boucle locale n’affecte pas le réseau.",
        "a": "Traiter les deux n’est pas une panne."
      }
    },
    "c-nft-q16": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Sans sortie libre, le téléchargement et l’exfiltration deviennent bien plus difficiles."
    },
    "c-nft-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "dport est le port de destination et saddr l’adresse source. Inverser les deux champs ouvrirait tout autre chose.",
      "whyWrong": {
        "c": "daddr filtre la destination, pas l’origine.",
        "b": "sport est le port côté client, généralement aléatoire.",
        "a": "SSH utilise TCP et non UDP."
      }
    },
    "c-nft-q18": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Le reste est refusé par la politique de la chaîne. Ajoutez ensuite uniquement les besoins recensés.",
      "whyWrong": {
        "c": "Cela annule le refus par défaut.",
        "b": "Les paquets invalides sont à rejeter."
      }
    },
    "c-nft-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "Sans règle pour SSH ou pour les connexions établies, la session est perdue.",
      "whyWrong": {
        "d": "Le filtrage ne touche pas au stockage.",
        "b": "Aucun mot de passe n’est modifié.",
        "c": "L’horloge n’est pas concernée."
      }
    },
    "c-nft-q20": {
      "type": "single",
      "correct": "b",
      "explanation": "L’option -c demande un contrôle seul, utile avant tout chargement.",
      "whyWrong": {
        "c": "Rien n’est appliqué ni supprimé.",
        "a": "Aucune compilation de noyau n’a lieu.",
        "d": "La commande reste locale."
      }
    },
    "c-nft-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "La tâche s’exécute sur la machine, indépendamment de votre connexion.",
      "whyWrong": {
        "a": "Le retour arrière ne rend rien permanent.",
        "b": "La journalisation n’est pas concernée.",
        "d": "Il restaure l’état précédent, pas accept."
      }
    },
    "c-nft-q22": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le jeu est remplacé en entier ou pas du tout, sans état intermédiaire."
    },
    "c-nft-q23": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Ils se contredisent ou s’écrasent ; le résultat devient imprévisible."
    },
    "c-nft-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "La session existante est acceptée par le suivi d’état : elle ne prouve rien sur les nouvelles.",
      "whyWrong": {
        "a": "On perdrait tout moyen de corriger.",
        "c": "L’accès pourrait disparaître au démarrage.",
        "b": "Le filet disparaîtrait au pire moment."
      }
    },
    "c-nft-q25": {
      "type": "single",
      "correct": "b",
      "explanation": "Seul un essai réel tient compte de toutes les règles actives et du réseau.",
      "whyWrong": {
        "d": "La lecture ne montre pas les règles ajoutées ailleurs.",
        "c": "Le nombre de lignes ne prouve rien.",
        "a": "La date ne dit pas ce qui est chargé."
      }
    },
    "c-nft-q26": {
      "type": "single",
      "correct": "a",
      "explanation": "La limite protège le stockage tout en gardant un échantillon utile. Un échantillon limité suffit à voir la tendance des refus.",
      "whyWrong": {
        "b": "Elle ne change aucun verdict.",
        "d": "La journalisation est permise.",
        "c": "Les compteurs sont indépendants."
      }
    },
    "c-nft-q27": {
      "type": "short",
      "accepted": [
        "counter"
      ],
      "explanation": "counter affiche le nombre de paquets et d’octets dans la liste des règles."
    },
    "c-nft-q28": {
      "type": "single",
      "correct": "d",
      "explanation": "La commande nft modifie l’état du noyau en mémoire, qui ne survit pas au redémarrage.",
      "whyWrong": {
        "b": "Le compteur ne sert qu’à observer.",
        "c": "La priorité n’assure aucune persistance.",
        "a": "La règle disparaîtrait aussi."
      }
    },
    "c-nft-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le moteur ajoute ses propres règles de traduction et de relais : il faut tester de l’extérieur."
    },
    "c-nft-q30": {
      "type": "single",
      "correct": "c",
      "explanation": "Ils sont traités plus haut ou bloqués avant la machine : on examine l’ordre et le réseau.",
      "whyWrong": {
        "d": "Le compteur ne dit rien du chiffrement.",
        "a": "Aucun indice ne porte sur le disque.",
        "b": "Zéro paquet montre qu’elle ne sert pas."
      }
    },
    "c-nft-q31": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "e"
      ],
      "explanation": "Fonctionnement, fermeture et persistance couvrent l’essentiel. Ajoutez un essai depuis IPv6 si la machine en a une.",
      "whyWrong": {
        "d": "Une date ne prouve pas l’effet des règles.",
        "b": "N’apporte aucune vérification."
      }
    },
    "c-nft-q32": {
      "type": "open",
      "model": "Inventorier les écoutes et les flux, rédiger un jeu à refus par défaut dans un fichier, vérifier la syntaxe, sauvegarder l’ancien, programmer un retour arrière, appliquer, tester par une nouvelle connexion et depuis l’extérieur, annuler le retour, rendre persistant et documenter.",
      "criteria": [
        "Inventaire avant écriture",
        "Filet de sécurité avant application",
        "Tests externes et persistance"
      ],
      "explanation": "La méthode compte autant que les règles : on doit pouvoir revenir en arrière."
    },
    "c-nft-q33": {
      "type": "open",
      "model": "Comparer avec les règles réellement chargées, chercher le processus à l’écoute avec ss, vérifier les règles ajoutées par des conteneurs ou un autre gestionnaire, IPv6, puis corriger à la source et retester.",
      "criteria": [
        "Regarde les règles chargées et non le fichier",
        "Identifie le processus à l’écoute",
        "Envisage conteneurs, IPv6 ou un autre outil, puis reteste"
      ],
      "explanation": "L’écart entre intention et réalité se résout en observant l’état réel."
    },
    "c-nft-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "C’est l’état réel du noyau, qui peut différer du fichier de configuration.",
      "whyWrong": {
        "c": "La suppression se fait avec flush ruleset.",
        "d": "La commande ne fait aucun test réseau.",
        "a": "Elle affiche seulement, sans rien écrire."
      }
    },
    "c-nft-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "Une machine compromise du même segment ne traverse pas le pare-feu périmétrique.",
      "whyWrong": {
        "d": "Les correctifs restent indispensables.",
        "a": "Le filtrage ne chiffre pas le stockage.",
        "b": "Il ne conserve aucune donnée."
      }
    },
    "c-nft-q36": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La famille ip ne concerne qu’IPv4 ; il faut ip6 ou inet pour IPv6."
    },
    "c-nft-q37": {
      "type": "single",
      "correct": "a",
      "explanation": "Le service n’est alors plus joignable de l’extérieur, quelle que soit la configuration du pare-feu.",
      "whyWrong": {
        "c": "L’exposition serait maximale sans aucun besoin.",
        "b": "Cela supprime une protection essentielle.",
        "d": "Un balayage retrouve le port en quelques secondes."
      }
    },
    "c-nft-q38": {
      "type": "single",
      "correct": "d",
      "explanation": "Une ouverture dont on connaît la raison peut être réexaminée puis retirée.",
      "whyWrong": {
        "c": "L’ordre seul décide de la priorité.",
        "b": "La règle commentée reste pleinement active.",
        "a": "Le commentaire est affiché en clair."
      }
    },
    "c-nft-q39": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Un port ouvert laisse passer les attaques contre le service : il doit rester corrigé."
    },
    "c-nft-q40": {
      "type": "single",
      "correct": "b",
      "explanation": "Aucune règle ne l’autorise : la politique s’applique, le temps de le désactiver à nouveau.",
      "whyWrong": {
        "d": "Il faudrait une règle qui ouvre son port.",
        "c": "Une installation ne coupe pas le filtrage.",
        "a": "Le noyau ne gère pas les mises à jour."
      }
    },
    "c-nft-q41": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le compteur est une instruction, le verdict drop termine le traitement."
    },
    "c-nft-q42": {
      "type": "single",
      "correct": "d",
      "explanation": "L’historique dit qui a ouvert quoi et quand, et fournit une version saine.",
      "whyWrong": {
        "c": "La vitesse de chargement n’en dépend pas.",
        "b": "Les essais externes restent nécessaires.",
        "a": "Un fichier de règles ne contient pas les données."
      }
    }
  },
};
