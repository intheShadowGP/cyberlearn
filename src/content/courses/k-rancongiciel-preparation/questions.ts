// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "k-ransom-q1",
    "prompt": "Que désigne la « double extorsion » ?",
    "skills": [
      "k-ransom-chain"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Bloquer les données et menacer de les publier"
      },
      {
        "id": "b",
        "text": "Demander deux fois de suite le même mot de passe"
      },
      {
        "id": "c",
        "text": "Chiffrer deux fois le même fichier"
      },
      {
        "id": "d",
        "text": "Attaquer deux entreprises à la fois"
      }
    ]
  },
  {
    "id": "k-ransom-q2",
    "prompt": "À quel moment de l’attaque a généralement lieu le chiffrement ?",
    "skills": [
      "k-ransom-chain"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Avant tout accès au réseau"
      },
      {
        "id": "b",
        "text": "À la fin, après exploration et copie"
      },
      {
        "id": "c",
        "text": "Seulement après le paiement"
      },
      {
        "id": "d",
        "text": "Dès la toute première seconde qui suit l’accès"
      }
    ]
  },
  {
    "id": "k-ransom-q3",
    "prompt": "Quels sont des accès initiaux fréquents ? (plusieurs réponses)",
    "skills": [
      "k-ransom-chain"
    ],
    "difficulty": 1,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Écran mal réglé"
      },
      {
        "id": "b",
        "text": "Hameçonnage"
      },
      {
        "id": "c",
        "text": "Service exposé non corrigé"
      },
      {
        "id": "d",
        "text": "Identifiants volés"
      },
      {
        "id": "e",
        "text": "Sauvegarde restaurée"
      }
    ]
  },
  {
    "id": "k-ransom-q4",
    "prompt": "Les petites structures ne sont jamais visées par les rançongiciels.",
    "skills": [
      "k-ransom-chain"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q5",
    "prompt": "Quelle mesure protège le mieux un accès distant contre un mot de passe volé ?",
    "skills": [
      "k-ransom-prevent"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une adresse de site plus longue"
      },
      {
        "id": "b",
        "text": "Une question secrète en plus"
      },
      {
        "id": "c",
        "text": "Un changement de port seul"
      },
      {
        "id": "d",
        "text": "L’authentification multifacteur"
      }
    ]
  },
  {
    "id": "k-ransom-q6",
    "prompt": "Que limite principalement le cloisonnement réseau ?",
    "skills": [
      "k-ransom-prevent"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’exploitation d’un mot de passe volé"
      },
      {
        "id": "b",
        "text": "L’arrivée de courriels frauduleux venus de l’extérieur"
      },
      {
        "id": "c",
        "text": "La propagation entre les machines"
      },
      {
        "id": "d",
        "text": "La création de mots de passe"
      }
    ]
  },
  {
    "id": "k-ransom-q7",
    "prompt": "Pourquoi un administrateur doit-il avoir un compte séparé pour ses courriels ?",
    "skills": [
      "k-ransom-prevent"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un piège ouvert n’obtient pas ses privilèges"
      },
      {
        "id": "b",
        "text": "Cela empêche tout message piégé d’arriver"
      },
      {
        "id": "c",
        "text": "Cela supprime le besoin de sauvegardes"
      },
      {
        "id": "d",
        "text": "Cela chiffre tous les messages"
      }
    ]
  },
  {
    "id": "k-ransom-q8",
    "prompt": "Corriger en priorité les services exposés à Internet réduit un chemin d’entrée courant.",
    "skills": [
      "k-ransom-prevent"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q9",
    "prompt": "Budget pour une seule action : accès distant sans second facteur ou fond d’écran de sensibilisation ?",
    "skills": [
      "k-ransom-prevent"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ne rien faire cette année"
      },
      {
        "id": "b",
        "text": "Changer le port de l’accès distant"
      },
      {
        "id": "c",
        "text": "Ajouter le second facteur à l’accès distant"
      },
      {
        "id": "d",
        "text": "Imposer un changement de mot de passe mensuel"
      }
    ]
  },
  {
    "id": "k-ransom-q10",
    "prompt": "Qu’est-ce qu’une sauvegarde immuable ?",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une copie réalisée une seule fois pour toute la vie"
      },
      {
        "id": "b",
        "text": "Une copie non modifiable avant échéance"
      },
      {
        "id": "c",
        "text": "Une copie sans aucun chiffrement"
      },
      {
        "id": "d",
        "text": "Une copie sur le même disque"
      }
    ]
  },
  {
    "id": "k-ransom-q11",
    "prompt": "Une sauvegarde est un partage monté en permanence sur le serveur. Quel est le risque ?",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle ne peut plus être testée"
      },
      {
        "id": "b",
        "text": "Elle change de format chaque nuit"
      },
      {
        "id": "c",
        "text": "Elle devient beaucoup trop rapide à consulter"
      },
      {
        "id": "d",
        "text": "Le rançongiciel la chiffre avec le reste"
      }
    ]
  },
  {
    "id": "k-ransom-q12",
    "prompt": "Une sauvegarde jamais restaurée peut être considérée comme fiable.",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q13",
    "prompt": "Que reconstruire en premier après une attaque généralisée ?",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les identités et le réseau"
      },
      {
        "id": "b",
        "text": "Le site vitrine avant tout"
      },
      {
        "id": "c",
        "text": "Les applications les moins utilisées"
      },
      {
        "id": "d",
        "text": "Les archives les plus anciennes"
      }
    ]
  },
  {
    "id": "k-ransom-q14",
    "prompt": "Que vérifier lors d’un essai de restauration ? (plusieurs réponses)",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La date d’achat du support"
      },
      {
        "id": "b",
        "text": "La taille des fichiers copiés"
      },
      {
        "id": "c",
        "text": "Le redémarrage des applications"
      },
      {
        "id": "d",
        "text": "L’intégrité des données"
      },
      {
        "id": "e",
        "text": "La durée nécessaire"
      }
    ]
  },
  {
    "id": "k-ransom-q15",
    "prompt": "Quel signe doit alerter avant un chiffrement ?",
    "skills": [
      "k-ransom-detect"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une réunion d’équipe"
      },
      {
        "id": "b",
        "text": "La suppression des clichés instantanés"
      },
      {
        "id": "c",
        "text": "Une impression de rapport"
      },
      {
        "id": "d",
        "text": "Une mise à jour planifiée pendant la nuit"
      }
    ]
  },
  {
    "id": "k-ransom-q16",
    "prompt": "Quels signes précurseurs surveiller ? (plusieurs réponses)",
    "skills": [
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Un volume sortant anormal"
      },
      {
        "id": "b",
        "text": "La protection des postes désactivée"
      },
      {
        "id": "c",
        "text": "De nouveaux comptes privilégiés"
      },
      {
        "id": "d",
        "text": "Une connexion aux heures de bureau"
      },
      {
        "id": "e",
        "text": "Un redémarrage après mise à jour"
      }
    ]
  },
  {
    "id": "k-ransom-q17",
    "prompt": "Un outil suspect supprimé par l’antivirus clôt définitivement l’affaire.",
    "skills": [
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q18",
    "prompt": "Comment appelle-t-on les images de volume que Windows utilise pour restaurer des fichiers ? (deux mots)",
    "skills": [
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "k-ransom-q19",
    "prompt": "Première action sur une machine en cours de chiffrement ?",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Copier ses fichiers sur le serveur"
      },
      {
        "id": "b",
        "text": "La réinstaller immédiatement depuis le début"
      },
      {
        "id": "c",
        "text": "Attendre la fin du chiffrement"
      },
      {
        "id": "d",
        "text": "L’isoler du réseau sans l’effacer"
      }
    ]
  },
  {
    "id": "k-ransom-q20",
    "prompt": "Que garantit le paiement d’une rançon ?",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’absence de nouvelle attaque"
      },
      {
        "id": "b",
        "text": "Le retour de tous les fichiers"
      },
      {
        "id": "c",
        "text": "Rien de certain"
      },
      {
        "id": "d",
        "text": "La suppression des copies volées"
      }
    ]
  },
  {
    "id": "k-ransom-q21",
    "prompt": "La messagerie interne reste un canal sûr pendant une attaque généralisée.",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q22",
    "prompt": "Après restauration, l’attaquant revient en trois jours. Cause la plus probable ?",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une sauvegarde qui était tout simplement trop récente"
      },
      {
        "id": "b",
        "text": "Secrets et point d’entrée inchangés"
      },
      {
        "id": "c",
        "text": "Trop de comptes désactivés"
      },
      {
        "id": "d",
        "text": "Cloisonnement devenu trop strict"
      }
    ]
  },
  {
    "id": "k-ransom-q23",
    "prompt": "Qui ou quoi prévoir dans le plan de crise ? (plusieurs réponses)",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Un canal de secours"
      },
      {
        "id": "b",
        "text": "Des contacts externes à jour"
      },
      {
        "id": "c",
        "text": "Les personnes qui décident"
      },
      {
        "id": "d",
        "text": "Le montant à payer décidé d’avance"
      },
      {
        "id": "e",
        "text": "La liste des futurs coupables"
      }
    ]
  },
  {
    "id": "k-ransom-q24",
    "prompt": "À quoi sert un exercice sur table ?",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Vérifier l’intégrité des sauvegardes"
      },
      {
        "id": "b",
        "text": "Chiffrer les postes par précaution"
      },
      {
        "id": "c",
        "text": "Révéler les lacunes avant une vraie crise"
      },
      {
        "id": "d",
        "text": "Remplacer définitivement toutes les sauvegardes"
      }
    ]
  },
  {
    "id": "k-ransom-q25",
    "prompt": "Décrivez une stratégie de sauvegarde qui résiste à un administrateur compromis.",
    "skills": [
      "k-ransom-backup",
      "k-ransom-respond"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "k-ransom-q26",
    "prompt": "Expliquez pourquoi détecter tôt change l’issue d’une attaque.",
    "skills": [
      "k-ransom-detect",
      "k-ransom-chain"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "k-ransom-q27",
    "prompt": "Pourquoi préserver les traces avant de tout reconstruire ?",
    "skills": [
      "k-ransom-respond",
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour éviter d’informer quiconque"
      },
      {
        "id": "b",
        "text": "Pour remplacer les sauvegardes"
      },
      {
        "id": "c",
        "text": "Pour accélérer la suite du chiffrement en cours"
      },
      {
        "id": "d",
        "text": "Pour comprendre et fermer le point d’entrée"
      }
    ]
  },
  {
    "id": "k-ransom-q28",
    "prompt": "Utiliser les mêmes comptes pour le domaine et la sauvegarde facilite la tâche d’un attaquant.",
    "skills": [
      "k-ransom-backup",
      "k-ransom-prevent"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q29",
    "prompt": "Que définit la perte de données acceptable ?",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La fréquence minimale des sauvegardes"
      },
      {
        "id": "b",
        "text": "Le délai maximal de redémarrage"
      },
      {
        "id": "c",
        "text": "Le montant de la rançon que l’on accepterait"
      },
      {
        "id": "d",
        "text": "Le nombre d’attaquants"
      }
    ]
  },
  {
    "id": "k-ransom-q30",
    "prompt": "Une fuite de données peut entraîner des obligations de notification même si les fichiers sont restaurés.",
    "skills": [
      "k-ransom-respond",
      "k-ransom-chain"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q31",
    "prompt": "Quel adjectif désigne une sauvegarde que personne ne peut modifier avant une échéance ?",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "k-ransom-q32",
    "prompt": "Pourquoi imprimer la fiche de crise ?",
    "skills": [
      "k-ransom-prevent",
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle reste lisible si tout est indisponible"
      },
      {
        "id": "b",
        "text": "Le papier chiffre de lui-même tout son contenu"
      },
      {
        "id": "c",
        "text": "Elle remplace les sauvegardes"
      },
      {
        "id": "d",
        "text": "La loi interdit les fichiers"
      }
    ]
  },
  {
    "id": "k-ransom-q33",
    "prompt": "Comment choisir quoi restaurer en premier ?",
    "skills": [
      "k-ransom-backup",
      "k-ransom-prevent"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Selon la date d’achat du serveur"
      },
      {
        "id": "b",
        "text": "Selon la seule taille des dossiers à restaurer"
      },
      {
        "id": "c",
        "text": "Selon les activités qui ne peuvent attendre"
      },
      {
        "id": "d",
        "text": "Selon l’ordre alphabétique"
      }
    ]
  },
  {
    "id": "k-ransom-q34",
    "prompt": "Un nouveau logiciel métier doit être ajouté au plan de sauvegarde.",
    "skills": [
      "k-ransom-backup"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q35",
    "prompt": "Que demander à un prestataire informatique avant un incident ?",
    "skills": [
      "k-ransom-detect",
      "k-ransom-prevent"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le mot de passe de sa messagerie"
      },
      {
        "id": "b",
        "text": "Son rôle, ses délais et ses accès protégés"
      },
      {
        "id": "c",
        "text": "La liste complète de ses autres clients"
      },
      {
        "id": "d",
        "text": "Une promesse qu’aucune attaque n’aura lieu"
      }
    ]
  },
  {
    "id": "k-ransom-q36",
    "prompt": "Comment appelle-t-on la menace de publier les données en plus de les bloquer ? (deux mots)",
    "skills": [
      "k-ransom-chain"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "k-ransom-q37",
    "prompt": "Qui doit examiner une alerte de protection désactivée à 3 heures du matin ?",
    "skills": [
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Personne avant le début de la semaine"
      },
      {
        "id": "b",
        "text": "Le premier utilisateur arrivé"
      },
      {
        "id": "c",
        "text": "L’attaquant présumé"
      },
      {
        "id": "d",
        "text": "Une astreinte prévue, sans attendre"
      }
    ]
  },
  {
    "id": "k-ransom-q38",
    "prompt": "Redémarrer au hasard toutes les machines touchées aide à comprendre l’attaque.",
    "skills": [
      "k-ransom-respond"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "k-ransom-q39",
    "prompt": "Un compte d’administrateur de domaine sert aussi à ouvrir les courriels. Quelle étape est facilitée ?",
    "skills": [
      "k-ransom-prevent",
      "k-ransom-chain"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La notification aux autorités"
      },
      {
        "id": "b",
        "text": "L’élévation de privilèges, immédiate"
      },
      {
        "id": "c",
        "text": "La détection par l’antivirus"
      },
      {
        "id": "d",
        "text": "La restauration complète des sauvegardes"
      }
    ]
  },
  {
    "id": "k-ransom-q40",
    "prompt": "Avant de restaurer, que vérifier sur la copie ?",
    "skills": [
      "k-ransom-respond",
      "k-ransom-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Qu’elle précède l’intrusion ou est nettoyée"
      },
      {
        "id": "b",
        "text": "Qu’elle a été payée récemment"
      },
      {
        "id": "c",
        "text": "Qu’elle est la plus volumineuse de toutes les copies"
      },
      {
        "id": "d",
        "text": "Qu’elle porte un nom court"
      }
    ]
  },
  {
    "id": "k-ransom-q41",
    "prompt": "Former les salariés au signalement remplace le second facteur d’authentification.",
    "skills": [
      "k-ransom-prevent",
      "k-ransom-detect"
    ],
    "difficulty": 2,
    "type": "truefalse"
  }
];
