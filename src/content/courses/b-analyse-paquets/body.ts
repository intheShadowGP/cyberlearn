import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "b-analyse-paquets",
  "lesson": {
    "intro": "Quand deux machines ne se parlent pas, ou parlent trop, la capture de paquets montre ce qui circule réellement, sans interprétation de l’application. C’est un instrument puissant et intrusif : il faut savoir où le brancher, comment réduire le bruit, quoi conclure, et ce qu’on a le droit de regarder. Ce cours apprend à lire, pas à intercepter le trafic d’autrui.",
    "sections": [
      {
        "id": "point",
        "title": "Choisir où capturer",
        "blocks": [
          {
            "t": "p",
            "text": "Une capture ne contient que ce qui passe devant l’interface observée. Sur un réseau **commuté**, votre carte reçoit son propre trafic, la diffusion et un peu de multidiffusion, mais pas les conversations des voisins. Pour les voir, il faut un équipement qui les copie vers vous."
          },
          {
            "t": "def",
            "term": "Port miroir (SPAN)",
            "text": "Port de commutateur configuré pour recevoir une **copie** du trafic d’autres ports ou d’un VLAN. Sous forte charge, des trames peuvent être abandonnées."
          },
          {
            "t": "def",
            "term": "TAP réseau",
            "text": "Boîtier inséré sur un lien qui en duplique physiquement les signaux vers la sonde, sans configuration du commutateur."
          },
          {
            "t": "p",
            "text": "Le point choisi change la lecture : de part et d’autre d’un équipement qui traduit les adresses, la même connexion n’a pas la même source. Notez toujours **où** et **quand** la capture a été prise, avec l’heure synchronisée des machines."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Capturer des deux côtés",
            "text": "Pour savoir qui perd un paquet, capturez simultanément chez le client et chez le serveur : un paquet présent au départ et absent à l’arrivée situe la perte entre les deux."
          }
        ]
      },
      {
        "id": "filtres",
        "title": "Deux familles de filtres",
        "blocks": [
          {
            "t": "p",
            "text": "Le **filtre de capture** (syntaxe BPF, utilisée par tcpdump) décide ce qui est enregistré : ce qui est écarté est perdu. Le **filtre d’affichage** de Wireshark masque à l’écran sans rien détruire, avec une syntaxe différente fondée sur les champs des protocoles."
          },
          {
            "t": "table",
            "caption": "Le même besoin dans les deux syntaxes",
            "head": [
              "Besoin",
              "Capture (BPF)",
              "Affichage Wireshark"
            ],
            "rows": [
              [
                "Un hôte",
                "`host 10.0.0.5`",
                "`ip.addr == 10.0.0.5`"
              ],
              [
                "Un port TCP",
                "`tcp port 443`",
                "`tcp.port == 443`"
              ],
              [
                "Le DNS",
                "`port 53`",
                "`dns`"
              ],
              [
                "Exclure le SSH",
                "`not port 22`",
                "`!(tcp.port == 22)`"
              ]
            ]
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "tcpdump -D                                  # interfaces disponibles\ntcpdump -ni eth0 host 10.0.0.5 and port 443  # sans résolution de noms\ntcpdump -ni eth0 -w essai.pcap -c 1000       # 1000 paquets dans un fichier\ntcpdump -nr essai.pcap                       # relecture",
            "caption": "Commandes de base de tcpdump (droits élevés requis pour capturer)"
          },
          {
            "t": "p",
            "text": "L’option `-n` évite la résolution des noms : l’affichage est plus rapide, et la capture ne génère pas elle-même des requêtes DNS qui pollueraient ce que vous observez."
          }
        ]
      },
      {
        "id": "tcp",
        "title": "Lire une connexion TCP",
        "blocks": [
          {
            "t": "p",
            "text": "Une connexion s’ouvre par trois segments : **SYN**, **SYN-ACK**, **ACK**. Les données circulent ensuite avec des numéros de séquence et des acquittements, puis la fermeture utilise **FIN** dans chaque sens. Un **RST** coupe court."
          },
          {
            "t": "table",
            "caption": "Ce que l’on voit, ce que cela suggère",
            "head": [
              "Observation",
              "Piste à vérifier"
            ],
            "rows": [
              [
                "SYN répétés sans réponse",
                "Filtrage silencieux, hôte éteint ou route manquante"
              ],
              [
                "SYN puis RST-ACK",
                "Port fermé, ou pare-feu qui rejette activement"
              ],
              [
                "Retransmissions nombreuses",
                "Perte de paquets ou saturation sur le chemin"
              ],
              [
                "Fenêtre annoncée à zéro",
                "Le destinataire ne lit plus assez vite"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Flux (stream)",
            "text": "Ensemble des paquets d’une même conversation, identifié par les adresses et les ports des deux extrémités et le protocole."
          },
          {
            "t": "example",
            "title": "Le site qui « ne répond pas »",
            "blocks": [
              {
                "t": "code",
                "lang": "text",
                "code": "10:02:01.100 IP 10.0.0.5.51000 > 10.0.0.9.8080: Flags [S]\n10:02:02.110 IP 10.0.0.5.51000 > 10.0.0.9.8080: Flags [S]\n10:02:04.140 IP 10.0.0.5.51000 > 10.0.0.9.8080: Flags [S]"
              },
              {
                "t": "p",
                "text": "Trois SYN espacés de plus en plus, aucune réponse : le serveur ne reçoit pas, ou un filtre jette sans répondre. L’application n’est pas encore en cause : la connexion n’existe pas."
              }
            ]
          },
          {
            "t": "p",
            "text": "Dans Wireshark, « Suivre le flux TCP » reconstitue la conversation, et le menu des statistiques résume les conversations les plus volumineuses : commencez par la vue d’ensemble avant de lire paquet par paquet."
          },
          {
            "t": "p",
            "text": "Une méthode simple évite de se perdre : vérifier d’abord que les paquets partent, puis qu’une réponse revient, puis que la connexion s’établit, et seulement ensuite lire ce que l’application échange. Chaque étape franchie élimine une famille de causes et oriente vers la bonne équipe."
          },
          {
            "t": "list",
            "items": [
              "Aucun paquet émis : regarder le poste, sa route et son pare-feu local.",
              "Paquets émis, aucune réponse : regarder le chemin, le filtrage et le serveur.",
              "Connexion établie puis erreur : regarder l’application et ses journaux."
            ]
          }
        ]
      },
      {
        "id": "dnstls",
        "title": "DNS et flux chiffrés",
        "blocks": [
          {
            "t": "p",
            "text": "Le DNS classique circule en clair sur le port 53 : on y lit le nom demandé, le type d’enregistrement et la réponse. Un code **NXDOMAIN** signale un nom inexistant ; **SERVFAIL** signale que le résolveur n’a pas réussi à répondre."
          },
          {
            "t": "p",
            "text": "Avec TLS, le contenu est illisible, mais des **métadonnées** restent visibles : adresses, ports, tailles, horaires, et souvent le nom du serveur annoncé à l’ouverture (**SNI**), sauf mécanismes de chiffrement de ce champ. Les DNS chiffrés (DoH, DoT) masquent eux aussi les noms demandés."
          },
          {
            "t": "def",
            "term": "SNI",
            "text": "Indication du nom de serveur dans le premier message TLS du client, qui permet à un même serveur de présenter le bon certificat."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Des indices, pas des preuves",
            "text": "Des requêtes DNS très longues et très fréquentes vers un même domaine peuvent indiquer une exfiltration, tout comme une connexion régulière à intervalle fixe peut indiquer une balise. Des logiciels légitimes font aussi cela : corrélez avec le processus et les journaux avant de conclure."
          }
        ]
      },
      {
        "id": "cadre",
        "title": "Confidentialité, preuve et cadre légal",
        "blocks": [
          {
            "t": "callout",
            "kind": "legal",
            "title": "Capturer est un acte encadré",
            "text": "Intercepter des communications sans droit est réprimé par la loi (en France, notamment l’article 226-15 du Code pénal). Capturez uniquement sur vos systèmes ou avec une autorisation écrite précisant le périmètre, la durée et les destinataires."
          },
          {
            "t": "p",
            "text": "Une capture peut contenir des mots de passe, des jetons de session et des données personnelles. Traitez le fichier comme une donnée sensible : filtrez au plus juste, limitez l’accès, fixez une date de suppression, et n’envoyez jamais un `.pcap` à un service en ligne sans savoir ce qu’il devient."
          },
          {
            "t": "example",
            "title": "Préparer une capture de dépannage",
            "blocks": [
              {
                "t": "list",
                "ordered": true,
                "items": [
                  "Écrire la question précise à laquelle la capture doit répondre.",
                  "Obtenir l’accord du responsable et informer selon les règles internes.",
                  "Filtrer sur les seuls hôtes et ports utiles, avec une durée ou un nombre de paquets maximal.",
                  "Calculer l’empreinte du fichier si elle peut servir de preuve, puis travailler sur une copie."
                ]
              }
            ]
          },
          {
            "t": "p",
            "text": "Laissez l’analyse sur un poste à jour : les analyseurs de protocoles ont eux-mêmes connu des vulnérabilités déclenchées par des paquets malveillants. N’ouvrez pas une capture non fiable avec des droits d’administrateur."
          }
        ]
      }
    ],
    "useCases": [
      "Déterminer si une panne vient du réseau, du pare-feu ou de l’application.",
      "Vérifier qu’un flux supposé chiffré ne transporte rien en clair.",
      "Confirmer ou écarter une alerte sur une communication inhabituelle."
    ],
    "commonMistakes": [
      "Capturer sans filtre ni limite et se noyer dans des gigaoctets.",
      "Confondre la syntaxe des filtres de capture et d’affichage.",
      "Conclure à une attaque sur un seul indice.",
      "Partager une capture brute contenant des identifiants."
    ],
    "bestPractices": [
      "Formuler la question avant de lancer la capture.",
      "Noter le point de capture, l’heure et le filtre employés.",
      "Utiliser `-n` pour ne pas ajouter de trafic DNS.",
      "Supprimer les fichiers de capture dès qu’ils ne servent plus."
    ],
    "keyPoints": [
      "Sur un réseau commuté, il faut un port miroir ou un TAP pour voir le trafic des autres.",
      "Le filtre de capture détruit, le filtre d’affichage masque.",
      "SYN sans réponse et RST ne racontent pas la même panne.",
      "Le chiffrement cache le contenu, pas toutes les métadonnées.",
      "Une capture est une donnée sensible, soumise à autorisation."
    ]
  },
  "practice": [
    {
      "id": "trois-captures",
      "kind": "analysis",
      "title": "Diagnostiquer trois extraits",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "A: client > srv.22: [S]      srv > client: [R.]\nB: client > srv.443: [S]     srv > client: [S.]   client > srv: [.]   client > srv: [F.]\nC: client > 10.0.0.53.53: A? intranet.exemple.\n   10.0.0.53 > client: NXDomain"
        }
      ],
      "steps": [
        "Indiquez pour chaque extrait à quelle étape la communication s’arrête.",
        "Proposez la vérification suivante."
      ]
    },
    {
      "id": "ecrire-filtres",
      "kind": "guided",
      "title": "Écrire les bons filtres",
      "context": [
        {
          "t": "p",
          "text": "Vous devez observer les échanges web entre le poste 192.168.1.20 et le serveur 192.168.1.80, sans enregistrer le reste."
        }
      ],
      "steps": [
        "Écrivez le filtre de capture BPF.",
        "Écrivez le filtre d’affichage qui ne montre que les ouvertures de connexion.",
        "Ajoutez une limite de taille à la capture."
      ]
    },
      {
        "id": "labo-pcap-triage",
        "kind": "analysis",
        "title": "Trois pannes dans une capture",
        "labId": "pcap-triage-lab",
        "context": [
          {
            "t": "p",
            "text": "Appliquez la méthode du cours à une capture contenant plusieurs échecs simultanés."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et classez chaque flux : réussi, refusé, sans réponse ou nom inconnu.",
          "Rédigez en trois lignes la vérification suivante pour chaque échec."
        ]
      }
  ],
  "resources": [
    {
      "title": "Page de manuel de tcpdump",
      "source": "tcpdump.org",
      "url": "https://www.tcpdump.org/manpages/tcpdump.1.html"
    },
    {
      "title": "Syntaxe des filtres de capture (pcap-filter)",
      "source": "tcpdump.org",
      "url": "https://www.tcpdump.org/manpages/pcap-filter.7.html"
    },
    {
      "title": "Guide de l’utilisateur Wireshark",
      "source": "Wireshark",
      "url": "https://www.wireshark.org/docs/wsug_html_chunked/"
    },
    {
      "title": "RFC 9293 — TCP",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9293"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
