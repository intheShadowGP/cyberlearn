import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "j-win-q1",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-preserve"
    ],
    "p": "Qu’est-ce que l’ordre de volatilité ?",
    "o": [
      "Collecter d’abord ce qui disparaît le plus vite",
      "Classer tous les fichiers par taille décroissante",
      "Analyser les journaux par ordre alphabétique",
      "Effacer les traces les plus anciennes"
    ],
    "e": "La mémoire et les connexions se perdent à l’arrêt, le disque beaucoup moins vite.",
    "w": {
      "1": "La taille ne dit rien de la durée de vie.",
      "2": "L’alphabet ne préserve aucune donnée.",
      "3": "Détruire est l’inverse de préserver."
    }
  },
  {
    "id": "j-win-q2",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-preserve"
    ],
    "p": "Sur quoi mener l’analyse ?",
    "o": [
      "Sur une copie dont l’empreinte est vérifiée",
      "Directement sur le disque d’origine du poste",
      "Sur une capture d’écran du bureau",
      "Sur le poste d’un utilisateur voisin"
    ],
    "e": "L’original reste intact et la copie peut être vérifiée à tout moment.",
    "w": {
      "1": "L’analyse modifierait la preuve.",
      "2": "Une image d’écran ne contient presque rien.",
      "3": "Ce poste ne contient pas les traces."
    }
  },
  {
    "id": "j-win-q3",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "À quoi sert l’empreinte SHA-256 d’une image disque ?",
    "o": [
      "Montrer que la copie n’a pas changé",
      "Chiffrer intégralement le contenu de l’image",
      "Compresser l’image pour la stocker",
      "Identifier l’auteur d’une attaque"
    ],
    "e": "La moindre modification change l’empreinte. Notez la valeur dans le registre de conservation.",
    "w": {
      "1": "Une empreinte ne permet pas de relire le contenu.",
      "2": "Elle ne réduit pas le volume.",
      "3": "Elle ne désigne aucune personne."
    }
  },
  {
    "id": "j-win-q4",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "Exécuter un outil de collecte sur une machine allumée ne la modifie en rien.",
    "v": false,
    "e": "Il utilise de la mémoire et peut créer des traces : on consigne cette intervention."
  },
  {
    "id": "j-win-q5",
    "t": "multi",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "Que consigne la chaîne de conservation ? (plusieurs réponses)",
    "o": [
      "Qui a détenu l’élément",
      "Quand et où",
      "Ce qui en a été fait",
      "Le prix de revente",
      "La marque préférée de l’analyste"
    ],
    "k": 3,
    "e": "Ces informations permettent de justifier l’intégrité de l’élément. Elles accompagnent l’élément à chaque transfert.",
    "w": {
      "3": "Une valeur marchande ne dit rien de qui a manipulé l’élément.",
      "4": "Cela ne décrit pas l’élément."
    }
  },
  {
    "id": "j-win-q6",
    "t": "short",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "Quelle commande PowerShell calcule l’empreinte d’un fichier ?",
    "a": [
      "Get-FileHash"
    ],
    "e": "Get-FileHash calcule notamment les empreintes SHA-256 d’un fichier."
  },
  {
    "id": "j-win-q7",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-logs"
    ],
    "p": "Que signifie l’événement 4625 ?",
    "o": [
      "Un échec d’ouverture de session",
      "Une ouverture de session réussie",
      "La création d’un processus",
      "L’effacement du journal"
    ],
    "e": "4625 signale un échec ; sa répétition peut indiquer une devinette de mot de passe.",
    "w": {
      "1": "La réussite porte le numéro 4624.",
      "2": "La création de processus est 4688.",
      "3": "L’effacement porte le numéro 1102."
    }
  },
  {
    "id": "j-win-q8",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-logs"
    ],
    "p": "Quel type de connexion désigne le Bureau à distance dans un 4624 ?",
    "o": [
      "Type 10",
      "Type 2",
      "Type 3",
      "Type 5"
    ],
    "e": "Le type 10 correspond à une session interactive à distance. Relevez aussi l’adresse source de l’événement.",
    "w": {
      "1": "Le type 2 est une ouverture au clavier.",
      "2": "Le type 3 est un accès réseau.",
      "3": "Le type 5 concerne un service."
    }
  },
  {
    "id": "j-win-q9",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-logs"
    ],
    "p": "Quel événement signale l’effacement du journal de sécurité ?",
    "o": [
      "1102",
      "4624",
      "4720",
      "7045"
    ],
    "e": "1102 est enregistré au moment de l’effacement et mérite une alerte.",
    "w": {
      "1": "C’est une ouverture de session réussie.",
      "2": "C’est la création d’un compte.",
      "3": "C’est l’installation d’un service."
    }
  },
  {
    "id": "j-win-q10",
    "t": "truefalse",
    "d": 1,
    "s": [
      "j-win-logs"
    ],
    "p": "L’absence d’un événement prouve que l’action n’a pas eu lieu.",
    "v": false,
    "e": "L’audit pouvait être désactivé, le journal remplacé ou effacé. L’absence se note dans le rapport comme une limite."
  },
  {
    "id": "j-win-q11",
    "t": "multi",
    "d": 2,
    "s": [
      "j-win-logs"
    ],
    "p": "Pourquoi un événement attendu peut-il manquer ? (plusieurs réponses)",
    "o": [
      "L’audit n’était pas activé",
      "Le journal a tourné et l’a écrasé",
      "Le processeur était trop rapide",
      "L’écran était éteint"
    ],
    "k": 2,
    "e": "La configuration et la taille du journal déterminent ce qui reste. Vérifiez la politique d’audit avant de conclure.",
    "w": {
      "2": "La vitesse ne supprime aucune trace.",
      "3": "L’affichage n’agit pas sur la journalisation."
    }
  },
  {
    "id": "j-win-q12",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-logs"
    ],
    "p": "Dans quel journal apparaît l’événement 7045 ?",
    "o": [
      "Système",
      "Sécurité",
      "Installation",
      "Application"
    ],
    "e": "L’installation d’un service est consignée dans le journal Système. Repérez le nom et le chemin du programme installé.",
    "w": {
      "1": "Le journal Sécurité a ses propres identifiants.",
      "2": "Ce journal concerne les mises à niveau.",
      "3": "Il reçoit les messages des programmes."
    }
  },
  {
    "id": "j-win-q13",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-execution"
    ],
    "p": "Qu’indique un fichier Prefetch ?",
    "o": [
      "Qu’un programme a probablement été lancé",
      "Que le disque du poste est entièrement chiffré",
      "Qu’un compte a été supprimé",
      "Que le réseau est coupé"
    ],
    "e": "Windows l’utilise pour accélérer les lancements ; il garde dates et compteur.",
    "w": {
      "1": "Il ne renseigne pas sur le chiffrement.",
      "2": "Les comptes se suivent dans les journaux.",
      "3": "Il ne décrit pas le réseau."
    }
  },
  {
    "id": "j-win-q14",
    "t": "single",
    "d": 3,
    "s": [
      "j-win-execution"
    ],
    "p": "Un fichier figure dans le Shimcache, sans autre trace. Que conclure ?",
    "o": [
      "Le système l’a connu, l’exécution reste à prouver",
      "Il a forcément été exécuté par un intrus extérieur",
      "Il n’a jamais été présent sur le disque",
      "Il est signé par Microsoft"
    ],
    "e": "La présence dans cet artefact ne suffit pas à établir une exécution.",
    "w": {
      "1": "Rien n’établit ni l’exécution ni son auteur.",
      "2": "L’entrée suggère au contraire qu’il a été vu.",
      "3": "L’artefact ne garantit aucune signature."
    }
  },
  {
    "id": "j-win-q15",
    "t": "multi",
    "d": 2,
    "s": [
      "j-win-execution"
    ],
    "p": "Quels sont des mécanismes de persistance ? (plusieurs réponses)",
    "o": [
      "Les clés Run du registre",
      "Les tâches planifiées",
      "Les services installés",
      "La résolution de l’écran",
      "Le volume sonore"
    ],
    "k": 3,
    "e": "Chacun peut relancer un programme après un redémarrage ou une connexion. Comparez avec un poste sain du même modèle.",
    "w": {
      "3": "Elle ne lance aucun programme.",
      "4": "Ce réglage n’exécute rien."
    }
  },
  {
    "id": "j-win-q16",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-execution"
    ],
    "p": "L’événement 4688 n’est disponible que si l’audit correspondant était activé.",
    "v": true,
    "e": "Sans cette stratégie, la création des processus n’est pas consignée dans le journal Sécurité."
  },
  {
    "id": "j-win-q17",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-execution"
    ],
    "p": "Quel outil Sysinternals enrichit la journalisation des processus et des connexions ?",
    "o": [
      "Sysmon",
      "BgInfo",
      "ZoomIt",
      "Du"
    ],
    "e": "Sysmon, installé à l’avance, produit des événements détaillés utiles à l’enquête.",
    "w": {
      "1": "Il affiche des informations sur le fond d’écran.",
      "2": "Il sert à zoomer pendant une présentation.",
      "3": "Il mesure l’espace disque."
    }
  },
  {
    "id": "j-win-q18",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-timeline"
    ],
    "p": "Quel fuseau adopter pour fusionner des sources ?",
    "o": [
      "Un seul, de préférence UTC",
      "Celui de chaque source, sans conversion",
      "Celui de l’analyste, sans le dire",
      "Aucun, seules les dates comptent"
    ],
    "e": "Sans référence unique, l’ordre des événements devient faux. Notez dans le rapport le fuseau de référence retenu.",
    "w": {
      "1": "Les heures ne seraient pas comparables.",
      "2": "Le lecteur ne pourrait pas vérifier.",
      "3": "Plusieurs actions ont lieu le même jour."
    }
  },
  {
    "id": "j-win-q19",
    "t": "single",
    "d": 3,
    "s": [
      "j-win-timeline"
    ],
    "p": "Deux jeux de dates d’un fichier dans la MFT se contredisent nettement. Que faire ?",
    "o": [
      "Examiner une possible falsification et recouper",
      "Garder uniquement la date qui arrange le scénario retenu",
      "Supprimer le fichier de l’analyse",
      "Conclure que le disque est défectueux"
    ],
    "e": "L’écart est un indice, mais des opérations légitimes peuvent aussi en produire. On écrit alors les deux valeurs et leur source.",
    "w": {
      "1": "On fabriquerait une conclusion.",
      "2": "Un élément important serait ignoré.",
      "3": "Rien n’indique une panne matérielle."
    }
  },
  {
    "id": "j-win-q20",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-timeline"
    ],
    "p": "Copier un fichier peut modifier certaines de ses dates.",
    "v": true,
    "e": "La date de création de la copie peut différer de l’original : il faut connaître ces règles."
  },
  {
    "id": "j-win-q21",
    "t": "short",
    "d": 2,
    "s": [
      "j-win-timeline"
    ],
    "p": "Quel sigle désigne la table maîtresse des fichiers de NTFS ?",
    "a": [
      "MFT"
    ],
    "e": "La MFT, Master File Table, décrit chaque fichier du volume et ses dates."
  },
  {
    "id": "j-win-q22",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-timeline"
    ],
    "p": "Que signifie un trou dans la chronologie ?",
    "o": [
      "Une information à signaler et à expliquer",
      "Que l’analyste a forcément commis une erreur",
      "Une erreur à masquer dans le rapport",
      "La fin certaine de l’intrusion"
    ],
    "e": "Il peut venir d’un journal effacé ou d’une source manquante. Indiquez la période concernée et les sources manquantes.",
    "w": {
      "1": "L’absence de trace ne prouve rien.",
      "2": "Le lecteur doit connaître la limite.",
      "3": "Rien ne permet de l’affirmer."
    }
  },
  {
    "id": "j-win-q23",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-conclude"
    ],
    "p": "Quelle phrase est correcte dans un rapport ?",
    "o": [
      "Le compte admin a ouvert une session à 02:14",
      "L’administrateur en poste a piraté le serveur",
      "Le coupable est certainement identifié",
      "Tout le monde sait qui a fait cela"
    ],
    "e": "La trace porte sur un compte et une heure, pas sur la personne qui le contrôlait.",
    "w": {
      "1": "Le compte a pu être volé.",
      "2": "Aucune certitude n’est démontrée.",
      "3": "Une rumeur n’est pas une preuve."
    }
  },
  {
    "id": "j-win-q24",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-conclude"
    ],
    "p": "Comment renforcer une conclusion ?",
    "o": [
      "Chercher ce qui pourrait la contredire",
      "La répéter plusieurs fois dans tout le rapport",
      "Supprimer les éléments gênants",
      "Ajouter des termes techniques"
    ],
    "e": "Une hypothèse qui résiste à la contradiction est plus solide. Demandez-vous quelle trace la démentirait.",
    "w": {
      "1": "La répétition n’apporte aucune preuve.",
      "2": "Ce serait une manipulation des preuves.",
      "3": "Le vocabulaire ne prouve rien."
    }
  },
  {
    "id": "j-win-q25",
    "t": "multi",
    "d": 2,
    "s": [
      "j-win-conclude"
    ],
    "p": "Que permet à un autre analyste de refaire le travail ? (plusieurs réponses)",
    "o": [
      "Les sources et empreintes",
      "Les outils et leurs versions",
      "Les filtres employés",
      "Le mobilier du bureau",
      "La conclusion attendue"
    ],
    "k": 3,
    "e": "La reproductibilité repose sur des informations précises. Joignez-les en annexe du rapport.",
    "w": {
      "3": "Sans effet sur le résultat.",
      "4": "La connaître d’avance biaiserait l’analyse."
    }
  },
  {
    "id": "j-win-q26",
    "t": "truefalse",
    "d": 1,
    "s": [
      "j-win-conclude"
    ],
    "p": "Distinguer faits observés et déductions rend un rapport plus fiable.",
    "v": true,
    "e": "Le lecteur sait ce qui est prouvé et ce qui est interprété. Il peut ainsi contester une interprétation."
  },
  {
    "id": "j-win-q27",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-conclude",
      "j-win-preserve"
    ],
    "p": "A-t-on le droit d’examiner le poste d’un tiers parce qu’on soupçonne une infection ?",
    "o": [
      "Seulement avec une autorisation adaptée",
      "Oui, car le simple soupçon suffit toujours",
      "Oui, si l’on ne copie rien",
      "Oui, en dehors des heures de travail"
    ],
    "e": "L’examen touche des données personnelles : il faut un cadre et un accord.",
    "w": {
      "1": "Un soupçon ne donne aucun droit.",
      "2": "La simple consultation est déjà un accès.",
      "3": "L’horaire ne change pas le droit."
    }
  },
  {
    "id": "j-win-q28",
    "t": "open",
    "d": 3,
    "s": [
      "j-win-timeline",
      "j-win-conclude"
    ],
    "p": "À partir de 4625 répétés, un 4624 de type 10 et un 7045, rédigez votre conclusion et ses limites.",
    "m": "Des essais répétés puis une ouverture à distance et l’installation d’un service suggèrent une compromission du compte ; la personne, la méthode exacte et le rôle du service restent à établir avec d’autres sources.",
    "c": [
      "Relie les trois événements dans l’ordre",
      "Distingue compte et personne",
      "Énonce les inconnues et des sources complémentaires"
    ],
    "e": "La conclusion doit dire autant ce qu’on ignore que ce qu’on observe."
  },
  {
    "id": "j-win-q29",
    "t": "open",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "Vous devez remettre un portable compromis à un spécialiste. Que faites-vous avant ?",
    "m": "Noter l’état, l’heure et ce qui a été fait, isoler du réseau selon la décision prise sans éteindre par réflexe, ne rien nettoyer, ouvrir la chaîne de conservation et transmettre ces informations.",
    "c": [
      "Ne modifie ni ne nettoie",
      "Consigne les actions et la détention",
      "Décide l’isolement et l’arrêt en connaissance"
    ],
    "e": "Les premiers gestes déterminent ce que le spécialiste pourra encore voir."
  },
  {
    "id": "j-win-q30",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-logs",
      "j-win-execution"
    ],
    "p": "Pourquoi envoyer les journaux vers un serveur central avant tout incident ?",
    "o": [
      "Ils survivent à un effacement local",
      "Ils rendent désormais les attaques impossibles",
      "Ils remplacent l’image du disque",
      "Ils accélèrent le démarrage"
    ],
    "e": "L’intrus qui vide le journal du poste n’atteint pas la copie déjà transmise.",
    "w": {
      "1": "La journalisation n’empêche rien à elle seule.",
      "2": "Le disque contient bien d’autres traces.",
      "3": "Cela ne concerne pas le démarrage."
    }
  },
  {
    "id": "j-win-q31",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-execution",
      "j-win-timeline"
    ],
    "p": "Que cherche-t-on dans les clés Run du registre ?",
    "o": [
      "Des programmes lancés à l’ouverture de session",
      "La liste des mises à jour qui ont été installées",
      "L’historique des pages visitées",
      "La température du processeur"
    ],
    "e": "C’est un emplacement de persistance classique à comparer à l’attendu.",
    "w": {
      "1": "Elles sont consignées ailleurs.",
      "2": "L’historique appartient au navigateur.",
      "3": "Le registre Run ne mesure rien."
    }
  },
  {
    "id": "j-win-q32",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-logs"
    ],
    "p": "L’événement 4720 signale la création d’un compte utilisateur.",
    "v": true,
    "e": "Un compte créé sans demande connue est un signal à vérifier rapidement."
  },
  {
    "id": "j-win-q33",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-preserve",
      "j-win-execution"
    ],
    "p": "Pourquoi ne pas éteindre un poste par réflexe ?",
    "o": [
      "Le contenu de la mémoire serait perdu",
      "Le disque serait automatiquement effacé",
      "Les journaux changeraient de fuseau",
      "Le registre serait chiffré"
    ],
    "e": "Processus, connexions et clés en mémoire disparaissent à l’arrêt.",
    "w": {
      "1": "Un arrêt ne vide pas le disque.",
      "2": "Le fuseau ne change pas.",
      "3": "Aucun chiffrement ne se déclenche ainsi."
    }
  },
  {
    "id": "j-win-q34",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-timeline",
      "j-win-conclude"
    ],
    "p": "Qu’est-ce qu’un événement pivot ?",
    "o": [
      "Un élément daté d’où l’on élargit la recherche",
      "Le dernier événement écrit avant l’arrêt",
      "Une date choisie au hasard dans le journal",
      "Le premier fichier du disque dur"
    ],
    "e": "Partir d’un fait sûr et regarder autour évite de tout lire sans direction.",
    "w": {
      "1": "Sa position ne le rend pas pertinent.",
      "2": "Le hasard ne guide aucune enquête.",
      "3": "L’ordre des fichiers ne dit rien de l’incident."
    }
  },
  {
    "id": "j-win-q35",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-preserve"
    ],
    "p": "Quand préférer une image complète du disque à une collecte ciblée ?",
    "o": [
      "Gravité élevée ou suites juridiques possibles",
      "Seulement quand on manque de temps et de place",
      "Pour une alerte déjà expliquée",
      "Seulement si le poste est neuf"
    ],
    "e": "L’image permet de retrouver des éléments supprimés et de refaire l’analyse.",
    "w": {
      "1": "C’est l’argument inverse.",
      "2": "L’effort serait sans objet.",
      "3": "L’âge du matériel ne décide pas."
    }
  },
  {
    "id": "j-win-q36",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-preserve",
      "j-win-conclude"
    ],
    "p": "Les éléments collectés peuvent être partagés librement entre collègues curieux.",
    "v": false,
    "e": "Ils contiennent secrets et données personnelles : accès limité au besoin de l’enquête."
  },
  {
    "id": "j-win-q37",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-timeline"
    ],
    "p": "Pourquoi écrire les questions avant d’analyser ?",
    "o": [
      "Elles orientent la collecte et la recherche",
      "Elles remplacent les preuves",
      "Elles garantissent de trouver un coupable",
      "Elles effacent les données inutiles"
    ],
    "e": "Sans question, on accumule des données sans savoir ce qui répond à quoi.",
    "w": {
      "1": "Une question n’est pas un élément de preuve.",
      "2": "L’enquête peut rester sans auteur identifié.",
      "3": "Rien n’est supprimé en les écrivant."
    }
  },
  {
    "id": "j-win-q38",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-execution",
      "j-win-timeline"
    ],
    "p": "Une adresse ou un nom trouvé sur une machine peut être recherché sur les autres.",
    "v": true,
    "e": "Cette recherche croisée permet de mesurer l’étendue réelle d’une intrusion."
  },
  {
    "id": "j-win-q39",
    "t": "single",
    "d": 3,
    "s": [
      "j-win-logs",
      "j-win-timeline"
    ],
    "p": "Un 4624 de type 3 apparaît sur un serveur de fichiers depuis un poste infecté. Étape suivante ?",
    "o": [
      "Chercher ce que ce compte a fait ensuite",
      "Conclure que des fichiers ont été volés",
      "Ignorer, car le type 3 est normal",
      "Effacer le journal pour repartir"
    ],
    "e": "La connexion montre un accès, pas ce qui a été lu : il faut d’autres traces.",
    "w": {
      "1": "Rien ne montre encore un transfert.",
      "2": "Le contexte le rend suspect.",
      "3": "On détruirait les preuves."
    }
  },
  {
    "id": "j-win-q40",
    "t": "single",
    "d": 1,
    "s": [
      "j-win-logs"
    ],
    "p": "Que signifie l’événement 4624 ?",
    "o": [
      "Une ouverture de session réussie",
      "Un échec d’ouverture de session",
      "Un arrêt du système",
      "Une mise à jour installée"
    ],
    "e": "4624 est la base de nombreuses chronologies, à lire avec le type de connexion.",
    "w": {
      "1": "L’échec porte le numéro 4625.",
      "2": "L’arrêt a d’autres identifiants.",
      "3": "Les mises à jour sont consignées ailleurs."
    }
  },
  {
    "id": "j-win-q41",
    "t": "truefalse",
    "d": 2,
    "s": [
      "j-win-conclude"
    ],
    "p": "Écrire un degré de confiance affaiblit inutilement un rapport.",
    "v": false,
    "e": "Il aide le lecteur à décider en sachant ce qui est solide ou fragile."
  },
  {
    "id": "j-win-q42",
    "t": "single",
    "d": 2,
    "s": [
      "j-win-execution"
    ],
    "p": "Que regarder pour juger un service nouvellement installé ?",
    "o": [
      "Son chemin, son compte et sa date",
      "Son nom affiché uniquement",
      "La longueur de son nom seul",
      "Le nombre d’écrans du poste"
    ],
    "e": "Un chemin inhabituel et un compte très privilégié sont des signaux forts.",
    "w": {
      "1": "Un nom s’imite et ne suffit pas à juger.",
      "2": "Un nom ne suffit pas à juger.",
      "3": "Le matériel d’affichage est sans lien."
    }
  }
];
