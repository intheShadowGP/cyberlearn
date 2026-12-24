import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "f-securite-api",
  "lesson": {
  "intro": "Une application mobile, un site à page unique ou un partenaire ne demandent pas des pages : ils appellent une API, qui répond avec des données. L’interface graphique ne protège plus rien, car n’importe qui peut écrire ses propres requêtes. Toute règle de sécurité doit donc être appliquée par le serveur, à chaque appel. Ce cours apprend à la formuler, à la vérifier et à repérer qu’on tente de la contourner.",
  "sections": [
    {
      "id": "surface",
      "title": "La surface d’attaque d’une API",
      "blocks": [
        {
          "t": "p",
          "text": "Une API expose des opérations sur des ressources : lire une facture, modifier une adresse, lancer un remboursement. Dans le style REST, la ressource figure dans le chemin et la méthode HTTP exprime l’action. Avec GraphQL, un seul point d’entrée reçoit une requête qui choisit les champs voulus. gRPC appelle des procédures décrites par un schéma. La forme change, la question reste la même : qui a le droit de faire cette opération sur cette donnée ?"
        },
        {
          "t": "p",
          "text": "Le contrat d’interface, souvent un document OpenAPI ou un schéma GraphQL, décrit les chemins, les paramètres, les types et le mode d’authentification. Il sert de référence pour les tests et la validation des entrées. Mais un contrat ne décrit que ce que ses auteurs ont pensé à écrire. Les anciennes versions restées en service, les points d’entrée de débogage et les interfaces internes exposées par erreur n’y figurent pas toujours."
        },
        {
          "t": "def",
          "term": "Inventaire d’API",
          "text": "liste tenue à jour des interfaces en service, avec leur version, leur propriétaire, leur exposition réseau, les données traitées et le mode d’authentification."
        },
        {
          "t": "p",
          "text": "On construit l’inventaire par recoupement : le contrat publié, la configuration de la passerelle, le code qui déclare les routes et surtout les journaux de production. Une route appelée mais absente du contrat est une interface fantôme. Une route présente au contrat mais jamais appelée est une candidate au retrait, qui réduit la surface sans rien coûter. Chaque entrée doit avoir un propriétaire nommé, sinon personne ne corrigera quand un défaut sera signalé."
        },
        {
          "t": "table",
          "head": [
            "Source",
            "Ce qu’elle révèle",
            "Angle mort"
          ],
          "rows": [
            [
              "Contrat OpenAPI",
              "Routes prévues et types attendus",
              "Routes oubliées"
            ],
            [
              "Journaux de la passerelle",
              "Routes réellement appelées",
              "Routes jamais sollicitées"
            ],
            [
              "Code source",
              "Routes déclarées",
              "Ce qu’ajoute l’infrastructure"
            ]
          ]
        }
      ]
    },
    {
      "id": "objets",
      "title": "L’autorisation au niveau de l’objet",
      "blocks": [
        {
          "t": "p",
          "text": "Le défaut le plus répandu des API tient en une phrase : le serveur vérifie que l’appelant est connecté, mais pas que l’objet demandé lui appartient. La requête `GET /v1/factures/1042` renvoie la facture 1042 à tout utilisateur authentifié. Il suffit de changer le numéro pour lire celles des autres. Le classement OWASP API Security Top 10 de 2023 place ce défaut en tête, sous le nom *Broken Object Level Authorization*, souvent abrégé BOLA."
        },
        {
          "t": "p",
          "text": "La correction consiste à lier chaque accès à l’identité établie par le serveur. La recherche porte à la fois sur l’identifiant demandé et sur le propriétaire ou le périmètre autorisé. Le filtre est dans la requête à la base, pas dans un test ajouté après coup qu’un développeur oubliera sur la route suivante. L’identifiant de l’utilisateur vient de la session ou du jeton vérifié, jamais d’un paramètre fourni par le client."
        },
        {
          "t": "code",
          "lang": "javascript",
          "code": "// Vulnérable : tout compte connecté lit toute facture\nconst facture = await db.factures.findOne({ id: req.params.id });\n\n// Corrigé : l’organisation vient du jeton vérifié\nconst facture = await db.factures.findOne({\n  id: req.params.id,\n  organisationId: req.auth.organisationId,\n});\nif (!facture) return res.status(404).end();",
          "caption": "Contrôle d’appartenance dans la requête"
        },
        {
          "t": "p",
          "text": "Des identifiants aléatoires, comme des UUID version 4, rendent la devinette difficile. Ils ne remplacent pas le contrôle : un identifiant circule dans des journaux, des liens partagés, des exports et des messages. Répondre 404 plutôt que 403 évite en outre de confirmer qu’un objet existe, à condition de le faire de la même façon sur toutes les routes."
        },
        {
          "t": "example",
          "title": "Une matrice de test à deux comptes",
          "blocks": [
            {
              "t": "p",
              "text": "Créez deux organisations fictives, A et B, avec un objet chacune. Rejouez chaque route avec le jeton de A sur l’objet de B : lecture, modification, suppression, export, pièce jointe. Le résultat attendu est un refus partout. Ce test se maintient bien en intégration continue, parce qu’il ne dépend pas de l’intuition d’un testeur et échoue dès qu’une nouvelle route oublie le filtre."
            }
          ]
        }
      ]
    },
    {
      "id": "fonctions",
      "title": "Autorisation des propriétés et des fonctions",
      "blocks": [
        {
          "t": "p",
          "text": "Posséder un objet ne donne pas le droit de voir ou de modifier toutes ses propriétés. Une API qui renvoie l’enregistrement complet, en comptant sur l’application pour n’afficher que certains champs, divulgue les autres : note interne, taux de commission, empreinte de mot de passe. À l’inverse, une API qui recopie dans la base tout ce que le client envoie permet d’écrire `\"role\": \"admin\"` ou `\"solde\": 9999` dans une modification de profil. C’est l’affectation de masse."
        },
        {
          "t": "def",
          "term": "Affectation de masse",
          "text": "liaison automatique des champs reçus vers les attributs d’un objet, qui permet au client de modifier des propriétés qu’il ne devrait pas contrôler."
        },
        {
          "t": "p",
          "text": "La parade est une liste explicite, par opération et par rôle, des champs acceptés en entrée et renvoyés en sortie. Un schéma strict refuse les propriétés inconnues au lieu de les ignorer en silence, ce qui rend les tentatives visibles. Les réponses se construisent à partir d’un objet de sortie dédié, pour qu’une colonne ajoutée à la base ne parte pas automatiquement sur le réseau."
        },
        {
          "t": "p",
          "text": "L’autorisation de fonction porte sur l’opération elle-même. Un client qui devine `DELETE /v1/utilisateurs/7` ou `/v1/admin/export` ne doit rien obtenir, même si aucun bouton ne propose cette action. La règle sûre est le refus par défaut : une route sans politique déclarée est inaccessible. Les rôles se vérifient au même endroit pour toutes les routes, par un intergiciel ou un moteur de politiques, plutôt que par des conditions dispersées dans le code."
        },
        {
          "t": "table",
          "head": [
            "Niveau",
            "Question à poser",
            "Exemple de défaut"
          ],
          "rows": [
            [
              "Fonction",
              "Ce rôle peut-il appeler l’opération ?",
              "Route d’administration ouverte"
            ],
            [
              "Objet",
              "Cet objet est-il dans son périmètre ?",
              "Facture d’un autre client"
            ],
            [
              "Propriété",
              "Ce champ est-il lisible ou modifiable ?",
              "Rôle modifié par le profil"
            ]
          ]
        }
      ]
    },
    {
      "id": "jetons",
      "title": "Authentification et validation des jetons",
      "blocks": [
        {
          "t": "p",
          "text": "Une API reçoit généralement un jeton dans l’en-tête `Authorization: Bearer`. Le mot *bearer*, porteur, dit l’essentiel : quiconque détient le jeton peut s’en servir. Il doit donc voyager uniquement sur TLS, rester hors des adresses et des journaux, et expirer vite. Une clé d’API identifie un programme ou un projet ; elle ne prouve pas quel utilisateur agit et ne suffit pas pour des données personnelles."
        },
        {
          "t": "p",
          "text": "Lorsque le jeton est un JWT signé, le serveur vérifie : que l’algorithme est l’un de ceux qu’il attend, que la signature est valide avec une clé de confiance, que l’émetteur est le bon, que l’audience désigne bien cette API et que la date d’expiration n’est pas dépassée. La bibliothèque ne doit pas choisir l’algorithme d’après ce que le jeton annonce. La RFC 8725 détaille notamment les contrôles d’algorithme, d’émetteur et d’audience."
        },
        {
          "t": "code",
          "lang": "json",
          "code": "{\n  \"iss\": \"https://identite.exemple.test\",\n  \"aud\": \"api-facturation\",\n  \"sub\": \"u-8123\",\n  \"scope\": \"factures:lire\",\n  \"exp\": 1798100400\n}",
          "caption": "Revendications utiles d’un jeton d’accès (fictif)"
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Lire n’est pas vérifier",
          "text": "Le contenu d’un JWT signé est seulement encodé en base64url : tout le monde peut le lire. Ne placez aucun secret dedans, et ne prenez aucune décision sur des revendications avant d’avoir vérifié la signature."
        },
        {
          "t": "p",
          "text": "La portée du jeton, ou *scope*, limite ce que le programme client peut demander. Elle ne remplace pas le contrôle d’appartenance : `factures:lire` autorise à lire des factures, pas toutes les factures. Entre services, préférez des identités de charge de travail et des jetons de courte durée, ou TLS mutuel, à un secret partagé que personne ne renouvelle. Prévoyez la révocation : après un vol de clé, il faut savoir qui l’utilisait et comment la remplacer sans interrompre le service."
        }
      ]
    },
    {
      "id": "limites",
      "title": "Entrées, ressources et parcours sensibles",
      "blocks": [
        {
          "t": "p",
          "text": "Une API exécute du travail pour le compte de l’appelant : elle consomme du processeur, de la mémoire, du stockage et parfois de l’argent, quand elle envoie un SMS ou interroge un service payant. Sans bornes, un seul client épuise ces ressources. On limite le débit par identité et par adresse, la taille du corps, le nombre d’éléments par page, la profondeur et le coût d’une requête GraphQL, et la durée d’exécution."
        },
        {
          "t": "p",
          "text": "Le code 429 *Too Many Requests* indique qu’une limite est atteinte, et l’en-tête `Retry-After` peut dire quand réessayer. Une limite par adresse seule pénalise les utilisateurs derrière un même NAT et se contourne avec un réseau de machines. Une limite par compte seul laisse tester un mot de passe courant sur des milliers de comptes. Les deux se complètent, avec des seuils fixés à partir de l’usage réel observé."
        },
        {
          "t": "p",
          "text": "Certains abus respectent chaque règle technique : réserver tous les créneaux pour les revendre, créer des comptes en masse pour une prime de parrainage, tester des cartes volées sur la page de paiement. La défense est métier : plafonds par client, délai entre deux étapes, vérification renforcée au-delà d’un montant, contrôle que les étapes sont suivies dans l’ordre. Il faut donc identifier les parcours sensibles avant de les exposer."
        },
        {
          "t": "p",
          "text": "Deux défauts voisins méritent attention. Une API qui va chercher une adresse fournie par le client, pour importer une image ou appeler un crochet, ouvre la porte à la falsification de requête côté serveur : il faut une liste de destinations autorisées et le blocage des réseaux internes. Et les données reçues d’une API partenaire restent des entrées non fiables : on les valide comme celles d’un utilisateur, avec un délai maximal et sans suivre aveuglément les redirections."
        }
      ]
    },
    {
      "id": "observer",
      "title": "Détecter les abus et répondre",
      "blocks": [
        {
          "t": "p",
          "text": "Une attaque contre une API ressemble à un usage normal : requêtes bien formées, jeton valide, réponses 200. La détection repose sur le comportement. Un compte qui consulte en quelques minutes des centaines d’identifiants voisins, avec une succession de 404 puis de 200, énumère. Un même jeton vu depuis deux continents en quelques secondes est probablement partagé ou volé. Une hausse des 401 sur de nombreux comptes depuis peu d’adresses signale des essais de mots de passe."
        },
        {
          "t": "code",
          "lang": "text",
          "code": "10:14:02 sub=u-77 org=alpine GET /v1/factures/5001 200 1.2kB\n10:14:02 sub=u-77 org=alpine GET /v1/factures/5002 404\n10:14:03 sub=u-77 org=alpine GET /v1/factures/5003 200 1.1kB owner=boreal\n10:14:03 sub=u-77 org=alpine GET /v1/factures/5004 200 1.3kB owner=cirrus",
          "caption": "Énumération : des objets d’autres organisations sont servis"
        },
        {
          "t": "p",
          "text": "Pour permettre cette analyse, chaque entrée de journal doit porter l’identité, l’organisation, la méthode, le modèle de route, l’identifiant de l’objet, le code de réponse, la taille et un identifiant de corrélation. Elle ne doit porter ni jeton, ni mot de passe, ni corps complet contenant des données personnelles. Journalisez aussi les refus d’autorisation : ce sont les traces les plus utiles et elles sont souvent absentes."
        },
        {
          "t": "p",
          "text": "Quand l’énumération est confirmée, on coupe l’accès du compte ou du jeton, on corrige le contrôle manquant, puis on mesure l’étendue réelle : quels objets d’autrui ont été servis avec succès, depuis quand, et à qui. Des données personnelles divulguées peuvent déclencher l’obligation de notifier une violation. Les preuves, journaux compris, se conservent avant toute purge. Enfin, on ajoute le test à deux comptes qui aurait détecté le défaut."
        }
      ]
    }
  ],
  "useCases": [
    "Avant d’ouvrir une API à un partenaire, un architecte vérifie le périmètre de chaque route, la durée des jetons et les limites par client.",
    "Un analyste SOC cherche dans les journaux de la passerelle les comptes qui consultent un nombre anormal d’identifiants distincts.",
    "Une équipe de développement ajoute à sa chaîne d’intégration un test qui rejoue chaque route avec le jeton d’une autre organisation."
  ],
  "commonMistakes": [
    "Croire qu’une action absente de l’interface graphique est inaccessible.",
    "Vérifier l’authentification sans vérifier l’appartenance de l’objet demandé.",
    "Renvoyer l’enregistrement complet et laisser l’application filtrer les champs.",
    "Lire les revendications d’un jeton sans en vérifier signature, émetteur, audience et expiration."
  ],
  "bestPractices": [
    "Tenir un inventaire des API avec un propriétaire par interface et retirer les versions mortes.",
    "Refuser par défaut et déclarer une politique d’autorisation pour chaque route.",
    "Valider entrées et sorties avec un schéma qui rejette les champs inconnus.",
    "Journaliser identité, objet et décision, sans jamais écrire les jetons."
  ],
  "keyPoints": [
    "Chaque appel doit être autorisé côté serveur : fonction, objet, puis propriété.",
    "Un identifiant imprévisible n’est pas un contrôle d’accès.",
    "Un jeton prouve ce que sa vérification établit, rien de plus.",
    "Les abus d’API se voient dans le comportement, pas dans la forme des requêtes."
  ]
},
  "practice": [
  {
    "id": "matrice",
    "kind": "guided",
    "title": "Écrire la matrice d’autorisation d’une route",
    "context": [
      {
        "t": "p",
        "text": "Une API de réservation expose `GET`, `PATCH` et `DELETE` sur `/v1/reservations/{id}`. Trois rôles existent : client, agent d’accueil d’un hôtel et administrateur de la plateforme."
      }
    ],
    "steps": [
      "Pour chaque rôle et chaque méthode, indiquer le périmètre autorisé.",
      "Indiquer les champs qu’un client peut modifier.",
      "Écrire trois tests de refus."
    ]
  },
  {
    "id": "journal",
    "kind": "analysis",
    "labId": "api-access-log-lab",
    "title": "Qualifier une énumération dans un journal",
    "context": [
      {
        "t": "p",
        "text": "Ouvrez le laboratoire associé : il fournit le journal d’une passerelle et le contrat de la route concernée."
      }
    ],
    "steps": [
      "Repérer le compte dont le comportement diffère.",
      "Compter les objets d’autrui réellement servis.",
      "Proposer le confinement puis la correction."
    ]
  },
  {
    "id": "cas",
    "kind": "case",
    "title": "Cas pratique : la promotion épuisée en trois minutes",
    "context": [
      {
        "t": "p",
        "text": "Une boutique offre cent bons de réduction. Ils sont tous réclamés en trois minutes par quatre cents comptes créés la veille. Aucune erreur technique n’apparaît."
      }
    ],
    "steps": [
      "Nommer la catégorie de défaut.",
      "Proposer trois contrôles métier.",
      "Dire comment mesurer leurs faux positifs."
    ]
  }
],
  "questions": questions,
  "resources": [
  {
    "title": "OWASP API Security Top 10 (2023)",
    "source": "OWASP",
    "url": "https://owasp.org/API-Security/editions/2023/en/0x11-t10/"
  },
  {
    "title": "RFC 8725 : bonnes pratiques pour les JWT",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc8725"
  },
  {
    "title": "RFC 6750 : jetons porteurs OAuth 2.0",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc6750"
  },
  {
    "title": "RFC 9700 : bonnes pratiques de sécurité OAuth 2.0",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc9700"
  }
]
};
