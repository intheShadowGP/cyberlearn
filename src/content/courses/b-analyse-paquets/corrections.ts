// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "b-analyse-paquets",
  questions: {
    "b-pkt-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Le commutateur n’envoie à un port que les trames qui lui sont destinées, plus la diffusion et certains groupes multicast.",
      "whyWrong": {
        "a": "Il faudrait un port miroir ou un TAP pour cela.",
        "c": "Le commutateur ne trie pas selon le chiffrement.",
        "b": "Le trafic vers le routeur des autres postes ne vous est pas transmis."
      }
    },
    "b-pkt-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "Le SPAN duplique le trafic choisi vers un port d’observation, sans modifier les conversations d’origine.",
      "whyWrong": {
        "a": "Aucun chiffrement n’intervient.",
        "c": "Le blocage relève d’un pare-feu ou d’un IPS.",
        "d": "L’adressage relève du DHCP."
      }
    },
    "b-pkt-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le port de destination peut recevoir plus que son débit ; une absence dans la capture ne prouve pas l’absence sur le réseau."
    },
    "b-pkt-q4": {
      "type": "single",
      "correct": "a",
      "explanation": "La double capture localise la disparition. Il faut ensuite examiner les équipements intermédiaires, en tenant compte des traductions d’adresses.",
      "whyWrong": {
        "d": "L’application ne peut pas refuser ce qui n’arrive pas.",
        "b": "La capture du client montre qu’il l’a remis à son interface.",
        "c": "Le paquet est déjà adressé : la résolution a eu lieu."
      }
    },
    "b-pkt-q5": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Sans le lieu, l’heure et le filtre, on ne sait ni ce que la capture pouvait voir ni à quels événements la rapprocher.",
      "whyWrong": {
        "d": "Sans effet sur l’interprétation.",
        "c": "Un débit commercial ne décrit pas la capture."
      }
    },
    "b-pkt-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "Ce qu’un filtre de capture exclut n’est jamais écrit ; un filtre d’affichage peut être retiré pour tout revoir.",
      "whyWrong": {
        "a": "Aucun des deux ne chiffre.",
        "b": "Les deux gèrent IPv4 et IPv6.",
        "d": "Les deux s’utilisent sur un poste d’analyse."
      }
    },
    "b-pkt-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "`ip.addr` porte sur les deux sens. `host` appartient à la syntaxe BPF des filtres de capture.",
      "whyWrong": {
        "c": "C’est la syntaxe d’un filtre de capture.",
        "a": "Ce filtre ne retient que les paquets émis par l’hôte.",
        "b": "Cette écriture n’existe pas."
      }
    },
    "b-pkt-q8": {
      "type": "single",
      "correct": "a",
      "explanation": "BPF combine les primitives avec `and`, `or` et `not`. Exclure sa propre session SSH évite de capturer la capture distante.",
      "whyWrong": {
        "d": "Syntaxe d’affichage de Wireshark, non BPF.",
        "c": "`drop` n’est pas une primitive BPF.",
        "b": "Cette forme n’est pas reconnue."
      }
    },
    "b-pkt-q9": {
      "type": "short",
      "accepted": [
        "-n"
      ],
      "explanation": "`-n` affiche les adresses numériques : plus rapide, et aucune requête DNS n’est ajoutée par l’outil."
    },
    "b-pkt-q10": {
      "type": "short",
      "accepted": [
        "-w"
      ],
      "explanation": "`-w fichier.pcap` enregistre les paquets pour relecture avec `-r` ou dans Wireshark."
    },
    "b-pkt-q11": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les paquets restent dans la capture ; seul l’affichage change."
    },
    "b-pkt-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "Le premier segment d’une ouverture porte SYN sans ACK ; la réponse porte les deux.",
      "whyWrong": {
        "d": "Ce filtre montre les réponses SYN-ACK.",
        "a": "FIN concerne la fermeture.",
        "c": "RST signale un refus ou une coupure."
      }
    },
    "b-pkt-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "Le client propose, le serveur accepte et propose à son tour, le client confirme.",
      "whyWrong": {
        "d": "Un ACK ne peut précéder la demande.",
        "b": "FIN appartient à la fermeture.",
        "a": "RST interrompt au lieu d’ouvrir."
      }
    },
    "b-pkt-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "Une réponse explicite de refus prouve que quelque chose a reçu le SYN, contrairement à un silence.",
      "whyWrong": {
        "a": "Une acceptation est un SYN-ACK.",
        "c": "S’il était perdu, aucune réponse ne viendrait.",
        "d": "Aucune connexion n’est établie."
      }
    },
    "b-pkt-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "Le silence évoque un filtrage sans réponse, un hôte injoignable ou un problème de route, avant toute couche applicative.",
      "whyWrong": {
        "a": "Une fermeture suppose une session établie.",
        "b": "TLS commence après la connexion TCP.",
        "d": "Une erreur HTTP exige une connexion ouverte."
      }
    },
    "b-pkt-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "La fenêtre indique la place disponible. À zéro, l’émetteur attend : chercher pourquoi l’application réceptrice ne lit pas.",
      "whyWrong": {
        "c": "La fermeture utilise FIN ou RST.",
        "b": "Le champ n’a pas de rôle de sécurité.",
        "d": "TCP ne propose pas de changer de protocole."
      }
    },
    "b-pkt-q17": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Chaque côté signale qu’il n’a plus rien à envoyer, et l’autre l’acquitte."
    },
    "b-pkt-q18": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Adresses, ports et protocole distinguent une conversation d’une autre ; l’utilisateur n’apparaît pas dans ces en-têtes.",
      "whyWrong": {
        "a": "Les en-têtes TCP/IP ne portent pas d’identité d’utilisateur.",
        "e": "Information absente du réseau à ce niveau."
      }
    },
    "b-pkt-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "TCP renvoie ce qui n’est pas acquitté à temps : pertes, files saturées ou acquittements perdus.",
      "whyWrong": {
        "b": "L’authentification ne provoque pas de retransmissions.",
        "a": "La résolution précède le flux.",
        "c": "Le navigateur ne gère pas la retransmission TCP."
      }
    },
    "b-pkt-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "NXDOMAIN indique que le domaine n’existe pas selon la zone consultée.",
      "whyWrong": {
        "a": "Le DNS ne renseigne pas sur l’état du serveur web.",
        "b": "Une réponse reçue prouve que l’échange passe.",
        "c": "Le code ne concerne pas le chiffrement."
      }
    },
    "b-pkt-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "Le SNI est envoyé dans le premier message du client, en clair sauf mécanisme de chiffrement de ce champ.",
      "whyWrong": {
        "d": "Il circule dans le canal chiffré.",
        "c": "Le contenu est chiffré.",
        "b": "Les cookies sont dans les en-têtes chiffrés."
      }
    },
    "b-pkt-q22": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Adresses, ports, tailles et horaires restent observables ; TLS protège le contenu."
    },
    "b-pkt-q23": {
      "type": "single",
      "correct": "c",
      "explanation": "Le motif évoque un tunnel DNS, mais certains produits légitimes génèrent aussi de tels noms. On qualifie avant d’agir, en proportion.",
      "whyWrong": {
        "b": "Un indice isolé ne confirme rien.",
        "a": "Des données peuvent être encodées dans les noms.",
        "d": "La coupure globale causerait un incident plus grave."
      }
    },
    "b-pkt-q24": {
      "type": "single",
      "correct": "b",
      "explanation": "La requête est transportée dans un canal TLS ; la visibilité se déplace vers le poste ou le résolveur.",
      "whyWrong": {
        "d": "Les connexions restent observables.",
        "a": "Il remplace le port 53 en clair.",
        "c": "Les adresses restent visibles."
      }
    },
    "b-pkt-q25": {
      "type": "short",
      "accepted": [
        "53"
      ],
      "explanation": "Le DNS classique utilise le port 53, en UDP le plus souvent et en TCP pour les grandes réponses."
    },
    "b-pkt-q26": {
      "type": "single",
      "correct": "c",
      "explanation": "La capacité technique ne donne pas le droit. L’autorisation fixe ce qui peut être observé, combien de temps et par qui.",
      "whyWrong": {
        "b": "La curiosité n’autorise rien.",
        "a": "L’accès physique ne vaut pas accord.",
        "d": "L’outil ne change pas le droit."
      }
    },
    "b-pkt-q27": {
      "type": "single",
      "correct": "a",
      "explanation": "Les protocoles en clair et les en-têtes exposent des secrets et des informations sur des personnes.",
      "whyWrong": {
        "b": "Lire une capture ne configure rien.",
        "d": "Un fichier au repos ne consomme pas de bande passante.",
        "c": "Il se relit autant que voulu."
      }
    },
    "b-pkt-q28": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Moins de données collectées et une durée de conservation courte réduisent ce qui pourrait fuiter.",
      "whyWrong": {
        "d": "Cela expose tout le contenu à des tiers.",
        "a": "Cela augmente le volume sensible accumulé."
      }
    },
    "b-pkt-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le fichier quitte votre maîtrise avec ses secrets ; il peut être conservé ou partagé."
    },
    "b-pkt-q30": {
      "type": "single",
      "correct": "b",
      "explanation": "L’empreinte prouve que l’original n’a pas changé ; on documente qui l’a manipulé et quand.",
      "whyWrong": {
        "a": "Renommer n’apporte aucune preuve d’intégrité.",
        "c": "Supprimer des paquets altère la preuve.",
        "d": "Masquer les horaires détruit la chronologie."
      }
    },
    "b-pkt-q31": {
      "type": "single",
      "correct": "d",
      "explanation": "La traduction réécrit adresses et souvent ports : il faut le savoir pour rapprocher deux captures.",
      "whyWrong": {
        "c": "Le NAT ne déchiffre rien.",
        "a": "Il ne change pas le protocole de transport.",
        "b": "Les ports sont réécrits, pas supprimés."
      }
    },
    "b-pkt-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "tcpdump capture et affiche les paquets depuis un terminal, et peut les enregistrer dans un fichier relisible par Wireshark.",
      "whyWrong": {
        "b": "netstat liste les connexions sans enregistrer les paquets.",
        "a": "traceroute cherche le chemin vers une destination.",
        "d": "hostname affiche le nom de la machine."
      }
    },
    "b-pkt-q33": {
      "type": "single",
      "correct": "d",
      "explanation": "La primitive `net` de BPF accepte un préfixe et couvre la source comme la destination.",
      "whyWrong": {
        "a": "C’est la syntaxe des filtres d’affichage.",
        "b": "`subnet` n’est pas une primitive BPF.",
        "c": "Cette écriture n’est pas reconnue par BPF."
      }
    },
    "b-pkt-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "`P` représente PSH, qui demande de remettre les données à l’application, et le point représente ACK.",
      "whyWrong": {
        "c": "SYN est noté `S`.",
        "a": "FIN est noté `F` et RST `R`.",
        "d": "Les retransmissions ne sont pas un drapeau TCP."
      }
    },
    "b-pkt-q35": {
      "type": "single",
      "correct": "a",
      "explanation": "L’enregistrement AAAA porte une adresse IPv6 ; l’enregistrement A porte une adresse IPv4.",
      "whyWrong": {
        "d": "A désigne une adresse IPv4.",
        "c": "MX désigne les serveurs de messagerie.",
        "b": "PTR sert à la résolution inverse."
      }
    },
    "b-pkt-q36": {
      "type": "single",
      "correct": "a",
      "explanation": "Le TAP copie le signal sur le lien lui-même, sans consommer les ressources du commutateur ni abandonner de trames pour lui.",
      "whyWrong": {
        "b": "Aucun équipement de copie ne déchiffre.",
        "d": "Le cadre légal reste le même.",
        "c": "Il observe sans filtrer."
      }
    },
    "b-pkt-q37": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Des mises à jour, de la supervision ou de la synchronisation produisent le même motif ; il faut identifier le programme à l’origine."
    },
    "b-pkt-q38": {
      "type": "single",
      "correct": "b",
      "explanation": "Une donnée sensible devenue inutile est un risque sans bénéfice : on l’efface à la date prévue.",
      "whyWrong": {
        "d": "La conservation illimitée accroît le risque de fuite.",
        "a": "La diffusion multiplie les copies incontrôlées.",
        "c": "Elle exposerait identifiants et données personnelles."
      }
    },
    "b-pkt-q39": {
      "type": "open",
      "model": "Capturer pendant le problème, idéalement des deux côtés, avec un filtre sur les hôtes et le port. Mesurer le délai d’ouverture (réseau), le temps entre requête et début de réponse (serveur), les retransmissions et fenêtres à zéro (pertes ou lecture lente), et les pauses entre réponse et requête suivante (client).",
      "criteria": [
        "Décrit des mesures de temps précises",
        "Distingue au moins réseau et serveur",
        "Mentionne filtre et autorisation"
      ],
      "explanation": "La position des délais dans l’échange indique quel composant fait attendre."
    },
    "b-pkt-q40": {
      "type": "open",
      "model": "Ne pas exécuter sur simple demande. Exiger une finalité légitime et proportionnée, l’avis du juriste et du délégué à la protection des données, l’information prévue par les règles internes, et proposer des mesures moins intrusives.",
      "criteria": [
        "Refuse d’agir sans cadre",
        "Évoque proportionnalité et vie privée",
        "Propose une alternative ou un circuit de décision"
      ],
      "explanation": "La surveillance d’une personne est encadrée ; la décision ne revient pas au seul technicien ni à un seul responsable."
    },
    "b-pkt-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "Les dissecteurs de protocoles traitent des données hostiles et ont connu des failles : limiter les droits limite l’impact.",
      "whyWrong": {
        "c": "Les droits ne modifient pas les horodatages.",
        "b": "Ouvrir un fichier ne le rejoue pas.",
        "a": "Les filtres fonctionnent quel que soit le compte."
      }
    }
  },
};
