// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "f-securite-api",
  questions: {
    "apis-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Une route réellement exposée mais absente de l’inventaire échappe aux tests, à la surveillance et aux correctifs.",
      "whyWrong": {
        "c": "C’est une candidate au retrait, mais elle est connue.",
        "b": "Le mode d’authentification ne rend pas une route invisible.",
        "d": "Un test local n’expose rien en production."
      }
    },
    "apis-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Les journaux enregistrent ce qui est appelé en production, y compris ce que personne n’a documenté.",
      "whyWrong": {
        "d": "La maquette décrit des écrans, pas les appels réels.",
        "a": "Il décrit une intention, souvent dépassée.",
        "b": "Il représente des composants, pas le trafic."
      }
    },
    "apis-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le contrat ne contient que ce qui a été écrit ou généré : il faut le recouper avec la passerelle, le code et les journaux."
    },
    "apis-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Une version oubliée conserve ses défauts et reçoit rarement les correctifs ; la retirer supprime ce risque."
    },
    "apis-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Sans propriétaire identifié, le signalement n’a pas de destinataire responsable de la correction.",
      "whyWrong": {
        "c": "Elle n’influence pas la prise en charge.",
        "d": "La taille du service ne désigne personne.",
        "a": "L’ancienneté n’attribue pas la responsabilité."
      }
    },
    "apis-q6": {
      "type": "single",
      "correct": "d",
      "explanation": "Le serveur sert l’objet sans vérifier qu’il appartient à l’appelant : c’est le défaut BOLA.",
      "whyWrong": {
        "a": "La valeur reste un numéro, aucune syntaxe SQL n’est injectée.",
        "c": "Aucun script n’est exécuté dans un navigateur.",
        "b": "L’utilisateur agit lui-même, avec sa propre session."
      }
    },
    "apis-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "Lier la recherche à l’identité vérifiée par le serveur empêche de servir un objet hors périmètre.",
      "whyWrong": {
        "b": "La devinette devient dure, mais un identifiant connu reste accepté.",
        "c": "La requête se rejoue hors de l’application.",
        "d": "Une valeur fournie par le client se falsifie."
      }
    },
    "apis-q8": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Un identifiant fuit par les journaux, les liens ou les exports ; seul le contrôle serveur protège l’objet."
    },
    "apis-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "Les champs reçus sont liés automatiquement à l’objet, y compris ceux que le client ne devrait pas contrôler.",
      "whyWrong": {
        "c": "Aucun identifiant de session n’est imposé à la victime.",
        "a": "Aucun chemin de fichier n’est manipulé.",
        "d": "Une seule requête suffit, sans course."
      }
    },
    "apis-q10": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Des listes explicites en entrée et en sortie évitent qu’un champ sensible soit écrit ou divulgué par défaut.",
      "whyWrong": {
        "d": "La compression change la taille, pas le contenu divulgué.",
        "a": "Un nom différent n’empêche ni lecture ni écriture."
      }
    },
    "apis-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "Le refus par défaut transforme un oubli en panne visible plutôt qu’en faille silencieuse.",
      "whyWrong": {
        "a": "Tout compte pourrait alors appeler une fonction sensible.",
        "d": "La surveillance constate l’abus après coup.",
        "b": "Le réseau seul ne distingue pas les rôles."
      }
    },
    "apis-q12": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le client est libre d’envoyer toute requête : seul le serveur peut refuser l’opération."
    },
    "apis-q13": {
      "type": "open",
      "model": "Avec une autorisation écrite et un environnement de test : deux organisations fictives, un objet chacune, puis chaque route de l’inventaire rejouée avec le jeton de l’autre, en lecture, modification, suppression et export. Le refus est attendu partout et les tests sont conservés dans la chaîne d’intégration.",
      "criteria": [
        "Cadre autorisé et données fictives",
        "Deux identités de périmètres distincts",
        "Toutes les méthodes et routes, pas seulement la lecture"
      ],
      "explanation": "Le test croisé à deux comptes révèle les filtres oubliés de façon reproductible."
    },
    "apis-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "Aucune preuve de possession supplémentaire n’est demandée : un jeton volé est directement utilisable.",
      "whyWrong": {
        "a": "Un jeton d’accès ne doit contenir aucun mot de passe.",
        "b": "Un jeton porteur simple n’est lié à aucune adresse.",
        "c": "La confidentialité du transport vient de TLS."
      }
    },
    "apis-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "L’audience indique le destinataire prévu : accepter un jeton destiné à un autre service permet de le rejouer.",
      "whyWrong": {
        "a": "La forme des caractères n’a aucune valeur de sécurité.",
        "b": "Le sujet est un identifiant libre.",
        "d": "Une signature asymétrique est courante et saine."
      }
    },
    "apis-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "Un jeton expiré doit être refusé ; sinon sa courte durée de vie ne protège de rien.",
      "whyWrong": {
        "d": "La compression n’a aucun rôle de validité.",
        "c": "L’ordre des champs n’a pas d’effet.",
        "b": "Un témoin n’est pas requis pour un jeton porteur."
      }
    },
    "apis-q17": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La signature protège l’intégrité, pas la confidentialité : le contenu est seulement encodé."
    },
    "apis-q18": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le serveur impose la liste des algorithmes attendus : l’en-tête est contrôlé par celui qui fabrique le jeton."
    },
    "apis-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Une clé embarquée se retrouve dans l’application et peut en être extraite : elle identifie au mieux un programme.",
      "whyWrong": {
        "a": "Il faut une authentification de l’utilisateur pour cela.",
        "c": "La clé se copie dans un autre programme.",
        "b": "La clé ne renseigne pas sur l’appareil."
      }
    },
    "apis-q20": {
      "type": "short",
      "accepted": [
        "aud"
      ],
      "explanation": "`aud` (audience) désigne le destinataire et doit correspondre à l’API qui reçoit le jeton."
    },
    "apis-q21": {
      "type": "single",
      "correct": "b",
      "explanation": "La portée borne le programme client ; l’appartenance de chaque objet reste à vérifier.",
      "whyWrong": {
        "a": "Ce serait ignorer l’autorisation d’objet.",
        "d": "Une portée de lecture n’autorise pas d’écriture.",
        "c": "La portée ne renseigne pas sur le réseau."
      }
    },
    "apis-q22": {
      "type": "single",
      "correct": "c",
      "explanation": "429 Too Many Requests indique une limite atteinte, éventuellement avec `Retry-After`.",
      "whyWrong": {
        "a": "401 indique une authentification absente ou invalide.",
        "b": "404 indique une ressource introuvable.",
        "d": "502 signale un problème avec un serveur amont."
      }
    },
    "apis-q23": {
      "type": "single",
      "correct": "d",
      "explanation": "Chaque compte ne voit qu’un échec : il faut une vue par source et une vue globale.",
      "whyWrong": {
        "c": "Il réagit si les essais viennent de peu d’adresses.",
        "a": "La hausse globale reste visible.",
        "b": "Il empêche que ce mot de passe existe."
      }
    },
    "apis-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Ces bornes limitent le travail qu’un appel peut déclencher, ce qu’un message ne fait pas.",
      "whyWrong": {
        "a": "Un avertissement n’empêche aucune requête."
      }
    },
    "apis-q25": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’accaparement de stock ou les comptes en masse respectent le format mais détournent l’intention métier."
    },
    "apis-q26": {
      "type": "single",
      "correct": "b",
      "explanation": "C’est la falsification de requête côté serveur : la requête part avec la position réseau du serveur.",
      "whyWrong": {
        "d": "Aucun navigateur tiers n’intervient.",
        "c": "Le téléchargement ne touche pas la clé de signature.",
        "a": "Une requête sortante ne modifie pas une zone."
      }
    },
    "apis-q27": {
      "type": "single",
      "correct": "a",
      "explanation": "Le partenaire peut être compromis ou changer de format : ses réponses se valident comme toute entrée.",
      "whyWrong": {
        "b": "Un contrat ne garantit pas le contenu.",
        "d": "TLS protège le transport, pas la justesse.",
        "c": "Exécuter des données reçues ouvre une injection."
      }
    },
    "apis-q28": {
      "type": "single",
      "correct": "b",
      "explanation": "Quiconque lit le journal pourrait rejouer un jeton écrit en clair.",
      "whyWrong": {
        "d": "Il est nécessaire pour analyser le trafic.",
        "c": "Il permet d’attribuer les actions.",
        "a": "Il distingue succès et refus."
      }
    },
    "apis-q29": {
      "type": "single",
      "correct": "c",
      "explanation": "Des identifiants consécutifs sont demandés par un même compte et plusieurs objets d’une autre organisation sont servis.",
      "whyWrong": {
        "b": "Les réponses sont des succès, pas des erreurs 5xx.",
        "d": "Aucun code 429 n’apparaît.",
        "a": "Aucun code 401 n’apparaît."
      }
    },
    "apis-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Une série de refus est un signal précoce, avant qu’une tentative ne réussisse."
    },
    "apis-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle se contourne avec de nombreuses sources et pénalise les utilisateurs partageant une adresse."
    },
    "apis-q32": {
      "type": "short",
      "accepted": [
        "bola"
      ],
      "explanation": "BOLA, *Broken Object Level Authorization*, premier risque de l’édition 2023."
    },
    "apis-q33": {
      "type": "single",
      "correct": "a",
      "explanation": "Une réponse différente selon que l’objet existe ou non renseigne l’attaquant.",
      "whyWrong": {
        "c": "Le refus doit au contraire être journalisé.",
        "b": "Le code de réponse ne change pas la recherche.",
        "d": "Le 404 vient justement de ce contrôle."
      }
    },
    "apis-q34": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Signature, émetteur, audience et expiration établissent la validité ; la longueur ne prouve rien.",
      "whyWrong": {
        "b": "La longueur n’est pas une propriété de sécurité."
      }
    },
    "apis-q35": {
      "type": "single",
      "correct": "d",
      "explanation": "Des identités propres aux services, à durée courte, sont attribuables et se renouvellent automatiquement.",
      "whyWrong": {
        "b": "Il fuit avec le code et ne se renouvelle pas.",
        "a": "Un attaquant présent sur le réseau appellerait tout.",
        "c": "Elle disparaît avec la personne et confond les actions."
      }
    },
    "apis-q36": {
      "type": "single",
      "correct": "b",
      "explanation": "La souplesse de la requête oblige à autoriser champ par champ et à borner le coût.",
      "whyWrong": {
        "c": "L’autorisation reste indispensable, par champ.",
        "a": "Il est le plus souvent transporté sur HTTP.",
        "d": "Un schéma typé est au cœur de GraphQL."
      }
    },
    "apis-q37": {
      "type": "single",
      "correct": "d",
      "explanation": "Seuls les succès sur des objets hors périmètre correspondent à des données divulguées.",
      "whyWrong": {
        "c": "Le volume total ne dit pas ce qui a fui.",
        "a": "Ce serait détruire la preuve.",
        "b": "Cela ne renseigne pas sur le passé."
      }
    },
    "apis-q38": {
      "type": "single",
      "correct": "a",
      "explanation": "OpenAPI décrit routes, paramètres, réponses et mécanismes d’authentification.",
      "whyWrong": {
        "c": "Il décrit des noms et des adresses.",
        "b": "Il lie une identité à une clé publique.",
        "d": "Elle sert à repérer des fichiers."
      }
    },
    "apis-q39": {
      "type": "open",
      "model": "Vérifier dans les journaux si les fiches sont dans son périmètre et si un usage légitime explique le volume ; préserver les traces ; limiter ou suspendre le jeton ; mesurer les accès hors périmètre ; corriger le contrôle ou ajouter une limite ; informer les responsables, dont la protection des données si nécessaire.",
      "criteria": [
        "Distinguer volume légitime et accès hors périmètre",
        "Préserver les preuves avant d’agir sur les journaux",
        "Contenir puis corriger la cause"
      ],
      "explanation": "Le volume est un signal ; l’appartenance des objets établit la gravité."
    },
    "apis-q40": {
      "type": "single",
      "correct": "c",
      "explanation": "Un refus explicite signale une erreur ou une tentative d’écriture interdite.",
      "whyWrong": {
        "d": "La validation ne vise pas la vitesse.",
        "b": "La durée du jeton reste nécessaire.",
        "a": "Les droits en base restent utiles."
      }
    }
  },
};
