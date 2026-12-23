// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "c-stor-q1",
    "prompt": "Quelle commande affiche les disques, leurs partitions, les systèmes de fichiers et leurs UUID ?",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`du -sh /`"
      },
      {
        "id": "b",
        "text": "`lsblk -f`"
      },
      {
        "id": "c",
        "text": "`ps aux`"
      },
      {
        "id": "d",
        "text": "`free -h`"
      }
    ]
  },
  {
    "id": "c-stor-q2",
    "prompt": "Pourquoi désigner un montage par UUID plutôt que par `/dev/sdb1` dans `/etc/fstab` ?",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nom `/dev/sdX` peut changer selon l’ordre de détection"
      },
      {
        "id": "b",
        "text": "Le montage par UUID accélère nettement les lectures du disque"
      },
      {
        "id": "c",
        "text": "L’UUID chiffre automatiquement tout le contenu écrit sur la partition"
      },
      {
        "id": "d",
        "text": "Les noms `/dev` sont interdits par la norme des systèmes ext4"
      }
    ]
  },
  {
    "id": "c-stor-q3",
    "prompt": "Quelle option de montage fait ignorer les bits SUID et SGID ?",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "`noexec`"
      },
      {
        "id": "b",
        "text": "`noatime`"
      },
      {
        "id": "c",
        "text": "`nodev`"
      },
      {
        "id": "d",
        "text": "`nosuid`"
      }
    ]
  },
  {
    "id": "c-stor-q4",
    "prompt": "Monter `/tmp` avec `noexec` empêche totalement d’exécuter un script qui s’y trouve.",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q5",
    "prompt": "Après avoir modifié `/etc/fstab`, que faire avant de redémarrer ?",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Désactiver le démarrage sécurisé dans les réglages du micrologiciel"
      },
      {
        "id": "b",
        "text": "Supprimer le fichier pour que le système le recrée"
      },
      {
        "id": "c",
        "text": "Lancer `mount -a` et corriger toute erreur signalée"
      },
      {
        "id": "d",
        "text": "Formater de nouveau les partitions concernées"
      }
    ]
  },
  {
    "id": "c-stor-q6",
    "prompt": "Quel fichier décrit les montages permanents d’un système Linux ? (chemin complet)",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "c-stor-q7",
    "prompt": "`df` indique 100 % sur `/var` mais `du` ne trouve que 40 % de fichiers. Quelle cause est la plus probable ?",
    "skills": [
      "c-stor-mount"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le noyau compte deux fois chaque fichier journal"
      },
      {
        "id": "b",
        "text": "L’option `nodev` réserve la moitié de l’espace"
      },
      {
        "id": "c",
        "text": "Un processus garde ouvert un gros fichier déjà supprimé"
      },
      {
        "id": "d",
        "text": "La partition a été chiffrée à chaud pendant que le service l’utilisait"
      }
    ]
  },
  {
    "id": "c-stor-q8",
    "prompt": "Contre quel scénario le chiffrement LUKS protège-t-il le mieux ?",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le vol d’un ordinateur ou d’un disque éteint"
      },
      {
        "id": "b",
        "text": "La suppression d’un fichier par son propriétaire"
      },
      {
        "id": "c",
        "text": "Un rançongiciel exécuté sur le système ouvert"
      },
      {
        "id": "d",
        "text": "La panne matérielle du disque qui porte le volume"
      }
    ]
  },
  {
    "id": "c-stor-q9",
    "prompt": "Quelle est la conséquence d’un en-tête LUKS détruit sans sauvegarde ?",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La phrase de passe suffit à reconstruire l’en-tête"
      },
      {
        "id": "b",
        "text": "Les données deviennent irrécupérables"
      },
      {
        "id": "c",
        "text": "Seul le dernier fichier écrit est perdu"
      },
      {
        "id": "d",
        "text": "Le volume repasse automatiquement en clair"
      }
    ]
  },
  {
    "id": "c-stor-q10",
    "prompt": "Un volume LUKS peut accepter plusieurs phrases de passe distinctes.",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q11",
    "prompt": "Quelles précautions concernent la sauvegarde d’un en-tête LUKS ? (plusieurs réponses)",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La régénérer à chaque fichier ajouté au volume"
      },
      {
        "id": "b",
        "text": "La publier avec la documentation du serveur"
      },
      {
        "id": "c",
        "text": "La conserver ailleurs que sur le volume concerné"
      },
      {
        "id": "d",
        "text": "La protéger comme un élément secret"
      }
    ]
  },
  {
    "id": "c-stor-q12",
    "prompt": "Quel outil en ligne de commande permet de créer et d’ouvrir un volume LUKS ?",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "c-stor-q13",
    "prompt": "Que se passe-t-il avec `cryptsetup luksFormat` sur une partition contenant des données ?",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les fichiers sont chiffrés en conservant leur contenu"
      },
      {
        "id": "b",
        "text": "La commande refuse toute partition non vide"
      },
      {
        "id": "c",
        "text": "Une copie de secours en clair est placée dans le dossier `/root`"
      },
      {
        "id": "d",
        "text": "Les données existantes ne sont plus accessibles"
      }
    ]
  },
  {
    "id": "c-stor-q14",
    "prompt": "Dans LVM, à partir de quoi découpe-t-on un volume logique ?",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "D’un autre volume logique"
      },
      {
        "id": "b",
        "text": "D’un groupe de volumes"
      },
      {
        "id": "c",
        "text": "D’un point de montage"
      },
      {
        "id": "d",
        "text": "D’une table de processus"
      }
    ]
  },
  {
    "id": "c-stor-q15",
    "prompt": "Que fait l’option `-r` de `lvextend` ?",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle redémarre la machine une fois l’extension terminée"
      },
      {
        "id": "b",
        "text": "Elle réduit les autres volumes du même groupe"
      },
      {
        "id": "c",
        "text": "Elle redimensionne aussi le système de fichiers"
      },
      {
        "id": "d",
        "text": "Elle réplique le volume sur un second serveur"
      }
    ]
  },
  {
    "id": "c-stor-q16",
    "prompt": "Un instantané LVM stocké sur le même disque suffit à survivre à la panne de ce disque.",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q17",
    "prompt": "Qu’arrive-t-il à un instantané LVM classique dont l’espace réservé est entièrement consommé ?",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il devient invalide et ne peut plus être utilisé"
      },
      {
        "id": "b",
        "text": "Il bloque définitivement le volume d’origine"
      },
      {
        "id": "c",
        "text": "Il s’étend sans limite dans le disque système"
      },
      {
        "id": "d",
        "text": "Il se transforme en sauvegarde complète autonome"
      }
    ]
  },
  {
    "id": "c-stor-q18",
    "prompt": "On veut copier une base de données active à partir d’un instantané. Quelle précaution assure une copie cohérente ?",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Chiffrer l’instantané avant de l’avoir créé"
      },
      {
        "id": "b",
        "text": "Remonter d’abord le volume d’origine avec l’option `noexec` activée"
      },
      {
        "id": "c",
        "text": "Créer l’instantané pendant le pic d’écritures"
      },
      {
        "id": "d",
        "text": "Mettre la base en mode sauvegarde ou utiliser son export"
      }
    ]
  },
  {
    "id": "c-stor-q19",
    "prompt": "Quels éléments appartiennent au modèle LVM ? (plusieurs réponses)",
    "skills": [
      "c-stor-lvm"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Table de routage"
      },
      {
        "id": "b",
        "text": "Volume physique"
      },
      {
        "id": "c",
        "text": "Emplacement de clé"
      },
      {
        "id": "d",
        "text": "Volume logique"
      },
      {
        "id": "e",
        "text": "Groupe de volumes"
      }
    ]
  },
  {
    "id": "c-stor-q20",
    "prompt": "Dans une stratégie de sauvegarde, à quoi correspond le RPO ?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le prix annuel du stockage des copies"
      },
      {
        "id": "b",
        "text": "Le nombre de disques nécessaires au serveur"
      },
      {
        "id": "c",
        "text": "La perte de données maximale acceptable"
      },
      {
        "id": "d",
        "text": "La durée maximale d’interruption du service"
      }
    ]
  },
  {
    "id": "c-stor-q21",
    "prompt": "Une entreprise sauvegarde chaque nuit à 2 h. La panne survient à 17 h. Quel RPO respecte encore cette organisation ?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "24 heures"
      },
      {
        "id": "b",
        "text": "1 heure"
      },
      {
        "id": "c",
        "text": "4 heures"
      },
      {
        "id": "d",
        "text": "8 heures"
      }
    ]
  },
  {
    "id": "c-stor-q22",
    "prompt": "Que demande la règle 3-2-1 ?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Trois mots de passe, deux facteurs, un coffre"
      },
      {
        "id": "b",
        "text": "Trois exemplaires, deux supports, un hors site"
      },
      {
        "id": "c",
        "text": "Trois sites, deux équipes, un fournisseur"
      },
      {
        "id": "d",
        "text": "Trois disques, deux serveurs, un pare-feu"
      }
    ]
  },
  {
    "id": "c-stor-q23",
    "prompt": "Quelle mesure protège le mieux les copies contre un rançongiciel ayant pris le contrôle du serveur ?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un partage réseau distant monté en permanence avec droit d’écriture"
      },
      {
        "id": "b",
        "text": "Une copie sur un second dossier du même volume"
      },
      {
        "id": "c",
        "text": "Un miroir RAID entre deux disques de la machine"
      },
      {
        "id": "d",
        "text": "Une copie que ce serveur ne peut ni modifier ni effacer"
      }
    ]
  },
  {
    "id": "c-stor-q24",
    "prompt": "Un miroir RAID protège contre la suppression accidentelle d’un fichier.",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q25",
    "prompt": "Pour restaurer une chaîne incrémentale, de quoi a-t-on besoin ?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "De la complète et de chaque incrément dans l’ordre"
      },
      {
        "id": "b",
        "text": "De la complète et d’un incrément au choix"
      },
      {
        "id": "c",
        "text": "Uniquement de la première sauvegarde complète"
      },
      {
        "id": "d",
        "text": "Seulement du dernier incrément disponible"
      }
    ]
  },
  {
    "id": "c-stor-q26",
    "prompt": "Quel est le principal avantage d’une sauvegarde différentielle à la restauration ?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle occupe dans tous les cas moins d’espace qu’une sauvegarde incrémentale"
      },
      {
        "id": "b",
        "text": "Elle vérifie automatiquement l’intégrité des fichiers"
      },
      {
        "id": "c",
        "text": "Deux jeux suffisent : la complète et la dernière différentielle"
      },
      {
        "id": "d",
        "text": "Elle rend la sauvegarde complète initiale inutile"
      }
    ]
  },
  {
    "id": "c-stor-q27",
    "prompt": "Pourquoi préférer que le serveur de sauvegarde « tire » les données ?",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le transfert devient toujours deux fois plus rapide"
      },
      {
        "id": "b",
        "text": "Le serveur source n’a aucun droit sur les copies"
      },
      {
        "id": "c",
        "text": "Le chiffrement des données devient inutile"
      },
      {
        "id": "d",
        "text": "Les essais de restauration peuvent être supprimés"
      }
    ]
  },
  {
    "id": "c-stor-q28",
    "prompt": "Quelles informations métier faut-il obtenir avant de choisir une stratégie ? (plusieurs réponses)",
    "skills": [
      "c-stor-backup"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La marque et le modèle des disques"
      },
      {
        "id": "b",
        "text": "Le délai de reprise attendu"
      },
      {
        "id": "c",
        "text": "La perte de données tolérable"
      },
      {
        "id": "d",
        "text": "La version du navigateur des utilisateurs"
      }
    ]
  },
  {
    "id": "c-stor-q29",
    "prompt": "Comment prouver qu’une sauvegarde est exploitable ?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "En comparant sa taille à celle de la veille"
      },
      {
        "id": "b",
        "text": "En vérifiant que le fichier existe sur le disque"
      },
      {
        "id": "c",
        "text": "En lisant le message de fin de la tâche planifiée"
      },
      {
        "id": "d",
        "text": "En la restaurant et en contrôlant le résultat"
      }
    ]
  },
  {
    "id": "c-stor-q30",
    "prompt": "Où effectuer un essai de restauration ?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sur le poste personnel d’un utilisateur"
      },
      {
        "id": "b",
        "text": "Sur le disque de sauvegarde lui-même"
      },
      {
        "id": "c",
        "text": "Dans un environnement isolé de la production"
      },
      {
        "id": "d",
        "text": "Directement par-dessus les données en service"
      }
    ]
  },
  {
    "id": "c-stor-q31",
    "prompt": "Une empreinte SHA-256 correcte prouve-t-elle que la sauvegarde est complète ?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Non : elle montre seulement que l’archive n’a pas changé"
      },
      {
        "id": "b",
        "text": "Non : une empreinte ne détecte jamais de corruption"
      },
      {
        "id": "c",
        "text": "Oui : elle remplace l’essai de restauration"
      },
      {
        "id": "d",
        "text": "Oui : elle garantit la présence de toutes les données"
      }
    ]
  },
  {
    "id": "c-stor-q32",
    "prompt": "Alerter sur l’absence de sauvegarde récente complète utilement l’alerte en cas d’échec.",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q33",
    "prompt": "Si un attaquant peut réécrire l’archive et le fichier d’empreinte, le contrôle SHA-256 reste fiable.",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "c-stor-q34",
    "prompt": "Un essai montre que la restauration prend 30 heures pour un RTO de 8 heures. Que faire ?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Réduire le nombre de copies conservées"
      },
      {
        "id": "b",
        "text": "Noter 8 heures dans le rapport pour rester conforme à l’objectif"
      },
      {
        "id": "c",
        "text": "Supprimer les essais qui révèlent cet écart"
      },
      {
        "id": "d",
        "text": "Revoir la méthode ou faire réviser l’objectif par le métier"
      }
    ]
  },
  {
    "id": "c-stor-q35",
    "prompt": "Que doit contenir une fiche de restauration ? (plusieurs réponses)",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les étapes à exécuter et les clés nécessaires"
      },
      {
        "id": "b",
        "text": "Les données couvertes et les exclusions"
      },
      {
        "id": "c",
        "text": "L’historique de navigation de l’équipe"
      },
      {
        "id": "d",
        "text": "La date et le résultat du dernier essai"
      },
      {
        "id": "e",
        "text": "Le mot de passe administrateur écrit en clair"
      }
    ]
  },
  {
    "id": "c-stor-q36",
    "prompt": "Quel sigle désigne le délai maximal acceptable de remise en service ?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "c-stor-q37",
    "prompt": "Un disque de données est ajouté et le serveur ne démarre plus normalement. Que vérifier en premier ?",
    "skills": [
      "c-stor-mount",
      "c-stor-backup"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La version du protocole utilisée par le service SSH"
      },
      {
        "id": "b",
        "text": "Les entrées de `/etc/fstab` désignées par un nom `/dev`"
      },
      {
        "id": "c",
        "text": "La quantité de mémoire vive installée sur la carte mère"
      },
      {
        "id": "d",
        "text": "Le contenu des journaux du serveur web applicatif"
      }
    ]
  },
  {
    "id": "c-stor-q38",
    "prompt": "Un collègue affirme : « Nous avons des instantanés toutes les heures, les sauvegardes sont inutiles. » Répondez en argumentant.",
    "skills": [
      "c-stor-restore",
      "c-stor-backup"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "c-stor-q39",
    "prompt": "Expliquez à un responsable pourquoi « le disque est chiffré » ne suffit pas à protéger un serveur allumé.",
    "skills": [
      "c-stor-luks"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "c-stor-q40",
    "prompt": "La sauvegarde est chiffrée. Quel risque faut-il traiter en priorité ?",
    "skills": [
      "c-stor-restore"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Perdre la clé rendrait les copies inutilisables"
      },
      {
        "id": "b",
        "text": "Le chiffrement empêcherait toute planification"
      },
      {
        "id": "c",
        "text": "Les copies deviendraient visibles sur Internet"
      },
      {
        "id": "d",
        "text": "Les fichiers restaurés resteraient en lecture seule"
      }
    ]
  }
];
