// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "q-agents-mcp-securite",
  questions: {
    "agm-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Un agent poursuit un objectif en enchaînant décisions et appels d’outils, avec une part d’autonomie dans le choix des actions.",
      "whyWrong": {
        "c": "Un assistant qui répond à des questions fermées n’est pas un agent.",
        "b": "Un agent d’IA repose sur un modèle de langage.",
        "a": "L’hébergement n’est pas le critère qui définit un agent."
      }
    },
    "agm-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "L’orchestrateur répète la boucle jusqu’à l’objectif ou une limite fixée de pas, de coût ou de durée.",
      "whyWrong": {
        "d": "Acheter et facturer ne décrivent pas la boucle d’un agent.",
        "a": "Écrire et archiver ne décrivent pas la boucle d’un agent.",
        "b": "Éteindre et redémarrer ne décrivent pas la boucle d’un agent."
      }
    },
    "agm-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "MCP est un standard ouvert pour connecter des applications d’IA à des systèmes externes via des outils, des ressources et des prompts.",
      "whyWrong": {
        "d": "MCP ne chiffre pas les modèles.",
        "c": "MCP ne remplace pas le système d’exploitation.",
        "b": "MCP ne fixe pas les prix des modèles."
      }
    },
    "agm-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "Une identité distincte permet de restreindre ses droits, de tracer ses actions et de le révoquer sans toucher aux comptes des personnes.",
      "whyWrong": {
        "a": "L’affichage d’un nom n’est pas l’objectif de sécurité.",
        "d": "Un agent ne doit pas choisir lui-même ses droits.",
        "c": "Un agent ne remplace pas l’identité de l’utilisateur."
      }
    },
    "agm-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "La validation se grade selon l’impact et la réversibilité : suppression, paiement, changement de droits ou déploiement la méritent le plus.",
      "whyWrong": {
        "a": "Une lecture autorisée est faible en impact et réversible.",
        "b": "Valider chaque affichage créerait une fatigue d’approbation.",
        "d": "Lire un journal d’actions ne demande pas de validation."
      }
    },
    "agm-q6": {
      "type": "single",
      "correct": "a",
      "explanation": "On ne maîtrise pas ce que le modèle décidera sous manipulation ; on maîtrise ce que ses outils lui permettent de faire.",
      "whyWrong": {
        "c": "Un modèle peut se tromper et être manipulé.",
        "b": "Les outils ont des effets réels sur les systèmes.",
        "d": "Les injections existent et visent précisément les agents."
      }
    },
    "agm-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "Sans plafond, une boucle peut consommer sans limite ou enchaîner des actions : c’est le rôle de l’orchestrateur de les borner.",
      "whyWrong": {
        "c": "La couleur de l’interface n’a aucun lien avec les limites.",
        "a": "Le nom du modèle n’a aucun lien avec les limites.",
        "b": "Le titre de la conversation n’a aucun lien avec les limites."
      }
    },
    "agm-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "La spécification précise que les descriptions d’outils sont non fiables sauf si elles viennent d’un serveur de confiance.",
      "whyWrong": {
        "c": "Une description peut contenir des instructions malveillantes.",
        "d": "Une description tierce n’est pas une consigne de l’organisation.",
        "a": "Une description n’est pas un secret : on doit pouvoir la relire."
      }
    },
    "agm-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "Ce sont les implémenteurs de clients et de serveurs qui doivent appliquer consentement, confidentialité et sûreté des outils.",
      "whyWrong": {
        "d": "Rien n’est imposé automatiquement par le protocole.",
        "c": "Les outils critiques demandent au contraire plus de précautions.",
        "a": "L’éditeur du modèle n’est pas chargé de ces principes."
      }
    },
    "agm-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "Une délégation restreinte (intersection des droits de l’utilisateur et de ceux nécessaires à la tâche) limite l’effet d’un détournement.",
      "whyWrong": {
        "b": "Hériter de tous les droits donne trop de pouvoir.",
        "c": "Un compte administrateur unique maximise l’impact d’un détournement.",
        "d": "Un accès libre ultérieur contredit le moindre privilège."
      }
    },
    "agm-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "Le modèle n’a jamais besoin de voir une clé : l’outil l’utilise côté serveur ; un secret dans le prompt peut être extrait.",
      "whyWrong": {
        "a": "Un secret dans le prompt peut être extrait par injection.",
        "d": "L’historique est renvoyé au modèle et peut être révélé.",
        "b": "Une description publique exposerait la clé à tous."
      }
    },
    "agm-q12": {
      "type": "single",
      "correct": "d",
      "explanation": "Conteneur ou micro-VM éphémère, fichiers limités, aucune clé permanente et sortie réseau filtrée limitent l’effet d’une injection.",
      "whyWrong": {
        "c": "Le poste de l’administrateur donne accès à trop de ressources.",
        "b": "Monter les secrets sur la production expose tout.",
        "a": "Un dossier partagé en écriture permet la persistance."
      }
    },
    "agm-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "Une action déclenchée par une injection ne doit pas pouvoir envoyer des données vers un serveur quelconque : on autorise des domaines précis.",
      "whyWrong": {
        "c": "Le filtrage n’a pas pour but d’accélérer les téléchargements.",
        "b": "Le filtrage ne supprime pas la journalisation.",
        "a": "Un accès libre à Internet est l’inverse du filtrage."
      }
    },
    "agm-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "Quand une personne approuve des dizaines de demandes par jour, la validation devient de pure forme et ne protège plus.",
      "whyWrong": {
        "d": "La couleur de l’interface n’est pas une fatigue d’approbation.",
        "c": "Une panne d’authentification n’est pas une fatigue d’approbation.",
        "a": "Journaliser beaucoup n’est pas une fatigue d’approbation."
      }
    },
    "agm-q15": {
      "type": "single",
      "correct": "a",
      "explanation": "Un résumé produit par le modèle peut tromper ; la personne doit voir ce qui sera réellement exécuté et pouvoir refuser.",
      "whyWrong": {
        "c": "Un résumé du modèle peut être trompeur.",
        "b": "Le nom de l’outil seul ne dit pas ce qui sera fait.",
        "d": "Une barre de progression ne permet aucune décision éclairée."
      }
    },
    "agm-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "Ces éléments permettent de reconstituer la chaîne d’actions, d’enquêter et de prouver qu’une action était autorisée.",
      "whyWrong": {
        "d": "La date de création du compte ne suffit pas pour enquêter.",
        "b": "Un mot de passe ne doit jamais figurer dans un journal.",
        "a": "La couleur de l’interface n’aide en rien à enquêter."
      }
    },
    "agm-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "L’agent utilise ses propres droits pour servir l’attaquant ; la délégation restreinte et la validation des actions sensibles limitent ce risque.",
      "whyWrong": {
        "c": "L’inversion de polarité d’un écran n’a aucun lien avec ce problème.",
        "a": "La compression de jetons n’a aucun lien avec ce problème.",
        "b": "L’effacement du cache n’a aucun lien avec ce problème."
      }
    },
    "agm-q18": {
      "type": "single",
      "correct": "a",
      "explanation": "ASI03 est l’abus d’identité et de privilèges : l’agent utilise des droits excessifs ou hérités.",
      "whyWrong": {
        "c": "Les défaillances en cascade sont ASI08.",
        "d": "L’empoisonnement de la mémoire et du contexte est ASI06.",
        "b": "Les agents dévoyés sont ASI10."
      }
    },
    "agm-q19": {
      "type": "single",
      "correct": "b",
      "explanation": "Un contenu non fiable change le but de l’agent (ASI01) et ses droits étendus permettent une action sensible (ASI03).",
      "whyWrong": {
        "c": "Une panne d’alimentation n’explique pas le scénario décrit.",
        "a": "Un mot de passe perdu n’explique pas le scénario décrit.",
        "d": "Une surcharge de disque n’explique pas le scénario décrit."
      }
    },
    "agm-q20": {
      "type": "single",
      "correct": "c",
      "explanation": "Le modèle de confiance classe les sources et limite ce que chacune peut déclencher.",
      "whyWrong": {
        "d": "Considérer tout texte comme une consigne ouvre l’injection.",
        "b": "Le modèle ne doit pas décider seul de la confiance.",
        "a": "La longueur d’un texte n’est pas un critère de confiance."
      }
    },
    "agm-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "En quelques minutes, on doit pouvoir arrêter l’agent, révoquer ses accès et annuler les actions réversibles.",
      "whyWrong": {
        "a": "Effacer les journaux détruit les preuves.",
        "d": "Augmenter les droits aggraverait la situation.",
        "b": "Désactiver la validation supprime un contrôle."
      }
    },
    "agm-q22": {
      "type": "single",
      "correct": "a",
      "explanation": "La corrélation permet de reconstituer la chaîne complète d’actions d’une tâche, y compris lorsque plusieurs agents interviennent.",
      "whyWrong": {
        "b": "Un identifiant de tâche ne remplace aucune authentification.",
        "c": "Il n’a pas pour but de réduire la taille des journaux.",
        "d": "Il ne sert pas à choisir le modèle de langage."
      }
    },
    "agm-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Outils, ressources et prompts sont les trois primitives côté serveur. Un pare-feu matériel n’en fait pas partie.",
      "whyWrong": {
        "c": "Un pare-feu matériel n’est pas une primitive du protocole MCP."
      }
    },
    "agm-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Jetons courts, à portée limitée et révocables limitent les dégâts. Une clé permanente partagée les aggrave.",
      "whyWrong": {
        "a": "Une clé permanente partagée supprime la traçabilité et agrandit l’impact."
      }
    },
    "agm-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Fichiers limités, quotas et environnement éphémère réduisent l’impact. Monter des clés permanentes l’aggrave.",
      "whyWrong": {
        "d": "Monter des clés permanentes permettrait leur vol en cas d’injection."
      }
    },
    "agm-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Aperçu réel, refus possible et volume raisonnable rendent la validation utile. Une approbation automatique la vide de sens.",
      "whyWrong": {
        "c": "Une approbation automatique supprime le contrôle humain."
      }
    },
    "agm-q27": {
      "type": "multi",
      "correct": [
        "b",
        "d"
      ],
      "explanation": "Détournement d’objectif et exécution de code inattendue figurent dans la liste ; les deux autres sont des aléas sans rapport.",
      "whyWrong": {
        "a": "Une panne d’imprimante n’est pas un risque agentique.",
        "c": "Un retard de papier n’est pas un risque agentique."
      }
    },
    "agm-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Borner les outils borne l’impact d’une manipulation, quelle que soit l’injection reçue."
    },
    "agm-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Un secret dans le prompt peut être extrait par injection ; il doit rester côté outil."
    },
    "agm-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Il faut donc revoir le serveur, épingler sa version et limiter ses outils au nécessaire."
    },
    "agm-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La fatigue d’approbation rend la validation de pure forme : il faut la graduer selon impact et réversibilité."
    },
    "agm-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’environnement détruit après la tâche empêche l’attaquant d’y laisser un accès durable."
    },
    "agm-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La preuve repose sur la trace : identité, outil, paramètres, validation et résultat doivent être consignés."
    },
    "agm-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "C’est une grille de scénarios, non un certificat de couverture ; elle doit être complétée par l’analyse du système."
    },
    "agm-q35": {
      "type": "short",
      "accepted": [
        "model context protocol",
        "Model Context Protocol"
      ],
      "explanation": "MCP désigne le Model Context Protocol, standard ouvert de connexion des applications d’IA aux systèmes externes."
    },
    "agm-q36": {
      "type": "short",
      "accepted": [
        "confused deputy",
        "Confused deputy"
      ],
      "explanation": "Le délégué trompé (confused deputy) agit avec ses droits sur l’instigation d’un attaquant qui n’en a pas."
    },
    "agm-q37": {
      "type": "short",
      "accepted": [
        "bac à sable",
        "sandbox",
        "bac a sable"
      ],
      "explanation": "Un bac à sable isole l’exécution : fichiers, réseau et ressources sont limités."
    },
    "agm-q38": {
      "type": "short",
      "accepted": [
        "ASI01",
        "asi01"
      ],
      "explanation": "ASI01 désigne le détournement d’objectif, ASI10 les agents dévoyés."
    },
    "agm-q39": {
      "type": "open",
      "model": "Les risques sont multiples : tout détournement agit avec des droits maximaux, les clés dans le prompt peuvent être extraites par injection, et le compte partagé empêche toute traçabilité. La remédiation consiste à donner à l’agent une identité propre, à utiliser une délégation restreinte limitée à la tâche avec des jetons courts et révocables, à placer les secrets côté outil hors du contexte, à valider les actions sensibles et à journaliser les actions avec un arrêt d’urgence.",
      "criteria": [
        "Les droits maximaux d’un compte administrateur sont mentionnés.",
        "L’extraction des clés dans le prompt est citée.",
        "Identité propre et délégation restreinte sont proposées.",
        "Journalisation et validation sont incluses."
      ],
      "explanation": "La remédiation retire les pouvoirs excessifs avant de compter sur le modèle."
    },
    "agm-q40": {
      "type": "open",
      "model": "Je revois la provenance, le code et les descriptions d’outils, car une description peut contenir des instructions malveillantes. Je limite les outils au besoin démontré : la commande est désactivée ou isolée avec validation de chaque appel, la lecture de fichiers est restreinte à un dossier. J’exécute le serveur dans un bac à sable à réseau filtré sans secret monté, j’épingle la version, je journalise les appels et je revois chaque nouvelle version avant déploiement.",
      "criteria": [
        "La revue de provenance et des descriptions est mentionnée.",
        "La limitation des outils est décrite.",
        "Le bac à sable et le réseau filtré sont cités.",
        "L’épinglage de version et le suivi sont inclus."
      ],
      "explanation": "Brancher un serveur MCP est une décision de sécurité à revoir, isoler et suivre."
    },
    "agm-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "Le contenu reçu est une donnée non fiable : une action à fort impact exige des limites et une approbation.",
      "whyWrong": {
        "b": "Une consigne n’est pas une barrière technique.",
        "c": "La taille n’empêche pas l’injection.",
        "a": "L’appel resterait possible tout autant."
      }
    },
    "agm-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il faut limiter au dossier utile : un serveur défaillant ou malveillant lirait tous les fichiers."
    }
  },
};
