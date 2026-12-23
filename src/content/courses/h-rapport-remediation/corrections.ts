// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "h-rapport-remediation",
  questions: {
    "h-rep-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Elle explique le risque et les décisions attendues sans entrer dans la technique.",
      "whyWrong": {
        "b": "Le détail technique est fait pour lui.",
        "d": "Un outil ne décide rien.",
        "c": "Le rapport est confidentiel et interne."
      }
    },
    "h-rep-q2": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il n’a pas été examiné : le rapport doit le dire clairement pour éviter une fausse assurance."
    },
    "h-rep-q3": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "e"
      ],
      "explanation": "Ces éléments disent ce que valent les résultats et jusqu’où ils vont.",
      "whyWrong": {
        "b": "Information sans rapport avec la portée des résultats.",
        "d": "Aucune utilité pour le lecteur."
      }
    },
    "h-rep-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "Le corps reste lisible ; les éléments de référence sont disponibles à part.",
      "whyWrong": {
        "b": "Elle doit figurer au début.",
        "a": "Les constats critiques sont mis en avant.",
        "c": "Ce document n’a rien à y faire."
      }
    },
    "h-rep-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Sans autorisation écrite et périmètre défini, le test est illégal.",
      "whyWrong": {
        "a": "Elle ne donne aucun droit.",
        "d": "Public ne veut pas dire testable.",
        "c": "Un score décrit une faille, pas un droit."
      }
    },
    "h-rep-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "Une autre personne peut refaire la manipulation et observer le même résultat.",
      "whyWrong": {
        "d": "La théorie ne montre pas que le site est touché.",
        "b": "Un outil peut se tromper.",
        "a": "La note n’apporte aucune preuve."
      }
    },
    "h-rep-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "La preuve montre la faille sans reproduire la donnée ; le compte concerné doit être protégé.",
      "whyWrong": {
        "c": "Cela aggraverait la fuite.",
        "d": "Hors périmètre et intrusif.",
        "b": "Le secret se répandrait davantage."
      }
    },
    "h-rep-q8": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Où, quoi en résulte et comment corriger rendent le constat actionnable.",
      "whyWrong": {
        "e": "N’aide pas à corriger.",
        "b": "Sans effet sur le traitement."
      }
    },
    "h-rep-q9": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La sortie peut être un faux positif : on vérifie et on explique l’impact réel."
    },
    "h-rep-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "Démontrer ne demande pas de copier : on limite l’exposition des personnes.",
      "whyWrong": {
        "b": "On créerait une fuite.",
        "a": "Collecte disproportionnée et dangereuse.",
        "d": "Aucune raison de cibler des personnes."
      }
    },
    "h-rep-q11": {
      "type": "short",
      "accepted": [
        "faux positif",
        "un faux positif"
      ],
      "explanation": "Le faux positif doit être écarté par une vérification manuelle avant le rapport."
    },
    "h-rep-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "Il ignore le contexte particulier de l’organisation, qu’il faut ajouter.",
      "whyWrong": {
        "c": "Le score ne connaît pas vos finances.",
        "d": "La durée n’entre pas dans le calcul.",
        "a": "Il ne juge personne."
      }
    },
    "h-rep-q13": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’enchaînement doit être décrit, car les noter séparément sous-estime le risque."
    },
    "h-rep-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "Exposition et sensibilité des données augmentent l’impact réel. Écrivez cette raison à côté de la note.",
      "whyWrong": {
        "a": "La date de découverte ne mesure aucun risque.",
        "c": "Être caché ne la rend pas plus grave.",
        "b": "Le score de base ne bougera pas."
      }
    },
    "h-rep-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "L’organisation doit pouvoir réagir et préserver les preuves sans délai.",
      "whyWrong": {
        "a": "L’intrusion continuerait pendant des jours.",
        "b": "C’est hors mandat et risqué.",
        "c": "On détruirait les preuves."
      }
    },
    "h-rep-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "Le score va de 0 à 10, avec des niveaux qualitatifs associés.",
      "whyWrong": {
        "b": "Cette échelle à cinq crans sert à d’autres grilles.",
        "c": "L’échelle est dix fois plus courte.",
        "d": "CVSS n’utilise pas de lettres."
      }
    },
    "h-rep-q17": {
      "type": "short",
      "accepted": [
        "CVSS"
      ],
      "explanation": "CVSS, Common Vulnerability Scoring System, fournit un langage commun de gravité."
    },
    "h-rep-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "Elle dit quoi changer, où, et peut être vérifiée. Un développeur doit pouvoir agir sans rappeler le testeur.",
      "whyWrong": {
        "d": "Personne ne sait quoi faire.",
        "a": "Aucune action vérifiable.",
        "b": "Cela ne traite pas la cause."
      }
    },
    "h-rep-q19": {
      "type": "single",
      "correct": "b",
      "explanation": "Un mécanisme central évite que la onzième page reproduise l’erreur.",
      "whyWrong": {
        "d": "La cause resterait et reviendrait.",
        "a": "Le service serait perdu.",
        "c": "L’adresse reste accessible."
      }
    },
    "h-rep-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "Elle réduit le risque en attendant : restriction d’accès, filtrage, surveillance.",
      "whyWrong": {
        "b": "Le risque resterait entier.",
        "a": "Le problème ne disparaît pas.",
        "c": "Le score décrit la faille, pas le calendrier."
      }
    },
    "h-rep-q21": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La vérification permet le contre-test et évite les corrections de façade. Elle donne aussi un critère pour clore le ticket."
    },
    "h-rep-q22": {
      "type": "short",
      "accepted": [
        "cause racine",
        "la cause racine"
      ],
      "explanation": "Corriger la cause racine évite la réapparition du même défaut ailleurs."
    },
    "h-rep-q23": {
      "type": "single",
      "correct": "b",
      "explanation": "On rejoue les étapes et des variantes pour confirmer que la faille a disparu. Il conditionne la clôture du constat.",
      "whyWrong": {
        "c": "Il ne vérifierait rien.",
        "a": "Personne ne vise le testeur pendant un contre-test.",
        "d": "Il reste soumis à autorisation."
      }
    },
    "h-rep-q24": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le correctif peut être incomplet ou non déployé : seul le contre-test le montre."
    },
    "h-rep-q25": {
      "type": "single",
      "correct": "c",
      "explanation": "L’acceptation est une décision tracée, prise au bon niveau et limitée dans le temps.",
      "whyWrong": {
        "d": "Rien ne serait tracé ni assumé.",
        "a": "On cacherait le risque.",
        "b": "Ne rien dire n’est pas décider."
      }
    },
    "h-rep-q26": {
      "type": "multi",
      "correct": [
        "c",
        "d",
        "e"
      ],
      "explanation": "Sans responsable ni date, un constat n’avance pas. Le tableau de suivi devient alors lisible par tous.",
      "whyWrong": {
        "b": "Elle n’aide pas à suivre la correction.",
        "a": "N’aide à rien suivre."
      }
    },
    "h-rep-q27": {
      "type": "single",
      "correct": "a",
      "explanation": "La correction visait l’exemple et non la cause : le constat reste ouvert avec la variante.",
      "whyWrong": {
        "c": "La variante prouve le contraire.",
        "d": "Il était juste, la correction est incomplète.",
        "b": "Le risque existe encore."
      }
    },
    "h-rep-q28": {
      "type": "single",
      "correct": "c",
      "explanation": "Tout ajout du test est une porte potentielle qu’il faut refermer.",
      "whyWrong": {
        "b": "Ils deviendraient des comptes orphelins.",
        "d": "Cela n’a aucun sens et serait grave.",
        "a": "C’est précisément l’erreur à éviter."
      }
    },
    "h-rep-q29": {
      "type": "open",
      "model": "Titre clair, emplacement, étapes avec deux comptes de test, résultat observé, preuve masquée, impact sur la confidentialité, correction côté serveur, vérification ; priorité haute car les données sont personnelles et l’exploitation simple.",
      "criteria": [
        "Étapes reproductibles et preuve protégée",
        "Impact et priorité justifiés par le contexte",
        "Correction vérifiable"
      ],
      "explanation": "Le lecteur doit pouvoir reproduire, comprendre l’enjeu et corriger."
    },
    "h-rep-q30": {
      "type": "open",
      "model": "Expliquer l’impact en termes métier, proposer des mesures compensatoires et un plan par étapes, demander une acceptation écrite par la personne habilitée avec une date de réexamen, sans dramatiser ni masquer le constat.",
      "criteria": [
        "Présente le risque en termes compréhensibles",
        "Propose une mesure intermédiaire",
        "Obtient une acceptation tracée et datée"
      ],
      "explanation": "La décision appartient à l’organisation, mais elle doit être éclairée et tracée."
    },
    "h-rep-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "Entre de mauvaises mains, c’est un mode d’emploi : on limite la diffusion et on chiffre les échanges.",
      "whyWrong": {
        "d": "Il n’en a pas besoin pour être sensible.",
        "c": "Un rapport ne sauvegarde rien.",
        "b": "Un document n’agit pas sur les serveurs."
      }
    },
    "h-rep-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Des délais décidés ensemble sont réalistes et assumés par ceux qui corrigent."
    },
    "h-rep-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La recommandation doit dire quoi changer et comment le vérifier."
    },
    "h-rep-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "Le titre dit en une phrase ce qui est possible et pour qui. La direction doit comprendre rien qu’en le lisant.",
      "whyWrong": {
        "a": "Il n’apprend rien au lecteur.",
        "b": "Tout constat pourrait le porter.",
        "c": "Trop vague pour agir."
      }
    },
    "h-rep-q35": {
      "type": "single",
      "correct": "b",
      "explanation": "L’équipe signale un contexte mal compris ; le testeur reste responsable de ses conclusions.",
      "whyWrong": {
        "d": "Un constat vérifié ne se retire pas par confort.",
        "a": "La réunion reste utile après le brouillon.",
        "c": "L’autorisation précède le test."
      }
    },
    "h-rep-q36": {
      "type": "single",
      "correct": "a",
      "explanation": "Un constat décrit un système et un comportement, sans juger les personnes.",
      "whyWrong": {
        "c": "Viser une personne bloque la correction.",
        "d": "Un jugement global n’indique aucune action.",
        "b": "L’émotion remplace les faits."
      }
    },
    "h-rep-q37": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Cela situe le risque et évite de défaire une mesure qui fonctionne."
    },
    "h-rep-q38": {
      "type": "single",
      "correct": "c",
      "explanation": "La réunion doit produire des décisions que l’on pourra suivre.",
      "whyWrong": {
        "d": "Le spectacle n’entraîne aucune correction.",
        "a": "Les annexes se consultent, elles ne se lisent pas.",
        "b": "Sans priorités, rien n’avance."
      }
    },
    "h-rep-q39": {
      "type": "single",
      "correct": "b",
      "explanation": "La mesure immédiate réduit l’exposition pendant que la correction de fond est développée.",
      "whyWrong": {
        "d": "Les données resteraient exposées longtemps.",
        "c": "La réaction serait sans proportion.",
        "a": "Les décideurs doivent être informés."
      }
    },
    "h-rep-q40": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le système change : la date permet de rattacher la preuve à une version."
    },
    "h-rep-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "Exposition, menace ou usage évoluent et peuvent rendre l’acceptation intenable.",
      "whyWrong": {
        "a": "Une acceptation est limitée dans le temps.",
        "b": "Ce serait trop tard pour agir.",
        "c": "La carrière du testeur ne change pas le risque."
      }
    },
    "h-rep-q42": {
      "type": "single",
      "correct": "b",
      "explanation": "Un défaut récurrent montre qu’on corrige des cas et non leur cause.",
      "whyWrong": {
        "a": "L’épaisseur ne dit rien des corrections.",
        "d": "La présentation n’est pas un résultat.",
        "c": "Le temps de réunion ne mesure rien ici."
      }
    }
  },
};
