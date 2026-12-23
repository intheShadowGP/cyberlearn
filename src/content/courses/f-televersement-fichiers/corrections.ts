// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "f-televersement-fichiers",
  questions: {
    "f-upload-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Un fichier interprété comme un script donne à son auteur la main sur le serveur.",
      "whyWrong": {
        "c": "La gêne reste sans conséquence de sécurité.",
        "b": "La gêne n’ouvre aucun accès au serveur.",
        "d": "La lisibilité ne compromet rien."
      }
    },
    "f-upload-q2": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Disponibilité, navigateur des victimes et intégrité des fichiers sont concernés.",
      "whyWrong": {
        "e": "Un dépôt n’agit pas sur le certificat.",
        "c": "Recevoir un fichier ne modifie pas le DNS."
      }
    },
    "f-upload-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les métadonnées d’une image peuvent enregistrer le lieu et l’appareil."
    },
    "f-upload-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Quelques kilooctets peuvent se transformer en gigaoctets et remplir le disque.",
      "whyWrong": {
        "d": "Le matériel n’est pas visé ainsi.",
        "a": "Le chiffrement ne crée pas ce volume.",
        "b": "Une archive abîmée ne gonfle pas."
      }
    },
    "f-upload-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Une requête peut être envoyée sans passer par la page : seul le serveur décide.",
      "whyWrong": {
        "a": "Le code de la page est modifiable.",
        "c": "Le chiffrement ne valide pas le contenu.",
        "b": "Il laisse passer les envois normaux."
      }
    },
    "f-upload-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "Ce qui n’est pas prévu est refusé, y compris les formats auxquels personne n’a pensé.",
      "whyWrong": {
        "d": "Une variante oubliée passe.",
        "c": "La taille ne dit rien du type.",
        "a": "Le critère n’a aucun sens de sécurité."
      }
    },
    "f-upload-q7": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le client écrit la valeur qu’il veut : elle n’atteste rien du contenu réel."
    },
    "f-upload-q8": {
      "type": "single",
      "correct": "c",
      "explanation": "Seuls les pixels sont conservés dans un fichier neuf produit par l’application.",
      "whyWrong": {
        "d": "Aucun traitement ne juge une intention.",
        "a": "Le format reste lisible.",
        "b": "Décoder une image géante coûte cher."
      }
    },
    "f-upload-q9": {
      "type": "short",
      "accepted": [
        "signature",
        "signatures"
      ],
      "explanation": "La signature aide à repérer un fichier dont le contenu ne correspond pas à l’extension."
    },
    "f-upload-q10": {
      "type": "multi",
      "correct": [
        "b",
        "d",
        "e"
      ],
      "explanation": "Plusieurs vérifications indépendantes compensent les limites de chacune.",
      "whyWrong": {
        "c": "Il est choisi par l’expéditeur et ne prouve rien.",
        "a": "La valeur est falsifiable par le client."
      }
    },
    "f-upload-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "On évite ainsi collisions, traversée de répertoire et noms piégés.",
      "whyWrong": {
        "b": "Il peut contenir un chemin hostile.",
        "d": "Deux dépôts s’écraseraient.",
        "c": "Il serait identique pour tous."
      }
    },
    "f-upload-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "La séquence remonte dans l’arborescence et peut écraser un fichier sensible.",
      "whyWrong": {
        "a": "Le chemin n’influe pas sur la vitesse.",
        "d": "Aucun chiffrement n’est déclenché.",
        "c": "La taille reste identique."
      }
    },
    "f-upload-q13": {
      "type": "short",
      "accepted": [
        "traversée de répertoire",
        "path traversal",
        "traversée de chemin"
      ],
      "explanation": "La traversée de répertoire se prévient en ne construisant jamais de chemin avec une saisie."
    },
    "f-upload-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "Même un fichier malveillant ne peut alors pas être appelé ni exécuté directement.",
      "whyWrong": {
        "c": "Le serveur pourrait les interpréter.",
        "a": "Un écrasement serait critique.",
        "b": "Toute adresse les atteindrait."
      }
    },
    "f-upload-q15": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Il sert à l’utilisateur sans jamais servir à construire un chemin sur le disque."
    },
    "f-upload-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "L’isolation par origine protège les cookies et les actions de l’utilisateur connecté.",
      "whyWrong": {
        "b": "La compression n’est pas en jeu.",
        "d": "Les quotas restent nécessaires.",
        "a": "Les contrôles restent utiles."
      }
    },
    "f-upload-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "Un fichier annoncé comme image ne sera pas réinterprété comme du script.",
      "whyWrong": {
        "c": "Les téléchargements restent possibles.",
        "d": "Le chiffrement relève de TLS.",
        "a": "Un en-tête ne modifie pas le fichier."
      }
    },
    "f-upload-q18": {
      "type": "single",
      "correct": "d",
      "explanation": "La disposition attachment évite d’interpréter le contenu dans la page.",
      "whyWrong": {
        "b": "Il gouverne la mise en cache.",
        "a": "Il exprime une préférence de langue.",
        "c": "Il règle l’information sur la provenance."
      }
    },
    "f-upload-q19": {
      "type": "truefalse",
      "correct": true,
      "explanation": "SVG est un format XML actif : affiché sur votre domaine, son script peut s’exécuter."
    },
    "f-upload-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Historique, journaux et messages transmettent des adresses : le droit doit être vérifié.",
      "whyWrong": {
        "d": "Deviner n’est pas le seul moyen de l’obtenir.",
        "b": "TLS protège le trajet, pas l’autorisation.",
        "c": "Tout type de fichier peut être sensible."
      }
    },
    "f-upload-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "Le serveur ne vérifie pas que la ressource appartient à la personne qui la demande.",
      "whyWrong": {
        "b": "Aucune commande n’est injectée.",
        "d": "Le certificat n’intervient pas.",
        "c": "La performance n’est pas concernée."
      }
    },
    "f-upload-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "La limite protège la disponibilité du service pour tous les autres utilisateurs.",
      "whyWrong": {
        "a": "Un quota borne, il n’oblige pas.",
        "c": "La visibilité n’est pas en cause.",
        "d": "Aucune copie n’est produite."
      }
    },
    "f-upload-q23": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Ces bornes préviennent la saturation et l’écriture hors de la zone prévue.",
      "whyWrong": {
        "a": "La langue ne crée pas de danger.",
        "e": "L’horaire ne borne rien."
      }
    },
    "f-upload-q24": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il réduit le risque mais manque des menaces récentes ou ciblées."
    },
    "f-upload-q25": {
      "type": "short",
      "accepted": [
        "quarantaine",
        "quarantine"
      ],
      "explanation": "La quarantaine évite qu’un fichier soit téléchargé avant d’avoir été analysé."
    },
    "f-upload-q26": {
      "type": "single",
      "correct": "d",
      "explanation": "On peut enquêter sur un abus sans recopier des données sensibles dans les journaux.",
      "whyWrong": {
        "b": "Les journaux deviendraient sensibles.",
        "a": "Un secret ne se journalise pas.",
        "c": "Toute enquête serait impossible."
      }
    },
    "f-upload-q27": {
      "type": "single",
      "correct": "c",
      "explanation": "Ce qu’on ne conserve plus ne peut plus fuiter ni occuper d’espace.",
      "whyWrong": {
        "d": "Le risque de fuite s’accumulerait.",
        "a": "La publication exposerait les données.",
        "b": "Cela ne les retire pas."
      }
    },
    "f-upload-q28": {
      "type": "single",
      "correct": "b",
      "explanation": "Moins il y a de formats, moins il y a de traitements et de surprises possibles.",
      "whyWrong": {
        "a": "L’expéditeur n’est pas de confiance.",
        "c": "Le navigateur ne fixe pas la politique.",
        "d": "La place ne définit pas le besoin."
      }
    },
    "f-upload-q29": {
      "type": "open",
      "model": "Liste de formats, limite de taille, signature, quarantaine et analyse, nom aléatoire, stockage hors racine web, contrôle du propriétaire à chaque lecture, en-têtes attachment et nosniff, journal et durée de conservation.",
      "criteria": [
        "Contrôles à la réception",
        "Stockage et nommage sûrs",
        "Accès vérifié et en-têtes"
      ],
      "explanation": "Plusieurs barrières indépendantes évitent qu’une seule erreur suffise."
    },
    "f-upload-q30": {
      "type": "open",
      "model": "L’extension ne prouve pas le contenu et le nom est falsifiable. Ajouter signature, réencodage, limites, nom aléatoire, stockage sans exécution et contrôle d’accès.",
      "criteria": [
        "Explique la falsification possible",
        "Propose des contrôles complémentaires",
        "Traite stockage ou diffusion"
      ],
      "explanation": "La défense en profondeur vaut mieux qu’un filtre unique et facile à tromper."
    },
    "f-upload-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "Le second compte doit recevoir un refus : c’est le résultat attendu écrit d’avance.",
      "whyWrong": {
        "d": "Cela ne vérifie aucun droit.",
        "b": "Le cache ne décide pas de l’accès.",
        "c": "La langue n’a pas d’effet sur les droits."
      }
    },
    "f-upload-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Il faut borner les dimensions avant le décodage complet, pas seulement le poids."
    },
    "f-upload-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "C’est la condition qui permet à un fichier envoyé de devenir une commande."
    },
    "f-upload-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "Tester sans autorisation est illégal, même avec de bonnes intentions.",
      "whyWrong": {
        "b": "L’accessibilité ne vaut pas autorisation.",
        "c": "La concurrence ne donne aucun droit.",
        "a": "Un formulaire absent n’autorise rien."
      }
    },
    "f-upload-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "Le réencodage jette le code ajouté et, à défaut, rien ne l’exécuterait.",
      "whyWrong": {
        "d": "Les premiers octets sont ceux d’une image.",
        "b": "L’extension ne révèle pas le contenu.",
        "a": "L’expéditeur peut être l’attaquant."
      }
    },
    "f-upload-q36": {
      "type": "single",
      "correct": "d",
      "explanation": "La protection dépend de la configuration, qui peut changer sans que le code bouge.",
      "whyWrong": {
        "c": "Aucun renommage spontané n’a lieu.",
        "a": "Les comptes ne sont pas touchés.",
        "b": "Un changement de serveur ne périme aucun format."
      }
    },
    "f-upload-q37": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Elle traite des données hostiles : une faille dans le décodage est exploitable."
    },
    "f-upload-q38": {
      "type": "single",
      "correct": "a",
      "explanation": "Des copies peuvent rester en cache : il faut savoir qui agit et comment les purger.",
      "whyWrong": {
        "b": "Le fichier resterait diffusé.",
        "d": "La mesure serait sans proportion.",
        "c": "Le contenu resterait accessible à sa nouvelle adresse."
      }
    },
    "f-upload-q39": {
      "type": "single",
      "correct": "b",
      "explanation": "Les deux lectures méritent un regard humain avant de bloquer ou d’élargir la liste.",
      "whyWrong": {
        "c": "Un refus n’est pas une erreur matérielle.",
        "a": "Il ne mesure aucune performance.",
        "d": "Le domaine n’intervient pas."
      }
    },
    "f-upload-q40": {
      "type": "short",
      "accepted": [
        "attachment"
      ],
      "explanation": "Avec attachment, le navigateur propose l’enregistrement au lieu d’afficher le contenu."
    }
  },
};
