import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "f-upload-q1",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-risk"
    ],
    "p": "Quel est le risque le plus grave d’un dépôt mal protégé ?",
    "o": [
      "L’exécution du fichier par le serveur",
      "Un léger retard d’affichage de la page",
      "Un dépôt refusé à tort à un membre",
      "Un nom de fichier trop long à lire"
    ],
    "e": "Un fichier interprété comme un script donne à son auteur la main sur le serveur.",
    "w": {
      "1": "La gêne reste sans conséquence de sécurité.",
      "2": "La gêne n’ouvre aucun accès au serveur.",
      "3": "La lisibilité ne compromet rien."
    }
  },
  {
    "id": "f-upload-q2",
    "t": "multi",
    "d": 2,
    "s": [
      "f-upload-risk"
    ],
    "p": "Quels risques un dépôt de fichiers fait-il courir ? (plusieurs réponses)",
    "o": [
      "Saturation du disque",
      "Script chez un autre utilisateur",
      "Écrasement de fichiers existants",
      "Expiration du certificat TLS",
      "Changement de l’adresse DNS du site"
    ],
    "k": 3,
    "e": "Disponibilité, navigateur des victimes et intégrité des fichiers sont concernés.",
    "w": {
      "3": "Un dépôt n’agit pas sur le certificat.",
      "4": "Recevoir un fichier ne modifie pas le DNS."
    }
  },
  {
    "id": "f-upload-q3",
    "t": "truefalse",
    "d": 1,
    "s": [
      "f-upload-risk"
    ],
    "p": "Une photo envoyée peut contenir la position GPS de son auteur.",
    "v": true,
    "e": "Les métadonnées d’une image peuvent enregistrer le lieu et l’appareil."
  },
  {
    "id": "f-upload-q4",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-risk",
      "f-upload-limit"
    ],
    "p": "Qu’est-ce qu’une bombe de décompression ?",
    "o": [
      "Une petite archive au contenu énorme",
      "Un fichier qui chauffe le processeur à vide",
      "Une archive protégée par un mot de passe",
      "Un dossier compressé qui ne s’ouvre pas"
    ],
    "e": "Quelques kilooctets peuvent se transformer en gigaoctets et remplir le disque.",
    "w": {
      "1": "Le matériel n’est pas visé ainsi.",
      "2": "Le chiffrement ne crée pas ce volume.",
      "3": "Une archive abîmée ne gonfle pas."
    }
  },
  {
    "id": "f-upload-q5",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-validate"
    ],
    "p": "Le contrôle d’extension fait en JavaScript dans la page protège-t-il ?",
    "o": [
      "Non, le serveur doit revérifier",
      "Oui, personne ne peut le contourner",
      "Oui, si la page est en HTTPS",
      "Non, il empêche tout envoi"
    ],
    "e": "Une requête peut être envoyée sans passer par la page : seul le serveur décide.",
    "w": {
      "1": "Le code de la page est modifiable.",
      "2": "Le chiffrement ne valide pas le contenu.",
      "3": "Il laisse passer les envois normaux."
    }
  },
  {
    "id": "f-upload-q6",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-validate"
    ],
    "p": "Quelle règle d’extension est la plus sûre ?",
    "o": [
      "Accepter une liste courte et précise",
      "Refuser une liste d’extensions connues",
      "Accepter tout fichier de moins d’un Mo",
      "Refuser les noms contenant un chiffre"
    ],
    "e": "Ce qui n’est pas prévu est refusé, y compris les formats auxquels personne n’a pensé.",
    "w": {
      "1": "Une variante oubliée passe.",
      "2": "La taille ne dit rien du type.",
      "3": "Le critère n’a aucun sens de sécurité."
    }
  },
  {
    "id": "f-upload-q7",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-validate"
    ],
    "p": "L’en-tête Content-Type envoyé par le client prouve le type du fichier.",
    "v": false,
    "e": "Le client écrit la valeur qu’il veut : elle n’atteste rien du contenu réel."
  },
  {
    "id": "f-upload-q8",
    "t": "single",
    "d": 3,
    "s": [
      "f-upload-validate"
    ],
    "p": "Qu’apporte le réencodage d’une image reçue ?",
    "o": [
      "Il retire données ajoutées et métadonnées",
      "Il garantit que l’auteur est honnête",
      "Il chiffre l’image pour les autres membres",
      "Il supprime tout besoin de limiter la taille"
    ],
    "e": "Seuls les pixels sont conservés dans un fichier neuf produit par l’application.",
    "w": {
      "1": "Aucun traitement ne juge une intention.",
      "2": "Le format reste lisible.",
      "3": "Décoder une image géante coûte cher."
    }
  },
  {
    "id": "f-upload-q9",
    "t": "short",
    "d": 2,
    "s": [
      "f-upload-validate"
    ],
    "p": "Comment appelle-t-on les premiers octets qui identifient un format de fichier ? (un mot)",
    "a": [
      "signature",
      "signatures"
    ],
    "e": "La signature aide à repérer un fichier dont le contenu ne correspond pas à l’extension."
  },
  {
    "id": "f-upload-q10",
    "t": "multi",
    "d": 2,
    "s": [
      "f-upload-validate"
    ],
    "p": "Quels contrôles combiner pour une image ? (plusieurs réponses)",
    "o": [
      "Extension autorisée",
      "Signature du contenu",
      "Taille maximale",
      "Nom de fichier d’origine",
      "Type annoncé par le navigateur"
    ],
    "k": 3,
    "e": "Plusieurs vérifications indépendantes compensent les limites de chacune.",
    "w": {
      "3": "Il est choisi par l’expéditeur et ne prouve rien.",
      "4": "La valeur est falsifiable par le client."
    }
  },
  {
    "id": "f-upload-q11",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-store"
    ],
    "p": "Quel nom donner au fichier enregistré sur le disque ?",
    "o": [
      "Un identifiant aléatoire créé par le serveur",
      "Le nom exact choisi par l’expéditeur",
      "Le prénom de l’utilisateur suivi du nom",
      "Le titre de la page d’envoi du fichier"
    ],
    "e": "On évite ainsi collisions, traversée de répertoire et noms piégés.",
    "w": {
      "1": "Il peut contenir un chemin hostile.",
      "2": "Deux dépôts s’écraseraient.",
      "3": "Il serait identique pour tous."
    }
  },
  {
    "id": "f-upload-q12",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-store",
      "f-upload-risk"
    ],
    "p": "Que peut provoquer un nom contenant « ../ » utilisé comme chemin ?",
    "o": [
      "Écrire hors du dossier prévu",
      "Accélérer l’enregistrement du fichier",
      "Chiffrer automatiquement le contenu",
      "Réduire la taille occupée sur disque"
    ],
    "e": "La séquence remonte dans l’arborescence et peut écraser un fichier sensible.",
    "w": {
      "1": "Le chemin n’influe pas sur la vitesse.",
      "2": "Aucun chiffrement n’est déclenché.",
      "3": "La taille reste identique."
    }
  },
  {
    "id": "f-upload-q13",
    "t": "short",
    "d": 2,
    "s": [
      "f-upload-store"
    ],
    "p": "Comment appelle-t-on l’attaque qui utilise ../ pour sortir d’un dossier ? (en anglais ou en français)",
    "a": [
      "traversée de répertoire",
      "path traversal",
      "traversée de chemin"
    ],
    "e": "La traversée de répertoire se prévient en ne construisant jamais de chemin avec une saisie."
  },
  {
    "id": "f-upload-q14",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-store"
    ],
    "p": "Où conserver les fichiers reçus ?",
    "o": [
      "Hors racine web, sans droit d’exécution",
      "Dans le dossier des scripts du site",
      "À côté du fichier de configuration",
      "Dans la racine web pour aller vite"
    ],
    "e": "Même un fichier malveillant ne peut alors pas être appelé ni exécuté directement.",
    "w": {
      "1": "Le serveur pourrait les interpréter.",
      "2": "Un écrasement serait critique.",
      "3": "Toute adresse les atteindrait."
    }
  },
  {
    "id": "f-upload-q15",
    "t": "truefalse",
    "d": 1,
    "s": [
      "f-upload-store"
    ],
    "p": "Le nom d’origine peut être conservé en base comme simple libellé échappé à l’affichage.",
    "v": true,
    "e": "Il sert à l’utilisateur sans jamais servir à construire un chemin sur le disque."
  },
  {
    "id": "f-upload-q16",
    "t": "single",
    "d": 3,
    "s": [
      "f-upload-serve"
    ],
    "p": "Pourquoi servir les fichiers reçus depuis un domaine distinct ?",
    "o": [
      "Un script n’accède pas à la session",
      "Les fichiers se compressent mieux ainsi",
      "Le stockage devient illimité",
      "La validation devient inutile"
    ],
    "e": "L’isolation par origine protège les cookies et les actions de l’utilisateur connecté.",
    "w": {
      "1": "La compression n’est pas en jeu.",
      "2": "Les quotas restent nécessaires.",
      "3": "Les contrôles restent utiles."
    }
  },
  {
    "id": "f-upload-q17",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-serve"
    ],
    "p": "À quoi sert l’en-tête X-Content-Type-Options: nosniff ?",
    "o": [
      "Empêcher le navigateur de deviner un autre type",
      "Interdire tout téléchargement depuis le site entier",
      "Chiffrer le fichier pendant son transport",
      "Effacer les métadonnées avant l’envoi"
    ],
    "e": "Un fichier annoncé comme image ne sera pas réinterprété comme du script.",
    "w": {
      "1": "Les téléchargements restent possibles.",
      "2": "Le chiffrement relève de TLS.",
      "3": "Un en-tête ne modifie pas le fichier."
    }
  },
  {
    "id": "f-upload-q18",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-serve"
    ],
    "p": "Quel en-tête incite le navigateur à enregistrer plutôt qu’afficher ?",
    "o": [
      "Content-Disposition: attachment",
      "Cache-Control: public",
      "Accept-Language: fr",
      "Referrer-Policy: strict-origin-when-cross-origin"
    ],
    "e": "La disposition attachment évite d’interpréter le contenu dans la page.",
    "w": {
      "1": "Il gouverne la mise en cache.",
      "2": "Il exprime une préférence de langue.",
      "3": "Il règle l’information sur la provenance."
    }
  },
  {
    "id": "f-upload-q19",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-serve",
      "f-upload-risk"
    ],
    "p": "Un fichier SVG peut contenir du script.",
    "v": true,
    "e": "SVG est un format XML actif : affiché sur votre domaine, son script peut s’exécuter."
  },
  {
    "id": "f-upload-q20",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-serve"
    ],
    "p": "Les adresses de fichiers sont aléatoires et longues. Faut-il encore contrôler l’accès ?",
    "o": [
      "Oui, une adresse peut fuiter ou être partagée",
      "Non, personne ne peut la deviner un jour",
      "Non, le HTTPS remplace ce contrôle",
      "Oui, mais seulement pour les images"
    ],
    "e": "Historique, journaux et messages transmettent des adresses : le droit doit être vérifié.",
    "w": {
      "1": "Deviner n’est pas le seul moyen de l’obtenir.",
      "2": "TLS protège le trajet, pas l’autorisation.",
      "3": "Tout type de fichier peut être sensible."
    }
  },
  {
    "id": "f-upload-q21",
    "t": "single",
    "d": 3,
    "s": [
      "f-upload-serve"
    ],
    "p": "En changeant le numéro d’une facture dans l’adresse, on voit celle d’un autre. Quel défaut ?",
    "o": [
      "Contrôle d’accès défaillant",
      "Injection de commandes dans le système",
      "Certificat du serveur arrivé à expiration",
      "Manque de compression des réponses"
    ],
    "e": "Le serveur ne vérifie pas que la ressource appartient à la personne qui la demande.",
    "w": {
      "1": "Aucune commande n’est injectée.",
      "2": "Le certificat n’intervient pas.",
      "3": "La performance n’est pas concernée."
    }
  },
  {
    "id": "f-upload-q22",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-limit"
    ],
    "p": "Pourquoi fixer un quota par compte ?",
    "o": [
      "Éviter qu’un seul compte remplisse le disque",
      "Obliger chacun à envoyer des fichiers",
      "Rendre les fichiers publics pour tous",
      "Remplacer les sauvegardes du service"
    ],
    "e": "La limite protège la disponibilité du service pour tous les autres utilisateurs.",
    "w": {
      "1": "Un quota borne, il n’oblige pas.",
      "2": "La visibilité n’est pas en cause.",
      "3": "Aucune copie n’est produite."
    }
  },
  {
    "id": "f-upload-q23",
    "t": "multi",
    "d": 2,
    "s": [
      "f-upload-limit"
    ],
    "p": "Que limiter lors de l’extraction d’une archive ? (plusieurs réponses)",
    "o": [
      "La taille décompressée",
      "Le nombre d’entrées",
      "Les chemins sortant du dossier",
      "La langue des noms de fichiers",
      "L’heure d’envoi de l’archive"
    ],
    "k": 3,
    "e": "Ces bornes préviennent la saturation et l’écriture hors de la zone prévue.",
    "w": {
      "3": "La langue ne crée pas de danger.",
      "4": "L’horaire ne borne rien."
    }
  },
  {
    "id": "f-upload-q24",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-limit"
    ],
    "p": "Un antivirus détecte à coup sûr tout fichier malveillant.",
    "v": false,
    "e": "Il réduit le risque mais manque des menaces récentes ou ciblées."
  },
  {
    "id": "f-upload-q25",
    "t": "short",
    "d": 2,
    "s": [
      "f-upload-limit"
    ],
    "p": "Comment appelle-t-on la zone où un fichier attend la fin des contrôles ? (un mot)",
    "a": [
      "quarantaine",
      "quarantine"
    ],
    "e": "La quarantaine évite qu’un fichier soit téléchargé avant d’avoir été analysé."
  },
  {
    "id": "f-upload-q26",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-limit"
    ],
    "p": "Que journaliser lors d’un dépôt ?",
    "o": [
      "Compte, taille, identifiant et décision",
      "Le contenu complet de chaque fichier",
      "Le mot de passe de la personne",
      "Rien, pour gagner de la place"
    ],
    "e": "On peut enquêter sur un abus sans recopier des données sensibles dans les journaux.",
    "w": {
      "1": "Les journaux deviendraient sensibles.",
      "2": "Un secret ne se journalise pas.",
      "3": "Toute enquête serait impossible."
    }
  },
  {
    "id": "f-upload-q27",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-limit",
      "f-upload-store"
    ],
    "p": "Que faire des fichiers devenus inutiles ?",
    "o": [
      "Les supprimer selon une durée définie",
      "Les garder pour toujours par prudence",
      "Les publier pour libérer des droits",
      "Les renommer avec le nom d’origine"
    ],
    "e": "Ce qu’on ne conserve plus ne peut plus fuiter ni occuper d’espace.",
    "w": {
      "1": "Le risque de fuite s’accumulerait.",
      "2": "La publication exposerait les données.",
      "3": "Cela ne les retire pas."
    }
  },
  {
    "id": "f-upload-q28",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-risk",
      "f-upload-validate"
    ],
    "p": "Qui décide des formats acceptés par la fonction de dépôt ?",
    "o": [
      "Le besoin réel, documenté par l’équipe",
      "Chaque expéditeur au moment d’envoyer",
      "Le navigateur utilisé par le visiteur",
      "La taille du disque disponible ce jour"
    ],
    "e": "Moins il y a de formats, moins il y a de traitements et de surprises possibles.",
    "w": {
      "1": "L’expéditeur n’est pas de confiance.",
      "2": "Le navigateur ne fixe pas la politique.",
      "3": "La place ne définit pas le besoin."
    }
  },
  {
    "id": "f-upload-q29",
    "t": "open",
    "d": 3,
    "s": [
      "f-upload-store",
      "f-upload-serve"
    ],
    "p": "Décrivez le parcours sûr d’un justificatif, de l’envoi au téléchargement.",
    "m": "Liste de formats, limite de taille, signature, quarantaine et analyse, nom aléatoire, stockage hors racine web, contrôle du propriétaire à chaque lecture, en-têtes attachment et nosniff, journal et durée de conservation.",
    "c": [
      "Contrôles à la réception",
      "Stockage et nommage sûrs",
      "Accès vérifié et en-têtes"
    ],
    "e": "Plusieurs barrières indépendantes évitent qu’une seule erreur suffise."
  },
  {
    "id": "f-upload-q30",
    "t": "open",
    "d": 2,
    "s": [
      "f-upload-validate",
      "f-upload-risk"
    ],
    "p": "Un développeur dit : « on vérifie l’extension, c’est bon ». Répondez.",
    "m": "L’extension ne prouve pas le contenu et le nom est falsifiable. Ajouter signature, réencodage, limites, nom aléatoire, stockage sans exécution et contrôle d’accès.",
    "c": [
      "Explique la falsification possible",
      "Propose des contrôles complémentaires",
      "Traite stockage ou diffusion"
    ],
    "e": "La défense en profondeur vaut mieux qu’un filtre unique et facile à tromper."
  },
  {
    "id": "f-upload-q31",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-risk",
      "f-upload-serve"
    ],
    "p": "Comment tester le contrôle d’accès d’un dépôt sur votre application ?",
    "o": [
      "Lire le fichier d’un compte avec un autre",
      "Envoyer deux fois le même fichier",
      "Vider le cache du navigateur utilisé",
      "Changer la langue de l’interface web"
    ],
    "e": "Le second compte doit recevoir un refus : c’est le résultat attendu écrit d’avance.",
    "w": {
      "1": "Cela ne vérifie aucun droit.",
      "2": "Le cache ne décide pas de l’accès.",
      "3": "La langue n’a pas d’effet sur les droits."
    }
  },
  {
    "id": "f-upload-q32",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-validate",
      "f-upload-limit"
    ],
    "p": "Décoder une image aux dimensions démesurées peut épuiser la mémoire du serveur.",
    "v": true,
    "e": "Il faut borner les dimensions avant le décodage complet, pas seulement le poids."
  },
  {
    "id": "f-upload-q33",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-store",
      "f-upload-serve"
    ],
    "p": "Rendre un dossier de dépôt exécutable simplifie la sécurité.",
    "v": false,
    "e": "C’est la condition qui permet à un fichier envoyé de devenir une commande."
  },
  {
    "id": "f-upload-q34",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-risk"
    ],
    "p": "Sur quelles applications essayer des fichiers de test hostiles ?",
    "o": [
      "Les vôtres ou avec autorisation écrite",
      "N’importe quel site public accessible",
      "Celles des concurrents directs seulement",
      "Les sites sans formulaire de contact"
    ],
    "e": "Tester sans autorisation est illégal, même avec de bonnes intentions.",
    "w": {
      "1": "L’accessibilité ne vaut pas autorisation.",
      "2": "La concurrence ne donne aucun droit.",
      "3": "Un formulaire absent n’autorise rien."
    }
  },
  {
    "id": "f-upload-q35",
    "t": "single",
    "d": 3,
    "s": [
      "f-upload-validate",
      "f-upload-store"
    ],
    "p": "Un fichier commence comme une image mais contient ensuite du code. Quelle défense est la plus robuste ?",
    "o": [
      "Réencoder et stocker sans exécution",
      "Vérifier seulement les premiers octets",
      "Regarder uniquement l’extension finale",
      "Demander à l’expéditeur de confirmer"
    ],
    "e": "Le réencodage jette le code ajouté et, à défaut, rien ne l’exécuterait.",
    "w": {
      "1": "Les premiers octets sont ceux d’une image.",
      "2": "L’extension ne révèle pas le contenu.",
      "3": "L’expéditeur peut être l’attaquant."
    }
  },
  {
    "id": "f-upload-q36",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-limit",
      "f-upload-risk"
    ],
    "p": "Pourquoi rejouer les tests de dépôt après un changement de serveur ?",
    "o": [
      "Une règle peut avoir rendu le dossier exécutable",
      "Les fichiers changent d’extension tout seuls",
      "Les utilisateurs perdent leur mot de passe",
      "Le format des images devient obsolète"
    ],
    "e": "La protection dépend de la configuration, qui peut changer sans que le code bouge.",
    "w": {
      "1": "Aucun renommage spontané n’a lieu.",
      "2": "Les comptes ne sont pas touchés.",
      "3": "Un changement de serveur ne périme aucun format."
    }
  },
  {
    "id": "f-upload-q37",
    "t": "truefalse",
    "d": 2,
    "s": [
      "f-upload-limit",
      "f-upload-validate"
    ],
    "p": "La bibliothèque qui décode les images doit être tenue à jour.",
    "v": true,
    "e": "Elle traite des données hostiles : une faille dans le décodage est exploitable."
  },
  {
    "id": "f-upload-q38",
    "t": "single",
    "d": 2,
    "s": [
      "f-upload-serve",
      "f-upload-limit"
    ],
    "p": "Un fichier illicite est signalé. Que faut-il avoir prévu ?",
    "o": [
      "Un retrait rapide, caches compris",
      "Une attente jusqu’au prochain audit",
      "Une suppression de tous les comptes",
      "Un simple renommage du fichier"
    ],
    "e": "Des copies peuvent rester en cache : il faut savoir qui agit et comment les purger.",
    "w": {
      "1": "Le fichier resterait diffusé.",
      "2": "La mesure serait sans proportion.",
      "3": "Le contenu resterait accessible à sa nouvelle adresse."
    }
  },
  {
    "id": "f-upload-q39",
    "t": "single",
    "d": 1,
    "s": [
      "f-upload-risk",
      "f-upload-limit"
    ],
    "p": "Que peuvent signaler des refus répétés sur la même extension ?",
    "o": [
      "Un essai d’abus ou un besoin mal compris",
      "Une panne certaine du disque du serveur",
      "Une amélioration de la vitesse du site",
      "La fin de validité du nom de domaine"
    ],
    "e": "Les deux lectures méritent un regard humain avant de bloquer ou d’élargir la liste.",
    "w": {
      "1": "Un refus n’est pas une erreur matérielle.",
      "2": "Il ne mesure aucune performance.",
      "3": "Le domaine n’intervient pas."
    }
  },
  {
    "id": "f-upload-q40",
    "t": "short",
    "d": 2,
    "s": [
      "f-upload-serve"
    ],
    "p": "Quelle valeur de Content-Disposition demande d’enregistrer le fichier ? (un mot)",
    "a": [
      "attachment"
    ],
    "e": "Avec attachment, le navigateur propose l’enregistrement au lieu d’afficher le contenu."
  }
];
