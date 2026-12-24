// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "apis-q1",
    "prompt": "Qu’est-ce qu’une interface fantôme ?",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une route en service que l’inventaire ne recense pas"
      },
      {
        "id": "b",
        "text": "Une route protégée par un double facteur"
      },
      {
        "id": "c",
        "text": "Une route du contrat que plus aucun client n’appelle"
      },
      {
        "id": "d",
        "text": "Une route réservée aux tests unitaires locaux"
      }
    ]
  },
  {
    "id": "apis-q2",
    "prompt": "Quelle source montre le mieux les routes réellement utilisées ?",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le cahier des charges du projet initial"
      },
      {
        "id": "b",
        "text": "Le diagramme d’architecture validé"
      },
      {
        "id": "c",
        "text": "Les journaux d’accès de la passerelle"
      },
      {
        "id": "d",
        "text": "La maquette de l’application mobile"
      }
    ]
  },
  {
    "id": "apis-q3",
    "prompt": "Un contrat OpenAPI garantit à lui seul que toutes les routes exposées sont connues.",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "apis-q4",
    "prompt": "Retirer une ancienne version d’API inutilisée réduit la surface d’attaque.",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q5",
    "prompt": "Quelle information manque le plus souvent quand un défaut signalé reste sans correction ?",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La date de création du dépôt de code"
      },
      {
        "id": "b",
        "text": "Le nom de l’équipe propriétaire de l’interface"
      },
      {
        "id": "c",
        "text": "La couleur du logo affiché par le portail"
      },
      {
        "id": "d",
        "text": "Le nombre de lignes de code du service concerné"
      }
    ]
  },
  {
    "id": "apis-q6",
    "prompt": "Un utilisateur change `1042` en `1043` dans l’adresse et lit la facture d’un autre client. Quel défaut est en cause ?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Injection SQL dans le paramètre du chemin"
      },
      {
        "id": "b",
        "text": "Falsification de requête venant d’un autre site"
      },
      {
        "id": "c",
        "text": "Script intersites stocké dans la facture"
      },
      {
        "id": "d",
        "text": "Autorisation manquante au niveau de l’objet"
      }
    ]
  },
  {
    "id": "apis-q7",
    "prompt": "Quelle correction est la plus robuste contre ce défaut ?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Filtrer la requête par le propriétaire tiré du jeton"
      },
      {
        "id": "b",
        "text": "Remplacer les numéros de facture par des identifiants UUID"
      },
      {
        "id": "c",
        "text": "Masquer le numéro dans l’interface mobile"
      },
      {
        "id": "d",
        "text": "Demander au client d’envoyer son organisation"
      }
    ]
  },
  {
    "id": "apis-q8",
    "prompt": "Des identifiants aléatoires rendent inutile la vérification d’appartenance.",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q9",
    "prompt": "Une modification de profil accepte `\"role\": \"admin\"`. Comment nomme-t-on ce défaut ?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Traversée de répertoire par le corps"
      },
      {
        "id": "b",
        "text": "Affectation de masse de propriétés"
      },
      {
        "id": "c",
        "text": "Fixation de session avant connexion"
      },
      {
        "id": "d",
        "text": "Condition de concurrence sur le profil"
      }
    ]
  },
  {
    "id": "apis-q10",
    "prompt": "Quelles mesures réduisent l’exposition excessive et l’affectation de masse ?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Renommer les colonnes de la base avec un préfixe"
      },
      {
        "id": "b",
        "text": "Déclarer les champs autorisés en entrée par opération"
      },
      {
        "id": "c",
        "text": "Construire la réponse à partir d’un objet de sortie dédié"
      },
      {
        "id": "d",
        "text": "Compresser les réponses avant de les envoyer"
      }
    ]
  },
  {
    "id": "apis-q11",
    "prompt": "Quelle règle appliquer à une route sans politique d’autorisation déclarée ?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’ouvrir à tous les utilisateurs déjà connectés"
      },
      {
        "id": "b",
        "text": "La limiter au réseau sans authentification"
      },
      {
        "id": "c",
        "text": "La refuser tant qu’aucune règle n’est écrite"
      },
      {
        "id": "d",
        "text": "L’ouvrir puis surveiller son utilisation"
      }
    ]
  },
  {
    "id": "apis-q12",
    "prompt": "Une fonction absente des menus de l’application peut quand même être appelée directement.",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "apis-q13",
    "prompt": "Décrivez comment vous testeriez l’isolation entre deux organisations sur une API existante.",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "apis-q14",
    "prompt": "Que signifie qu’un jeton est « porteur » ?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il transporte le mot de passe de l’utilisateur"
      },
      {
        "id": "b",
        "text": "Il ne peut servir qu’à une seule adresse IP"
      },
      {
        "id": "c",
        "text": "Il chiffre lui-même le corps des requêtes"
      },
      {
        "id": "d",
        "text": "Sa détention suffit pour pouvoir l’utiliser"
      }
    ]
  },
  {
    "id": "apis-q15",
    "prompt": "Ce jeton signé arrive sur l’API de facturation. Pourquoi le refuser ?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sa portée ne contient aucun caractère spécial"
      },
      {
        "id": "b",
        "text": "Son sujet n’est pas une adresse électronique"
      },
      {
        "id": "c",
        "text": "Son audience désigne une autre interface"
      },
      {
        "id": "d",
        "text": "Sa signature utilise une clé asymétrique"
      }
    ]
  },
  {
    "id": "apis-q16",
    "prompt": "Quel contrôle manque si l’API accepte ce jeton aujourd’hui, des années après son `exp` ?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "context": {
      "lang": "json",
      "code": "{ \"aud\": \"api-facturation\", \"exp\": 1600000000 }"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La vérification de la date d’expiration"
      },
      {
        "id": "b",
        "text": "La présence d’un témoin de navigation"
      },
      {
        "id": "c",
        "text": "Le tri alphabétique des revendications"
      },
      {
        "id": "d",
        "text": "La compression de l’en-tête du jeton"
      }
    ]
  },
  {
    "id": "apis-q17",
    "prompt": "Le contenu d’un JWT signé mais non chiffré peut être lu par quiconque le détient.",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q18",
    "prompt": "Une bibliothèque peut sans risque choisir l’algorithme d’après l’en-tête du jeton reçu.",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "apis-q19",
    "prompt": "Que prouve une clé d’API envoyée par une application mobile ?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Quel utilisateur agit et avec quels droits"
      },
      {
        "id": "b",
        "text": "Que le téléphone est à jour de correctifs"
      },
      {
        "id": "c",
        "text": "Que l’application installée n’a jamais été modifiée"
      },
      {
        "id": "d",
        "text": "Quel projet appelle, sans identifier l’utilisateur"
      }
    ]
  },
  {
    "id": "apis-q20",
    "prompt": "Quelle revendication JWT désigne le destinataire prévu du jeton ? (trois lettres)",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "apis-q21",
    "prompt": "Que couvre la portée `factures:lire` ?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Toutes les factures de toutes les organisations"
      },
      {
        "id": "b",
        "text": "Le type d’action permis, pas les objets précis"
      },
      {
        "id": "c",
        "text": "La preuve que le réseau appelant est sûr"
      },
      {
        "id": "d",
        "text": "La modification des factures déjà consultées"
      }
    ]
  },
  {
    "id": "apis-q22",
    "prompt": "Quel code HTTP signale qu’une limite de débit est atteinte ?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "401"
      },
      {
        "id": "b",
        "text": "404"
      },
      {
        "id": "c",
        "text": "429"
      },
      {
        "id": "d",
        "text": "502"
      }
    ]
  },
  {
    "id": "apis-q23",
    "prompt": "Un mot de passe courant est essayé une fois sur 20 000 comptes. Quelle limite seule passe à côté ?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une alerte sur le volume global d’échecs"
      },
      {
        "id": "b",
        "text": "Un refus des mots de passe trop courants"
      },
      {
        "id": "c",
        "text": "Un plafond d’échecs par adresse source"
      },
      {
        "id": "d",
        "text": "Un plafond d’échecs par compte"
      }
    ]
  },
  {
    "id": "apis-q24",
    "prompt": "Quelles bornes protègent une API contre la consommation excessive de ressources ?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Affichage d’un message légal sur le portail"
      },
      {
        "id": "b",
        "text": "Coût et profondeur maximaux d’une requête GraphQL"
      },
      {
        "id": "c",
        "text": "Taille maximale du corps d’une requête"
      },
      {
        "id": "d",
        "text": "Nombre maximal d’éléments par page"
      }
    ]
  },
  {
    "id": "apis-q25",
    "prompt": "Une suite de requêtes toutes valides peut constituer un abus.",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q26",
    "prompt": "Une API télécharge l’image dont le client fournit l’adresse. Quel risque est principal ?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Modifier la zone DNS de l’organisation cliente"
      },
      {
        "id": "b",
        "text": "Faire appeler des services internes par le serveur"
      },
      {
        "id": "c",
        "text": "Casser la signature des jetons d’accès émis"
      },
      {
        "id": "d",
        "text": "Voler le témoin de session d’un autre visiteur connecté"
      }
    ]
  },
  {
    "id": "apis-q27",
    "prompt": "Comment traiter les données renvoyées par l’API d’un partenaire ?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Comme des entrées à valider"
      },
      {
        "id": "b",
        "text": "Comme fiables, le contrat étant signé"
      },
      {
        "id": "c",
        "text": "Comme du code à exécuter directement"
      },
      {
        "id": "d",
        "text": "Comme fiables si la liaison utilise TLS"
      }
    ]
  },
  {
    "id": "apis-q28",
    "prompt": "Que ne doit jamais contenir un journal d’accès d’API ?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le code de réponse renvoyé"
      },
      {
        "id": "b",
        "text": "Le jeton d’accès complet"
      },
      {
        "id": "c",
        "text": "L’identifiant interne de l’appelant"
      },
      {
        "id": "d",
        "text": "Le modèle de la route appelée"
      }
    ]
  },
  {
    "id": "apis-q29",
    "prompt": "Que montre cet extrait ?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "u-9 org=A GET /v1/dossiers/301 200 owner=B\nu-9 org=A GET /v1/dossiers/302 404\nu-9 org=A GET /v1/dossiers/303 200 owner=C"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un jeton expiré refusé à chaque essai"
      },
      {
        "id": "b",
        "text": "Une panne de la base qui renvoie des erreurs au client"
      },
      {
        "id": "c",
        "text": "Une énumération qui obtient des objets d’autrui"
      },
      {
        "id": "d",
        "text": "Une limite de débit qui bloque un robot"
      }
    ]
  },
  {
    "id": "apis-q30",
    "prompt": "Journaliser les refus d’autorisation aide à détecter les tentatives d’abus.",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q31",
    "prompt": "Une limite par adresse IP suffit à arrêter tout abus d’une API.",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "apis-q32",
    "prompt": "Quel sigle de quatre lettres désigne le défaut d’autorisation au niveau de l’objet dans le classement OWASP API ?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "apis-q33",
    "prompt": "Pourquoi répondre 404 sur l’objet d’un autre client, et de la même façon partout ?",
    "skills": [
      "api-autorisation"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour ne pas confirmer que l’objet existe"
      },
      {
        "id": "b",
        "text": "Pour accélérer la requête à la base"
      },
      {
        "id": "c",
        "text": "Pour éviter d’écrire le refus au journal"
      },
      {
        "id": "d",
        "text": "Pour dispenser du contrôle d’appartenance"
      }
    ]
  },
  {
    "id": "apis-q34",
    "prompt": "Quels contrôles une API doit-elle faire sur un JWT d’accès ?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Émetteur et audience conformes"
      },
      {
        "id": "b",
        "text": "Longueur du jeton multiple de quatre"
      },
      {
        "id": "c",
        "text": "Signature avec une clé de confiance et algorithme attendu"
      },
      {
        "id": "d",
        "text": "Expiration non dépassée"
      }
    ]
  },
  {
    "id": "apis-q35",
    "prompt": "Quelle solution convient entre deux services internes ?",
    "skills": [
      "api-jetons"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucune authentification sur le réseau interne"
      },
      {
        "id": "b",
        "text": "Un mot de passe commun inscrit dans le code"
      },
      {
        "id": "c",
        "text": "La clé personnelle d’un développeur de l’équipe"
      },
      {
        "id": "d",
        "text": "Des identités de charge avec jetons de courte durée"
      }
    ]
  },
  {
    "id": "apis-q36",
    "prompt": "Quel trait distingue GraphQL du style REST courant ?",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les requêtes ne circulent jamais sur HTTP"
      },
      {
        "id": "b",
        "text": "Le client choisit les champs sur un point unique"
      },
      {
        "id": "c",
        "text": "Le serveur n’a plus à vérifier les autorisations"
      },
      {
        "id": "d",
        "text": "Aucun schéma ne décrit les types échangés"
      }
    ]
  },
  {
    "id": "apis-q37",
    "prompt": "Après une fuite par énumération, quelle mesure établit l’étendue réelle ?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Supprimer les journaux liés au compte fautif"
      },
      {
        "id": "b",
        "text": "Redémarrer la passerelle et observer"
      },
      {
        "id": "c",
        "text": "Compter toutes les requêtes reçues ce mois-ci"
      },
      {
        "id": "d",
        "text": "Lister les objets d’autrui servis avec succès"
      }
    ]
  },
  {
    "id": "apis-q38",
    "prompt": "Quel document décrit habituellement les chemins et les types d’une API REST ?",
    "skills": [
      "api-inventaire"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une description OpenAPI"
      },
      {
        "id": "b",
        "text": "Un certificat X.509"
      },
      {
        "id": "c",
        "text": "Un fichier de zone DNS"
      },
      {
        "id": "d",
        "text": "Une règle YARA"
      }
    ]
  },
  {
    "id": "apis-q39",
    "prompt": "Un compte consulte 4 000 fiches en dix minutes. Que faites-vous ?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "apis-q40",
    "prompt": "Pourquoi refuser les champs inconnus plutôt que les ignorer ?",
    "skills": [
      "api-abus"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La base n’a plus besoin de droits séparés"
      },
      {
        "id": "b",
        "text": "Le jeton n’a plus besoin d’expirer"
      },
      {
        "id": "c",
        "text": "La tentative devient visible et journalisable"
      },
      {
        "id": "d",
        "text": "La réponse devient plus rapide à produire"
      }
    ]
  }
];
