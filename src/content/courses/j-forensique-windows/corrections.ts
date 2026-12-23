// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "j-forensique-windows",
  questions: {
    "j-win-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "La mémoire et les connexions se perdent à l’arrêt, le disque beaucoup moins vite.",
      "whyWrong": {
        "d": "La taille ne dit rien de la durée de vie.",
        "c": "L’alphabet ne préserve aucune donnée.",
        "b": "Détruire est l’inverse de préserver."
      }
    },
    "j-win-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "L’original reste intact et la copie peut être vérifiée à tout moment.",
      "whyWrong": {
        "b": "L’analyse modifierait la preuve.",
        "a": "Une image d’écran ne contient presque rien.",
        "c": "Ce poste ne contient pas les traces."
      }
    },
    "j-win-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "La moindre modification change l’empreinte. Notez la valeur dans le registre de conservation.",
      "whyWrong": {
        "d": "Une empreinte ne permet pas de relire le contenu.",
        "a": "Elle ne réduit pas le volume.",
        "b": "Elle ne désigne aucune personne."
      }
    },
    "j-win-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il utilise de la mémoire et peut créer des traces : on consigne cette intervention."
    },
    "j-win-q5": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Ces informations permettent de justifier l’intégrité de l’élément. Elles accompagnent l’élément à chaque transfert.",
      "whyWrong": {
        "e": "Une valeur marchande ne dit rien de qui a manipulé l’élément.",
        "b": "Cela ne décrit pas l’élément."
      }
    },
    "j-win-q6": {
      "type": "short",
      "accepted": [
        "Get-FileHash"
      ],
      "explanation": "Get-FileHash calcule notamment les empreintes SHA-256 d’un fichier."
    },
    "j-win-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "4625 signale un échec ; sa répétition peut indiquer une devinette de mot de passe.",
      "whyWrong": {
        "a": "La réussite porte le numéro 4624.",
        "d": "La création de processus est 4688.",
        "c": "L’effacement porte le numéro 1102."
      }
    },
    "j-win-q8": {
      "type": "single",
      "correct": "c",
      "explanation": "Le type 10 correspond à une session interactive à distance. Relevez aussi l’adresse source de l’événement.",
      "whyWrong": {
        "b": "Le type 2 est une ouverture au clavier.",
        "d": "Le type 3 est un accès réseau.",
        "a": "Le type 5 concerne un service."
      }
    },
    "j-win-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "1102 est enregistré au moment de l’effacement et mérite une alerte.",
      "whyWrong": {
        "a": "C’est une ouverture de session réussie.",
        "b": "C’est la création d’un compte.",
        "c": "C’est l’installation d’un service."
      }
    },
    "j-win-q10": {
      "type": "truefalse",
      "correct": false,
      "explanation": "L’audit pouvait être désactivé, le journal remplacé ou effacé. L’absence se note dans le rapport comme une limite."
    },
    "j-win-q11": {
      "type": "multi",
      "correct": [
        "a",
        "c"
      ],
      "explanation": "La configuration et la taille du journal déterminent ce qui reste. Vérifiez la politique d’audit avant de conclure.",
      "whyWrong": {
        "b": "La vitesse ne supprime aucune trace.",
        "d": "L’affichage n’agit pas sur la journalisation."
      }
    },
    "j-win-q12": {
      "type": "single",
      "correct": "a",
      "explanation": "L’installation d’un service est consignée dans le journal Système. Repérez le nom et le chemin du programme installé.",
      "whyWrong": {
        "b": "Le journal Sécurité a ses propres identifiants.",
        "d": "Ce journal concerne les mises à niveau.",
        "c": "Il reçoit les messages des programmes."
      }
    },
    "j-win-q13": {
      "type": "single",
      "correct": "b",
      "explanation": "Windows l’utilise pour accélérer les lancements ; il garde dates et compteur.",
      "whyWrong": {
        "c": "Il ne renseigne pas sur le chiffrement.",
        "d": "Les comptes se suivent dans les journaux.",
        "a": "Il ne décrit pas le réseau."
      }
    },
    "j-win-q14": {
      "type": "single",
      "correct": "a",
      "explanation": "La présence dans cet artefact ne suffit pas à établir une exécution.",
      "whyWrong": {
        "d": "Rien n’établit ni l’exécution ni son auteur.",
        "c": "L’entrée suggère au contraire qu’il a été vu.",
        "b": "L’artefact ne garantit aucune signature."
      }
    },
    "j-win-q15": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "e"
      ],
      "explanation": "Chacun peut relancer un programme après un redémarrage ou une connexion. Comparez avec un poste sain du même modèle.",
      "whyWrong": {
        "d": "Elle ne lance aucun programme.",
        "c": "Ce réglage n’exécute rien."
      }
    },
    "j-win-q16": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Sans cette stratégie, la création des processus n’est pas consignée dans le journal Sécurité."
    },
    "j-win-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "Sysmon, installé à l’avance, produit des événements détaillés utiles à l’enquête.",
      "whyWrong": {
        "b": "Il affiche des informations sur le fond d’écran.",
        "c": "Il sert à zoomer pendant une présentation.",
        "a": "Il mesure l’espace disque."
      }
    },
    "j-win-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Sans référence unique, l’ordre des événements devient faux. Notez dans le rapport le fuseau de référence retenu.",
      "whyWrong": {
        "d": "Les heures ne seraient pas comparables.",
        "c": "Le lecteur ne pourrait pas vérifier.",
        "a": "Plusieurs actions ont lieu le même jour."
      }
    },
    "j-win-q19": {
      "type": "single",
      "correct": "c",
      "explanation": "L’écart est un indice, mais des opérations légitimes peuvent aussi en produire. On écrit alors les deux valeurs et leur source.",
      "whyWrong": {
        "b": "On fabriquerait une conclusion.",
        "d": "Un élément important serait ignoré.",
        "a": "Rien n’indique une panne matérielle."
      }
    },
    "j-win-q20": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La date de création de la copie peut différer de l’original : il faut connaître ces règles."
    },
    "j-win-q21": {
      "type": "short",
      "accepted": [
        "MFT"
      ],
      "explanation": "La MFT, Master File Table, décrit chaque fichier du volume et ses dates."
    },
    "j-win-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "Il peut venir d’un journal effacé ou d’une source manquante. Indiquez la période concernée et les sources manquantes.",
      "whyWrong": {
        "a": "L’absence de trace ne prouve rien.",
        "d": "Le lecteur doit connaître la limite.",
        "c": "Rien ne permet de l’affirmer."
      }
    },
    "j-win-q23": {
      "type": "single",
      "correct": "c",
      "explanation": "La trace porte sur un compte et une heure, pas sur la personne qui le contrôlait.",
      "whyWrong": {
        "b": "Le compte a pu être volé.",
        "d": "Aucune certitude n’est démontrée.",
        "a": "Une rumeur n’est pas une preuve."
      }
    },
    "j-win-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "Une hypothèse qui résiste à la contradiction est plus solide. Demandez-vous quelle trace la démentirait.",
      "whyWrong": {
        "b": "La répétition n’apporte aucune preuve.",
        "a": "Ce serait une manipulation des preuves.",
        "c": "Le vocabulaire ne prouve rien."
      }
    },
    "j-win-q25": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "La reproductibilité repose sur des informations précises. Joignez-les en annexe du rapport.",
      "whyWrong": {
        "c": "Sans effet sur le résultat.",
        "b": "La connaître d’avance biaiserait l’analyse."
      }
    },
    "j-win-q26": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le lecteur sait ce qui est prouvé et ce qui est interprété. Il peut ainsi contester une interprétation."
    },
    "j-win-q27": {
      "type": "single",
      "correct": "a",
      "explanation": "L’examen touche des données personnelles : il faut un cadre et un accord.",
      "whyWrong": {
        "c": "Un soupçon ne donne aucun droit.",
        "b": "La simple consultation est déjà un accès.",
        "d": "L’horaire ne change pas le droit."
      }
    },
    "j-win-q28": {
      "type": "open",
      "model": "Des essais répétés puis une ouverture à distance et l’installation d’un service suggèrent une compromission du compte ; la personne, la méthode exacte et le rôle du service restent à établir avec d’autres sources.",
      "criteria": [
        "Relie les trois événements dans l’ordre",
        "Distingue compte et personne",
        "Énonce les inconnues et des sources complémentaires"
      ],
      "explanation": "La conclusion doit dire autant ce qu’on ignore que ce qu’on observe."
    },
    "j-win-q29": {
      "type": "open",
      "model": "Noter l’état, l’heure et ce qui a été fait, isoler du réseau selon la décision prise sans éteindre par réflexe, ne rien nettoyer, ouvrir la chaîne de conservation et transmettre ces informations.",
      "criteria": [
        "Ne modifie ni ne nettoie",
        "Consigne les actions et la détention",
        "Décide l’isolement et l’arrêt en connaissance"
      ],
      "explanation": "Les premiers gestes déterminent ce que le spécialiste pourra encore voir."
    },
    "j-win-q30": {
      "type": "single",
      "correct": "d",
      "explanation": "L’intrus qui vide le journal du poste n’atteint pas la copie déjà transmise.",
      "whyWrong": {
        "a": "La journalisation n’empêche rien à elle seule.",
        "b": "Le disque contient bien d’autres traces.",
        "c": "Cela ne concerne pas le démarrage."
      }
    },
    "j-win-q31": {
      "type": "single",
      "correct": "c",
      "explanation": "C’est un emplacement de persistance classique à comparer à l’attendu.",
      "whyWrong": {
        "d": "Elles sont consignées ailleurs.",
        "b": "L’historique appartient au navigateur.",
        "a": "Le registre Run ne mesure rien."
      }
    },
    "j-win-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un compte créé sans demande connue est un signal à vérifier rapidement."
    },
    "j-win-q33": {
      "type": "single",
      "correct": "b",
      "explanation": "Processus, connexions et clés en mémoire disparaissent à l’arrêt.",
      "whyWrong": {
        "a": "Un arrêt ne vide pas le disque.",
        "d": "Le fuseau ne change pas.",
        "c": "Aucun chiffrement ne se déclenche ainsi."
      }
    },
    "j-win-q34": {
      "type": "single",
      "correct": "a",
      "explanation": "Partir d’un fait sûr et regarder autour évite de tout lire sans direction.",
      "whyWrong": {
        "d": "Sa position ne le rend pas pertinent.",
        "c": "Le hasard ne guide aucune enquête.",
        "b": "L’ordre des fichiers ne dit rien de l’incident."
      }
    },
    "j-win-q35": {
      "type": "single",
      "correct": "a",
      "explanation": "L’image permet de retrouver des éléments supprimés et de refaire l’analyse.",
      "whyWrong": {
        "d": "C’est l’argument inverse.",
        "c": "L’effort serait sans objet.",
        "b": "L’âge du matériel ne décide pas."
      }
    },
    "j-win-q36": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Ils contiennent secrets et données personnelles : accès limité au besoin de l’enquête."
    },
    "j-win-q37": {
      "type": "single",
      "correct": "c",
      "explanation": "Sans question, on accumule des données sans savoir ce qui répond à quoi.",
      "whyWrong": {
        "d": "Une question n’est pas un élément de preuve.",
        "a": "L’enquête peut rester sans auteur identifié.",
        "b": "Rien n’est supprimé en les écrivant."
      }
    },
    "j-win-q38": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Cette recherche croisée permet de mesurer l’étendue réelle d’une intrusion."
    },
    "j-win-q39": {
      "type": "single",
      "correct": "d",
      "explanation": "La connexion montre un accès, pas ce qui a été lu : il faut d’autres traces.",
      "whyWrong": {
        "a": "Rien ne montre encore un transfert.",
        "c": "Le contexte le rend suspect.",
        "b": "On détruirait les preuves."
      }
    },
    "j-win-q40": {
      "type": "single",
      "correct": "b",
      "explanation": "4624 est la base de nombreuses chronologies, à lire avec le type de connexion.",
      "whyWrong": {
        "d": "L’échec porte le numéro 4625.",
        "a": "L’arrêt a d’autres identifiants.",
        "c": "Les mises à jour sont consignées ailleurs."
      }
    },
    "j-win-q41": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il aide le lecteur à décider en sachant ce qui est solide ou fragile."
    },
    "j-win-q42": {
      "type": "single",
      "correct": "d",
      "explanation": "Un chemin inhabituel et un compte très privilégié sont des signaux forts.",
      "whyWrong": {
        "a": "Un nom s’imite et ne suffit pas à juger.",
        "b": "Un nom ne suffit pas à juger.",
        "c": "Le matériel d’affichage est sans lien."
      }
    }
  },
};
