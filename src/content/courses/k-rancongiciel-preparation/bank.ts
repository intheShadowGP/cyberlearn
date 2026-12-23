import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "k-ransom-q1",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-chain"
    ],
    "p": "Que désigne la « double extorsion » ?",
    "o": [
      "Bloquer les données et menacer de les publier",
      "Demander deux fois de suite le même mot de passe",
      "Attaquer deux entreprises à la fois",
      "Chiffrer deux fois le même fichier"
    ],
    "e": "La restauration ne suffit plus à écarter la menace de divulgation.",
    "w": {
      "1": "Il s’agit de données, pas de saisie.",
      "2": "Le nombre de victimes n’est pas en cause.",
      "3": "La répétition du chiffrement n’ajoute aucune menace."
    }
  },
  {
    "id": "k-ransom-q2",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-chain"
    ],
    "p": "À quel moment de l’attaque a généralement lieu le chiffrement ?",
    "o": [
      "À la fin, après exploration et copie",
      "Dès la toute première seconde qui suit l’accès",
      "Avant tout accès au réseau",
      "Seulement après le paiement"
    ],
    "e": "Le temps passé auparavant est une chance de détecter l’intrusion.",
    "w": {
      "1": "L’attaquant prépare d’abord son coup.",
      "2": "Sans accès, rien ne peut être chiffré.",
      "3": "Le paiement vient après le blocage."
    }
  },
  {
    "id": "k-ransom-q3",
    "t": "multi",
    "d": 1,
    "s": [
      "k-ransom-chain"
    ],
    "p": "Quels sont des accès initiaux fréquents ? (plusieurs réponses)",
    "o": [
      "Identifiants volés",
      "Hameçonnage",
      "Service exposé non corrigé",
      "Écran mal réglé",
      "Sauvegarde restaurée"
    ],
    "k": 3,
    "e": "Ces trois chemins reviennent régulièrement et se traitent par des mesures connues.",
    "w": {
      "3": "Il ne donne aucun accès.",
      "4": "C’est une étape de reprise, pas une porte d’entrée."
    }
  },
  {
    "id": "k-ransom-q4",
    "t": "truefalse",
    "d": 1,
    "s": [
      "k-ransom-chain"
    ],
    "p": "Les petites structures ne sont jamais visées par les rançongiciels.",
    "v": false,
    "e": "Beaucoup d’attaques sont opportunistes et frappent ce qui est vulnérable."
  },
  {
    "id": "k-ransom-q5",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-prevent"
    ],
    "p": "Quelle mesure protège le mieux un accès distant contre un mot de passe volé ?",
    "o": [
      "L’authentification multifacteur",
      "Une question secrète en plus",
      "Un changement de port seul",
      "Une adresse de site plus longue"
    ],
    "e": "Le mot de passe ne suffit plus à entrer. Préférez des méthodes résistantes à l’hameçonnage.",
    "w": {
      "1": "Elle se devine ou se vole comme un mot de passe.",
      "2": "Le service reste trouvé par balayage.",
      "3": "Cela n’authentifie personne."
    }
  },
  {
    "id": "k-ransom-q6",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-prevent"
    ],
    "p": "Que limite principalement le cloisonnement réseau ?",
    "o": [
      "La propagation entre les machines",
      "L’arrivée de courriels frauduleux venus de l’extérieur",
      "La création de mots de passe",
      "L’exploitation d’un mot de passe volé"
    ],
    "e": "Un poste compromis n’atteint que ce que sa zone autorise. Définissez les flux autorisés entre les zones.",
    "w": {
      "1": "Le filtrage de messagerie s’en charge.",
      "2": "Sans effet sur la politique de mots de passe.",
      "3": "Le second facteur répond à ce risque."
    }
  },
  {
    "id": "k-ransom-q7",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-prevent"
    ],
    "p": "Pourquoi un administrateur doit-il avoir un compte séparé pour ses courriels ?",
    "o": [
      "Un piège ouvert n’obtient pas ses privilèges",
      "Cela empêche tout message piégé d’arriver",
      "Cela supprime le besoin de sauvegardes",
      "Cela chiffre tous les messages"
    ],
    "e": "L’activité exposée se fait avec des droits ordinaires. Un compte à privilèges ne sert qu’à administrer.",
    "w": {
      "1": "La séparation ne filtre aucun courriel.",
      "2": "Les sauvegardes restent indispensables.",
      "3": "La séparation ne chiffre rien."
    }
  },
  {
    "id": "k-ransom-q8",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-prevent"
    ],
    "p": "Corriger en priorité les services exposés à Internet réduit un chemin d’entrée courant.",
    "v": true,
    "e": "Ces services sont sondés en permanence et exploités rapidement après publication d’une faille."
  },
  {
    "id": "k-ransom-q9",
    "t": "single",
    "d": 3,
    "s": [
      "k-ransom-prevent"
    ],
    "p": "Budget pour une seule action : accès distant sans second facteur ou fond d’écran de sensibilisation ?",
    "o": [
      "Ajouter le second facteur à l’accès distant",
      "Changer le port de l’accès distant",
      "Ne rien faire cette année",
      "Imposer un changement de mot de passe mensuel"
    ],
    "e": "La mesure ferme un chemin d’entrée réel et fréquent. Commencez par ce qui ouvre la porte.",
    "w": {
      "1": "Le service reste trouvé par balayage.",
      "2": "Le risque resterait entier.",
      "3": "Un secret volé reste utilisable entre deux changements."
    }
  },
  {
    "id": "k-ransom-q10",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-backup"
    ],
    "p": "Qu’est-ce qu’une sauvegarde immuable ?",
    "o": [
      "Une copie non modifiable avant échéance",
      "Une copie réalisée une seule fois pour toute la vie",
      "Une copie sans aucun chiffrement",
      "Une copie sur le même disque"
    ],
    "e": "Même un compte compromis ne peut ni l’effacer ni la chiffrer avant la date fixée.",
    "w": {
      "1": "La fréquence reste libre.",
      "2": "Le chiffrement est une question distincte.",
      "3": "Elle partagerait le sort de l’original."
    }
  },
  {
    "id": "k-ransom-q11",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-backup"
    ],
    "p": "Une sauvegarde est un partage monté en permanence sur le serveur. Quel est le risque ?",
    "o": [
      "Le rançongiciel la chiffre avec le reste",
      "Elle devient beaucoup trop rapide à consulter",
      "Elle ne peut plus être testée",
      "Elle change de format chaque nuit"
    ],
    "e": "Ce que le serveur peut écrire, le programme malveillant qui le contrôle le peut aussi.",
    "w": {
      "1": "La rapidité n’est pas un risque.",
      "2": "Un test reste possible.",
      "3": "Aucun changement de format n’a lieu."
    }
  },
  {
    "id": "k-ransom-q12",
    "t": "truefalse",
    "d": 1,
    "s": [
      "k-ransom-backup"
    ],
    "p": "Une sauvegarde jamais restaurée peut être considérée comme fiable.",
    "v": false,
    "e": "Seul un essai montre que les données et les applications reviennent. Restaurez régulièrement un échantillon réaliste."
  },
  {
    "id": "k-ransom-q13",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-backup"
    ],
    "p": "Que reconstruire en premier après une attaque généralisée ?",
    "o": [
      "Les identités et le réseau",
      "Les applications les moins utilisées",
      "Les archives les plus anciennes",
      "Le site vitrine avant tout"
    ],
    "e": "Les autres services dépendent de l’authentification et des communications. L’ordre se décide et s’écrit avant la crise.",
    "w": {
      "1": "Elles peuvent attendre.",
      "2": "Rien n’en dépend au démarrage.",
      "3": "Il ne permet pas de travailler."
    }
  },
  {
    "id": "k-ransom-q14",
    "t": "multi",
    "d": 2,
    "s": [
      "k-ransom-backup"
    ],
    "p": "Que vérifier lors d’un essai de restauration ? (plusieurs réponses)",
    "o": [
      "L’intégrité des données",
      "Le redémarrage des applications",
      "La durée nécessaire",
      "La taille des fichiers copiés",
      "La date d’achat du support"
    ],
    "k": 3,
    "e": "Données, fonctionnement et délai disent si les objectifs sont tenus. Notez les résultats et corrigez les écarts.",
    "w": {
      "3": "Elle ne prouve pas que l’on peut reprendre.",
      "4": "Elle ne dit rien du contenu restauré."
    }
  },
  {
    "id": "k-ransom-q15",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-detect"
    ],
    "p": "Quel signe doit alerter avant un chiffrement ?",
    "o": [
      "La suppression des clichés instantanés",
      "Une mise à jour planifiée pendant la nuit",
      "Une impression de rapport",
      "Une réunion d’équipe"
    ],
    "e": "L’attaquant retire les moyens de restauration locale juste avant d’agir.",
    "w": {
      "1": "C’est une opération normale.",
      "2": "Imprimer un document ne prépare en rien un chiffrement.",
      "3": "Sans trace technique."
    }
  },
  {
    "id": "k-ransom-q16",
    "t": "multi",
    "d": 2,
    "s": [
      "k-ransom-detect"
    ],
    "p": "Quels signes précurseurs surveiller ? (plusieurs réponses)",
    "o": [
      "De nouveaux comptes privilégiés",
      "La protection des postes désactivée",
      "Un volume sortant anormal",
      "Un redémarrage après mise à jour",
      "Une connexion aux heures de bureau"
    ],
    "k": 3,
    "e": "Ils traduisent une prise de contrôle et une exfiltration en préparation. Chacun mérite une alerte examinée rapidement.",
    "w": {
      "3": "C’est un comportement attendu et annoncé.",
      "4": "Isolément, elle n’a rien d’inhabituel."
    }
  },
  {
    "id": "k-ransom-q17",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-detect"
    ],
    "p": "Un outil suspect supprimé par l’antivirus clôt définitivement l’affaire.",
    "v": false,
    "e": "Sa présence indique un accès : il faut savoir comment il est arrivé. Remontez à la source avant de clore."
  },
  {
    "id": "k-ransom-q18",
    "t": "short",
    "d": 2,
    "s": [
      "k-ransom-detect"
    ],
    "p": "Comment appelle-t-on les images de volume que Windows utilise pour restaurer des fichiers ? (deux mots)",
    "a": [
      "clichés instantanés",
      "cliché instantané",
      "shadow copies"
    ],
    "e": "Leur suppression massive est un signal fort avant un chiffrement. Surveillez la commande qui les supprime."
  },
  {
    "id": "k-ransom-q19",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-respond"
    ],
    "p": "Première action sur une machine en cours de chiffrement ?",
    "o": [
      "L’isoler du réseau sans l’effacer",
      "La réinstaller immédiatement depuis le début",
      "Copier ses fichiers sur le serveur",
      "Attendre la fin du chiffrement"
    ],
    "e": "L’isolement limite la propagation et préserve les traces. N’éteignez pas sans avis si la mémoire compte.",
    "w": {
      "1": "On détruirait les preuves.",
      "2": "On propagerait peut-être la menace.",
      "3": "Les dégâts continueraient."
    }
  },
  {
    "id": "k-ransom-q20",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-respond"
    ],
    "p": "Que garantit le paiement d’une rançon ?",
    "o": [
      "Rien de certain",
      "Le retour de tous les fichiers",
      "La suppression des copies volées",
      "L’absence de nouvelle attaque"
    ],
    "e": "La clé peut ne pas fonctionner et les copies peuvent être conservées. Les autorités déconseillent de payer.",
    "w": {
      "1": "Aucun engagement n’est vérifiable.",
      "2": "On ne peut pas le contrôler.",
      "3": "Payer peut même désigner une bonne cible."
    }
  },
  {
    "id": "k-ransom-q21",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-respond"
    ],
    "p": "La messagerie interne reste un canal sûr pendant une attaque généralisée.",
    "v": false,
    "e": "Elle peut être indisponible ou lue par l’attaquant : il faut un canal de secours."
  },
  {
    "id": "k-ransom-q22",
    "t": "single",
    "d": 3,
    "s": [
      "k-ransom-respond"
    ],
    "p": "Après restauration, l’attaquant revient en trois jours. Cause la plus probable ?",
    "o": [
      "Secrets et point d’entrée inchangés",
      "Une sauvegarde qui était tout simplement trop récente",
      "Trop de comptes désactivés",
      "Cloisonnement devenu trop strict"
    ],
    "e": "Restaurer ramène le service, pas la sécurité : il faut fermer l’accès utilisé.",
    "w": {
      "1": "Une copie saine n’ouvre pas d’accès à elle seule.",
      "2": "Désactiver des comptes ne favorise pas un retour.",
      "3": "Un cloisonnement strict gênerait l’intrus."
    }
  },
  {
    "id": "k-ransom-q23",
    "t": "multi",
    "d": 2,
    "s": [
      "k-ransom-respond"
    ],
    "p": "Qui ou quoi prévoir dans le plan de crise ? (plusieurs réponses)",
    "o": [
      "Des contacts externes à jour",
      "Un canal de secours",
      "Les personnes qui décident",
      "Le montant à payer décidé d’avance",
      "La liste des futurs coupables"
    ],
    "k": 3,
    "e": "Contacts, communication et décision évitent d’improviser sous pression.",
    "w": {
      "3": "Le paiement est déconseillé et se décide sur les faits.",
      "4": "La crise demande des rôles, pas des reproches."
    }
  },
  {
    "id": "k-ransom-q24",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-respond"
    ],
    "p": "À quoi sert un exercice sur table ?",
    "o": [
      "Révéler les lacunes avant une vraie crise",
      "Remplacer définitivement toutes les sauvegardes",
      "Chiffrer les postes par précaution",
      "Vérifier l’intégrité des sauvegardes"
    ],
    "e": "On découvre les contacts manquants et les décisions sans responsable. Refaites-le après chaque changement majeur.",
    "w": {
      "1": "Il ne copie aucune donnée.",
      "2": "Rien n’est modifié sur les machines.",
      "3": "Seule une restauration réelle le vérifie."
    }
  },
  {
    "id": "k-ransom-q25",
    "t": "open",
    "d": 3,
    "s": [
      "k-ransom-backup",
      "k-ransom-respond"
    ],
    "p": "Décrivez une stratégie de sauvegarde qui résiste à un administrateur compromis.",
    "m": "Plusieurs copies dont une hors ligne ou immuable, comptes et authentification distincts du domaine, supervision des suppressions, essais de restauration chronométrés et ordre de reprise défini.",
    "c": [
      "Une copie hors d’atteinte",
      "Des identités séparées",
      "Des essais et un ordre de reprise"
    ],
    "e": "La question n’est pas d’avoir une copie, mais qu’elle reste intacte et exploitable."
  },
  {
    "id": "k-ransom-q26",
    "t": "open",
    "d": 2,
    "s": [
      "k-ransom-detect",
      "k-ransom-chain"
    ],
    "p": "Expliquez pourquoi détecter tôt change l’issue d’une attaque.",
    "m": "Entre l’accès et le chiffrement s’écoule un temps pendant lequel on peut couper l’accès, avant que les données soient copiées, les sauvegardes détruites et les systèmes bloqués.",
    "c": [
      "Situe le chiffrement en fin de chaîne",
      "Cite des signes précurseurs",
      "Relie détection et réduction des dégâts"
    ],
    "e": "Chaque étape interrompue évite une partie du dommage. La vitesse de détection compte donc autant que la prévention."
  },
  {
    "id": "k-ransom-q27",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-respond",
      "k-ransom-detect"
    ],
    "p": "Pourquoi préserver les traces avant de tout reconstruire ?",
    "o": [
      "Pour comprendre et fermer le point d’entrée",
      "Pour accélérer la suite du chiffrement en cours",
      "Pour remplacer les sauvegardes",
      "Pour éviter d’informer quiconque"
    ],
    "e": "Sans savoir comment l’attaquant est entré, il pourra recommencer. Elle permet aussi de justifier les décisions.",
    "w": {
      "1": "Cela n’a aucun sens défensif.",
      "2": "Les traces ne restaurent rien.",
      "3": "Les obligations d’information demeurent."
    }
  },
  {
    "id": "k-ransom-q28",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-backup",
      "k-ransom-prevent"
    ],
    "p": "Utiliser les mêmes comptes pour le domaine et la sauvegarde facilite la tâche d’un attaquant.",
    "v": true,
    "e": "Une seule prise de contrôle donne alors accès aux données et à leurs copies. Séparez au minimum les identifiants de sauvegarde."
  },
  {
    "id": "k-ransom-q29",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-backup"
    ],
    "p": "Que définit la perte de données acceptable ?",
    "o": [
      "La fréquence minimale des sauvegardes",
      "Le montant de la rançon que l’on accepterait",
      "Le délai maximal de redémarrage",
      "Le nombre d’attaquants"
    ],
    "e": "Accepter une heure de perte impose de sauvegarder au moins chaque heure.",
    "w": {
      "1": "La rançon est fixée par l’attaquant.",
      "2": "C’est l’objectif de reprise, pas la perte de données.",
      "3": "On ne la choisit pas."
    }
  },
  {
    "id": "k-ransom-q30",
    "t": "truefalse",
    "d": 1,
    "s": [
      "k-ransom-respond",
      "k-ransom-chain"
    ],
    "p": "Une fuite de données peut entraîner des obligations de notification même si les fichiers sont restaurés.",
    "v": true,
    "e": "La restauration ne fait pas disparaître la copie détenue par l’attaquant. Prévenez sans attendre les responsables des données."
  },
  {
    "id": "k-ransom-q31",
    "t": "short",
    "d": 1,
    "s": [
      "k-ransom-backup"
    ],
    "p": "Quel adjectif désigne une sauvegarde que personne ne peut modifier avant une échéance ?",
    "a": [
      "immuable",
      "immutable"
    ],
    "e": "L’immuabilité protège la copie même d’un compte d’administration compromis."
  },
  {
    "id": "k-ransom-q32",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-prevent",
      "k-ransom-respond"
    ],
    "p": "Pourquoi imprimer la fiche de crise ?",
    "o": [
      "Elle reste lisible si tout est indisponible",
      "Le papier chiffre de lui-même tout son contenu",
      "La loi interdit les fichiers",
      "Elle remplace les sauvegardes"
    ],
    "e": "Les documents numériques peuvent être chiffrés en même temps que le reste.",
    "w": {
      "1": "Une feuille ne chiffre rien.",
      "2": "Aucune loi de ce genre n’est en cause.",
      "3": "Elle ne contient pas les données."
    }
  },
  {
    "id": "k-ransom-q33",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-backup",
      "k-ransom-prevent"
    ],
    "p": "Comment choisir quoi restaurer en premier ?",
    "o": [
      "Selon les activités qui ne peuvent attendre",
      "Selon la seule taille des dossiers à restaurer",
      "Selon l’ordre alphabétique",
      "Selon la date d’achat du serveur"
    ],
    "e": "Les priorités viennent des métiers, avec leurs dépendances techniques.",
    "w": {
      "1": "La taille ne dit rien de l’urgence.",
      "2": "Le nom n’a aucun rapport avec le besoin.",
      "3": "L’âge du matériel n’indique pas la priorité."
    }
  },
  {
    "id": "k-ransom-q34",
    "t": "truefalse",
    "d": 1,
    "s": [
      "k-ransom-backup"
    ],
    "p": "Un nouveau logiciel métier doit être ajouté au plan de sauvegarde.",
    "v": true,
    "e": "Sinon ses données n’existent qu’en un exemplaire, que l’attaque peut détruire."
  },
  {
    "id": "k-ransom-q35",
    "t": "single",
    "d": 1,
    "s": [
      "k-ransom-detect",
      "k-ransom-prevent"
    ],
    "p": "Que demander à un prestataire informatique avant un incident ?",
    "o": [
      "Son rôle, ses délais et ses accès protégés",
      "La liste complète de ses autres clients",
      "Le mot de passe de sa messagerie",
      "Une promesse qu’aucune attaque n’aura lieu"
    ],
    "e": "On sait ainsi qui appeler et ses accès ne deviennent pas une porte d’entrée.",
    "w": {
      "1": "Ce n’est pas nécessaire à votre réponse.",
      "2": "Un mot de passe ne se communique pas.",
      "3": "Personne ne peut le garantir."
    }
  },
  {
    "id": "k-ransom-q36",
    "t": "short",
    "d": 2,
    "s": [
      "k-ransom-chain"
    ],
    "p": "Comment appelle-t-on la menace de publier les données en plus de les bloquer ? (deux mots)",
    "a": [
      "double extorsion",
      "la double extorsion"
    ],
    "e": "La double extorsion maintient la pression même quand la restauration est possible."
  },
  {
    "id": "k-ransom-q37",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-detect"
    ],
    "p": "Qui doit examiner une alerte de protection désactivée à 3 heures du matin ?",
    "o": [
      "Une astreinte prévue, sans attendre",
      "Personne avant le début de la semaine",
      "Le premier utilisateur arrivé",
      "L’attaquant présumé"
    ],
    "e": "Les attaques sont souvent lancées hors des heures de travail.",
    "w": {
      "1": "Le chiffrement aurait tout le temps d’avoir lieu.",
      "2": "Il n’a ni le rôle ni les moyens.",
      "3": "C’est absurde et dangereux."
    }
  },
  {
    "id": "k-ransom-q38",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-respond"
    ],
    "p": "Redémarrer au hasard toutes les machines touchées aide à comprendre l’attaque.",
    "v": false,
    "e": "On perd la mémoire et les traces volatiles, et on peut relancer le programme."
  },
  {
    "id": "k-ransom-q39",
    "t": "single",
    "d": 3,
    "s": [
      "k-ransom-prevent",
      "k-ransom-chain"
    ],
    "p": "Un compte d’administrateur de domaine sert aussi à ouvrir les courriels. Quelle étape est facilitée ?",
    "o": [
      "L’élévation de privilèges, immédiate",
      "La restauration complète des sauvegardes",
      "La détection par l’antivirus",
      "La notification aux autorités"
    ],
    "e": "Un seul clic piégé donne directement les droits les plus élevés.",
    "w": {
      "1": "La pratique ne facilite aucune reprise.",
      "2": "Elle ne rend pas la détection meilleure.",
      "3": "Elle n’a aucun effet sur les démarches."
    }
  },
  {
    "id": "k-ransom-q40",
    "t": "single",
    "d": 2,
    "s": [
      "k-ransom-respond",
      "k-ransom-backup"
    ],
    "p": "Avant de restaurer, que vérifier sur la copie ?",
    "o": [
      "Qu’elle précède l’intrusion ou est nettoyée",
      "Qu’elle est la plus volumineuse de toutes les copies",
      "Qu’elle porte un nom court",
      "Qu’elle a été payée récemment"
    ],
    "e": "Une copie prise après l’installation de l’intrus peut le réintroduire.",
    "w": {
      "1": "La taille ne prouve pas la propreté.",
      "2": "Le nom ne dit rien du contenu.",
      "3": "Le paiement ne garantit rien."
    }
  },
  {
    "id": "k-ransom-q41",
    "t": "truefalse",
    "d": 2,
    "s": [
      "k-ransom-prevent",
      "k-ransom-detect"
    ],
    "p": "Former les salariés au signalement remplace le second facteur d’authentification.",
    "v": false,
    "e": "La formation et le second facteur se complètent : aucune mesure seule ne suffit."
  }
];
