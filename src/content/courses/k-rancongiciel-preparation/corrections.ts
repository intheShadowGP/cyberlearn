// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "k-rancongiciel-preparation",
  questions: {
    "k-ransom-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "La restauration ne suffit plus à écarter la menace de divulgation.",
      "whyWrong": {
        "b": "Il s’agit de données, pas de saisie.",
        "d": "Le nombre de victimes n’est pas en cause.",
        "c": "La répétition du chiffrement n’ajoute aucune menace."
      }
    },
    "k-ransom-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "Le temps passé auparavant est une chance de détecter l’intrusion.",
      "whyWrong": {
        "d": "L’attaquant prépare d’abord son coup.",
        "a": "Sans accès, rien ne peut être chiffré.",
        "c": "Le paiement vient après le blocage."
      }
    },
    "k-ransom-q3": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Ces trois chemins reviennent régulièrement et se traitent par des mesures connues.",
      "whyWrong": {
        "a": "Il ne donne aucun accès.",
        "e": "C’est une étape de reprise, pas une porte d’entrée."
      }
    },
    "k-ransom-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Beaucoup d’attaques sont opportunistes et frappent ce qui est vulnérable."
    },
    "k-ransom-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Le mot de passe ne suffit plus à entrer. Préférez des méthodes résistantes à l’hameçonnage.",
      "whyWrong": {
        "b": "Elle se devine ou se vole comme un mot de passe.",
        "c": "Le service reste trouvé par balayage.",
        "a": "Cela n’authentifie personne."
      }
    },
    "k-ransom-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "Un poste compromis n’atteint que ce que sa zone autorise. Définissez les flux autorisés entre les zones.",
      "whyWrong": {
        "b": "Le filtrage de messagerie s’en charge.",
        "d": "Sans effet sur la politique de mots de passe.",
        "a": "Le second facteur répond à ce risque."
      }
    },
    "k-ransom-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "L’activité exposée se fait avec des droits ordinaires. Un compte à privilèges ne sert qu’à administrer.",
      "whyWrong": {
        "b": "La séparation ne filtre aucun courriel.",
        "c": "Les sauvegardes restent indispensables.",
        "d": "La séparation ne chiffre rien."
      }
    },
    "k-ransom-q8": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Ces services sont sondés en permanence et exploités rapidement après publication d’une faille."
    },
    "k-ransom-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "La mesure ferme un chemin d’entrée réel et fréquent. Commencez par ce qui ouvre la porte.",
      "whyWrong": {
        "b": "Le service reste trouvé par balayage.",
        "a": "Le risque resterait entier.",
        "d": "Un secret volé reste utilisable entre deux changements."
      }
    },
    "k-ransom-q10": {
      "type": "single",
      "correct": "b",
      "explanation": "Même un compte compromis ne peut ni l’effacer ni la chiffrer avant la date fixée.",
      "whyWrong": {
        "a": "La fréquence reste libre.",
        "c": "Le chiffrement est une question distincte.",
        "d": "Elle partagerait le sort de l’original."
      }
    },
    "k-ransom-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "Ce que le serveur peut écrire, le programme malveillant qui le contrôle le peut aussi.",
      "whyWrong": {
        "c": "La rapidité n’est pas un risque.",
        "a": "Un test reste possible.",
        "b": "Aucun changement de format n’a lieu."
      }
    },
    "k-ransom-q12": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Seul un essai montre que les données et les applications reviennent. Restaurez régulièrement un échantillon réaliste."
    },
    "k-ransom-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Les autres services dépendent de l’authentification et des communications. L’ordre se décide et s’écrit avant la crise.",
      "whyWrong": {
        "c": "Elles peuvent attendre.",
        "d": "Rien n’en dépend au démarrage.",
        "b": "Il ne permet pas de travailler."
      }
    },
    "k-ransom-q14": {
      "type": "multi",
      "correct": [
        "c",
        "d",
        "e"
      ],
      "explanation": "Données, fonctionnement et délai disent si les objectifs sont tenus. Notez les résultats et corrigez les écarts.",
      "whyWrong": {
        "b": "Elle ne prouve pas que l’on peut reprendre.",
        "a": "Elle ne dit rien du contenu restauré."
      }
    },
    "k-ransom-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "L’attaquant retire les moyens de restauration locale juste avant d’agir.",
      "whyWrong": {
        "d": "C’est une opération normale.",
        "c": "Imprimer un document ne prépare en rien un chiffrement.",
        "a": "Sans trace technique."
      }
    },
    "k-ransom-q16": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Ils traduisent une prise de contrôle et une exfiltration en préparation. Chacun mérite une alerte examinée rapidement.",
      "whyWrong": {
        "e": "C’est un comportement attendu et annoncé.",
        "d": "Isolément, elle n’a rien d’inhabituel."
      }
    },
    "k-ransom-q17": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sa présence indique un accès : il faut savoir comment il est arrivé. Remontez à la source avant de clore."
    },
    "k-ransom-q18": {
      "type": "short",
      "accepted": [
        "clichés instantanés",
        "cliché instantané",
        "shadow copies"
      ],
      "explanation": "Leur suppression massive est un signal fort avant un chiffrement. Surveillez la commande qui les supprime."
    },
    "k-ransom-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "L’isolement limite la propagation et préserve les traces. N’éteignez pas sans avis si la mémoire compte.",
      "whyWrong": {
        "b": "On détruirait les preuves.",
        "a": "On propagerait peut-être la menace.",
        "c": "Les dégâts continueraient."
      }
    },
    "k-ransom-q20": {
      "type": "single",
      "correct": "c",
      "explanation": "La clé peut ne pas fonctionner et les copies peuvent être conservées. Les autorités déconseillent de payer.",
      "whyWrong": {
        "b": "Aucun engagement n’est vérifiable.",
        "d": "On ne peut pas le contrôler.",
        "a": "Payer peut même désigner une bonne cible."
      }
    },
    "k-ransom-q21": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle peut être indisponible ou lue par l’attaquant : il faut un canal de secours."
    },
    "k-ransom-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "Restaurer ramène le service, pas la sécurité : il faut fermer l’accès utilisé.",
      "whyWrong": {
        "a": "Une copie saine n’ouvre pas d’accès à elle seule.",
        "c": "Désactiver des comptes ne favorise pas un retour.",
        "d": "Un cloisonnement strict gênerait l’intrus."
      }
    },
    "k-ransom-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Contacts, communication et décision évitent d’improviser sous pression.",
      "whyWrong": {
        "d": "Le paiement est déconseillé et se décide sur les faits.",
        "e": "La crise demande des rôles, pas des reproches."
      }
    },
    "k-ransom-q24": {
      "type": "single",
      "correct": "c",
      "explanation": "On découvre les contacts manquants et les décisions sans responsable. Refaites-le après chaque changement majeur.",
      "whyWrong": {
        "d": "Il ne copie aucune donnée.",
        "b": "Rien n’est modifié sur les machines.",
        "a": "Seule une restauration réelle le vérifie."
      }
    },
    "k-ransom-q25": {
      "type": "open",
      "model": "Plusieurs copies dont une hors ligne ou immuable, comptes et authentification distincts du domaine, supervision des suppressions, essais de restauration chronométrés et ordre de reprise défini.",
      "criteria": [
        "Une copie hors d’atteinte",
        "Des identités séparées",
        "Des essais et un ordre de reprise"
      ],
      "explanation": "La question n’est pas d’avoir une copie, mais qu’elle reste intacte et exploitable."
    },
    "k-ransom-q26": {
      "type": "open",
      "model": "Entre l’accès et le chiffrement s’écoule un temps pendant lequel on peut couper l’accès, avant que les données soient copiées, les sauvegardes détruites et les systèmes bloqués.",
      "criteria": [
        "Situe le chiffrement en fin de chaîne",
        "Cite des signes précurseurs",
        "Relie détection et réduction des dégâts"
      ],
      "explanation": "Chaque étape interrompue évite une partie du dommage. La vitesse de détection compte donc autant que la prévention."
    },
    "k-ransom-q27": {
      "type": "single",
      "correct": "d",
      "explanation": "Sans savoir comment l’attaquant est entré, il pourra recommencer. Elle permet aussi de justifier les décisions.",
      "whyWrong": {
        "c": "Cela n’a aucun sens défensif.",
        "b": "Les traces ne restaurent rien.",
        "a": "Les obligations d’information demeurent."
      }
    },
    "k-ransom-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Une seule prise de contrôle donne alors accès aux données et à leurs copies. Séparez au minimum les identifiants de sauvegarde."
    },
    "k-ransom-q29": {
      "type": "single",
      "correct": "a",
      "explanation": "Accepter une heure de perte impose de sauvegarder au moins chaque heure.",
      "whyWrong": {
        "c": "La rançon est fixée par l’attaquant.",
        "b": "C’est l’objectif de reprise, pas la perte de données.",
        "d": "On ne la choisit pas."
      }
    },
    "k-ransom-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La restauration ne fait pas disparaître la copie détenue par l’attaquant. Prévenez sans attendre les responsables des données."
    },
    "k-ransom-q31": {
      "type": "short",
      "accepted": [
        "immuable",
        "immutable"
      ],
      "explanation": "L’immuabilité protège la copie même d’un compte d’administration compromis."
    },
    "k-ransom-q32": {
      "type": "single",
      "correct": "a",
      "explanation": "Les documents numériques peuvent être chiffrés en même temps que le reste.",
      "whyWrong": {
        "b": "Une feuille ne chiffre rien.",
        "d": "Aucune loi de ce genre n’est en cause.",
        "c": "Elle ne contient pas les données."
      }
    },
    "k-ransom-q33": {
      "type": "single",
      "correct": "c",
      "explanation": "Les priorités viennent des métiers, avec leurs dépendances techniques.",
      "whyWrong": {
        "b": "La taille ne dit rien de l’urgence.",
        "d": "Le nom n’a aucun rapport avec le besoin.",
        "a": "L’âge du matériel n’indique pas la priorité."
      }
    },
    "k-ransom-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Sinon ses données n’existent qu’en un exemplaire, que l’attaque peut détruire."
    },
    "k-ransom-q35": {
      "type": "single",
      "correct": "b",
      "explanation": "On sait ainsi qui appeler et ses accès ne deviennent pas une porte d’entrée.",
      "whyWrong": {
        "c": "Ce n’est pas nécessaire à votre réponse.",
        "a": "Un mot de passe ne se communique pas.",
        "d": "Personne ne peut le garantir."
      }
    },
    "k-ransom-q36": {
      "type": "short",
      "accepted": [
        "double extorsion",
        "la double extorsion"
      ],
      "explanation": "La double extorsion maintient la pression même quand la restauration est possible."
    },
    "k-ransom-q37": {
      "type": "single",
      "correct": "d",
      "explanation": "Les attaques sont souvent lancées hors des heures de travail.",
      "whyWrong": {
        "a": "Le chiffrement aurait tout le temps d’avoir lieu.",
        "b": "Il n’a ni le rôle ni les moyens.",
        "c": "C’est absurde et dangereux."
      }
    },
    "k-ransom-q38": {
      "type": "truefalse",
      "correct": false,
      "explanation": "On perd la mémoire et les traces volatiles, et on peut relancer le programme."
    },
    "k-ransom-q39": {
      "type": "single",
      "correct": "b",
      "explanation": "Un seul clic piégé donne directement les droits les plus élevés.",
      "whyWrong": {
        "d": "La pratique ne facilite aucune reprise.",
        "c": "Elle ne rend pas la détection meilleure.",
        "a": "Elle n’a aucun effet sur les démarches."
      }
    },
    "k-ransom-q40": {
      "type": "single",
      "correct": "a",
      "explanation": "Une copie prise après l’installation de l’intrus peut le réintroduire.",
      "whyWrong": {
        "c": "La taille ne prouve pas la propreté.",
        "d": "Le nom ne dit rien du contenu.",
        "b": "Le paiement ne garantit rien."
      }
    },
    "k-ransom-q41": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La formation et le second facteur se complètent : aucune mesure seule ne suffit."
    }
  },
};
