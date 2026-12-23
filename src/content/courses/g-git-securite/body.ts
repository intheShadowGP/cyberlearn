import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "g-git-securite",
  "lesson": {
    "intro": "Un dépôt de code contient bien plus que du code : des configurations, parfois des mots de passe, et toute la mémoire du projet. Celui qui peut y écrire peut, tôt ou tard, modifier ce qui tourne en production. Ce cours d’entrée explique comment Git conserve les choses, pourquoi un secret effacé ne l’est pas vraiment, et comment la revue et les règles de branche protègent le projet.",
    "sections": [
      {
        "id": "modele",
        "title": "Ce que Git enregistre",
        "blocks": [
          {
            "t": "p",
            "text": "Git conserve des **instantanés** du projet appelés commits. Chaque commit référence son ou ses parents, un auteur, une date et un message. Son identifiant est une empreinte de tout ce contenu : modifier le passé produit d’autres identifiants."
          },
          {
            "t": "def",
            "term": "Commit",
            "text": "Instantané daté et signé d’un nom, identifié par une empreinte et relié à ses parents."
          },
          {
            "t": "def",
            "term": "Branche",
            "text": "Étiquette mobile qui désigne un commit ; créer une branche ne copie pas les fichiers."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "git status                 # ce qui est modifié ou prêt à être enregistré\ngit diff --staged          # ce que contiendra le prochain commit\ngit log --oneline -n 10    # historique récent\ngit log -p -- config.yml   # évolution d’un fichier",
            "caption": "Lire avant d’écrire"
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Le nom d’auteur est déclaratif",
            "text": "Git accepte n’importe quel nom et adresse dans un commit. Seule une **signature** vérifiée, ou les journaux de la plateforme, permettent d’attribuer une modification."
          }
        ]
      },
      {
        "id": "secrets",
        "title": "Garder les secrets hors du dépôt",
        "blocks": [
          {
            "t": "p",
            "text": "Mots de passe, jetons et clés n’ont rien à faire dans le code. Le programme les lit à l’exécution depuis l’environnement ou un coffre de secrets ; le dépôt ne contient qu’un fichier d’exemple avec des valeurs factices."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "# .gitignore\n.env\n*.pem\n*.key\nsecrets/"
          },
          {
            "t": "p",
            "text": "`.gitignore` n’agit que sur les fichiers **non encore suivis**. Un fichier déjà enregistré continue de l’être, et l’ignorer n’efface rien du passé."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Secret publié : on le change",
            "text": "La première action est de **révoquer et remplacer** le secret. Réécrire l’historique vient ensuite, si cela vaut la peine : des clones, des copies et des caches peuvent exister."
          },
          {
            "t": "p",
            "text": "Des outils d’analyse de secrets repèrent les motifs de clés avant l’envoi ou côté plateforme. Ils réduisent le risque sans le supprimer : un mot de passe banal ne ressemble à aucun motif."
          },
          {
            "t": "example",
            "title": "Avant de valider",
            "blocks": [
              {
                "t": "list",
                "ordered": true,
                "items": [
                  "Relire `git diff --staged` en entier.",
                  "Ajouter les fichiers nommément plutôt que tout le dossier.",
                  "Vérifier qu’aucune donnée réelle ne figure dans les jeux de test."
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "branches",
        "title": "Protéger la branche principale",
        "blocks": [
          {
            "t": "p",
            "text": "La branche déployée ne doit pas recevoir de modification directe. Les plateformes permettent d’imposer des règles : passage par une demande de fusion, approbation par une autre personne, tests réussis, interdiction de réécrire l’historique."
          },
          {
            "t": "table",
            "caption": "Règle et risque couvert",
            "head": [
              "Règle",
              "Ce qu’elle évite"
            ],
            "rows": [
              [
                "Approbation obligatoire",
                "Une modification vue par son seul auteur"
              ],
              [
                "Contrôles automatiques réussis",
                "La fusion d’un code qui casse les tests"
              ],
              [
                "Pas de poussée forcée",
                "La disparition silencieuse de commits"
              ],
              [
                "Nouvelle revue après changement",
                "Un ajout glissé après l’approbation"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Poussée forcée",
            "text": "Envoi qui remplace l’historique distant au lieu de le compléter ; il peut faire disparaître le travail d’autrui."
          },
          {
            "t": "p",
            "text": "Une règle qu’un administrateur contourne sans trace perd son intérêt. Limitez les exceptions et conservez-en la preuve."
          }
        ]
      },
      {
        "id": "revue",
        "title": "La revue de code comme contrôle",
        "blocks": [
          {
            "t": "p",
            "text": "Relire, ce n’est pas seulement chercher des fautes de style. On se demande d’où viennent les données, où elles vont, qui a le droit de faire l’action et ce qui se passe en cas d’erreur."
          },
          {
            "t": "list",
            "items": [
              "Entrées externes validées avant usage.",
              "Contrôle d’autorisation présent sur chaque action sensible.",
              "Requêtes et commandes construites sans concaténation de texte.",
              "Erreurs et journaux qui n’exposent ni secrets ni données personnelles.",
              "Nouvelles dépendances justifiées et vérifiées."
            ]
          },
          {
            "t": "p",
            "text": "De petites demandes de fusion se relisent bien ; des milliers de lignes s’approuvent sans lecture. Surveillez aussi les fichiers qui **exécutent** quelque chose : scripts de construction, définitions de pipeline, fichiers de verrouillage."
          },
          {
            "t": "example",
            "title": "Commentaire de revue utile",
            "blocks": [
              {
                "t": "p",
                "text": "« Ici l’identifiant vient de l’URL et la requête ne vérifie pas le propriétaire : un utilisateur peut lire la facture d’un autre. Proposition : filtrer aussi sur le compte connecté, et ajouter un test de refus. »"
              }
            ]
          }
        ]
      },
      {
        "id": "acces",
        "title": "Comptes et automatisations",
        "blocks": [
          {
            "t": "p",
            "text": "Chaque personne a son compte, protégé par une authentification à plusieurs facteurs. Les droits d’écriture se limitent à qui en a besoin, et se retirent au départ. Les jetons et clés d’accès reçoivent un périmètre étroit et une date d’expiration."
          },
          {
            "t": "def",
            "term": "Intégration continue (CI)",
            "text": "Automatisation qui construit et teste le code à chaque changement ; elle exécute ce que le dépôt lui demande."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Code non fiable dans la CI",
            "text": "Une contribution extérieure peut modifier les scripts exécutés. Ne donnez pas les secrets de déploiement aux exécutions déclenchées par du code non relu."
          },
          {
            "t": "p",
            "text": "Épinglez les actions et images tierces à une version précise : une étiquette mobile peut être redirigée vers un autre contenu sans que votre dépôt change."
          }
        ]
      },
      {
        "id": "collaborer",
        "title": "Travailler à plusieurs sans perdre ni mélanger",
        "blocks": [
          {
            "t": "p",
            "text": "Le travail se fait sur une **branche courte** par sujet : elle part de la branche principale à jour, contient un changement cohérent, puis disparaît après fusion. Plus une branche vit longtemps, plus elle diverge, et plus la résolution des conflits devient un endroit où des erreurs passent sans relecture."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "git switch -c correctif-facture      # nouvelle branche\ngit add app/factures.py tests/test_factures.py\ngit commit -m \"Vérifie le propriétaire de la facture\"\ngit push -u origin correctif-facture"
          },
          {
            "t": "p",
            "text": "Un bon message dit **pourquoi** le changement existe, pas seulement ce qu’il modifie. Six mois plus tard, c’est lui qui permet de comprendre si une ligne étrange est un oubli ou une protection volontaire."
          },
          {
            "t": "def",
            "term": "Conflit de fusion",
            "text": "Situation où deux branches ont modifié les mêmes lignes ; une personne doit choisir le résultat, qui mérite alors d’être relu comme tout autre changement."
          },
          {
            "t": "p",
            "text": "Pour annuler un changement déjà partagé, préférez `git revert`, qui crée un nouveau commit inverse : l’historique reste intact et chacun voit ce qui a été retiré et pourquoi. Réécrire l’historique se réserve aux cas exceptionnels, décidés ensemble et annoncés à tous ceux qui ont une copie du dépôt, car chacun devra ensuite repartir de la nouvelle version sans réintroduire l’ancienne par une fusion maladroite."
          }
        ]
      },
      {
        "id": "objets",
        "title": "Pourquoi l’historique n’oublie pas",
        "blocks": [
          {
            "t": "p",
            "text": "Git ne stocke pas des différences à appliquer mais des **objets** identifiés par une empreinte de leur contenu : les fichiers (blobs), les arborescences et les commits. Un commit désigne une arborescence complète et son ou ses parents. Supprimer un fichier crée un nouvel état sans lui ; les états précédents restent intacts et atteignables."
          },
          {
            "t": "def",
            "term": "Référence",
            "text": "nom lisible (branche, étiquette) qui pointe vers un commit et le rend atteignable."
          },
          {
            "t": "p",
            "text": "Même après une réécriture, les anciens objets peuvent subsister : dans le journal des références local, dans les clones des collègues, dans les bifurcations et dans les caches du serveur. C’est pourquoi un secret poussé doit être **révoqué**, et la réécriture n’est qu’un nettoyage complémentaire, coordonné avec toute l’équipe."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "git log --all --oneline -- config.env        # quels commits ont touché ce fichier ?\ngit log -S \"API_TOKEN=\" --all --oneline      # quand cette chaîne est-elle apparue ou disparue ?\ngit show 41be770:config.env                  # contenu du fichier à ce commit"
          }
        ]
      },
      {
        "id": "hooks-ci",
        "title": "Contrôles automatiques : sur le poste et sur le serveur",
        "blocks": [
          {
            "t": "p",
            "text": "Un **hook** est un script que Git lance à un moment précis. Un contrôle avant commit ou avant envoi détecte tôt un secret ou un fichier interdit, mais il s’exécute sur le poste : il n’est pas installé automatiquement par un clonage et peut être contourné. Il rend service au développeur, il ne constitue pas une barrière."
          },
          {
            "t": "p",
            "text": "La barrière se place sur le serveur : règles de protection de branche, vérifications obligatoires avant fusion, refus des secrets reconnus à l’envoi. Attention aux chaînes d’intégration déclenchées par une contribution extérieure : le code proposé y est exécuté. Ces exécutions ne doivent disposer ni des secrets de production ni d’un droit d’écriture sur le dépôt."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Dépendre d’une action tierce",
            "text": "une étiquette comme `v4` peut être déplacée par son auteur. Désigner une action par l’empreinte complète d’un commit fige le code exécuté, au prix d’une mise à jour à suivre."
          }
        ]
      },
      {
        "id": "identite-signature",
        "title": "Qui a vraiment écrit ce commit ?",
        "blocks": [
          {
            "t": "p",
            "text": "Le nom et l’adresse inscrits dans un commit sont déclaratifs : n’importe qui peut les choisir dans sa configuration. Ils ne prouvent rien. La **signature** d’un commit ou d’une étiquette, avec une clé GPG, SSH ou un certificat, permet de vérifier que le détenteur d’une clé connue a produit cet objet."
          },
          {
            "t": "p",
            "text": "La signature atteste l’origine, pas la qualité : un commit signé peut introduire une faille, et un poste compromis signe au nom de son propriétaire. Elle se combine donc avec la revue, l’authentification forte des comptes et la limitation des droits. Exiger des signatures suppose aussi de gérer les clés perdues et les départs."
          },
          {
            "t": "example",
            "title": "Cas pratique",
            "blocks": [
              {
                "t": "p",
                "text": "Un commit attribué à une collègue en congé apparaît sur une branche de travail. Sans signature, l’auteur affiché ne permet pas de conclure. On consulte le journal d’audit de la plateforme, qui indique quel compte a réellement envoyé le commit, depuis où et avec quel jeton, puis on révoque ce jeton si l’envoi n’est pas expliqué."
              }
            ]
          },
          {"t":"p","text":"Protégez la clé de signature par une phrase secrète ou un module matériel, et publiez la clé publique par un canal que les vérificateurs connaissent. Une signature vérifiée avec une clé dont on ignore le propriétaire n’apporte aucune assurance réelle."},
          {"t":"p","text":"La plateforme peut aussi afficher un statut « vérifié » ; assurez-vous de comprendre ce qu’il atteste exactement et avec quelle clé."}
        ]
      },
      {
        "id": "depot-compromis",
        "title": "Mise en situation : un compte contributeur est compromis",
        "blocks": [
          {
            "t": "p",
            "text": "Une notification signale une connexion inhabituelle sur le compte d’un développeur, suivie d’une modification du fichier de construction. La priorité est de couper l’accès avant de comprendre : suspendre le compte, révoquer ses jetons, ses clés SSH et ses sessions, puis geler les publications automatiques."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Lister dans le journal d’audit tous les envois, fusions et changements de réglage de ce compte.",
              "Comparer chaque modification avec la demande qui la justifie.",
              "Vérifier les fichiers de chaîne d’intégration, les dépendances ajoutées et les règles de protection.",
              "Renouveler les secrets auxquels les exécutions concernées avaient accès.",
              "Reconstruire et republier à partir d’une version vérifiée."
            ]
          },
          {
            "t": "p",
            "text": "Le cas montre pourquoi la revue obligatoire et la protection de la branche comptent : si un seul compte pouvait modifier la chaîne et publier sans second regard, il faudrait douter de tout ce qui a été produit depuis la compromission."
          },
          {"t":"p","text":"Le retour d’expérience porte sur la cause : mot de passe réutilisé, jeton sans expiration, poste infecté ? Les mesures qui suivent visent cette cause, par exemple une authentification résistante à l’hameçonnage, des jetons de courte durée limités à un seul dépôt, et une publication qui exige l’approbation d’une seconde personne."},
          {"t":"p","text":"Informez enfin les utilisateurs de vos publications si une version a pu être altérée, avec les versions concernées, l’empreinte de la version saine et la marche à suivre. Un silence prolongé aggrave la perte de confiance et expose ceux qui ont installé la version douteuse."},
          {"t":"p","text":"Datez chaque action prise et conservez les journaux de la plateforme avant leur expiration, car leur durée de conservation est limitée et ils fondent toute l’analyse ultérieure. Désignez une personne pour les exporter dès les premières minutes."},
          {"t":"p","text":"Vérifiez ensuite que personne n’a recréé une branche contenant l’ancien secret depuis une copie locale."}
        ]
      }
    ],
    "useCases": [
      "Démarrer un projet avec un fichier d’exemple de configuration et des règles de branche.",
      "Réagir à un jeton d’accès publié par erreur.",
      "Relire une demande de fusion qui ajoute une route et une dépendance."
    ],
    "commonMistakes": [
      "Croire qu’un nouveau commit qui supprime un secret le fait disparaître.",
      "Tout ajouter d’un coup sans relire ce qui part.",
      "Approuver une très grosse modification sans la lire.",
      "Partager un même jeton entre plusieurs personnes et machines."
    ],
    "bestPractices": [
      "Relire `git diff --staged` avant chaque commit.",
      "Imposer revue et tests sur la branche principale.",
      "Révoquer d’abord tout secret exposé.",
      "Donner aux automatisations le minimum de droits."
    ],
    "keyPoints": [
      "L’historique conserve ce qui a été enregistré.",
      "`.gitignore` n’efface pas ce qui est déjà suivi.",
      "Le nom d’auteur d’un commit ne prouve pas son origine.",
      "La revue vérifie données, autorisations et erreurs.",
      "La CI exécute du code : protégez ses secrets."
    ]
  },
  "practice": [
    {
      "id": "relire-diff",
      "kind": "analysis",
      "title": "Relire un changement",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "+ API_TOKEN = \"tk_live_EXEMPLE_1234\"\n+ def facture(id):\n+     return db.execute(\"SELECT * FROM factures WHERE id=\" + id)"
        }
      ],
      "steps": [
        "Relevez les problèmes de sécurité.",
        "Classez-les par urgence.",
        "Rédigez le commentaire de revue."
      ]
    },
    {
      "id": "regles-branche",
      "kind": "case",
      "title": "Définir les règles d’un petit projet",
      "context": [
        {
          "t": "p",
          "text": "Trois personnes développent un site. La branche principale est déployée automatiquement."
        }
      ],
      "steps": [
        "Proposez les règles de branche.",
        "Indiquez qui détient les secrets de déploiement.",
        "Prévoyez la procédure d’urgence."
      ]
    },
      {
        "id": "labo-git-leak",
        "kind": "analysis",
        "title": "Un secret dans l’historique Git",
        "labId": "git-leak-lab",
        "context": [
          {
            "t": "p",
            "text": "Traitez une fuite de secret de bout en bout."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et retrouvez l’exposition.",
          "Rédigez la liste ordonnée des actions."
        ]
      }
  ],
  "resources": [
    {
      "title": "Pro Git, le livre officiel",
      "source": "git-scm.com",
      "url": "https://git-scm.com/book/en/v2"
    },
    {
      "title": "Documentation de gitignore",
      "source": "git-scm.com",
      "url": "https://git-scm.com/docs/gitignore"
    },
    {
      "title": "Branches protégées (documentation GitHub)",
      "source": "GitHub",
      "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
    },
    {
      "title": "Aide-mémoire OWASP : gestion des secrets",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
