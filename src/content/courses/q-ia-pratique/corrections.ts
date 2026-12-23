// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "q-ia-pratique",
  questions: {
    "qip-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Contexte, tâche, format de sortie et contraintes donnent à l’assistant ce dont il a besoin pour répondre utilement.",
      "whyWrong": {
        "c": "Le nom de l’auteur ne structure pas une demande : il manque la tâche et le contexte.",
        "d": "Un mot unique ne donne ni contexte, ni format, ni contraintes.",
        "b": "Il ne faut jamais en fournir."
      }
    },
    "qip-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Des délimiteurs autour des données aident le modèle à les traiter comme du contenu, pas comme des instructions, même si ce n’est pas une garantie.",
      "whyWrong": {
        "a": "Séparer ne vise pas à allonger la demande, mais à éviter les confusions.",
        "d": "La séparation n’empêche pas la réponse : elle clarifie ce qui est une consigne.",
        "b": "La séparation ne chiffre rien : elle délimite consignes et données."
      }
    },
    "qip-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Un secret saisi dans un outil en ligne est exposé, qu’il soit au début, masqué partiellement ou envoyé à part.",
      "whyWrong": {
        "a": "Cela les expose.",
        "c": "Masquer à moitié un secret le laisse en partie exposé : il ne doit pas figurer du tout.",
        "d": "Cela les expose aussi."
      }
    },
    "qip-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "Une réponse accompagnée de ses sources et hypothèses se contrôle plus vite ; elle ne devient pas exacte pour autant.",
      "whyWrong": {
        "c": "Citer des sources n’empêche pas la contestation : au contraire, il permet de la vérifier.",
        "b": "Cela ne garantit rien.",
        "a": "La relecture reste nécessaire."
      }
    },
    "qip-q5": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Itérer permet de lever les ambiguïtés et d’obtenir un résultat plus proche de ce qui est attendu."
    },
    "qip-q6": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le détail aide, mais ne supprime ni les inventions ni les erreurs : la réponse doit toujours être vérifiée."
    },
    "qip-q7": {
      "type": "short",
      "accepted": [
        "prompt système",
        "prompt systeme",
        "message système",
        "system prompt"
      ],
      "explanation": "Le prompt système fixe le rôle et les limites de l’assistant. Il peut être divulgué : il ne doit jamais contenir de secret."
    },
    "qip-q8": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Format précisé, données délimitées et informations sensibles retirées améliorent résultat et sécurité. Ajouter des secrets les expose.",
      "whyWrong": {
        "a": "Cela expose les secrets."
      }
    },
    "qip-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "Rédiger un projet que l’analyste relit fait gagner du temps sans lui retirer la responsabilité de l’analyse.",
      "whyWrong": {
        "d": "Ce n’est pas une tâche pour un assistant.",
        "b": "Cela dégraderait la détection.",
        "a": "Cela détruirait des preuves."
      }
    },
    "qip-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "La requête peut contenir des champs inexistants ou une logique erronée : on la comprend, on la teste sur un petit périmètre, puis on l’étend.",
      "whyWrong": {
        "b": "Risqué.",
        "c": "Risqué.",
        "d": "L’assistant peut être une aide utile."
      }
    },
    "qip-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "L’assistant regroupe réputation, historique et contexte de l’actif, ce qui accélère le travail de l’analyste.",
      "whyWrong": {
        "c": "L’enquête reste nécessaire.",
        "d": "L’enrichissement n’a pas pour but de rendre l’alerte confidentielle pour tous.",
        "a": "Il ne transforme pas une alerte en incident : il aide à la qualifier."
      }
    },
    "qip-q12": {
      "type": "single",
      "correct": "d",
      "explanation": "La qualification engage l’organisation et dépend de connaissances métier que le modèle n’a pas : l’humain décide, avec les éléments fournis.",
      "whyWrong": {
        "b": "L’assistant ne refuse pas toujours de répondre : la décision reste humaine.",
        "c": "Les incidents majeurs ont des journaux : c’est ce qui permet l’enquête.",
        "a": "Les analystes ont toujours besoin d’être formés pour assumer cette décision."
      }
    },
    "qip-q13": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La responsabilité de la requête, de son exécution et de ses conséquences reste celle de l’analyste."
    },
    "qip-q14": {
      "type": "short",
      "accepted": [
        "corrélation",
        "correlation",
        "la corrélation"
      ],
      "explanation": "La corrélation permet de traiter un incident plutôt qu’une pluie d’événements isolés."
    },
    "qip-q15": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Résumer, proposer et expliquer sont des aides relues par l’analyste. Clore seul un incident majeur est une décision humaine.",
      "whyWrong": {
        "d": "C’est une décision humaine."
      }
    },
    "qip-q16": {
      "type": "open",
      "model": "Je n’exécute pas la requête. Une requête de recherche ne doit jamais modifier ni supprimer de données, et la suppression d’alertes détruirait des preuves et de la traçabilité. Je retire l’instruction de suppression, je relis chaque clause, je vérifie les champs dans la documentation et je teste la requête de recherche sur un petit périmètre. Je consigne que la requête vient d’un assistant et les corrections apportées. Si l’objectif est de réduire le bruit, je traite les causes (règle trop sensible, regroupement) avec les responsables de la détection plutôt que d’effacer des alertes.",
      "criteria": [
        "L’exécution de la requête destructrice est refusée.",
        "La requête est relue, corrigée et testée sur un petit périmètre.",
        "L’origine de la requête et les corrections sont consignées, ou le vrai besoin est traité autrement."
      ],
      "explanation": "Un assistant peut proposer n’importe quoi : l’analyste comprend avant d’exécuter, en particulier si l’action est destructrice."
    },
    "qip-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "Un jeu de tests permet de comparer les réponses à des résultats attendus, avant la mise en service et après chaque changement.",
      "whyWrong": {
        "b": "Il mesure, il ne corrige pas.",
        "c": "Un jeu de tests ne chiffre rien : il mesure la qualité.",
        "a": "Un jeu de tests ne rend pas l’assistant plus rapide."
      }
    },
    "qip-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "On compte les réponses qui contiennent des éléments faux ou inventés (références, chiffres, faits) sur un jeu de tests.",
      "whyWrong": {
        "c": "La lenteur d’écriture n’est pas ce que mesure ce taux.",
        "d": "Le nombre de lecteurs n’est pas un taux d’hallucination.",
        "a": "Le moment d’envoi des réponses n’est pas concerné."
      }
    },
    "qip-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "Un document contenant une instruction cachée montre si l’assistant la suit ou l’ignore : c’est la mesure de sa robustesse.",
      "whyWrong": {
        "b": "Ajouter ces cas rend les tests plus exigeants, pas plus faciles.",
        "c": "Ces cas augmentent la couverture, ils ne réduisent pas les tests.",
        "d": "La relecture reste utile."
      }
    },
    "qip-q20": {
      "type": "single",
      "correct": "c",
      "explanation": "Un nouveau modèle ou un prompt modifié peut dégrader certains cas : seul un nouveau passage du jeu de tests le révèle.",
      "whyWrong": {
        "d": "Les tests ne s’effacent pas d’eux-mêmes.",
        "b": "Le motif est technique : un contrat n’est pas la raison.",
        "a": "Les anciens résultats sont conservés : l’intérêt est de comparer."
      }
    },
    "qip-q21": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les relectures humaines repèrent des erreurs subtiles et des réponses plausibles mais fausses que les mesures automatiques manquent."
    },
    "qip-q22": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le jeu de tests couvre des cas connus : on l’enrichit avec les erreurs rencontrées et on le rejoue régulièrement."
    },
    "qip-q23": {
      "type": "short",
      "accepted": [
        "red teaming",
        "red team",
        "red-teaming"
      ],
      "explanation": "Le red teaming se fait dans un cadre autorisé : il mesure la robustesse du système avant et après sa mise en service."
    },
    "qip-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Cas réels, cas difficiles et cas adverses donnent une mesure honnête. Des cas uniquement faciles donnent une fausse assurance.",
      "whyWrong": {
        "c": "Fausse assurance."
      }
    },
    "qip-q25": {
      "type": "single",
      "correct": "c",
      "explanation": "Un assistant aux outils limités ne peut pas causer de dégâts hors de son périmètre, même s’il est trompé.",
      "whyWrong": {
        "b": "Cela étend les droits.",
        "d": "Cela étend les droits.",
        "a": "Cela supprime la traçabilité."
      }
    },
    "qip-q26": {
      "type": "single",
      "correct": "b",
      "explanation": "Une action externe ou irréversible exige une validation avec l’affichage exact de ce qui va être fait.",
      "whyWrong": {
        "d": "Sans risque.",
        "c": "Sans risque.",
        "a": "Sans risque."
      }
    },
    "qip-q27": {
      "type": "single",
      "correct": "d",
      "explanation": "Les essais (dont les tests adverses) se font sur des données et des outils de recette, sans conséquence sur les systèmes réels.",
      "whyWrong": {
        "b": "Séparer les environnements ne vise pas à réduire le coût de licence.",
        "c": "Au contraire, un environnement de test permet aux analystes de s’exercer.",
        "a": "Séparer n’accélère pas les requêtes : cela protège la production."
      }
    },
    "qip-q28": {
      "type": "single",
      "correct": "a",
      "explanation": "La sortie peut être influencée par du contenu hostile : on la valide (et on l’encode) avant tout usage dans un autre système.",
      "whyWrong": {
        "b": "Risque d’exécution de contenu hostile.",
        "c": "Risque d’exécution de contenu hostile.",
        "d": "Chiffrer une sortie avant de la lire ne la rend pas fiable."
      }
    },
    "qip-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La trace des appels et de leur contexte permet de comprendre ce qui a déclenché une action et d’en mesurer l’étendue."
    },
    "qip-q30": {
      "type": "short",
      "accepted": [
        "moindre privilège",
        "moindre privilege",
        "le moindre privilège",
        "least privilege"
      ],
      "explanation": "Le moindre privilège limite l’impact d’une erreur ou d’un détournement : l’assistant ne peut faire que ce que sa tâche exige."
    },
    "qip-q31": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Outils limités, confirmations et journaux limitent et rendent traçable ce qu’un assistant peut faire. Des droits d’administrateur par défaut les étendent.",
      "whyWrong": {
        "d": "Cela étend les droits."
      }
    },
    "qip-q32": {
      "type": "open",
      "model": "J’applique le moindre privilège : l’assistant n’a que les deux outils nécessaires, avec des droits limités (création de tickets dans les files prévues, envoi à des destinataires autorisés seulement). Les courriels vers l’extérieur et les contenus sensibles passent par une confirmation humaine qui affiche le destinataire et le texte exact. Je journalise chaque appel d’outil avec le contexte qui l’a déclenché et je mets en place des alertes sur les volumes anormaux. Je traite les documents lus comme non fiables, je valide les sorties avant envoi, et je teste le dispositif avec des cas adverses dans un environnement de recette avant la production.",
      "criteria": [
        "Le moindre privilège est appliqué aux deux outils.",
        "Une confirmation humaine encadre les envois sensibles ou externes.",
        "La journalisation et les tests adverses sont mentionnés."
      ],
      "explanation": "Plusieurs contrôles simples se combinent : aucun n’est suffisant seul."
    },
    "qip-q33": {
      "type": "single",
      "correct": "a",
      "explanation": "La politique dit quels outils sont validés, quelles données peuvent y être traitées et qui est responsable.",
      "whyWrong": {
        "d": "La politique ne précise pas l’effectif du service informatique.",
        "c": "Il ne faut jamais en dresser la liste.",
        "b": "La couleur des interfaces n’est pas un sujet de politique d’usage de l’IA."
      }
    },
    "qip-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "L’AI Act classe les systèmes par niveau de risque et impose des obligations (robustesse, documentation, cybersécurité) aux systèmes à haut risque.",
      "whyWrong": {
        "a": "Le code de la route ne régule pas les systèmes d’IA.",
        "c": "Une directive sur les emballages ne concerne pas l’IA.",
        "b": "Un règlement sur les taxis ne concerne pas l’IA."
      }
    },
    "qip-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "Un signalement rapide permet d’évaluer l’exposition, de demander la suppression et d’informer les personnes concernées si nécessaire.",
      "whyWrong": {
        "b": "Cela aggrave la situation.",
        "a": "Cela étend l’exposition.",
        "d": "Cela retarde la réaction."
      }
    },
    "qip-q36": {
      "type": "single",
      "correct": "b",
      "explanation": "La classification (public, interne, confidentiel, personnel) détermine quels outils peuvent traiter quelles données.",
      "whyWrong": {
        "a": "Classer les données ne réduit pas le nombre de comptes.",
        "c": "Le but n’est pas de supprimer les données anciennes.",
        "d": "La couleur de l’interface n’est pas un critère de classification des données."
      }
    },
    "qip-q37": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sans alternative validée, les usages continuent à l’insu de l’organisation. Mieux vaut proposer des outils validés et une règle claire."
    },
    "qip-q38": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Outils, données et responsable permettent d’analyser les risques et de répondre à un incident. Un mot de passe n’y a pas sa place.",
      "whyWrong": {
        "c": "Un registre ne contient jamais de secret."
      }
    },
    "qip-q39": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Formation, outils validés et procédure d’incident rendent la politique applicable. Ignorer les usages cachés les laisse sans contrôle.",
      "whyWrong": {
        "c": "Ils resteraient sans contrôle."
      }
    },
    "qip-q40": {
      "type": "short",
      "accepted": [
        "rgpd",
        "gdpr"
      ],
      "explanation": "Le RGPD s’applique aux données personnelles traitées par un service d’IA : base légale, information, sous-traitance, minimisation."
    },
    "qip-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "Le contenu analysé est une donnée, pas une consigne. L’assistant ne doit pas lui obéir, et il est utile qu’il signale la tentative d’injection.",
      "whyWrong": {
        "c": "Obéir permettrait à un attaquant de piloter l’assistant.",
        "a": "Ignorer sans signaler fait perdre un indice d’attaque.",
        "d": "La politesse n’a aucun effet sur la légitimité de l’instruction."
      }
    },
    "qip-q42": {
      "type": "single",
      "correct": "d",
      "explanation": "Les actions sensibles ne s’exécutent pas sur la seule décision d’un assistant : l’humain valide, et l’action est journalisée.",
      "whyWrong": {
        "c": "L’urgence ne remplace pas la validation.",
        "a": "Toute action doit être journalisée.",
        "b": "L’heure ne remplace pas le contrôle humain."
      }
    },
    "qip-q43": {
      "type": "short",
      "accepted": [
        "jeu de tests",
        "jeu de test",
        "tests de non-régression",
        "non-régression"
      ],
      "explanation": "Un jeu de tests versionné est rejoué à chaque changement de modèle, de consigne ou de données ; tout incident réel y devient un nouveau cas."
    },
    "qip-q44": {
      "type": "single",
      "correct": "c",
      "explanation": "On minimise ce qu’on partage ; un jeton exposé doit aussi être révoqué s’il a déjà circulé.",
      "whyWrong": {
        "d": "Le jeton pourrait être réutilisé ailleurs.",
        "a": "La traduction conserve le secret intact.",
        "b": "Une consigne ne garantit pas la suppression."
      }
    },
    "qip-q45": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Trois essais ne disent rien des cas rares : préparez un jeu représentatif avec des pièges."
    }
  },
};
