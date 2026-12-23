// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "b-routage-dynamique-ospf-bgp",
  questions: {
    "ospf-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Chaque routeur diffuse des LSA dans son aire, construit la même base puis calcule ses plus courts chemins.",
      "whyWrong": {
        "a": "C’est le principe du vecteur de distance.",
        "c": "OSPF ne dépend d’aucun serveur central.",
        "b": "L’AS_PATH appartient à BGP."
      }
    },
    "ospf-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "OSPF s’encapsule directement dans IP sous le numéro 89, sans TCP ni UDP.",
      "whyWrong": {
        "d": "179 est le port TCP de BGP.",
        "c": "17 désigne UDP.",
        "b": "6 désigne TCP."
      }
    },
    "ospf-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Le DR et le BDR centralisent les échanges sur le segment et évitent un maillage complet d’adjacences.",
      "whyWrong": {
        "c": "OSPF ne chiffre pas ses annonces.",
        "a": "Le DR n’a aucun rôle vers Internet.",
        "d": "Chaque routeur calcule toujours ses chemins."
      }
    },
    "ospf-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Ils ne forment une adjacence complète qu’avec le DR et le BDR. Voir 2-Way entre eux est attendu."
    },
    "ospf-q5": {
      "type": "short",
      "accepted": [
        "0",
        "0.0.0.0",
        "zero"
      ],
      "explanation": "Toutes les autres aires se raccordent à l’aire 0. C’est la dorsale du domaine."
    },
    "ospf-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "L’interface passive évite qu’un hôte du réseau devienne voisin OSPF.",
      "whyWrong": {
        "b": "Le réseau reste annoncé.",
        "a": "Aucun Hello n’est traité, donc aucun voisin.",
        "d": "Il n’existe pas de telle bascule."
      }
    },
    "ospf-q7": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Aire, temporisateurs et authentification figurent parmi les conditions de voisinage.",
      "whyWrong": {
        "b": "Le nom d’hôte n’est pas comparé.",
        "c": "OSPF est un standard interopérable."
      }
    },
    "ospf-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "Un écart de MTU bloque typiquement l’échange des descriptions de base.",
      "whyWrong": {
        "c": "Elle n’intervient pas dans une adjacence OSPF.",
        "d": "OSPF n’utilise pas le DNS.",
        "a": "Ce garde-fou concerne BGP."
      }
    },
    "ospf-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "En Init, notre identifiant ne figure pas encore dans les Hello reçus.",
      "whyWrong": {
        "a": "L’état synchronisé est Full.",
        "d": "Init précède toute élection utile.",
        "b": "OSPF n’utilise pas TCP."
      }
    },
    "ospf-q10": {
      "type": "open",
      "model": "L’agrégat reste annoncé quand un sous-réseau interne disparaît : les autres aires n’ont pas à recalculer, les bases sont plus petites, à condition d’un adressage contigu.",
      "criteria": [
        "Cite la limitation de la propagation des changements",
        "Mentionne le besoin d’un adressage hiérarchique"
      ],
      "explanation": "Le résumé contient l’instabilité locale et réduit la taille des bases. Les autres aires voient un préfixe stable."
    },
    "ospf-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "Les voisins BGP sont configurés explicitement et dialoguent sur TCP 179. Rien n’est découvert automatiquement.",
      "whyWrong": {
        "b": "520 est le port de RIP.",
        "a": "C’est le transport d’OSPF.",
        "c": "161 est le port de SNMP."
      }
    },
    "ospf-q12": {
      "type": "single",
      "correct": "a",
      "explanation": "La présence de son propre AS dans le chemin révèle une boucle. L’annonce est alors rejetée.",
      "whyWrong": {
        "d": "Cette élection est propre à OSPF.",
        "b": "Cette limite est celle de RIP.",
        "c": "L’AS_PATH n’est pas chiffré."
      }
    },
    "ospf-q13": {
      "type": "single",
      "correct": "b",
      "explanation": "La préférence locale est partagée dans l’AS et précède la longueur du chemin.",
      "whyWrong": {
        "c": "Le MED suggère une entrée au voisin, et le plus bas est préféré.",
        "d": "Il détecte la perte de session, sans choisir de chemin.",
        "a": "Ce n’est qu’un départage tardif, et le plus bas l’emporte en général."
      }
    },
    "ospf-q14": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La longueur de l’AS_PATH est le critère suivant habituel. Il ne reflète ni le débit ni la latence."
    },
    "ospf-q15": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La règle l’interdit, d’où le maillage complet ou les réflecteurs de routes. Cela évite les boucles à l’intérieur de l’AS."
    },
    "ospf-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "Sans réflecteur, une route iBGP n’est pas relayée par R2 vers R3. Il faut un réflecteur ou une session directe entre R1 et R3.",
      "whyWrong": {
        "d": "La dorsale est toujours l’aire 0, et cela ne filtre pas iBGP.",
        "c": "RPKI ne chiffre rien.",
        "b": "BGP utilise TCP 179 ; 89 est le protocole d’OSPF."
      }
    },
    "ospf-q17": {
      "type": "short",
      "accepted": [
        "eBGP",
        "e-bgp",
        "bgp externe"
      ],
      "explanation": "On parle d’eBGP entre AS et d’iBGP à l’intérieur d’un AS. Les règles de réannonce diffèrent entre les deux."
    },
    "ospf-q18": {
      "type": "single",
      "correct": "d",
      "explanation": "Active indique une tentative de connexion, pas un fonctionnement normal. Il faut chercher pourquoi la connexion échoue.",
      "whyWrong": {
        "a": "Une session établie affiche le nombre de préfixes reçus.",
        "b": "BGP n’élit pas de routeur désigné.",
        "c": "Cet état ne décrit pas la validation."
      }
    },
    "ospf-q19": {
      "type": "single",
      "correct": "c",
      "explanation": "Une fuite propage des routes apprises d’un voisin vers un autre qui ne devrait pas les recevoir.",
      "whyWrong": {
        "d": "C’est une compromission de secret, pas une fuite de routes.",
        "a": "C’est un effet transitoire.",
        "b": "Publier une attestation est une bonne pratique."
      }
    },
    "ospf-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Le refus par défaut oblige à décrire explicitement ce qui est échangé. Une erreur d’oubli ne devient ainsi plus une fuite.",
      "whyWrong": {
        "c": "C’est l’ancien comportement dangereux.",
        "d": "La session peut rester établie.",
        "b": "La RFC ne prévoit pas ce tri."
      }
    },
    "ospf-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "La validation compare l’annonce aux autorisations signées d’origine.",
      "whyWrong": {
        "b": "La signature du chemin relève de BGPsec.",
        "d": "RPKI ne chiffre pas le trafic.",
        "a": "La capacité n’est pas contrôlée."
      }
    },
    "ospf-q22": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle contrôle l’origine, pas la totalité du chemin. Un chemin falsifié avec la bonne origine reste accepté."
    },
    "ospf-q23": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Filtres, limites et validation d’origine se complètent. Aucune ne suffit seule.",
      "whyWrong": {
        "b": "Il retarde la détection sans filtrer.",
        "c": "Elle supprime la visibilité."
      }
    },
    "ospf-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "TCP-AO authentifie les segments avec des algorithmes plus robustes et permet le changement de clés.",
      "whyWrong": {
        "a": "TLS 1.0 est obsolète et n’est pas ce mécanisme.",
        "b": "Telnet n’authentifie pas les segments TCP.",
        "c": "Le NAT n’authentifie rien."
      }
    },
    "ospf-q25": {
      "type": "single",
      "correct": "b",
      "explanation": "Un paquet venu de loin traverse des routeurs qui décrémentent sa durée de vie.",
      "whyWrong": {
        "c": "La taille ne dit rien de la distance.",
        "a": "Le MED est un attribut de routage.",
        "d": "GTSM n’a pas de notion d’horaire."
      }
    },
    "ospf-q26": {
      "type": "truefalse",
      "correct": true,
      "explanation": "BFD échange des messages fréquents et avertit le protocole de routage."
    },
    "ospf-q27": {
      "type": "open",
      "model": "Filtres explicites en entrée et en sortie, limite de préfixes, authentification TCP-AO ou à défaut MD5, GTSM, validation RPKI, restriction d’accès au port 179, supervision et retour arrière.",
      "criteria": [
        "Propose des filtres de routes dans les deux sens",
        "Protège la session et prévoit la supervision"
      ],
      "explanation": "La défense combine filtrage, protection de session et observation. Chaque couche couvre les limites des autres."
    },
    "ospf-q28": {
      "type": "single",
      "correct": "a",
      "explanation": "Le plus long préfixe correspondant l’emporte toujours. La préférence entre protocoles ne départage que des préfixes identiques.",
      "whyWrong": {
        "d": "La couverture plus large est moins précise.",
        "b": "L’ancienneté n’entre pas avant la précision.",
        "c": "Le partage de charge suppose des préfixes identiques."
      }
    },
    "ospf-q29": {
      "type": "single",
      "correct": "b",
      "explanation": "Il faut toujours vérifier le chemin dans les deux sens. Le filtrage peut différer selon le sens.",
      "whyWrong": {
        "d": "Une synchronisation correcte ne coupe rien.",
        "c": "La valeur du numéro n’a pas cet effet.",
        "a": "C’est une condition normale de routage."
      }
    },
    "ospf-q30": {
      "type": "short",
      "accepted": [
        "show ip ospf neighbor",
        "sh ip ospf neighbor",
        "show ip ospf neigh"
      ],
      "explanation": "`show ip ospf neighbor` affiche l’état de chaque voisin. L’état Full indique une adjacence complète."
    },
    "ospf-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’état de la session et le contenu échangé sont deux vérifications distinctes. Lisez le nombre de préfixes reçus."
    },
    "ospf-q32": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Volume, origine et instabilité sont les signaux à surveiller. Chacun appelle une vérification immédiate.",
      "whyWrong": {
        "b": "C’est le fonctionnement attendu."
      }
    },
    "ospf-q33": {
      "type": "single",
      "correct": "d",
      "explanation": "Les relevés avant et après donnent une preuve comparable. Sans relevé initial, rien ne peut être comparé.",
      "whyWrong": {
        "c": "Une syntaxe valide peut produire un routage faux.",
        "a": "L’absence d’appel ne prouve rien.",
        "b": "Cela crée une panne sans apporter de preuve."
      }
    },
    "ospf-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Des temporisateurs trop agressifs provoquent des fausses pannes sur un lien chargé. Le réglage doit être mesuré sur le lien réel."
    },
    "ospf-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "La RFC 5709 définit HMAC-SHA pour l’authentification cryptographique d’OSPFv2.",
      "whyWrong": {
        "b": "RC4 n’est pas utilisé et est obsolète.",
        "a": "La RFC 5709 ne prévoit pas de signature asymétrique.",
        "d": "Ce mode ancien n’est pas une protection."
      }
    },
    "ospf-q36": {
      "type": "single",
      "correct": "c",
      "explanation": "Dijkstra calcule l’arbre des plus courts chemins à partir de la base. Le calcul est refait quand la topologie change.",
      "whyWrong": {
        "b": "C’est un échange de clés.",
        "d": "Il ne calcule aucun chemin.",
        "a": "Elle concerne les annonces BGP."
      }
    },
    "ospf-q37": {
      "type": "single",
      "correct": "d",
      "explanation": "L’ABR connecte des aires à l’aire 0 et peut résumer leurs préfixes.",
      "whyWrong": {
        "c": "C’est le rôle du NAT.",
        "a": "Cela relève de BGP.",
        "b": "Ces attestations relèvent de RPKI."
      }
    },
    "ospf-q38": {
      "type": "single",
      "correct": "b",
      "explanation": "La préférence locale précède la longueur du chemin. Elle exprime votre politique de sortie.",
      "whyWrong": {
        "d": "Il intervient plus tard.",
        "a": "C’est un départage tardif.",
        "c": "Ce critère vient après le chemin."
      }
    },
    "ospf-q39": {
      "type": "single",
      "correct": "a",
      "explanation": "Au-delà du seuil, le routeur alerte ou coupe la session. Une fuite ne remplit alors pas la table sans limite.",
      "whyWrong": {
        "d": "Une limite ne chiffre rien.",
        "b": "Il n’y en a pas en BGP.",
        "c": "Elle le complète seulement."
      }
    },
    "ospf-q40": {
      "type": "single",
      "correct": "d",
      "explanation": "Il faut d’abord que le transport fonctionne. Vérifiez routage, filtres et écoute du voisin.",
      "whyWrong": {
        "c": "Aucun chemin n’est reçu sans session.",
        "b": "Aucune route n’est apprise.",
        "a": "BGP ne dépend pas d’une aire."
      }
    },
    "ospf-q41": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Chaque session est déclarée avec l’adresse et l’AS du voisin. Un voisin non déclaré est ignoré."
    },
    "ospf-q42": {
      "type": "short",
      "accepted": [
        "RPKI"
      ],
      "explanation": "RPKI porte les attestations signées utilisées pour la validation d’origine."
    }
  },
};
