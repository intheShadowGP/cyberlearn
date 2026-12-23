// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "k8a-q1",
    "prompt": "Quel composant reçoit presque toutes les opérations d’un cluster ?",
    "skills": [
      "k8-arch"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le câble réseau du nœud"
      },
      {
        "id": "b",
        "text": "L’écran de l’administrateur"
      },
      {
        "id": "c",
        "text": "Le serveur d’API"
      },
      {
        "id": "d",
        "text": "Le clavier de l’exploitant"
      }
    ]
  },
  {
    "id": "k8a-q2",
    "prompt": "Que conserve le magasin d’état du cluster, notamment ?",
    "skills": [
      "k8-arch"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La configuration et les secrets"
      },
      {
        "id": "b",
        "text": "Les mots de passe des salariés en clair"
      },
      {
        "id": "c",
        "text": "Uniquement les fichiers vidéo"
      },
      {
        "id": "d",
        "text": "Uniquement les photos du personnel"
      }
    ]
  },
  {
    "id": "k8a-q3",
    "prompt": "Quelle est la signification du sigle RBAC dans Kubernetes ?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Réseau de bases de conteneurs"
      },
      {
        "id": "b",
        "text": "Contrôle d’accès fondé sur les rôles"
      },
      {
        "id": "c",
        "text": "Routeur de bordure applicatif"
      },
      {
        "id": "d",
        "text": "Registre de sauvegarde et de chiffrement"
      }
    ]
  },
  {
    "id": "k8a-q4",
    "prompt": "Que se passe-t-il sans aucune politique réseau ?",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Tout le trafic est bloqué"
      },
      {
        "id": "b",
        "text": "Seul le trafic sortant est autorisé"
      },
      {
        "id": "c",
        "text": "Seul le DNS est autorisé"
      },
      {
        "id": "d",
        "text": "Tout le trafic est autorisé"
      }
    ]
  },
  {
    "id": "k8a-q5",
    "prompt": "Combien de profils Pod Security Standards existe-t-il ?",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Dix"
      },
      {
        "id": "b",
        "text": "Trois"
      },
      {
        "id": "c",
        "text": "Un seul"
      },
      {
        "id": "d",
        "text": "Cinq"
      }
    ]
  },
  {
    "id": "k8a-q6",
    "prompt": "Quelle caractéristique de RBAC faut-il retenir ?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il existe des règles de refus qui sont toujours prioritaires"
      },
      {
        "id": "b",
        "text": "Un seul rôle suffit pour tout le cluster"
      },
      {
        "id": "c",
        "text": "Les liaisons sont toujours inutiles"
      },
      {
        "id": "d",
        "text": "Les permissions sont additives, sans refus explicite"
      }
    ]
  },
  {
    "id": "k8a-q7",
    "prompt": "Pourquoi le droit de créer des pods est-il sensible ?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Parce que créer un pod est interdit à tous par défaut"
      },
      {
        "id": "b",
        "text": "Parce que les pods sont toujours publics sur internet"
      },
      {
        "id": "c",
        "text": "Un pod peut monter secrets et jetons"
      },
      {
        "id": "d",
        "text": "Parce qu’un pod ne consomme aucune ressource du tout"
      }
    ]
  },
  {
    "id": "k8a-q8",
    "prompt": "Quelle bonne pratique concerne les comptes de service ?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un compte par application, droits minimaux"
      },
      {
        "id": "b",
        "text": "Un compte unique administrateur pour toutes les équipes"
      },
      {
        "id": "c",
        "text": "Un jeton partagé entre toutes les équipes du projet"
      },
      {
        "id": "d",
        "text": "Aucun contrôle des liaisons entre rôles et sujets"
      }
    ]
  },
  {
    "id": "k8a-q9",
    "prompt": "Pourquoi un refus total de la sortie casse-t-il souvent les applications ?",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le DNS est bloqué aussi"
      },
      {
        "id": "b",
        "text": "Parce que les pods n’ont pas de nom"
      },
      {
        "id": "c",
        "text": "Parce que le refus est toujours temporaire"
      },
      {
        "id": "d",
        "text": "Parce que la sortie n’existe pas"
      }
    ]
  },
  {
    "id": "k8a-q10",
    "prompt": "De quoi dépend l’application effective des politiques réseau ?",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Du nom du cluster choisi"
      },
      {
        "id": "b",
        "text": "Du contrôleur d’entrée qui expose les services"
      },
      {
        "id": "c",
        "text": "De la version de l’outil kubectl employée par l’administrateur du cluster"
      },
      {
        "id": "d",
        "text": "Du module réseau installé, qui doit les prendre en charge"
      }
    ]
  },
  {
    "id": "k8a-q11",
    "prompt": "Quelle différence entre contrôleurs d’admission validant et mutant ?",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il n’y a aucune différence entre eux"
      },
      {
        "id": "b",
        "text": "Le validant rejette, le mutant modifie"
      },
      {
        "id": "c",
        "text": "Les deux fonctionnent avant toute authentification"
      },
      {
        "id": "d",
        "text": "Le validant modifie, le mutant rejette seulement"
      }
    ]
  },
  {
    "id": "k8a-q12",
    "prompt": "Quel profil Pod Security convient aux applications critiques ?",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Privileged"
      },
      {
        "id": "b",
        "text": "Aucun profil"
      },
      {
        "id": "c",
        "text": "Restricted"
      },
      {
        "id": "d",
        "text": "Un profil choisi au hasard"
      }
    ]
  },
  {
    "id": "k8a-q13",
    "prompt": "Quel risque un contrôleur d’admission externe indisponible présente-t-il ?",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Laisser passer les requêtes ou bloquer le cluster"
      },
      {
        "id": "b",
        "text": "Rendre les nœuds plus rapides"
      },
      {
        "id": "c",
        "text": "Supprimer d’un coup tous les besoins de journalisation"
      },
      {
        "id": "d",
        "text": "Chiffrer automatiquement les secrets"
      }
    ]
  },
  {
    "id": "k8a-q14",
    "prompt": "Comment sont stockés les Secrets par défaut ?",
    "skills": [
      "k8-secrets"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Détruits après chaque lecture"
      },
      {
        "id": "b",
        "text": "Signés électroniquement"
      },
      {
        "id": "c",
        "text": "Chiffrés avec une clé de l’éditeur"
      },
      {
        "id": "d",
        "text": "Encodés mais non chiffrés"
      }
    ]
  },
  {
    "id": "k8a-q15",
    "prompt": "Quelle pratique d’image réduit l’impact d’une compromission ?",
    "skills": [
      "k8-secrets"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Exécution en root pour plus de simplicité"
      },
      {
        "id": "b",
        "text": "Non root et système en lecture seule"
      },
      {
        "id": "c",
        "text": "Montage de la racine de l’hôte dans le pod"
      },
      {
        "id": "d",
        "text": "Désactivation de toute analyse des vulnérabilités"
      }
    ]
  },
  {
    "id": "k8a-q16",
    "prompt": "Que révèle le journal d’audit de l’API ?",
    "skills": [
      "k8-detect"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’utilisation du processeur par chaque pod"
      },
      {
        "id": "b",
        "text": "Le contenu des échanges réseau entre les pods"
      },
      {
        "id": "c",
        "text": "Qui a fait quoi, quand et avec quel compte"
      },
      {
        "id": "d",
        "text": "Le prix des licences du cluster"
      }
    ]
  },
  {
    "id": "k8a-q17",
    "prompt": "Où conserver le journal d’audit ?",
    "skills": [
      "k8-detect"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Hors du cluster, avec intégrité et durée définies"
      },
      {
        "id": "b",
        "text": "Sur le poste personnel d’un administrateur"
      },
      {
        "id": "c",
        "text": "Uniquement dans un pod du cluster surveillé"
      },
      {
        "id": "d",
        "text": "Nulle part, pour gagner de la place"
      }
    ]
  },
  {
    "id": "k8a-q18",
    "prompt": "Quel signal justifie une alerte immédiate ?",
    "skills": [
      "k8-revue"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le redémarrage planifié d’un pod de test"
      },
      {
        "id": "b",
        "text": "La mise à jour d’une documentation interne"
      },
      {
        "id": "c",
        "text": "Un pod privilégié créé par un compte de service"
      },
      {
        "id": "d",
        "text": "La lecture d’un tableau de bord par un exploitant"
      }
    ]
  },
  {
    "id": "k8a-q19",
    "prompt": "Un compte de pipeline est lié à un rôle « tous les verbes, toutes les ressources ». Quelle gravité ?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sans objet : les pipelines sont exemptés de revue"
      },
      {
        "id": "b",
        "text": "Faible : un pipeline ne présente aucun risque réel"
      },
      {
        "id": "c",
        "text": "Nulle : les rôles sont tous inoffensifs ici"
      },
      {
        "id": "d",
        "text": "Critique : équivalent d’administrateur"
      }
    ]
  },
  {
    "id": "k8a-q20",
    "prompt": "Un pod du front se connecte directement à la base malgré le refus par défaut. Que vérifier d’abord ?",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La date de naissance de l’équipe de projet"
      },
      {
        "id": "b",
        "text": "Que le module applique les politiques"
      },
      {
        "id": "c",
        "text": "Le nombre de pages du manuel d’exploitation"
      },
      {
        "id": "d",
        "text": "La couleur du logo de l’application concernée"
      }
    ]
  },
  {
    "id": "k8a-q21",
    "prompt": "Pourquoi appliquer d’abord un profil en mode avertissement ?",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour supprimer les exceptions"
      },
      {
        "id": "b",
        "text": "Pour désactiver définitivement le contrôle"
      },
      {
        "id": "c",
        "text": "Pour retarder la sécurité"
      },
      {
        "id": "d",
        "text": "Pour voir les violations avant de bloquer"
      }
    ]
  },
  {
    "id": "k8a-q22",
    "prompt": "Quelle priorité de remédiation pour un cluster dont l’API est exposée sur internet ?",
    "skills": [
      "k8-revue"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Réorganiser les noms des espaces de noms"
      },
      {
        "id": "b",
        "text": "Ajouter des couleurs aux journaux"
      },
      {
        "id": "c",
        "text": "Restreindre d’abord l’accès à l’API"
      },
      {
        "id": "d",
        "text": "Changer la police de caractères du tableau de bord"
      }
    ]
  },
  {
    "id": "k8a-q23",
    "prompt": "Quels composants appartiennent au plan de contrôle ?",
    "skills": [
      "k8-arch"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les gestionnaires de contrôleurs"
      },
      {
        "id": "b",
        "text": "Le clavier de l’exploitant"
      },
      {
        "id": "c",
        "text": "L’ordonnanceur"
      },
      {
        "id": "d",
        "text": "Le serveur d’API"
      }
    ]
  },
  {
    "id": "k8a-q24",
    "prompt": "Quelles pratiques réduisent les risques RBAC ?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Revoir périodiquement les liaisons"
      },
      {
        "id": "b",
        "text": "Lier les comptes d’application à l’administration"
      },
      {
        "id": "c",
        "text": "Limiter les rôles à un espace de noms"
      },
      {
        "id": "d",
        "text": "Éviter les jokers dans les règles"
      }
    ]
  },
  {
    "id": "k8a-q25",
    "prompt": "Quelles étapes composent un déploiement de politiques réseau ?",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Refus par défaut de l’entrée et de la sortie"
      },
      {
        "id": "b",
        "text": "Autorisation des seuls flux nécessaires"
      },
      {
        "id": "c",
        "text": "Autorisation de tout le trafic vers internet"
      },
      {
        "id": "d",
        "text": "Autorisation explicite du DNS"
      }
    ]
  },
  {
    "id": "k8a-q26",
    "prompt": "Quelles pratiques durcissent les images exécutées dans un cluster ?",
    "skills": [
      "k8-secrets"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Exécuter en utilisateur non root"
      },
      {
        "id": "b",
        "text": "Fixer la version par empreinte (digest)"
      },
      {
        "id": "c",
        "text": "Utiliser un tag mobile sans contrôle"
      },
      {
        "id": "d",
        "text": "Monter le système de fichiers racine en lecture seule"
      }
    ]
  },
  {
    "id": "k8a-q27",
    "prompt": "Quels signaux sont suspects dans un cluster ?",
    "skills": [
      "k8-detect"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Un shell interactif dans un conteneur de production"
      },
      {
        "id": "b",
        "text": "Une mise à jour planifiée de documentation"
      },
      {
        "id": "c",
        "text": "Une lecture normale d’un tableau de bord"
      },
      {
        "id": "d",
        "text": "Une lecture massive de secrets"
      }
    ]
  },
  {
    "id": "k8a-q28",
    "prompt": "Kubernetes isole par défaut les applications entre elles par des politiques réseau.",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k8a-q29",
    "prompt": "Les Secrets Kubernetes sont chiffrés au repos par défaut.",
    "skills": [
      "k8-secrets"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k8a-q30",
    "prompt": "Un contrôleur d’admission peut imposer des règles avant la création d’un objet.",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k8a-q31",
    "prompt": "Un pod reçoit un jeton de compte de service monté par défaut, même sans besoin.",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k8a-q32",
    "prompt": "Un refus de la sortie ne bloque jamais le DNS.",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k8a-q33",
    "prompt": "Stocker le journal d’audit uniquement dans le cluster surveillé est suffisant.",
    "skills": [
      "k8-detect"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "k8a-q34",
    "prompt": "Un référentiel de durcissement sert de liste de contrôle mais sa version courante doit être vérifiée.",
    "skills": [
      "k8-revue"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "k8a-q35",
    "prompt": "Quel profil Pod Security est le plus permissif ? (un mot)",
    "skills": [
      "k8-admission"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "k8a-q36",
    "prompt": "Quel objet accorde un rôle à des sujets dans un espace de noms ? (un mot)",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "k8a-q37",
    "prompt": "Quel service faut-il autoriser quand on bloque toute la sortie ? (trois lettres)",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "trois lettres"
  },
  {
    "id": "k8a-q38",
    "prompt": "Quelle mesure protège les Secrets stockés dans le magasin d’état ? (deux mots)",
    "skills": [
      "k8-secrets"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "deux mots"
  },
  {
    "id": "k8a-q39",
    "prompt": "Vous auditez un cluster : API exposée, compte de pipeline administrateur, aucune politique réseau, secrets non chiffrés. Décrivez votre priorisation.",
    "skills": [
      "k8-revue"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "k8a-q40",
    "prompt": "Concevez les politiques réseau d’un espace de noms avec un front, une API et une base.",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "k8a-q41",
    "prompt": "Quel est le problème de cette liaison ?",
    "skills": [
      "k8-rbac"
    ],
    "difficulty": 3,
    "context": {
      "lang": "yaml",
      "code": "kind: ClusterRoleBinding\nroleRef: cluster-admin\nsubjects: system:serviceaccount:web:default"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Seuls les journaux deviennent illisibles"
      },
      {
        "id": "b",
        "text": "Tout pod web hérite de l’administration totale"
      },
      {
        "id": "c",
        "text": "Le compte de service ne peut plus démarrer"
      },
      {
        "id": "d",
        "text": "Le réseau entre espaces est coupé"
      }
    ]
  },
  {
    "id": "k8a-q42",
    "prompt": "Tant qu’aucune politique n’existe, ces pods acceptent le trafic des autres.",
    "skills": [
      "k8-reseau"
    ],
    "difficulty": 3,
    "context": {
      "lang": "yaml",
      "code": "# aucune NetworkPolicy dans l’espace de noms"
    },
    "type": "truefalse"
  }
];
