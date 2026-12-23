// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "f-upload-q1",
    "prompt": "Quel est le risque le plus grave d’un dépôt mal protégé ?",
    "skills": [
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’exécution du fichier par le serveur"
      },
      {
        "id": "b",
        "text": "Un dépôt refusé à tort à un membre"
      },
      {
        "id": "c",
        "text": "Un léger retard d’affichage de la page"
      },
      {
        "id": "d",
        "text": "Un nom de fichier trop long à lire"
      }
    ]
  },
  {
    "id": "f-upload-q2",
    "prompt": "Quels risques un dépôt de fichiers fait-il courir ? (plusieurs réponses)",
    "skills": [
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Script chez un autre utilisateur"
      },
      {
        "id": "b",
        "text": "Écrasement de fichiers existants"
      },
      {
        "id": "c",
        "text": "Changement de l’adresse DNS du site"
      },
      {
        "id": "d",
        "text": "Saturation du disque"
      },
      {
        "id": "e",
        "text": "Expiration du certificat TLS"
      }
    ]
  },
  {
    "id": "f-upload-q3",
    "prompt": "Une photo envoyée peut contenir la position GPS de son auteur.",
    "skills": [
      "f-upload-risk"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q4",
    "prompt": "Qu’est-ce qu’une bombe de décompression ?",
    "skills": [
      "f-upload-risk",
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une archive protégée par un mot de passe"
      },
      {
        "id": "b",
        "text": "Un dossier compressé qui ne s’ouvre pas"
      },
      {
        "id": "c",
        "text": "Une petite archive au contenu énorme"
      },
      {
        "id": "d",
        "text": "Un fichier qui chauffe le processeur à vide"
      }
    ]
  },
  {
    "id": "f-upload-q5",
    "prompt": "Le contrôle d’extension fait en JavaScript dans la page protège-t-il ?",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Oui, personne ne peut le contourner"
      },
      {
        "id": "b",
        "text": "Non, il empêche tout envoi"
      },
      {
        "id": "c",
        "text": "Oui, si la page est en HTTPS"
      },
      {
        "id": "d",
        "text": "Non, le serveur doit revérifier"
      }
    ]
  },
  {
    "id": "f-upload-q6",
    "prompt": "Quelle règle d’extension est la plus sûre ?",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Refuser les noms contenant un chiffre"
      },
      {
        "id": "b",
        "text": "Accepter une liste courte et précise"
      },
      {
        "id": "c",
        "text": "Accepter tout fichier de moins d’un Mo"
      },
      {
        "id": "d",
        "text": "Refuser une liste d’extensions connues"
      }
    ]
  },
  {
    "id": "f-upload-q7",
    "prompt": "L’en-tête Content-Type envoyé par le client prouve le type du fichier.",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q8",
    "prompt": "Qu’apporte le réencodage d’une image reçue ?",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il chiffre l’image pour les autres membres"
      },
      {
        "id": "b",
        "text": "Il supprime tout besoin de limiter la taille"
      },
      {
        "id": "c",
        "text": "Il retire données ajoutées et métadonnées"
      },
      {
        "id": "d",
        "text": "Il garantit que l’auteur est honnête"
      }
    ]
  },
  {
    "id": "f-upload-q9",
    "prompt": "Comment appelle-t-on les premiers octets qui identifient un format de fichier ? (un mot)",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "f-upload-q10",
    "prompt": "Quels contrôles combiner pour une image ? (plusieurs réponses)",
    "skills": [
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Type annoncé par le navigateur"
      },
      {
        "id": "b",
        "text": "Taille maximale"
      },
      {
        "id": "c",
        "text": "Nom de fichier d’origine"
      },
      {
        "id": "d",
        "text": "Signature du contenu"
      },
      {
        "id": "e",
        "text": "Extension autorisée"
      }
    ]
  },
  {
    "id": "f-upload-q11",
    "prompt": "Quel nom donner au fichier enregistré sur le disque ?",
    "skills": [
      "f-upload-store"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un identifiant aléatoire créé par le serveur"
      },
      {
        "id": "b",
        "text": "Le nom exact choisi par l’expéditeur"
      },
      {
        "id": "c",
        "text": "Le titre de la page d’envoi du fichier"
      },
      {
        "id": "d",
        "text": "Le prénom de l’utilisateur suivi du nom"
      }
    ]
  },
  {
    "id": "f-upload-q12",
    "prompt": "Que peut provoquer un nom contenant « ../ » utilisé comme chemin ?",
    "skills": [
      "f-upload-store",
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Accélérer l’enregistrement du fichier"
      },
      {
        "id": "b",
        "text": "Écrire hors du dossier prévu"
      },
      {
        "id": "c",
        "text": "Réduire la taille occupée sur disque"
      },
      {
        "id": "d",
        "text": "Chiffrer automatiquement le contenu"
      }
    ]
  },
  {
    "id": "f-upload-q13",
    "prompt": "Comment appelle-t-on l’attaque qui utilise ../ pour sortir d’un dossier ? (en anglais ou en français)",
    "skills": [
      "f-upload-store"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "f-upload-q14",
    "prompt": "Où conserver les fichiers reçus ?",
    "skills": [
      "f-upload-store"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À côté du fichier de configuration"
      },
      {
        "id": "b",
        "text": "Dans la racine web pour aller vite"
      },
      {
        "id": "c",
        "text": "Dans le dossier des scripts du site"
      },
      {
        "id": "d",
        "text": "Hors racine web, sans droit d’exécution"
      }
    ]
  },
  {
    "id": "f-upload-q15",
    "prompt": "Le nom d’origine peut être conservé en base comme simple libellé échappé à l’affichage.",
    "skills": [
      "f-upload-store"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q16",
    "prompt": "Pourquoi servir les fichiers reçus depuis un domaine distinct ?",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La validation devient inutile"
      },
      {
        "id": "b",
        "text": "Les fichiers se compressent mieux ainsi"
      },
      {
        "id": "c",
        "text": "Un script n’accède pas à la session"
      },
      {
        "id": "d",
        "text": "Le stockage devient illimité"
      }
    ]
  },
  {
    "id": "f-upload-q17",
    "prompt": "À quoi sert l’en-tête X-Content-Type-Options: nosniff ?",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Effacer les métadonnées avant l’envoi"
      },
      {
        "id": "b",
        "text": "Empêcher le navigateur de deviner un autre type"
      },
      {
        "id": "c",
        "text": "Interdire tout téléchargement depuis le site entier"
      },
      {
        "id": "d",
        "text": "Chiffrer le fichier pendant son transport"
      }
    ]
  },
  {
    "id": "f-upload-q18",
    "prompt": "Quel en-tête incite le navigateur à enregistrer plutôt qu’afficher ?",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Accept-Language: fr"
      },
      {
        "id": "b",
        "text": "Cache-Control: public"
      },
      {
        "id": "c",
        "text": "Referrer-Policy: strict-origin-when-cross-origin"
      },
      {
        "id": "d",
        "text": "Content-Disposition: attachment"
      }
    ]
  },
  {
    "id": "f-upload-q19",
    "prompt": "Un fichier SVG peut contenir du script.",
    "skills": [
      "f-upload-serve",
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q20",
    "prompt": "Les adresses de fichiers sont aléatoires et longues. Faut-il encore contrôler l’accès ?",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Oui, une adresse peut fuiter ou être partagée"
      },
      {
        "id": "b",
        "text": "Non, le HTTPS remplace ce contrôle"
      },
      {
        "id": "c",
        "text": "Oui, mais seulement pour les images"
      },
      {
        "id": "d",
        "text": "Non, personne ne peut la deviner un jour"
      }
    ]
  },
  {
    "id": "f-upload-q21",
    "prompt": "En changeant le numéro d’une facture dans l’adresse, on voit celle d’un autre. Quel défaut ?",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Contrôle d’accès défaillant"
      },
      {
        "id": "b",
        "text": "Injection de commandes dans le système"
      },
      {
        "id": "c",
        "text": "Manque de compression des réponses"
      },
      {
        "id": "d",
        "text": "Certificat du serveur arrivé à expiration"
      }
    ]
  },
  {
    "id": "f-upload-q22",
    "prompt": "Pourquoi fixer un quota par compte ?",
    "skills": [
      "f-upload-limit"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Obliger chacun à envoyer des fichiers"
      },
      {
        "id": "b",
        "text": "Éviter qu’un seul compte remplisse le disque"
      },
      {
        "id": "c",
        "text": "Rendre les fichiers publics pour tous"
      },
      {
        "id": "d",
        "text": "Remplacer les sauvegardes du service"
      }
    ]
  },
  {
    "id": "f-upload-q23",
    "prompt": "Que limiter lors de l’extraction d’une archive ? (plusieurs réponses)",
    "skills": [
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La langue des noms de fichiers"
      },
      {
        "id": "b",
        "text": "Le nombre d’entrées"
      },
      {
        "id": "c",
        "text": "Les chemins sortant du dossier"
      },
      {
        "id": "d",
        "text": "La taille décompressée"
      },
      {
        "id": "e",
        "text": "L’heure d’envoi de l’archive"
      }
    ]
  },
  {
    "id": "f-upload-q24",
    "prompt": "Un antivirus détecte à coup sûr tout fichier malveillant.",
    "skills": [
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q25",
    "prompt": "Comment appelle-t-on la zone où un fichier attend la fin des contrôles ? (un mot)",
    "skills": [
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "f-upload-q26",
    "prompt": "Que journaliser lors d’un dépôt ?",
    "skills": [
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le mot de passe de la personne"
      },
      {
        "id": "b",
        "text": "Le contenu complet de chaque fichier"
      },
      {
        "id": "c",
        "text": "Rien, pour gagner de la place"
      },
      {
        "id": "d",
        "text": "Compte, taille, identifiant et décision"
      }
    ]
  },
  {
    "id": "f-upload-q27",
    "prompt": "Que faire des fichiers devenus inutiles ?",
    "skills": [
      "f-upload-limit",
      "f-upload-store"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les publier pour libérer des droits"
      },
      {
        "id": "b",
        "text": "Les renommer avec le nom d’origine"
      },
      {
        "id": "c",
        "text": "Les supprimer selon une durée définie"
      },
      {
        "id": "d",
        "text": "Les garder pour toujours par prudence"
      }
    ]
  },
  {
    "id": "f-upload-q28",
    "prompt": "Qui décide des formats acceptés par la fonction de dépôt ?",
    "skills": [
      "f-upload-risk",
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Chaque expéditeur au moment d’envoyer"
      },
      {
        "id": "b",
        "text": "Le besoin réel, documenté par l’équipe"
      },
      {
        "id": "c",
        "text": "Le navigateur utilisé par le visiteur"
      },
      {
        "id": "d",
        "text": "La taille du disque disponible ce jour"
      }
    ]
  },
  {
    "id": "f-upload-q29",
    "prompt": "Décrivez le parcours sûr d’un justificatif, de l’envoi au téléchargement.",
    "skills": [
      "f-upload-store",
      "f-upload-serve"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "f-upload-q30",
    "prompt": "Un développeur dit : « on vérifie l’extension, c’est bon ». Répondez.",
    "skills": [
      "f-upload-validate",
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "f-upload-q31",
    "prompt": "Comment tester le contrôle d’accès d’un dépôt sur votre application ?",
    "skills": [
      "f-upload-risk",
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Lire le fichier d’un compte avec un autre"
      },
      {
        "id": "b",
        "text": "Vider le cache du navigateur utilisé"
      },
      {
        "id": "c",
        "text": "Changer la langue de l’interface web"
      },
      {
        "id": "d",
        "text": "Envoyer deux fois le même fichier"
      }
    ]
  },
  {
    "id": "f-upload-q32",
    "prompt": "Décoder une image aux dimensions démesurées peut épuiser la mémoire du serveur.",
    "skills": [
      "f-upload-validate",
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q33",
    "prompt": "Rendre un dossier de dépôt exécutable simplifie la sécurité.",
    "skills": [
      "f-upload-store",
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q34",
    "prompt": "Sur quelles applications essayer des fichiers de test hostiles ?",
    "skills": [
      "f-upload-risk"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les sites sans formulaire de contact"
      },
      {
        "id": "b",
        "text": "N’importe quel site public accessible"
      },
      {
        "id": "c",
        "text": "Celles des concurrents directs seulement"
      },
      {
        "id": "d",
        "text": "Les vôtres ou avec autorisation écrite"
      }
    ]
  },
  {
    "id": "f-upload-q35",
    "prompt": "Un fichier commence comme une image mais contient ensuite du code. Quelle défense est la plus robuste ?",
    "skills": [
      "f-upload-validate",
      "f-upload-store"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Demander à l’expéditeur de confirmer"
      },
      {
        "id": "b",
        "text": "Regarder uniquement l’extension finale"
      },
      {
        "id": "c",
        "text": "Réencoder et stocker sans exécution"
      },
      {
        "id": "d",
        "text": "Vérifier seulement les premiers octets"
      }
    ]
  },
  {
    "id": "f-upload-q36",
    "prompt": "Pourquoi rejouer les tests de dépôt après un changement de serveur ?",
    "skills": [
      "f-upload-limit",
      "f-upload-risk"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les utilisateurs perdent leur mot de passe"
      },
      {
        "id": "b",
        "text": "Le format des images devient obsolète"
      },
      {
        "id": "c",
        "text": "Les fichiers changent d’extension tout seuls"
      },
      {
        "id": "d",
        "text": "Une règle peut avoir rendu le dossier exécutable"
      }
    ]
  },
  {
    "id": "f-upload-q37",
    "prompt": "La bibliothèque qui décode les images doit être tenue à jour.",
    "skills": [
      "f-upload-limit",
      "f-upload-validate"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "f-upload-q38",
    "prompt": "Un fichier illicite est signalé. Que faut-il avoir prévu ?",
    "skills": [
      "f-upload-serve",
      "f-upload-limit"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un retrait rapide, caches compris"
      },
      {
        "id": "b",
        "text": "Une attente jusqu’au prochain audit"
      },
      {
        "id": "c",
        "text": "Un simple renommage du fichier"
      },
      {
        "id": "d",
        "text": "Une suppression de tous les comptes"
      }
    ]
  },
  {
    "id": "f-upload-q39",
    "prompt": "Que peuvent signaler des refus répétés sur la même extension ?",
    "skills": [
      "f-upload-risk",
      "f-upload-limit"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une amélioration de la vitesse du site"
      },
      {
        "id": "b",
        "text": "Un essai d’abus ou un besoin mal compris"
      },
      {
        "id": "c",
        "text": "Une panne certaine du disque du serveur"
      },
      {
        "id": "d",
        "text": "La fin de validité du nom de domaine"
      }
    ]
  },
  {
    "id": "f-upload-q40",
    "prompt": "Quelle valeur de Content-Disposition demande d’enregistrer le fichier ? (un mot)",
    "skills": [
      "f-upload-serve"
    ],
    "difficulty": 2,
    "type": "short"
  }
];
