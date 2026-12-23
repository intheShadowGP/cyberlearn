// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "j-win-q1",
    "prompt": "Qu’est-ce que l’ordre de volatilité ?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Collecter d’abord ce qui disparaît le plus vite"
      },
      {
        "id": "b",
        "text": "Effacer les traces les plus anciennes"
      },
      {
        "id": "c",
        "text": "Analyser les journaux par ordre alphabétique"
      },
      {
        "id": "d",
        "text": "Classer tous les fichiers par taille décroissante"
      }
    ]
  },
  {
    "id": "j-win-q2",
    "prompt": "Sur quoi mener l’analyse ?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sur une capture d’écran du bureau"
      },
      {
        "id": "b",
        "text": "Directement sur le disque d’origine du poste"
      },
      {
        "id": "c",
        "text": "Sur le poste d’un utilisateur voisin"
      },
      {
        "id": "d",
        "text": "Sur une copie dont l’empreinte est vérifiée"
      }
    ]
  },
  {
    "id": "j-win-q3",
    "prompt": "À quoi sert l’empreinte SHA-256 d’une image disque ?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Compresser l’image pour la stocker"
      },
      {
        "id": "b",
        "text": "Identifier l’auteur d’une attaque"
      },
      {
        "id": "c",
        "text": "Montrer que la copie n’a pas changé"
      },
      {
        "id": "d",
        "text": "Chiffrer intégralement le contenu de l’image"
      }
    ]
  },
  {
    "id": "j-win-q4",
    "prompt": "Exécuter un outil de collecte sur une machine allumée ne la modifie en rien.",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q5",
    "prompt": "Que consigne la chaîne de conservation ? (plusieurs réponses)",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Qui a détenu l’élément"
      },
      {
        "id": "b",
        "text": "La marque préférée de l’analyste"
      },
      {
        "id": "c",
        "text": "Ce qui en a été fait"
      },
      {
        "id": "d",
        "text": "Quand et où"
      },
      {
        "id": "e",
        "text": "Le prix de revente"
      }
    ]
  },
  {
    "id": "j-win-q6",
    "prompt": "Quelle commande PowerShell calcule l’empreinte d’un fichier ?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "j-win-q7",
    "prompt": "Que signifie l’événement 4625 ?",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une ouverture de session réussie"
      },
      {
        "id": "b",
        "text": "Un échec d’ouverture de session"
      },
      {
        "id": "c",
        "text": "L’effacement du journal"
      },
      {
        "id": "d",
        "text": "La création d’un processus"
      }
    ]
  },
  {
    "id": "j-win-q8",
    "prompt": "Quel type de connexion désigne le Bureau à distance dans un 4624 ?",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "5"
      },
      {
        "id": "b",
        "text": "La connexion de type 2, ouverte au clavier"
      },
      {
        "id": "c",
        "text": "10"
      },
      {
        "id": "d",
        "text": "3"
      }
    ]
  },
  {
    "id": "j-win-q9",
    "prompt": "Quel événement signale l’effacement du journal de sécurité ?",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "4624"
      },
      {
        "id": "b",
        "text": "4720"
      },
      {
        "id": "c",
        "text": "7045"
      },
      {
        "id": "d",
        "text": "1102"
      }
    ]
  },
  {
    "id": "j-win-q10",
    "prompt": "L’absence d’un événement prouve que l’action n’a pas eu lieu.",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "j-win-q11",
    "prompt": "Pourquoi un événement attendu peut-il manquer ? (plusieurs réponses)",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Le journal a tourné et l’a écrasé"
      },
      {
        "id": "b",
        "text": "Le processeur était trop rapide"
      },
      {
        "id": "c",
        "text": "L’audit n’était pas activé"
      },
      {
        "id": "d",
        "text": "L’écran était éteint"
      }
    ]
  },
  {
    "id": "j-win-q12",
    "prompt": "Dans quel journal apparaît l’événement 7045 ?",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Système"
      },
      {
        "id": "b",
        "text": "Sécurité"
      },
      {
        "id": "c",
        "text": "Application"
      },
      {
        "id": "d",
        "text": "Installation"
      }
    ]
  },
  {
    "id": "j-win-q13",
    "prompt": "Qu’indique un fichier Prefetch ?",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Que le réseau est coupé"
      },
      {
        "id": "b",
        "text": "Qu’un programme a probablement été lancé"
      },
      {
        "id": "c",
        "text": "Que le disque du poste est entièrement chiffré"
      },
      {
        "id": "d",
        "text": "Qu’un compte a été supprimé"
      }
    ]
  },
  {
    "id": "j-win-q14",
    "prompt": "Un fichier figure dans le Shimcache, sans autre trace. Que conclure ?",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le système l’a connu, l’exécution reste à prouver"
      },
      {
        "id": "b",
        "text": "Il est signé par Microsoft"
      },
      {
        "id": "c",
        "text": "Il n’a jamais été présent sur le disque"
      },
      {
        "id": "d",
        "text": "Il a forcément été exécuté par un intrus extérieur"
      }
    ]
  },
  {
    "id": "j-win-q15",
    "prompt": "Quels sont des mécanismes de persistance ? (plusieurs réponses)",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les services installés"
      },
      {
        "id": "b",
        "text": "Les tâches planifiées"
      },
      {
        "id": "c",
        "text": "Le volume sonore"
      },
      {
        "id": "d",
        "text": "La résolution de l’écran"
      },
      {
        "id": "e",
        "text": "Les clés Run du registre"
      }
    ]
  },
  {
    "id": "j-win-q16",
    "prompt": "L’événement 4688 n’est disponible que si l’audit correspondant était activé.",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q17",
    "prompt": "Quel outil Sysinternals enrichit la journalisation des processus et des connexions ?",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Du"
      },
      {
        "id": "b",
        "text": "BgInfo"
      },
      {
        "id": "c",
        "text": "ZoomIt"
      },
      {
        "id": "d",
        "text": "Sysmon"
      }
    ]
  },
  {
    "id": "j-win-q18",
    "prompt": "Quel fuseau adopter pour fusionner des sources ?",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucun, seules les dates comptent"
      },
      {
        "id": "b",
        "text": "Un seul, de préférence UTC"
      },
      {
        "id": "c",
        "text": "Celui de l’analyste, sans le dire"
      },
      {
        "id": "d",
        "text": "Celui de chaque source, sans conversion"
      }
    ]
  },
  {
    "id": "j-win-q19",
    "prompt": "Deux jeux de dates d’un fichier dans la MFT se contredisent nettement. Que faire ?",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Conclure que le disque est défectueux"
      },
      {
        "id": "b",
        "text": "Celui propre à chaque source, sans rien convertir"
      },
      {
        "id": "c",
        "text": "Examiner une possible falsification et recouper"
      },
      {
        "id": "d",
        "text": "Supprimer le fichier de l’analyse"
      }
    ]
  },
  {
    "id": "j-win-q20",
    "prompt": "Copier un fichier peut modifier certaines de ses dates.",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q21",
    "prompt": "Quel sigle désigne la table maîtresse des fichiers de NTFS ?",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "j-win-q22",
    "prompt": "Que signifie un trou dans la chronologie ?",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Que l’analyste a forcément commis une erreur"
      },
      {
        "id": "b",
        "text": "Une information à signaler et à expliquer"
      },
      {
        "id": "c",
        "text": "La fin certaine de l’intrusion"
      },
      {
        "id": "d",
        "text": "Une erreur à masquer dans le rapport"
      }
    ]
  },
  {
    "id": "j-win-q23",
    "prompt": "Quelle phrase est correcte dans un rapport ?",
    "skills": [
      "j-win-conclude"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Tout le monde sait qui a fait cela"
      },
      {
        "id": "b",
        "text": "L’administrateur en poste a piraté le serveur"
      },
      {
        "id": "c",
        "text": "Le compte admin a ouvert une session à 02:14"
      },
      {
        "id": "d",
        "text": "Le coupable est certainement identifié"
      }
    ]
  },
  {
    "id": "j-win-q24",
    "prompt": "Comment renforcer une conclusion ?",
    "skills": [
      "j-win-conclude"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Supprimer les éléments gênants"
      },
      {
        "id": "b",
        "text": "La répéter plusieurs fois dans tout le rapport"
      },
      {
        "id": "c",
        "text": "Ajouter des termes techniques"
      },
      {
        "id": "d",
        "text": "Chercher ce qui pourrait la contredire"
      }
    ]
  },
  {
    "id": "j-win-q25",
    "prompt": "Que permet à un autre analyste de refaire le travail ? (plusieurs réponses)",
    "skills": [
      "j-win-conclude"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les outils et leurs versions"
      },
      {
        "id": "b",
        "text": "L’humeur de l’analyste"
      },
      {
        "id": "c",
        "text": "Le mobilier du bureau"
      },
      {
        "id": "d",
        "text": "Les filtres employés"
      },
      {
        "id": "e",
        "text": "Les sources et empreintes"
      }
    ]
  },
  {
    "id": "j-win-q26",
    "prompt": "Distinguer faits observés et déductions rend un rapport plus fiable.",
    "skills": [
      "j-win-conclude"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "j-win-q27",
    "prompt": "A-t-on le droit d’examiner le poste d’un tiers parce qu’on soupçonne une infection ?",
    "skills": [
      "j-win-conclude",
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Seulement avec une autorisation adaptée"
      },
      {
        "id": "b",
        "text": "Oui, si l’on ne copie rien"
      },
      {
        "id": "c",
        "text": "Oui, car le simple soupçon suffit toujours"
      },
      {
        "id": "d",
        "text": "Oui, en dehors des heures de travail"
      }
    ]
  },
  {
    "id": "j-win-q28",
    "prompt": "À partir de 4625 répétés, un 4624 de type 10 et un 7045, rédigez votre conclusion et ses limites.",
    "skills": [
      "j-win-timeline",
      "j-win-conclude"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "j-win-q29",
    "prompt": "Vous devez remettre un portable compromis à un spécialiste. Que faites-vous avant ?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "j-win-q30",
    "prompt": "Pourquoi envoyer les journaux vers un serveur central avant tout incident ?",
    "skills": [
      "j-win-logs",
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ils rendent désormais les attaques impossibles"
      },
      {
        "id": "b",
        "text": "Ils remplacent l’image du disque"
      },
      {
        "id": "c",
        "text": "Ils accélèrent le démarrage"
      },
      {
        "id": "d",
        "text": "Ils survivent à un effacement local"
      }
    ]
  },
  {
    "id": "j-win-q31",
    "prompt": "Que cherche-t-on dans les clés Run du registre ?",
    "skills": [
      "j-win-execution",
      "j-win-timeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La température du processeur"
      },
      {
        "id": "b",
        "text": "L’historique des pages visitées"
      },
      {
        "id": "c",
        "text": "Des programmes lancés à l’ouverture de session"
      },
      {
        "id": "d",
        "text": "La liste des mises à jour qui ont été installées"
      }
    ]
  },
  {
    "id": "j-win-q32",
    "prompt": "L’événement 4720 signale la création d’un compte utilisateur.",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q33",
    "prompt": "Pourquoi ne pas éteindre un poste par réflexe ?",
    "skills": [
      "j-win-preserve",
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le disque serait automatiquement effacé"
      },
      {
        "id": "b",
        "text": "Le contenu de la mémoire serait perdu"
      },
      {
        "id": "c",
        "text": "Le registre serait chiffré"
      },
      {
        "id": "d",
        "text": "Les journaux changeraient de fuseau"
      }
    ]
  },
  {
    "id": "j-win-q34",
    "prompt": "Qu’est-ce qu’un événement pivot ?",
    "skills": [
      "j-win-timeline",
      "j-win-conclude"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un élément daté d’où l’on élargit la recherche"
      },
      {
        "id": "b",
        "text": "Le premier fichier du disque dur"
      },
      {
        "id": "c",
        "text": "Une date choisie au hasard dans le journal"
      },
      {
        "id": "d",
        "text": "Le dernier événement écrit avant l’arrêt"
      }
    ]
  },
  {
    "id": "j-win-q35",
    "prompt": "Quand préférer une image complète du disque à une collecte ciblée ?",
    "skills": [
      "j-win-preserve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Gravité élevée ou suites juridiques possibles"
      },
      {
        "id": "b",
        "text": "Seulement si le poste est neuf"
      },
      {
        "id": "c",
        "text": "Pour une alerte déjà expliquée"
      },
      {
        "id": "d",
        "text": "Quand on manque de temps et de place"
      }
    ]
  },
  {
    "id": "j-win-q36",
    "prompt": "Les éléments collectés peuvent être partagés librement entre collègues curieux.",
    "skills": [
      "j-win-preserve",
      "j-win-conclude"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q37",
    "prompt": "Pourquoi écrire les questions avant d’analyser ?",
    "skills": [
      "j-win-timeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elles garantissent de trouver un coupable"
      },
      {
        "id": "b",
        "text": "Elles effacent les données inutiles"
      },
      {
        "id": "c",
        "text": "Elles orientent la collecte et la recherche"
      },
      {
        "id": "d",
        "text": "Elles remplacent les preuves"
      }
    ]
  },
  {
    "id": "j-win-q38",
    "prompt": "Une adresse ou un nom trouvé sur une machine peut être recherché sur les autres.",
    "skills": [
      "j-win-execution",
      "j-win-timeline"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q39",
    "prompt": "Un 4624 de type 3 apparaît sur un serveur de fichiers depuis un poste infecté. Étape suivante ?",
    "skills": [
      "j-win-logs",
      "j-win-timeline"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Conclure que des fichiers ont été volés"
      },
      {
        "id": "b",
        "text": "Effacer le journal pour repartir"
      },
      {
        "id": "c",
        "text": "Ignorer, car le type 3 est normal"
      },
      {
        "id": "d",
        "text": "Chercher ce que ce compte a fait ensuite"
      }
    ]
  },
  {
    "id": "j-win-q40",
    "prompt": "Que signifie l’événement 4624 ?",
    "skills": [
      "j-win-logs"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un arrêt du système"
      },
      {
        "id": "b",
        "text": "Une ouverture de session réussie"
      },
      {
        "id": "c",
        "text": "Une mise à jour installée"
      },
      {
        "id": "d",
        "text": "Un échec d’ouverture de session"
      }
    ]
  },
  {
    "id": "j-win-q41",
    "prompt": "Écrire un degré de confiance affaiblit inutilement un rapport.",
    "skills": [
      "j-win-conclude"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "j-win-q42",
    "prompt": "Que regarder pour juger un service nouvellement installé ?",
    "skills": [
      "j-win-execution"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La couleur de son icône"
      },
      {
        "id": "b",
        "text": "La longueur de son nom seul"
      },
      {
        "id": "c",
        "text": "Le nombre d’écrans du poste"
      },
      {
        "id": "d",
        "text": "Son chemin, son compte et sa date"
      }
    ]
  }
];
