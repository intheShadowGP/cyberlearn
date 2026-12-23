// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "g-erreurs-journalisation-sures",
  questions: {
    "g-err-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Sans vérification possible, on refuse : une panne ne doit pas devenir une autorisation.",
      "whyWrong": {
        "b": "La gêne évitée se paie par une faille.",
        "c": "Leur qualité d’administrateur n’est pas vérifiée non plus.",
        "d": "Le traitement continuerait sans aucun contrôle."
      }
    },
    "g-err-q2": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le programme continue alors dans un état inconnu et les vrais défauts restent invisibles."
    },
    "g-err-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "Un point unique trace l’erreur et renvoie une réponse neutre de façon cohérente.",
      "whyWrong": {
        "d": "On mentirait sur le succès de l’opération.",
        "a": "Plus personne ne saurait qu’elle a eu lieu.",
        "b": "Des détails internes seraient exposés."
      }
    },
    "g-err-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "La fonction n’a aucun enjeu de sécurité : le service peut se dégrader sans elle.",
      "whyWrong": {
        "c": "L’identité ne serait plus établie.",
        "a": "Des données seraient ouvertes à tous.",
        "b": "De l’argent pourrait être perdu."
      }
    },
    "g-err-q5": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Une chaîne ou un objet non vide serait évalué comme vrai sans cette comparaison stricte."
    },
    "g-err-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "Un choix réfléchi se code et se teste ; un choix sous pression tend à ouvrir.",
      "whyWrong": {
        "a": "La précipitation pousse à tout ouvrir.",
        "c": "Le dommage serait déjà fait.",
        "d": "La panne peut survenir bien avant."
      }
    },
    "g-err-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "La référence permet de retrouver le détail sans rien révéler.",
      "whyWrong": {
        "d": "Elle révèle chemins et bibliothèques.",
        "c": "Elle décrit la structure de la base.",
        "a": "Il contient souvent des secrets."
      }
    },
    "g-err-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "Des réponses distinctes permettent d’énumérer les comptes. La réinitialisation suit la même règle.",
      "whyWrong": {
        "b": "La vitesse n’est pas le but recherché.",
        "c": "Le stockage relève d’un autre sujet.",
        "a": "Les échecs doivent au contraire être tracés."
      }
    },
    "g-err-q9": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le calcul d’empreinte sauté pour un compte inconnu se mesure de l’extérieur."
    },
    "g-err-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "Certains offrent même une console capable d’exécuter du code. Vérifiez la configuration réellement déployée.",
      "whyWrong": {
        "b": "Le débogage n’ajoute aucun chiffrement.",
        "d": "L’application continue de fonctionner.",
        "a": "Les journaux ne sont pas supprimés."
      }
    },
    "g-err-q11": {
      "type": "short",
      "accepted": [
        "trace d’exécution",
        "trace d'exécution",
        "stack trace",
        "trace de pile"
      ],
      "explanation": "La trace d’exécution aide l’équipe, mais renseigne aussi un attaquant."
    },
    "g-err-q12": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Ces détails guident le choix d’une attaque adaptée. Gardez-la côté serveur uniquement.",
      "whyWrong": {
        "a": "Une trace ne contient rien de tel.",
        "e": "Cette donnée n’est pas dans le code."
      }
    },
    "g-err-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "On évite les états intermédiaires, comme un débit sans crédit.",
      "whyWrong": {
        "b": "Le chiffrement est un autre mécanisme.",
        "c": "La performance n’est pas sa promesse.",
        "d": "L’identité se vérifie ailleurs."
      }
    },
    "g-err-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "Le gestionnaire de contexte libère la ressource à la sortie, quelle qu’en soit la raison.",
      "whyWrong": {
        "a": "Une boucle répète, elle ne libère rien.",
        "d": "Elle n’effectue aucune action.",
        "c": "Elle affiche seulement du texte."
      }
    },
    "g-err-q15": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les requêtes bloquées s’accumulent et occupent connexions et fils d’exécution. Fixez une durée adaptée à chaque dépendance."
    },
    "g-err-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "Une réponse perdue ne dit pas si l’opération a eu lieu : la répéter doit être sans effet double.",
      "whyWrong": {
        "c": "La longueur du message n’est pas en jeu.",
        "d": "La trace reste nécessaire.",
        "b": "La devise n’est pas concernée."
      }
    },
    "g-err-q17": {
      "type": "short",
      "accepted": [
        "idempotente",
        "idempotent"
      ],
      "explanation": "L’idempotence rend les reprises après erreur sans danger. Un identifiant de requête aide à la mettre en œuvre."
    },
    "g-err-q18": {
      "type": "single",
      "correct": "d",
      "explanation": "La libération doit être écrite pour le chemin d’erreur autant que pour le succès.",
      "whyWrong": {
        "b": "Les données seraient exposées.",
        "a": "Ce serait une divulgation directe.",
        "c": "Le risque deviendrait durable."
      }
    },
    "g-err-q19": {
      "type": "single",
      "correct": "c",
      "explanation": "Le journal circule et se conserve : un secret écrit y est exposé longtemps.",
      "whyWrong": {
        "d": "L’heure est indispensable à l’enquête.",
        "a": "Le résultat est l’information clé.",
        "b": "Il permet d’attribuer sans révéler de secret."
      }
    },
    "g-err-q20": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Ces faits permettent de repérer et de reconstituer un abus. Vérifiez aussi les journaux des intermédiaires.",
      "whyWrong": {
        "c": "Bruit sans valeur de sécurité.",
        "b": "N’informe sur aucune action sensible."
      }
    },
    "g-err-q21": {
      "type": "single",
      "correct": "d",
      "explanation": "L’en-tête d’autorisation ou le mot de passe du formulaire seraient copiés avec le reste.",
      "whyWrong": {
        "c": "La conversion fonctionne, c’est bien le problème.",
        "b": "Le réseau n’est pas la question.",
        "a": "Un journal ne stocke pas l’état métier."
      }
    },
    "g-err-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "Des champs nommés permettent filtres et corrélations fiables. Un format commun simplifie les corrélations.",
      "whyWrong": {
        "a": "Il est souvent plus volumineux.",
        "d": "La structure ne protège pas le contenu.",
        "c": "La conservation reste à décider."
      }
    },
    "g-err-q23": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Ce qui n’est pas écrit ne peut ni fuiter ni être copié ailleurs."
    },
    "g-err-q24": {
      "type": "single",
      "correct": "c",
      "explanation": "Ces champs suffisent à détecter des essais répétés sans exposer de secret.",
      "whyWrong": {
        "b": "Le mot de passe essayé est souvent presque le bon.",
        "d": "Un jeton permet de reprendre une session.",
        "a": "Il contient le mot de passe en clair."
      }
    },
    "g-err-q25": {
      "type": "single",
      "correct": "a",
      "explanation": "Un retour à la ligne dans une entrée crée une ligne qui semble authentique. L’enquête peut alors être menée sur de faux faits.",
      "whyWrong": {
        "c": "Aucune ressource n’est ajoutée.",
        "b": "Le chiffrement n’est pas concerné.",
        "d": "Rien n’est corrigé, au contraire."
      }
    },
    "g-err-q26": {
      "type": "single",
      "correct": "b",
      "explanation": "Un formateur structuré échappe les retours à la ligne et garde la donnée dans son champ.",
      "whyWrong": {
        "c": "Un retour à la ligne tient dans les cent premiers.",
        "d": "Cela ne neutralise rien.",
        "a": "L’information utile serait perdue."
      }
    },
    "g-err-q27": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Un intrus qui la contrôle effacerait sa trace : l’envoi doit être en ajout seul."
    },
    "g-err-q28": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Refus, discrétion et trace sont les trois effets attendus. Automatisez ce contrôle dans la chaîne de tests.",
      "whyWrong": {
        "e": "Ce serait une fuite d’informations internes.",
        "b": "Une panne gérée n’exige pas de redémarrage."
      }
    },
    "g-err-q29": {
      "type": "single",
      "correct": "d",
      "explanation": "On conserve l’information, fréquence comprise, sans saturer le stockage.",
      "whyWrong": {
        "b": "On deviendrait aveugle en pleine attaque.",
        "a": "Les preuves seraient détruites.",
        "c": "Cela expose des détails sans soulager le disque."
      }
    },
    "g-err-q30": {
      "type": "open",
      "model": "L’erreur est avalée et l’action s’exécute sans contrôle. Il faut attraper les erreurs prévues, refuser, journaliser sans secret, laisser remonter le reste, et ajouter un test de panne.",
      "criteria": [
        "Identifie l’échec ouvert",
        "Refuse et journalise",
        "Prévoit un test"
      ],
      "explanation": "Le code le plus court est ici le plus dangereux : il transforme toute panne en accord."
    },
    "g-err-q31": {
      "type": "open",
      "model": "Révoquer les sessions concernées, corriger le code pour masquer, purger les copies selon les règles, limiter l’accès, vérifier les usages suspects et ajouter un contrôle automatique.",
      "criteria": [
        "Révoque les jetons",
        "Corrige la source",
        "Traite les copies et surveille"
      ],
      "explanation": "Le secret a déjà voyagé : le corriger à la source ne suffit pas, il faut l’invalider."
    },
    "g-err-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "Le support relie la plainte au détail technique sans rien exposer.",
      "whyWrong": {
        "d": "Elle ne donne aucun accès.",
        "a": "Elle ne protège pas le transport.",
        "b": "La fréquentation se suit avec des outils distincts."
      }
    },
    "g-err-q33": {
      "type": "single",
      "correct": "a",
      "explanation": "Aucune réponse n’est pas un accord ; les reprises restent bornées. La politique de refus vaut aussi pour les lenteurs.",
      "whyWrong": {
        "d": "Rien n’a été confirmé.",
        "c": "Le contrôle n’aurait jamais eu lieu.",
        "b": "Cela épuiserait les ressources."
      }
    },
    "g-err-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Chaque donnée ajoutée augmente l’impact d’une fuite et les obligations légales."
    },
    "g-err-q35": {
      "type": "single",
      "correct": "d",
      "explanation": "Un code jamais exécuté contient souvent des erreurs, et ici elles touchent la sécurité.",
      "whyWrong": {
        "a": "Un test ne supprime aucune panne.",
        "b": "Les journaux restent nécessaires en production.",
        "c": "La performance n’est pas l’objet."
      }
    },
    "g-err-q36": {
      "type": "single",
      "correct": "b",
      "explanation": "Il rend le comportement sûr uniforme pour toutes les erreurs non prévues.",
      "whyWrong": {
        "d": "Sans trace, rien ne peut être analysé.",
        "a": "L’échec deviendrait un passe-droit.",
        "c": "Des informations internes fuiraient."
      }
    },
    "g-err-q37": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "e"
      ],
      "explanation": "Les trois premiers masquent l’échec, l’autorisent ou le divulguent.",
      "whyWrong": {
        "d": "C’est au contraire une bonne pratique.",
        "a": "Ce test protège justement du problème."
      }
    },
    "g-err-q38": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les événements graves se noient dans la masse : les niveaux doivent distinguer."
    },
    "g-err-q39": {
      "type": "single",
      "correct": "a",
      "explanation": "Tant qu’il est en panne, des contrôles sont absents ou des utilisateurs bloqués.",
      "whyWrong": {
        "d": "C’est une erreur ordinaire de saisie.",
        "b": "Un cas isolé est banal.",
        "c": "C’est le fonctionnement normal."
      }
    },
    "g-err-q40": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il repère des motifs mais ignore l’enjeu métier de chaque fonction."
    },
    "g-err-q41": {
      "type": "single",
      "correct": "c",
      "explanation": "Le délai libère les ressources et le refus ou la dégradation prévus s’appliquent.",
      "whyWrong": {
        "d": "Les ressources finiraient par manquer.",
        "b": "La charge du tiers serait aggravée.",
        "a": "On perdrait la vue sur l’incident."
      }
    },
    "g-err-q42": {
      "type": "single",
      "correct": "d",
      "explanation": "Sans libération sur le chemin d’erreur, les opérations suivantes restent bloquées.",
      "whyWrong": {
        "a": "Un verrou ne protège pas le code source.",
        "c": "Le matériel n’est pas concerné.",
        "b": "Les droits de lecture sont distincts."
      }
    }
  },
};
