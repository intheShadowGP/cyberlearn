// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "b-diagnostic-reseau",
  questions: {
    "rdiag-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "Délimiter le symptôme élimine de nombreuses causes et oriente les tests.",
      "whyWrong": {
        "a": "Cela efface des états utiles sans hypothèse.",
        "c": "Cela expose le poste et change une variable.",
        "d": "Aucun indice ne désigne encore le pilote."
      }
    },
    "rdiag-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "La poignée de main exige un aller et un retour : les couches inférieures fonctionnent pour ce flux.",
      "whyWrong": {
        "c": "Le service peut renvoyer des erreurs après la connexion.",
        "a": "On a pu se connecter par adresse IP.",
        "b": "Des retransmissions peuvent masquer des pertes."
      }
    },
    "rdiag-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "On ne sait plus quelle action a eu l’effet observé, et un nouveau défaut peut se cacher."
    },
    "rdiag-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Sans prédiction vérifiable, aucun test ne permet de l’écarter ou de la retenir."
    },
    "rdiag-q5": {
      "type": "single",
      "correct": "a",
      "explanation": "Le reste fonctionnant, le défaut est probablement haut dans la pile : on commence par le message d’erreur.",
      "whyWrong": {
        "c": "Les autres services prouvent que les liens fonctionnent.",
        "b": "Aucun indice ne désigne le routeur.",
        "d": "Les autres applications utilisent ces adresses."
      }
    },
    "rdiag-q6": {
      "type": "open",
      "model": "Le symptôme et son périmètre, les tests avec leurs résultats et heures, la cause confirmée, l’action réalisée, la vérification, les points inconnus et une mesure de prévention.",
      "criteria": [
        "Faits et hypothèses séparés",
        "Vérification du symptôme d’origine",
        "Prévention proposée"
      ],
      "explanation": "Un compte rendu exploitable permet de reconnaître et d’éviter la récidive."
    },
    "rdiag-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "C’est une adresse de lien local choisie par la machine faute de configuration.",
      "whyWrong": {
        "a": "Un DNS absent ne change pas l’adresse de l’interface.",
        "d": "Un filtrage en sortie ne modifie pas l’adressage.",
        "b": "Ce bloc n’est pas routé sur Internet."
      }
    },
    "rdiag-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "L’état FAILED signifie que les requêtes ARP restent sans réponse sur le segment.",
      "whyWrong": {
        "c": "Sans adresse matérielle, aucun paquet TCP ne part.",
        "a": "La table de voisinage ne concerne pas les noms.",
        "b": "Ce serait l’état REACHABLE."
      }
    },
    "rdiag-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "Le poste croit ces destinations voisines et ne passe pas par la passerelle.",
      "whyWrong": {
        "d": "C’est l’effet d’un masque trop étroit.",
        "c": "Le masque n’influence pas la durée du bail.",
        "a": "La résolution dépend du serveur DNS joint."
      }
    },
    "rdiag-q10": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les deux causes produisent ce symptôme ; l’inventaire et le contexte permettent de trancher."
    },
    "rdiag-q11": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle n’est valable que sur le segment : les routeurs ne la transmettent pas. Elle ne sert qu’à dialoguer avec les voisins directs."
    },
    "rdiag-q12": {
      "type": "short",
      "accepted": [
        "ipconfig /all"
      ],
      "explanation": "`ipconfig /all` affiche la configuration complète de chaque interface."
    },
    "rdiag-q13": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "État, VLAN et erreurs couvrent les causes locales les plus fréquentes.",
      "whyWrong": {
        "c": "Le navigateur n’intervient pas sur le port."
      }
    },
    "rdiag-q14": {
      "type": "single",
      "correct": "c",
      "explanation": "ICMP est souvent filtré : testez aussi le port du service. Le résultat ne prouve rien sur les services.",
      "whyWrong": {
        "a": "Un pare-feu peut simplement ignorer l’écho.",
        "b": "Rien ne permet de localiser la cause.",
        "d": "TCP peut passer alors qu’ICMP est bloqué."
      }
    },
    "rdiag-q15": {
      "type": "single",
      "correct": "a",
      "explanation": "Les sauts suivants répondent : le routeur muet transmet bien les paquets. Seul son message manque.",
      "whyWrong": {
        "d": "Une coupure empêcherait le saut 3 de répondre.",
        "c": "La destination a répondu au saut 3.",
        "b": "Une boucle répéterait des adresses."
      }
    },
    "rdiag-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "Chaque routeur qui épuise le TTL renvoie un message qui révèle son adresse.",
      "whyWrong": {
        "a": "Aucun accès aux tables n’est nécessaire.",
        "d": "Le DNS ne sert qu’à afficher des noms.",
        "b": "Aucun balayage de ports n’est effectué."
      }
    },
    "rdiag-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "Les petits paquets passent, les grands sont perdus sans que l’émetteur soit averti.",
      "whyWrong": {
        "d": "La connexion ne s’établirait pas sans résolution.",
        "c": "Un port fermé refuserait la connexion.",
        "b": "Les coupures seraient indépendantes de la taille."
      }
    },
    "rdiag-q18": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le routage peut être asymétrique : il faut parfois capturer des deux côtés."
    },
    "rdiag-q19": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Elle limite l’exposition et n’isole qu’une variable, à condition d’être retirée ensuite."
    },
    "rdiag-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "L’aller fonctionne ; la réponse se perd entre le serveur et le client.",
      "whyWrong": {
        "c": "L’application n’a pas encore été sollicitée.",
        "a": "TLS commence après la connexion TCP.",
        "b": "Le SYN est déjà arrivé à la bonne adresse."
      }
    },
    "rdiag-q21": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "Sans réponse, TCP retransmet puis abandonne. Le client n’obtient jamais de refus explicite.",
      "whyWrong": {
        "b": "Un RST est un refus explicite.",
        "a": "Une erreur 500 suppose une connexion réussie."
      }
    },
    "rdiag-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "Un RST est revenu : la pile réseau de la destination, ou un équipement, a refusé.",
      "whyWrong": {
        "c": "Une machine éteinte ne répond rien : délai dépassé.",
        "a": "L’erreur concernerait la résolution.",
        "d": "Le certificat est examiné après la connexion."
      }
    },
    "rdiag-q23": {
      "type": "single",
      "correct": "b",
      "explanation": "NXDOMAIN est une réponse : le nom est déclaré inexistant. Un autre résolveur peut répondre différemment.",
      "whyWrong": {
        "c": "Ce serait un délai dépassé sans réponse.",
        "a": "Ce serait SERVFAIL.",
        "d": "Le DNS ne teste pas les ports."
      }
    },
    "rdiag-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "Une écoute sur 127.0.0.1 ou une règle locale expliquent ce symptôme ; `ss -ltnp` le montre.",
      "whyWrong": {
        "c": "Elle n’empêche pas la connexion TCP.",
        "b": "Le service répond en local, il fonctionne.",
        "a": "La connexion échoue avant tout échange HTTP."
      }
    },
    "rdiag-q25": {
      "type": "single",
      "correct": "c",
      "explanation": "La connexion est établie, l’échec survient pendant TLS. Le message cite le certificat.",
      "whyWrong": {
        "a": "L’adresse a été obtenue avant la connexion.",
        "d": "La connexion TCP prouve que la route existe.",
        "b": "Un port fermé aurait refusé la connexion."
      }
    },
    "rdiag-q26": {
      "type": "truefalse",
      "correct": false,
      "explanation": "L’option ignore la vérification : elle supprime la protection sans corriger le certificat."
    },
    "rdiag-q27": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Si l’adresse répond et pas le nom, la résolution est en cause."
    },
    "rdiag-q28": {
      "type": "short",
      "accepted": [
        "ss"
      ],
      "explanation": "`ss -ltnp` liste les sockets TCP en écoute, sans résolution, avec les processus."
    },
    "rdiag-q29": {
      "type": "single",
      "correct": "a",
      "explanation": "Ce peut être un incident : il faut préserver les traces et comprendre l’origine.",
      "whyWrong": {
        "b": "La cause resterait active et invisible.",
        "c": "Les preuves seraient perdues.",
        "d": "C’est détruire ce qui permet l’analyse."
      }
    },
    "rdiag-q30": {
      "type": "single",
      "correct": "d",
      "explanation": "Sans référence, on ne sait pas si une valeur observée est anormale.",
      "whyWrong": {
        "a": "La synchronisation reste nécessaire.",
        "c": "Elle les complète, sans les remplacer.",
        "b": "Aucune mesure ne garantit cela."
      }
    },
    "rdiag-q31": {
      "type": "single",
      "correct": "b",
      "explanation": "Le périmètre égale un VLAN : on vérifie ce qui lui est propre. Les autres VLAN sont servis normalement.",
      "whyWrong": {
        "c": "L’adressage interne n’en dépend pas.",
        "a": "Le certificat intervient après l’adressage.",
        "d": "Le tunnel ne distribue pas ces adresses."
      }
    },
    "rdiag-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "C’est un échec côté résolveur, par exemple serveur faisant autorité injoignable ou validation DNSSEC en échec.",
      "whyWrong": {
        "b": "C’est le sens de NXDOMAIN.",
        "d": "Un cache ne produit pas ce code en soi.",
        "a": "Le DNS classique n’utilise pas de mot de passe."
      }
    },
    "rdiag-q33": {
      "type": "single",
      "correct": "a",
      "explanation": "La plus grande taille qui passe sans fragmentation révèle la MTU utile du chemin.",
      "whyWrong": {
        "d": "Les noms ne disent rien des tailles.",
        "b": "L’état des ports est sans rapport avec la taille des paquets.",
        "c": "La résolution ne mesure pas le chemin."
      }
    },
    "rdiag-q34": {
      "type": "single",
      "correct": "c",
      "explanation": "Des trames abîmées relèvent du support physique ou de la négociation du lien.",
      "whyWrong": {
        "a": "DHCP n’abîme pas les trames.",
        "b": "Il intervient bien au-dessus du lien.",
        "d": "Le routage distant n’affecte pas ce port."
      }
    },
    "rdiag-q35": {
      "type": "single",
      "correct": "b",
      "explanation": "curl s’arrête avant toute connexion quand le nom ne peut pas être résolu.",
      "whyWrong": {
        "c": "La résolution a alors réussi.",
        "a": "L’échec survient pendant TLS.",
        "d": "Une réponse HTTP prouve que tout le reste fonctionne."
      }
    },
    "rdiag-q36": {
      "type": "single",
      "correct": "a",
      "explanation": "Sans heure commune, on ne peut pas établir ce qui a précédé quoi.",
      "whyWrong": {
        "d": "L’heure n’influence pas la vitesse de routage.",
        "b": "La MTU dépend de l’encapsulation.",
        "c": "Les conflits dépendent de l’adressage."
      }
    },
    "rdiag-q37": {
      "type": "truefalse",
      "correct": false,
      "explanation": "ICMP et TCP sont distincts : il faut tester le port lui-même. Ce sont deux tests différents."
    },
    "rdiag-q38": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La différence de configuration ou de résultat désigne souvent la cause."
    },
    "rdiag-q39": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "curl montre les étapes côté client, pas l’état interne du serveur.",
      "whyWrong": {
        "a": "Le client ne voit pas la table du serveur."
      }
    },
    "rdiag-q40": {
      "type": "open",
      "model": "Délimiter (quels services, quels utilisateurs, depuis quand), comparer avec un autre site, mesurer latence et pertes le long du chemin, vérifier la charge et les erreurs du lien de l’agence face à la référence, tester la MTU et la résolution DNS, puis formuler une hypothèse vérifiable et documenter.",
      "criteria": [
        "Périmètre et comparaison",
        "Mesures le long du chemin",
        "Hypothèse vérifiable et trace écrite"
      ],
      "explanation": "La lenteur localisée se traite en comparant des mesures, pas en changeant des réglages au hasard."
    }
  },
};
