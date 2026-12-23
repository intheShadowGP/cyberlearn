// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "h-reconnaissance-osint",
  questions: {
    "h-osint-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Le mandat dit qui autorise, quoi et quand ; rien d’autre ne le remplace.",
      "whyWrong": {
        "a": "La visibilité ne donne aucun droit d’exploration.",
        "c": "Une bonne intention n’est pas une autorisation.",
        "b": "L’outil ne change pas le cadre légal."
      }
    },
    "h-osint-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Une découverte n’élargit pas l’autorisation ; le commanditaire décide des démarches.",
      "whyWrong": {
        "d": "Ce tiers n’a donné aucun accord.",
        "c": "Ce serait une intrusion caractérisée.",
        "b": "Cela nuirait sans rien résoudre."
      }
    },
    "h-osint-q3": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Périmètre, horaires et arrêt encadrent l’intervention et protègent les deux parties.",
      "whyWrong": {
        "d": "Aucun intérêt pour encadrer un test.",
        "e": "On ne fixe pas un résultat avant l’essai."
      }
    },
    "h-osint-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La loi sur les données personnelles s’applique toujours : finalité, minimisation et durée."
    },
    "h-osint-q5": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un incident pendant le test doit pouvoir être stoppé et expliqué sans délai."
    },
    "h-osint-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "La consultation d’une source tierce n’envoie aucun trafic vers la cible.",
      "whyWrong": {
        "b": "Le balayage touche directement la cible.",
        "a": "Les tentatives apparaissent dans ses journaux.",
        "d": "L’énumération massive est une exploration."
      }
    },
    "h-osint-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "Il désigne la collecte et l’analyse d’informations accessibles sans contourner de protection.",
      "whyWrong": {
        "a": "OSINT n’est pas un logiciel précis.",
        "c": "Aucun organisme ne porte ce sens.",
        "d": "Ce terme désigne du renseignement."
      }
    },
    "h-osint-q8": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les requêtes vont vers des tiers ; la cible ne les voit pas dans ses journaux."
    },
    "h-osint-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "Le lecteur doit pouvoir juger la fraîcheur et la fiabilité de l’information. Une donnée sans date ne peut pas être évaluée.",
      "whyWrong": {
        "c": "La longueur n’est pas un objectif.",
        "d": "La date aide justement à recouper.",
        "a": "La note d’une date ne chiffre rien."
      }
    },
    "h-osint-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "Des requêtes en masse vers la cible sont de la reconnaissance active. Le volume et la cible font la différence.",
      "whyWrong": {
        "c": "C’est une source tierce publique.",
        "b": "La consultation d’un registre est passive.",
        "d": "Ces journaux sont externes à la cible."
      }
    },
    "h-osint-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "MX (Mail eXchanger) indique les serveurs qui reçoivent le courrier du domaine.",
      "whyWrong": {
        "b": "A donne une adresse IPv4.",
        "c": "NS désigne les serveurs de noms.",
        "a": "CNAME est un alias vers un autre nom."
      }
    },
    "h-osint-q12": {
      "type": "short",
      "accepted": [
        "DNS"
      ],
      "explanation": "Le DNS, Domain Name System, publie aussi des informations sur les services."
    },
    "h-osint-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "On y trouve des sous-domaines jamais annoncés, parfois oubliés. C’est une source précieuse aussi pour les défenseurs.",
      "whyWrong": {
        "a": "Un certificat ne contient aucun mot de passe.",
        "d": "Les journaux ne voient aucun message.",
        "b": "Ils ne portent aucune information de personnel."
      }
    },
    "h-osint-q14": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un tiers peut parfois réclamer la ressource chez l’hébergeur et répondre sous votre nom."
    },
    "h-osint-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "DMARC indique la politique souhaitée quand SPF et DKIM ne valident pas l’expéditeur.",
      "whyWrong": {
        "d": "Il donne seulement une adresse.",
        "a": "Elle règle la mise en cache.",
        "c": "Il identifie un prestataire."
      }
    },
    "h-osint-q16": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "SPF, DKIM et DMARC aident à vérifier l’expéditeur et à traiter l’usurpation.",
      "whyWrong": {
        "e": "C’est un alias de nom.",
        "b": "C’est la résolution inverse d’une adresse."
      }
    },
    "h-osint-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "L’absence de réponse ne prouve rien : on signale l’incertitude et on vérifie l’enregistrement.",
      "whyWrong": {
        "c": "Rien ne montre une compromission.",
        "b": "Aucune faille n’a été observée.",
        "a": "Aucun élément ne l’indique."
      }
    },
    "h-osint-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "Auteur, logiciel ou dates peuvent révéler des détails internes. On les consulte dans les propriétés du fichier.",
      "whyWrong": {
        "d": "C’est le contenu lui-même.",
        "b": "Il ne décrit pas un fichier.",
        "a": "Elle concerne la transmission, pas le document."
      }
    },
    "h-osint-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "Un secret exposé est compromis ; l’essayer serait un accès non autorisé sans mandat. Prévenez le contact prévu sans attendre.",
      "whyWrong": {
        "b": "Cela utilise un accès sans accord.",
        "c": "Aucune finalité ne le justifie.",
        "d": "Le rapport deviendrait une nouvelle fuite."
      }
    },
    "h-osint-q20": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les compétences demandées indiquent souvent produits et versions. Relisez les annonces avant publication pour limiter les détails."
    },
    "h-osint-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "Ces éléments suffisent à évaluer le risque sans intrusion dans la vie privée.",
      "whyWrong": {
        "b": "Intrusion sans rapport avec le besoin.",
        "c": "Collecte illégale et inutile.",
        "d": "Donnée très sensible, jamais justifiée."
      }
    },
    "h-osint-q22": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "e"
      ],
      "explanation": "Documents, code et images publiés sont des sources fréquentes de détails internes.",
      "whyWrong": {
        "a": "Rien n’y est publié vers l’extérieur.",
        "d": "Un câble débranché ne diffuse rien."
      }
    },
    "h-osint-q23": {
      "type": "short",
      "accepted": [
        "métadonnées",
        "les métadonnées",
        "metadonnees"
      ],
      "explanation": "On nettoie les métadonnées avant de publier un document. Nettoyez-les avant toute mise en ligne."
    },
    "h-osint-q24": {
      "type": "single",
      "correct": "c",
      "explanation": "Deux sources indépendantes augmentent la confiance dans le fait. Une copie d’une même source ne compte pas.",
      "whyWrong": {
        "b": "La répétition ne confirme rien.",
        "a": "On ne choisit pas les faits.",
        "d": "La langue ne change pas la fiabilité."
      }
    },
    "h-osint-q25": {
      "type": "single",
      "correct": "b",
      "explanation": "Le lecteur doit savoir ce qui est prouvé et ce qui reste à vérifier.",
      "whyWrong": {
        "c": "Cela tromperait le lecteur.",
        "d": "Une piste utile serait perdue.",
        "a": "Ce serait une fausse attribution."
      }
    },
    "h-osint-q26": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Chaque mise en ligne la modifie : la recherche se répète. Une surveillance continue complète les recherches ponctuelles."
    },
    "h-osint-q27": {
      "type": "single",
      "correct": "d",
      "explanation": "Supprimer ce qui ne sert plus réduit la surface exposée. Vérifiez ensuite que le nom ne répond plus.",
      "whyWrong": {
        "c": "Le risque resterait intact.",
        "b": "Un service oublié et non corrigé ferait un bien mauvais banc d’essai.",
        "a": "Un enregistrement ne disparaît pas seul."
      }
    },
    "h-osint-q28": {
      "type": "single",
      "correct": "a",
      "explanation": "Les journaux publics signalent les émissions au fil de l’eau. Une alerte automatique suffit pour commencer.",
      "whyWrong": {
        "c": "Le délai serait beaucoup trop long.",
        "d": "Cela ne montre aucun nouveau nom.",
        "b": "Cela affaiblirait la sécurité."
      }
    },
    "h-osint-q29": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Source, date et confiance permettent de vérifier et de décider.",
      "whyWrong": {
        "e": "Deviner un secret sort de la reconnaissance.",
        "b": "Information étrangère au constat."
      }
    },
    "h-osint-q30": {
      "type": "open",
      "model": "Obtenir un accord écrit et le périmètre, désigner un contact, commencer par des sources passives (DNS, certificats, sites, documents, dépôts), noter source et date, recouper, limiter les données personnelles, puis proposer des actions.",
      "criteria": [
        "Autorisation et périmètre d’abord",
        "Sources passives et traçabilité",
        "Protection des données personnelles et actions"
      ],
      "explanation": "Le mandat précède la technique, et le résultat doit servir à protéger."
    },
    "h-osint-q31": {
      "type": "open",
      "model": "Ne pas l’essayer, prévenir aussitôt le contact, recommander la révocation puis le nettoyage de l’historique, vérifier les journaux d’usage, masquer la valeur dans le rapport et proposer une détection des secrets avant publication.",
      "criteria": [
        "N’essaie pas le secret",
        "Révocation prioritaire et signalement immédiat",
        "Prévention et masquage"
      ],
      "explanation": "Retirer le fichier ne suffit pas : l’historique et les copies gardent la valeur."
    },
    "h-osint-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "Les registres publient des données d’enregistrement, parfois partiellement masquées.",
      "whyWrong": {
        "a": "Il concerne les comptes de la machine.",
        "b": "Elle dit où envoyer des paquets.",
        "d": "Il ne décrit pas la propriété d’un nom."
      }
    },
    "h-osint-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "C’est une authentification non autorisée : signaler suffit pour agir."
    },
    "h-osint-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "Des copies de données réelles et des réglages de débogage s’y trouvent parfois. Traitez-les avec les mêmes exigences que la production.",
      "whyWrong": {
        "a": "Beaucoup sont exposés sur Internet.",
        "c": "Ils reçoivent souvent des copies réelles.",
        "d": "Aucune loi ne les protège par nature."
      }
    },
    "h-osint-q35": {
      "type": "single",
      "correct": "d",
      "explanation": "Chaque découverte doit déboucher sur une décision : retirer, protéger ou accepter.",
      "whyWrong": {
        "b": "La quantité n’est pas un but.",
        "a": "L’effet n’est pas une protection.",
        "c": "Les correctifs restent nécessaires."
      }
    },
    "h-osint-q36": {
      "type": "single",
      "correct": "b",
      "explanation": "Réunies, des informations publiques décrivent un chemin d’attaque et contiennent des données personnelles.",
      "whyWrong": {
        "c": "N’importe qui pourrait les exploiter.",
        "a": "La diffusion dépasse très largement le besoin.",
        "d": "La maîtrise et l’effacement seraient perdus."
      }
    },
    "h-osint-q37": {
      "type": "single",
      "correct": "a",
      "explanation": "La collecte a pu avoir lieu des mois plus tôt et l’adresse changer de titulaire.",
      "whyWrong": {
        "d": "Les données vieillissent et contiennent des erreurs.",
        "b": "Un index tiers ne donne aucun mandat.",
        "c": "Elle oriente utilement la vérification."
      }
    },
    "h-osint-q38": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il peut être piégé : on l’examine dans un environnement isolé."
    },
    "h-osint-q39": {
      "type": "single",
      "correct": "c",
      "explanation": "Des questions guident le choix des sources et disent quand s’arrêter.",
      "whyWrong": {
        "d": "On se noierait dans des données inutiles.",
        "a": "C’est actif et demande un accord.",
        "b": "On conclurait avant d’avoir observé."
      }
    },
    "h-osint-q40": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Format d’adresses, rôle et calendrier permettent par exemple un message crédible."
    },
    "h-osint-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "L’appartenance au groupe ne vaut pas autorisation : seul le commanditaire étend le périmètre, par écrit.",
      "whyWrong": {
        "b": "Le lien de capital n’autorise aucun essai.",
        "a": "Le commanditaire doit le savoir.",
        "c": "La discrétion ne remplace pas le mandat."
      }
    },
    "h-osint-q42": {
      "type": "multi",
      "correct": [
        "a",
        "c"
      ],
      "explanation": "Ce qui est retiré avant la mise en ligne ne pourra jamais être collecté par un tiers.",
      "whyWrong": {
        "b": "La taille ne retire aucune information.",
        "d": "Une image peut garder métadonnées et détails visibles."
      }
    }
  },
};
