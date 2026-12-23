// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "o-cycle-vie-acces",
  questions: {
    "o-life-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "Ces trois événements de la vie d’une personne doivent chacun déclencher une action sur ses accès.",
      "whyWrong": {
        "d": "C’est le cycle de vie d’un logiciel.",
        "c": "Cela concerne les données.",
        "a": "Cela concerne la gestion des incidents."
      }
    },
    "o-life-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "On ajoute les droits nécessaires au nouveau poste sans toujours retirer ceux de l’ancien.",
      "whyWrong": {
        "c": "Elle part en principe d’un compte neuf.",
        "a": "Elle ne change pas les droits.",
        "b": "Elle n’ajoute aucun privilège."
      }
    },
    "o-life-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "La désactivation coupe l’accès immédiatement tout en préservant données et traces.",
      "whyWrong": {
        "c": "On risque de détruire des éléments utiles.",
        "d": "L’attribution des actions serait perdue.",
        "b": "L’accès resterait ouvert des semaines."
      }
    },
    "o-life-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sessions ouvertes, jetons d’application et comptes locaux de services en ligne peuvent continuer à fonctionner."
    },
    "o-life-q5": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Clés, secrets connus et tâches restent actifs ou nécessaires après la désactivation du compte.",
      "whyWrong": {
        "e": "Ils n’ouvrent aucun accès à couper.",
        "a": "Sans rapport avec le départ d’une personne."
      }
    },
    "o-life-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "Relier l’événement métier à l’action technique évite oublis et retards.",
      "whyWrong": {
        "d": "Ce n’est ni fiable ni traçable.",
        "b": "Le départ ne génère aucune plainte utile.",
        "a": "Le délai serait beaucoup trop long."
      }
    },
    "o-life-q7": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Sans date liée au contrat, leurs comptes persistent souvent bien après la mission."
    },
    "o-life-q8": {
      "type": "short",
      "accepted": [
        "JML"
      ],
      "explanation": "JML reprend les initiales de joiner, mover et leaver. C’est le vocabulaire habituel des projets de gestion des identités."
    },
    "o-life-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "Le droit est limité au besoin, en périmètre et en durée. Il s’applique aux personnes comme aux comptes techniques.",
      "whyWrong": {
        "c": "Personne ne pourrait travailler.",
        "d": "Les besoins diffèrent selon les fonctions.",
        "a": "La hiérarchie ne définit pas le besoin technique."
      }
    },
    "o-life-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "Les personnes reçoivent des rôles, qui portent les permissions. Changer de rôle change alors les droits d’un seul geste.",
      "whyWrong": {
        "d": "Le filtrage réseau est autre chose.",
        "b": "Un mot de passe authentifie, il n’autorise pas.",
        "c": "Le fuseau horaire ne détermine aucune permission dans ce modèle."
      }
    },
    "o-life-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "Le collègue peut avoir des droits d’anciens projets qui n’ont rien à voir avec le poste.",
      "whyWrong": {
        "b": "De nombreux outils le permettent.",
        "a": "La copie ne retire rien à la source.",
        "d": "Les journaux ne sont pas touchés."
      }
    },
    "o-life-q12": {
      "type": "truefalse",
      "correct": false,
      "explanation": "On retrouve alors des droits individuels sous un autre nom ; les rôles doivent correspondre à des fonctions."
    },
    "o-life-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "La durée limitée évite que l’exception devienne un droit oublié.",
      "whyWrong": {
        "a": "Le périmètre et la durée seraient excessifs.",
        "c": "Les actions ne seraient plus attribuables.",
        "b": "Cela élargit inutilement l’exposition."
      }
    },
    "o-life-q14": {
      "type": "single",
      "correct": "a",
      "explanation": "Plus de rôles que de personnes indique souvent des rôles créés au cas par cas, difficiles à relire.",
      "whyWrong": {
        "c": "La finesse apparente peut masquer des recoupements.",
        "d": "La mesure serait disproportionnée.",
        "b": "Une telle matrice exige au contraire un examen."
      }
    },
    "o-life-q15": {
      "type": "short",
      "accepted": [
        "RBAC"
      ],
      "explanation": "RBAC pour Role-Based Access Control : les droits passent par des rôles."
    },
    "o-life-q16": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un attaquant qui prend le compte dispose de tous ses droits, utilisés ou non. Retirer un droit inutile réduit ce qu’une intrusion peut faire."
    },
    "o-life-q17": {
      "type": "single",
      "correct": "c",
      "explanation": "S’approuver soi-même supprime tout contrôle. L’approbation doit venir d’une autre personne que le demandeur.",
      "whyWrong": {
        "d": "Il est au contraire bien placé.",
        "a": "Il confirme le besoin.",
        "b": "Un suppléant évite les blocages."
      }
    },
    "o-life-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Une fraude demanderait alors la complicité de deux personnes. Un second regard est la raison d’être de l’approbation.",
      "whyWrong": {
        "c": "Le matériel n’ajoute aucun contrôle.",
        "d": "Cela concerne l’authentification.",
        "a": "C’est de la redondance physique."
      }
    },
    "o-life-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Le contrôle a posteriori, sur des traces non modifiables, rend une anomalie détectable.",
      "whyWrong": {
        "c": "Une promesse ne détecte aucune anomalie.",
        "b": "On perdrait le moyen de contrôler.",
        "a": "La longueur du mot de passe ne contrôle pas les opérations."
      }
    },
    "o-life-q20": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Besoin, périmètre et durée permettent de juger et de programmer le retrait.",
      "whyWrong": {
        "d": "Un mot de passe ne se communique jamais.",
        "e": "L’ancienneté ne justifie aucun droit."
      }
    },
    "o-life-q21": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Hors de la fenêtre accordée, le compte n’a pas le droit élevé."
    },
    "o-life-q22": {
      "type": "single",
      "correct": "c",
      "explanation": "Il connaît la sensibilité de ses données et répond de qui y accède.",
      "whyWrong": {
        "b": "Personne ne saisit le secret d’autrui.",
        "d": "Son périmètre est sa ressource.",
        "a": "C’est le rôle des ressources humaines."
      }
    },
    "o-life-q23": {
      "type": "single",
      "correct": "b",
      "explanation": "C’est une identité non humaine, avec ses propres droits. Elle doit donc être inventoriée comme les autres.",
      "whyWrong": {
        "a": "C’est le rôle d’un compte invité.",
        "d": "Chaque personne garde son compte.",
        "c": "Un compte ne stocke pas de données de sauvegarde."
      }
    },
    "o-life-q24": {
      "type": "single",
      "correct": "a",
      "explanation": "Personne ne surveille son usage ni ne décide de son retrait. Il faut lui trouver un propriétaire ou le désactiver sans attendre.",
      "whyWrong": {
        "c": "L’ancienneté n’est pas en cause.",
        "b": "La protection forte n’en fait pas un orphelin.",
        "d": "L’usage régulier ne dit rien du responsable."
      }
    },
    "o-life-q25": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les journaux montrent le compte, pas qui l’utilisait. Préférez des comptes nominatifs avec élévation temporaire des droits."
    },
    "o-life-q26": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Responsabilité, secret protégé et usage restreint limitent le risque.",
      "whyWrong": {
        "e": "Le secret serait public.",
        "b": "C’est contraire au moindre privilège."
      }
    },
    "o-life-q27": {
      "type": "single",
      "correct": "d",
      "explanation": "Il doit fonctionner le jour venu, et tout autre usage doit se voir immédiatement.",
      "whyWrong": {
        "c": "Il perdrait son caractère exceptionnel.",
        "b": "La diffusion détruit le contrôle.",
        "a": "Un abus passerait inaperçu."
      }
    },
    "o-life-q28": {
      "type": "single",
      "correct": "b",
      "explanation": "Désactiver casse la tâche ; ne pas désactiver laisse un accès ouvert. Elle doit avoir son propre compte.",
      "whyWrong": {
        "c": "Rien ne la duplique.",
        "d": "Aucune publication n’en découle.",
        "a": "La charge ne change pas."
      }
    },
    "o-life-q29": {
      "type": "short",
      "accepted": [
        "orphelin",
        "compte orphelin"
      ],
      "explanation": "Le compte orphelin doit être attribué à quelqu’un ou désactivé. Une attribution claire évite qu’il reste ouvert indéfiniment."
    },
    "o-life-q30": {
      "type": "single",
      "correct": "c",
      "explanation": "Les responsables valident ou retirent les accès existants. La revue porte sur la légitimité, pas sur la technique.",
      "whyWrong": {
        "a": "La revue porte sur les droits accordés et non sur les mots de passe.",
        "b": "Cela élargit les accès au lieu de les vérifier.",
        "d": "Les sauvegardes sont un autre contrôle."
      }
    },
    "o-life-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "Des libellés techniques et des milliers de lignes découragent l’examen.",
      "whyWrong": {
        "d": "Aucune loi ne l’interdit.",
        "b": "Ils changent sans cesse.",
        "c": "Posséder ou non un compte ne provoque pas la validation en bloc."
      }
    },
    "o-life-q32": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Comprendre le droit, savoir s’il sert et s’il sort de la norme suffit à décider.",
      "whyWrong": {
        "b": "Sans effet sur la légitimité d’un accès.",
        "c": "N’informe pas sur le besoin."
      }
    },
    "o-life-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sans exécution vérifiée, les droits à retirer restent actifs."
    },
    "o-life-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "La décision est consignée ; son application doit l’être aussi. Sinon la revue reste une déclaration d’intention sans effet.",
      "whyWrong": {
        "b": "Elle cadre la revue sans prouver ses effets.",
        "a": "Elle n’atteste aucun retrait effectué.",
        "c": "Il est généralement connu et noté."
      }
    },
    "o-life-q35": {
      "type": "single",
      "correct": "b",
      "explanation": "Ce délai mesure directement la fenêtre pendant laquelle un accès reste ouvert à tort. Il se suit dans le temps et se compare entre services.",
      "whyWrong": {
        "c": "Il ne mesure pas les accès.",
        "a": "La durée des réunions ne mesure en rien la coupure des accès.",
        "d": "La taille ne dit rien du délai."
      }
    },
    "o-life-q36": {
      "type": "open",
      "model": "Partir du rôle comptable, retirer les droits du rôle support, prévoir au besoin une transition courte avec date de fin, faire approuver par le nouveau responsable et le propriétaire des ressources, puis vérifier qu’aucun conflit de tâches n’apparaît.",
      "criteria": [
        "Retire les anciens droits",
        "S’appuie sur le nouveau rôle et une approbation",
        "Traite la transition ou les conflits"
      ],
      "explanation": "La mutation est un départ d’un rôle autant qu’une arrivée dans un autre. Les anciens droits du support se retirent en même temps."
    },
    "o-life-q37": {
      "type": "open",
      "model": "Recenser leurs droits et leur dernier usage, chercher ce qui les utilise dans les journaux, nommer des propriétaires, désactiver progressivement ceux sans usage avec une possibilité de retour, renouveler les secrets et inscrire la création de compte dans un processus.",
      "criteria": [
        "Analyse l’usage avant d’agir",
        "Désactivation réversible et progressive",
        "Attribue un propriétaire et évite la récidive"
      ],
      "explanation": "Désactiver plutôt que supprimer permet de revenir en arrière si un service dépendait du compte."
    },
    "o-life-q38": {
      "type": "single",
      "correct": "c",
      "explanation": "L’état actuel de l’annuaire ne dit rien des raisons ni du passé : seules les traces le font.",
      "whyWrong": {
        "d": "Aucun effet sur le matériel.",
        "a": "La revue reste nécessaire.",
        "b": "Le chiffrement est un autre mécanisme."
      }
    },
    "o-life-q39": {
      "type": "single",
      "correct": "d",
      "explanation": "Une trace que l’intéressé peut modifier ne constitue pas un contrôle.",
      "whyWrong": {
        "b": "L’espace n’est pas l’enjeu.",
        "c": "La vitesse de connexion n’en dépend pas.",
        "a": "La responsabilité reste indispensable."
      }
    },
    "o-life-q40": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Ce sont des données sur des personnes : finalité, durée et accès doivent être définis."
    },
    "o-life-q41": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La revue est périodique ; l’alerte signale l’événement quand il se produit."
    },
    "o-life-q42": {
      "type": "single",
      "correct": "a",
      "explanation": "Une expiration posée à la création agit même si personne ne pense à fermer le compte.",
      "whyWrong": {
        "b": "Ce serait bien trop tard.",
        "c": "La facturation ne pilote pas les accès.",
        "d": "Le matériel n’a pas de lien avec le contrat."
      }
    }
  },
};
