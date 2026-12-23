// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "r-preparation-pratique",
  questions: {
    "rpp-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "On définit d’abord ce qui peut être testé, comment et avec quel accord : rien ne commence sans cadre écrit.",
      "whyWrong": {
        "a": "Exploiter immédiatement sans cadre dépasse l’autorisation donnée.",
        "c": "Le rapport final est la dernière phase, pas la première.",
        "b": "Ce serait inacceptable."
      }
    },
    "rpp-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Une surface bien connue (machines, services, versions) évite les essais aléatoires et fait gagner du temps.",
      "whyWrong": {
        "d": "Énumérer ne dispense pas de rapport : cela prépare les pistes.",
        "c": "Il faut rester dans le périmètre.",
        "b": "L’énumération n’a pas pour but de réduire la durée à quelques minutes."
      }
    },
    "rpp-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "On démontre la faiblesse avec le strict nécessaire (capture, version identifiée), sans dommage ni exposition de données.",
      "whyWrong": {
        "c": "Ce serait excessif.",
        "a": "Ce serait nuisible.",
        "d": "Ce serait excessif."
      }
    },
    "rpp-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Franchir le périmètre expose à des poursuites. On s’arrête, on consigne l’observation et on informe le commanditaire.",
      "whyWrong": {
        "b": "C’est hors cadre.",
        "a": "C’est hors cadre.",
        "d": "La transparence est indispensable."
      }
    },
    "rpp-q5": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Périmètre, méthodes autorisées, calendrier et contacts sont fixés par écrit avant toute action."
    },
    "rpp-q6": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La qualité se juge à la rigueur du cadre, à la fiabilité des constats et à l’utilité du rapport, pas au spectaculaire."
    },
    "rpp-q7": {
      "type": "short",
      "accepted": [
        "règles d’engagement",
        "regles d’engagement",
        "rules of engagement",
        "règles d’engagement écrites"
      ],
      "explanation": "Les règles d’engagement délimitent ce qui est permis : on ne fait rien en dehors."
    },
    "rpp-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "S’obstiner sur une impasse est l’erreur la plus fréquente. Une limite fixée à l’avance impose de consigner l’état, de passer à une autre piste et de revenir plus tard si le temps le permet.",
      "whyWrong": {
        "d": "La limite est un choix de méthode personnel, pas une obligation du règlement.",
        "a": "Finir plus tôt n’apporte aucun avantage : le but est de couvrir davantage de pistes.",
        "c": "Au contraire, on consigne l’état d’une piste avant de l’abandonner."
      }
    },
    "rpp-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "Les notes (commande, résultat, horodatage, capture) servent à reproduire une action et à rédiger ensuite le rapport.",
      "whyWrong": {
        "d": "Les notes ne servent pas à ralentir l’exercice.",
        "c": "Elles ne remplacent pas la préparation préalable.",
        "b": "Elles servent le rapport."
      }
    },
    "rpp-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "Ces éléments rendent chaque action traçable et reproductible, et fournissent les preuves du rapport.",
      "whyWrong": {
        "c": "Le nom de la cible seul ne permet pas de reproduire une action.",
        "a": "Un jugement sur la difficulté n’est pas une trace exploitable.",
        "b": "La liste des outils installés ne documente pas ce qui a été fait."
      }
    },
    "rpp-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "On fixe un temps maximum, puis on passe à autre chose si la piste n’a pas abouti, en notant ce qui reste à essayer.",
      "whyWrong": {
        "b": "Le timeboxing ne consiste pas à tester toutes les pistes en même temps.",
        "a": "C’est le contraire.",
        "d": "Les pauses sont utiles."
      }
    },
    "rpp-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "Une piste qui consomme trop de temps coûte les autres : on y revient avec les idées nouvelles si le temps le permet.",
      "whyWrong": {
        "b": "Changer de piste n’a pas pour but de prouver que la première était fausse.",
        "a": "L’ordre alphabétique des cibles n’est pas un critère de choix.",
        "d": "Changer de piste ne réduit pas les notes à rédiger : on consigne l’état de chaque piste."
      }
    },
    "rpp-q13": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La fatigue dégrade le jugement et fait multiplier les erreurs : le repos fait partie de la stratégie."
    },
    "rpp-q14": {
      "type": "short",
      "accepted": [
        "preuve",
        "une preuve",
        "preuves",
        "evidence"
      ],
      "explanation": "La preuve, capturée au moment où elle apparaît, est la base d’un constat reproductible."
    },
    "rpp-q15": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Pauses, limites de temps et notes évitent la fatigue et les répétitions. Travailler sans interruption dégrade le jugement.",
      "whyWrong": {
        "b": "Cela dégrade le jugement."
      }
    },
    "rpp-q16": {
      "type": "open",
      "model": "Je consacre la première heure à lire les règles, le périmètre et les outils autorisés, et à préparer un modèle de notes (commande, résultat, heure, capture) et un plan de preuves. J’énumère ensuite toutes les cibles avant d’en approfondir une, et je classe les pistes par vraisemblance et coût. Chaque piste a une limite de temps d’une heure environ ; au-delà, je note l’état et ce qu’il reste à essayer, puis je passe à la suivante. Je prévois des pauses régulières et une vraie période de sommeil. Je réserve les dernières heures à la vérification des preuves et à la rédaction du rapport, que j’alimente dès le début avec mes notes.",
      "criteria": [
        "La lecture des règles et la préparation des notes sont prévues au début.",
        "Une limite de temps par piste et une priorisation sont décrites.",
        "Pauses, repos et temps réservé au rapport sont planifiés."
      ],
      "explanation": "Une épreuve longue se gagne par l’organisation autant que par la technique."
    },
    "rpp-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "Il s’adresse à la direction : constats principaux, impact sur l’organisation et décisions à prendre.",
      "whyWrong": {
        "c": "C’est trop technique.",
        "a": "Il ne faut pas les reproduire.",
        "b": "Le code source des outils n’a pas sa place dans un résumé exécutif."
      }
    },
    "rpp-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Un constat décrit avec contexte, preuve et étapes permet de confirmer la faiblesse puis de vérifier la correction.",
      "whyWrong": {
        "a": "La reproductibilité ne vise pas la longueur du rapport.",
        "c": "L’impact doit être décrit.",
        "d": "La méthode doit être décrite."
      }
    },
    "rpp-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "Le classement par gravité guide la priorité de correction. Le CVSS aide, nuancé par le contexte de l’organisation.",
      "whyWrong": {
        "d": "L’ordre alphabétique ne reflète pas l’urgence des corrections.",
        "c": "La date de découverte seule ne hiérarchise pas les risques.",
        "b": "Le nombre de pages de preuve ne mesure pas la gravité."
      }
    },
    "rpp-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Elle précise quoi faire (paramétrage, mise à jour, restriction d’accès), par qui et dans quel ordre.",
      "whyWrong": {
        "d": "Inexploitable.",
        "b": "Critiquer les personnes ne produit pas une action de correction.",
        "c": "Une liste de produits à acheter n’est pas une recommandation priorisée."
      }
    },
    "rpp-q21": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le livrable est le rapport : sans restitution exploitable, un bon travail technique n’apporte rien à l’organisation."
    },
    "rpp-q22": {
      "type": "truefalse",
      "correct": false,
      "explanation": "On indique l’existence et le type des identifiants rencontrés sans les reproduire : le rapport lui-même doit être protégé."
    },
    "rpp-q23": {
      "type": "short",
      "accepted": [
        "cvss"
      ],
      "explanation": "Le CVSS donne une note de 0 à 10 ; on la nuance avec le contexte de l’organisation."
    },
    "rpp-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Résumé, périmètre et constats avec recommandations structurent le rapport. Les données personnelles collectées n’y ont pas leur place.",
      "whyWrong": {
        "a": "Elles n’ont pas à y figurer."
      }
    },
    "rpp-q25": {
      "type": "single",
      "correct": "c",
      "explanation": "On ne s’entraîne que sur des systèmes que l’on possède ou dont l’usage d’entraînement est expressément autorisé.",
      "whyWrong": {
        "a": "C’est illégal.",
        "d": "C’est illégal.",
        "b": "C’est illégal."
      }
    },
    "rpp-q26": {
      "type": "single",
      "correct": "b",
      "explanation": "Un laboratoire isolé permet de manipuler et de casser sans conséquence en dehors de l’environnement prévu.",
      "whyWrong": {
        "d": "Isoler un laboratoire n’accélère pas les connexions Internet.",
        "c": "L’isolation ne supprime pas le besoin d’instantanés.",
        "a": "Isoler un laboratoire ne rend pas les machines invisibles à l’utilisateur."
      }
    },
    "rpp-q27": {
      "type": "single",
      "correct": "d",
      "explanation": "Après une manipulation hasardeuse ou un échec, on restaure l’instantané et on recommence.",
      "whyWrong": {
        "b": "Un instantané ne chiffre pas les disques.",
        "c": "Il ne sert pas à supprimer les journaux.",
        "a": "Il n’accélère pas le démarrage du système."
      }
    },
    "rpp-q28": {
      "type": "single",
      "correct": "a",
      "explanation": "L’apprentissage vient de l’effort et de la compréhension : on compare son approche et on la refait sans aide.",
      "whyWrong": {
        "c": "On perd l’effort d’apprentissage.",
        "d": "On ne retient rien.",
        "b": "On ne retient rien."
      }
    },
    "rpp-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’intention d’apprendre ne remplace pas l’autorisation : le laboratoire personnel existe pour s’entraîner sans risque légal."
    },
    "rpp-q30": {
      "type": "short",
      "accepted": [
        "ctf",
        "capture the flag"
      ],
      "explanation": "Les CTF (Capture The Flag) sont des défis autorisés, individuels ou par équipe, souvent chronométrés."
    },
    "rpp-q31": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Objectifs, documentation et reproduction autonome consolident l’apprentissage. Copier sans comprendre n’apprend rien.",
      "whyWrong": {
        "d": "On n’apprend rien."
      }
    },
    "rpp-q32": {
      "type": "open",
      "model": "Je monte quelques machines virtuelles sur un réseau virtuel isolé du reste de mon réseau, sans accès aux systèmes réels. J’utilise des cibles prévues pour l’entraînement ou que j’installe moi-même, avec des instantanés pour revenir à un état connu. Je commence par des cibles simples puis je monte en difficulté. Je me fixe des objectifs par séance, je note chaque étape comme pour un rapport et je refais seul ce que j’ai compris. J’utilise des plateformes d’entraînement autorisées pour la variété. Je ne teste jamais un système qui ne m’appartient pas ou dont je n’ai pas l’autorisation.",
      "criteria": [
        "Le laboratoire est isolé du réseau réel.",
        "Des cibles autorisées et des instantanés sont utilisés.",
        "Une progression et une documentation des défis sont prévues.",
        "L’interdiction de tester des systèmes non autorisés est rappelée."
      ],
      "explanation": "Un bon laboratoire est isolé, reproductible et nourrit une progression documentée."
    },
    "rpp-q33": {
      "type": "single",
      "correct": "c",
      "explanation": "L’autorisation écrite précise le périmètre, la période et les méthodes : elle distingue un test professionnel d’une intrusion.",
      "whyWrong": {
        "d": "Un accord oral n’est pas une autorisation écrite et traçable.",
        "b": "Un forum ne peut pas autoriser.",
        "a": "Une bonne intention ne suffit pas."
      }
    },
    "rpp-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "On les protège : le rapport mentionne l’existence et le type de données sans les reproduire, conformément aux règles de la mission.",
      "whyWrong": {
        "a": "Cela expose les données.",
        "d": "Cela expose les données.",
        "c": "Cela expose les données."
      }
    },
    "rpp-q35": {
      "type": "single",
      "correct": "d",
      "explanation": "Les organismes fixent les outils permis, interdisent l’assistance extérieure et exigent la confidentialité du sujet.",
      "whyWrong": {
        "a": "C’est interdit.",
        "c": "C’est interdit.",
        "b": "Il y a des limites."
      }
    },
    "rpp-q36": {
      "type": "single",
      "correct": "a",
      "explanation": "Un manquement peut invalider le résultat : il faut lire les règles avant l’épreuve et s’y tenir.",
      "whyWrong": {
        "c": "Elles ont de l’importance.",
        "b": "Elles s’imposent à tous.",
        "d": "Elles ne sont jamais levées."
      }
    },
    "rpp-q37": {
      "type": "truefalse",
      "correct": false,
      "explanation": "L’accord de confidentialité s’applique après l’épreuve : divulguer le contenu expose à des sanctions."
    },
    "rpp-q38": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Poursuites, perte de réputation et exclusion sont possibles. Un test non autorisé n’est jamais récompensé de plein droit.",
      "whyWrong": {
        "a": "Il n’est pas récompensé."
      }
    },
    "rpp-q39": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Périmètre, protection des données et signalement sont attendus. Conserver des accès après la mission est inacceptable.",
      "whyWrong": {
        "c": "C’est inacceptable."
      }
    },
    "rpp-q40": {
      "type": "short",
      "accepted": [
        "périmètre",
        "perimetre",
        "le périmètre",
        "scope"
      ],
      "explanation": "Le périmètre fixe ce qui peut être testé : en sortir engage la responsabilité du testeur."
    },
    "rpp-q42": {
      "type": "single",
      "correct": "b",
      "explanation": "Sans commande ni preuve horodatée, l’étape ne peut être ni reproduite ni notée.",
      "whyWrong": {
        "a": "Elle n’aide pas à reproduire le résultat.",
        "d": "La marque n’a pas d’utilité ici.",
        "c": "Ce nombre ne documente aucune preuve."
      }
    },
    "rpp-q43": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Une limite de temps par piste évite de tout perdre sur un point ; on y revient avec un regard neuf."
    }
  },
};
