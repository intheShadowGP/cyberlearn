// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "i-siem-correlation",
  questions: {
    "i-siem-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "Les scénarios redoutés désignent les événements utiles ; le volume seul ne détecte rien.",
      "whyWrong": {
        "d": "Le volume ne garantit aucune utilité.",
        "a": "La facilité d’analyse ne dit pas ce qu’on verra.",
        "c": "Le coût contraint mais ne choisit pas."
      }
    },
    "i-siem-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Les échecs et réussites d’authentification y apparaissent avec le compte et l’adresse source.",
      "whyWrong": {
        "a": "Ils ne voient pas les connexions au VPN.",
        "d": "La température ne dit rien des comptes essayés.",
        "b": "Un catalogue d’achats n’enregistre aucune connexion."
      }
    },
    "i-siem-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Certaines catégories d’audit sont désactivées par défaut : il faut le vérifier sur la source."
    },
    "i-siem-q4": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Elles montrent ce qui est lu et ce qui sort du réseau. Croisez-les pour savoir qui a lu puis envoyé quoi.",
      "whyWrong": {
        "a": "Elle ne trace aucun transfert.",
        "e": "Il ne contient aucun événement."
      }
    },
    "i-siem-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Il rassemble les événements de nombreuses sources, les rend interrogeables et alerte.",
      "whyWrong": {
        "b": "Un antivirus protège un appareil, il ne centralise pas.",
        "c": "Il n’assure pas le chiffrement.",
        "a": "Un SIEM est un service complet, bien plus qu’un type de fichier."
      }
    },
    "i-siem-q6": {
      "type": "single",
      "correct": "a",
      "explanation": "La valeur d’une source se mesure à ce qu’elle permet de détecter face aux risques retenus.",
      "whyWrong": {
        "d": "L’âge du fournisseur ne dit pas ce que l’on verra.",
        "c": "La verbosité n’est pas une qualité.",
        "b": "Critère arbitraire."
      }
    },
    "i-siem-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "Un champ commun permet d’écrire une recherche unique sur des produits différents. Sans cela, il faudrait une requête par produit.",
      "whyWrong": {
        "b": "C’est la conservation qui gère l’ancienneté.",
        "c": "Le chiffrement est une autre mesure.",
        "d": "La synchronisation relève de NTP."
      }
    },
    "i-siem-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "L’extraction des champs dépend du format exact ; un changement la fait échouer sans erreur visible.",
      "whyWrong": {
        "c": "Les événements arrivent toujours.",
        "a": "Il n’efface pas des champs à la réception.",
        "d": "L’heure ne vide pas un champ d’adresse."
      }
    },
    "i-siem-q9": {
      "type": "short",
      "accepted": [
        "parsing"
      ],
      "explanation": "Le « parsing », ou analyse syntaxique, découpe la ligne en champs nommés. On parle aussi d’analyse des journaux."
    },
    "i-siem-q10": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Saisies erronées, jetons, adresses et noms y apparaissent : accès et conservation doivent être maîtrisés."
    },
    "i-siem-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "Ce qui n’est jamais stocké ne peut pas fuiter. Le masquage tardif laisse une copie exposée.",
      "whyWrong": {
        "b": "La donnée resterait enregistrée en clair.",
        "a": "L’exposition aurait duré des années.",
        "c": "Le stockage contiendrait toujours le jeton."
      }
    },
    "i-siem-q12": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "e"
      ],
      "explanation": "Collecter, normaliser et indexer rendent l’événement recherchable.",
      "whyWrong": {
        "a": "Cette opération n’existe pas.",
        "d": "Une ligne de journal ne se met pas sous tension."
      }
    },
    "i-siem-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "Un décalage de quelques minutes peut inverser la cause et la conséquence. La chronologie de l’incident en dépend entièrement.",
      "whyWrong": {
        "b": "La taille ne dépend pas de l’heure.",
        "a": "La synchronisation ne chiffre rien.",
        "d": "Les alertes restent stockées."
      }
    },
    "i-siem-q14": {
      "type": "short",
      "accepted": [
        "NTP"
      ],
      "explanation": "NTP, Network Time Protocol, aligne les horloges sur une référence commune."
    },
    "i-siem-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "UTC évite les ambiguïtés de fuseaux et de changements d’heure. L’affichage local reste possible à la lecture.",
      "whyWrong": {
        "b": "Sans fuseau, les comparaisons sont fausses.",
        "c": "Elle change selon la personne.",
        "a": "L’ordre des faits serait perdu."
      }
    },
    "i-siem-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "Selon l’heure utilisée, les événements tardifs tombent hors de la fenêtre évaluée.",
      "whyWrong": {
        "b": "Rien ne les duplique.",
        "d": "Le retard dégrade la détection.",
        "a": "Une règle ne réécrit pas les données."
      }
    },
    "i-siem-q17": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Panne ou désactivation volontaire : dans les deux cas on ne voit plus rien."
    },
    "i-siem-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Une hausse signale un format inconnu ou modifié. Suivez-la source par source après chaque mise à jour.",
      "whyWrong": {
        "d": "Le nombre de fenêtres dépend de l’analyste, pas des données.",
        "a": "Il ne concerne pas l’analyse des journaux.",
        "c": "Il dépend des règles, pas de l’analyse des lignes."
      }
    },
    "i-siem-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "Elle compte des événements sur une durée et déclenche au dépassement. Le seuil et la fenêtre s’ajustent à l’activité normale.",
      "whyWrong": {
        "b": "Une règle de détection ne filtre pas le trafic.",
        "c": "Les événements sont conservés.",
        "d": "Elle n’agit pas sur les comptes."
      }
    },
    "i-siem-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Des événements reliés par un champ commun et une fenêtre de temps racontent un scénario.",
      "whyWrong": {
        "c": "Cela concerne le stockage.",
        "d": "C’est de la gestion d’identité.",
        "b": "C’est de la maintenance."
      }
    },
    "i-siem-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "Chaque compte n’a qu’un échec : seul le regroupement par source fait apparaître le motif.",
      "whyWrong": {
        "a": "Aucun compte ne franchit le seuil.",
        "d": "Une sauvegarde n’apparaît qu’après coup et ne voit aucun essai.",
        "b": "Les tentatives ne sont pas des fichiers."
      }
    },
    "i-siem-q22": {
      "type": "short",
      "accepted": [
        "Sigma"
      ],
      "explanation": "Les règles Sigma sont converties vers le langage de requête de chaque outil. Une même règle sert ainsi à plusieurs équipes."
    },
    "i-siem-q23": {
      "type": "truefalse",
      "correct": true,
      "explanation": "On mesure ainsi les faux positifs avant la mise en service. Gardez ces cas pour les rejouer après chaque changement."
    },
    "i-siem-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Clé commune et fenêtre temporelle sont les deux piliers d’une corrélation.",
      "whyWrong": {
        "d": "Deux faits sans rapport peuvent le partager.",
        "c": "La taille n’identifie pas un acteur."
      }
    },
    "i-siem-q25": {
      "type": "single",
      "correct": "d",
      "explanation": "La règle a réagi à une activité légitime. Il coûte du temps d’analyse à chaque occurrence.",
      "whyWrong": {
        "c": "C’est un faux négatif.",
        "a": "C’est un problème de collecte.",
        "b": "C’est une faiblesse de configuration."
      }
    },
    "i-siem-q26": {
      "type": "single",
      "correct": "b",
      "explanation": "On exclut ce cas précis, avec un motif et une date, sans perdre la détection du reste.",
      "whyWrong": {
        "d": "La détection disparaîtrait entièrement.",
        "a": "L’angle mort serait immense.",
        "c": "On détruirait aussi les preuves."
      }
    },
    "i-siem-q27": {
      "type": "single",
      "correct": "a",
      "explanation": "L’analyste doit comprendre et agir sans reconstituer le contexte depuis zéro.",
      "whyWrong": {
        "d": "Il faudrait tout rechercher soi-même.",
        "c": "L’heure seule ne dit rien.",
        "b": "Cela n’aide pas à traiter ce cas."
      }
    },
    "i-siem-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Un volume ingérable conduit à ignorer les alertes, y compris les vraies."
    },
    "i-siem-q29": {
      "type": "single",
      "correct": "c",
      "explanation": "L’impact potentiel d’un compte privilégié est bien plus élevé. La priorité combine vraisemblance et gravité.",
      "whyWrong": {
        "a": "L’âge seul ignore le risque.",
        "d": "C’est la plus grave des deux.",
        "b": "Elles concernent des cibles différentes."
      }
    },
    "i-siem-q30": {
      "type": "multi",
      "correct": [
        "b",
        "d",
        "e"
      ],
      "explanation": "Ces indicateurs montrent la charge, la justesse et la réactivité. Suivez leur évolution d’un mois à l’autre.",
      "whyWrong": {
        "c": "Plus de règles n’est pas un gage de qualité.",
        "a": "Le volume ne juge pas la justesse d’une règle."
      }
    },
    "i-siem-q31": {
      "type": "open",
      "model": "Corréler une série d’échecs puis une réussite, ou une connexion depuis un contexte inhabituel suivie d’un changement de droits ; compter aussi les comptes distincts par source. Affiner avec des exceptions étroites et datées, tester avec des cas positifs et négatifs.",
      "criteria": [
        "Relie au moins deux événements par une clé et une fenêtre",
        "Traite la pulvérisation ou le contexte",
        "Propose des exceptions étroites et des tests"
      ],
      "explanation": "Une bonne détection combine un motif, un contexte et une méthode de vérification."
    },
    "i-siem-q32": {
      "type": "open",
      "model": "Tenir la liste des sources attendues avec leur fréquence, alerter sur les silences et les retards, suivre les échecs d’analyse et rejouer des événements de test qui doivent déclencher les règles.",
      "criteria": [
        "Inventaire et détection des silences",
        "Contrôle de l’analyse et de l’heure",
        "Test de bout en bout des règles"
      ],
      "explanation": "Une plateforme de détection se dégrade sans bruit : il faut la surveiller elle aussi."
    },
    "i-siem-q33": {
      "type": "single",
      "correct": "b",
      "explanation": "Une règle modifiée sans trace peut cesser de détecter sans que personne le sache.",
      "whyWrong": {
        "a": "Sans effet sur le réseau.",
        "c": "La synchronisation reste nécessaire.",
        "d": "La conservation est gérée séparément."
      }
    },
    "i-siem-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Un attaquant qui vole ce compte l’utilisera ailleurs : seule l’exception étroite le révèle."
    },
    "i-siem-q35": {
      "type": "single",
      "correct": "d",
      "explanation": "L’envoi automatique et continu permet une détection rapide. Le transport doit aussi être protégé en route.",
      "whyWrong": {
        "b": "Le délai rendrait la détection inutile.",
        "a": "L’information perdrait sa structure.",
        "c": "Ni rapide ni fiable à grande échelle."
      }
    },
    "i-siem-q36": {
      "type": "single",
      "correct": "c",
      "explanation": "Le tri conduit à clore, surveiller ou déclencher la procédure d’incident, avec un motif écrit.",
      "whyWrong": {
        "a": "L’ordre des noms n’aide aucune décision.",
        "d": "On perdrait des faits sans les avoir examinés.",
        "b": "La langue ne change pas la gravité."
      }
    },
    "i-siem-q37": {
      "type": "single",
      "correct": "a",
      "explanation": "Un motif récurrent et légitime doit remonter dans la règle, limité à la machine et à l’horaire concernés.",
      "whyWrong": {
        "c": "Le temps perdu s’accumulerait sans fin.",
        "d": "On deviendrait aveugle à tout le reste.",
        "b": "Un vrai balayage passerait inaperçu."
      }
    },
    "i-siem-q38": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sans motif écrit, la même vérification sera refaite et la règle ne pourra pas être améliorée."
    },
    "i-siem-q39": {
      "type": "single",
      "correct": "d",
      "explanation": "La durée de conservation se choisit en tenant compte du délai de découverte d’une intrusion.",
      "whyWrong": {
        "a": "La conservation n’agit pas sur l’attaquant.",
        "b": "Une donnée effacée sans archive est perdue.",
        "c": "Moins de données ne rend pas plus précis."
      }
    },
    "i-siem-q40": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le stockage coûte et des données personnelles restent exposées : la durée doit être justifiée."
    },
    "i-siem-q41": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "e"
      ],
      "explanation": "Ces éléments disent si l’activité est attendue et ce que vaut la cible.",
      "whyWrong": {
        "a": "Elle n’aide pas à juger cette alerte.",
        "d": "Il ne dit rien de la cible concernée."
      }
    },
    "i-siem-q42": {
      "type": "single",
      "correct": "b",
      "explanation": "Un champ mal extrait peut désigner le mauvais compte : la ligne brute tranche.",
      "whyWrong": {
        "d": "Aucune signature n’est nécessaire pour vérifier.",
        "c": "La consultation ne supprime pas l’alerte.",
        "a": "Lire un journal ne modifie aucune horloge."
      }
    }
  },
};
