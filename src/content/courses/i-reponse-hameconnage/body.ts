import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "i-reponse-hameconnage",
  "lesson": {
    "intro": "L’hameçonnage reste l’une des portes d’entrée les plus fréquentes. La différence entre un incident mineur et une compromission tient souvent à quelques heures : le temps entre le premier clic et la réaction. Ce cours suit un signalement du début à la fin, avec des exemples fictifs sur des domaines réservés à la documentation.",
    "sections": [
      {
        "id": "signaler",
        "title": "Faciliter le signalement",
        "blocks": [
          {
            "t": "p",
            "text": "Une personne qui doute doit pouvoir alerter en un geste : un bouton dans la messagerie, une adresse dédiée. Elle reçoit un accusé de réception puis une réponse. Celui qui a cliqué et le dit est un **allié** : le blâmer, c’est garantir que le suivant se taira."
          },
          {
            "t": "p",
            "text": "Demandez simplement ce qui s’est passé : le message a-t-il été ouvert, un lien suivi, un mot de passe saisi, une pièce jointe exécutée, depuis quel appareil et à quelle heure. Ces réponses fixent l’urgence."
          },
          {
            "t": "def",
            "term": "Hameçonnage",
            "text": "Message trompeur qui cherche à obtenir des identifiants, de l’argent ou l’exécution d’un programme."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Obtenir l’original",
            "text": "Une capture d’écran ne suffit pas. Le message transmis **en pièce jointe** conserve les en-têtes nécessaires à l’analyse."
          }
        ]
      },
      {
        "id": "examiner",
        "title": "Examiner sans se piéger",
        "blocks": [
          {
            "t": "p",
            "text": "On n’ouvre pas un lien suspect sur son poste et on n’exécute pas une pièce jointe. L’analyse se fait dans un environnement isolé, ou avec des outils qui n’interagissent pas avec la cible. Un lien peut contenir un identifiant propre au destinataire : le visiter confirme à l’attaquant que l’adresse est lue."
          },
          {
            "t": "def",
            "term": "Neutralisation d’un lien",
            "text": "Écriture modifiée, comme `hxxps://exemple[.]invalid`, qui empêche tout clic accidentel dans un rapport."
          },
          {
            "t": "list",
            "items": [
              "Le nom affiché de l’expéditeur se choisit librement : regardez l’adresse réelle.",
              "Le texte d’un lien peut différer de sa destination.",
              "Un domaine proche du vôtre, avec une lettre changée, est un signe fort.",
              "L’urgence, le secret et l’inhabituel sont des leviers, pas des preuves."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Services d’analyse en ligne",
            "text": "Envoyer un document à un service public peut le rendre consultable par d’autres. Ne soumettez pas de fichier contenant des données de l’organisation sans accord."
          }
        ]
      },
      {
        "id": "entetes",
        "title": "Lire les en-têtes",
        "blocks": [
          {
            "t": "p",
            "text": "Les en-têtes racontent le trajet du message. `From` est ce qui s’affiche ; `Reply-To` où partira la réponse ; les lignes `Received` retracent les relais, à lire de bas en haut ; `Authentication-Results` indique les vérifications faites par le serveur destinataire."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "From: \"Service Paie\" <paie@exemple-entreprise.invalid>\nReply-To: rh.urgent@courriel.invalid\nAuthentication-Results: mx.example.org;\n  spf=pass smtp.mailfrom=envoi.invalid;\n  dkim=none; dmarc=fail header.from=exemple-entreprise.invalid",
            "caption": "Extrait fictif : l’adresse affichée n’est pas confirmée"
          },
          {
            "t": "def",
            "term": "DMARC",
            "text": "Contrôle qui exige que SPF ou DKIM réussisse avec un domaine aligné sur celui affiché dans `From`."
          },
          {
            "t": "p",
            "text": "Un résultat `pass` prouve qu’un domaine a envoyé ou signé, pas que le message est honnête : un attaquant authentifie très bien son propre domaine, et un compte légitime compromis passe tous les contrôles."
          }
        ]
      },
      {
        "id": "etendue",
        "title": "Mesurer qui est touché",
        "blocks": [
          {
            "t": "p",
            "text": "Le signalement vient d’une personne, la campagne en vise souvent beaucoup. Recherchez dans les journaux de messagerie le même expéditeur, objet, lien ou pièce jointe. Puis dans les journaux du proxy et du DNS qui a visité le domaine, et dans l’annuaire les connexions suivantes."
          },
          {
            "t": "table",
            "caption": "Situation et urgence",
            "head": [
              "Ce qui s’est passé",
              "Urgence"
            ],
            "rows": [
              [
                "Message reçu, rien fait",
                "Retirer le message"
              ],
              [
                "Lien suivi, rien saisi",
                "Vérifier le poste"
              ],
              [
                "Identifiants saisis",
                "Immédiate"
              ],
              [
                "Fichier exécuté",
                "Immédiate, isoler"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Indicateur de compromission",
            "text": "Élément observable, comme un domaine, une adresse ou une empreinte de fichier, qui permet de chercher la même menace ailleurs."
          }
        ]
      },
      {
        "id": "contenir",
        "title": "Contenir et remédier",
        "blocks": [
          {
            "t": "p",
            "text": "Retirez le message de toutes les boîtes, bloquez le domaine et l’expéditeur. Si des identifiants ont été saisis : **réinitialiser le mot de passe**, fermer les sessions ouvertes, révoquer les jetons, contrôler les méthodes d’authentification ajoutées et les règles de boîte de réception."
          },
          {
            "t": "p",
            "text": "Changer le mot de passe seul ne ferme pas une session déjà ouverte, et une règle de transfert discrète continue d’envoyer le courrier à l’attaquant. Ce sont les oublis les plus coûteux."
          },
          {
            "t": "example",
            "title": "Un virement demandé par courriel",
            "blocks": [
              {
                "t": "p",
                "text": "Un comptable reçoit d’un « dirigeant » une demande de virement urgent. Il vérifie par un **canal déjà connu**, un numéro de l’annuaire et non celui du message. La fraude est évitée ; le signalement permet d’avertir les autres cibles."
              }
            ]
          },
          {
            "t": "p",
            "text": "Clôturez en informant la personne qui a signalé, en consignant la chronologie et les indicateurs, et en corrigeant ce qui a laissé passer le message. Si des données personnelles sont concernées, prévenez les responsables : des obligations de notification peuvent s’appliquer."
          }
        ]
      },
      {
        "id": "preparer",
        "title": "Se préparer avant le prochain",
        "blocks": [
          {
            "t": "p",
            "text": "Une **fiche réflexe** écrite à froid évite d’improviser. Elle dit qui trie les signalements, qui peut retirer un message ou réinitialiser un compte, comment joindre ces personnes le soir, et dans quel ordre agir selon ce que la victime a fait."
          },
          {
            "t": "p",
            "text": "La prévention complète la réponse : authentification résistante à l’hameçonnage pour les comptes sensibles, filtrage de la messagerie, alertes sur les nouvelles règles de transfert, double validation des paiements. Une sensibilisation courte et régulière, centrée sur le signalement, vaut mieux qu’un piège destiné à humilier."
          },
          {
            "t": "p",
            "text": "Suivez deux mesures simples : le délai entre la réception et le premier signalement, et celui entre ce signalement et le confinement."
          }
        ]
      },
      {
        "id": "variantes",
        "title": "Au-delà du courriel",
        "blocks": [
          {
            "t": "p",
            "text": "Le même piège emprunte d’autres voies : SMS annonçant un colis, appel d’un faux service informatique, code QR collé sur une affiche, invitation de calendrier ou message dans la messagerie d’équipe. Le code QR mérite attention : il fait sortir la personne de son poste protégé vers un téléphone souvent moins surveillé."
          },
          {
            "t": "p",
            "text": "La démarche reste identique : recueillir les faits, ne pas interagir avec la cible, chercher qui d’autre a été visé, couper les accès obtenus. Prévoyez donc que le canal de signalement accepte aussi ces formes, avec une photo de l’affiche ou le numéro appelant."
          },
          {
            "t": "def",
            "term": "Fatigue des notifications",
            "text": "Envoi répété de demandes d’approbation jusqu’à ce que la personne en valide une par lassitude."
          },
          {
            "t": "p",
            "text": "Une approbation inattendue se refuse et se signale : elle indique souvent que le mot de passe est déjà connu de quelqu’un d’autre."
          }
        ]
      },
      {
        "id": "authentification-mail",
        "title": "SPF, DKIM, DMARC : ce que chacun prouve",
        "blocks": [
          {
            "t": "p",
            "text": "Le courrier électronique n’authentifie pas son expéditeur par défaut. Trois mécanismes publiés dans le DNS réduisent l’usurpation d’un domaine. **SPF** liste les serveurs autorisés à émettre pour le domaine d’enveloppe. **DKIM** fait signer le message par le domaine signataire, et la signature permet de détecter une modification des parties signées. **DMARC** exige que l’un des deux réussisse avec un domaine **aligné** sur l’adresse affichée, et indique que faire sinon."
          },
          {
            "t": "def",
            "term": "Alignement",
            "text": "concordance entre le domaine validé par SPF ou DKIM et celui de l’en-tête From que lit l’utilisateur."
          },
          {
            "t": "p",
            "text": "Aucun de ces contrôles ne dit que le message est bienveillant. Un domaine ressemblant, enregistré par l’attaquant, peut réussir les trois. Un compte légitime compromis envoie lui aussi des messages parfaitement authentifiés. Un transfert ou une liste de diffusion peut au contraire faire échouer SPF sur un message honnête."
          },
          {
            "t": "p",
            "text": "La politique DMARC se déploie progressivement : `p=none` pour recevoir des rapports et recenser les émetteurs légitimes, puis `quarantine`, puis `reject` lorsque les rapports ne montrent plus d’envois oubliés."
          }
        ]
      },
      {
        "id": "compte-compromis",
        "title": "Quand quelqu’un a cliqué ou saisi son mot de passe",
        "blocks": [
          {
            "t": "p",
            "text": "La première chose à obtenir est un récit sans reproche : qu’a-t-on ouvert, saisi, validé, et à quelle heure. La suite dépend de la réponse. Un mot de passe saisi sur une fausse page impose de le changer, mais cela ne suffit pas toujours : un jeton de session volé reste valable tant qu’il n’est pas révoqué."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Révoquer les sessions et les jetons du compte.",
              "Réinitialiser le mot de passe et vérifier les méthodes de second facteur, dont celles récemment ajoutées.",
              "Chercher les règles de transfert ou de suppression automatique créées dans la boîte.",
              "Examiner les autorisations accordées à des applications tierces.",
              "Vérifier les messages envoyés depuis le compte et prévenir leurs destinataires."
            ]
          },
          {
            "t": "p",
            "text": "Si une pièce jointe a été exécutée, le traitement change de nature : on isole le poste et l’on engage la réponse à incident sur la machine. Si un paiement est parti, la banque doit être contactée sans attendre, car les chances de rappel diminuent avec le temps."
          }
        ]
      },
      {
        "id": "mesurer",
        "title": "Suivre ce qui améliore vraiment",
        "blocks": [
          {
            "t": "p",
            "text": "Le taux de clic d’une campagne d’exercice varie fortement avec le piège choisi ; le publier seul encourage à choisir des pièges faciles. Des indicateurs plus utiles mesurent la capacité à réagir : part des destinataires qui signalent, délai avant le premier signalement, délai entre ce signalement et le retrait du message des boîtes."
          },
          {
            "t": "p",
            "text": "Les campagnes d’entraînement s’annoncent dans leur principe, respectent les personnes et n’exploitent pas de thèmes blessants. Leur but est d’apprendre et de tester la chaîne de réponse, pas de désigner des fautifs : une personne qui craint la sanction tarde à signaler, et ce retard coûte bien plus que le clic. Les protections techniques, filtrage et authentification résistante à l’hameçonnage, restent nécessaires quel que soit le niveau de vigilance."
          }
        ]
      },
      {
        "id": "autres-canaux",
        "title": "Le même réflexe par SMS, téléphone et QR code",
        "blocks": [
          {
            "t": "p",
            "text": "L’hameçonnage ne passe pas que par la messagerie. Un SMS annonçant un colis, un appel d’un faux support, un code QR collé sur une affiche ou un message dans un outil de discussion suivent la même logique : une urgence, une autorité, une action à faire tout de suite. La défense commune est de **vérifier par un autre canal** que l’on choisit soi-même."
          },
          {
            "t": "p",
            "text": "Le signalement doit couvrir ces canaux : où envoyer une capture d’écran d’un SMS, qui prévenir après un appel suspect. Pour les demandes de paiement ou de changement de coordonnées bancaires, une règle écrite impose un rappel à un numéro déjà connu et une double validation, quelle que soit l’insistance du demandeur, y compris s’il se présente comme un dirigeant et imite sa voix."
          },
          {"t":"p","text":"Intégrez ces situations aux exercices et aux fiches de réflexes. Après un appel suspect, on note le numéro affiché, qui peut être falsifié, l’heure, ce qui a été demandé et ce qui a été communiqué. Si un accès à distance a été accordé au faux technicien, le poste doit être traité comme compromis : déconnexion, analyse, puis changement des mots de passe depuis un autre appareil."},
          {"t":"p","text":"Rappelez aussi qu’aucun service légitime ne demande par téléphone un code de validation reçu sur le téléphone de l’utilisateur. Ce seul repère déjoue de nombreuses tentatives. Affichez le numéro interne à appeler près des postes, et vérifiez que quelqu’un répond réellement en dehors des heures de bureau, car les attaquants choisissent ces moments."},
          {"t":"p","text":"Révisez ces consignes chaque année, car les procédés évoluent vite, notamment avec l’imitation de voix et les messages rédigés automatiquement, sans les fautes qui servaient autrefois d’indice."},
          {"t":"p","text":"Affichez le contact de signalement à un endroit visible."}
        ]
      }
    ],
    "useCases": [
      "Traiter un signalement de faux message de la paie.",
      "Retrouver tous les destinataires d’une campagne.",
      "Sécuriser un compte après la saisie d’identifiants."
    ],
    "commonMistakes": [
      "Cliquer sur le lien pour voir ce qu’il fait.",
      "Blâmer la personne qui a cliqué.",
      "Changer le mot de passe sans fermer les sessions ni vérifier les règles de boîte.",
      "Traiter le seul message signalé sans chercher les autres."
    ],
    "bestPractices": [
      "Offrir un moyen de signalement simple et répondre.",
      "Analyser dans un environnement isolé.",
      "Agir selon ce que la personne a fait.",
      "Vérifier les demandes sensibles par un canal connu."
    ],
    "keyPoints": [
      "Un signalement rapide réduit les dégâts.",
      "Un contrôle réussi ne prouve pas l’honnêteté.",
      "Chercher l’ensemble de la campagne.",
      "Sessions, jetons et règles de boîte font partie du nettoyage.",
      "La prévention et la fiche réflexe se préparent avant."
    ]
  },
  "practice": [
    {
      "id": "entetes",
      "kind": "analysis",
      "title": "Lire un message suspect",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "From: \"Direction\" <direction@entreprise.invalid>\nReply-To: direction.privee@courriel.invalid\nAuthentication-Results: spf=fail; dkim=none; dmarc=fail\nSubject: Virement confidentiel avant midi"
        }
      ],
      "steps": [
        "Relevez les signes d’alerte.",
        "Dites ce que les en-têtes prouvent ou non.",
        "Proposez la réponse."
      ]
    },
    {
      "id": "identifiants",
      "kind": "scenario",
      "title": "Des identifiants ont été saisis",
      "context": [
        {
          "t": "p",
          "text": "Une salariée dit avoir saisi son mot de passe sur une fausse page il y a vingt minutes."
        }
      ],
      "steps": [
        "Listez les actions dans l’ordre.",
        "Indiquez quoi vérifier sur le compte.",
        "Cherchez l’étendue."
      ]
    },
      {
        "id": "labo-mail-headers",
        "kind": "analysis",
        "title": "Un signalement : lire les en-têtes",
        "labId": "mail-headers-lab",
        "context": [
          {
            "t": "p",
            "text": "Menez la qualification complète d’un signalement, des en-têtes à la portée."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et notez les indices de chaque en-tête.",
          "Rédigez le message à envoyer aux destinataires."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "Un collaborateur a saisi son mot de passe",
        "context": [
          {
            "t": "p",
            "text": "Une personne signale avoir saisi ses identifiants sur une page reçue par courriel une heure plus tôt."
          }
        ],
        "steps": [
          "Contenir le compte.",
          "Chercher les effets : règles, envois, connexions.",
          "Informer sans blâmer."
        ]
      }
  ],
  "resources": [
    {
      "title": "RFC 9989 — DMARC",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9989"
    },
    {
      "title": "RFC 8601 — en-tête Authentication-Results",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc8601"
    },
    {
      "title": "MITRE ATT&CK — hameçonnage (T1566)",
      "source": "MITRE",
      "url": "https://attack.mitre.org/techniques/T1566/"
    },
    {
      "title": "Cybermalveillance.gouv.fr — hameçonnage",
      "source": "GIP ACYMA",
      "url": "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
