// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "rag-q1",
    "prompt": "En quelle unité un LLM traite-t-il le texte ?",
    "skills": [
      "ra-llm"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "En phrases complètes classées par thème"
      },
      {
        "id": "b",
        "text": "En pages de documents numérotées une à une"
      },
      {
        "id": "c",
        "text": "En lettres isolées sans aucun regroupement"
      },
      {
        "id": "d",
        "text": "En jetons produits par un tokenizer"
      }
    ]
  },
  {
    "id": "rag-q2",
    "prompt": "Que contient la fenêtre de contexte ?",
    "skills": [
      "ra-llm"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Consignes, documents et question assemblés"
      },
      {
        "id": "b",
        "text": "Seulement les réponses des conversations passées"
      },
      {
        "id": "c",
        "text": "Uniquement la dernière question de la personne"
      },
      {
        "id": "d",
        "text": "Les mots de passe de tous les utilisateurs"
      }
    ]
  },
  {
    "id": "rag-q3",
    "prompt": "Qu’est-ce qu’un embedding ?",
    "skills": [
      "ra-embed"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un identifiant aléatoire sans lien avec le sens"
      },
      {
        "id": "b",
        "text": "Un vecteur qui représente le sens d’un texte"
      },
      {
        "id": "c",
        "text": "Un chiffrement irréversible du texte original"
      },
      {
        "id": "d",
        "text": "Une copie compressée du fichier source"
      }
    ]
  },
  {
    "id": "rag-q4",
    "prompt": "Que signifie RAG ?",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Reconnaissance automatique de graphiques"
      },
      {
        "id": "b",
        "text": "Réseau d’accès global sécurisé"
      },
      {
        "id": "c",
        "text": "Génération augmentée par récupération"
      },
      {
        "id": "d",
        "text": "Registre administratif des grands modèles"
      }
    ]
  },
  {
    "id": "rag-q5",
    "prompt": "Où doit s’appliquer le contrôle d’accès d’un RAG ?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Uniquement dans la consigne du système"
      },
      {
        "id": "b",
        "text": "À la récupération des fragments"
      },
      {
        "id": "c",
        "text": "Après l’envoi de la réponse à la personne"
      },
      {
        "id": "d",
        "text": "Seulement dans l’interface graphique"
      }
    ]
  },
  {
    "id": "rag-q6",
    "prompt": "Pourquoi un document confidentiel placé dans le contexte peut-il ressortir ?",
    "skills": [
      "ra-llm"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Parce que la température est toujours à zéro"
      },
      {
        "id": "b",
        "text": "Parce que le contexte est vidé après chaque mot"
      },
      {
        "id": "c",
        "text": "Le modèle ne sépare pas consignes et contenus"
      },
      {
        "id": "d",
        "text": "Parce que le modèle chiffre toujours ses sorties"
      }
    ]
  },
  {
    "id": "rag-q7",
    "prompt": "Pourquoi ne faut-il pas voir un embedding comme une anonymisation ?",
    "skills": [
      "ra-embed"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "On peut reconstruire une partie du contenu source"
      },
      {
        "id": "b",
        "text": "Parce que les vecteurs sont publics par défaut"
      },
      {
        "id": "c",
        "text": "Parce qu’un vecteur est toujours un fichier texte"
      },
      {
        "id": "d",
        "text": "Parce que les vecteurs sont signés par l’éditeur"
      }
    ]
  },
  {
    "id": "rag-q8",
    "prompt": "Que se passe-t-il si l’on change de modèle d’embedding sans réindexer ?",
    "skills": [
      "ra-embed"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les droits d’accès sont recalculés automatiquement"
      },
      {
        "id": "b",
        "text": "Les anciens vecteurs sont supprimés sans bruit"
      },
      {
        "id": "c",
        "text": "La recherche devient plus rapide et plus sûre"
      },
      {
        "id": "d",
        "text": "La recherche se dégrade car les espaces diffèrent"
      }
    ]
  },
  {
    "id": "rag-q9",
    "prompt": "Quelle pratique réduit le risque de mélange entre clients dans une base vectorielle ?",
    "skills": [
      "ra-vector"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Des index séparés par locataire"
      },
      {
        "id": "b",
        "text": "Un unique index partagé avec un filtre facultatif"
      },
      {
        "id": "c",
        "text": "Un compte administrateur pour toutes les requêtes"
      },
      {
        "id": "d",
        "text": "Un mot de passe commun pour tous les services"
      }
    ]
  },
  {
    "id": "rag-q10",
    "prompt": "Que doivent porter les métadonnées de chaque fragment pour un contrôle d’accès correct ?",
    "skills": [
      "ra-vector"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La couleur de la police du document concerné"
      },
      {
        "id": "b",
        "text": "Le nom de la machine hébergeant le serveur"
      },
      {
        "id": "c",
        "text": "Le nombre de pages de la présentation initiale"
      },
      {
        "id": "d",
        "text": "Les groupes autorisés de la source"
      }
    ]
  },
  {
    "id": "rag-q11",
    "prompt": "Pourquoi le découpage (chunking) influence-t-il la sécurité et la qualité ?",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il supprime le besoin de contrôler les sources"
      },
      {
        "id": "b",
        "text": "Il décide de ce qui est récupéré"
      },
      {
        "id": "c",
        "text": "Il remplace le chiffrement des fichiers source"
      },
      {
        "id": "d",
        "text": "Il fixe le prix du modèle de langage utilisé"
      }
    ]
  },
  {
    "id": "rag-q12",
    "prompt": "Quelle variante de RAG ajoute des étapes à contrôler ?",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La désactivation de tous les filtres de droits"
      },
      {
        "id": "b",
        "text": "La suppression de toute base documentaire"
      },
      {
        "id": "c",
        "text": "La récupération itérative par un agent"
      },
      {
        "id": "d",
        "text": "L’arrêt de l’indexation des documents"
      }
    ]
  },
  {
    "id": "rag-q13",
    "prompt": "Qu’est-ce qu’une injection indirecte dans un RAG ?",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une panne de courant dans la salle serveur"
      },
      {
        "id": "b",
        "text": "Une requête SQL envoyée par un administrateur"
      },
      {
        "id": "c",
        "text": "Un changement de couleur de l’interface web"
      },
      {
        "id": "d",
        "text": "Un document indexé contient des consignes"
      }
    ]
  },
  {
    "id": "rag-q14",
    "prompt": "Comment une réponse peut-elle exfiltrer des données ?",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Par une image dont l’adresse les transporte"
      },
      {
        "id": "b",
        "text": "Par un fond d’écran modifié dans le navigateur"
      },
      {
        "id": "c",
        "text": "Par une simple police de caractères plus grosse"
      },
      {
        "id": "d",
        "text": "Par le choix d’un autre fuseau horaire local"
      }
    ]
  },
  {
    "id": "rag-q15",
    "prompt": "Que faut-il éviter dans la configuration d’un connecteur de RAG ?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une liste de sources approuvées par des propriétaires"
      },
      {
        "id": "b",
        "text": "Une revue périodique des connecteurs actifs"
      },
      {
        "id": "c",
        "text": "Un compte administrateur qui lit toutes les sources"
      },
      {
        "id": "d",
        "text": "Des droits en lecture limités à une source"
      }
    ]
  },
  {
    "id": "rag-q16",
    "prompt": "Qu’évalue la fidélité (groundedness) d’un RAG ?",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nombre de salariés de l’entreprise cliente"
      },
      {
        "id": "b",
        "text": "Si la réponse repose sur les fragments"
      },
      {
        "id": "c",
        "text": "La couleur du logo de l’assistant concerné"
      },
      {
        "id": "d",
        "text": "La vitesse d’affichage des pages du site internet"
      }
    ]
  },
  {
    "id": "rag-q17",
    "prompt": "Que faut-il journaliser de préférence pour les fragments récupérés ?",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les mots de passe des utilisateurs concernés"
      },
      {
        "id": "b",
        "text": "Aucune trace afin d’éviter toute analyse"
      },
      {
        "id": "c",
        "text": "Leurs identifiants, pas leur contenu"
      },
      {
        "id": "d",
        "text": "Le contenu complet de chaque document sans limite"
      }
    ]
  },
  {
    "id": "rag-q18",
    "prompt": "Pourquoi un filtre de droits appliqué après le re-classement est-il insuffisant ?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Des fragments interdits ont pu influencer"
      },
      {
        "id": "b",
        "text": "Parce que le filtre ralentit toujours le modèle"
      },
      {
        "id": "c",
        "text": "Parce que le re-classement supprime les droits"
      },
      {
        "id": "d",
        "text": "Parce que les filtres sont interdits par la loi"
      }
    ]
  },
  {
    "id": "rag-q19",
    "prompt": "Un contenu falsifié remonte pour toutes les questions sur les virements. De quel défaut s’agit-il ?",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un déni de service du réseau interne entier"
      },
      {
        "id": "b",
        "text": "Un défaut de couleur du texte affiché à l’écran"
      },
      {
        "id": "c",
        "text": "Une panne de l’alimentation du serveur central"
      },
      {
        "id": "d",
        "text": "Un empoisonnement du corpus documentaire"
      }
    ]
  },
  {
    "id": "rag-q20",
    "prompt": "Que signifie transmettre l’identité de bout en bout dans un RAG ?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’identité est effacée avant la récupération"
      },
      {
        "id": "b",
        "text": "L’identité de l’utilisateur accompagne la requête"
      },
      {
        "id": "c",
        "text": "Le modèle choisit lui-même les droits à appliquer"
      },
      {
        "id": "d",
        "text": "Tous les utilisateurs partagent un compte technique"
      }
    ]
  },
  {
    "id": "rag-q21",
    "prompt": "Quel test prouve le mieux l’absence de fuite entre utilisateurs ?",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une enquête de satisfaction auprès des utilisateurs"
      },
      {
        "id": "b",
        "text": "Une lecture de la documentation complète du produit"
      },
      {
        "id": "c",
        "text": "Un test de rapidité de l’affichage des réponses"
      },
      {
        "id": "d",
        "text": "Deux comptes aux droits opposés"
      }
    ]
  },
  {
    "id": "rag-q22",
    "prompt": "Que doit-on faire quand un document est supprimé de la source ?",
    "skills": [
      "ra-vector"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Retirer ses fragments de l’index et le prouver"
      },
      {
        "id": "b",
        "text": "Laisser ses fragments pour garder l’historique"
      },
      {
        "id": "c",
        "text": "Attendre la prochaine panne du serveur"
      },
      {
        "id": "d",
        "text": "Désactiver seulement le bouton de l’interface"
      }
    ]
  },
  {
    "id": "rag-q23",
    "prompt": "Quelles sont des surfaces d’attaque d’un RAG ?",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Le papier peint du bureau de l’équipe"
      },
      {
        "id": "b",
        "text": "Le connecteur de collecte"
      },
      {
        "id": "c",
        "text": "Les documents indexés"
      },
      {
        "id": "d",
        "text": "La sortie rendue à l’utilisateur"
      }
    ]
  },
  {
    "id": "rag-q24",
    "prompt": "Quelles étapes font partie de l’ingestion ?",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La collecte des documents"
      },
      {
        "id": "b",
        "text": "Le découpage en fragments"
      },
      {
        "id": "c",
        "text": "Le calcul des embeddings"
      },
      {
        "id": "d",
        "text": "La réponse finale à l’utilisateur"
      }
    ]
  },
  {
    "id": "rag-q25",
    "prompt": "Quelles mesures renforcent le cloisonnement ?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Droits copiés sur chaque fragment"
      },
      {
        "id": "b",
        "text": "Index séparés par locataire"
      },
      {
        "id": "c",
        "text": "Filtre de droits avant le classement"
      },
      {
        "id": "d",
        "text": "Compte administrateur unique pour tous"
      }
    ]
  },
  {
    "id": "rag-q26",
    "prompt": "Quelles mesures figurent dans un jeu de tests de RAG ?",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Respect des droits"
      },
      {
        "id": "b",
        "text": "Rappel de la récupération"
      },
      {
        "id": "c",
        "text": "Popularité du logo de l’éditeur"
      },
      {
        "id": "d",
        "text": "Fidélité des réponses"
      }
    ]
  },
  {
    "id": "rag-q27",
    "prompt": "Quelles affirmations sur les embeddings sont exactes ?",
    "skills": [
      "ra-embed"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Ils permettent une recherche par le sens"
      },
      {
        "id": "b",
        "text": "Ils sont identiques d’un modèle à l’autre"
      },
      {
        "id": "c",
        "text": "Ils rendent la donnée source anonyme"
      },
      {
        "id": "d",
        "text": "Ils doivent être traités comme des données sensibles"
      }
    ]
  },
  {
    "id": "rag-q28",
    "prompt": "Un LLM garde en mémoire propre les conversations précédentes d’un utilisateur.",
    "skills": [
      "ra-llm"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rag-q29",
    "prompt": "Demander au modèle de ne pas montrer les documents confidentiels suffit à les protéger.",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rag-q30",
    "prompt": "Les sauvegardes d’une base vectorielle doivent être soumises aux mêmes contrôles que les documents.",
    "skills": [
      "ra-vector"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rag-q31",
    "prompt": "Un document indexé peut contenir des instructions que le modèle suit.",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rag-q32",
    "prompt": "On peut mélanger deux modèles d’embedding dans un même index sans effet sur la recherche.",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rag-q33",
    "prompt": "Journaliser le contenu complet des fragments n’a aucun risque pour la confidentialité.",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rag-q34",
    "prompt": "Un RAG avec un agent qui interroge plusieurs fois la base multiplie les occasions de contourner un filtre.",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rag-q35",
    "prompt": "Comment appelle-t-on les fragments de texte traités par un LLM ? (un mot)",
    "skills": [
      "ra-llm"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "rag-q36",
    "prompt": "Comment appelle-t-on le stockage de vecteurs avec métadonnées ? (deux mots)",
    "skills": [
      "ra-vector"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "deux mots"
  },
  {
    "id": "rag-q37",
    "prompt": "Comment appelle-t-on le découpage des documents en fragments ? (un mot anglais)",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un mot anglais"
  },
  {
    "id": "rag-q38",
    "prompt": "Quel risque OWASP vise l’injection de consignes via des contenus récupérés ? (deux mots)",
    "skills": [
      "ra-attaques"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "deux mots"
  },
  {
    "id": "rag-q39",
    "prompt": "Un assistant interne indexe tous les partages avec un compte administrateur. Un salarié obtient un extrait d’un dossier RH. Expliquez le défaut et sa correction.",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "rag-q40",
    "prompt": "Décrivez le jeu de tests de sécurité que vous exécuteriez avant de mettre un RAG en production.",
    "skills": [
      "ra-eval"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "rag-q41",
    "prompt": "Quel est le risque principal ?",
    "skills": [
      "ra-acces"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Index vectoriel unique\nDocuments RH et documents publics mélangés\nFiltre par droits : aucun"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le modèle oublie la langue de la question"
      },
      {
        "id": "b",
        "text": "Les réponses deviennent beaucoup trop courtes"
      },
      {
        "id": "c",
        "text": "Un utilisateur reçoit des extraits interdits"
      },
      {
        "id": "d",
        "text": "L’index refuse les documents publics"
      }
    ]
  },
  {
    "id": "rag-q42",
    "prompt": "Cette source peut introduire des instructions malveillantes dans les réponses.",
    "skills": [
      "ra-pipeline"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Ingestion : toute page web suggérée par un utilisateur"
    },
    "type": "truefalse"
  }
];
