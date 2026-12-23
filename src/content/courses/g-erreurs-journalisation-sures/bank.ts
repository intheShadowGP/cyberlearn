import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "g-err-q1",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-failclosed"
    ],
    "p": "Le service d’autorisation ne répond pas. Quelle réponse est sûre ?",
    "o": [
      "Refuser l’accès et consigner la panne",
      "Autoriser l’accès pour ne pas gêner l’utilisateur",
      "Autoriser seulement les administrateurs",
      "Ignorer l’erreur et poursuivre le traitement"
    ],
    "e": "Sans vérification possible, on refuse : une panne ne doit pas devenir une autorisation.",
    "w": {
      "1": "La gêne évitée se paie par une faille.",
      "2": "Leur qualité d’administrateur n’est pas vérifiée non plus.",
      "3": "Le traitement continuerait sans aucun contrôle."
    }
  },
  {
    "id": "g-err-q2",
    "t": "truefalse",
    "d": 1,
    "s": [
      "g-err-failclosed"
    ],
    "p": "Attraper toutes les exceptions et continuer est une bonne pratique de robustesse.",
    "v": false,
    "e": "Le programme continue alors dans un état inconnu et les vrais défauts restent invisibles."
  },
  {
    "id": "g-err-q3",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-failclosed"
    ],
    "p": "Que faire d’une exception que la fonction ne sait pas traiter ?",
    "o": [
      "La laisser remonter au gestionnaire central",
      "La remplacer discrètement par un résultat positif",
      "L’effacer avec un bloc vide",
      "L’afficher telle quelle à l’écran"
    ],
    "e": "Un point unique trace l’erreur et renvoie une réponse neutre de façon cohérente.",
    "w": {
      "1": "On mentirait sur le succès de l’opération.",
      "2": "Plus personne ne saurait qu’elle a eu lieu.",
      "3": "Des détails internes seraient exposés."
    }
  },
  {
    "id": "g-err-q4",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-failclosed"
    ],
    "p": "Quel composant en panne peut le plus raisonnablement être ignoré ?",
    "o": [
      "Une suggestion d’articles facultative",
      "La vérification du mot de passe",
      "Le contrôle des droits sur un dossier",
      "La validation d’un paiement"
    ],
    "e": "La fonction n’a aucun enjeu de sécurité : le service peut se dégrader sans elle.",
    "w": {
      "1": "L’identité ne serait plus établie.",
      "2": "Des données seraient ouvertes à tous.",
      "3": "De l’argent pourrait être perdu."
    }
  },
  {
    "id": "g-err-q5",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-failclosed"
    ],
    "p": "Écrire « service.verifie(u) is True » évite qu’une valeur inattendue soit prise pour un accord.",
    "v": true,
    "e": "Une chaîne ou un objet non vide serait évalué comme vrai sans cette comparaison stricte."
  },
  {
    "id": "g-err-q6",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-failclosed"
    ],
    "p": "Quand faut-il décider du comportement en cas de panne d’un contrôle ?",
    "o": [
      "Dès la conception de la fonction",
      "Au moment précis où la panne finit par survenir",
      "Après la première fuite de données",
      "Lors de la prochaine montée de version"
    ],
    "e": "Un choix réfléchi se code et se teste ; un choix sous pression tend à ouvrir.",
    "w": {
      "1": "La précipitation pousse à tout ouvrir.",
      "2": "Le dommage serait déjà fait.",
      "3": "La panne peut survenir bien avant."
    }
  },
  {
    "id": "g-err-q7",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-messages"
    ],
    "p": "Que montrer à l’utilisateur quand une erreur interne survient ?",
    "o": [
      "Un message neutre avec une référence",
      "La trace d’exécution complète avec ses fichiers",
      "La requête SQL qui a échoué",
      "Le contenu du fichier de configuration"
    ],
    "e": "La référence permet de retrouver le détail sans rien révéler.",
    "w": {
      "1": "Elle révèle chemins et bibliothèques.",
      "2": "Elle décrit la structure de la base.",
      "3": "Il contient souvent des secrets."
    }
  },
  {
    "id": "g-err-q8",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-messages"
    ],
    "p": "Pourquoi répondre de la même façon pour un compte inconnu et un mot de passe faux ?",
    "o": [
      "Pour ne pas révéler quels comptes existent",
      "Pour accélérer un peu la vérification du mot de passe",
      "Pour éviter de stocker les mots de passe",
      "Pour supprimer le besoin de journaux"
    ],
    "e": "Des réponses distinctes permettent d’énumérer les comptes. La réinitialisation suit la même règle.",
    "w": {
      "1": "La vitesse n’est pas le but recherché.",
      "2": "Le stockage relève d’un autre sujet.",
      "3": "Les échecs doivent au contraire être tracés."
    }
  },
  {
    "id": "g-err-q9",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-messages"
    ],
    "p": "Un temps de réponse très différent peut révéler si un compte existe.",
    "v": true,
    "e": "Le calcul d’empreinte sauté pour un compte inconnu se mesure de l’extérieur."
  },
  {
    "id": "g-err-q10",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-messages"
    ],
    "p": "Quel est le danger d’un cadre laissé en mode débogage en production ?",
    "o": [
      "Il expose l’intérieur de l’application",
      "Il chiffre chaque réponse envoyée deux fois de suite",
      "Il empêche toute connexion",
      "Il efface les journaux anciens"
    ],
    "e": "Certains offrent même une console capable d’exécuter du code. Vérifiez la configuration réellement déployée.",
    "w": {
      "1": "Le débogage n’ajoute aucun chiffrement.",
      "2": "L’application continue de fonctionner.",
      "3": "Les journaux ne sont pas supprimés."
    }
  },
  {
    "id": "g-err-q11",
    "t": "short",
    "d": 2,
    "s": [
      "g-err-messages"
    ],
    "p": "Comment appelle-t-on la liste des appels menant à une erreur ? (trois mots, ou « stack trace »)",
    "a": [
      "trace d’exécution",
      "trace d'exécution",
      "stack trace",
      "trace de pile"
    ],
    "e": "La trace d’exécution aide l’équipe, mais renseigne aussi un attaquant."
  },
  {
    "id": "g-err-q12",
    "t": "multi",
    "d": 2,
    "s": [
      "g-err-messages"
    ],
    "p": "Que peut révéler une trace affichée à l’écran ? (plusieurs réponses)",
    "o": [
      "Des chemins de fichiers",
      "Des bibliothèques et versions",
      "Des fragments de requêtes",
      "La météo du serveur",
      "Le salaire des développeurs"
    ],
    "k": 3,
    "e": "Ces détails guident le choix d’une attaque adaptée. Gardez-la côté serveur uniquement.",
    "w": {
      "3": "Une trace ne contient rien de tel.",
      "4": "Cette donnée n’est pas dans le code."
    }
  },
  {
    "id": "g-err-q13",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-resources"
    ],
    "p": "Qu’est-ce qu’une transaction garantit ?",
    "o": [
      "Tout est validé ou tout est annulé",
      "Les données sont chiffrées pendant leur séjour en mémoire",
      "La requête s’exécute deux fois plus vite",
      "L’utilisateur est authentifié"
    ],
    "e": "On évite les états intermédiaires, comme un débit sans crédit.",
    "w": {
      "1": "Le chiffrement est un autre mécanisme.",
      "2": "La performance n’est pas sa promesse.",
      "3": "L’identité se vérifie ailleurs."
    }
  },
  {
    "id": "g-err-q14",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-resources"
    ],
    "p": "Quelle construction Python ferme un fichier même en cas d’exception ?",
    "o": [
      "Le bloc with",
      "La boucle while placée autour de la lecture",
      "L’instruction pass",
      "La fonction print"
    ],
    "e": "Le gestionnaire de contexte libère la ressource à la sortie, quelle qu’en soit la raison.",
    "w": {
      "1": "Une boucle répète, elle ne libère rien.",
      "2": "Elle n’effectue aucune action.",
      "3": "Elle affiche seulement du texte."
    }
  },
  {
    "id": "g-err-q15",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-resources"
    ],
    "p": "Un appel réseau sans délai maximal peut finir par épuiser les ressources d’un service.",
    "v": true,
    "e": "Les requêtes bloquées s’accumulent et occupent connexions et fils d’exécution. Fixez une durée adaptée à chaque dépendance."
  },
  {
    "id": "g-err-q16",
    "t": "single",
    "d": 3,
    "s": [
      "g-err-resources"
    ],
    "p": "Pourquoi une reprise sur un paiement doit-elle être idempotente ?",
    "o": [
      "Pour ne pas débiter deux fois",
      "Pour raccourcir le message d’erreur",
      "Pour éviter de journaliser",
      "Pour changer de devise"
    ],
    "e": "Une réponse perdue ne dit pas si l’opération a eu lieu : la répéter doit être sans effet double.",
    "w": {
      "1": "La longueur du message n’est pas en jeu.",
      "2": "La trace reste nécessaire.",
      "3": "La devise n’est pas concernée."
    }
  },
  {
    "id": "g-err-q17",
    "t": "short",
    "d": 2,
    "s": [
      "g-err-resources"
    ],
    "p": "Quel adjectif désigne une opération qu’on peut répéter sans effet supplémentaire ?",
    "a": [
      "idempotente",
      "idempotent"
    ],
    "e": "L’idempotence rend les reprises après erreur sans danger. Un identifiant de requête aide à la mettre en œuvre."
  },
  {
    "id": "g-err-q18",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-resources"
    ],
    "p": "Un fichier temporaire contient des données sensibles et le traitement échoue. Que prévoir ?",
    "o": [
      "Sa suppression automatique même en échec",
      "Sa conservation sur place pour une inspection publique",
      "Son envoi à l’utilisateur anonyme",
      "Son renommage en fichier permanent"
    ],
    "e": "La libération doit être écrite pour le chemin d’erreur autant que pour le succès.",
    "w": {
      "1": "Les données seraient exposées.",
      "2": "Ce serait une divulgation directe.",
      "3": "Le risque deviendrait durable."
    }
  },
  {
    "id": "g-err-q19",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-logging"
    ],
    "p": "Que ne faut-il jamais écrire dans un journal ?",
    "o": [
      "Le mot de passe saisi",
      "L’heure de l’événement",
      "Le résultat de l’opération",
      "L’identifiant interne du compte"
    ],
    "e": "Le journal circule et se conserve : un secret écrit y est exposé longtemps.",
    "w": {
      "1": "L’heure est indispensable à l’enquête.",
      "2": "Le résultat est l’information clé.",
      "3": "Il permet d’attribuer sans révéler de secret."
    }
  },
  {
    "id": "g-err-q20",
    "t": "multi",
    "d": 2,
    "s": [
      "g-err-logging"
    ],
    "p": "Quels événements méritent une trace de sécurité ? (plusieurs réponses)",
    "o": [
      "Les échecs de connexion",
      "Les refus d’accès",
      "Les changements de droits",
      "Le déplacement de la souris",
      "Le zoom de la page"
    ],
    "k": 3,
    "e": "Ces faits permettent de repérer et de reconstituer un abus. Vérifiez aussi les journaux des intermédiaires.",
    "w": {
      "3": "Bruit sans valeur de sécurité.",
      "4": "N’informe sur aucune action sensible."
    }
  },
  {
    "id": "g-err-q21",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-logging"
    ],
    "p": "Pourquoi éviter de journaliser l’objet requête entier ?",
    "o": [
      "Il contient en-têtes et champs secrets",
      "Il est impossible à convertir en une chaîne de texte",
      "Il ralentit toujours le réseau",
      "Il remplace la base de données"
    ],
    "e": "L’en-tête d’autorisation ou le mot de passe du formulaire seraient copiés avec le reste.",
    "w": {
      "1": "La conversion fonctionne, c’est bien le problème.",
      "2": "Le réseau n’est pas la question.",
      "3": "Un journal ne stocke pas l’état métier."
    }
  },
  {
    "id": "g-err-q22",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-logging"
    ],
    "p": "Quel est l’avantage d’un journal structuré ?",
    "o": [
      "Ses champs se recherchent facilement",
      "Il occupe toujours nettement moins de place sur disque",
      "Il chiffre les données écrites",
      "Il dispense de fixer une durée"
    ],
    "e": "Des champs nommés permettent filtres et corrélations fiables. Un format commun simplifie les corrélations.",
    "w": {
      "1": "Il est souvent plus volumineux.",
      "2": "La structure ne protège pas le contenu.",
      "3": "La conservation reste à décider."
    }
  },
  {
    "id": "g-err-q23",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-logging"
    ],
    "p": "Masquer un jeton avant l’écriture est préférable à restreindre ensuite la lecture du journal.",
    "v": true,
    "e": "Ce qui n’est pas écrit ne peut ni fuiter ni être copié ailleurs."
  },
  {
    "id": "g-err-q24",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-logging"
    ],
    "p": "Que consigner pour un échec de connexion ?",
    "o": [
      "Compte visé, origine, heure et résultat",
      "Compte visé avec le mot de passe qui a été essayé",
      "Jeton de session et adresse",
      "Contenu complet du formulaire"
    ],
    "e": "Ces champs suffisent à détecter des essais répétés sans exposer de secret.",
    "w": {
      "1": "Le mot de passe essayé est souvent presque le bon.",
      "2": "Un jeton permet de reprendre une session.",
      "3": "Il contient le mot de passe en clair."
    }
  },
  {
    "id": "g-err-q25",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-integrity"
    ],
    "p": "Que permet l’injection dans un journal ?",
    "o": [
      "Fabriquer de fausses entrées trompeuses",
      "Augmenter la quantité de mémoire du serveur visé",
      "Chiffrer la base de données",
      "Réparer les erreurs du code"
    ],
    "e": "Un retour à la ligne dans une entrée crée une ligne qui semble authentique. L’enquête peut alors être menée sur de faux faits.",
    "w": {
      "1": "Aucune ressource n’est ajoutée.",
      "2": "Le chiffrement n’est pas concerné.",
      "3": "Rien n’est corrigé, au contraire."
    }
  },
  {
    "id": "g-err-q26",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-integrity"
    ],
    "p": "Comment empêcher une entrée utilisateur de casser le format du journal ?",
    "o": [
      "Échapper ou retirer les caractères de contrôle",
      "Tronquer systématiquement toute entrée à cent caractères",
      "Ajouter un espace à la fin",
      "Ne garder que la première lettre"
    ],
    "e": "Un formateur structuré échappe les retours à la ligne et garde la donnée dans son champ.",
    "w": {
      "1": "Un retour à la ligne tient dans les cent premiers.",
      "2": "Cela ne neutralise rien.",
      "3": "L’information utile serait perdue."
    }
  },
  {
    "id": "g-err-q27",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-integrity"
    ],
    "p": "L’application devrait pouvoir effacer librement les journaux centralisés.",
    "v": false,
    "e": "Un intrus qui la contrôle effacerait sa trace : l’envoi doit être en ajout seul."
  },
  {
    "id": "g-err-q28",
    "t": "multi",
    "d": 2,
    "s": [
      "g-err-integrity"
    ],
    "p": "Que doit vérifier un test de panne d’autorisation ? (plusieurs réponses)",
    "o": [
      "L’accès est refusé",
      "La réponse ne révèle rien d’interne",
      "Une trace sans secret existe",
      "Le détail de l’erreur est affiché",
      "Le serveur redémarre aussitôt"
    ],
    "k": 3,
    "e": "Refus, discrétion et trace sont les trois effets attendus. Automatisez ce contrôle dans la chaîne de tests.",
    "w": {
      "3": "Ce serait une fuite d’informations internes.",
      "4": "Une panne gérée n’exige pas de redémarrage."
    }
  },
  {
    "id": "g-err-q29",
    "t": "single",
    "d": 3,
    "s": [
      "g-err-integrity"
    ],
    "p": "Des milliers d’erreurs identiques remplissent le disque. Quelle mesure est adaptée ?",
    "o": [
      "Limiter le débit en gardant un compteur",
      "Désactiver complètement toute la journalisation",
      "Supprimer les traces de sécurité",
      "Afficher les erreurs aux visiteurs"
    ],
    "e": "On conserve l’information, fréquence comprise, sans saturer le stockage.",
    "w": {
      "1": "On deviendrait aveugle en pleine attaque.",
      "2": "Les preuves seraient détruites.",
      "3": "Cela expose des détails sans soulager le disque."
    }
  },
  {
    "id": "g-err-q30",
    "t": "open",
    "d": 3,
    "s": [
      "g-err-failclosed",
      "g-err-messages"
    ],
    "p": "Relisez : « try: verifier() except: pass » avant une action sensible. Expliquez le risque et proposez une correction.",
    "m": "L’erreur est avalée et l’action s’exécute sans contrôle. Il faut attraper les erreurs prévues, refuser, journaliser sans secret, laisser remonter le reste, et ajouter un test de panne.",
    "c": [
      "Identifie l’échec ouvert",
      "Refuse et journalise",
      "Prévoit un test"
    ],
    "e": "Le code le plus court est ici le plus dangereux : il transforme toute panne en accord."
  },
  {
    "id": "g-err-q31",
    "t": "open",
    "d": 2,
    "s": [
      "g-err-logging",
      "g-err-integrity"
    ],
    "p": "Vous découvrez des jetons de session dans les journaux. Que faites-vous ?",
    "m": "Révoquer les sessions concernées, corriger le code pour masquer, purger les copies selon les règles, limiter l’accès, vérifier les usages suspects et ajouter un contrôle automatique.",
    "c": [
      "Révoque les jetons",
      "Corrige la source",
      "Traite les copies et surveille"
    ],
    "e": "Le secret a déjà voyagé : le corriger à la source ne suffit pas, il faut l’invalider."
  },
  {
    "id": "g-err-q32",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-messages",
      "g-err-integrity"
    ],
    "p": "À quoi sert la référence affichée avec un message d’erreur ?",
    "o": [
      "Retrouver l’entrée correspondante du journal",
      "Remplacer à sa place le mot de passe que l’utilisateur a perdu",
      "Chiffrer la réponse envoyée",
      "Compter les visiteurs du site"
    ],
    "e": "Le support relie la plainte au détail technique sans rien exposer.",
    "w": {
      "1": "Elle ne donne aucun accès.",
      "2": "Elle ne protège pas le transport.",
      "3": "La fréquentation se suit avec des outils distincts."
    }
  },
  {
    "id": "g-err-q33",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-failclosed",
      "g-err-resources"
    ],
    "p": "Un délai d’attente est dépassé pendant un contrôle de droits. Comment le traiter ?",
    "o": [
      "Comme un échec : on refuse l’accès",
      "Comme un succès implicite",
      "Comme une erreur à ignorer",
      "Comme une demande de reprise sans fin"
    ],
    "e": "Aucune réponse n’est pas un accord ; les reprises restent bornées. La politique de refus vaut aussi pour les lenteurs.",
    "w": {
      "1": "Rien n’a été confirmé.",
      "2": "Le contrôle n’aurait jamais eu lieu.",
      "3": "Cela épuiserait les ressources."
    }
  },
  {
    "id": "g-err-q34",
    "t": "truefalse",
    "d": 1,
    "s": [
      "g-err-logging"
    ],
    "p": "Plus un journal contient de données personnelles, plus il est utile et sans risque.",
    "v": false,
    "e": "Chaque donnée ajoutée augmente l’impact d’une fuite et les obligations légales."
  },
  {
    "id": "g-err-q35",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-integrity",
      "g-err-failclosed"
    ],
    "p": "Pourquoi écrire un test pour un chemin d’erreur rare ?",
    "o": [
      "Il ne sera sinon jamais exécuté avant l’incident",
      "Les tests rendent ensuite les pannes impossibles",
      "Cela supprime le besoin de journaux",
      "Cela accélère la base de données"
    ],
    "e": "Un code jamais exécuté contient souvent des erreurs, et ici elles touchent la sécurité.",
    "w": {
      "1": "Un test ne supprime aucune panne.",
      "2": "Les journaux restent nécessaires en production.",
      "3": "La performance n’est pas l’objet."
    }
  },
  {
    "id": "g-err-q36",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-messages",
      "g-err-failclosed"
    ],
    "p": "Quel est le rôle d’un gestionnaire central d’erreurs ?",
    "o": [
      "Journaliser puis répondre de façon neutre",
      "Masquer les erreurs sans jamais les enregistrer",
      "Autoriser toute opération en échec",
      "Afficher le détail à chaque visiteur"
    ],
    "e": "Il rend le comportement sûr uniforme pour toutes les erreurs non prévues.",
    "w": {
      "1": "Sans trace, rien ne peut être analysé.",
      "2": "L’échec deviendrait un passe-droit.",
      "3": "Des informations internes fuiraient."
    }
  },
  {
    "id": "g-err-q37",
    "t": "multi",
    "d": 2,
    "s": [
      "g-err-failclosed",
      "g-err-messages"
    ],
    "p": "Quels motifs alertent un relecteur de code ? (plusieurs réponses)",
    "o": [
      "Un bloc de capture vide",
      "Un accord renvoyé après une erreur",
      "Une exception renvoyée au client",
      "Une variable nommée clairement",
      "Un test de panne documenté"
    ],
    "k": 3,
    "e": "Les trois premiers masquent l’échec, l’autorisent ou le divulguent.",
    "w": {
      "3": "C’est au contraire une bonne pratique.",
      "4": "Ce test protège justement du problème."
    }
  },
  {
    "id": "g-err-q38",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-logging",
      "g-err-integrity"
    ],
    "p": "Classer tous les événements au niveau « erreur » aide à repérer les incidents graves.",
    "v": false,
    "e": "Les événements graves se noient dans la masse : les niveaux doivent distinguer."
  },
  {
    "id": "g-err-q39",
    "t": "single",
    "d": 2,
    "s": [
      "g-err-logging"
    ],
    "p": "Quel événement justifie de prévenir immédiatement quelqu’un ?",
    "o": [
      "La panne d’un composant de sécurité",
      "Une date saisie dans un format mal formé",
      "Une page introuvable isolée",
      "Un utilisateur qui se déconnecte"
    ],
    "e": "Tant qu’il est en panne, des contrôles sont absents ou des utilisateurs bloqués.",
    "w": {
      "1": "C’est une erreur ordinaire de saisie.",
      "2": "Un cas isolé est banal.",
      "3": "C’est le fonctionnement normal."
    }
  },
  {
    "id": "g-err-q40",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-err-integrity",
      "g-err-failclosed"
    ],
    "p": "Un outil d’analyse statique décide correctement à lui seul s’il faut refuser ou dégrader.",
    "v": false,
    "e": "Il repère des motifs mais ignore l’enjeu métier de chaque fonction."
  },
  {
    "id": "g-err-q41",
    "t": "single",
    "d": 3,
    "s": [
      "g-err-resources",
      "g-err-failclosed"
    ],
    "p": "Un service tiers répond très lentement et les requêtes s’accumulent. Quelle mesure vient en premier ?",
    "o": [
      "Fixer un délai maximal avec échec sûr",
      "Attendre indéfiniment chaque réponse",
      "Relancer sans limite chaque appel",
      "Retirer la journalisation des appels"
    ],
    "e": "Le délai libère les ressources et le refus ou la dégradation prévus s’appliquent.",
    "w": {
      "1": "Les ressources finiraient par manquer.",
      "2": "La charge du tiers serait aggravée.",
      "3": "On perdrait la vue sur l’incident."
    }
  },
  {
    "id": "g-err-q42",
    "t": "single",
    "d": 1,
    "s": [
      "g-err-resources"
    ],
    "p": "Que protège la libération automatique d’un verrou ?",
    "o": [
      "Un blocage durable après une erreur",
      "Le vol du code source",
      "Une panne de l’écran",
      "La simple lecture des journaux du serveur"
    ],
    "e": "Sans libération sur le chemin d’erreur, les opérations suivantes restent bloquées.",
    "w": {
      "1": "Un verrou ne protège pas le code source.",
      "2": "Le matériel n’est pas concerné.",
      "3": "Les droits de lecture sont distincts."
    }
  }
];
