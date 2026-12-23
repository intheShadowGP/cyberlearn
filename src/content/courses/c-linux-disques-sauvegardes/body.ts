import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "c-linux-disques-sauvegardes",
  "lesson": {
    "intro": "Un serveur perd ses données bien plus souvent par une erreur de commande, une panne de disque ou un chiffrement malveillant que par une attaque spectaculaire. Ce cours suit la donnée depuis le disque physique jusqu’à la copie de secours : comment elle est découpée, montée, chiffrée, puis surtout comment on la récupère. Une sauvegarde qui n’a jamais été restaurée n’est qu’une hypothèse.",
    "sections": [
      {
        "id": "pile",
        "title": "Du disque au dossier : la pile de stockage",
        "blocks": [
          {
            "t": "p",
            "text": "Linux empile plusieurs couches entre le matériel et vos fichiers. Le **disque** apparaît comme un périphérique bloc (`/dev/sda`, `/dev/nvme0n1`). Il est découpé en **partitions**, qui reçoivent un **système de fichiers** (ext4, XFS, Btrfs), lui-même **monté** sur un dossier de l’arborescence."
          },
          {
            "t": "def",
            "term": "Périphérique bloc",
            "text": "Périphérique lu et écrit par **blocs de taille fixe** et adressables, comme un disque ou une partition."
          },
          {
            "t": "def",
            "term": "UUID de système de fichiers",
            "text": "Identifiant écrit dans le système de fichiers. Il reste stable quand le nom `/dev/sdX` change après l’ajout d’un disque."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "lsblk -f          # disques, partitions, systèmes de fichiers, UUID\nblkid             # types et UUID\ndf -hT            # espace occupé par système de fichiers\ndu -xsh /var/*    # qui consomme la place sur ce système",
            "caption": "Commandes de lecture seule, à lancer avant toute modification"
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Vérifier la cible",
            "text": "`mkfs`, `dd` et `wipefs` ne demandent pas si vous êtes sûr. Relisez la sortie de `lsblk` et le nom du périphérique avant d’appuyer sur Entrée, surtout sur une machine à plusieurs disques."
          }
        ]
      },
      {
        "id": "montages",
        "title": "Monter avec des options prudentes",
        "blocks": [
          {
            "t": "p",
            "text": "Le fichier `/etc/fstab` décrit les montages permanents : périphérique (de préférence par UUID), point de montage, type et **options**. Trois options limitent ce qu’un fichier déposé sur la partition peut faire."
          },
          {
            "t": "table",
            "caption": "Options de restriction courantes",
            "head": [
              "Option",
              "Effet",
              "Où l’appliquer"
            ],
            "rows": [
              [
                "`noexec`",
                "Interdit d’exécuter directement un binaire",
                "`/tmp`, partitions de données"
              ],
              [
                "`nosuid`",
                "Ignore les bits SUID et SGID",
                "`/home`, `/tmp`, supports amovibles"
              ],
              [
                "`nodev`",
                "Ignore les fichiers de périphérique",
                "Tout sauf la racine et `/dev`"
              ]
            ]
          },
          {
            "t": "p",
            "text": "`noexec` n’est pas une barrière absolue : un interpréteur situé ailleurs peut toujours lire un script depuis la partition (`sh /tmp/x.sh`). C’est une gêne utile, pas un contrôle d’exécution complet."
          },
          {
            "t": "example",
            "title": "Une ligne fstab commentée",
            "blocks": [
              {
                "t": "code",
                "lang": "text",
                "code": "UUID=8c1f-EXEMPLE  /srv/data  ext4  defaults,nodev,nosuid,noexec  0  2"
              },
              {
                "t": "p",
                "text": "Après modification, testez avec `mount -a` avant de redémarrer : une ligne erronée peut bloquer le démarrage en mode de secours."
              }
            ]
          }
        ]
      },
      {
        "id": "luks",
        "title": "Chiffrer au repos avec LUKS",
        "blocks": [
          {
            "t": "p",
            "text": "**LUKS** est le format standard de chiffrement de volume sous Linux, piloté par `cryptsetup`. Les données sont chiffrées par une **clé de volume** aléatoire. Cette clé est elle-même protégée par une ou plusieurs phrases de passe, rangées dans des **emplacements de clé**."
          },
          {
            "t": "def",
            "term": "En-tête LUKS",
            "text": "Zone située au début du volume contenant les emplacements de clé. Si elle est détruite et non sauvegardée, les données sont **irrécupérables**, même avec la bonne phrase de passe."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "cryptsetup luksFormat /dev/sdb1            # efface le contenu\ncryptsetup open /dev/sdb1 coffre           # crée /dev/mapper/coffre\nmkfs.ext4 /dev/mapper/coffre\nmount /dev/mapper/coffre /srv/coffre\ncryptsetup luksHeaderBackup /dev/sdb1 --header-backup-file entete.img",
            "caption": "Création d’un volume chiffré (à essayer sur une machine de test)"
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Ce que LUKS ne protège pas",
            "text": "Le chiffrement au repos protège un disque **éteint ou volé**. Une fois le volume ouvert, tout processus ayant les droits lit les données en clair : un rançongiciel ou un attaquant connecté n’est pas arrêté."
          },
          {
            "t": "p",
            "text": "La sauvegarde de l’en-tête est sensible : avec une ancienne phrase de passe, elle permet de retrouver la clé de volume, même après révocation de cette phrase sur le disque. Conservez-la hors du serveur, avec le même soin qu’une clé."
          }
        ]
      },
      {
        "id": "lvm",
        "title": "LVM : agrandir et photographier un volume",
        "blocks": [
          {
            "t": "p",
            "text": "**LVM** ajoute une couche souple entre partitions et systèmes de fichiers. Des **volumes physiques** (PV) sont réunis en un **groupe de volumes** (VG), dans lequel on découpe des **volumes logiques** (LV) redimensionnables."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "pvs ; vgs ; lvs                        # état de chaque niveau\nlvextend -r -L +5G /dev/vg0/data       # agrandit le LV puis le système de fichiers\nlvcreate -s -L 2G -n data_snap vg0/data  # instantané"
          },
          {
            "t": "def",
            "term": "Instantané (snapshot)",
            "text": "Vue figée d’un volume à un instant donné. Il conserve les blocs modifiés ensuite ; il dépend du volume d’origine et du même matériel."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Un instantané n’est pas une sauvegarde",
            "text": "Il disparaît avec le disque, et un instantané classique devient inutilisable s’il se remplit. Il sert à obtenir une image cohérente que l’on copie **ensuite** ailleurs."
          },
          {
            "t": "p",
            "text": "Attention aussi à la cohérence applicative : une base de données en cours d’écriture photographiée telle quelle peut nécessiter une reprise. Préférez l’outil d’export de la base, ou mettez-la en mode sauvegarde avant l’instantané."
          }
        ]
      },
      {
        "id": "strategie",
        "title": "Construire une stratégie de sauvegarde",
        "blocks": [
          {
            "t": "p",
            "text": "On part de deux questions métier. Combien de données peut-on accepter de perdre ? Combien de temps peut-on rester arrêté ? Elles fixent le **RPO** et le **RTO**, et donc la fréquence des sauvegardes et la méthode de restauration."
          },
          {
            "t": "def",
            "term": "RPO",
            "text": "Perte de données maximale acceptable, exprimée en durée : un RPO de 4 heures impose au moins une sauvegarde toutes les 4 heures."
          },
          {
            "t": "def",
            "term": "RTO",
            "text": "Durée maximale acceptable pour remettre le service en état après un incident."
          },
          {
            "t": "p",
            "text": "La règle **3-2-1** reste un bon point de départ : trois exemplaires des données, sur deux supports différents, dont un hors site. Face aux rançongiciels, on ajoute une copie **hors ligne ou immuable**, que le serveur sauvegardé ne peut ni modifier ni effacer."
          },
          {
            "t": "table",
            "caption": "Types de sauvegarde",
            "head": [
              "Type",
              "Contenu",
              "Restauration"
            ],
            "rows": [
              [
                "Complète",
                "Toutes les données",
                "Un seul jeu"
              ],
              [
                "Différentielle",
                "Changements depuis la dernière complète",
                "La complète puis la dernière différentielle"
              ],
              [
                "Incrémentale",
                "Changements depuis la dernière sauvegarde",
                "La complète puis chaque incrément dans l’ordre"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Qui peut effacer ?",
            "text": "Faites **tirer** les données par le serveur de sauvegarde, ou utilisez un dépôt en ajout seul. Si le serveur sauvegardé détient un accès complet aux copies, sa compromission les emporte avec lui."
          }
        ]
      },
      {
        "id": "restauration",
        "title": "Restaurer, vérifier, documenter",
        "blocks": [
          {
            "t": "p",
            "text": "Le seul test qui compte est une restauration. Elle se fait dans un emplacement isolé, jamais par-dessus la production, et l’on compare le résultat : nombre de fichiers, empreintes, ouverture de l’application."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "tar --create --gzip --file /backup/data.tar.gz -C /srv data\nsha256sum /backup/data.tar.gz > /backup/data.tar.gz.sha256\nsha256sum --check /backup/data.tar.gz.sha256\nmkdir /tmp/essai && tar -xzf /backup/data.tar.gz -C /tmp/essai\ndiff -r /srv/data /tmp/essai/data",
            "caption": "Sauvegarde simple, contrôle d’intégrité puis restauration d’essai"
          },
          {
            "t": "p",
            "text": "Une empreinte vérifie que l’archive n’a pas été abîmée ; elle ne prouve pas que son contenu est complet. Et si un attaquant peut réécrire l’archive **et** son empreinte, le contrôle ne vaut rien : gardez les empreintes ailleurs ou signez-les."
          },
          {
            "t": "example",
            "title": "Fiche de restauration",
            "blocks": [
              {
                "t": "list",
                "ordered": true,
                "items": [
                  "Quoi : liste des données et configurations couvertes, et exclusions assumées.",
                  "Où : emplacement des copies et moyen d’y accéder si le serveur principal est perdu.",
                  "Comment : commandes pas à pas, clés nécessaires et personne qui les détient.",
                  "Preuve : date du dernier essai, durée mesurée, écarts constatés."
                ]
              }
            ]
          },
          {
            "t": "p",
            "text": "Supervisez aussi l’échec silencieux : une tâche planifiée qui ne s’exécute plus n’envoie aucune erreur. Alertez sur l’**absence** de sauvegarde récente, pas seulement sur un message d’échec."
          }
        ]
      },
      {
        "id": "objectifs",
        "title": "Traduire un besoin en objectifs : RPO, RTO et rétention",
        "blocks": [
          {
            "t": "p",
            "text": "Une stratégie de sauvegarde commence par deux questions posées au métier, avant tout choix d’outil. Combien de travail peut-on perdre ? C’est le **RPO**, qui fixe la fréquence des copies. En combien de temps le service doit-il revenir ? C’est le **RTO**, qui fixe le support, la méthode et le degré de préparation."
          },
          {
            "t": "def",
            "term": "RPO",
            "text": "perte de données maximale acceptable, exprimée en durée avant l’incident."
          },
          {
            "t": "def",
            "term": "RTO",
            "text": "délai maximal acceptable pour rétablir le service après l’incident."
          },
          {
            "t": "p",
            "text": "La **rétention** répond à une autre question : jusqu’où faut-il pouvoir remonter ? Une corruption silencieuse ou une intrusion découverte tard a pu contaminer toutes les copies récentes. On conserve donc des copies quotidiennes, puis hebdomadaires, puis mensuelles, en tenant compte du coût et des durées de conservation permises pour les données personnelles."
          },
          {
            "t": "example",
            "title": "Exemple chiffré",
            "blocks": [
              {
                "t": "p",
                "text": "Une base de 200 Go restaurée à 100 Mo/s demande environ 34 minutes de transfert, auxquelles s’ajoutent la préparation du système, le rejeu des journaux et les vérifications. Si le RTO est d’une heure, la marge est faible : seul un essai chronométré permet de l’affirmer."
              }
            ]
          }
        ]
      },
      {
        "id": "coherence",
        "title": "Obtenir des copies cohérentes",
        "blocks": [
          {
            "t": "p",
            "text": "Copier des fichiers pendant qu’une application les modifie peut produire une sauvegarde inutilisable : une base de données écrit dans plusieurs fichiers qui doivent correspondre au même instant. La solution consiste à utiliser l’outil de sauvegarde de l’application, ou à figer son état avant de prendre un instantané."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "pg_dump --format=custom --file=/srv/dumps/app.dump app     # export cohérent d'une base PostgreSQL\npg_restore --list /srv/dumps/app.dump | head               # le fichier est-il lisible ?\nsha256sum /srv/dumps/app.dump > /srv/dumps/app.dump.sha256 # empreinte à vérifier après transfert"
          },
          {
            "t": "p",
            "text": "Un instantané LVM est pris en une fraction de seconde, mais il vit sur le même disque que l’original : il facilite une copie cohérente, il n’est pas une sauvegarde. Il occupe en outre de la place à mesure que le volume d’origine change, et devient invalide s’il se remplit. Il faut le supprimer une fois la copie terminée."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Ne pas oublier la configuration",
            "text": "sans les fichiers de `/etc`, la liste des paquets, les tâches planifiées et les clés nécessaires, des données intactes peuvent rester inexploitables pendant des heures."
          },
          {"t":"p","text":"Pour les fichiers ordinaires, un outil de synchronisation avec versions conserve les états successifs, ce qui protège aussi contre une suppression découverte tardivement."},
          {"t":"p","text":"Après la copie, comparez la taille et l’empreinte, puis ouvrez réellement quelques fichiers restaurés."}
        ]
      },
      {
        "id": "cles-menaces",
        "title": "Protéger les copies contre l’attaquant et contre soi-même",
        "blocks": [
          {
            "t": "p",
            "text": "Une sauvegarde concentre toutes les données : volée en clair, elle équivaut à une compromission complète. On la **chiffre**, mais la clé devient alors un point unique de perte. Elle doit exister en au moins un exemplaire hors du système sauvegardé, avec un accès connu de plus d’une personne."
          },
          {
            "t": "p",
            "text": "L’autre menace est la suppression. Si le serveur sauvegardé détient le droit d’effacer ses copies, un attaquant qui le contrôle le détient aussi. On préfère un serveur de sauvegarde qui **vient chercher** les données, un dépôt en ajout seul, un stockage à verrouillage temporel ou un support débranché. Les comptes d’administration des sauvegardes sont distincts et protégés par un second facteur."
          },
          {
            "t": "list",
            "items": [
              "Une copie sur un support différent.",
              "Une copie hors du site.",
              "Une copie que personne ne peut modifier pendant la durée de rétention.",
              "Une alerte quand une sauvegarde échoue, mais aussi quand sa taille chute brutalement."
            ]
          },
          {"t":"p","text":"Un essai annuel doit enfin simuler la perte complète du serveur : reconstruire à partir des seules copies et de la documentation, sans rien récupérer sur la machine d’origine. Cet exercice révèle ce qui manquait, souvent une clé, un mot de passe connu d’une seule personne ou un paquet installé à la main. Mesurez le temps total et comparez-le au RTO promis au métier. Corrigez la procédure dans la foulée, tant que les difficultés sont fraîches."},
          {"t":"p","text":"Notez la durée réellement observée à chaque essai et son évolution : le volume de données augmente, et une restauration qui tenait dans le délai il y a un an peut ne plus y tenir. Ajustez alors la méthode, par exemple avec une copie locale pour les volumes importants. Partagez ce résultat avec les responsables métiers, qui décideront s’il faut investir ou revoir l’objectif."},
          {"t":"p","text":"Désignez un responsable de ces essais et une date fixe dans le calendrier, sans quoi ils sont repoussés indéfiniment. Conservez chaque compte rendu : il prouve que la restauration fonctionne et montre ce qui a été corrigé depuis l’essai précédent. Signalez tout échec comme un incident, et non comme une simple tâche en attente."}
        ]
      }
    ],
    "useCases": [
      "Préparer un serveur de fichiers avec des montages restreints et un volume de données chiffré.",
      "Agrandir sans interruption un volume saturé grâce à LVM.",
      "Rejouer une restauration après un incident et mesurer le temps réel de remise en service."
    ],
    "commonMistakes": [
      "Formater le mauvais périphérique faute d’avoir relu `lsblk`.",
      "Considérer un instantané ou un miroir RAID comme une sauvegarde.",
      "Conserver la seule phrase de passe ou le seul en-tête LUKS sur la machine concernée.",
      "Découvrir le jour de l’incident que la sauvegarde ne tournait plus depuis des mois."
    ],
    "bestPractices": [
      "Monter par UUID et tester `mount -a` avant tout redémarrage.",
      "Appliquer `nodev`, `nosuid` et `noexec` là où ils ne gênent pas le service.",
      "Garder au moins une copie que le serveur sauvegardé ne peut pas effacer.",
      "Planifier des essais de restauration et noter la durée obtenue."
    ],
    "keyPoints": [
      "La pile : disque, partition, éventuellement LUKS et LVM, système de fichiers, point de montage.",
      "LUKS protège un support éteint, pas un système ouvert et compromis.",
      "Instantané et RAID améliorent la disponibilité, ils ne remplacent pas une copie séparée.",
      "RPO et RTO traduisent le besoin métier en fréquence et en méthode.",
      "Une sauvegarde n’est prouvée que par une restauration réussie."
    ]
  },
  "practice": [
    {
      "id": "lire-pile",
      "kind": "analysis",
      "title": "Analyser une sortie lsblk",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "NAME          FSTYPE      SIZE MOUNTPOINT\nsda                        100G\n├─sda1        ext4           1G /boot\n└─sda2        crypto_LUKS   99G\n  └─secure    LVM2_member   99G\n    ├─vg0-root ext4         30G /\n    └─vg0-data ext4         60G /srv/data"
        }
      ],
      "steps": [
        "Retracez les couches entre le disque et `/srv/data`.",
        "Indiquez ce qui n’est pas chiffré et pourquoi cela compte.",
        "Calculez l’espace libre restant dans le groupe de volumes."
      ]
    },
    {
      "id": "plan-sauvegarde",
      "kind": "case",
      "title": "Concevoir la sauvegarde d’un petit serveur",
      "context": [
        {
          "t": "p",
          "text": "Une association héberge sa base d’adhérents et ses documents sur un serveur unique. Elle accepte de perdre une journée de saisie et veut redémarrer en moins de 48 heures."
        }
      ],
      "steps": [
        "Traduisez le besoin en RPO et RTO.",
        "Proposez fréquence, emplacements et type de copies.",
        "Décrivez l’essai de restauration et sa périodicité."
      ]
    },
      {
        "id": "labo-backup-restore",
        "kind": "analysis",
        "title": "La sauvegarde tient-elle face à un rançongiciel ?",
        "labId": "backup-restore-lab",
        "context": [
          {
            "t": "p",
            "text": "Confrontez un inventaire de sauvegardes à des objectifs RPO et RTO."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et calculez la perte de données de chaque copie.",
          "Proposez deux changements pour tenir le RTO."
        ]
      }
  ],
  "resources": [
    {
      "title": "Page de manuel cryptsetup(8)",
      "source": "man7.org",
      "url": "https://man7.org/linux/man-pages/man8/cryptsetup.8.html"
    },
    {
      "title": "Page de manuel lvm(8)",
      "source": "man7.org",
      "url": "https://man7.org/linux/man-pages/man8/lvm.8.html"
    },
    {
      "title": "Page de manuel fstab(5)",
      "source": "man7.org",
      "url": "https://man7.org/linux/man-pages/man5/fstab.5.html"
    },
    {
      "title": "NIST SP 800-34 Rev. 1 — Planification de la continuité",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
