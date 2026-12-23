// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "d-ps-q1",
    "prompt": "Que transmet le pipeline de PowerShell ?",
    "skills": [
      "d-ps-pipeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Des images de l’écran courant"
      },
      {
        "id": "b",
        "text": "Uniquement des lignes de texte brut à découper"
      },
      {
        "id": "c",
        "text": "Des objets avec leurs propriétés"
      },
      {
        "id": "d",
        "text": "Des fichiers copiés sur disque"
      }
    ]
  },
  {
    "id": "d-ps-q2",
    "prompt": "Quelle commande montre les propriétés d’un objet ?",
    "skills": [
      "d-ps-pipeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Get-Location"
      },
      {
        "id": "b",
        "text": "Get-History"
      },
      {
        "id": "c",
        "text": "Get-Command"
      },
      {
        "id": "d",
        "text": "Get-Member"
      }
    ]
  },
  {
    "id": "d-ps-q3",
    "prompt": "Quelle expression ne garde que les services démarrés ?",
    "skills": [
      "d-ps-pipeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Where-Object Status -eq 'Running'"
      },
      {
        "id": "b",
        "text": "Select-Object -First Running"
      },
      {
        "id": "c",
        "text": "Sort-Object Status -Descending"
      },
      {
        "id": "d",
        "text": "Get-Member -Name Running -All"
      }
    ]
  },
  {
    "id": "d-ps-q4",
    "prompt": "Les cmdlets suivent généralement la forme verbe-nom.",
    "skills": [
      "d-ps-pipeline"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q5",
    "prompt": "Quelle commande affiche l’aide d’une autre commande ?",
    "skills": [
      "d-ps-pipeline"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "d-ps-q6",
    "prompt": "Pourquoi utiliser -FilterHashtable avec Get-WinEvent ?",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il évite les droits nécessaires"
      },
      {
        "id": "b",
        "text": "Le filtrage se fait à la source, plus vite"
      },
      {
        "id": "c",
        "text": "Il active l’audit manquant"
      },
      {
        "id": "d",
        "text": "Il efface les événements qui viennent d’être lus"
      }
    ]
  },
  {
    "id": "d-ps-q7",
    "prompt": "À quoi sert un état de référence ?",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Restaurer les fichiers effacés par une attaque"
      },
      {
        "id": "b",
        "text": "Chiffrer les comptes locaux"
      },
      {
        "id": "c",
        "text": "Bloquer les programmes inconnus"
      },
      {
        "id": "d",
        "text": "Repérer ce qui a changé depuis un état sain"
      }
    ]
  },
  {
    "id": "d-ps-q8",
    "prompt": "Que relever lors d’un inventaire de défense ? (plusieurs réponses)",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les programmes à l’écoute"
      },
      {
        "id": "b",
        "text": "L’historique de navigation de chacun"
      },
      {
        "id": "c",
        "text": "Les tâches planifiées"
      },
      {
        "id": "d",
        "text": "Les documents personnels"
      },
      {
        "id": "e",
        "text": "Les administrateurs locaux"
      }
    ]
  },
  {
    "id": "d-ps-q9",
    "prompt": "Quelle cmdlet lit les journaux d’événements avec un filtre efficace ?",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "d-ps-q10",
    "prompt": "La lecture du journal Sécurité exige généralement des droits élevés.",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q11",
    "prompt": "La stratégie d’exécution est-elle une barrière de sécurité ?",
    "skills": [
      "d-ps-policy"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Oui, aucun script ne peut jamais franchir ce réglage"
      },
      {
        "id": "b",
        "text": "Non, elle évite surtout les exécutions par erreur"
      },
      {
        "id": "c",
        "text": "Non, elle ne fait strictement rien"
      },
      {
        "id": "d",
        "text": "Oui, elle chiffre tous les scripts"
      }
    ]
  },
  {
    "id": "d-ps-q12",
    "prompt": "Que demande la valeur RemoteSigned ?",
    "skills": [
      "d-ps-policy"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une signature pour les scripts téléchargés"
      },
      {
        "id": "b",
        "text": "Un mot de passe à chaque ligne"
      },
      {
        "id": "c",
        "text": "Une signature pour absolument aucun des scripts"
      },
      {
        "id": "d",
        "text": "L’interdiction de tout script"
      }
    ]
  },
  {
    "id": "d-ps-q13",
    "prompt": "Comment restreindre réellement ce que PowerShell peut faire sur un poste ?",
    "skills": [
      "d-ps-policy"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "En supprimant le raccourci du menu"
      },
      {
        "id": "b",
        "text": "En renommant powershell.exe"
      },
      {
        "id": "c",
        "text": "Par un contrôle d’application"
      },
      {
        "id": "d",
        "text": "Par la seule stratégie d’exécution"
      }
    ]
  },
  {
    "id": "d-ps-q14",
    "prompt": "Une signature valide prouve qu’un script est inoffensif.",
    "skills": [
      "d-ps-policy"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q15",
    "prompt": "Qu’enregistre la journalisation des blocs de script ?",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les images des fenêtres ouvertes"
      },
      {
        "id": "b",
        "text": "La liste des mises à jour"
      },
      {
        "id": "c",
        "text": "Le code réellement exécuté"
      },
      {
        "id": "d",
        "text": "Uniquement le nom des scripts lancés"
      }
    ]
  },
  {
    "id": "d-ps-q16",
    "prompt": "Pourquoi protéger les journaux PowerShell ?",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ils peuvent contenir des secrets tapés"
      },
      {
        "id": "b",
        "text": "Ils suppriment les fichiers lus"
      },
      {
        "id": "c",
        "text": "Ils sont modifiables par tous par défaut"
      },
      {
        "id": "d",
        "text": "Ils désactivent l’antivirus"
      }
    ]
  },
  {
    "id": "d-ps-q17",
    "prompt": "Pourquoi désactiver PowerShell 2.0 là où il existe ?",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il remplace le pare-feu"
      },
      {
        "id": "b",
        "text": "Il échappe aux journalisations récentes"
      },
      {
        "id": "c",
        "text": "Il empêche les mises à jour"
      },
      {
        "id": "d",
        "text": "Il est seulement beaucoup plus lent à démarrer"
      }
    ]
  },
  {
    "id": "d-ps-q18",
    "prompt": "Quels comportements méritent une vérification ? (plusieurs réponses)",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Un lancement depuis un document"
      },
      {
        "id": "b",
        "text": "Un téléchargement exécuté aussitôt"
      },
      {
        "id": "c",
        "text": "La demande d’aide d’une commande"
      },
      {
        "id": "d",
        "text": "L’affichage de la date"
      },
      {
        "id": "e",
        "text": "Une commande encodée"
      }
    ]
  },
  {
    "id": "d-ps-q19",
    "prompt": "Quel sigle désigne l’interface qui permet à l’antivirus d’examiner un script à l’exécution ?",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 3,
    "type": "short"
  },
  {
    "id": "d-ps-q20",
    "prompt": "Que fait le paramètre -WhatIf ?",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il annule la dernière commande"
      },
      {
        "id": "b",
        "text": "Il chiffre la sortie"
      },
      {
        "id": "c",
        "text": "Il demande un mot de passe avant de continuer"
      },
      {
        "id": "d",
        "text": "Il montre l’effet sans l’appliquer"
      }
    ]
  },
  {
    "id": "d-ps-q21",
    "prompt": "Où placer le mot de passe nécessaire à un script planifié ?",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Dans un coffre, jamais dans le script"
      },
      {
        "id": "b",
        "text": "En clair, tout au début du fichier du script"
      },
      {
        "id": "c",
        "text": "Dans un commentaire masqué"
      },
      {
        "id": "d",
        "text": "Dans le nom du fichier"
      }
    ]
  },
  {
    "id": "d-ps-q22",
    "prompt": "Qu’apporte JEA ?",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les droits complets pour toute l’équipe de support"
      },
      {
        "id": "b",
        "text": "Une liste de commandes permises à un rôle"
      },
      {
        "id": "c",
        "text": "La suppression des journaux ensuite"
      },
      {
        "id": "d",
        "text": "Un antivirus supplémentaire"
      }
    ]
  },
  {
    "id": "d-ps-q23",
    "prompt": "Exécuter d’un seul trait un script téléchargé est une bonne pratique.",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q24",
    "prompt": "Pourquoi protéger le dossier d’un inventaire exporté ?",
    "skills": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il bloque les mises à jour"
      },
      {
        "id": "b",
        "text": "Il contient toujours le code source"
      },
      {
        "id": "c",
        "text": "Il modifie les services qui figurent dans la liste"
      },
      {
        "id": "d",
        "text": "Il décrit ce qu’un attaquant voudrait savoir"
      }
    ]
  },
  {
    "id": "d-ps-q25",
    "prompt": "Quelle cmdlet exécute une commande sur plusieurs machines distantes ?",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Start-Process -Wait"
      },
      {
        "id": "b",
        "text": "Invoke-Item"
      },
      {
        "id": "c",
        "text": "Invoke-Command"
      },
      {
        "id": "d",
        "text": "Get-Item"
      }
    ]
  },
  {
    "id": "d-ps-q26",
    "prompt": "La gestion à distance doit être limitée aux postes d’administration et journalisée.",
    "skills": [
      "d-ps-safe",
      "d-ps-logging"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q27",
    "prompt": "On vous demande de « bloquer PowerShell ». Que répondez-vous ?",
    "skills": [
      "d-ps-logging",
      "d-ps-policy"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "d-ps-q28",
    "prompt": "Concevez un script qui désactive des comptes inactifs sans provoquer d’accident.",
    "skills": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "d-ps-q29",
    "prompt": "Que fait « Sort-Object CPU -Descending | Select-Object -First 5 » ?",
    "skills": [
      "d-ps-pipeline",
      "d-ps-inventory"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Garde les cinq processus les plus consommateurs"
      },
      {
        "id": "b",
        "text": "Crée cinq nouveaux processus"
      },
      {
        "id": "c",
        "text": "Arrête les cinq premiers processus de la liste affichée"
      },
      {
        "id": "d",
        "text": "Supprime les processus inactifs"
      }
    ]
  },
  {
    "id": "d-ps-q30",
    "prompt": "Une commande encodée reste invisible même avec la journalisation des blocs de script.",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q31",
    "prompt": "Vous trouvez un script non signé envoyé par courriel. Que faites-vous ?",
    "skills": [
      "d-ps-policy",
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Passer la stratégie à Bypass afin de pouvoir l’essayer"
      },
      {
        "id": "b",
        "text": "L’exécuter en administrateur pour voir ce qu’il fait"
      },
      {
        "id": "c",
        "text": "Ne pas l’exécuter, le signaler et l’examiner isolément"
      },
      {
        "id": "d",
        "text": "Le transférer à toute l’équipe pour avis"
      }
    ]
  },
  {
    "id": "d-ps-q32",
    "prompt": "Une requête sur le journal ne renvoie rien. Quelle conclusion est prudente ?",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le poste est définitivement sain"
      },
      {
        "id": "b",
        "text": "Vérifier droits, audit et taille du journal"
      },
      {
        "id": "c",
        "text": "La commande a effacé les traces"
      },
      {
        "id": "d",
        "text": "Aucun événement de ce type n’a jamais eu lieu"
      }
    ]
  },
  {
    "id": "d-ps-q33",
    "prompt": "Des horloges désynchronisées peuvent fausser l’ordre d’une chronologie.",
    "skills": [
      "d-ps-inventory"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q34",
    "prompt": "Avant de désactiver un compte suspect pendant une enquête, que faire ?",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Prévenir le compte par message"
      },
      {
        "id": "b",
        "text": "Le supprimer aussitôt sans rien noter"
      },
      {
        "id": "c",
        "text": "Effacer le journal Sécurité"
      },
      {
        "id": "d",
        "text": "Relever les éléments et faire valider"
      }
    ]
  },
  {
    "id": "d-ps-q35",
    "prompt": "À quoi sert un registre des changements face à un service inconnu ?",
    "skills": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Chiffrer le programme du service"
      },
      {
        "id": "b",
        "text": "Remplacer les journaux du système"
      },
      {
        "id": "c",
        "text": "Dire si son ajout était prévu et par qui"
      },
      {
        "id": "d",
        "text": "Arrêter le service automatiquement"
      }
    ]
  },
  {
    "id": "d-ps-q36",
    "prompt": "Envoyer les journaux vers un serveur central aide à les préserver.",
    "skills": [
      "d-ps-logging"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "d-ps-q37",
    "prompt": "Pourquoi versionner les scripts d’enquête dans un dépôt ?",
    "skills": [
      "d-ps-pipeline",
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Masquer leur contenu au reste de l’équipe"
      },
      {
        "id": "b",
        "text": "Savoir quelle version a produit un relevé"
      },
      {
        "id": "c",
        "text": "Éviter toute relecture par un collègue"
      },
      {
        "id": "d",
        "text": "Les exécuter sans aucun droit particulier"
      }
    ]
  },
  {
    "id": "d-ps-q38",
    "prompt": "Quel mode de langage un contrôle d’application peut-il imposer à PowerShell ? (un adjectif)",
    "skills": [
      "d-ps-policy"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "d-ps-q39",
    "prompt": "La transcription est active mais son dossier est modifiable par tous. Quel problème ?",
    "skills": [
      "d-ps-logging",
      "d-ps-safe"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les traces peuvent être lues ou altérées"
      },
      {
        "id": "b",
        "text": "Les scripts ne peuvent plus démarrer"
      },
      {
        "id": "c",
        "text": "La signature devient obligatoire"
      },
      {
        "id": "d",
        "text": "La transcription devient plus rapide"
      }
    ]
  },
  {
    "id": "d-ps-q40",
    "prompt": "Quelles précautions pour un script qui modifie des machines ? (plusieurs réponses)",
    "skills": [
      "d-ps-safe"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Un mot de passe écrit dedans"
      },
      {
        "id": "b",
        "text": "Un essai sur une machine de test"
      },
      {
        "id": "c",
        "text": "Une simulation préalable"
      },
      {
        "id": "d",
        "text": "Une relecture par un collègue"
      },
      {
        "id": "e",
        "text": "Des erreurs toujours masquées"
      }
    ]
  }
];
