// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "l-kubernetes-cluster-avance",
  questions: {
    "k8a-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "Le serveur d’API authentifie, autorise puis applique l’admission avant d’enregistrer l’état : sa protection est critique.",
      "whyWrong": {
        "b": "L’écran de l’administrateur n’est pas un composant du cluster.",
        "a": "Un câble réseau n’est pas le composant qui traite les opérations.",
        "d": "Un clavier n’est pas un composant du cluster."
      }
    },
    "k8a-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "La lecture du magasin permet de lire les secrets : chiffrement au repos et accès restreint sont nécessaires.",
      "whyWrong": {
        "c": "Un magasin d’état ne sert pas à stocker des vidéos.",
        "b": "Aucun mot de passe de salarié n’y est stocké par défaut.",
        "d": "Un magasin d’état ne sert pas à stocker des photos."
      }
    },
    "k8a-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Role-based access control : des rôles accordent des permissions à des sujets, par espace de noms ou à l’échelle du cluster.",
      "whyWrong": {
        "a": "Ce n’est pas un réseau de bases de conteneurs.",
        "d": "Ce n’est pas un registre de sauvegarde.",
        "c": "Ce n’est pas un routeur de bordure."
      }
    },
    "k8a-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "Par défaut, aucun filtrage n’est appliqué : les pods peuvent communiquer librement.",
      "whyWrong": {
        "a": "Rien ne bloque le trafic sans politique.",
        "c": "Le DNS n’est pas la seule autorisation par défaut.",
        "b": "Le trafic entrant n’est pas bloqué par défaut."
      }
    },
    "k8a-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Privileged, Baseline et Restricted, du plus permissif au plus restrictif.",
      "whyWrong": {
        "c": "Un seul profil ne permettrait pas de moduler le durcissement.",
        "d": "Cinq ne correspond pas aux profils publiés.",
        "a": "Dix ne correspond pas aux profils publiés."
      }
    },
    "k8a-q6": {
      "type": "single",
      "correct": "d",
      "explanation": "On ne peut qu’ajouter des permissions : il faut donc limiter les rôles accordés plutôt que d’attendre un refus.",
      "whyWrong": {
        "a": "Il n’existe pas de règle de refus explicite.",
        "b": "Un seul rôle tout-puissant violerait le moindre privilège.",
        "c": "Les liaisons sont ce qui accorde les rôles aux sujets."
      }
    },
    "k8a-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "Qui crée un pod peut souvent lui faire monter des secrets, des jetons ou, sans admission, des volumes de l’hôte.",
      "whyWrong": {
        "d": "Un pod consomme bien des ressources.",
        "b": "Les pods ne sont pas publics par défaut.",
        "a": "Créer un pod n’est pas interdit à tous par défaut."
      }
    },
    "k8a-q8": {
      "type": "single",
      "correct": "a",
      "explanation": "Un compte par application permet de limiter, tracer et révoquer ses droits sans toucher aux autres.",
      "whyWrong": {
        "b": "Un compte administrateur unique maximise l’impact d’une compromission.",
        "d": "Sans contrôle des liaisons, les droits dérivent.",
        "c": "Un jeton partagé supprime la traçabilité."
      }
    },
    "k8a-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "Un refus de sortie bloque aussi le trafic vers le service DNS, qu’il faut autoriser explicitement.",
      "whyWrong": {
        "d": "La sortie existe : c’est le trafic initié par les pods.",
        "b": "Les pods ont des noms et des adresses.",
        "c": "Le refus n’est pas temporaire par nature."
      }
    },
    "k8a-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "Sans module compatible, une politique ne fait rien : elle donne une fausse assurance.",
      "whyWrong": {
        "c": "La couleur de l’interface n’a aucun lien avec l’application des politiques.",
        "b": "La documentation n’applique pas de règle réseau.",
        "a": "Le nom du cluster n’a aucun effet sur l’application."
      }
    },
    "k8a-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "Les deux interviennent après l’authentification et l’autorisation : l’un contrôle, l’autre peut transformer la ressource.",
      "whyWrong": {
        "d": "C’est le mutant qui peut modifier la ressource.",
        "c": "Ils interviennent après l’authentification et l’autorisation.",
        "a": "Leurs rôles sont bien différents."
      }
    },
    "k8a-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "Restricted applique un durcissement strict : non root, élévation interdite, seccomp, capacités retirées.",
      "whyWrong": {
        "a": "Privileged n’impose aucune restriction.",
        "b": "Sans profil, aucun durcissement n’est imposé.",
        "d": "Un choix au hasard n’est pas une politique."
      }
    },
    "k8a-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Selon sa configuration de repli, une panne désactive les règles ou paralyse le cluster : prévoir haute disponibilité et comportement en cas de panne.",
      "whyWrong": {
        "b": "Une panne ne rend pas les nœuds plus rapides.",
        "c": "La journalisation reste nécessaire.",
        "d": "Une panne ne chiffre rien."
      }
    },
    "k8a-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "On active le chiffrement au repos, on restreint l’accès par RBAC et on préfère un gestionnaire de secrets externe.",
      "whyWrong": {
        "c": "Ils ne sont pas chiffrés par défaut dans le magasin.",
        "a": "Ils ne sont pas détruits après lecture.",
        "b": "Ils ne sont pas signés électroniquement par défaut."
      }
    },
    "k8a-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "Un pod compromis doit buter sur un utilisateur non root, un système de fichiers en lecture seule et des capacités retirées.",
      "whyWrong": {
        "a": "Une exécution en root aggrave les conséquences.",
        "c": "Monter la racine de l’hôte permet l’évasion.",
        "d": "Désactiver l’analyse augmente le risque."
      }
    },
    "k8a-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "Il permet d’enquêter sur les créations de rôles, de pods privilégiés et les lectures de secrets.",
      "whyWrong": {
        "b": "La température du centre de données ne figure pas dans l’audit de l’API.",
        "d": "Les prix de licences ne figurent pas dans l’audit.",
        "a": "Le nombre d’employés ne figure pas dans l’audit."
      }
    },
    "k8a-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "Un attaquant qui compromet le cluster pourrait effacer des journaux stockés dedans.",
      "whyWrong": {
        "c": "Un journal dans le cluster surveillé peut être effacé par l’attaquant.",
        "d": "Sans journal, aucune enquête n’est possible.",
        "b": "Un poste personnel n’offre ni intégrité ni durée définie."
      }
    },
    "k8a-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "Une création de pod privilégié par un compte de service signale une tentative d’évasion ou d’élévation.",
      "whyWrong": {
        "d": "La lecture d’un tableau de bord est un usage courant.",
        "a": "Un redémarrage planifié n’est pas suspect.",
        "b": "Une mise à jour de documentation n’est pas suspecte."
      }
    },
    "k8a-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Un pipeline compromis donnerait le contrôle du cluster ; limiter le rôle aux espaces de noms et ressources déployés.",
      "whyWrong": {
        "b": "Un pipeline compromis est un vecteur d’attaque réel.",
        "c": "Les rôles accordent des permissions réelles.",
        "a": "Aucune exemption n’existe pour les pipelines."
      }
    },
    "k8a-q20": {
      "type": "single",
      "correct": "b",
      "explanation": "Une politique n’a d’effet que si le module réseau la prend en charge ; il faut tester depuis un pod non autorisé.",
      "whyWrong": {
        "d": "Le logo n’a aucun lien avec l’application des politiques.",
        "c": "Le manuel ne filtre aucun trafic.",
        "a": "La date de naissance de l’équipe n’a aucun lien avec le filtrage."
      }
    },
    "k8a-q21": {
      "type": "single",
      "correct": "d",
      "explanation": "Le mode avertissement révèle les charges non conformes sans les interrompre, avant le passage au blocage.",
      "whyWrong": {
        "b": "Le but est d’activer progressivement le contrôle, pas de le supprimer.",
        "c": "L’avertissement prépare le blocage, il ne retarde pas la sécurité.",
        "a": "Les exceptions justifiées restent nécessaires."
      }
    },
    "k8a-q22": {
      "type": "single",
      "correct": "c",
      "explanation": "Une exposition directe de l’API est une cible immédiate : l’accès réseau, l’authentification forte et le filtrage passent en premier.",
      "whyWrong": {
        "d": "Une police n’a aucun effet de sécurité.",
        "b": "Des couleurs dans les journaux n’ont aucun effet de sécurité.",
        "a": "Réorganiser des noms n’a aucun effet de sécurité immédiat."
      }
    },
    "k8a-q23": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Serveur d’API, ordonnanceur et gestionnaires de contrôleurs font partie du plan de contrôle ; le clavier n’en fait pas partie.",
      "whyWrong": {
        "b": "Le clavier d’un exploitant n’est pas un composant du plan de contrôle."
      }
    },
    "k8a-q24": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Rôles limités, règles précises et revue périodique réduisent les risques. Lier à l’administration les aggrave.",
      "whyWrong": {
        "b": "Lier un compte d’application à l’administration donne trop de pouvoir."
      }
    },
    "k8a-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Refus par défaut, DNS et flux nécessaires sont attendus. Autoriser tout vers internet contredit la limitation de la sortie.",
      "whyWrong": {
        "c": "Autoriser tout le trafic sortant annule l’intérêt de la politique."
      }
    },
    "k8a-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "L’empreinte fixe le contenu exact ; un utilisateur non root et un système de fichiers en lecture seule limitent ce que peut faire un conteneur compromis. Un tag mobile peut changer de contenu à votre insu.",
      "whyWrong": {
        "c": "Un tag mobile peut pointer vers un contenu différent à chaque téléchargement : on ne sait plus ce qui s’exécute."
      }
    },
    "k8a-q27": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "La lecture massive de secrets et un shell imprévu en production sont suspects ; les deux autres sont banals.",
      "whyWrong": {
        "c": "Lire un tableau de bord est un usage courant.",
        "b": "Mettre à jour une documentation n’est pas suspect."
      }
    },
    "k8a-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sans politique réseau, tout le trafic est autorisé entre les pods et entre les espaces de noms."
    },
    "k8a-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Ils sont seulement encodés ; le chiffrement au repos doit être activé explicitement par l’exploitant."
    },
    "k8a-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Il intervient après l’authentification et l’autorisation et peut accepter, rejeter ou modifier la requête."
    },
    "k8a-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "On désactive le montage automatique quand il est inutile, afin de réduire l’exposition."
    },
    "k8a-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le DNS est du trafic sortant : il doit être autorisé explicitement."
    },
    "k8a-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Un attaquant pourrait l’effacer : il faut l’exporter hors du cluster."
    },
    "k8a-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La version courante n’a pas été vérifiée dans cette session : consulter la source officielle avant de citer une exigence."
    },
    "k8a-q35": {
      "type": "short",
      "accepted": [
        "privileged",
        "Privileged",
        "privilégié"
      ],
      "explanation": "Privileged ne pose aucune restriction ; il est réservé aux charges système de confiance."
    },
    "k8a-q36": {
      "type": "short",
      "accepted": [
        "RoleBinding",
        "rolebinding",
        "role binding"
      ],
      "explanation": "Un RoleBinding accorde les permissions d’un Role ou d’un ClusterRole à des sujets dans un espace de noms."
    },
    "k8a-q37": {
      "type": "short",
      "accepted": [
        "DNS",
        "dns"
      ],
      "explanation": "Le DNS est indispensable à la résolution des noms ; un refus total de la sortie le bloque aussi."
    },
    "k8a-q38": {
      "type": "short",
      "accepted": [
        "chiffrement au repos",
        "le chiffrement au repos"
      ],
      "explanation": "Le chiffrement au repos s’ajoute à la restriction d’accès par RBAC."
    },
    "k8a-q39": {
      "type": "open",
      "model": "Je commence par l’exposition de l’API (accès réseau, authentification forte, filtrage) et par le compte de pipeline, qui équivaut à un administrateur du cluster : je le limite aux espaces de noms et ressources déployés avec des jetons courts. Je traite ensuite les pods privilégiés par profils et admission, puis les politiques réseau avec refus par défaut, DNS et flux nécessaires, puis le chiffrement des secrets au repos et l’audit hors du cluster. Je vérifie après chaque correction avec des tests rejouables.",
      "criteria": [
        "L’exposition de l’API et le compte administrateur sont traités en premier.",
        "Les profils et l’admission sont cités.",
        "Les politiques réseau avec DNS sont décrites.",
        "Des tests de vérification sont prévus."
      ],
      "explanation": "La priorité va aux défauts qui donnent le contrôle du cluster, puis aux contrôles de confinement et de détection."
    },
    "k8a-q40": {
      "type": "open",
      "model": "J’applique un refus par défaut de l’entrée et de la sortie, j’autorise le DNS, puis l’entrée du front depuis le contrôleur d’entrée, le flux du front vers l’API et celui de l’API vers la base sur leurs ports, et la sortie de l’API vers les adresses strictement nécessaires. Je teste qu’un pod du front ne joint pas la base, qu’un pod d’un autre espace de noms ne la joint pas non plus, et que la sortie vers une destination inconnue est refusée, en vérifiant que le module réseau applique les politiques.",
      "criteria": [
        "Le refus par défaut et le DNS sont cités.",
        "Les flux nécessaires sont décrits.",
        "La sortie est limitée.",
        "Des tests de validation sont définis."
      ],
      "explanation": "Une politique réseau se conçoit par refus par défaut, autorisations explicites et tests."
    },
    "k8a-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "Le compte par défaut est monté dans les pods : une faille web donnerait le contrôle du cluster.",
      "whyWrong": {
        "c": "La liaison ajoute des droits au compte.",
        "a": "Les journaux ne sont pas concernés.",
        "d": "RBAC ne filtre pas le trafic réseau."
      }
    },
    "k8a-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sans politique, tout le trafic est permis : posez un refus par défaut puis ouvrez le nécessaire."
    }
  },
};
