import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "i-siem-q1",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-sources"
    ],
    "p": "Par quoi commencer pour choisir les journaux à collecter ?",
    "o": [
      "Par les scénarios que l’on veut détecter",
      "Par la source la plus volumineuse de tout le réseau",
      "Par les formats les plus faciles à lire",
      "Par le prix du disque disponible"
    ],
    "e": "Les scénarios redoutés désignent les événements utiles ; le volume seul ne détecte rien.",
    "w": {
      "1": "Le volume ne garantit aucune utilité.",
      "2": "La facilité d’analyse ne dit pas ce qu’on verra.",
      "3": "Le coût contraint mais ne choisit pas."
    }
  },
  {
    "id": "i-siem-q2",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-sources"
    ],
    "p": "Quelle source montre le mieux une devinette de mot de passe contre un accès distant ?",
    "o": [
      "Les journaux d’authentification du VPN",
      "Les journaux d’accès du site public",
      "La température de la salle serveur",
      "Le catalogue des logiciels achetés"
    ],
    "e": "Les échecs et réussites d’authentification y apparaissent avec le compte et l’adresse source.",
    "w": {
      "1": "Ils ne voient pas les connexions au VPN.",
      "2": "La température ne dit rien des comptes essayés.",
      "3": "Un catalogue d’achats n’enregistre aucune connexion."
    }
  },
  {
    "id": "i-siem-q3",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-siem-sources"
    ],
    "p": "Une règle peut rester silencieuse parce que l’événement attendu n’est jamais journalisé.",
    "v": true,
    "e": "Certaines catégories d’audit sont désactivées par défaut : il faut le vérifier sur la source."
  },
  {
    "id": "i-siem-q4",
    "t": "multi",
    "d": 2,
    "s": [
      "i-siem-sources"
    ],
    "p": "Quelles sources aident à repérer une fuite de données ? (plusieurs réponses)",
    "o": [
      "Les journaux du proxy",
      "Les requêtes DNS",
      "Les accès aux partages",
      "La liste des congés",
      "Le plan des bureaux"
    ],
    "k": 3,
    "e": "Elles montrent ce qui est lu et ce qui sort du réseau. Croisez-les pour savoir qui a lu puis envoyé quoi.",
    "w": {
      "3": "Elle ne trace aucun transfert.",
      "4": "Il ne contient aucun événement."
    }
  },
  {
    "id": "i-siem-q5",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-sources"
    ],
    "p": "Que signifie le sigle SIEM dans son usage courant ?",
    "o": [
      "Une plateforme qui centralise et analyse les événements",
      "Un antivirus installé séparément sur chacun des téléphones",
      "Un protocole de chiffrement des disques",
      "Un format de fichier de sauvegarde"
    ],
    "e": "Il rassemble les événements de nombreuses sources, les rend interrogeables et alerte.",
    "w": {
      "1": "Un antivirus protège un appareil, il ne centralise pas.",
      "2": "Il n’assure pas le chiffrement.",
      "3": "Un SIEM est un service complet, bien plus qu’un type de fichier."
    }
  },
  {
    "id": "i-siem-q6",
    "t": "single",
    "d": 3,
    "s": [
      "i-siem-sources",
      "i-siem-rules"
    ],
    "p": "Le budget impose de choisir entre deux sources. Quel critère est le plus pertinent ?",
    "o": [
      "Les scénarios prioritaires qu’elle permet de voir",
      "L’ancienneté du fournisseur qui commercialise le produit",
      "La longueur des lignes produites",
      "L’ordre alphabétique des noms"
    ],
    "e": "La valeur d’une source se mesure à ce qu’elle permet de détecter face aux risques retenus.",
    "w": {
      "1": "L’âge du fournisseur ne dit pas ce que l’on verra.",
      "2": "La verbosité n’est pas une qualité.",
      "3": "Critère arbitraire."
    }
  },
  {
    "id": "i-siem-q7",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "À quoi sert la normalisation des journaux ?",
    "o": [
      "Donner les mêmes noms aux mêmes informations",
      "Supprimer d’un coup tous les événements jugés trop anciens",
      "Chiffrer les disques des sources",
      "Accélérer les horloges en retard"
    ],
    "e": "Un champ commun permet d’écrire une recherche unique sur des produits différents. Sans cela, il faudrait une requête par produit.",
    "w": {
      "1": "C’est la conservation qui gère l’ancienneté.",
      "2": "Le chiffrement est une autre mesure.",
      "3": "La synchronisation relève de NTP."
    }
  },
  {
    "id": "i-siem-q8",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "Après une mise à jour d’un pare-feu, le champ « adresse source » est vide. Cause probable ?",
    "o": [
      "Le format a changé et l’analyse échoue",
      "Les attaquants ont entièrement cessé toute leur activité",
      "Le SIEM a effacé les adresses IP",
      "L’heure d’été a été appliquée"
    ],
    "e": "L’extraction des champs dépend du format exact ; un changement la fait échouer sans erreur visible.",
    "w": {
      "1": "Les événements arrivent toujours.",
      "2": "Il n’efface pas des champs à la réception.",
      "3": "L’heure ne vide pas un champ d’adresse."
    }
  },
  {
    "id": "i-siem-q9",
    "t": "short",
    "d": 1,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "Quel terme désigne l’extraction de champs à partir d’une ligne brute ? (mot anglais courant : …ing)",
    "a": [
      "parsing"
    ],
    "e": "Le « parsing », ou analyse syntaxique, découpe la ligne en champs nommés. On parle aussi d’analyse des journaux."
  },
  {
    "id": "i-siem-q10",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "Les journaux centralisés peuvent contenir des données sensibles à protéger.",
    "v": true,
    "e": "Saisies erronées, jetons, adresses et noms y apparaissent : accès et conservation doivent être maîtrisés."
  },
  {
    "id": "i-siem-q11",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "Où masquer de préférence un jeton qui apparaît dans des journaux ?",
    "o": [
      "À la source ou à la collecte",
      "Uniquement sur l’écran de l’analyste qui consulte",
      "Après dix ans de conservation",
      "Dans le rapport annuel seulement"
    ],
    "e": "Ce qui n’est jamais stocké ne peut pas fuiter. Le masquage tardif laisse une copie exposée.",
    "w": {
      "1": "La donnée resterait enregistrée en clair.",
      "2": "L’exposition aurait duré des années.",
      "3": "Le stockage contiendrait toujours le jeton."
    }
  },
  {
    "id": "i-siem-q12",
    "t": "multi",
    "d": 2,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "Quelles étapes font partie de la chaîne de traitement ? (plusieurs réponses)",
    "o": [
      "La collecte",
      "La normalisation",
      "L’indexation",
      "La défragmentation de l’écran",
      "La mise sous tension manuelle de chaque ligne"
    ],
    "k": 3,
    "e": "Collecter, normaliser et indexer rendent l’événement recherchable.",
    "w": {
      "3": "Cette opération n’existe pas.",
      "4": "Une ligne de journal ne se met pas sous tension."
    }
  },
  {
    "id": "i-siem-q13",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-health"
    ],
    "p": "Avant de corréler, quel bénéfice apporte une heure commune à toutes les sources ?",
    "o": [
      "Pour ordonner correctement les événements",
      "La réduction de la taille totale des journaux conservés",
      "Pour chiffrer les communications",
      "Pour éviter de stocker les alertes"
    ],
    "e": "Un décalage de quelques minutes peut inverser la cause et la conséquence. La chronologie de l’incident en dépend entièrement.",
    "w": {
      "1": "La taille ne dépend pas de l’heure.",
      "2": "La synchronisation ne chiffre rien.",
      "3": "Les alertes restent stockées."
    }
  },
  {
    "id": "i-siem-q14",
    "t": "short",
    "d": 1,
    "s": [
      "i-siem-health"
    ],
    "p": "Quel protocole synchronise les horloges sur un réseau ? (sigle)",
    "a": [
      "NTP"
    ],
    "e": "NTP, Network Time Protocol, aligne les horloges sur une référence commune."
  },
  {
    "id": "i-siem-q15",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-health"
    ],
    "p": "Quel fuseau privilégier pour stocker les horodatages de sources réparties ?",
    "o": [
      "Le temps universel UTC",
      "L’heure locale de chaque site, sans précision",
      "L’heure du poste de l’analyste",
      "Aucune heure, seulement la date"
    ],
    "e": "UTC évite les ambiguïtés de fuseaux et de changements d’heure. L’affichage local reste possible à la lecture.",
    "w": {
      "1": "Sans fuseau, les comparaisons sont fausses.",
      "2": "Elle change selon la personne.",
      "3": "L’ordre des faits serait perdu."
    }
  },
  {
    "id": "i-siem-q16",
    "t": "single",
    "d": 3,
    "s": [
      "i-siem-health",
      "i-siem-rules"
    ],
    "p": "Des événements arrivent avec trois heures de retard. Quel effet sur une règle observant les dix dernières minutes ?",
    "o": [
      "Elle peut ne jamais les prendre en compte",
      "Elle les compte trois fois de suite",
      "Elle devient automatiquement plus précise",
      "Elle corrige seule l’horodatage"
    ],
    "e": "Selon l’heure utilisée, les événements tardifs tombent hors de la fenêtre évaluée.",
    "w": {
      "1": "Rien ne les duplique.",
      "2": "Le retard dégrade la détection.",
      "3": "Une règle ne réécrit pas les données."
    }
  },
  {
    "id": "i-siem-q17",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-siem-health"
    ],
    "p": "L’arrêt des événements d’une source critique mérite une alerte.",
    "v": true,
    "e": "Panne ou désactivation volontaire : dans les deux cas on ne voit plus rien."
  },
  {
    "id": "i-siem-q18",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-health"
    ],
    "p": "Quel indicateur révèle des événements mal interprétés ?",
    "o": [
      "La part d’événements non analysés",
      "Le nombre de fenêtres ouvertes sur le poste de l’analyste",
      "La longueur des mots de passe",
      "Le nombre total d’alertes émises"
    ],
    "e": "Une hausse signale un format inconnu ou modifié. Suivez-la source par source après chaque mise à jour.",
    "w": {
      "1": "Le nombre de fenêtres dépend de l’analyste, pas des données.",
      "2": "Il ne concerne pas l’analyse des journaux.",
      "3": "Il dépend des règles, pas de l’analyse des lignes."
    }
  },
  {
    "id": "i-siem-q19",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-rules"
    ],
    "p": "Que fait une règle de seuil ?",
    "o": [
      "Elle alerte au-delà d’un nombre dans une fenêtre",
      "Elle bloque en permanence tout le trafic de la source",
      "Elle efface les événements répétés",
      "Elle change le mot de passe visé"
    ],
    "e": "Elle compte des événements sur une durée et déclenche au dépassement. Le seuil et la fenêtre s’ajustent à l’activité normale.",
    "w": {
      "1": "Une règle de détection ne filtre pas le trafic.",
      "2": "Les événements sont conservés.",
      "3": "Elle n’agit pas sur les comptes."
    }
  },
  {
    "id": "i-siem-q20",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-rules"
    ],
    "p": "Qu’est-ce qu’une corrélation ?",
    "o": [
      "La mise en relation de plusieurs événements",
      "La compression d’un fichier de journal avant son archivage",
      "La suppression des doublons de comptes",
      "La mise à jour d’un agent de collecte"
    ],
    "e": "Des événements reliés par un champ commun et une fenêtre de temps racontent un scénario.",
    "w": {
      "1": "Cela concerne le stockage.",
      "2": "C’est de la gestion d’identité.",
      "3": "C’est de la maintenance."
    }
  },
  {
    "id": "i-siem-q21",
    "t": "single",
    "d": 3,
    "s": [
      "i-siem-rules"
    ],
    "p": "Une source essaie un seul mot de passe sur 500 comptes. Quelle règle la détecte ?",
    "o": [
      "Compter les comptes distincts visés par source",
      "Compter les échecs de chaque compte séparément",
      "Alerter seulement après une sauvegarde",
      "Surveiller la taille des fichiers reçus"
    ],
    "e": "Chaque compte n’a qu’un échec : seul le regroupement par source fait apparaître le motif.",
    "w": {
      "1": "Aucun compte ne franchit le seuil.",
      "2": "Une sauvegarde n’apparaît qu’après coup et ne voit aucun essai.",
      "3": "Les tentatives ne sont pas des fichiers."
    }
  },
  {
    "id": "i-siem-q22",
    "t": "short",
    "d": 2,
    "s": [
      "i-siem-rules"
    ],
    "p": "Quel format ouvert décrit des règles de détection indépendamment du produit ?",
    "a": [
      "Sigma"
    ],
    "e": "Les règles Sigma sont converties vers le langage de requête de chaque outil. Une même règle sert ainsi à plusieurs équipes."
  },
  {
    "id": "i-siem-q23",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-siem-rules"
    ],
    "p": "Tester une règle avec des événements qui ne doivent pas la déclencher est utile.",
    "v": true,
    "e": "On mesure ainsi les faux positifs avant la mise en service. Gardez ces cas pour les rejouer après chaque changement."
  },
  {
    "id": "i-siem-q24",
    "t": "multi",
    "d": 2,
    "s": [
      "i-siem-rules"
    ],
    "p": "Qu’est-ce qui permet de relier deux événements ? (plusieurs réponses)",
    "o": [
      "Un champ commun comme le compte",
      "Une proximité dans le temps",
      "Le même niveau de gravité",
      "Un fichier de même taille"
    ],
    "k": 2,
    "e": "Clé commune et fenêtre temporelle sont les deux piliers d’une corrélation.",
    "w": {
      "2": "Deux faits sans rapport peuvent le partager.",
      "3": "La taille n’identifie pas un acteur."
    }
  },
  {
    "id": "i-siem-q25",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-noise"
    ],
    "p": "Qu’est-ce qu’un faux positif ?",
    "o": [
      "Une alerte sans activité malveillante",
      "Une attaque réelle qui n’a déclenché aucune règle",
      "Un journal arrivé en retard",
      "Un compte sans mot de passe"
    ],
    "e": "La règle a réagi à une activité légitime. Il coûte du temps d’analyse à chaque occurrence.",
    "w": {
      "1": "C’est un faux négatif.",
      "2": "C’est un problème de collecte.",
      "3": "C’est une faiblesse de configuration."
    }
  },
  {
    "id": "i-siem-q26",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-noise"
    ],
    "p": "Comment réduire le bruit d’une alerte causée par une sauvegarde nocturne ?",
    "o": [
      "Une exception étroite, datée et justifiée",
      "La désactivation complète de la règle concernée",
      "L’exclusion de tous les serveurs",
      "La suppression des journaux de nuit"
    ],
    "e": "On exclut ce cas précis, avec un motif et une date, sans perdre la détection du reste.",
    "w": {
      "1": "La détection disparaîtrait entièrement.",
      "2": "L’angle mort serait immense.",
      "3": "On détruirait aussi les preuves."
    }
  },
  {
    "id": "i-siem-q27",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-noise"
    ],
    "p": "Que doit contenir une alerte exploitable ?",
    "o": [
      "Les faits, la cible et quoi vérifier",
      "Un simple code d’erreur sans aucune explication",
      "Seulement l’heure de génération",
      "La liste de toutes les règles"
    ],
    "e": "L’analyste doit comprendre et agir sans reconstituer le contexte depuis zéro.",
    "w": {
      "1": "Il faudrait tout rechercher soi-même.",
      "2": "L’heure seule ne dit rien.",
      "3": "Cela n’aide pas à traiter ce cas."
    }
  },
  {
    "id": "i-siem-q28",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-siem-noise"
    ],
    "p": "Plus une plateforme produit d’alertes, mieux elle protège.",
    "v": false,
    "e": "Un volume ingérable conduit à ignorer les alertes, y compris les vraies."
  },
  {
    "id": "i-siem-q29",
    "t": "single",
    "d": 3,
    "s": [
      "i-siem-noise"
    ],
    "p": "Deux alertes identiques visent un compte de test et un compte administrateur. Comment les traiter ?",
    "o": [
      "Prioriser selon la valeur de la cible",
      "Toujours traiter la plus ancienne en premier",
      "Ignorer celle de l’administrateur",
      "Fusionner les deux sans les lire"
    ],
    "e": "L’impact potentiel d’un compte privilégié est bien plus élevé. La priorité combine vraisemblance et gravité.",
    "w": {
      "1": "L’âge seul ignore le risque.",
      "2": "C’est la plus grave des deux.",
      "3": "Elles concernent des cibles différentes."
    }
  },
  {
    "id": "i-siem-q30",
    "t": "multi",
    "d": 2,
    "s": [
      "i-siem-noise"
    ],
    "p": "Quelles mesures suivent la qualité des règles ? (plusieurs réponses)",
    "o": [
      "Volume d’alertes par jour",
      "Part de faux positifs par règle",
      "Délai de prise en charge",
      "Nombre de règles écrites",
      "Taille totale des journaux"
    ],
    "k": 3,
    "e": "Ces indicateurs montrent la charge, la justesse et la réactivité. Suivez leur évolution d’un mois à l’autre.",
    "w": {
      "3": "Plus de règles n’est pas un gage de qualité.",
      "4": "Le volume ne juge pas la justesse d’une règle."
    }
  },
  {
    "id": "i-siem-q31",
    "t": "open",
    "d": 3,
    "s": [
      "i-siem-rules",
      "i-siem-noise"
    ],
    "p": "Concevez une détection de prise de compte à partir de l’annuaire et du VPN, puis expliquez comment limiter les faux positifs.",
    "m": "Corréler une série d’échecs puis une réussite, ou une connexion depuis un contexte inhabituel suivie d’un changement de droits ; compter aussi les comptes distincts par source. Affiner avec des exceptions étroites et datées, tester avec des cas positifs et négatifs.",
    "c": [
      "Relie au moins deux événements par une clé et une fenêtre",
      "Traite la pulvérisation ou le contexte",
      "Propose des exceptions étroites et des tests"
    ],
    "e": "Une bonne détection combine un motif, un contexte et une méthode de vérification."
  },
  {
    "id": "i-siem-q32",
    "t": "open",
    "d": 2,
    "s": [
      "i-siem-health",
      "i-siem-sources"
    ],
    "p": "Comment vérifier régulièrement que le SIEM voit encore ce qu’il est censé voir ?",
    "m": "Tenir la liste des sources attendues avec leur fréquence, alerter sur les silences et les retards, suivre les échecs d’analyse et rejouer des événements de test qui doivent déclencher les règles.",
    "c": [
      "Inventaire et détection des silences",
      "Contrôle de l’analyse et de l’heure",
      "Test de bout en bout des règles"
    ],
    "e": "Une plateforme de détection se dégrade sans bruit : il faut la surveiller elle aussi."
  },
  {
    "id": "i-siem-q33",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-rules",
      "i-siem-health"
    ],
    "p": "Pourquoi versionner les règles de détection ?",
    "o": [
      "Pour savoir qui a changé quoi et revenir en arrière",
      "Pour augmenter la vitesse générale de tout le réseau",
      "Pour éviter de synchroniser l’heure",
      "Pour supprimer les anciens journaux"
    ],
    "e": "Une règle modifiée sans trace peut cesser de détecter sans que personne le sache.",
    "w": {
      "1": "Sans effet sur le réseau.",
      "2": "La synchronisation reste nécessaire.",
      "3": "La conservation est gérée séparément."
    }
  },
  {
    "id": "i-siem-q34",
    "t": "truefalse",
    "d": 3,
    "s": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "p": "Exclure entièrement un compte de service d’une règle est préférable à une exception limitée à son serveur.",
    "v": false,
    "e": "Un attaquant qui vole ce compte l’utilisera ailleurs : seule l’exception étroite le révèle."
  },
  {
    "id": "i-siem-q35",
    "t": "single",
    "d": 1,
    "s": [
      "i-siem-pipeline"
    ],
    "p": "Comment un serveur transmet-il souvent ses journaux à la plateforme ?",
    "o": [
      "Par un agent ou un envoi réseau",
      "Par un courriel mensuel rédigé entièrement à la main",
      "Par impression puis numérisation",
      "Par une clé USB quotidienne uniquement"
    ],
    "e": "L’envoi automatique et continu permet une détection rapide. Le transport doit aussi être protégé en route.",
    "w": {
      "1": "Le délai rendrait la détection inutile.",
      "2": "L’information perdrait sa structure.",
      "3": "Ni rapide ni fiable à grande échelle."
    }
  },
  {
    "id": "i-siem-q36",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-noise"
    ],
    "p": "Qu’est-ce que le tri d’une alerte ?",
    "o": [
      "Une première évaluation pour décider de la suite",
      "Le classement des alertes par ordre alphabétique",
      "La suppression automatique des alertes anciennes",
      "La traduction des journaux dans une autre langue"
    ],
    "e": "Le tri conduit à clore, surveiller ou déclencher la procédure d’incident, avec un motif écrit.",
    "w": {
      "1": "L’ordre des noms n’aide aucune décision.",
      "2": "On perdrait des faits sans les avoir examinés.",
      "3": "La langue ne change pas la gravité."
    }
  },
  {
    "id": "i-siem-q37",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "p": "Le même outil d’inventaire est signalé chaque jour comme un balayage. Que faire ?",
    "o": [
      "Ajuster la règle avec une exception précise",
      "Fermer l’alerte à la main indéfiniment",
      "Arrêter la collecte des journaux réseau",
      "Ignorer désormais tous les balayages"
    ],
    "e": "Un motif récurrent et légitime doit remonter dans la règle, limité à la machine et à l’horaire concernés.",
    "w": {
      "1": "Le temps perdu s’accumulerait sans fin.",
      "2": "On deviendrait aveugle à tout le reste.",
      "3": "Un vrai balayage passerait inaperçu."
    }
  },
  {
    "id": "i-siem-q38",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-siem-noise"
    ],
    "p": "Clore une alerte sans noter la raison facilite le travail du collègue suivant.",
    "v": false,
    "e": "Sans motif écrit, la même vérification sera refaite et la règle ne pourra pas être améliorée."
  },
  {
    "id": "i-siem-q39",
    "t": "single",
    "d": 3,
    "s": [
      "i-siem-health",
      "i-siem-sources"
    ],
    "p": "Une intrusion commencée il y a quatre mois est découverte. Les journaux sont gardés un mois. Conséquence ?",
    "o": [
      "Le point d’entrée ne peut plus être reconstitué",
      "L’intrusion est automatiquement interrompue",
      "Les journaux anciens reviennent à la demande",
      "La corrélation devient plus précise qu’avant"
    ],
    "e": "La durée de conservation se choisit en tenant compte du délai de découverte d’une intrusion.",
    "w": {
      "1": "La conservation n’agit pas sur l’attaquant.",
      "2": "Une donnée effacée sans archive est perdue.",
      "3": "Moins de données ne rend pas plus précis."
    }
  },
  {
    "id": "i-siem-q40",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-siem-pipeline",
      "i-siem-sources"
    ],
    "p": "Conserver tous les journaux sans limite est la solution la plus sûre et la moins coûteuse.",
    "v": false,
    "e": "Le stockage coûte et des données personnelles restent exposées : la durée doit être justifiée."
  },
  {
    "id": "i-siem-q41",
    "t": "multi",
    "d": 2,
    "s": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "p": "Quel contexte aide à trier une alerte ? (plusieurs réponses)",
    "o": [
      "Le rôle du compte concerné",
      "La maintenance prévue ce jour-là",
      "Les alertes récentes sur la cible",
      "La version du produit de collecte",
      "Le nombre total de règles actives"
    ],
    "k": 3,
    "e": "Ces éléments disent si l’activité est attendue et ce que vaut la cible.",
    "w": {
      "3": "Elle n’aide pas à juger cette alerte.",
      "4": "Il ne dit rien de la cible concernée."
    }
  },
  {
    "id": "i-siem-q42",
    "t": "single",
    "d": 2,
    "s": [
      "i-siem-pipeline",
      "i-siem-health"
    ],
    "p": "Pourquoi revenir aux journaux d’origine pendant le tri ?",
    "o": [
      "L’analyse automatique a pu déformer les faits",
      "Les règles exigent une copie imprimée signée",
      "La plateforme efface l’alerte après lecture",
      "Cela remet les horloges des sources à zéro"
    ],
    "e": "Un champ mal extrait peut désigner le mauvais compte : la ligne brute tranche.",
    "w": {
      "1": "Aucune signature n’est nécessaire pour vérifier.",
      "2": "La consultation ne supprime pas l’alerte.",
      "3": "Lire un journal ne modifie aucune horloge."
    }
  }
];
