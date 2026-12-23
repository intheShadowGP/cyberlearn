// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "q-llm-rag-architecture",
  questions: {
    "rag-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Le modèle manipule des jetons (mots, fragments de mots, ponctuation) ; longueur du contexte, coût et limites se mesurent en jetons.",
      "whyWrong": {
        "a": "Le modèle ne traite pas des phrases entières comme unité de base.",
        "b": "Les pages ne sont pas l’unité de traitement d’un modèle de langage.",
        "c": "Les lettres isolées ne sont pas l’unité habituelle des modèles actuels."
      }
    },
    "rag-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Le modèle calcule sa réponse à partir de tout ce qui est fourni dans le contexte : consignes, fragments récupérés, historique et question.",
      "whyWrong": {
        "c": "Le contexte contient bien plus que la seule dernière question.",
        "b": "Les réponses passées ne sont présentes que si on les renvoie dans le contexte.",
        "d": "Aucun mot de passe n’est stocké dans la fenêtre de contexte."
      }
    },
    "rag-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Un embedding place des contenus proches par le sens à proximité les uns des autres dans un espace vectoriel.",
      "whyWrong": {
        "c": "Un embedding n’est pas un chiffrement : on peut en reconstruire une partie du contenu.",
        "d": "Ce n’est pas une compression du fichier source.",
        "a": "Il a un lien direct avec le sens du texte représenté."
      }
    },
    "rag-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Un RAG récupère des fragments de documents pertinents puis les fournit au modèle pour qu’il réponde à partir d’eux.",
      "whyWrong": {
        "b": "Ce n’est pas un réseau d’accès sécurisé.",
        "a": "Ce n’est pas de la reconnaissance de graphiques.",
        "d": "Ce n’est pas un registre administratif mais un procédé de génération."
      }
    },
    "rag-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Le système n’insère dans le contexte que les fragments que l’utilisateur peut lire : le contrôle se fait avant la génération.",
      "whyWrong": {
        "a": "Une consigne est contournable : ce n’est pas un contrôle d’accès.",
        "d": "Un contrôle côté interface seul peut être contourné par l’API.",
        "c": "Après l’envoi de la réponse, la fuite a déjà eu lieu."
      }
    },
    "rag-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "Consignes et contenus sont concaténés dans la même séquence de jetons : rien ne garantit qu’un contenu reste secret.",
      "whyWrong": {
        "d": "Le modèle ne chiffre pas ses sorties.",
        "a": "La température ne rend pas un contenu secret.",
        "b": "Le contexte n’est pas vidé à chaque mot."
      }
    },
    "rag-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "Les vecteurs, métadonnées et sauvegardes d’index relèvent des mêmes règles que les documents source, y compris le RGPD.",
      "whyWrong": {
        "c": "Un vecteur est une suite de nombres, pas un fichier texte.",
        "d": "La signature par l’éditeur n’a pas de lien avec l’anonymisation.",
        "b": "Les vecteurs ne sont pas publics par défaut."
      }
    },
    "rag-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "Les vecteurs de deux modèles ne vivent pas dans le même espace : il faut réindexer tous les fragments avec le même modèle.",
      "whyWrong": {
        "c": "Un mélange d’espaces dégrade la pertinence, il ne l’améliore pas.",
        "a": "Aucun recalcul automatique de droits n’a lieu.",
        "b": "Les anciens vecteurs restent dans l’index."
      }
    },
    "rag-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "L’isolation par locataire évite qu’un filtre oublié expose les données d’un autre client ; elle se complète de droits et de clés séparés.",
      "whyWrong": {
        "b": "Un filtre facultatif peut être oublié et exposer les données.",
        "c": "Un compte administrateur supprime toute séparation des droits.",
        "d": "Un mot de passe commun supprime la traçabilité et l’isolation."
      }
    },
    "rag-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "Copier les droits à l’indexation, et les resynchroniser quand ils changent, permet de filtrer la récupération.",
      "whyWrong": {
        "a": "La couleur de la police n’a pas de lien avec les droits.",
        "c": "Le nombre de pages n’aide pas à contrôler l’accès.",
        "b": "Le nom de la machine serveur n’est pas une information de droits."
      }
    },
    "rag-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "Un fragment mal découpé mélange des règles ou des droits ; un découpage par sections avec titre en métadonnée aide la précision et les droits.",
      "whyWrong": {
        "c": "Le découpage ne chiffre rien.",
        "a": "Le contrôle des sources reste nécessaire.",
        "d": "Le prix du modèle ne dépend pas du découpage de cette façon."
      }
    },
    "rag-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "Chaque appel supplémentaire à la base est une occasion de contourner un filtre mal posé ; les droits doivent être contrôlés à chaque appel.",
      "whyWrong": {
        "b": "Supprimer la base documentaire supprime le RAG.",
        "a": "Désactiver les filtres supprime le contrôle d’accès.",
        "d": "Arrêter l’indexation n’ajoute aucune étape à contrôler."
      }
    },
    "rag-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "Le contenu récupéré entre dans le contexte comme les consignes : un document piégé peut orienter le comportement du modèle.",
      "whyWrong": {
        "b": "Une requête SQL d’administration n’est pas une injection de prompt.",
        "a": "Une panne de courant est un risque d’exploitation.",
        "c": "Une couleur d’interface n’est pas une attaque."
      }
    },
    "rag-q14": {
      "type": "single",
      "correct": "a",
      "explanation": "Si l’interface charge automatiquement une image dont l’adresse contient des données, elles partent vers le serveur de l’attaquant.",
      "whyWrong": {
        "c": "Une police ne transporte pas de données vers l’extérieur.",
        "d": "Un fuseau horaire ne transporte pas de données.",
        "b": "Un fond d’écran ne transporte pas de données."
      }
    },
    "rag-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "Un compte de service tout-puissant permet à chaque utilisateur d’accéder, par la question, à ce que seul l’administrateur pouvait lire.",
      "whyWrong": {
        "d": "Des droits limités à une source sont une bonne pratique.",
        "a": "Une liste de sources approuvées est une bonne pratique.",
        "b": "Une revue périodique est une bonne pratique."
      }
    },
    "rag-q16": {
      "type": "single",
      "correct": "b",
      "explanation": "La fidélité mesure la part des affirmations de la réponse étayées par les fragments récupérés.",
      "whyWrong": {
        "d": "La vitesse d’affichage relève des performances, pas de la fidélité.",
        "a": "Le nombre de salariés n’a aucun lien avec la fidélité.",
        "c": "Le logo n’a aucun lien avec la fidélité."
      }
    },
    "rag-q17": {
      "type": "single",
      "correct": "c",
      "explanation": "Les journaux peuvent contenir des données personnelles : on garde des identifiants, avec accès restreint et durée limitée.",
      "whyWrong": {
        "d": "Conserver tout le contenu sans limite crée une nouvelle fuite potentielle.",
        "b": "Sans trace, on ne peut ni auditer ni enquêter.",
        "a": "Un mot de passe ne doit jamais figurer dans un journal."
      }
    },
    "rag-q18": {
      "type": "single",
      "correct": "a",
      "explanation": "Le filtre doit précéder le classement et l’assemblage du prompt ; sinon des fragments interdits peuvent fuiter par le re-classement ou les journaux.",
      "whyWrong": {
        "d": "Les filtres de droits ne sont pas interdits.",
        "c": "Le re-classement ne supprime pas les droits, il les ignore.",
        "b": "La lenteur n’est pas le sujet."
      }
    },
    "rag-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Un contenu ajouté ou modifié dans les sources peut être récupéré et orienter la réponse : le contrôle des sources est une parade.",
      "whyWrong": {
        "a": "Un déni de service vise la disponibilité, pas le contenu.",
        "c": "Une panne d’alimentation est un risque d’exploitation.",
        "b": "La couleur du texte n’a aucun lien avec le défaut."
      }
    },
    "rag-q20": {
      "type": "single",
      "correct": "b",
      "explanation": "La récupération utilise les droits du demandeur et non ceux d’un compte technique tout-puissant.",
      "whyWrong": {
        "d": "Un compte partagé supprime la séparation des droits.",
        "c": "Le modèle ne doit pas décider des droits.",
        "a": "Effacer l’identité empêche d’appliquer les droits."
      }
    },
    "rag-q21": {
      "type": "single",
      "correct": "d",
      "explanation": "Un test de droits compare ce que deux comptes obtiennent pour les mêmes questions : la preuve se fait par exécution.",
      "whyWrong": {
        "b": "La documentation ne prouve pas le comportement réel.",
        "a": "La satisfaction ne mesure pas les fuites.",
        "c": "La rapidité ne mesure pas les fuites."
      }
    },
    "rag-q22": {
      "type": "single",
      "correct": "a",
      "explanation": "Un fragment resté dans l’index continue de remonter ; une procédure de suppression et de réindexation avec preuve est nécessaire.",
      "whyWrong": {
        "b": "Garder les fragments rend le document encore récupérable.",
        "d": "Désactiver un bouton ne supprime pas les fragments.",
        "c": "Attendre une panne n’est pas une procédure."
      }
    },
    "rag-q23": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Documents, connecteurs et sortie rendue sont des surfaces d’attaque. Le papier peint n’en est pas une.",
      "whyWrong": {
        "a": "Le papier peint du bureau n’est pas une surface d’attaque d’un RAG."
      }
    },
    "rag-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Collecte, découpage et embeddings sont des étapes d’ingestion ; la réponse finale appartient à la phase de requête.",
      "whyWrong": {
        "d": "La réponse finale se produit à la requête, pas à l’ingestion."
      }
    },
    "rag-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Droits par fragment, filtre préalable et index séparés renforcent le cloisonnement. Un compte administrateur unique l’affaiblit.",
      "whyWrong": {
        "d": "Un compte administrateur unique supprime la séparation des droits."
      }
    },
    "rag-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Rappel, fidélité et respect des droits sont des mesures utiles. La popularité d’un logo n’en est pas une.",
      "whyWrong": {
        "c": "La popularité d’un logo ne mesure pas la qualité ou la sécurité du système."
      }
    },
    "rag-q27": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "Les embeddings permettent la recherche sémantique et doivent être protégés ; ils ne rendent pas la donnée anonyme et dépendent du modèle.",
      "whyWrong": {
        "c": "Un embedding n’anonymise pas la donnée source.",
        "b": "Les espaces vectoriels diffèrent d’un modèle à l’autre."
      }
    },
    "rag-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le modèle n’a pas de mémoire propre : l’historique est renvoyé dans le contexte à chaque appel."
    },
    "rag-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Une consigne est contournable. Le contrôle d’accès doit s’appliquer à la récupération des fragments."
    },
    "rag-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les vecteurs et métadonnées peuvent permettre de reconstruire du contenu : leurs sauvegardes relèvent des mêmes règles."
    },
    "rag-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "C’est l’injection indirecte : le contenu récupéré entre dans le contexte comme une consigne possible."
    },
    "rag-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les vecteurs de deux modèles ne sont pas comparables : la pertinence se dégrade."
    },
    "rag-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les journaux peuvent contenir des données personnelles et confidentielles ; il faut les protéger et limiter leur durée."
    },
    "rag-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Chaque appel est un point de contrôle : les droits doivent être vérifiés à chaque récupération."
    },
    "rag-q35": {
      "type": "short",
      "accepted": [
        "jetons",
        "jeton",
        "tokens",
        "token"
      ],
      "explanation": "Les jetons (tokens) sont des mots, des fragments de mots ou des signes de ponctuation."
    },
    "rag-q36": {
      "type": "short",
      "accepted": [
        "base vectorielle",
        "base de données vectorielle",
        "la base vectorielle",
        "vector database"
      ],
      "explanation": "Une base vectorielle stocke les vecteurs et leurs métadonnées et recherche les voisins les plus proches."
    },
    "rag-q37": {
      "type": "short",
      "accepted": [
        "chunking",
        "Chunking"
      ],
      "explanation": "Le chunking découpe les documents en fragments avant le calcul des embeddings."
    },
    "rag-q38": {
      "type": "short",
      "accepted": [
        "injection de requêtes",
        "prompt injection",
        "injection de prompt"
      ],
      "explanation": "L’injection de requêtes (LLM01) peut passer par des documents indexés : on parle d’injection indirecte."
    },
    "rag-q39": {
      "type": "open",
      "model": "Le défaut est l’absence de contrôle d’accès à la récupération : le connecteur utilise un compte tout-puissant et l’index unique ne porte pas les droits, donc toute question peut faire remonter n’importe quel fragment. La correction consiste à copier les droits de chaque document sur ses fragments, à filtrer la récupération avec l’identité de l’utilisateur avant le classement, à séparer les index sensibles et à tester avec deux comptes aux droits opposés. Une consigne au modèle ne remplace pas ces contrôles.",
      "criteria": [
        "Le contrôle d’accès absent à la récupération est identifié.",
        "Les droits par fragment et le filtre avant classement sont cités.",
        "La séparation des index ou des locataires est mentionnée.",
        "Un test avec deux comptes est proposé."
      ],
      "explanation": "La fuite vient de l’architecture, pas du modèle : la correction est dans la récupération."
    },
    "rag-q40": {
      "type": "open",
      "model": "Je mesurerais séparément la récupération et la génération. Pour la sécurité, je testerais les droits avec deux comptes aux droits opposés sur les mêmes questions, l’injection indirecte avec un document piégé inoffensif dans un espace de test, l’exfiltration par la sortie avec une question qui pousse à produire une image à adresse chargée, et la consommation avec des requêtes longues. Je mesurerais le nombre de fuites (cible zéro), la part de documents piégés ignorés et le taux de détection, et je rejouerais ces tests à chaque changement de modèle, d’embedding, de connecteur ou de droits.",
      "criteria": [
        "Les tests de droits avec deux comptes sont décrits.",
        "L’injection indirecte et l’exfiltration sont testées.",
        "Des mesures chiffrables sont définies.",
        "La rejouabilité à chaque changement est mentionnée."
      ],
      "explanation": "La preuve passe par des tests rejouables et chiffrés : droits, injection indirecte, exfiltration, consommation, à chaque changement."
    },
    "rag-q41": {
      "type": "single",
      "correct": "c",
      "explanation": "Il faut filtrer à la recherche selon les droits du demandeur, avant tout envoi au modèle.",
      "whyWrong": {
        "b": "La longueur dépend du modèle et de la consigne.",
        "d": "Rien n’indique un refus d’ingestion.",
        "a": "Le mélange n’affecte pas la langue."
      }
    },
    "rag-q42": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un document indexé est relu par le modèle : contrôlez l’origine et traitez le contenu comme non fiable."
    }
  },
};
