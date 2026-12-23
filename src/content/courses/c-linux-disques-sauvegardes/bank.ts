import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "c-stor-q1",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-mount"
    ],
    "p": "Quelle commande affiche les disques, leurs partitions, les systèmes de fichiers et leurs UUID ?",
    "o": [
      "`lsblk -f`",
      "`du -sh /`",
      "`ps aux`",
      "`free -h`"
    ],
    "e": "`lsblk -f` présente l’arbre des périphériques bloc avec le type de système de fichiers, le label, l’UUID et le point de montage.",
    "w": {
      "1": "`du` mesure la taille occupée par des dossiers, pas la structure des disques.",
      "2": "`ps` liste les processus en cours.",
      "3": "`free` décrit la mémoire vive et l’espace d’échange."
    }
  },
  {
    "id": "c-stor-q2",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-mount"
    ],
    "p": "Pourquoi désigner un montage par UUID plutôt que par `/dev/sdb1` dans `/etc/fstab` ?",
    "o": [
      "Le nom `/dev/sdX` peut changer selon l’ordre de détection",
      "L’UUID chiffre automatiquement tout le contenu écrit sur la partition",
      "Le montage par UUID accélère nettement les lectures du disque",
      "Les noms `/dev` sont interdits par la norme des systèmes ext4"
    ],
    "e": "L’ordre de détection des disques peut changer après un ajout ou un redémarrage ; l’UUID est attaché au système de fichiers lui-même.",
    "w": {
      "1": "Un identifiant ne chiffre rien.",
      "2": "La façon de désigner le volume ne change pas les performances.",
      "3": "Les noms `/dev` sont acceptés, ils sont seulement moins fiables."
    }
  },
  {
    "id": "c-stor-q3",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-mount"
    ],
    "p": "Quelle option de montage fait ignorer les bits SUID et SGID ?",
    "o": [
      "`nosuid`",
      "`noexec`",
      "`nodev`",
      "`noatime`"
    ],
    "e": "Avec `nosuid`, un binaire SUID déposé sur la partition ne confère pas les droits de son propriétaire.",
    "w": {
      "1": "`noexec` bloque l’exécution directe, il ne traite pas spécifiquement SUID.",
      "2": "`nodev` neutralise les fichiers de périphérique.",
      "3": "`noatime` évite de mettre à jour la date d’accès : réglage de performance."
    }
  },
  {
    "id": "c-stor-q4",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-stor-mount"
    ],
    "p": "Monter `/tmp` avec `noexec` empêche totalement d’exécuter un script qui s’y trouve.",
    "v": false,
    "e": "Un interpréteur situé ailleurs peut lire le script et l’exécuter (`sh /tmp/x.sh`). L’option gêne l’attaquant sans constituer un contrôle complet."
  },
  {
    "id": "c-stor-q5",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-mount"
    ],
    "p": "Après avoir modifié `/etc/fstab`, que faire avant de redémarrer ?",
    "o": [
      "Lancer `mount -a` et corriger toute erreur signalée",
      "Supprimer le fichier pour que le système le recrée",
      "Formater de nouveau les partitions concernées",
      "Désactiver le démarrage sécurisé dans les réglages du micrologiciel"
    ],
    "e": "`mount -a` tente tous les montages déclarés et révèle une erreur tant que la machine est encore accessible.",
    "w": {
      "1": "Le système ne recrée pas un `fstab` supprimé avec vos montages.",
      "2": "Formater détruit les données sans valider la syntaxe.",
      "3": "Le démarrage sécurisé n’a aucun rapport avec la validité de la table des montages."
    }
  },
  {
    "id": "c-stor-q6",
    "t": "short",
    "d": 1,
    "s": [
      "c-stor-mount"
    ],
    "p": "Quel fichier décrit les montages permanents d’un système Linux ? (chemin complet)",
    "a": [
      "/etc/fstab"
    ],
    "e": "`/etc/fstab` liste les périphériques, points de montage, types et options appliqués au démarrage."
  },
  {
    "id": "c-stor-q7",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-mount"
    ],
    "p": "`df` indique 100 % sur `/var` mais `du` ne trouve que 40 % de fichiers. Quelle cause est la plus probable ?",
    "o": [
      "Un processus garde ouvert un gros fichier déjà supprimé",
      "La partition a été chiffrée à chaud pendant que le service l’utilisait",
      "L’option `nodev` réserve la moitié de l’espace",
      "Le noyau compte deux fois chaque fichier journal"
    ],
    "e": "L’espace d’un fichier supprimé n’est libéré qu’à la fermeture du dernier descripteur. `lsof +L1` aide à trouver le processus.",
    "w": {
      "1": "Un chiffrement de volume ne crée pas cet écart entre les deux outils.",
      "2": "`nodev` ne réserve aucun espace.",
      "3": "Aucun double comptage de ce type n’existe."
    }
  },
  {
    "id": "c-stor-q8",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-luks"
    ],
    "p": "Contre quel scénario le chiffrement LUKS protège-t-il le mieux ?",
    "o": [
      "Le vol d’un ordinateur ou d’un disque éteint",
      "Un rançongiciel exécuté sur le système ouvert",
      "La suppression d’un fichier par son propriétaire",
      "La panne matérielle du disque qui porte le volume"
    ],
    "e": "Volume fermé, les données restent illisibles sans la phrase de passe. Une fois ouvert, les programmes accèdent au contenu en clair.",
    "w": {
      "1": "Le rançongiciel voit les fichiers déjà déchiffrés.",
      "2": "Le chiffrement n’empêche pas une suppression autorisée.",
      "3": "Le chiffrement n’apporte aucune redondance."
    }
  },
  {
    "id": "c-stor-q9",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-luks"
    ],
    "p": "Quelle est la conséquence d’un en-tête LUKS détruit sans sauvegarde ?",
    "o": [
      "Les données deviennent irrécupérables",
      "La phrase de passe suffit à reconstruire l’en-tête",
      "Seul le dernier fichier écrit est perdu",
      "Le volume repasse automatiquement en clair"
    ],
    "e": "La clé de volume, aléatoire, n’existe que sous forme protégée dans l’en-tête. La phrase de passe seule ne permet pas de la recalculer.",
    "w": {
      "1": "La phrase déverrouille la clé stockée ; elle ne la régénère pas.",
      "2": "Sans clé, aucun bloc n’est déchiffrable.",
      "3": "Les blocs restent chiffrés sur le disque."
    }
  },
  {
    "id": "c-stor-q10",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-stor-luks"
    ],
    "p": "Un volume LUKS peut accepter plusieurs phrases de passe distinctes.",
    "v": true,
    "e": "Chaque emplacement de clé protège la même clé de volume ; on peut ajouter ou retirer une phrase sans rechiffrer les données."
  },
  {
    "id": "c-stor-q11",
    "t": "multi",
    "d": 2,
    "s": [
      "c-stor-luks"
    ],
    "p": "Quelles précautions concernent la sauvegarde d’un en-tête LUKS ? (plusieurs réponses)",
    "o": [
      "La conserver ailleurs que sur le volume concerné",
      "La protéger comme un élément secret",
      "La publier avec la documentation du serveur",
      "La régénérer à chaque fichier ajouté au volume"
    ],
    "k": 2,
    "e": "L’en-tête sert à récupérer le volume, mais associé à une ancienne phrase il redonne accès à la clé. Il change avec les emplacements de clé, pas avec les fichiers.",
    "w": {
      "2": "Le publier offrirait une cible d’attaque hors ligne.",
      "3": "L’ajout de fichiers ne modifie pas l’en-tête."
    }
  },
  {
    "id": "c-stor-q12",
    "t": "short",
    "d": 1,
    "s": [
      "c-stor-luks"
    ],
    "p": "Quel outil en ligne de commande permet de créer et d’ouvrir un volume LUKS ?",
    "a": [
      "cryptsetup"
    ],
    "e": "`cryptsetup` pilote dm-crypt et le format LUKS : `luksFormat`, `open`, `close`, `luksAddKey`, etc."
  },
  {
    "id": "c-stor-q13",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-luks"
    ],
    "p": "Que se passe-t-il avec `cryptsetup luksFormat` sur une partition contenant des données ?",
    "o": [
      "Les données existantes ne sont plus accessibles",
      "Les fichiers sont chiffrés en conservant leur contenu",
      "Une copie de secours en clair est placée dans le dossier `/root`",
      "La commande refuse toute partition non vide"
    ],
    "e": "`luksFormat` initialise un nouveau volume : le contenu précédent doit être considéré comme perdu. Il faut sauvegarder puis recopier.",
    "w": {
      "1": "La conversion en place demande une opération dédiée, pas `luksFormat`.",
      "2": "Aucune copie automatique n’est créée.",
      "3": "La commande demande une confirmation mais accepte une partition occupée par des données."
    }
  },
  {
    "id": "c-stor-q14",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-lvm"
    ],
    "p": "Dans LVM, à partir de quoi découpe-t-on un volume logique ?",
    "o": [
      "D’un groupe de volumes",
      "D’un point de montage",
      "D’un autre volume logique",
      "D’une table de processus"
    ],
    "e": "Les volumes physiques sont réunis en groupe de volumes, réserve dans laquelle sont créés les volumes logiques.",
    "w": {
      "1": "Le point de montage vient après, une fois le système de fichiers créé.",
      "2": "Un LV ne sert normalement pas de réserve pour un autre.",
      "3": "Les processus n’ont aucun lien avec le stockage LVM."
    }
  },
  {
    "id": "c-stor-q15",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-lvm"
    ],
    "p": "Que fait l’option `-r` de `lvextend` ?",
    "o": [
      "Elle redimensionne aussi le système de fichiers",
      "Elle redémarre la machine une fois l’extension terminée",
      "Elle réplique le volume sur un second serveur",
      "Elle réduit les autres volumes du même groupe"
    ],
    "e": "Sans `-r`, le volume grandit mais le système de fichiers conserve son ancienne taille.",
    "w": {
      "1": "Aucun redémarrage n’est déclenché.",
      "2": "LVM ne réplique pas vers un autre serveur avec cette option.",
      "3": "Les autres volumes ne sont pas modifiés."
    }
  },
  {
    "id": "c-stor-q16",
    "t": "truefalse",
    "d": 1,
    "s": [
      "c-stor-lvm"
    ],
    "p": "Un instantané LVM stocké sur le même disque suffit à survivre à la panne de ce disque.",
    "v": false,
    "e": "L’instantané dépend du volume d’origine et du même matériel : la panne emporte les deux."
  },
  {
    "id": "c-stor-q17",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-lvm"
    ],
    "p": "Qu’arrive-t-il à un instantané LVM classique dont l’espace réservé est entièrement consommé ?",
    "o": [
      "Il devient invalide et ne peut plus être utilisé",
      "Il s’étend sans limite dans le disque système",
      "Il bloque définitivement le volume d’origine",
      "Il se transforme en sauvegarde complète autonome"
    ],
    "e": "Quand il ne peut plus enregistrer les blocs modifiés, l’instantané classique est invalidé. Il faut le dimensionner et le surveiller, ou le supprimer après la copie.",
    "w": {
      "1": "Une extension automatique doit être configurée et reste bornée par le groupe.",
      "2": "Le volume d’origine continue de fonctionner.",
      "3": "Un instantané reste dépendant de l’origine."
    }
  },
  {
    "id": "c-stor-q18",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-lvm"
    ],
    "p": "On veut copier une base de données active à partir d’un instantané. Quelle précaution assure une copie cohérente ?",
    "o": [
      "Mettre la base en mode sauvegarde ou utiliser son export",
      "Créer l’instantané pendant le pic d’écritures",
      "Remonter d’abord le volume d’origine avec l’option `noexec` activée",
      "Chiffrer l’instantané avant de l’avoir créé"
    ],
    "e": "Un instantané fige des blocs, pas les transactions en mémoire. Les mécanismes de la base garantissent un état restaurable.",
    "w": {
      "1": "Un pic d’écritures augmente le risque d’état incohérent.",
      "2": "`noexec` n’agit pas sur la cohérence des données.",
      "3": "On ne chiffre pas un objet qui n’existe pas encore."
    }
  },
  {
    "id": "c-stor-q19",
    "t": "multi",
    "d": 2,
    "s": [
      "c-stor-lvm"
    ],
    "p": "Quels éléments appartiennent au modèle LVM ? (plusieurs réponses)",
    "o": [
      "Volume physique",
      "Groupe de volumes",
      "Volume logique",
      "Emplacement de clé",
      "Table de routage"
    ],
    "k": 3,
    "e": "LVM repose sur les PV, les VG et les LV. Les emplacements de clé appartiennent à LUKS.",
    "w": {
      "3": "Les emplacements de clé font partie de l’en-tête LUKS.",
      "4": "La table de routage concerne le réseau."
    }
  },
  {
    "id": "c-stor-q20",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-backup"
    ],
    "p": "Dans une stratégie de sauvegarde, à quoi correspond le RPO ?",
    "o": [
      "La perte de données maximale acceptable",
      "La durée maximale d’interruption du service",
      "Le prix annuel du stockage des copies",
      "Le nombre de disques nécessaires au serveur"
    ],
    "e": "Le RPO indique jusqu’à quel instant passé on doit pouvoir revenir ; il détermine la fréquence des sauvegardes.",
    "w": {
      "1": "C’est la définition du RTO.",
      "2": "Le coût résulte des choix, il n’est pas le RPO.",
      "3": "Le dimensionnement matériel est une autre question."
    }
  },
  {
    "id": "c-stor-q21",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-backup"
    ],
    "p": "Une entreprise sauvegarde chaque nuit à 2 h. La panne survient à 17 h. Quel RPO respecte encore cette organisation ?",
    "o": [
      "24 heures",
      "1 heure",
      "4 heures",
      "8 heures"
    ],
    "e": "La perte peut atteindre près de 24 heures selon l’heure de la panne ; ici 15 heures. Seul un RPO de 24 heures est tenu dans tous les cas.",
    "w": {
      "1": "15 heures de saisie sont perdues ici, très au-delà d’une heure.",
      "2": "La perte de 15 heures dépasse 4 heures.",
      "3": "15 heures dépassent aussi 8 heures."
    }
  },
  {
    "id": "c-stor-q22",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-backup"
    ],
    "p": "Que demande la règle 3-2-1 ?",
    "o": [
      "Trois exemplaires, deux supports, un hors site",
      "Trois disques, deux serveurs, un pare-feu",
      "Trois mots de passe, deux facteurs, un coffre",
      "Trois sites, deux équipes, un fournisseur"
    ],
    "e": "La diversité des exemplaires, des supports et des lieux évite qu’un seul événement détruise tout.",
    "w": {
      "1": "La règle porte sur les copies de données, pas sur l’architecture réseau.",
      "2": "Elle ne décrit pas une politique d’authentification.",
      "3": "Elle n’impose ni trois sites ni un fournisseur unique."
    }
  },
  {
    "id": "c-stor-q23",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-backup"
    ],
    "p": "Quelle mesure protège le mieux les copies contre un rançongiciel ayant pris le contrôle du serveur ?",
    "o": [
      "Une copie que ce serveur ne peut ni modifier ni effacer",
      "Une copie sur un second dossier du même volume",
      "Un miroir RAID entre deux disques de la machine",
      "Un partage réseau distant monté en permanence avec droit d’écriture"
    ],
    "e": "Une copie hors ligne ou immuable échappe aux droits de l’attaquant ; les trois autres sont chiffrées en même temps que la source.",
    "w": {
      "1": "Le même volume subit le même chiffrement.",
      "2": "Le miroir recopie immédiatement les données chiffrées.",
      "3": "Un partage accessible en écriture est atteint comme un disque local."
    }
  },
  {
    "id": "c-stor-q24",
    "t": "truefalse",
    "d": 1,
    "s": [
      "c-stor-backup"
    ],
    "p": "Un miroir RAID protège contre la suppression accidentelle d’un fichier.",
    "v": false,
    "e": "La suppression est répercutée sur tous les disques du miroir. RAID vise la disponibilité face à une panne matérielle."
  },
  {
    "id": "c-stor-q25",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-backup"
    ],
    "p": "Pour restaurer une chaîne incrémentale, de quoi a-t-on besoin ?",
    "o": [
      "De la complète et de chaque incrément dans l’ordre",
      "Seulement du dernier incrément disponible",
      "De la complète et d’un incrément au choix",
      "Uniquement de la première sauvegarde complète"
    ],
    "e": "Chaque incrément ne contient que les changements depuis la sauvegarde précédente : un maillon manquant interrompt la chaîne.",
    "w": {
      "1": "Le dernier incrément ne contient que les changements les plus récents.",
      "2": "Les incréments intermédiaires sont indispensables.",
      "3": "On perdrait toutes les modifications ultérieures."
    }
  },
  {
    "id": "c-stor-q26",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-backup"
    ],
    "p": "Quel est le principal avantage d’une sauvegarde différentielle à la restauration ?",
    "o": [
      "Deux jeux suffisent : la complète et la dernière différentielle",
      "Elle occupe dans tous les cas moins d’espace qu’une sauvegarde incrémentale",
      "Elle rend la sauvegarde complète initiale inutile",
      "Elle vérifie automatiquement l’intégrité des fichiers"
    ],
    "e": "La différentielle cumule les changements depuis la complète : restauration plus simple, au prix d’un volume qui grossit.",
    "w": {
      "1": "Elle est généralement plus volumineuse qu’un incrément.",
      "2": "Elle s’appuie sur la complète.",
      "3": "Aucune vérification n’est implicite."
    }
  },
  {
    "id": "c-stor-q27",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-backup"
    ],
    "p": "Pourquoi préférer que le serveur de sauvegarde « tire » les données ?",
    "o": [
      "Le serveur source n’a aucun droit sur les copies",
      "Le transfert devient toujours deux fois plus rapide",
      "Le chiffrement des données devient inutile",
      "Les essais de restauration peuvent être supprimés"
    ],
    "e": "La compromission du serveur source ne donne pas accès au dépôt. Le serveur de sauvegarde devient en revanche une cible à protéger fortement.",
    "w": {
      "1": "Le sens du transfert ne garantit aucun gain de débit.",
      "2": "La confidentialité des copies reste à assurer.",
      "3": "Les essais restent indispensables."
    }
  },
  {
    "id": "c-stor-q28",
    "t": "multi",
    "d": 2,
    "s": [
      "c-stor-backup"
    ],
    "p": "Quelles informations métier faut-il obtenir avant de choisir une stratégie ? (plusieurs réponses)",
    "o": [
      "La perte de données tolérable",
      "Le délai de reprise attendu",
      "La marque et le modèle des disques",
      "La version du navigateur des utilisateurs"
    ],
    "k": 2,
    "e": "Perte tolérable (RPO) et délai de reprise (RTO) déterminent fréquence, supports et méthode de restauration.",
    "w": {
      "2": "Le matériel vient après les objectifs de reprise.",
      "3": "Ne renseigne ni sur la perte ni sur le délai acceptables."
    }
  },
  {
    "id": "c-stor-q29",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-restore"
    ],
    "p": "Comment prouver qu’une sauvegarde est exploitable ?",
    "o": [
      "En la restaurant et en contrôlant le résultat",
      "En vérifiant que le fichier existe sur le disque",
      "En lisant le message de fin de la tâche planifiée",
      "En comparant sa taille à celle de la veille"
    ],
    "e": "Seule une restauration contrôlée montre que les données sont complètes, lisibles et utilisables par l’application.",
    "w": {
      "1": "Un fichier présent peut être vide, tronqué ou indéchiffrable.",
      "2": "Un succès affiché ne garantit pas le contenu.",
      "3": "Une taille stable ne prouve rien sur la lisibilité."
    }
  },
  {
    "id": "c-stor-q30",
    "t": "single",
    "d": 1,
    "s": [
      "c-stor-restore"
    ],
    "p": "Où effectuer un essai de restauration ?",
    "o": [
      "Dans un environnement isolé de la production",
      "Directement par-dessus les données en service",
      "Sur le disque de sauvegarde lui-même",
      "Sur le poste personnel d’un utilisateur"
    ],
    "e": "L’isolation évite d’écraser des données plus récentes ou de propager un fichier malveillant présent dans la copie.",
    "w": {
      "1": "On risque de détruire des données valides plus récentes.",
      "2": "On mettrait en danger la copie elle-même.",
      "3": "On exposerait des données professionnelles hors contrôle."
    }
  },
  {
    "id": "c-stor-q31",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-restore"
    ],
    "p": "Une empreinte SHA-256 correcte prouve-t-elle que la sauvegarde est complète ?",
    "o": [
      "Non : elle montre seulement que l’archive n’a pas changé",
      "Oui : elle garantit la présence de toutes les données",
      "Oui : elle remplace l’essai de restauration",
      "Non : une empreinte ne détecte jamais de corruption"
    ],
    "e": "L’empreinte compare l’archive à elle-même dans le temps. Un fichier oublié à la création reste absent sans que l’empreinte le signale.",
    "w": {
      "1": "Elle ne sait rien de ce qui aurait dû être inclus.",
      "2": "L’intégrité n’est pas la restaurabilité.",
      "3": "Elle détecte bien une altération de l’archive."
    }
  },
  {
    "id": "c-stor-q32",
    "t": "truefalse",
    "d": 2,
    "s": [
      "c-stor-restore"
    ],
    "p": "Alerter sur l’absence de sauvegarde récente complète utilement l’alerte en cas d’échec.",
    "v": true,
    "e": "Une tâche qui ne se lance plus n’émet aucune erreur ; seule la surveillance de la fraîcheur la révèle."
  },
  {
    "id": "c-stor-q33",
    "t": "truefalse",
    "d": 3,
    "s": [
      "c-stor-restore"
    ],
    "p": "Si un attaquant peut réécrire l’archive et le fichier d’empreinte, le contrôle SHA-256 reste fiable.",
    "v": false,
    "e": "Il recalcule simplement l’empreinte. Il faut stocker les empreintes hors de sa portée ou utiliser une signature."
  },
  {
    "id": "c-stor-q34",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-restore"
    ],
    "p": "Un essai montre que la restauration prend 30 heures pour un RTO de 8 heures. Que faire ?",
    "o": [
      "Revoir la méthode ou faire réviser l’objectif par le métier",
      "Noter 8 heures dans le rapport pour rester conforme à l’objectif",
      "Supprimer les essais qui révèlent cet écart",
      "Réduire le nombre de copies conservées"
    ],
    "e": "L’écart est un résultat utile : soit on accélère (autre support, restauration par priorité), soit le métier accepte explicitement un délai plus long.",
    "w": {
      "1": "Déclarer un délai faux masque le risque.",
      "2": "Ne plus mesurer ne raccourcit pas la reprise.",
      "3": "Moins de copies n’accélère pas la restauration et fragilise la stratégie."
    }
  },
  {
    "id": "c-stor-q35",
    "t": "multi",
    "d": 2,
    "s": [
      "c-stor-restore"
    ],
    "p": "Que doit contenir une fiche de restauration ? (plusieurs réponses)",
    "o": [
      "Les données couvertes et les exclusions",
      "Les étapes à exécuter et les clés nécessaires",
      "La date et le résultat du dernier essai",
      "Le mot de passe administrateur écrit en clair",
      "L’historique de navigation de l’équipe"
    ],
    "k": 3,
    "e": "La fiche permet à une autre personne de restaurer. Les secrets sont référencés (coffre, détenteur), jamais recopiés en clair.",
    "w": {
      "3": "Un secret en clair dans un document devient une faille.",
      "4": "Sans aucun rapport avec la reprise."
    }
  },
  {
    "id": "c-stor-q36",
    "t": "short",
    "d": 2,
    "s": [
      "c-stor-restore"
    ],
    "p": "Quel sigle désigne le délai maximal acceptable de remise en service ?",
    "a": [
      "RTO"
    ],
    "e": "Le RTO (Recovery Time Objective) fixe le délai de reprise visé ; il se vérifie en chronométrant un essai."
  },
  {
    "id": "c-stor-q37",
    "t": "single",
    "d": 3,
    "s": [
      "c-stor-mount",
      "c-stor-backup"
    ],
    "p": "Un disque de données est ajouté et le serveur ne démarre plus normalement. Que vérifier en premier ?",
    "o": [
      "Les entrées de `/etc/fstab` désignées par un nom `/dev`",
      "La quantité de mémoire vive installée sur la carte mère",
      "La version du protocole utilisée par le service SSH",
      "Le contenu des journaux du serveur web applicatif"
    ],
    "e": "Un nouveau disque peut décaler les noms `/dev/sdX` : un montage désigné ainsi vise alors le mauvais volume ou échoue au démarrage.",
    "w": {
      "1": "L’ajout d’un disque de données ne change pas la mémoire vive.",
      "2": "SSH n’intervient pas dans le montage des volumes au démarrage.",
      "3": "Le serveur web ne démarre qu’après les montages."
    }
  },
  {
    "id": "c-stor-q38",
    "t": "open",
    "d": 3,
    "s": [
      "c-stor-restore",
      "c-stor-backup"
    ],
    "p": "Un collègue affirme : « Nous avons des instantanés toutes les heures, les sauvegardes sont inutiles. » Répondez en argumentant.",
    "m": "Les instantanés dépendent du volume et du matériel d’origine : panne de disque, perte du groupe de volumes, incendie ou attaquant administrateur les détruisent avec les données. Ils aident à revenir vite en arrière, mais il faut des copies séparées, dont une hors ligne ou immuable, et des essais de restauration.",
    "c": [
      "Explique la dépendance au même matériel",
      "Cite au moins un scénario qui détruit les deux",
      "Propose des copies séparées et des essais"
    ],
    "e": "L’instantané est un outil de cohérence et de retour rapide, pas une copie indépendante."
  },
  {
    "id": "c-stor-q39",
    "t": "open",
    "d": 2,
    "s": [
      "c-stor-luks"
    ],
    "p": "Expliquez à un responsable pourquoi « le disque est chiffré » ne suffit pas à protéger un serveur allumé.",
    "m": "Le chiffrement protège les données quand le volume est fermé, par exemple après un vol. Sur un serveur en fonctionnement, le volume est ouvert : applications, administrateurs et attaquants disposant de droits lisent le clair. Il faut aussi des contrôles d’accès, des correctifs, de la surveillance et des sauvegardes.",
    "c": [
      "Distingue volume fermé et volume ouvert",
      "Cite un risque non couvert",
      "Propose des mesures complémentaires"
    ],
    "e": "Chaque mesure répond à une menace précise ; le chiffrement au repos vise la perte ou le vol du support."
  },
  {
    "id": "c-stor-q40",
    "t": "single",
    "d": 2,
    "s": [
      "c-stor-restore"
    ],
    "p": "La sauvegarde est chiffrée. Quel risque faut-il traiter en priorité ?",
    "o": [
      "Perdre la clé rendrait les copies inutilisables",
      "Les copies deviendraient visibles sur Internet",
      "Le chiffrement empêcherait toute planification",
      "Les fichiers restaurés resteraient en lecture seule"
    ],
    "e": "La clé doit être conservée hors du système sauvegardé, accessible lors d’un sinistre, et son usage testé lors des essais.",
    "w": {
      "1": "Le chiffrement ne publie pas les copies.",
      "2": "Une tâche planifiée peut tout à fait chiffrer.",
      "3": "Le chiffrement ne change pas les droits des fichiers restaurés."
    }
  }
];
