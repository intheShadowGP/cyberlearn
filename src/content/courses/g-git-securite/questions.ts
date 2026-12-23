// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "g-git-q1",
    "prompt": "Qu’est-ce qu’un commit Git ?",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un test automatique lancé à chaque envoi"
      },
      {
        "id": "b",
        "text": "Un instantané du projet relié à ses parents"
      },
      {
        "id": "c",
        "text": "Un droit d’accès accordé à un collaborateur"
      },
      {
        "id": "d",
        "text": "Une copie complète du serveur de production"
      }
    ]
  },
  {
    "id": "g-git-q2",
    "prompt": "Quelle commande montre ce que contiendra le prochain commit ?",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`git branch --list`"
      },
      {
        "id": "b",
        "text": "`git clone --depth 1`"
      },
      {
        "id": "c",
        "text": "`git log --oneline`"
      },
      {
        "id": "d",
        "text": "`git diff --staged`"
      }
    ]
  },
  {
    "id": "g-git-q3",
    "prompt": "Le nom d’auteur inscrit dans un commit prouve qui l’a réellement écrit.",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-git-q4",
    "prompt": "Que désigne une branche dans Git ?",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une étiquette mobile pointant sur un commit"
      },
      {
        "id": "b",
        "text": "Un serveur distant de secours"
      },
      {
        "id": "c",
        "text": "Une copie physique de tous les fichiers du projet"
      },
      {
        "id": "d",
        "text": "Un fichier listant les exclusions"
      }
    ]
  },
  {
    "id": "g-git-q5",
    "prompt": "Pourquoi réécrire un ancien commit change-t-il les identifiants suivants ?",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La date du jour est ajoutée partout"
      },
      {
        "id": "b",
        "text": "Le serveur attribue de nouveaux numéros"
      },
      {
        "id": "c",
        "text": "Chaque empreinte inclut celle du parent"
      },
      {
        "id": "d",
        "text": "Git numérote les commits les uns après les autres"
      }
    ]
  },
  {
    "id": "g-git-q6",
    "prompt": "Quelle commande Git affiche l’historique des commits ? (deux mots)",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "g-git-q7",
    "prompt": "Que faire en premier après avoir publié un jeton d’accès ?",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Renommer le fichier qui le contient"
      },
      {
        "id": "b",
        "text": "Le révoquer et en émettre un nouveau"
      },
      {
        "id": "c",
        "text": "Le supprimer simplement dans un nouveau commit"
      },
      {
        "id": "d",
        "text": "Ajouter ce fichier au `.gitignore`"
      }
    ]
  },
  {
    "id": "g-git-q8",
    "prompt": "Ajouter un fichier déjà suivi au `.gitignore` le retire de l’historique.",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "g-git-q9",
    "prompt": "Où un programme devrait-il lire un mot de passe de base de données ?",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Dans le message du dernier commit"
      },
      {
        "id": "b",
        "text": "Dans le nom de la branche active"
      },
      {
        "id": "c",
        "text": "Dans l’environnement ou un coffre"
      },
      {
        "id": "d",
        "text": "Dans une constante du code source"
      }
    ]
  },
  {
    "id": "g-git-q10",
    "prompt": "Quelle limite ont les outils d’analyse de secrets ?",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un mot de passe banal peut leur échapper"
      },
      {
        "id": "b",
        "text": "Ils remplacent les tests du projet"
      },
      {
        "id": "c",
        "text": "Ils suppriment le code qu’ils analysent"
      },
      {
        "id": "d",
        "text": "Ils exigent de publier le dépôt entier"
      }
    ]
  },
  {
    "id": "g-git-q11",
    "prompt": "Que doit contenir un fichier d’exemple de configuration versionné ?",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une copie du fichier `.env` de production"
      },
      {
        "id": "b",
        "text": "Les valeurs réelles de l’environnement de test"
      },
      {
        "id": "c",
        "text": "Les mots de passe chiffrés de chaque membre"
      },
      {
        "id": "d",
        "text": "Les noms des variables et des valeurs factices"
      }
    ]
  },
  {
    "id": "g-git-q12",
    "prompt": "Quelles habitudes réduisent le risque d’enregistrer un secret ? (plusieurs réponses)",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Relire les changements préparés"
      },
      {
        "id": "b",
        "text": "Tout ajouter sans regarder"
      },
      {
        "id": "c",
        "text": "Désactiver les analyses pour aller vite"
      },
      {
        "id": "d",
        "text": "Ajouter les fichiers nommément"
      }
    ]
  },
  {
    "id": "g-git-q13",
    "prompt": "Réécrire l’historique suffit à garantir qu’un secret publié n’existe plus nulle part.",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "g-git-q14",
    "prompt": "Pourquoi exiger une approbation avant de fusionner sur la branche principale ?",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour supprimer les anciennes branches"
      },
      {
        "id": "b",
        "text": "Pour accélérer la construction du site"
      },
      {
        "id": "c",
        "text": "Pour qu’une autre personne voie le changement"
      },
      {
        "id": "d",
        "text": "Pour réduire la taille totale du dépôt distant"
      }
    ]
  },
  {
    "id": "g-git-q15",
    "prompt": "Quel risque présente une poussée forcée sur une branche partagée ?",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Publier automatiquement les secrets"
      },
      {
        "id": "b",
        "text": "Chiffrer le contenu du dépôt sans aucune phrase de passe"
      },
      {
        "id": "c",
        "text": "Bloquer définitivement les comptes"
      },
      {
        "id": "d",
        "text": "Faire disparaître des commits d’autres personnes"
      }
    ]
  },
  {
    "id": "g-git-q16",
    "prompt": "Demander une nouvelle revue après de nouveaux commits empêche d’ajouter du code après approbation.",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-git-q17",
    "prompt": "Quelles règles protègent utilement une branche déployée ? (plusieurs réponses)",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Tests réussis avant fusion"
      },
      {
        "id": "b",
        "text": "Fusion sans relecture le soir"
      },
      {
        "id": "c",
        "text": "Interdiction de la poussée forcée"
      },
      {
        "id": "d",
        "text": "Demande de fusion obligatoire"
      },
      {
        "id": "e",
        "text": "Écriture directe pour tous"
      }
    ]
  },
  {
    "id": "g-git-q18",
    "prompt": "Un correctif urgent doit passer en pleine nuit et personne ne peut relire. Quelle conduite est la plus saine ?",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Désactiver définitivement les règles de branche"
      },
      {
        "id": "b",
        "text": "Exception tracée, puis relecture au plus tôt"
      },
      {
        "id": "c",
        "text": "Réécrire l’historique pour effacer l’action"
      },
      {
        "id": "d",
        "text": "Partager le compte administrateur à l’équipe"
      }
    ]
  },
  {
    "id": "g-git-q19",
    "prompt": "Comment s’appelle l’envoi qui remplace l’historique distant ? (option de `git push`, avec tirets)",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "g-git-q20",
    "prompt": "Quelle question relève d’une revue orientée sécurité ?",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Qui a le droit d’effectuer cette action ?"
      },
      {
        "id": "b",
        "text": "Le fichier tient-il sur un seul écran ?"
      },
      {
        "id": "c",
        "text": "Les accolades sont-elles toutes bien alignées ?"
      },
      {
        "id": "d",
        "text": "Le nom de la variable est-il joli ?"
      }
    ]
  },
  {
    "id": "g-git-q21",
    "prompt": "Pourquoi préférer de petites demandes de fusion ?",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elles sont réellement lues et comprises"
      },
      {
        "id": "b",
        "text": "Elles effacent l’ancien historique"
      },
      {
        "id": "c",
        "text": "Elles contournent les règles de branche"
      },
      {
        "id": "d",
        "text": "Elles n’ont jamais besoin de tests"
      }
    ]
  },
  {
    "id": "g-git-q22",
    "prompt": "Quel fichier d’une demande de fusion mérite une attention particulière ?",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une correction dans le fichier de licence"
      },
      {
        "id": "b",
        "text": "Une faute corrigée dans le guide"
      },
      {
        "id": "c",
        "text": "La définition du pipeline de construction"
      },
      {
        "id": "d",
        "text": "Une image ajoutée à la documentation"
      }
    ]
  },
  {
    "id": "g-git-q23",
    "prompt": "Une route prend un identifiant dans l’URL et renvoie la facture correspondante. Quel manque signaler ?",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucune pagination des résultats"
      },
      {
        "id": "b",
        "text": "Aucune vérification du propriétaire"
      },
      {
        "id": "c",
        "text": "Aucun commentaire au-dessus"
      },
      {
        "id": "d",
        "text": "Aucune mise en cache du résultat"
      }
    ]
  },
  {
    "id": "g-git-q24",
    "prompt": "Des tests automatiques réussis remplacent complètement la relecture humaine.",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "g-git-q25",
    "prompt": "Que vérifier sur une nouvelle dépendance ? (plusieurs réponses)",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Sa seule place dans les classements"
      },
      {
        "id": "b",
        "text": "Son nom exact et son origine"
      },
      {
        "id": "c",
        "text": "Son entretien et ses alertes"
      },
      {
        "id": "d",
        "text": "Le nombre de lettres du nom"
      },
      {
        "id": "e",
        "text": "Son utilité réelle"
      }
    ]
  },
  {
    "id": "g-git-q26",
    "prompt": "Quelle mesure protège le mieux le compte d’un contributeur ?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un dépôt rendu très volumineux"
      },
      {
        "id": "b",
        "text": "Un jeton sans date d’expiration"
      },
      {
        "id": "c",
        "text": "Un mot de passe partagé en équipe"
      },
      {
        "id": "d",
        "text": "L’authentification à plusieurs facteurs"
      }
    ]
  },
  {
    "id": "g-git-q27",
    "prompt": "Quel réglage convient à un jeton utilisé par un script de publication ?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le mot de passe principal du compte"
      },
      {
        "id": "b",
        "text": "Une valeur écrite dans le script"
      },
      {
        "id": "c",
        "text": "Périmètre étroit et expiration"
      },
      {
        "id": "d",
        "text": "Tous les droits sur tous les dépôts"
      }
    ]
  },
  {
    "id": "g-git-q28",
    "prompt": "Pourquoi ne pas fournir les secrets de déploiement aux exécutions de CI d’une contribution externe ?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le code proposé pourrait les exfiltrer"
      },
      {
        "id": "b",
        "text": "La licence du projet l’interdit toujours"
      },
      {
        "id": "c",
        "text": "La construction deviendrait trop lente"
      },
      {
        "id": "d",
        "text": "Les tests ne pourraient plus s’afficher"
      }
    ]
  },
  {
    "id": "g-git-q29",
    "prompt": "Une étiquette de version tierce peut être redirigée vers un autre contenu sans modifier votre dépôt.",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-git-q30",
    "prompt": "Que faire des accès d’une personne qui quitte le projet ?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les transmettre à son remplaçant"
      },
      {
        "id": "b",
        "text": "Les conserver au cas où elle revienne"
      },
      {
        "id": "c",
        "text": "Les rendre publics pour l’équipe"
      },
      {
        "id": "d",
        "text": "Les retirer et révoquer ses jetons"
      }
    ]
  },
  {
    "id": "g-git-q31",
    "prompt": "Quel sigle désigne l’automatisation qui construit et teste le code à chaque changement ?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "g-git-q32",
    "prompt": "Un collègue a poussé un mot de passe puis l’a effacé une minute plus tard. Expliquez-lui ce qu’il faut faire.",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "g-git-q33",
    "prompt": "Décrivez comment organiser la revue pour qu’elle reste un contrôle réel et non une formalité.",
    "skills": [
      "g-git-review",
      "g-git-branch"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "g-git-q34",
    "prompt": "Quelle commande annule un changement déjà partagé sans réécrire l’historique ?",
    "skills": [
      "g-git-history"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`git reset --hard`"
      },
      {
        "id": "b",
        "text": "`git revert`"
      },
      {
        "id": "c",
        "text": "`git push --force`"
      },
      {
        "id": "d",
        "text": "`git branch -D`"
      }
    ]
  },
  {
    "id": "g-git-q35",
    "prompt": "Que doit expliquer en priorité un message de commit ?",
    "skills": [
      "g-git-history",
      "g-git-review"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le temps passé à l’écrire"
      },
      {
        "id": "b",
        "text": "La liste de chaque caractère modifié"
      },
      {
        "id": "c",
        "text": "La raison du changement"
      },
      {
        "id": "d",
        "text": "Le modèle de l’ordinateur utilisé"
      }
    ]
  },
  {
    "id": "g-git-q36",
    "prompt": "Pourquoi préférer des branches de courte durée ?",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elles masquent leur auteur réel"
      },
      {
        "id": "b",
        "text": "Elles contournent les tests requis"
      },
      {
        "id": "c",
        "text": "Elles n’ont pas besoin d’être relues"
      },
      {
        "id": "d",
        "text": "Elles divergent moins de la principale"
      }
    ]
  },
  {
    "id": "g-git-q37",
    "prompt": "La résolution d’un conflit peut introduire une erreur et mérite d’être relue.",
    "skills": [
      "g-git-review"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-git-q38",
    "prompt": "Développer directement sur la branche déployée est la façon la plus sûre de travailler à plusieurs.",
    "skills": [
      "g-git-branch"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "g-git-q39",
    "prompt": "Qu’apporte la signature d’un commit ?",
    "skills": [
      "g-git-access",
      "g-git-history"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La preuve qu’une clé donnée l’a validé"
      },
      {
        "id": "b",
        "text": "La garantie que le code est sans faille"
      },
      {
        "id": "c",
        "text": "La suppression des secrets qu’il contient"
      },
      {
        "id": "d",
        "text": "Le chiffrement de tout le dépôt"
      }
    ]
  },
  {
    "id": "g-git-q40",
    "prompt": "Quel fichier liste les chemins que Git ne doit pas suivre ?",
    "skills": [
      "g-git-secrets"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "g-git-q41",
    "prompt": "Comment référencer une action tierce pour éviter qu’elle change à votre insu ?",
    "skills": [
      "g-git-access"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Par son numéro de version majeure"
      },
      {
        "id": "b",
        "text": "Par l’identifiant complet du commit"
      },
      {
        "id": "c",
        "text": "Par le nom de sa branche principale"
      },
      {
        "id": "d",
        "text": "Par une étiquette « latest »"
      }
    ]
  }
];
