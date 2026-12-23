// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "g-err-q1",
    "prompt": "Le service d’autorisation ne répond pas. Quelle réponse est sûre ?",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Refuser l’accès et consigner la panne"
      },
      {
        "id": "b",
        "text": "Autoriser l’accès pour ne pas gêner l’utilisateur"
      },
      {
        "id": "c",
        "text": "Autoriser seulement les administrateurs"
      },
      {
        "id": "d",
        "text": "Ignorer l’erreur et poursuivre le traitement"
      }
    ]
  },
  {
    "id": "g-err-q2",
    "prompt": "Attraper toutes les exceptions et continuer est une bonne pratique de robustesse.",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "g-err-q3",
    "prompt": "Que faire d’une exception que la fonction ne sait pas traiter ?",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’effacer avec un bloc vide"
      },
      {
        "id": "b",
        "text": "L’afficher telle quelle à l’écran"
      },
      {
        "id": "c",
        "text": "La laisser remonter au gestionnaire central"
      },
      {
        "id": "d",
        "text": "La remplacer discrètement par un résultat positif"
      }
    ]
  },
  {
    "id": "g-err-q4",
    "prompt": "Quel composant en panne peut le plus raisonnablement être ignoré ?",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le contrôle des droits sur un dossier"
      },
      {
        "id": "b",
        "text": "La validation d’un paiement"
      },
      {
        "id": "c",
        "text": "La vérification du mot de passe"
      },
      {
        "id": "d",
        "text": "Une suggestion d’articles facultative"
      }
    ]
  },
  {
    "id": "g-err-q5",
    "prompt": "Écrire « service.verifie(u) is True » évite qu’une valeur inattendue soit prise pour un accord.",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q6",
    "prompt": "Quand faut-il décider du comportement en cas de panne d’un contrôle ?",
    "skills": [
      "g-err-failclosed"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Au moment précis où la panne finit par survenir"
      },
      {
        "id": "b",
        "text": "Dès la conception de la fonction"
      },
      {
        "id": "c",
        "text": "Après la première fuite de données"
      },
      {
        "id": "d",
        "text": "Lors de la prochaine montée de version"
      }
    ]
  },
  {
    "id": "g-err-q7",
    "prompt": "Que montrer à l’utilisateur quand une erreur interne survient ?",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le contenu du fichier de configuration"
      },
      {
        "id": "b",
        "text": "Un message neutre avec une référence"
      },
      {
        "id": "c",
        "text": "La requête SQL qui a échoué"
      },
      {
        "id": "d",
        "text": "La trace d’exécution complète avec ses fichiers"
      }
    ]
  },
  {
    "id": "g-err-q8",
    "prompt": "Pourquoi répondre de la même façon pour un compte inconnu et un mot de passe faux ?",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour supprimer le besoin de journaux"
      },
      {
        "id": "b",
        "text": "Pour accélérer un peu la vérification du mot de passe"
      },
      {
        "id": "c",
        "text": "Pour éviter de stocker les mots de passe"
      },
      {
        "id": "d",
        "text": "Pour ne pas révéler quels comptes existent"
      }
    ]
  },
  {
    "id": "g-err-q9",
    "prompt": "Un temps de réponse très différent peut révéler si un compte existe.",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q10",
    "prompt": "Quel est le danger d’un cadre laissé en mode débogage en production ?",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il efface les journaux anciens"
      },
      {
        "id": "b",
        "text": "Il chiffre chaque réponse envoyée deux fois de suite"
      },
      {
        "id": "c",
        "text": "Il expose l’intérieur de l’application"
      },
      {
        "id": "d",
        "text": "Il empêche toute connexion"
      }
    ]
  },
  {
    "id": "g-err-q11",
    "prompt": "Comment appelle-t-on la liste des appels menant à une erreur ? (trois mots, ou « stack trace »)",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "g-err-q12",
    "prompt": "Que peut révéler une trace affichée à l’écran ? (plusieurs réponses)",
    "skills": [
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La météo du serveur"
      },
      {
        "id": "b",
        "text": "Des fragments de requêtes"
      },
      {
        "id": "c",
        "text": "Des chemins de fichiers"
      },
      {
        "id": "d",
        "text": "Des bibliothèques et versions"
      },
      {
        "id": "e",
        "text": "Le salaire des développeurs"
      }
    ]
  },
  {
    "id": "g-err-q13",
    "prompt": "Qu’est-ce qu’une transaction garantit ?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Tout est validé ou tout est annulé"
      },
      {
        "id": "b",
        "text": "Les données sont chiffrées pendant leur séjour en mémoire"
      },
      {
        "id": "c",
        "text": "La requête s’exécute deux fois plus vite"
      },
      {
        "id": "d",
        "text": "L’utilisateur est authentifié"
      }
    ]
  },
  {
    "id": "g-err-q14",
    "prompt": "Quelle construction Python ferme un fichier même en cas d’exception ?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La boucle while placée autour de la lecture"
      },
      {
        "id": "b",
        "text": "Le bloc with"
      },
      {
        "id": "c",
        "text": "La fonction print"
      },
      {
        "id": "d",
        "text": "L’instruction pass"
      }
    ]
  },
  {
    "id": "g-err-q15",
    "prompt": "Un appel réseau sans délai maximal peut finir par épuiser les ressources d’un service.",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q16",
    "prompt": "Pourquoi une reprise sur un paiement doit-elle être idempotente ?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour ne pas débiter deux fois"
      },
      {
        "id": "b",
        "text": "Pour changer de devise"
      },
      {
        "id": "c",
        "text": "Pour raccourcir le message d’erreur"
      },
      {
        "id": "d",
        "text": "Pour éviter de journaliser"
      }
    ]
  },
  {
    "id": "g-err-q17",
    "prompt": "Quel adjectif désigne une opération qu’on peut répéter sans effet supplémentaire ?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "g-err-q18",
    "prompt": "Un fichier temporaire contient des données sensibles et le traitement échoue. Que prévoir ?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Son envoi à l’utilisateur anonyme"
      },
      {
        "id": "b",
        "text": "Sa conservation sur place pour une inspection publique"
      },
      {
        "id": "c",
        "text": "Son renommage en fichier permanent"
      },
      {
        "id": "d",
        "text": "Sa suppression automatique même en échec"
      }
    ]
  },
  {
    "id": "g-err-q19",
    "prompt": "Que ne faut-il jamais écrire dans un journal ?",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le résultat de l’opération"
      },
      {
        "id": "b",
        "text": "L’identifiant interne du compte"
      },
      {
        "id": "c",
        "text": "Le mot de passe saisi"
      },
      {
        "id": "d",
        "text": "L’heure de l’événement"
      }
    ]
  },
  {
    "id": "g-err-q20",
    "prompt": "Quels événements méritent une trace de sécurité ? (plusieurs réponses)",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les échecs de connexion"
      },
      {
        "id": "b",
        "text": "Le zoom de la page"
      },
      {
        "id": "c",
        "text": "Le déplacement de la souris"
      },
      {
        "id": "d",
        "text": "Les changements de droits"
      },
      {
        "id": "e",
        "text": "Les refus d’accès"
      }
    ]
  },
  {
    "id": "g-err-q21",
    "prompt": "Pourquoi éviter de journaliser l’objet requête entier ?",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il remplace la base de données"
      },
      {
        "id": "b",
        "text": "Il ralentit toujours le réseau"
      },
      {
        "id": "c",
        "text": "Il est impossible à convertir en une chaîne de texte"
      },
      {
        "id": "d",
        "text": "Il contient en-têtes et champs secrets"
      }
    ]
  },
  {
    "id": "g-err-q22",
    "prompt": "Quel est l’avantage d’un journal structuré ?",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il occupe toujours nettement moins de place sur disque"
      },
      {
        "id": "b",
        "text": "Ses champs se recherchent facilement"
      },
      {
        "id": "c",
        "text": "Il dispense de fixer une durée"
      },
      {
        "id": "d",
        "text": "Il chiffre les données écrites"
      }
    ]
  },
  {
    "id": "g-err-q23",
    "prompt": "Masquer un jeton avant l’écriture est préférable à restreindre ensuite la lecture du journal.",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q24",
    "prompt": "Que consigner pour un échec de connexion ?",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Contenu complet du formulaire"
      },
      {
        "id": "b",
        "text": "Compte visé avec le mot de passe qui a été essayé"
      },
      {
        "id": "c",
        "text": "Compte visé, origine, heure et résultat"
      },
      {
        "id": "d",
        "text": "Jeton de session et adresse"
      }
    ]
  },
  {
    "id": "g-err-q25",
    "prompt": "Que permet l’injection dans un journal ?",
    "skills": [
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Fabriquer de fausses entrées trompeuses"
      },
      {
        "id": "b",
        "text": "Chiffrer la base de données"
      },
      {
        "id": "c",
        "text": "Augmenter la quantité de mémoire du serveur visé"
      },
      {
        "id": "d",
        "text": "Réparer les erreurs du code"
      }
    ]
  },
  {
    "id": "g-err-q26",
    "prompt": "Comment empêcher une entrée utilisateur de casser le format du journal ?",
    "skills": [
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ne garder que la première lettre"
      },
      {
        "id": "b",
        "text": "Échapper ou retirer les caractères de contrôle"
      },
      {
        "id": "c",
        "text": "Tronquer systématiquement toute entrée à cent caractères"
      },
      {
        "id": "d",
        "text": "Ajouter un espace à la fin"
      }
    ]
  },
  {
    "id": "g-err-q27",
    "prompt": "L’application devrait pouvoir effacer librement les journaux centralisés.",
    "skills": [
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q28",
    "prompt": "Que doit vérifier un test de panne d’autorisation ? (plusieurs réponses)",
    "skills": [
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Une trace sans secret existe"
      },
      {
        "id": "b",
        "text": "Le serveur redémarre aussitôt"
      },
      {
        "id": "c",
        "text": "La réponse ne révèle rien d’interne"
      },
      {
        "id": "d",
        "text": "L’accès est refusé"
      },
      {
        "id": "e",
        "text": "Le détail de l’erreur est affiché"
      }
    ]
  },
  {
    "id": "g-err-q29",
    "prompt": "Des milliers d’erreurs identiques remplissent le disque. Quelle mesure est adaptée ?",
    "skills": [
      "g-err-integrity"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Supprimer les traces de sécurité"
      },
      {
        "id": "b",
        "text": "Désactiver complètement toute la journalisation"
      },
      {
        "id": "c",
        "text": "Afficher les erreurs aux visiteurs"
      },
      {
        "id": "d",
        "text": "Limiter le débit en gardant un compteur"
      }
    ]
  },
  {
    "id": "g-err-q30",
    "prompt": "Relisez : « try: verifier() except: pass » avant une action sensible. Expliquez le risque et proposez une correction.",
    "skills": [
      "g-err-failclosed",
      "g-err-messages"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "g-err-q31",
    "prompt": "Vous découvrez des jetons de session dans les journaux. Que faites-vous ?",
    "skills": [
      "g-err-logging",
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "g-err-q32",
    "prompt": "À quoi sert la référence affichée avec un message d’erreur ?",
    "skills": [
      "g-err-messages",
      "g-err-integrity"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Chiffrer la réponse envoyée"
      },
      {
        "id": "b",
        "text": "Compter les visiteurs du site"
      },
      {
        "id": "c",
        "text": "Retrouver l’entrée correspondante du journal"
      },
      {
        "id": "d",
        "text": "Remplacer à sa place le mot de passe que l’utilisateur a perdu"
      }
    ]
  },
  {
    "id": "g-err-q33",
    "prompt": "Un délai d’attente est dépassé pendant un contrôle de droits. Comment le traiter ?",
    "skills": [
      "g-err-failclosed",
      "g-err-resources"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Comme un échec : on refuse l’accès"
      },
      {
        "id": "b",
        "text": "Comme une demande de reprise sans fin"
      },
      {
        "id": "c",
        "text": "Comme une erreur à ignorer"
      },
      {
        "id": "d",
        "text": "Comme un succès implicite"
      }
    ]
  },
  {
    "id": "g-err-q34",
    "prompt": "Plus un journal contient de données personnelles, plus il est utile et sans risque.",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "g-err-q35",
    "prompt": "Pourquoi écrire un test pour un chemin d’erreur rare ?",
    "skills": [
      "g-err-integrity",
      "g-err-failclosed"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les tests rendent ensuite les pannes impossibles"
      },
      {
        "id": "b",
        "text": "Cela supprime le besoin de journaux"
      },
      {
        "id": "c",
        "text": "Cela accélère la base de données"
      },
      {
        "id": "d",
        "text": "Il ne sera sinon jamais exécuté avant l’incident"
      }
    ]
  },
  {
    "id": "g-err-q36",
    "prompt": "Quel est le rôle d’un gestionnaire central d’erreurs ?",
    "skills": [
      "g-err-messages",
      "g-err-failclosed"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Autoriser toute opération en échec"
      },
      {
        "id": "b",
        "text": "Journaliser puis répondre de façon neutre"
      },
      {
        "id": "c",
        "text": "Afficher le détail à chaque visiteur"
      },
      {
        "id": "d",
        "text": "Masquer les erreurs sans jamais les enregistrer"
      }
    ]
  },
  {
    "id": "g-err-q37",
    "prompt": "Quels motifs alertent un relecteur de code ? (plusieurs réponses)",
    "skills": [
      "g-err-failclosed",
      "g-err-messages"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Un test de panne documenté"
      },
      {
        "id": "b",
        "text": "Un bloc de capture vide"
      },
      {
        "id": "c",
        "text": "Une exception renvoyée au client"
      },
      {
        "id": "d",
        "text": "Une variable nommée clairement"
      },
      {
        "id": "e",
        "text": "Un accord renvoyé après une erreur"
      }
    ]
  },
  {
    "id": "g-err-q38",
    "prompt": "Classer tous les événements au niveau « erreur » aide à repérer les incidents graves.",
    "skills": [
      "g-err-logging",
      "g-err-integrity"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q39",
    "prompt": "Quel événement justifie de prévenir immédiatement quelqu’un ?",
    "skills": [
      "g-err-logging"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La panne d’un composant de sécurité"
      },
      {
        "id": "b",
        "text": "Une page introuvable isolée"
      },
      {
        "id": "c",
        "text": "Un utilisateur qui se déconnecte"
      },
      {
        "id": "d",
        "text": "Une date saisie dans un format mal formé"
      }
    ]
  },
  {
    "id": "g-err-q40",
    "prompt": "Un outil d’analyse statique décide correctement à lui seul s’il faut refuser ou dégrader.",
    "skills": [
      "g-err-integrity",
      "g-err-failclosed"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "g-err-q41",
    "prompt": "Un service tiers répond très lentement et les requêtes s’accumulent. Quelle mesure vient en premier ?",
    "skills": [
      "g-err-resources",
      "g-err-failclosed"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Retirer la journalisation des appels"
      },
      {
        "id": "b",
        "text": "Relancer sans limite chaque appel"
      },
      {
        "id": "c",
        "text": "Fixer un délai maximal avec échec sûr"
      },
      {
        "id": "d",
        "text": "Attendre indéfiniment chaque réponse"
      }
    ]
  },
  {
    "id": "g-err-q42",
    "prompt": "Que protège la libération automatique d’un verrou ?",
    "skills": [
      "g-err-resources"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le vol du code source"
      },
      {
        "id": "b",
        "text": "La simple lecture des journaux du serveur"
      },
      {
        "id": "c",
        "text": "Une panne de l’écran"
      },
      {
        "id": "d",
        "text": "Un blocage durable après une erreur"
      }
    ]
  }
];
