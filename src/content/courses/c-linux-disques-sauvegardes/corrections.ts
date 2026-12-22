// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "c-linux-disques-sauvegardes",
  questions: {
    "c-stor-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "`lsblk -f` présente l’arbre des périphériques bloc avec le type de système de fichiers, le label, l’UUID et le point de montage.",
      "whyWrong": {
        "a": "`du` mesure la taille occupée par des dossiers, pas la structure des disques.",
        "c": "`ps` liste les processus en cours.",
        "d": "`free` décrit la mémoire vive et l’espace d’échange."
      }
    },
    "c-stor-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "L’ordre de détection des disques peut changer après un ajout ou un redémarrage ; l’UUID est attaché au système de fichiers lui-même.",
      "whyWrong": {
        "c": "Un identifiant ne chiffre rien.",
        "b": "La façon de désigner le volume ne change pas les performances.",
        "d": "Les noms `/dev` sont acceptés, ils sont seulement moins fiables."
      }
    },
    "c-stor-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "Avec `nosuid`, un binaire SUID déposé sur la partition ne confère pas les droits de son propriétaire.",
      "whyWrong": {
        "a": "`noexec` bloque l’exécution directe, il ne traite pas spécifiquement SUID.",
        "c": "`nodev` neutralise les fichiers de périphérique.",
        "b": "`noatime` évite de mettre à jour la date d’accès : réglage de performance."
      }
    },
    "c-stor-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Un interpréteur situé ailleurs peut lire le script et l’exécuter (`sh /tmp/x.sh`). L’option gêne l’attaquant sans constituer un contrôle complet."
    },
    "c-stor-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "`mount -a` tente tous les montages déclarés et révèle une erreur tant que la machine est encore accessible.",
      "whyWrong": {
        "b": "Le système ne recrée pas un `fstab` supprimé avec vos montages.",
        "d": "Formater détruit les données sans valider la syntaxe.",
        "a": "Le démarrage sécurisé n’a aucun rapport avec la validité de la table des montages."
      }
    },
    "c-stor-q6": {
      "type": "short",
      "accepted": [
        "/etc/fstab"
      ],
      "explanation": "`/etc/fstab` liste les périphériques, points de montage, types et options appliqués au démarrage."
    },
    "c-stor-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "L’espace d’un fichier supprimé n’est libéré qu’à la fermeture du dernier descripteur. `lsof +L1` aide à trouver le processus.",
      "whyWrong": {
        "d": "Un chiffrement de volume ne crée pas cet écart entre les deux outils.",
        "b": "`nodev` ne réserve aucun espace.",
        "a": "Aucun double comptage de ce type n’existe."
      }
    },
    "c-stor-q8": {
      "type": "single",
      "correct": "a",
      "explanation": "Volume fermé, les données restent illisibles sans la phrase de passe. Une fois ouvert, les programmes accèdent au contenu en clair.",
      "whyWrong": {
        "c": "Le rançongiciel voit les fichiers déjà déchiffrés.",
        "b": "Le chiffrement n’empêche pas une suppression autorisée.",
        "d": "Le chiffrement n’apporte aucune redondance."
      }
    },
    "c-stor-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "La clé de volume, aléatoire, n’existe que sous forme protégée dans l’en-tête. La phrase de passe seule ne permet pas de la recalculer.",
      "whyWrong": {
        "a": "La phrase déverrouille la clé stockée ; elle ne la régénère pas.",
        "c": "Sans clé, aucun bloc n’est déchiffrable.",
        "d": "Les blocs restent chiffrés sur le disque."
      }
    },
    "c-stor-q10": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Chaque emplacement de clé protège la même clé de volume ; on peut ajouter ou retirer une phrase sans rechiffrer les données."
    },
    "c-stor-q11": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "L’en-tête sert à récupérer le volume, mais associé à une ancienne phrase il redonne accès à la clé. Il change avec les emplacements de clé, pas avec les fichiers.",
      "whyWrong": {
        "b": "Le publier offrirait une cible d’attaque hors ligne.",
        "a": "L’ajout de fichiers ne modifie pas l’en-tête."
      }
    },
    "c-stor-q12": {
      "type": "short",
      "accepted": [
        "cryptsetup"
      ],
      "explanation": "`cryptsetup` pilote dm-crypt et le format LUKS : `luksFormat`, `open`, `close`, `luksAddKey`, etc."
    },
    "c-stor-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "`luksFormat` initialise un nouveau volume : le contenu précédent doit être considéré comme perdu. Il faut sauvegarder puis recopier.",
      "whyWrong": {
        "a": "La conversion en place demande une opération dédiée, pas `luksFormat`.",
        "c": "Aucune copie automatique n’est créée.",
        "b": "La commande demande une confirmation mais accepte une partition occupée par des données."
      }
    },
    "c-stor-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "Les volumes physiques sont réunis en groupe de volumes, réserve dans laquelle sont créés les volumes logiques.",
      "whyWrong": {
        "c": "Le point de montage vient après, une fois le système de fichiers créé.",
        "a": "Un LV ne sert normalement pas de réserve pour un autre.",
        "d": "Les processus n’ont aucun lien avec le stockage LVM."
      }
    },
    "c-stor-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "Sans `-r`, le volume grandit mais le système de fichiers conserve son ancienne taille.",
      "whyWrong": {
        "a": "Aucun redémarrage n’est déclenché.",
        "d": "LVM ne réplique pas vers un autre serveur avec cette option.",
        "b": "Les autres volumes ne sont pas modifiés."
      }
    },
    "c-stor-q16": {
      "type": "truefalse",
      "correct": false,
      "explanation": "L’instantané dépend du volume d’origine et du même matériel : la panne emporte les deux."
    },
    "c-stor-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "Quand il ne peut plus enregistrer les blocs modifiés, l’instantané classique est invalidé. Il faut le dimensionner et le surveiller, ou le supprimer après la copie.",
      "whyWrong": {
        "c": "Une extension automatique doit être configurée et reste bornée par le groupe.",
        "b": "Le volume d’origine continue de fonctionner.",
        "d": "Un instantané reste dépendant de l’origine."
      }
    },
    "c-stor-q18": {
      "type": "single",
      "correct": "d",
      "explanation": "Un instantané fige des blocs, pas les transactions en mémoire. Les mécanismes de la base garantissent un état restaurable.",
      "whyWrong": {
        "c": "Un pic d’écritures augmente le risque d’état incohérent.",
        "b": "`noexec` n’agit pas sur la cohérence des données.",
        "a": "On ne chiffre pas un objet qui n’existe pas encore."
      }
    },
    "c-stor-q19": {
      "type": "multi",
      "correct": [
        "b",
        "d",
        "e"
      ],
      "explanation": "LVM repose sur les PV, les VG et les LV. Les emplacements de clé appartiennent à LUKS.",
      "whyWrong": {
        "c": "Les emplacements de clé font partie de l’en-tête LUKS.",
        "a": "La table de routage concerne le réseau."
      }
    },
    "c-stor-q20": {
      "type": "single",
      "correct": "c",
      "explanation": "Le RPO indique jusqu’à quel instant passé on doit pouvoir revenir ; il détermine la fréquence des sauvegardes.",
      "whyWrong": {
        "d": "C’est la définition du RTO.",
        "a": "Le coût résulte des choix, il n’est pas le RPO.",
        "b": "Le dimensionnement matériel est une autre question."
      }
    },
    "c-stor-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "La perte peut atteindre près de 24 heures selon l’heure de la panne ; ici 15 heures. Seul un RPO de 24 heures est tenu dans tous les cas.",
      "whyWrong": {
        "b": "15 heures de saisie sont perdues ici, très au-delà d’une heure.",
        "c": "La perte de 15 heures dépasse 4 heures.",
        "d": "15 heures dépassent aussi 8 heures."
      }
    },
    "c-stor-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "La diversité des exemplaires, des supports et des lieux évite qu’un seul événement détruise tout.",
      "whyWrong": {
        "d": "La règle porte sur les copies de données, pas sur l’architecture réseau.",
        "a": "Elle ne décrit pas une politique d’authentification.",
        "c": "Elle n’impose ni trois sites ni un fournisseur unique."
      }
    },
    "c-stor-q23": {
      "type": "single",
      "correct": "d",
      "explanation": "Une copie hors ligne ou immuable échappe aux droits de l’attaquant ; les trois autres sont chiffrées en même temps que la source.",
      "whyWrong": {
        "b": "Le même volume subit le même chiffrement.",
        "c": "Le miroir recopie immédiatement les données chiffrées.",
        "a": "Un partage accessible en écriture est atteint comme un disque local."
      }
    },
    "c-stor-q24": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La suppression est répercutée sur tous les disques du miroir. RAID vise la disponibilité face à une panne matérielle."
    },
    "c-stor-q25": {
      "type": "single",
      "correct": "a",
      "explanation": "Chaque incrément ne contient que les changements depuis la sauvegarde précédente : un maillon manquant interrompt la chaîne.",
      "whyWrong": {
        "d": "Le dernier incrément ne contient que les changements les plus récents.",
        "b": "Les incréments intermédiaires sont indispensables.",
        "c": "On perdrait toutes les modifications ultérieures."
      }
    },
    "c-stor-q26": {
      "type": "single",
      "correct": "c",
      "explanation": "La différentielle cumule les changements depuis la complète : restauration plus simple, au prix d’un volume qui grossit.",
      "whyWrong": {
        "a": "Elle est généralement plus volumineuse qu’un incrément.",
        "d": "Elle s’appuie sur la complète.",
        "b": "Aucune vérification n’est implicite."
      }
    },
    "c-stor-q27": {
      "type": "single",
      "correct": "b",
      "explanation": "La compromission du serveur source ne donne pas accès au dépôt. Le serveur de sauvegarde devient en revanche une cible à protéger fortement.",
      "whyWrong": {
        "a": "Le sens du transfert ne garantit aucun gain de débit.",
        "c": "La confidentialité des copies reste à assurer.",
        "d": "Les essais restent indispensables."
      }
    },
    "c-stor-q28": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Perte tolérable (RPO) et délai de reprise (RTO) déterminent fréquence, supports et méthode de restauration.",
      "whyWrong": {
        "a": "Sans effet sur le dimensionnement de la stratégie.",
        "d": "Ne renseigne ni sur la perte ni sur le délai acceptables."
      }
    },
    "c-stor-q29": {
      "type": "single",
      "correct": "d",
      "explanation": "Seule une restauration contrôlée montre que les données sont complètes, lisibles et utilisables par l’application.",
      "whyWrong": {
        "b": "Un fichier présent peut être vide, tronqué ou indéchiffrable.",
        "c": "Un succès affiché ne garantit pas le contenu.",
        "a": "Une taille stable ne prouve rien sur la lisibilité."
      }
    },
    "c-stor-q30": {
      "type": "single",
      "correct": "c",
      "explanation": "L’isolation évite d’écraser des données plus récentes ou de propager un fichier malveillant présent dans la copie.",
      "whyWrong": {
        "d": "On risque de détruire des données valides plus récentes.",
        "b": "On mettrait en danger la copie elle-même.",
        "a": "On exposerait des données professionnelles hors contrôle."
      }
    },
    "c-stor-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "L’empreinte compare l’archive à elle-même dans le temps. Un fichier oublié à la création reste absent sans que l’empreinte le signale.",
      "whyWrong": {
        "d": "Elle ne sait rien de ce qui aurait dû être inclus.",
        "c": "L’intégrité n’est pas la restaurabilité.",
        "b": "Elle détecte bien une altération de l’archive."
      }
    },
    "c-stor-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Une tâche qui ne se lance plus n’émet aucune erreur ; seule la surveillance de la fraîcheur la révèle."
    },
    "c-stor-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il recalcule simplement l’empreinte. Il faut stocker les empreintes hors de sa portée ou utiliser une signature."
    },
    "c-stor-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "L’écart est un résultat utile : soit on accélère (autre support, restauration par priorité), soit le métier accepte explicitement un délai plus long.",
      "whyWrong": {
        "b": "Déclarer un délai faux masque le risque.",
        "c": "Ne plus mesurer ne raccourcit pas la reprise.",
        "a": "Moins de copies n’accélère pas la restauration et fragilise la stratégie."
      }
    },
    "c-stor-q35": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "La fiche permet à une autre personne de restaurer. Les secrets sont référencés (coffre, détenteur), jamais recopiés en clair.",
      "whyWrong": {
        "e": "Un secret en clair dans un document devient une faille.",
        "c": "Sans aucun rapport avec la reprise."
      }
    },
    "c-stor-q36": {
      "type": "short",
      "accepted": [
        "RTO"
      ],
      "explanation": "Le RTO (Recovery Time Objective) fixe le délai de reprise visé ; il se vérifie en chronométrant un essai."
    },
    "c-stor-q37": {
      "type": "single",
      "correct": "b",
      "explanation": "Un nouveau disque peut décaler les noms `/dev/sdX` : un montage désigné ainsi vise alors le mauvais volume ou échoue au démarrage.",
      "whyWrong": {
        "c": "L’ajout d’un disque de données ne change pas la mémoire vive.",
        "a": "SSH n’intervient pas dans le montage des volumes au démarrage.",
        "d": "Le serveur web ne démarre qu’après les montages."
      }
    },
    "c-stor-q38": {
      "type": "open",
      "model": "Les instantanés dépendent du volume et du matériel d’origine : panne de disque, perte du groupe de volumes, incendie ou attaquant administrateur les détruisent avec les données. Ils aident à revenir vite en arrière, mais il faut des copies séparées, dont une hors ligne ou immuable, et des essais de restauration.",
      "criteria": [
        "Explique la dépendance au même matériel",
        "Cite au moins un scénario qui détruit les deux",
        "Propose des copies séparées et des essais"
      ],
      "explanation": "L’instantané est un outil de cohérence et de retour rapide, pas une copie indépendante."
    },
    "c-stor-q39": {
      "type": "open",
      "model": "Le chiffrement protège les données quand le volume est fermé, par exemple après un vol. Sur un serveur en fonctionnement, le volume est ouvert : applications, administrateurs et attaquants disposant de droits lisent le clair. Il faut aussi des contrôles d’accès, des correctifs, de la surveillance et des sauvegardes.",
      "criteria": [
        "Distingue volume fermé et volume ouvert",
        "Cite un risque non couvert",
        "Propose des mesures complémentaires"
      ],
      "explanation": "Chaque mesure répond à une menace précise ; le chiffrement au repos vise la perte ou le vol du support."
    },
    "c-stor-q40": {
      "type": "single",
      "correct": "a",
      "explanation": "La clé doit être conservée hors du système sauvegardé, accessible lors d’un sinistre, et son usage testé lors des essais.",
      "whyWrong": {
        "c": "Le chiffrement ne publie pas les copies.",
        "b": "Une tâche planifiée peut tout à fait chiffrer.",
        "d": "Le chiffrement ne change pas les droits des fichiers restaurés."
      }
    }
  },
};
