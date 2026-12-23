// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "agm-q1",
    "prompt": "Qu’est-ce qui distingue un agent d’un simple assistant ?",
    "skills": [
      "ag-archi"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il est toujours hébergé sur le poste local"
      },
      {
        "id": "b",
        "text": "Il fonctionne sans aucun modèle de langage"
      },
      {
        "id": "c",
        "text": "Il répond uniquement à des questions fermées"
      },
      {
        "id": "d",
        "text": "Il enchaîne des appels d’outils"
      }
    ]
  },
  {
    "id": "agm-q2",
    "prompt": "Quelle est la boucle de base d’un agent ?",
    "skills": [
      "ag-archi"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Écrire, relire, signer, archiver, détruire"
      },
      {
        "id": "b",
        "text": "Éteindre, attendre, redémarrer, oublier, rendre"
      },
      {
        "id": "c",
        "text": "Observer, décider, agir, lire"
      },
      {
        "id": "d",
        "text": "Acheter, installer, former, facturer, relancer"
      }
    ]
  },
  {
    "id": "agm-q3",
    "prompt": "Que fait le Model Context Protocol ?",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il connecte des applications d’IA à des systèmes"
      },
      {
        "id": "b",
        "text": "Il fixe le prix des appels aux modèles"
      },
      {
        "id": "c",
        "text": "Il remplace le système d’exploitation du serveur"
      },
      {
        "id": "d",
        "text": "Il chiffre automatiquement tous les modèles"
      }
    ]
  },
  {
    "id": "agm-q4",
    "prompt": "Pourquoi un agent doit-il avoir une identité propre ?",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour que son nom apparaisse dans l’interface"
      },
      {
        "id": "b",
        "text": "Pour limiter, auditer et révoquer ses pouvoirs"
      },
      {
        "id": "c",
        "text": "Pour qu’il remplace l’identité de l’utilisateur"
      },
      {
        "id": "d",
        "text": "Pour qu’il puisse choisir librement ses droits"
      }
    ]
  },
  {
    "id": "agm-q5",
    "prompt": "Dans quel cas une validation humaine est-elle surtout nécessaire ?",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Toute lecture de document autorisé par le service"
      },
      {
        "id": "b",
        "text": "Chaque affichage de l’interface utilisateur"
      },
      {
        "id": "c",
        "text": "Une action irréversible à fort impact"
      },
      {
        "id": "d",
        "text": "La lecture d’un journal d’actions par un auditeur"
      }
    ]
  },
  {
    "id": "agm-q6",
    "prompt": "Pourquoi borner les outils d’un agent est-il plus fiable que compter sur le modèle ?",
    "skills": [
      "ag-archi"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sans outil dangereux, pas de dégâts"
      },
      {
        "id": "b",
        "text": "Parce que les outils n’ont aucun effet réel"
      },
      {
        "id": "c",
        "text": "Parce que le modèle ne se trompe jamais"
      },
      {
        "id": "d",
        "text": "Parce que les injections n’existent plus"
      }
    ]
  },
  {
    "id": "agm-q7",
    "prompt": "Quel composant d’un agent faut-il plafonner en pas, en coût et en durée ?",
    "skills": [
      "ag-archi"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nom du modèle de langage"
      },
      {
        "id": "b",
        "text": "Le titre de la conversation affichée"
      },
      {
        "id": "c",
        "text": "La couleur de l’interface utilisateur"
      },
      {
        "id": "d",
        "text": "L’orchestrateur qui répète la boucle"
      }
    ]
  },
  {
    "id": "agm-q8",
    "prompt": "Comment traiter la description d’un outil fournie par un serveur MCP tiers ?",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Comme un secret à ne jamais afficher"
      },
      {
        "id": "b",
        "text": "Comme un contenu non fiable à relire"
      },
      {
        "id": "c",
        "text": "Comme une documentation toujours sûre"
      },
      {
        "id": "d",
        "text": "Comme une consigne de l’organisation"
      }
    ]
  },
  {
    "id": "agm-q9",
    "prompt": "Que dit la spécification MCP sur l’application de ses principes de sécurité ?",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle délègue leur application à l’éditeur du modèle"
      },
      {
        "id": "b",
        "text": "Elle ne peut pas les imposer au niveau du protocole"
      },
      {
        "id": "c",
        "text": "Elle les rend facultatifs pour les outils critiques"
      },
      {
        "id": "d",
        "text": "Elle les impose automatiquement à tous les serveurs"
      }
    ]
  },
  {
    "id": "agm-q10",
    "prompt": "Quelle approche de délégation est préférable ?",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les droits de l’utilisateur limités à la tâche"
      },
      {
        "id": "b",
        "text": "Les droits complets de l’utilisateur par défaut"
      },
      {
        "id": "c",
        "text": "Un compte technique unique et administrateur"
      },
      {
        "id": "d",
        "text": "Aucun droit, avec un accès libre par la suite"
      }
    ]
  },
  {
    "id": "agm-q11",
    "prompt": "Où placer la clé d’accès à une API appelée par un outil ?",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Dans le prompt système pour plus de simplicité"
      },
      {
        "id": "b",
        "text": "Dans la description publique de l’outil"
      },
      {
        "id": "c",
        "text": "Côté outil, hors du contexte du modèle"
      },
      {
        "id": "d",
        "text": "Dans l’historique de la conversation"
      }
    ]
  },
  {
    "id": "agm-q12",
    "prompt": "Quelle isolation convient à un outil qui exécute du code non fiable ?",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un dossier partagé en écriture pour tous"
      },
      {
        "id": "b",
        "text": "Le serveur de production avec les secrets montés"
      },
      {
        "id": "c",
        "text": "Le poste de l’administrateur avec ses droits"
      },
      {
        "id": "d",
        "text": "Un environnement éphémère avec réseau filtré"
      }
    ]
  },
  {
    "id": "agm-q13",
    "prompt": "Pourquoi filtrer le réseau sortant d’un bac à sable ?",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour permettre l’accès libre à Internet"
      },
      {
        "id": "b",
        "text": "Pour supprimer la journalisation des appels"
      },
      {
        "id": "c",
        "text": "Pour accélérer les téléchargements du modèle"
      },
      {
        "id": "d",
        "text": "Pour empêcher l’exfiltration de données"
      }
    ]
  },
  {
    "id": "agm-q14",
    "prompt": "Qu’est-ce que la fatigue d’approbation ?",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un excès de journalisation des actions"
      },
      {
        "id": "b",
        "text": "Valider mécaniquement trop de demandes"
      },
      {
        "id": "c",
        "text": "Une panne du serveur d’authentification"
      },
      {
        "id": "d",
        "text": "Un défaut de couleur de l’interface"
      }
    ]
  },
  {
    "id": "agm-q15",
    "prompt": "Que doit montrer l’interface à la personne qui valide ?",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’action réelle et ses conséquences"
      },
      {
        "id": "b",
        "text": "Seulement le nom de l’outil appelé"
      },
      {
        "id": "c",
        "text": "Uniquement un résumé écrit par le modèle"
      },
      {
        "id": "d",
        "text": "Une barre de progression sans détail"
      }
    ]
  },
  {
    "id": "agm-q16",
    "prompt": "Que doit contenir un journal d’actions d’agent ?",
    "skills": [
      "ag-trace"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Seulement la couleur de l’interface"
      },
      {
        "id": "b",
        "text": "Les mots de passe des utilisateurs concernés"
      },
      {
        "id": "c",
        "text": "Identité, outil, paramètres, validation"
      },
      {
        "id": "d",
        "text": "Uniquement la date de création du compte"
      }
    ]
  },
  {
    "id": "agm-q17",
    "prompt": "Un attaquant sans droits manipule un agent aux droits étendus. Quel nom porte ce problème ?",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La compression des jetons du modèle"
      },
      {
        "id": "b",
        "text": "L’effacement de la mémoire cache"
      },
      {
        "id": "c",
        "text": "L’inversion de polarité de l’écran"
      },
      {
        "id": "d",
        "text": "Le délégué trompé (confused deputy)"
      }
    ]
  },
  {
    "id": "agm-q18",
    "prompt": "Quel risque de la liste agentique OWASP 2026 est ASI03 ?",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Abus d’identité et de privilèges"
      },
      {
        "id": "b",
        "text": "Les agents dévoyés hors de leur périmètre"
      },
      {
        "id": "c",
        "text": "Les défaillances en cascade entre agents"
      },
      {
        "id": "d",
        "text": "L’empoisonnement de la mémoire et du contexte"
      }
    ]
  },
  {
    "id": "agm-q19",
    "prompt": "Un agent lit un courriel piégé puis effectue un remboursement. Quels risques se combinent ?",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Perte de mot de passe et clavier cassé"
      },
      {
        "id": "b",
        "text": "Détournement et permissions excessives"
      },
      {
        "id": "c",
        "text": "Panne d’alimentation et coupure réseau"
      },
      {
        "id": "d",
        "text": "Surcharge de disque et écran éteint"
      }
    ]
  },
  {
    "id": "agm-q20",
    "prompt": "Quel principe de confiance faut-il appliquer aux entrées d’un agent ?",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La confiance dépend de la longueur du texte lu"
      },
      {
        "id": "b",
        "text": "Seul le modèle décide de la confiance accordée"
      },
      {
        "id": "c",
        "text": "Un contenu non fiable ne suffit pas à agir"
      },
      {
        "id": "d",
        "text": "Tout texte lu devient une consigne à exécuter"
      }
    ]
  },
  {
    "id": "agm-q21",
    "prompt": "Que doit permettre un arrêt d’urgence ?",
    "skills": [
      "ag-trace"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Effacer tous les journaux d’actions passées"
      },
      {
        "id": "b",
        "text": "Désactiver la validation humaine en cours"
      },
      {
        "id": "c",
        "text": "Suspendre l’agent, révoquer ses jetons"
      },
      {
        "id": "d",
        "text": "Augmenter les droits de l’agent suspendu"
      }
    ]
  },
  {
    "id": "agm-q22",
    "prompt": "À quoi sert un identifiant de tâche commun à toutes les étapes ?",
    "skills": [
      "ag-trace"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Relier les actions, y compris entre agents"
      },
      {
        "id": "b",
        "text": "Remplacer l’authentification de l’utilisateur"
      },
      {
        "id": "c",
        "text": "Réduire la taille des journaux archivés"
      },
      {
        "id": "d",
        "text": "Choisir le modèle de langage à utiliser"
      }
    ]
  },
  {
    "id": "agm-q23",
    "prompt": "Quelles primitives un serveur MCP expose-t-il ?",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Des outils"
      },
      {
        "id": "b",
        "text": "Des prompts"
      },
      {
        "id": "c",
        "text": "Des pare-feu matériels"
      },
      {
        "id": "d",
        "text": "Des ressources"
      }
    ]
  },
  {
    "id": "agm-q24",
    "prompt": "Quelles pratiques réduisent les risques liés aux jetons des agents ?",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Clé permanente partagée entre agents"
      },
      {
        "id": "b",
        "text": "Portée limitée à la tâche"
      },
      {
        "id": "c",
        "text": "Révocation possible"
      },
      {
        "id": "d",
        "text": "Durée courte"
      }
    ]
  },
  {
    "id": "agm-q25",
    "prompt": "Quels contrôles d’isolation sont pertinents pour un outil d’exécution ?",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Environnement détruit après la tâche"
      },
      {
        "id": "b",
        "text": "Quotas de ressources"
      },
      {
        "id": "c",
        "text": "Système de fichiers limité"
      },
      {
        "id": "d",
        "text": "Clés permanentes montées dans l’environnement"
      }
    ]
  },
  {
    "id": "agm-q26",
    "prompt": "Quels éléments caractérisent une validation humaine efficace ?",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Un volume de demandes raisonnable"
      },
      {
        "id": "b",
        "text": "La possibilité de refuser sans pénalité"
      },
      {
        "id": "c",
        "text": "Une approbation automatique après dix secondes"
      },
      {
        "id": "d",
        "text": "L’aperçu de l’action réelle"
      }
    ]
  },
  {
    "id": "agm-q27",
    "prompt": "Quels sont des risques de la liste agentique OWASP 2026 ?",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Panne d’une imprimante"
      },
      {
        "id": "b",
        "text": "Exécution de code inattendue"
      },
      {
        "id": "c",
        "text": "Retard d’un fournisseur de papier"
      },
      {
        "id": "d",
        "text": "Détournement d’objectif"
      }
    ]
  },
  {
    "id": "agm-q28",
    "prompt": "Un agent qui n’a aucun outil dangereux ne peut pas faire de dégâts dangereux.",
    "skills": [
      "ag-archi"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "agm-q29",
    "prompt": "Placer une clé API dans le prompt système est une pratique sûre.",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "agm-q30",
    "prompt": "Brancher un serveur MCP tiers donne à un modèle accès à ce que ce serveur expose.",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "agm-q31",
    "prompt": "Exiger une validation sur toutes les actions, même minimes, améliore toujours la sécurité.",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "agm-q32",
    "prompt": "Un environnement d’exécution éphémère limite la persistance d’une action malveillante.",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "agm-q33",
    "prompt": "Sans journal d’actions corrélé, on peut tout de même prouver qu’une action était autorisée.",
    "skills": [
      "ag-trace"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "agm-q34",
    "prompt": "La liste OWASP agentique 2026 garantit la couverture de toutes les menaces.",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "agm-q35",
    "prompt": "Que signifie le sigle MCP en anglais ? (trois mots)",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "trois mots"
  },
  {
    "id": "agm-q36",
    "prompt": "Comment appelle-t-on un agent trompé qui utilise ses propres droits pour un attaquant ? (deux mots anglais)",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "deux mots anglais"
  },
  {
    "id": "agm-q37",
    "prompt": "Comment appelle-t-on un environnement isolé pour exécuter du code non fiable ? (un mot, deux orthographes)",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un nom"
  },
  {
    "id": "agm-q38",
    "prompt": "Quel code porte le risque « Détournement d’objectif » de la liste agentique ? (cinq caractères)",
    "skills": [
      "ag-menaces"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "cinq caractères"
  },
  {
    "id": "agm-q39",
    "prompt": "Un agent de support utilise un compte administrateur unique et ses clés sont dans le prompt. Décrivez les risques et la remédiation.",
    "skills": [
      "ag-identite"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "agm-q40",
    "prompt": "Une équipe veut installer un serveur MCP tiers qui lit des fichiers et exécute des commandes. Quelle démarche recommandez-vous ?",
    "skills": [
      "ag-mcp"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "agm-q41",
    "prompt": "Quel garde-fou est indispensable ?",
    "skills": [
      "ag-validation"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Agent : outil « virement(montant, iban) »\nSource de l’ordre : texte d’un e-mail reçu"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Masquer le nom de l’outil à l’utilisateur"
      },
      {
        "id": "b",
        "text": "Demander poliment à l’agent de faire attention"
      },
      {
        "id": "c",
        "text": "Utiliser un modèle plus grand et plus récent"
      },
      {
        "id": "d",
        "text": "Une validation humaine hors du texte de l’e-mail"
      }
    ]
  },
  {
    "id": "agm-q42",
    "prompt": "Ce niveau d’accès est justifié si l’outil ne sert qu’à lire un dossier.",
    "skills": [
      "ag-isolation"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Serveur MCP tiers installé avec accès à tout le disque"
    },
    "type": "truefalse"
  }
];
