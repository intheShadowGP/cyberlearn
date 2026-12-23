import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "f-televersement-fichiers",
  "lesson": {
    "intro": "Photo de profil, justificatif, pièce jointe : beaucoup d’applications acceptent des fichiers. Chacun est une donnée choisie par un inconnu, qui sera écrite sur un disque puis relue par d’autres. Ce cours est défensif : il décrit les risques assez précisément pour s’en protéger, avec des essais à réaliser uniquement sur votre propre application.",
    "sections": [
      {
        "id": "risques",
        "title": "Ce qui peut mal tourner",
        "blocks": [
          {
            "t": "p",
            "text": "Le risque le plus grave est qu’un fichier envoyé soit **exécuté par le serveur** : si le dossier de dépôt est servi par un moteur de script, un fichier déguisé en image peut devenir une commande. Viennent ensuite le script exécuté dans le navigateur d’un autre utilisateur, l’écrasement de fichiers, la saturation du disque et la diffusion de logiciels malveillants."
          },
          {
            "t": "def",
            "term": "Racine web",
            "text": "Dossier dont le contenu est directement accessible par une adresse du site."
          },
          {
            "t": "p",
            "text": "Il y a aussi des risques plus discrets : une image contenant la position GPS de son auteur, un document dont les métadonnées révèlent un nom d’utilisateur interne, ou une archive minuscule qui se décompresse en plusieurs gigaoctets."
          }
        ]
      },
      {
        "id": "valider",
        "title": "Valider côté serveur",
        "blocks": [
          {
            "t": "p",
            "text": "Tout ce que le navigateur annonce peut être modifié : le nom, l’extension, l’en-tête `Content-Type`. Le contrôle fait dans la page est un confort, jamais une protection. Le serveur applique une **liste d’autorisation** d’extensions strictement nécessaires."
          },
          {
            "t": "def",
            "term": "Liste d’autorisation",
            "text": "Liste de ce qui est accepté ; tout le reste est refusé par défaut."
          },
          {
            "t": "p",
            "text": "Vérifiez ensuite la **signature** du contenu, les premiers octets caractéristiques d’un format, puis, pour les images, décodez-les et réenregistrez-les avec une bibliothèque tenue à jour : cela élimine les données ajoutées et les métadonnées. Aucun de ces contrôles ne suffit seul."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "extension ∈ {jpg, png}            (liste d’autorisation)\nsignature des premiers octets     (cohérente avec l’extension)\ndécodage puis réencodage          (image seulement)\ntaille ≤ 5 Mo, dimensions bornées",
            "caption": "Chaîne de contrôles pour une photo"
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Les listes d’interdiction échouent",
            "text": "Refuser quelques extensions dangereuses oublie toujours une variante, une majuscule ou un format que le serveur interprète aussi."
          }
        ]
      },
      {
        "id": "stocker",
        "title": "Nommer et stocker",
        "blocks": [
          {
            "t": "p",
            "text": "N’utilisez jamais le nom fourni pour écrire sur le disque : il peut contenir `../` et sortir du dossier prévu. Générez un **identifiant aléatoire**, conservez le nom d’origine en base comme simple libellé, et échappez-le à l’affichage."
          },
          {
            "t": "def",
            "term": "Traversée de répertoire",
            "text": "Emploi de séquences comme ../ pour atteindre un fichier hors du dossier autorisé."
          },
          {
            "t": "p",
            "text": "Stockez **hors de la racine web**, idéalement dans un service d’objets ou un serveur séparé, avec des droits qui interdisent l’exécution. L’application écrit, lit et supprime ; rien d’autre."
          }
        ]
      },
      {
        "id": "servir",
        "title": "Servir et contrôler l’accès",
        "blocks": [
          {
            "t": "p",
            "text": "Un fichier HTML ou SVG affiché sur le domaine de l’application peut exécuter du script avec les droits de l’utilisateur connecté. Servez les contenus envoyés depuis un **domaine distinct** sans cookies de session, avec `Content-Disposition: attachment` quand l’affichage n’est pas nécessaire et `X-Content-Type-Options: nosniff`."
          },
          {
            "t": "def",
            "term": "nosniff",
            "text": "Consigne au navigateur de ne pas deviner un autre type que celui annoncé."
          },
          {
            "t": "p",
            "text": "Chaque téléchargement vérifie que **cette** personne a le droit de lire **ce** fichier. Un identifiant difficile à deviner ne remplace pas le contrôle : une adresse se partage, se copie dans un journal ou un historique."
          },
          {
            "t": "example",
            "title": "La facture du voisin",
            "blocks": [
              {
                "t": "p",
                "text": "Une application sert `/factures/1042.pdf` à quiconque est connecté. Remplacer 1042 par 1041 affiche la facture d’un autre client. La correction n’est pas de rendre le numéro illisible mais de vérifier le propriétaire à chaque demande."
              }
            ]
          }
        ]
      },
      {
        "id": "limiter",
        "title": "Limites, analyse et tests",
        "blocks": [
          {
            "t": "p",
            "text": "Fixez une taille maximale par fichier, un quota par compte et un nombre de dépôts par minute. Pour les archives, limitez la taille **décompressée**, le nombre d’entrées et refusez les chemins sortant du dossier. Analysez les fichiers avec un antivirus avant de les rendre disponibles, en gardant à l’esprit qu’il ne détecte pas tout."
          },
          {
            "t": "def",
            "term": "Quarantaine",
            "text": "Zone d’attente où un fichier reste inaccessible tant que les contrôles ne sont pas terminés."
          },
          {
            "t": "p",
            "text": "Testez sur votre application : une extension refusée, une extension acceptée avec un contenu d’un autre type, un nom contenant `../`, un fichier trop grand, et le téléchargement avec un second compte. Chaque essai a un résultat attendu écrit à l’avance et rejoint les tests automatisés."
          },
          {
            "t": "p",
            "text": "Enfin, journalisez les dépôts et les refus avec le compte, la taille et l’identifiant, sans recopier le contenu. Définissez une durée de conservation et supprimez réellement les fichiers devenus inutiles, sauvegardes comprises selon votre politique."
          }
        ]
      },
      {
        "id": "concevoir",
        "title": "Décider ce qu’on accepte",
        "blocks": [
          {
            "t": "p",
            "text": "La meilleure protection commence avant le code : de quels formats a-t-on réellement besoin, qui peut envoyer, qui peut lire, combien de temps garde-t-on ? Une application qui n’a besoin que d’images n’a pas à accepter des documents bureautiques ni des archives."
          },
          {
            "t": "table",
            "caption": "Besoin et choix prudent",
            "head": [
              "Besoin",
              "Choix"
            ],
            "rows": [
              [
                "Photo de profil",
                "JPEG ou PNG, réencodés, taille réduite"
              ],
              [
                "Justificatif",
                "PDF ou image, accès restreint, téléchargement"
              ],
              [
                "Partage libre de fichiers",
                "Domaine séparé, analyse, quota strict"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Documentez ces choix. Ils permettent de justifier un refus auprès d’un utilisateur, et de revoir la liste quand un besoin change au lieu de l’élargir sans réfléchir sous la pression d’un ticket. Associez à ce document le propriétaire de la fonction et la date de la prochaine revue : une zone de dépôt oubliée reste ouverte bien après que son usage a disparu."
          }
        ]
      },
      {
        "id": "exploiter",
        "title": "Surveiller la fonction dans la durée",
        "blocks": [
          {
            "t": "p",
            "text": "Une fonction de dépôt sûre le jour de sa mise en ligne peut cesser de l’être. Une bibliothèque de traitement d’images reçoit des correctifs, une règle du serveur web change, un nouveau dossier devient public par erreur. Vérifiez régulièrement les dépendances et rejouez les tests de refus après chaque changement d’infrastructure."
          },
          {
            "t": "p",
            "text": "Regardez aussi les usages : un compte qui envoie soudain des centaines de fichiers, des refus répétés sur la même extension, un volume de téléchargement inhabituel. Ces signaux montrent un essai d’abus, ou un utilisateur qui a besoin d’aide ; dans les deux cas, quelqu’un doit les regarder."
          },
          {
            "t": "def",
            "term": "Retrait",
            "text": "Action qui rend un fichier immédiatement inaccessible en attendant une décision."
          },
          {
            "t": "p",
            "text": "Prévoyez enfin comment retirer un fichier signalé : qui décide, en combien de temps, et comment on retrouve les copies dans le cache ou le réseau de diffusion."
          }
        ]
      },
      {
        "id": "formats",
        "title": "Les formats qui trompent : images, archives, documents",
        "blocks": [
          {
            "t": "p",
            "text": "Les premiers octets d’un fichier, sa « signature », aident à reconnaître son format, mais un fichier peut respecter la signature d’une image et contenir aussi autre chose : on parle de fichier **polyglotte**. La vérification de signature écarte les erreurs grossières, elle ne prouve pas l’innocuité."
          },
          {
            "t": "p",
            "text": "Pour une image, le traitement le plus sûr consiste à la **décoder puis la réencoder** avec une bibliothèque à jour : on ne conserve que des pixels, et les métadonnées, dont la géolocalisation, disparaissent. Le décodage lui-même doit être borné, car une petite image peut annoncer des dimensions immenses et épuiser la mémoire."
          },
          {
            "t": "p",
            "text": "Une **archive** pose deux problèmes. Ses entrées portent des noms qui peuvent contenir `../` et écrire hors du répertoire prévu. Et sa taille décompressée peut être sans commune mesure avec sa taille reçue. On vérifie chaque chemin résolu, on limite le nombre d’entrées, la taille totale et la profondeur d’imbrication, et l’on interrompt dès qu’une limite est franchie."
          },
          {
            "t": "def",
            "term": "Bombe de décompression",
            "text": "fichier de petite taille conçu pour produire un volume énorme une fois décompressé."
          }
        ]
      },
      {
        "id": "architecture",
        "title": "Une architecture qui tient même si un contrôle échoue",
        "blocks": [
          {
            "t": "p",
            "text": "Aucun contrôle de contenu n’est parfait. La conception doit donc limiter les conséquences d’un fichier malveillant accepté. Le principe est de ne jamais laisser un fichier reçu devenir du code, ni côté serveur ni dans le navigateur."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Recevoir dans une zone de quarantaine, hors de la racine web et sans droit d’exécution.",
              "Analyser et transformer dans un processus isolé, sans accès au réseau interne.",
              "Publier la version transformée sous un nom généré, dans un stockage objet.",
              "Servir depuis un domaine distinct, avec des en-têtes restrictifs."
            ]
          },
          {
            "t": "code",
            "lang": "text",
            "code": "Content-Type: application/octet-stream\nContent-Disposition: attachment; filename=\"document-8f2c.pdf\"\nX-Content-Type-Options: nosniff\nContent-Security-Policy: default-src 'none'; sandbox"
          },
          {
            "t": "p",
            "text": "`nosniff` interdit au navigateur de deviner un autre type que celui annoncé, et `attachment` évite l’affichage direct. L’accès reste soumis à une vérification d’autorisation : un nom difficile à deviner ne remplace pas un contrôle. Les liens temporaires signés permettent de déléguer la diffusion au stockage sans le rendre public."
          }
        ]
      },
      {
        "id": "verifier-envoi",
        "title": "Tester la fonction comme un adversaire, sans danger",
        "blocks": [
          {
            "t": "p",
            "text": "Les essais se mènent sur un environnement de test dont vous avez la responsabilité, avec des fichiers inoffensifs qui révèlent un comportement sans causer de dommage. Le fichier de test EICAR vérifie que l’analyse antivirale est branchée sans manipuler de véritable maliciel."
          },
          {
            "t": "list",
            "items": [
              "Extension interdite, double extension et casse inhabituelle.",
              "Type annoncé différent du contenu.",
              "Nom contenant des séparateurs de chemin ou très long.",
              "Fichier dépassant la taille, et envois répétés jusqu’au quota.",
              "Accès au fichier d’un autre compte par son adresse."
            ]
          },
          {
            "t": "p",
            "text": "Chaque essai attend un refus précis et une trace dans le journal, sans révéler de détail technique à l’utilisateur. Conservez ces essais dans la suite automatisée : une évolution de bibliothèque ou de configuration peut réouvrir une faille déjà corrigée."
          }
        ]
      },
      {
        "id": "scenario-revue",
        "title": "Mise en situation : revue d’un dépôt de CV",
        "blocks": [
          {
            "t": "p",
            "text": "Une entreprise publie un formulaire qui accepte des CV. Les fichiers arrivent dans un dossier partagé que le service du recrutement ouvre depuis ses postes. Le risque principal n’est pas seulement le serveur : un document piégé vise la personne qui l’ouvre."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "N’accepter que le PDF, avec une taille maximale et une limite d’envois par adresse.",
              "Analyser chaque fichier et le convertir en une version sans contenu actif avant consultation.",
              "Stocker hors de la racine web, avec un nom généré, et noter le nom d’origine comme simple donnée.",
              "Consulter dans une visionneuse intégrée à l’application plutôt que depuis un partage.",
              "Fixer une durée de conservation, les CV étant des données personnelles."
            ]
          },
          {
            "t": "p",
            "text": "La revue se termine par le scénario d’échec : que se passe-t-il si l’analyse est indisponible ? Le fichier doit rester en quarantaine, avec un message clair au recruteur, et non être publié sans contrôle."
          },
          {"t":"p","text":"Vérifiez aussi les droits : seuls les recruteurs concernés consultent les fichiers d’une offre, et chaque consultation est journalisée. Un candidat ne doit jamais pouvoir deviner l’adresse du document d’un autre. Enfin, prévoyez la suppression effective à l’échéance, y compris dans les copies et les sauvegardes selon la politique définie, et une réponse aux demandes d’accès ou d’effacement formulées par les candidats. Ces exigences se testent comme les autres."},
          {"t":"p","text":"Consignez les décisions de la revue avec leur auteur, et la liste des risques acceptés avec une date de réexamen. Une évolution du formulaire, par exemple l’ajout d’un nouveau format, déclenche une nouvelle revue complète avant mise en ligne."},
          {"t":"p","text":"Surveillez enfin les volumes déposés et les refus : une hausse soudaine peut signaler un abus automatisé du formulaire."},
          {"t":"p","text":"Refaites la revue dès qu’un nouveau format de fichier est accepté."}
        ]
      }
    ],
    "useCases": [
      "Concevoir le dépôt de photos de profil.",
      "Auditer une fonction de pièce jointe existante sur sa propre application.",
      "Rédiger les tests de refus d’un formulaire de dépôt."
    ],
    "commonMistakes": [
      "Faire confiance à l’extension ou au Content-Type envoyés.",
      "Écrire sur le disque avec le nom d’origine.",
      "Stocker dans un dossier où le serveur exécute des scripts.",
      "Protéger un fichier par la seule obscurité de son adresse."
    ],
    "bestPractices": [
      "Liste d’autorisation, signature et réencodage.",
      "Nom aléatoire et stockage hors racine web.",
      "Domaine séparé, nosniff et contrôle d’accès.",
      "Limites de taille, quotas et quarantaine."
    ],
    "keyPoints": [
      "Tout ce que le client annonce est falsifiable.",
      "Un fichier déposé ne doit jamais s’exécuter.",
      "Le nom d’origine est un libellé, pas un chemin.",
      "Chaque lecture vérifie le droit d’accès.",
      "Aucun contrôle ne suffit seul."
    ]
  },
  "practice": [
    {
      "id": "photo",
      "kind": "guided",
      "title": "Concevoir le dépôt d’une photo",
      "context": [
        {
          "t": "p",
          "text": "Les membres d’une association ajoutent une photo à leur profil."
        }
      ],
      "steps": [
        "Listez les contrôles.",
        "Dites où et sous quel nom stocker.",
        "Dites comment servir la photo."
      ]
    },
    {
      "id": "audit",
      "kind": "analysis",
      "title": "Trouver les faiblesses",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "si content_type commence par \"image/\" :\n    écrire(\"/var/www/html/uploads/\" + nom_fourni)"
        }
      ],
      "steps": [
        "Relevez les défauts.",
        "Proposez la correction.",
        "Écrivez deux tests."
      ]
    },
      {
        "id": "labo-upload-review",
        "kind": "analysis",
        "title": "Revue d’une fonction d’envoi de photo",
        "labId": "upload-review-lab",
        "context": [
          {
            "t": "p",
            "text": "Auditez une fonction d’envoi avant sa mise en production."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et relevez chaque défaut.",
          "Proposez le nouveau pseudo-code."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "Des pièces justificatives en ligne",
        "context": [
          {
            "t": "p",
            "text": "Une application d’essai doit accepter des PDF et des images envoyés par des usagers."
          }
        ],
        "steps": [
          "Définir types, taille et noms acceptés.",
          "Choisir le lieu de stockage et le mode de distribution.",
          "Prévoir l’analyse et la suppression."
        ]
      }
  ],
  "resources": [
    {
      "title": "OWASP — aide-mémoire sur le téléversement de fichiers",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html"
    },
    {
      "title": "OWASP — aide-mémoire sur le contrôle d’accès",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    },
    {
      "title": "MDN — Content-Disposition",
      "source": "MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Disposition"
    },
    {
      "title": "CWE-434 — téléversement non restreint",
      "source": "MITRE",
      "url": "https://cwe.mitre.org/data/definitions/434.html"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
