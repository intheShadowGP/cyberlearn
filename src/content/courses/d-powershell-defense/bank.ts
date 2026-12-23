import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "d-ps-q1",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-pipeline"
    ],
    "p": "Que transmet le pipeline de PowerShell ?",
    "o": [
      "Des objets avec leurs propriétés",
      "Uniquement des lignes de texte brut à découper",
      "Des fichiers copiés sur disque",
      "Des images de l’écran courant"
    ],
    "e": "La commande suivante accède directement aux propriétés, sans découper du texte.",
    "w": {
      "1": "C’est le modèle d’autres interpréteurs.",
      "2": "Rien n’est écrit sur le disque.",
      "3": "Aucune capture n’a lieu."
    }
  },
  {
    "id": "d-ps-q2",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-pipeline"
    ],
    "p": "Quelle commande montre les propriétés d’un objet ?",
    "o": [
      "Get-Member",
      "Get-Command",
      "Get-History",
      "Get-Location"
    ],
    "e": "Get-Member liste les propriétés et méthodes des objets reçus.",
    "w": {
      "1": "Elle recherche des commandes.",
      "2": "Elle rappelle les commandes tapées.",
      "3": "Elle donne le dossier courant."
    }
  },
  {
    "id": "d-ps-q3",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-pipeline"
    ],
    "p": "Quelle expression ne garde que les services démarrés ?",
    "o": [
      "Where-Object Status -eq 'Running'",
      "Sort-Object Status -Descending",
      "Select-Object -First Running",
      "Get-Member -Name Running -All"
    ],
    "e": "Where-Object filtre selon la valeur d’une propriété. Le reste des objets est écarté.",
    "w": {
      "1": "Elle trie sans rien retirer.",
      "2": "First attend un nombre.",
      "3": "Elle inspecte la structure, pas les valeurs."
    }
  },
  {
    "id": "d-ps-q4",
    "t": "truefalse",
    "d": 1,
    "s": [
      "d-ps-pipeline"
    ],
    "p": "Les cmdlets suivent généralement la forme verbe-nom.",
    "v": true,
    "e": "Cette convention aide à deviner et à retrouver les commandes. Get-Process et Stop-Service en sont des exemples."
  },
  {
    "id": "d-ps-q5",
    "t": "short",
    "d": 1,
    "s": [
      "d-ps-pipeline"
    ],
    "p": "Quelle commande affiche l’aide d’une autre commande ?",
    "a": [
      "Get-Help"
    ],
    "e": "Get-Help explique la syntaxe et donne des exemples. Ajoutez -Examples pour voir des cas concrets."
  },
  {
    "id": "d-ps-q6",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "Pourquoi utiliser -FilterHashtable avec Get-WinEvent ?",
    "o": [
      "Le filtrage se fait à la source, plus vite",
      "Il efface les événements qui viennent d’être lus",
      "Il active l’audit manquant",
      "Il évite les droits nécessaires"
    ],
    "e": "Seuls les événements utiles sont chargés. Le gain est net sur un journal volumineux.",
    "w": {
      "1": "La lecture ne supprime rien.",
      "2": "Un filtre ne change pas la configuration.",
      "3": "Les droits restent exigés."
    }
  },
  {
    "id": "d-ps-q7",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "À quoi sert un état de référence ?",
    "o": [
      "Repérer ce qui a changé depuis un état sain",
      "Restaurer les fichiers effacés par une attaque",
      "Bloquer les programmes inconnus",
      "Chiffrer les comptes locaux"
    ],
    "e": "Sans comparaison, un service malveillant ressemble aux autres. L’écart est ce qu’il faut expliquer.",
    "w": {
      "1": "Comparer deux relevés ne rend aucun fichier perdu.",
      "2": "Un relevé n’empêche rien.",
      "3": "Il ne chiffre aucun compte."
    }
  },
  {
    "id": "d-ps-q8",
    "t": "multi",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "Que relever lors d’un inventaire de défense ? (plusieurs réponses)",
    "o": [
      "Les administrateurs locaux",
      "Les tâches planifiées",
      "Les programmes à l’écoute",
      "L’historique de navigation de chacun",
      "Les documents personnels"
    ],
    "k": 3,
    "e": "Ces trois points touchent aux droits, à la persistance et à l’exposition. Relevez-les à la même fréquence.",
    "w": {
      "3": "Intrusif et hors du besoin d’un inventaire.",
      "4": "Leur contenu n’est pas un inventaire système."
    }
  },
  {
    "id": "d-ps-q9",
    "t": "short",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "Quelle cmdlet lit les journaux d’événements avec un filtre efficace ?",
    "a": [
      "Get-WinEvent"
    ],
    "e": "Get-WinEvent remplace avantageusement les anciennes commandes de lecture."
  },
  {
    "id": "d-ps-q10",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "La lecture du journal Sécurité exige généralement des droits élevés.",
    "v": true,
    "e": "Ce journal contient des informations sensibles sur les connexions. Lancez la console avec les droits adaptés."
  },
  {
    "id": "d-ps-q11",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-policy"
    ],
    "p": "La stratégie d’exécution est-elle une barrière de sécurité ?",
    "o": [
      "Non, elle évite surtout les exécutions par erreur",
      "Oui, aucun script ne peut jamais franchir ce réglage",
      "Oui, elle chiffre tous les scripts",
      "Non, elle ne fait strictement rien"
    ],
    "e": "Microsoft indique elle-même qu’un utilisateur peut la contourner. Elle reste utile contre les erreurs.",
    "w": {
      "1": "Des contournements sont connus et documentés.",
      "2": "Aucun chiffrement n’intervient.",
      "3": "Elle empêche bien des lancements accidentels."
    }
  },
  {
    "id": "d-ps-q12",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-policy"
    ],
    "p": "Que demande la valeur RemoteSigned ?",
    "o": [
      "Une signature pour les scripts téléchargés",
      "Une signature pour absolument aucun des scripts",
      "L’interdiction de tout script",
      "Un mot de passe à chaque ligne"
    ],
    "e": "Les scripts locaux peuvent s’exécuter sans signature. Un script téléchargé non signé est refusé.",
    "w": {
      "1": "C’est le comportement d’Unrestricted ou Bypass.",
      "2": "C’est la valeur Restricted.",
      "3": "Aucune valeur ne fait cela."
    }
  },
  {
    "id": "d-ps-q13",
    "t": "single",
    "d": 3,
    "s": [
      "d-ps-policy"
    ],
    "p": "Comment restreindre réellement ce que PowerShell peut faire sur un poste ?",
    "o": [
      "Par un contrôle d’application",
      "Par la seule stratégie d’exécution",
      "En renommant powershell.exe",
      "En supprimant le raccourci du menu"
    ],
    "e": "App Control ou AppLocker décident ce qui peut s’exécuter et imposent le langage contraint.",
    "w": {
      "1": "Elle se contourne facilement.",
      "2": "Le moteur reste accessible autrement.",
      "3": "Le programme reste exécutable autrement."
    }
  },
  {
    "id": "d-ps-q14",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-policy"
    ],
    "p": "Une signature valide prouve qu’un script est inoffensif.",
    "v": false,
    "e": "Elle prouve l’éditeur et l’intégrité, pas l’intention ni la qualité. Un éditeur de confiance peut se tromper."
  },
  {
    "id": "d-ps-q15",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-logging"
    ],
    "p": "Qu’enregistre la journalisation des blocs de script ?",
    "o": [
      "Le code réellement exécuté",
      "Uniquement le nom des scripts lancés",
      "Les images des fenêtres ouvertes",
      "La liste des mises à jour"
    ],
    "e": "Même un code encodé apparaît une fois décodé pour être exécuté. L’événement associé porte le numéro 4104.",
    "w": {
      "1": "Elle consigne le contenu du code, pas son seul nom.",
      "2": "Aucune capture d’écran.",
      "3": "Les mises à jour ont leur journal."
    }
  },
  {
    "id": "d-ps-q16",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-logging"
    ],
    "p": "Pourquoi protéger les journaux PowerShell ?",
    "o": [
      "Ils peuvent contenir des secrets tapés",
      "Ils sont modifiables par tous par défaut",
      "Ils suppriment les fichiers lus",
      "Ils désactivent l’antivirus"
    ],
    "e": "Un mot de passe passé en clair dans une commande y figure. Limitez qui peut les lire.",
    "w": {
      "1": "Le journal d’événements restreint son écriture.",
      "2": "La journalisation ne supprime rien.",
      "3": "Elle ne touche pas à la protection."
    }
  },
  {
    "id": "d-ps-q17",
    "t": "single",
    "d": 3,
    "s": [
      "d-ps-logging"
    ],
    "p": "Pourquoi désactiver PowerShell 2.0 là où il existe ?",
    "o": [
      "Il échappe aux journalisations récentes",
      "Il est seulement beaucoup plus lent à démarrer",
      "Il empêche les mises à jour",
      "Il remplace le pare-feu"
    ],
    "e": "Un attaquant peut le demander pour éviter les protections ajoutées ensuite.",
    "w": {
      "1": "La lenteur n’est pas le sujet.",
      "2": "Les mises à jour ne dépendent pas de lui.",
      "3": "Cet ancien moteur ne filtre aucun trafic entre les machines."
    }
  },
  {
    "id": "d-ps-q18",
    "t": "multi",
    "d": 2,
    "s": [
      "d-ps-logging"
    ],
    "p": "Quels comportements méritent une vérification ? (plusieurs réponses)",
    "o": [
      "Une commande encodée",
      "Un lancement depuis un document",
      "Un téléchargement exécuté aussitôt",
      "L’affichage de la date",
      "La demande d’aide d’une commande"
    ],
    "k": 3,
    "e": "Ces formes sont fréquentes dans les abus, même si des outils légitimes les emploient.",
    "w": {
      "3": "Action banale et sans risque.",
      "4": "Consulter l’aide est normal."
    }
  },
  {
    "id": "d-ps-q19",
    "t": "short",
    "d": 3,
    "s": [
      "d-ps-logging"
    ],
    "p": "Quel sigle désigne l’interface qui permet à l’antivirus d’examiner un script à l’exécution ?",
    "a": [
      "AMSI"
    ],
    "e": "AMSI, Antimalware Scan Interface, voit le contenu au moment où il va s’exécuter."
  },
  {
    "id": "d-ps-q20",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-safe"
    ],
    "p": "Que fait le paramètre -WhatIf ?",
    "o": [
      "Il montre l’effet sans l’appliquer",
      "Il demande un mot de passe avant de continuer",
      "Il annule la dernière commande",
      "Il chiffre la sortie"
    ],
    "e": "On vérifie la cible avant une modification. Toutes les commandes ne le gèrent pas.",
    "w": {
      "1": "Aucune saisie n’est demandée.",
      "2": "Il n’y a pas d’annulation.",
      "3": "La sortie reste lisible."
    }
  },
  {
    "id": "d-ps-q21",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-safe"
    ],
    "p": "Où placer le mot de passe nécessaire à un script planifié ?",
    "o": [
      "Dans un coffre, jamais dans le script",
      "En clair, tout au début du fichier du script",
      "Dans un commentaire masqué",
      "Dans le nom du fichier"
    ],
    "e": "Un secret écrit dans le code est lu par quiconque lit le fichier et ses copies.",
    "w": {
      "1": "Il serait exposé à tous les lecteurs.",
      "2": "Un commentaire n’est pas masqué.",
      "3": "Le nom est visible partout."
    }
  },
  {
    "id": "d-ps-q22",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-safe"
    ],
    "p": "Qu’apporte JEA ?",
    "o": [
      "Une liste de commandes permises à un rôle",
      "Les droits complets pour toute l’équipe de support",
      "La suppression des journaux ensuite",
      "Un antivirus supplémentaire"
    ],
    "e": "La personne réalise sa tâche sans devenir administratrice. Les commandes non listées sont refusées.",
    "w": {
      "1": "C’est l’inverse de son objectif.",
      "2": "La transcription reste possible.",
      "3": "JEA restreint des droits mais ne recherche aucun programme malveillant."
    }
  },
  {
    "id": "d-ps-q23",
    "t": "truefalse",
    "d": 1,
    "s": [
      "d-ps-safe"
    ],
    "p": "Exécuter d’un seul trait un script téléchargé est une bonne pratique.",
    "v": false,
    "e": "On ne peut rien vérifier : il faut le télécharger, le lire, puis décider. Lisez aussi ce que le script télécharge ensuite."
  },
  {
    "id": "d-ps-q24",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "p": "Pourquoi protéger le dossier d’un inventaire exporté ?",
    "o": [
      "Il décrit ce qu’un attaquant voudrait savoir",
      "Il modifie les services qui figurent dans la liste",
      "Il contient toujours le code source",
      "Il bloque les mises à jour"
    ],
    "e": "Comptes, services et écoutes forment une carte du système. Traitez-le comme un document sensible.",
    "w": {
      "1": "Un fichier CSV ne change rien.",
      "2": "Il ne contient pas de code.",
      "3": "Sa présence n’empêche rien."
    }
  },
  {
    "id": "d-ps-q25",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "Quelle cmdlet exécute une commande sur plusieurs machines distantes ?",
    "o": [
      "Invoke-Command",
      "Invoke-Item",
      "Start-Process -Wait",
      "Get-Item"
    ],
    "e": "Invoke-Command renvoie des objets qui indiquent leur machine d’origine. Le nom figure dans la propriété PSComputerName.",
    "w": {
      "1": "Elle ouvre un élément avec son programme.",
      "2": "Elle démarre un programme.",
      "3": "Elle lit un élément."
    }
  },
  {
    "id": "d-ps-q26",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-safe",
      "d-ps-logging"
    ],
    "p": "La gestion à distance doit être limitée aux postes d’administration et journalisée.",
    "v": true,
    "e": "Ce canal sert aussi aux déplacements latéraux d’un intrus. Relisez ces journaux régulièrement et alertez sur l’inhabituel."
  },
  {
    "id": "d-ps-q27",
    "t": "open",
    "d": 2,
    "s": [
      "d-ps-logging",
      "d-ps-policy"
    ],
    "p": "On vous demande de « bloquer PowerShell ». Que répondez-vous ?",
    "m": "Il sert à l’administration et le bloquer par la seule stratégie d’exécution ne protège pas. Proposer contrôle d’application et langage contraint, journalisation des blocs et transcription, désactivation de la version 2.0, délégation JEA.",
    "c": [
      "Écarte la stratégie d’exécution comme protection",
      "Propose restriction et journalisation",
      "Préserve les usages légitimes"
    ],
    "e": "La bonne réponse limite et rend visible plutôt que de promettre un blocage illusoire."
  },
  {
    "id": "d-ps-q28",
    "t": "open",
    "d": 3,
    "s": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "p": "Concevez un script qui désactive des comptes inactifs sans provoquer d’accident.",
    "m": "Lister d’abord, exclure les comptes de service et de secours, proposer -WhatIf, faire approuver la liste, désactiver plutôt que supprimer, journaliser et prévoir le retour arrière.",
    "c": [
      "Simulation et validation avant action",
      "Exclusions des comptes particuliers",
      "Action réversible et tracée"
    ],
    "e": "Un script agit vite et sur tout : les garde-fous doivent précéder la première exécution."
  },
  {
    "id": "d-ps-q29",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-pipeline",
      "d-ps-inventory"
    ],
    "p": "Que fait « Sort-Object CPU -Descending | Select-Object -First 5 » ?",
    "o": [
      "Garde les cinq processus les plus consommateurs",
      "Arrête les cinq premiers processus de la liste affichée",
      "Supprime les processus inactifs",
      "Crée cinq nouveaux processus"
    ],
    "e": "Trier puis prendre les premiers ne fait que lire et afficher. Aucune modification du système n’a lieu.",
    "w": {
      "1": "Aucune commande d’arrêt n’est présente.",
      "2": "Rien n’est supprimé.",
      "3": "Aucun programme n’est lancé."
    }
  },
  {
    "id": "d-ps-q30",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-logging"
    ],
    "p": "Une commande encodée reste invisible même avec la journalisation des blocs de script.",
    "v": false,
    "e": "Le code est consigné au moment de son exécution, donc après décodage. Activez ce réglage sur tous les postes et serveurs concernés."
  },
  {
    "id": "d-ps-q31",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-policy",
      "d-ps-safe"
    ],
    "p": "Vous trouvez un script non signé envoyé par courriel. Que faites-vous ?",
    "o": [
      "Ne pas l’exécuter, le signaler et l’examiner isolément",
      "Passer la stratégie à Bypass afin de pouvoir l’essayer",
      "L’exécuter en administrateur pour voir ce qu’il fait",
      "Le transférer à toute l’équipe pour avis"
    ],
    "e": "Un script reçu sans vérification est un risque d’hameçonnage classique.",
    "w": {
      "1": "On retirerait la seule retenue.",
      "2": "Le dommage serait maximal.",
      "3": "Le risque se diffuserait."
    }
  },
  {
    "id": "d-ps-q32",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "Une requête sur le journal ne renvoie rien. Quelle conclusion est prudente ?",
    "o": [
      "Vérifier droits, audit et taille du journal",
      "Aucun événement de ce type n’a jamais eu lieu",
      "Le poste est définitivement sain",
      "La commande a effacé les traces"
    ],
    "e": "Une absence de résultat peut venir d’une limite de collecte et non d’une absence de faits.",
    "w": {
      "1": "La requête ne voit que ce qui est conservé.",
      "2": "Un seul journal ne permet pas ce verdict.",
      "3": "La lecture ne modifie pas le journal."
    }
  },
  {
    "id": "d-ps-q33",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-inventory"
    ],
    "p": "Des horloges désynchronisées peuvent fausser l’ordre d’une chronologie.",
    "v": true,
    "e": "Quelques minutes d’écart suffisent à inverser la cause et l’effet entre deux machines."
  },
  {
    "id": "d-ps-q34",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-safe"
    ],
    "p": "Avant de désactiver un compte suspect pendant une enquête, que faire ?",
    "o": [
      "Relever les éléments et faire valider",
      "Le supprimer aussitôt sans rien noter",
      "Prévenir le compte par message",
      "Effacer le journal Sécurité"
    ],
    "e": "L’action modifie le système et peut alerter un intrus : on documente puis on décide.",
    "w": {
      "1": "La suppression ferait perdre des informations.",
      "2": "Un intrus serait averti aussitôt.",
      "3": "On détruirait les preuves de l’affaire."
    }
  },
  {
    "id": "d-ps-q35",
    "t": "single",
    "d": 1,
    "s": [
      "d-ps-safe",
      "d-ps-inventory"
    ],
    "p": "À quoi sert un registre des changements face à un service inconnu ?",
    "o": [
      "Dire si son ajout était prévu et par qui",
      "Arrêter le service automatiquement",
      "Chiffrer le programme du service",
      "Remplacer les journaux du système"
    ],
    "e": "Il évite de traiter en attaque un outil d’exploitation installé à la demande.",
    "w": {
      "1": "Un document n’agit pas sur le système.",
      "2": "Aucun chiffrement n’est en jeu.",
      "3": "Les journaux restent nécessaires."
    }
  },
  {
    "id": "d-ps-q36",
    "t": "truefalse",
    "d": 2,
    "s": [
      "d-ps-logging"
    ],
    "p": "Envoyer les journaux vers un serveur central aide à les préserver.",
    "v": true,
    "e": "Un intrus qui nettoie la machine n’atteint pas forcément la copie distante."
  },
  {
    "id": "d-ps-q37",
    "t": "single",
    "d": 2,
    "s": [
      "d-ps-pipeline",
      "d-ps-safe"
    ],
    "p": "Pourquoi versionner les scripts d’enquête dans un dépôt ?",
    "o": [
      "Savoir quelle version a produit un relevé",
      "Les exécuter sans aucun droit particulier",
      "Masquer leur contenu au reste de l’équipe",
      "Éviter toute relecture par un collègue"
    ],
    "e": "L’historique rend les résultats explicables et les corrections partagées.",
    "w": {
      "1": "Les droits dépendent du compte utilisé.",
      "2": "Un dépôt facilite au contraire la lecture.",
      "3": "La relecture est justement un bénéfice."
    }
  },
  {
    "id": "d-ps-q38",
    "t": "short",
    "d": 2,
    "s": [
      "d-ps-policy"
    ],
    "p": "Quel mode de langage un contrôle d’application peut-il imposer à PowerShell ? (un adjectif)",
    "a": [
      "contraint",
      "constrained",
      "restreint"
    ],
    "e": "Le mode de langage contraint limite l’accès aux fonctions les plus puissantes."
  },
  {
    "id": "d-ps-q39",
    "t": "single",
    "d": 3,
    "s": [
      "d-ps-logging",
      "d-ps-safe"
    ],
    "p": "La transcription est active mais son dossier est modifiable par tous. Quel problème ?",
    "o": [
      "Les traces peuvent être lues ou altérées",
      "La transcription devient plus rapide",
      "Les scripts ne peuvent plus démarrer",
      "La signature devient obligatoire"
    ],
    "e": "Il faut restreindre lecture et écriture, sinon la trace ne protège ni les secrets ni la preuve.",
    "w": {
      "1": "Les droits n’agissent pas sur la vitesse.",
      "2": "L’exécution n’est pas concernée.",
      "3": "Aucune stratégie n’est changée."
    }
  },
  {
    "id": "d-ps-q40",
    "t": "multi",
    "d": 2,
    "s": [
      "d-ps-safe"
    ],
    "p": "Quelles précautions pour un script qui modifie des machines ? (plusieurs réponses)",
    "o": [
      "Une simulation préalable",
      "Une relecture par un collègue",
      "Un essai sur une machine de test",
      "Un mot de passe écrit dedans",
      "Des erreurs toujours masquées"
    ],
    "k": 3,
    "e": "Ces étapes découvrent les erreurs avant qu’elles ne touchent tout le parc.",
    "w": {
      "3": "Le secret serait exposé à tous.",
      "4": "On ne saurait plus ce qui a échoué."
    }
  }
];
