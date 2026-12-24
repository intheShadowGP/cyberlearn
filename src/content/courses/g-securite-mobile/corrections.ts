// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "g-securite-mobile",
  questions: {
    "mob-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "Le système limite chaque application à ses ressources et aux accès accordés.",
      "whyWrong": {
        "d": "Le bac à sable n’analyse pas le code.",
        "b": "C’est le rôle de TLS.",
        "a": "Aucun mécanisme technique ne le garantit."
      }
    },
    "mob-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "Elle lie les versions successives à un même détenteur de clé. Elle ne dit rien de la qualité du code.",
      "whyWrong": {
        "c": "Une application signée peut être défaillante.",
        "a": "La signature ne chiffre pas les données.",
        "d": "Une clé peut être créée par n’importe qui."
      }
    },
    "mob-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les contrôles des magasins réduisent le risque sans l’éliminer. La prudence reste nécessaire avant d’installer."
    },
    "mob-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Elle s’exécute sur un appareil que l’attaquant contrôle. Il peut donc la neutraliser."
    },
    "mob-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Son code agit avec les mêmes droits que le vôtre et peut collecter des données.",
      "whyWrong": {
        "c": "Elle reste dans le processus de l’application.",
        "b": "Elle est incluse dans votre signature.",
        "a": "Elle peut ouvrir des connexions comme l’application."
      }
    },
    "mob-q6": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "Le moindre privilège vaut aussi pour les permissions mobiles. On demande le minimum utile.",
      "whyWrong": {
        "b": "Une permission ouvre un accès, elle ne corrige rien.",
        "a": "Le serveur décide indépendamment du téléphone."
      }
    },
    "mob-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "La clé n’est pas exportable et le texte chiffré reste dans l’espace privé.",
      "whyWrong": {
        "d": "Ce stockage est lisible par d’autres applications.",
        "c": "Le code se décompile et le jeton est propre à l’utilisateur.",
        "b": "Le presse-papiers se partage entre applications."
      }
    },
    "mob-q8": {
      "type": "truefalse",
      "correct": false,
      "explanation": "L’obfuscation retarde la lecture mais ne l’empêche pas. Une clé embarquée doit être considérée comme publique."
    },
    "mob-q9": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Ce sont des copies involontaires, parfois envoyées à des tiers."
    },
    "mob-q10": {
      "type": "single",
      "correct": "b",
      "explanation": "Toute personne ayant accès au journal récupère le jeton. Un journal n’est pas un lieu sûr.",
      "whyWrong": {
        "a": "La performance n’est pas l’enjeu.",
        "d": "L’étiquette n’a aucun effet de sécurité.",
        "c": "Le répéter aggraverait la fuite."
      }
    },
    "mob-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "Ce qui n’est pas stocké ne peut pas fuir de l’appareil. C’est aussi le principe de minimisation.",
      "whyWrong": {
        "b": "Un fichier caché reste lisible.",
        "d": "Le découpage se reconstitue.",
        "a": "L’encodage n’est pas un chiffrement."
      }
    },
    "mob-q12": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Ces mécanismes dupliquent des données sans action explicite du code métier.",
      "whyWrong": {
        "a": "La signature ne contient aucune donnée de l’utilisateur."
      }
    },
    "mob-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Les anciennes copies restent lisibles : seule la révocation les rend inutiles.",
      "whyWrong": {
        "b": "La clé reste valide dans les copies diffusées.",
        "c": "La valeur reste extractible.",
        "d": "L’attaquant n’attend pas les mises à jour."
      }
    },
    "mob-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "L’application restreint la confiance au-delà du magasin du système. C’est une restriction volontaire.",
      "whyWrong": {
        "c": "C’est l’inverse d’une restriction.",
        "b": "La clé privée ne quitte jamais le serveur.",
        "a": "Ce serait un défaut grave."
      }
    },
    "mob-q15": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Si la clé du serveur change, l’ancienne application refuse de se connecter. Il faut prévoir la rotation à l’avance."
    },
    "mob-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "La saisie a lieu hors de l’application, comme le recommande la RFC 8252. Le mot de passe reste chez le fournisseur.",
      "whyWrong": {
        "a": "Le réseau reste nécessaire.",
        "b": "Le code reste vérifié, avec PKCE.",
        "d": "La durée de vie reste limitée."
      }
    },
    "mob-q17": {
      "type": "short",
      "accepted": [
        "pkce"
      ],
      "explanation": "PKCE lie le code à un secret temporaire créé par l’application qui a lancé le flux."
    },
    "mob-q18": {
      "type": "single",
      "correct": "a",
      "explanation": "Un composant exporté sans permission accepte les appels d’autres applications.",
      "whyWrong": {
        "c": "Aucune permission ne restreint l’appel.",
        "d": "L’écran reste affichable.",
        "b": "L’attribut ne concerne pas le réseau."
      }
    },
    "mob-q19": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Plusieurs applications peuvent déclarer le même schéma. Rien ne garantit l’application qui le recevra."
    },
    "mob-q20": {
      "type": "single",
      "correct": "b",
      "explanation": "Le système vérifie l’association entre domaine et application. Les données reçues restent à valider.",
      "whyWrong": {
        "c": "Les paramètres restent des entrées non fiables.",
        "a": "Le stockage n’est pas concerné.",
        "d": "Une action sensible se confirme toujours."
      }
    },
    "mob-q21": {
      "type": "single",
      "correct": "d",
      "explanation": "Le JavaScript de la page obtient les pouvoirs exposés par l’application. N’exposez rien à un contenu non maîtrisé.",
      "whyWrong": {
        "a": "L’affichage n’est pas empêché.",
        "c": "La signature n’est pas affectée.",
        "b": "Les contrôles serveur restent en place."
      }
    },
    "mob-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "Une application modifiée peut envoyer n’importe quel prix. Le serveur doit recalculer le montant.",
      "whyWrong": {
        "a": "Le certificat ne change pas la logique.",
        "c": "La permission est sans rapport avec le prix.",
        "d": "Le cache ne décide pas du montant."
      }
    },
    "mob-q23": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Tout intermédiaire peut alors lire et modifier les échanges. La protection de TLS disparaît."
    },
    "mob-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "MASVS définit les exigences, MASTG décrit les tests associés.",
      "whyWrong": {
        "a": "Ce sont des mesures générales d’organisation.",
        "c": "Il vise des modules matériels.",
        "b": "Il vise les systèmes industriels."
      }
    },
    "mob-q25": {
      "type": "single",
      "correct": "c",
      "explanation": "Le manifeste liste composants, permissions et attributs de l’application.",
      "whyWrong": {
        "a": "C’est le fichier de configuration d’iOS.",
        "b": "Il verrouille des dépendances JavaScript.",
        "d": "Il guide les robots d’indexation web."
      }
    },
    "mob-q26": {
      "type": "short",
      "accepted": [
        "debuggable",
        "android:debuggable"
      ],
      "explanation": "`android:debuggable` doit être désactivé dans la version distribuée."
    },
    "mob-q27": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Preuve, impact, condition et correction permettent de décider et d’agir.",
      "whyWrong": {
        "c": "Un constat vise le défaut, pas une personne."
      }
    },
    "mob-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La construction peut ajouter des réglages absents de la lecture du code. Il faut donc examiner le paquet produit."
    },
    "mob-q29": {
      "type": "open",
      "model": "En inventoriant les données et les fonctions, l’impact d’une fuite ou d’une fraude, les obligations applicables et les menaces plausibles, puis en choisissant les domaines MASVS à vérifier et leur profondeur.",
      "criteria": [
        "Données et fonctions sensibles",
        "Impact et menaces",
        "Choix explicite des contrôles"
      ],
      "explanation": "L’effort se proportionne au risque, de façon écrite. La décision et ses raisons sont consignées."
    },
    "mob-q30": {
      "type": "open",
      "model": "Quelles données étaient conservées et comment elles étaient protégées, si le verrouillage et le chiffrement étaient actifs, les sessions et jetons à révoquer, les accès effectués depuis la perte et l’effacement à distance disponible.",
      "criteria": [
        "Données locales et protection",
        "Révocation des sessions",
        "Vérification des accès depuis la perte"
      ],
      "explanation": "La réponse combine l’appareil, l’application et le serveur. Aucun des trois ne suffit seul."
    },
    "mob-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "L’appel est direct, sans appareil compromis. Une application malveillante suffit.",
      "whyWrong": {
        "b": "Le bac à sable le protège des autres applications.",
        "d": "Une icône ne donne aucun accès.",
        "c": "Il n’est pas atteignable à l’exécution."
      }
    },
    "mob-q32": {
      "type": "single",
      "correct": "b",
      "explanation": "Sans opération cryptographique vérifiée, ce n’est qu’une affirmation du client.",
      "whyWrong": {
        "a": "La biométrie locale ne transmet pas cette preuve.",
        "c": "La biométrie n’atteste pas l’intégrité.",
        "d": "Le réseau est hors de ce contrôle."
      }
    },
    "mob-q33": {
      "type": "single",
      "correct": "c",
      "explanation": "Un jeton copié resterait sinon utilisable après la déconnexion. Le serveur doit la refuser ensuite.",
      "whyWrong": {
        "a": "La session resterait active.",
        "d": "L’icône n’a aucun effet.",
        "b": "C’est l’inverse d’une déconnexion."
      }
    },
    "mob-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "Le trousseau est conçu pour les secrets, avec des classes de protection.",
      "whyWrong": {
        "c": "Il est pensé pour des fichiers partagés.",
        "a": "Il est livré avec l’application et lisible.",
        "b": "Il se partage entre applications et appareils."
      }
    },
    "mob-q35": {
      "type": "single",
      "correct": "a",
      "explanation": "Les utilisateurs ne mettent pas tous à jour : le serveur peut refuser une version dangereuse.",
      "whyWrong": {
        "c": "Le serveur ne peut pas imposer un matériel.",
        "d": "L’authentification reste nécessaire.",
        "b": "Le serveur n’agit pas sur la base locale."
      }
    },
    "mob-q36": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Une fois déverrouillé, le système déchiffre les données pour les processus autorisés."
    },
    "mob-q37": {
      "type": "single",
      "correct": "c",
      "explanation": "On évite d’exposer des données réelles et de sortir du cadre autorisé.",
      "whyWrong": {
        "b": "Des données personnelles seraient exposées.",
        "d": "Les tests pourraient nuire à des personnes.",
        "a": "C’est hors du cadre légal."
      }
    },
    "mob-q38": {
      "type": "single",
      "correct": "d",
      "explanation": "`android:exported=\"false\"` interdit l’accès aux autres applications. C’est le réglage à vérifier en revue.",
      "whyWrong": {
        "b": "Un nom se découvre dans le manifeste.",
        "c": "Cela n’a pas de sens technique.",
        "a": "L’autorité est publique dans le manifeste."
      }
    },
    "mob-q39": {
      "type": "single",
      "correct": "b",
      "explanation": "La sauvegarde peut emporter des fichiers de l’application : à désactiver ou restreindre. Les données sensibles sont à exclure.",
      "whyWrong": {
        "c": "La sauvegarde ne touche pas TLS.",
        "d": "Les permissions sont distinctes.",
        "a": "L’export des composants est distinct."
      }
    },
    "mob-q40": {
      "type": "single",
      "correct": "a",
      "explanation": "L’application reste cloisonnée et signée, mais n’a subi aucun contrôle du magasin.",
      "whyWrong": {
        "c": "Le cloisonnement reste appliqué.",
        "d": "Aucun effacement n’a lieu.",
        "b": "La signature reste exigée."
      }
    }
  },
};
