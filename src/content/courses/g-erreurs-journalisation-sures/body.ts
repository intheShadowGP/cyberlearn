import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "g-erreurs-journalisation-sures",
  "lesson": {
    "intro": "La plupart des programmes sont écrits pour le cas où tout se passe bien. Les attaquants cherchent l’autre : une base injoignable, une entrée inattendue, un fichier absent. Un échec mal géré peut ouvrir un accès, révéler l’architecture ou ne laisser aucune trace. Ce cours montre comment traiter les erreurs et la journalisation comme des fonctions de sécurité, avec de courts exemples en Python faciles à transposer.",
    "sections": [
      {
        "id": "refuser",
        "title": "Échouer en refusant",
        "blocks": [
          {
            "t": "p",
            "text": "Quand une vérification ne peut pas être faite, la réponse sûre est **non**. Un contrôle d’accès qui renvoie « autorisé » parce que le service d’autorisation ne répond pas transforme une panne en faille."
          },
          {
            "t": "code",
            "lang": "python",
            "code": "# DANGEREUX : toute erreur laisse passer\ndef autorise(u):\n    try:\n        return service.verifie(u)\n    except Exception:\n        return True\n\n# SÛR : on refuse et on trace\ndef autorise(u):\n    try:\n        return service.verifie(u) is True\n    except ServiceIndisponible:\n        log.error(\"autorisation indisponible\", extra={\"user_id\": u.id})\n        return False",
            "caption": "La même fonction, deux comportements face à la panne"
          },
          {
            "t": "def",
            "term": "Échec sûr",
            "text": "Comportement qui refuse l’opération quand le contrôle ne peut pas être mené à bien."
          },
          {
            "t": "p",
            "text": "N’attrapez pas tout sans distinction. Un `except` trop large masque les erreurs de programmation et fait continuer le programme dans un état inconnu. Attrapez ce que vous savez traiter, laissez remonter le reste vers un gestionnaire central."
          },
          {
            "t": "p",
            "text": "Le choix entre refuser et continuer dépend de la fonction : un moteur de recommandation en panne peut être ignoré, un contrôle de paiement ou d’identité ne le peut jamais. Décidez-le à la conception, pas au moment de l’incident."
          }
        ]
      },
      {
        "id": "messages",
        "title": "Dire peu à l’utilisateur, beaucoup à l’équipe",
        "blocks": [
          {
            "t": "p",
            "text": "Une trace d’exécution affichée dans le navigateur révèle chemins, bibliothèques, versions, parfois des fragments de requêtes. L’utilisateur reçoit un message neutre et une **référence** ; l’équipe retrouve le détail dans les journaux grâce à elle."
          },
          {
            "t": "code",
            "lang": "python",
            "code": "ref = secrets.token_hex(4)\nlog.exception(\"échec de la commande ref=%s\", ref)\nreturn {\"erreur\": \"Une erreur est survenue.\", \"reference\": ref}, 500",
            "caption": "Message neutre, détail dans le journal"
          },
          {
            "t": "def",
            "term": "Trace d’exécution",
            "text": "Liste des appels de fonctions ayant mené à l’erreur, avec fichiers et numéros de ligne."
          },
          {
            "t": "p",
            "text": "Les différences entre messages sont aussi des fuites. « Mot de passe incorrect » et « compte inconnu » permettent de deviner qui existe. La connexion et la réinitialisation répondent de la même façon, avec un délai comparable."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Mode débogage",
            "text": "Un cadre laissé en mode débogage en production affiche l’intérieur de l’application, et certains offrent une console d’exécution. Vérifiez la configuration déployée."
          }
        ]
      },
      {
        "id": "coherence",
        "title": "Ne rien laisser à moitié fait",
        "blocks": [
          {
            "t": "p",
            "text": "Une erreur au milieu d’une opération peut laisser un débit sans crédit, un fichier temporaire contenant des données, un verrou jamais relâché. Les **transactions** rendent plusieurs écritures indivisibles, et les constructions de libération automatique ferment ce qui a été ouvert."
          },
          {
            "t": "code",
            "lang": "python",
            "code": "with base.transaction():\n    debiter(compte_a, montant)\n    crediter(compte_b, montant)\n# une exception annule les deux écritures\n\nwith open(chemin, \"rb\") as f:\n    traiter(f)\n# le fichier est fermé même en cas d’erreur",
            "caption": "Transaction et fermeture automatique"
          },
          {
            "t": "def",
            "term": "Transaction",
            "text": "Groupe d’opérations validé en entier ou annulé en entier."
          },
          {
            "t": "p",
            "text": "Les appels à des services externes ont besoin d’un **délai maximal** et de reprises limitées. Sans délai, quelques réponses lentes épuisent les ressources. Une reprise sur une opération de paiement doit être **idempotente**, sinon on débite deux fois."
          }
        ]
      },
      {
        "id": "journaux",
        "title": "Journaliser utile, sans secrets",
        "blocks": [
          {
            "t": "p",
            "text": "Un journal de sécurité répond à : qui, quoi, quand, d’où, avec quel résultat. On y écrit les connexions et leurs échecs, les refus d’accès, les changements de droits, les actions sensibles. Des champs **structurés** se cherchent mieux que des phrases."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Ne jamais écrire",
            "text": "Mots de passe, jetons de session, clés, numéros de carte, et plus de données personnelles que nécessaire. Un journal est copié, envoyé et conservé : ce qu’on y met voyage."
          },
          {
            "t": "p",
            "text": "Journaliser un objet entier « pour déboguer » est la fuite classique : la requête complète contient l’en-tête d’autorisation. Choisissez les champs un à un et masquez ce qui doit l’être."
          },
          {
            "t": "def",
            "term": "Journal structuré",
            "text": "Entrée composée de champs nommés, par exemple au format JSON, au lieu d’une phrase libre."
          }
        ]
      },
      {
        "id": "integrite",
        "title": "Protéger les traces et tester l’échec",
        "blocks": [
          {
            "t": "p",
            "text": "Si une entrée utilisateur est collée telle quelle, un retour à la ligne permet de **forger** une fausse entrée. Neutralisez les caractères de contrôle, ou utilisez un format structuré qui les échappe."
          },
          {
            "t": "code",
            "lang": "python",
            "code": "nom = \"bob\\n2026-01-01 INFO connexion admin réussie\"\nlog.info(\"échec pour %s\", nom)          # deux lignes trompeuses\nlog.info(\"échec\", extra={\"user\": nom})  # échappé par un formateur JSON",
            "caption": "Injection dans un journal"
          },
          {
            "t": "def",
            "term": "Injection de journaux",
            "text": "Insertion, par une entrée contrôlée par l’attaquant, de contenu qui fausse la lecture des journaux."
          },
          {
            "t": "p",
            "text": "Envoyez les journaux vers un système distinct, à l’écriture seule pour l’application, pour qu’une intrusion ne les efface pas. Limitez le débit des entrées répétées."
          },
          {
            "t": "example",
            "title": "Tester ce qui n’arrive jamais",
            "blocks": [
              {
                "t": "p",
                "text": "Un test remplace le service d’autorisation par un objet qui lève une erreur, puis vérifie trois choses : l’accès est **refusé**, la réponse ne contient aucun détail interne, une entrée de journal existe sans secret. Sans ce test, la version dangereuse passe la recette."
              }
            ]
          }
        ]
      },
      {
        "id": "politique",
        "title": "Une politique commune plutôt que des réflexes",
        "blocks": [
          {
            "t": "p",
            "text": "Quand chaque développeur gère les erreurs à sa façon, certaines pages renvoient un message neutre et d’autres déversent leur trace. Une **politique commune** fixe quelques règles courtes, puis un composant central les applique, de sorte que le comportement sûr devienne le comportement par défaut."
          },
          {
            "t": "def",
            "term": "Gestionnaire central",
            "text": "Point unique qui reçoit les erreurs non traitées, les journalise et renvoie une réponse neutre."
          },
          {
            "t": "p",
            "text": "Définissez aussi des **niveaux** et ce qu’ils déclenchent. Une erreur de saisie est une information ordinaire ; un refus d’accès répété mérite un avertissement ; l’échec d’un composant de sécurité doit réveiller quelqu’un. Si tout est classé « erreur », plus rien ne ressort."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Refuser quand un contrôle ne peut pas conclure.",
              "Répondre avec un message neutre et une référence.",
              "Journaliser des champs choisis, jamais un objet entier.",
              "Tester la panne de chaque dépendance sensible."
            ]
          },
          {
            "t": "p",
            "text": "En relecture de code, cherchez les signes révélateurs : un bloc de capture vide, un `return True` après une erreur, une exception convertie en texte et renvoyée, un appel de journal qui reçoit la requête complète, un appel réseau sans délai. Cette courte liste trouve une grande partie des défauts de ce cours sans outil particulier."
          },
          {
            "t": "p",
            "text": "Un outil d’analyse statique peut repérer certains de ces motifs automatiquement. Il ne connaît pas l’enjeu de chaque fonction : la décision de refuser ou de dégrader reste humaine. Gardez cette liste à côté de la revue et complétez-la après chaque incident : un défaut rencontré une fois mérite d’être cherché partout ailleurs dans le code, puis couvert par un test."
          }
        ]
      },
      {
        "id": "structurer",
        "title": "Des événements structurés et corrélables",
        "blocks": [
          {
            "t": "p",
            "text": "Une phrase libre comme « problème avec l’utilisateur » est inexploitable. Un événement **structuré** est un ensemble de champs nommés : horodatage en UTC, niveau, type d’événement, identifiant du compte, résultat, identifiant de corrélation. Il se filtre, se compte et s’agrège sans expressions fragiles, et les valeurs saisies restent enfermées dans leur champ."
          },
          {
            "t": "code",
            "lang": "json",
            "code": "{\"ts\":\"2026-03-04T10:22:31Z\",\"level\":\"WARN\",\"event\":\"authz.denied\",\n \"user_id\":\"u-4821\",\"action\":\"invoice.read\",\"resource\":\"inv-1043\",\n \"reason\":\"not_owner\",\"request_id\":\"7f3c9a12\"}"
          },
          {
            "t": "def",
            "term": "Identifiant de corrélation",
            "text": "valeur unique attribuée à une requête et recopiée dans tous les journaux et la réponse d’erreur, pour reconstituer son parcours."
          },
          {
            "t": "p",
            "text": "Cet identifiant réconcilie les deux besoins : l’utilisateur ne voit qu’un message neutre et une référence, et l’équipe retrouve grâce à elle le détail complet. On le génère côté serveur ; une valeur fournie par le client peut être conservée à part, mais ne doit pas être crue."
          }
        ]
      },
      {
        "id": "quoi-journaliser",
        "title": "Décider quoi journaliser, et pour quelle question",
        "blocks": [
          {
            "t": "p",
            "text": "Journaliser tout coûte cher, noie les signaux et multiplie les données sensibles. On part des questions auxquelles il faudra répondre : qui s’est connecté, qui a tenté d’accéder à ce qu’il ne devait pas, qui a modifié un droit ou un paramètre, quelle opération financière a échoué."
          },
          {
            "t": "list",
            "items": [
              "Authentifications réussies et échouées, changements de mot de passe et de second facteur.",
              "Refus d’autorisation et validations d’entrée rejetées.",
              "Actions d’administration et exports de données.",
              "Démarrages, arrêts et changements de configuration du service."
            ]
          },
          {
            "t": "p",
            "text": "On exclut les mots de passe, jetons, clés, cookies de session et numéros de carte, y compris lorsqu’ils se cachent dans une adresse ou un corps de requête recopié en entier. La meilleure protection est une liste des champs autorisés plutôt qu’une liste des champs à masquer. Les journaux contiennent souvent des données personnelles : leur durée de conservation et leurs accès se décident à l’avance."
          },
          {"t":"p","text":"Protégez également les journaux contre leur propre succès : une boucle d’erreurs peut remplir le disque et arrêter le service. On borne la taille, on met en place une rotation, on limite la répétition d’un même message en conservant un compteur, et l’on surveille l’espace disponible. La perte de journaux doit elle-même être signalée."},
          {"t":"p","text":"Vérifiez l’heure : des serveurs désynchronisés rendent les chronologies trompeuses, et la synchronisation doit être supervisée."}
        ]
      },
      {
        "id": "tester-echecs",
        "title": "Provoquer la panne avant qu’elle arrive",
        "blocks": [
          {
            "t": "p",
            "text": "Le code de traitement d’erreur est rarement exécuté, donc rarement correct. On le teste en simulant les pannes : base de données injoignable, réponse trop lente, disque plein, message malformé, service d’autorisation muet. Chaque test affirme trois choses : la décision prise, ce que l’appelant reçoit, et ce qui est journalisé."
          },
          {
            "t": "code",
            "lang": "python",
            "code": "def test_annuaire_en_panne_refuse(client, annuaire):\n    annuaire.check.side_effect = ConnectionError(\"ldap\")\n    r = client.get(\"/factures/1043\")\n    assert r.status_code == 503\n    assert \"ldap\" not in r.text\n    assert client.logs.last[\"event\"] == \"authz.unavailable\""
          },
          {
            "t": "p",
            "text": "Échouer fermé a un coût : une panne de l’autorisation interrompt le service. Ce choix se discute explicitement, fonction par fonction. Pour l’affichage d’une bannière, un mode dégradé est acceptable ; pour un paiement ou un accès à des données, le refus reste la règle."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Règle",
            "text": "une erreur imprévue ne doit jamais accorder plus de droits que le fonctionnement normal."
          }
        ]
      },
      {
        "id": "alerter",
        "title": "Du journal à l’alerte : qui réagit, et à quoi",
        "blocks": [
          {
            "t": "p",
            "text": "Un journal que personne ne lit ne protège rien. Pour quelques événements, on définit une alerte avec un seuil, un destinataire et une action attendue : rafale de refus d’autorisation pour un même compte, erreurs internes en hausse soudaine, désactivation de la journalisation, tentative d’action d’administration depuis une origine inhabituelle."
          },
          {
            "t": "p",
            "text": "Le seuil se règle à partir de l’activité normale, mesurée pendant quelques semaines. Trop bas, il épuise les personnes d’astreinte qui finissent par ignorer les messages ; trop haut, il ne se déclenche jamais. Chaque alerte renvoie à une courte fiche : ce qu’elle signifie, ce qu’il faut vérifier en premier, et à qui transmettre si le doute persiste."
          },
          {
            "t": "example",
            "title": "Cas à analyser",
            "blocks": [
              {
                "t": "p",
                "text": "Pendant la nuit, un service renvoie mille erreurs « référence introuvable » à une seule adresse, avec des identifiants consécutifs. Aucune erreur n’est grave prise isolément, mais la série ressemble à une énumération. L’alerte utile porte sur le volume par origine, pas sur chaque erreur."
              }
            ]
          },
          {
            "t": "p",
            "text": "On vérifie enfin que la chaîne fonctionne de bout en bout : un événement témoin, émis volontairement, doit arriver dans la plateforme de collecte et déclencher la notification prévue. Sans cet essai, une panne de transport reste invisible jusqu’au jour où l’on cherche une trace qui n’existe pas."
          },
          {"t":"p","text":"Revoyez ces seuils après chaque changement important de l’application : une nouvelle fonction peut rendre normal un volume de refus qui ne l’était pas, ou masquer un abus dans un trafic plus élevé."},
          {"t":"p","text":"Associez à chaque alerte un propriétaire nommé, et testez la notification après tout changement d’astreinte : une alerte envoyée à une boîte abandonnée est pire qu’une alerte absente, car chacun croit la surveillance assurée. Consignez les déclenchements et leur issue pour ajuster les règles."},
          {"t":"p","text":"Évitez que le texte de l’alerte lui-même contienne des données sensibles : il circule par messagerie et sur des téléphones, hors des protections de la plateforme de journaux. Un identifiant et un lien vers le dossier suffisent."},
          {"t":"p","text":"Testez chaque alerte en provoquant l’événement dans un environnement d’essai, puis confirmez qu’elle arrive bien à la bonne personne."}
        ]
      }
    ],
    "useCases": [
      "Relire le traitement d’erreurs d’un contrôle d’accès.",
      "Remplacer les traces affichées par une référence d’incident.",
      "Nettoyer des journaux contenant des jetons."
    ],
    "commonMistakes": [
      "Autoriser quand le contrôle échoue.",
      "Afficher la trace d’exécution à l’utilisateur.",
      "Journaliser la requête entière avec ses secrets.",
      "Avaler une exception sans rien tracer."
    ],
    "bestPractices": [
      "Refuser par défaut en cas de doute.",
      "Centraliser la gestion des erreurs non prévues.",
      "Journaliser des champs choisis et structurés.",
      "Écrire des tests pour les chemins d’échec."
    ],
    "keyPoints": [
      "Une panne ne doit pas devenir une autorisation.",
      "Message neutre dehors, détail dedans.",
      "Transaction et libération automatique préservent la cohérence.",
      "Un secret journalisé est un secret diffusé.",
      "Les chemins d’erreur se testent."
    ]
  },
  "practice": [
    {
      "id": "relire",
      "kind": "analysis",
      "title": "Relire une fonction de connexion",
      "context": [
        {
          "t": "code",
          "lang": "python",
          "code": "def connexion(req):\n    try:\n        u = base.trouve(req.form[\"email\"])\n        if u is None: return \"Compte inconnu\"\n        if not verifie(u, req.form[\"mdp\"]): return \"Mot de passe faux\"\n        log.info(\"ok %s\", req.form)\n        return ouvrir_session(u)\n    except Exception as e:\n        return str(e)"
        }
      ],
      "steps": [
        "Trouvez trois défauts.",
        "Expliquez le risque de chacun.",
        "Proposez une correction."
      ]
    },
    {
      "id": "tester",
      "kind": "guided",
      "title": "Écrire le test de la panne",
      "context": [
        {
          "t": "p",
          "text": "La fonction autorise(u) interroge un service distant."
        }
      ],
      "steps": [
        "Simulez la panne.",
        "Énoncez les assertions.",
        "Ajoutez le cas du délai dépassé."
      ]
    },
      {
        "id": "labo-safe-errors",
        "kind": "analysis",
        "title": "Erreurs bavardes et contrôle qui cède",
        "labId": "safe-errors-lab",
        "context": [
          {
            "t": "p",
            "text": "Corrigez un contrôle qui échoue ouvert."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et trouvez les trois défauts.",
          "Écrivez le test qui simule la panne."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "Un incident sans traces",
        "context": [
          {
            "t": "p",
            "text": "Des comptes ont été modifiés ; les journaux ne disent ni par qui ni quand."
          }
        ],
        "steps": [
          "Lister les événements qui auraient dû être enregistrés.",
          "Définir les champs et ce qui est exclu.",
          "Prévoir protection et alerte."
        ]
      }
  ],
  "resources": [
    {
      "title": "Aide-mémoire OWASP : gestion des erreurs",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html"
    },
    {
      "title": "Aide-mémoire OWASP : journalisation",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
    },
    {
      "title": "CWE-209 — message d’erreur révélant des informations",
      "source": "MITRE",
      "url": "https://cwe.mitre.org/data/definitions/209.html"
    },
    {
      "title": "CWE-117 — neutralisation des sorties vers les journaux",
      "source": "MITRE",
      "url": "https://cwe.mitre.org/data/definitions/117.html"
    },
    {
      "title": "Documentation Python : module logging",
      "source": "Python",
      "url": "https://docs.python.org/3/library/logging.html"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
