// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "mob-q1",
    "prompt": "À quoi sert le bac à sable d’une application ?",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À vérifier l’honnêteté de son éditeur"
      },
      {
        "id": "b",
        "text": "À chiffrer ses échanges avec le serveur"
      },
      {
        "id": "c",
        "text": "À la cloisonner des données des autres"
      },
      {
        "id": "d",
        "text": "À corriger les défauts de son propre code"
      }
    ]
  },
  {
    "id": "mob-q2",
    "prompt": "Que garantit la signature d’une application ?",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Que les données sont chiffrées au repos"
      },
      {
        "id": "b",
        "text": "Qu’une mise à jour vient de la même clé"
      },
      {
        "id": "c",
        "text": "Que le code ne contient aucune faille"
      },
      {
        "id": "d",
        "text": "Que l’éditeur est une entreprise réelle"
      }
    ]
  },
  {
    "id": "mob-q3",
    "prompt": "Une application publiée sur un magasin officiel est nécessairement sans danger.",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "mob-q4",
    "prompt": "La détection d’un appareil débridé peut être contournée et ne doit pas être la seule protection.",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q5",
    "prompt": "Pourquoi une bibliothèque tierce intégrée mérite-t-elle un examen ?",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle ne peut pas accéder au réseau"
      },
      {
        "id": "b",
        "text": "Elle est toujours signée par le magasin"
      },
      {
        "id": "c",
        "text": "Elle s’exécute hors du bac à sable du système"
      },
      {
        "id": "d",
        "text": "Elle hérite des permissions de l’application"
      }
    ]
  },
  {
    "id": "mob-q6",
    "prompt": "Quelles affirmations sur les permissions sont exactes ?",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les permissions remplacent l’autorisation côté serveur"
      },
      {
        "id": "b",
        "text": "Une permission accordée protège contre les failles du code"
      },
      {
        "id": "c",
        "text": "Les plus sensibles peuvent être retirées par l’utilisateur"
      },
      {
        "id": "d",
        "text": "Il faut demander seulement celles qui sont nécessaires"
      }
    ]
  },
  {
    "id": "mob-q7",
    "prompt": "Où protéger un jeton de rafraîchissement sur Android ?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Chiffré avec une clé du Keystore"
      },
      {
        "id": "b",
        "text": "Dans le presse-papiers, puis effacé"
      },
      {
        "id": "c",
        "text": "Dans le code source, sous forme de constante"
      },
      {
        "id": "d",
        "text": "Dans le stockage partagé des téléchargements"
      }
    ]
  },
  {
    "id": "mob-q8",
    "prompt": "Une clé secrète obfusquée dans l’application reste confidentielle.",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "mob-q9",
    "prompt": "Les journaux et les rapports de plantage peuvent divulguer des données sensibles.",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q10",
    "prompt": "Quel est le défaut de ce code ?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "context": {
      "lang": "kotlin",
      "code": "Log.d(\"auth\", \"token=$token\")"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La fonction de journal est trop lente ici"
      },
      {
        "id": "b",
        "text": "Le jeton est écrit en clair dans le journal"
      },
      {
        "id": "c",
        "text": "Le jeton devrait être écrit deux fois"
      },
      {
        "id": "d",
        "text": "Le nom de l’étiquette est trop court"
      }
    ]
  },
  {
    "id": "mob-q11",
    "prompt": "Quelle est la meilleure protection d’une donnée sensible inutile hors ligne ?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’encoder en base64 avant écriture"
      },
      {
        "id": "b",
        "text": "La conserver dans un fichier caché"
      },
      {
        "id": "c",
        "text": "Ne pas la conserver sur l’appareil"
      },
      {
        "id": "d",
        "text": "La découper en plusieurs préférences"
      }
    ]
  },
  {
    "id": "mob-q12",
    "prompt": "Quelles sont des copies involontaires à vérifier ?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La signature de l’application publiée"
      },
      {
        "id": "b",
        "text": "Le cache de saisie du clavier"
      },
      {
        "id": "c",
        "text": "La sauvegarde automatique du système"
      },
      {
        "id": "d",
        "text": "Les captures du sélecteur d’applications"
      }
    ]
  },
  {
    "id": "mob-q13",
    "prompt": "Une clé secrète a été publiée dans une version. Que faire d’abord ?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La révoquer et la remplacer"
      },
      {
        "id": "b",
        "text": "La retirer du code et publier"
      },
      {
        "id": "c",
        "text": "Renommer la variable qui la porte"
      },
      {
        "id": "d",
        "text": "Attendre que les téléphones se mettent à jour"
      }
    ]
  },
  {
    "id": "mob-q14",
    "prompt": "Que désigne l’épinglage de certificat ?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Désactiver la vérification du nom d’hôte"
      },
      {
        "id": "b",
        "text": "Copier la clé privée du serveur dans l’application"
      },
      {
        "id": "c",
        "text": "Accepter tout certificat présenté au client"
      },
      {
        "id": "d",
        "text": "N’accepter que certaines clés pour un serveur"
      }
    ]
  },
  {
    "id": "mob-q15",
    "prompt": "L’épinglage sans clé de secours peut rendre une application installée inutilisable.",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q16",
    "prompt": "Pourquoi ouvrir le navigateur du système pour se connecter à un fournisseur d’identité ?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La connexion devient possible sans réseau"
      },
      {
        "id": "b",
        "text": "Le serveur n’a plus à vérifier le code"
      },
      {
        "id": "c",
        "text": "L’application ne voit pas le mot de passe"
      },
      {
        "id": "d",
        "text": "Le jeton n’expire alors plus jamais"
      }
    ]
  },
  {
    "id": "mob-q17",
    "prompt": "Quel sigle désigne l’extension OAuth qui protège le code d’autorisation d’une application native ?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "mob-q18",
    "prompt": "Quel risque crée cette déclaration ?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "context": {
      "lang": "xml",
      "code": "<activity android:name=\".AdminExport\" android:exported=\"true\" />"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Toute application peut ouvrir cet écran"
      },
      {
        "id": "b",
        "text": "Le trafic réseau passe en clair"
      },
      {
        "id": "c",
        "text": "Seul l’administrateur peut l’ouvrir"
      },
      {
        "id": "d",
        "text": "L’écran ne pourra jamais s’afficher"
      }
    ]
  },
  {
    "id": "mob-q19",
    "prompt": "Un schéma d’URL personnalisé est réservé à une seule application et peut transporter un secret.",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q20",
    "prompt": "Qu’apporte un lien vérifié (App Links, Universal Links) ?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il chiffre le stockage local de l’application"
      },
      {
        "id": "b",
        "text": "Il lie l’application à un domaine contrôlé"
      },
      {
        "id": "c",
        "text": "Il rend inutile la validation des paramètres"
      },
      {
        "id": "d",
        "text": "Il autorise les paiements sans confirmation"
      }
    ]
  },
  {
    "id": "mob-q21",
    "prompt": "Une vue web charge un site externe et expose une fonction native de lecture de fichiers. Quel risque ?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La page distante ne peut plus s’afficher du tout"
      },
      {
        "id": "b",
        "text": "Le serveur perd la capacité de vérifier les droits"
      },
      {
        "id": "c",
        "text": "Le système révoque la signature de l’application"
      },
      {
        "id": "d",
        "text": "La page distante peut lire des fichiers de l’application"
      }
    ]
  },
  {
    "id": "mob-q22",
    "prompt": "Une application calcule le prix final et le serveur l’accepte tel quel. Quel défaut ?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un certificat serveur mal configuré"
      },
      {
        "id": "b",
        "text": "Une décision métier confiée au client"
      },
      {
        "id": "c",
        "text": "Une permission de caméra excessive"
      },
      {
        "id": "d",
        "text": "Un cache de clavier non désactivé"
      }
    ]
  },
  {
    "id": "mob-q23",
    "prompt": "Accepter tous les certificats pour les tests est sans conséquence si la version est publiée ainsi.",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "mob-q24",
    "prompt": "Quel référentiel organise les exigences de sécurité des applications mobiles ?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "CIS Controls"
      },
      {
        "id": "b",
        "text": "IEC 62443"
      },
      {
        "id": "c",
        "text": "PCI PTS HSM"
      },
      {
        "id": "d",
        "text": "OWASP MASVS"
      }
    ]
  },
  {
    "id": "mob-q25",
    "prompt": "Quel fichier déclare les composants et permissions d’une application Android ?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Info.plist"
      },
      {
        "id": "b",
        "text": "package-lock.json"
      },
      {
        "id": "c",
        "text": "AndroidManifest.xml"
      },
      {
        "id": "d",
        "text": "robots.txt"
      }
    ]
  },
  {
    "id": "mob-q26",
    "prompt": "Quel attribut Android, laissé à `true`, permet de déboguer la version publiée ?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "mob-q27",
    "prompt": "Que doit contenir un constat de revue exploitable ?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "L’impact et la condition d’exploitation"
      },
      {
        "id": "b",
        "text": "La correction proposée"
      },
      {
        "id": "c",
        "text": "Le nom du développeur fautif"
      },
      {
        "id": "d",
        "text": "La preuve observée et la version concernée"
      }
    ]
  },
  {
    "id": "mob-q28",
    "prompt": "Une revue doit porter sur la configuration de la version distribuée, pas seulement sur le code source.",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q29",
    "prompt": "Comment décideriez-vous du niveau d’exigence d’une application ?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "mob-q30",
    "prompt": "Un téléphone professionnel est perdu. Qu’examinez-vous côté application interne ?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "mob-q31",
    "prompt": "Quel constat est le plus facile à exploiter depuis une autre application installée ?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un composant sensible exporté sans permission"
      },
      {
        "id": "b",
        "text": "Un fichier privé non chiffré de l’application"
      },
      {
        "id": "c",
        "text": "Un commentaire oublié dans le code source"
      },
      {
        "id": "d",
        "text": "Une version ancienne d’une icône de l’interface"
      }
    ]
  },
  {
    "id": "mob-q32",
    "prompt": "Que prouve au serveur une empreinte digitale validée localement, sans lien cryptographique ?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’identité civile de la personne devant l’écran"
      },
      {
        "id": "b",
        "text": "Rien : le serveur ne peut pas le vérifier"
      },
      {
        "id": "c",
        "text": "Que l’appareil n’a jamais été compromis"
      },
      {
        "id": "d",
        "text": "Que le réseau utilisé est digne de confiance"
      }
    ]
  },
  {
    "id": "mob-q33",
    "prompt": "Que doit provoquer une déconnexion bien conçue ?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Effacer seulement l’écran affiché"
      },
      {
        "id": "b",
        "text": "Conserver le jeton pour la prochaine fois"
      },
      {
        "id": "c",
        "text": "Invalider le jeton côté serveur aussi"
      },
      {
        "id": "d",
        "text": "Changer l’icône de l’application"
      }
    ]
  },
  {
    "id": "mob-q34",
    "prompt": "Quel mécanisme Apple garde de petits secrets d’une application ?",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le fichier Info.plist"
      },
      {
        "id": "b",
        "text": "Le presse-papiers universel"
      },
      {
        "id": "c",
        "text": "Le dossier des téléchargements"
      },
      {
        "id": "d",
        "text": "Le trousseau (Keychain)"
      }
    ]
  },
  {
    "id": "mob-q35",
    "prompt": "Pourquoi prévoir côté serveur une version minimale acceptée ?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour écarter les versions aux défauts connus"
      },
      {
        "id": "b",
        "text": "Pour chiffrer la base de données locale"
      },
      {
        "id": "c",
        "text": "Pour obliger à changer de téléphone"
      },
      {
        "id": "d",
        "text": "Pour supprimer le besoin d’authentification"
      }
    ]
  },
  {
    "id": "mob-q36",
    "prompt": "Le chiffrement de l’appareil protège une application ouverte et compromise.",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mob-q37",
    "prompt": "Avec quoi observer une application pendant une revue ?",
    "skills": [
      "mob-revue"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une application copiée sans autorisation"
      },
      {
        "id": "b",
        "text": "Le téléphone personnel d’un client réel"
      },
      {
        "id": "c",
        "text": "Un appareil de test et des comptes fictifs"
      },
      {
        "id": "d",
        "text": "Les comptes de production des utilisateurs"
      }
    ]
  },
  {
    "id": "mob-q38",
    "prompt": "Comment protéger un fournisseur de contenu qui n’a pas à servir d’autres applications ?",
    "skills": [
      "mob-echanges"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Chiffrer seulement son autorité"
      },
      {
        "id": "b",
        "text": "Lui donner un nom long et complexe"
      },
      {
        "id": "c",
        "text": "Le placer dans une vue web"
      },
      {
        "id": "d",
        "text": "Le déclarer non exporté"
      }
    ]
  },
  {
    "id": "mob-q39",
    "prompt": "Quel risque crée `android:allowBackup` activé avec des données sensibles ?",
    "skills": [
      "mob-donnees"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un composant exporté automatiquement"
      },
      {
        "id": "b",
        "text": "Des données copiées hors de l’appareil"
      },
      {
        "id": "c",
        "text": "Un certificat serveur accepté à tort"
      },
      {
        "id": "d",
        "text": "Une permission accordée sans demande"
      }
    ]
  },
  {
    "id": "mob-q40",
    "prompt": "Installer une application hors magasin officiel a pour principal effet :",
    "skills": [
      "mob-modele"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "De supprimer un filtre de contrôle"
      },
      {
        "id": "b",
        "text": "De rendre la signature inutile"
      },
      {
        "id": "c",
        "text": "De désactiver le bac à sable"
      },
      {
        "id": "d",
        "text": "D’effacer les données du téléphone"
      }
    ]
  }
];
