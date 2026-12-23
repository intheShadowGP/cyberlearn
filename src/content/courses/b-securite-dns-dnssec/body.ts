import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "b-securite-dns-dnssec",
  "lesson": {
    "intro": "Presque toute connexion commence par une question au DNS : quelle adresse correspond à ce nom ? Qui peut falsifier la réponse, l’observer ou prendre le contrôle du nom détient un pouvoir considérable. Ce cours distingue les menaces et les protections : authenticité des données avec DNSSEC, confidentialité du transport avec le DNS chiffré, durcissement des serveurs, protection du domaine lui-même et détection des abus.",
    "sections": [
      {
        "id": "architecture",
        "title": "Qui répond à quoi",
        "blocks": [
          {
            "t": "p",
            "text": "Un poste interroge en général un résolveur récursif, fourni par l’entreprise, le fournisseur d’accès ou un service public. Ce résolveur cherche la réponse pour lui : il interroge la racine, puis les serveurs du domaine de premier niveau, puis le serveur faisant autorité sur la zone demandée. Il conserve la réponse en cache pendant la durée annoncée, appelée TTL."
          },
          {
            "t": "def",
            "term": "Résolveur récursif",
            "text": "serveur qui effectue la recherche complète pour le compte d’un client et met les réponses en cache."
          },
          {
            "t": "def",
            "term": "Serveur faisant autorité",
            "text": "serveur qui détient les données officielles d’une zone."
          },
          {
            "t": "p",
            "text": "Les deux rôles doivent être séparés. Un serveur qui fait autorité pour vos zones et résout aussi les requêtes de tout Internet multiplie les risques : empoisonnement de son cache, charge et amplification d’attaques."
          },
          {
            "t": "table",
            "head": [
              "Menace",
              "Ce qu’elle vise",
              "Protection principale"
            ],
            "rows": [
              [
                "Réponse falsifiée ou cache empoisonné",
                "L’intégrité des données",
                "DNSSEC et résolveurs à jour"
              ],
              [
                "Observation des requêtes",
                "La confidentialité",
                "DNS chiffré"
              ],
              [
                "Prise de contrôle du domaine",
                "La gestion du nom",
                "Comptes protégés chez le bureau d’enregistrement"
              ],
              [
                "Saturation des serveurs",
                "La disponibilité",
                "Plusieurs serveurs, anycast, limitation de débit"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Le cache explique beaucoup de comportements qui déroutent au diagnostic. Après une modification, certains résolveurs gardent l’ancienne valeur jusqu’à l’expiration du TTL, tandis que d’autres voient déjà la nouvelle. Avant une migration, abaissez le TTL suffisamment tôt, puis remontez-le une fois le changement stabilisé. Pensez aussi que l’inexistence d’un nom peut elle-même être mise en cache : une requête faite trop tôt peut continuer d’échouer après la création de l’enregistrement."
          },
          {
            "t": "p",
            "text": "Pour situer une panne, interrogez séparément le résolveur habituel, un autre résolveur et directement le serveur faisant autorité. Si l’autorité répond correctement et pas le résolveur, cherchez du côté du cache, de la validation ou du filtrage. Si l’autorité elle-même répond mal, le problème est dans la zone."
          }
        ]
      },
      {
        "id": "dnssec",
        "title": "DNSSEC : signer les réponses",
        "blocks": [
          {
            "t": "p",
            "text": "DNSSEC, décrit par les RFC 4033 à 4035, ajoute des signatures aux données DNS. Un résolveur validant vérifie que la réponse provient bien de la zone et n’a pas été modifiée en route. Il ne chiffre rien : les requêtes et les réponses restent lisibles."
          },
          {
            "t": "table",
            "head": [
              "Enregistrement",
              "Rôle"
            ],
            "rows": [
              [
                "DNSKEY",
                "Clés publiques de la zone"
              ],
              [
                "RRSIG",
                "Signature d’un ensemble d’enregistrements"
              ],
              [
                "DS",
                "Empreinte de la clé de la zone enfant, publiée dans la zone parente"
              ],
              [
                "NSEC et NSEC3",
                "Preuve qu’un nom ou un type n’existe pas"
              ]
            ]
          },
          {
            "t": "p",
            "text": "La confiance remonte d’enfant en parent : le parent publie un enregistrement DS qui désigne la clé de l’enfant, et ainsi de suite jusqu’à la racine, dont la clé est l’ancre de confiance configurée dans les résolveurs. Si le DS publié ne correspond plus aux clés de la zone, les résolveurs validants refusent les réponses et le domaine devient injoignable pour eux."
          },
          {
            "t": "p",
            "text": "On utilise souvent deux clés : une clé de signature de clés (KSK), désignée par le DS, et une clé de signature de zone (ZSK), renouvelée plus souvent. Les signatures expirent : un serveur qui cesse de resigner finit par rendre la zone invalide. La surveillance des dates d’expiration est donc indispensable."
          },
          {
            "t": "p",
            "text": "La preuve d’inexistence mérite attention. Sans elle, un attaquant pourrait répondre « ce nom n’existe pas » pour un service bien réel. NSEC relie les noms existants entre eux et permet de les énumérer ; NSEC3 publie des empreintes à la place des noms, ce qui rend l’énumération moins directe sans la rendre impossible pour des noms prévisibles. Ne placez jamais d’information sensible dans un nom de machine publié."
          },
          {
            "t": "p",
            "text": "Un résolveur validant protège les clients qui lui font confiance, à condition que le lien entre eux soit lui-même sûr. Sur un réseau non maîtrisé, un intermédiaire peut fabriquer une réponse portant le drapeau de validation. C’est une raison de plus d’associer validation et transport chiffré."
          }
        ]
      },
      {
        "id": "exploiter",
        "title": "Exploiter DNSSEC sans s’exposer à la panne",
        "blocks": [
          {
            "t": "p",
            "text": "Le choix de l’algorithme évolue. Depuis la RFC 9904, la référence des exigences est le registre des algorithmes DNSSEC de l’IANA, et la RFC 9905 déconseille les signatures fondées sur SHA-1. Consultez le registre au moment du déploiement plutôt qu’un tableau recopié."
          },
          {
            "t": "p",
            "text": "Pour NSEC3, qui évite de révéler directement les noms voisins, la RFC 9276 recommande zéro itération supplémentaire et aucun sel : les itérations coûtent cher aux serveurs et aux résolveurs sans protéger réellement des noms prévisibles."
          },
          {
            "t": "p",
            "text": "Le renouvellement de la KSK implique la zone parente. Publiez la nouvelle clé, ajoutez le nouveau DS, attendez l’expiration des caches, puis retirez l’ancien. Les enregistrements CDS et CDNSKEY (RFC 7344 et 8078) permettent d’automatiser la demande auprès du parent lorsque celui-ci les prend en charge."
          },
          {
            "t": "example",
            "title": "Exemple : une panne après un changement d’hébergeur",
            "blocks": [
              {
                "t": "p",
                "text": "Un domaine signé change d’hébergeur DNS. La nouvelle zone n’est pas signée avec les mêmes clés, mais l’ancien DS reste chez le registre. Les résolveurs validants refusent toutes les réponses : le site est injoignable pour une partie des utilisateurs seulement, ce qui complique le diagnostic. La correction consiste à retirer ou remplacer le DS, puis à attendre l’expiration des caches."
              }
            ]
          },
          {
            "t": "code",
            "lang": "text",
            "code": "dig +dnssec example.com A        # demande les signatures RRSIG\ndig DS example.com               # DS publié dans la zone parente\ndig DNSKEY example.com           # clés de la zone\n# le drapeau « ad » indique que le résolveur interrogé a validé la réponse",
            "caption": "Vérifier une chaîne DNSSEC"
          },
          {
            "t": "p",
            "text": "Avant de signer une zone, décidez qui surveille et qui intervient. Définissez une alerte sur les signatures proches de l’expiration, sur la différence entre le DS publié et les clés actives, et sur les échecs de validation vus depuis un résolveur externe. Documentez la procédure de retour arrière, qui consiste généralement à retirer le DS puis à patienter avant de cesser de signer : faire l’inverse aggrave la panne."
          }
        ]
      },
      {
        "id": "chiffre",
        "title": "Chiffrer le transport : DoT, DoH et DoQ",
        "blocks": [
          {
            "t": "p",
            "text": "Sans protection, une requête DNS circule en clair sur le port 53 : toute personne placée sur le chemin peut lire les noms demandés et tenter de répondre à la place du serveur. Trois protocoles chiffrent le dialogue entre le client et le résolveur."
          },
          {
            "t": "table",
            "head": [
              "Protocole",
              "Transport",
              "Port"
            ],
            "rows": [
              [
                "DoT (RFC 7858)",
                "TLS sur TCP",
                "853"
              ],
              [
                "DoH (RFC 8484)",
                "Requêtes HTTPS",
                "443"
              ],
              [
                "DoQ (RFC 9250)",
                "QUIC",
                "853 en UDP"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Ces protocoles protègent le trajet, pas le contenu à la source : le résolveur voit toujours les noms et pourrait mentir. DNSSEC et le chiffrement sont donc complémentaires. Le premier atteste l’origine des données, le second la confidentialité et l’intégrité du lien avec votre résolveur."
          },
          {
            "t": "p",
            "text": "En entreprise, une application qui utilise son propre résolveur DoH peut contourner le filtrage et la journalisation internes. Décidez d’une politique : fournir un résolveur chiffré interne, le configurer par la gestion de parc, et encadrer les autres. Bloquer sans proposer d’alternative pousse à des contournements plus difficiles à voir."
          }
        ]
      },
      {
        "id": "durcir",
        "title": "Durcir les serveurs et le domaine",
        "blocks": [
          {
            "t": "p",
            "text": "Sur un résolveur, n’acceptez les requêtes que des réseaux que vous servez. Un résolveur ouvert à Internet peut être utilisé pour amplifier une attaque : une petite requête avec une adresse source falsifiée provoque une réponse bien plus grosse envoyée à la victime. Tenez le logiciel à jour et activez la validation DNSSEC."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "server:\n  interface: 10.0.0.53\n  access-control: 10.0.0.0/16 allow     # seuls nos réseaux\n  access-control: 0.0.0.0/0 refuse      # tout le reste est refusé\n  auto-trust-anchor-file: \"/var/lib/unbound/root.key\"   # validation DNSSEC",
            "caption": "Restreindre un résolveur (Unbound)"
          },
          {
            "t": "p",
            "text": "Sur les serveurs faisant autorité, désactivez la récursion, limitez le transfert de zone aux serveurs secondaires authentifiés (par exemple avec TSIG) et répartissez la charge sur plusieurs serveurs indépendants. Un transfert de zone ouvert offre à un attaquant la liste de vos noms."
          },
          {
            "t": "p",
            "text": "Le domaine lui-même est souvent le maillon faible. Protégez le compte chez le bureau d’enregistrement avec une authentification forte, un nombre réduit d’administrateurs et un verrouillage des transferts ; surveillez les changements de serveurs de noms et la date de renouvellement."
          },
          {
            "t": "p",
            "text": "Supprimez les enregistrements qui pointent vers des services abandonnés. Un CNAME vers une plateforme dont la ressource a été supprimée peut permettre à un tiers de la recréer et de publier du contenu sous votre nom : c’est la prise de contrôle de sous-domaine."
          },
          {
            "t": "p",
            "text": "Pensez à la limitation du débit de réponses sur les serveurs exposés, qui réduit leur utilité pour l’amplification, et vérifiez que le filtrage des adresses sources est appliqué en sortie de votre réseau, conformément aux bonnes pratiques dites BCP 38. Ces deux mesures protègent surtout les autres, et la sécurité collective du DNS en dépend."
          }
        ]
      },
      {
        "id": "detecter",
        "title": "Détecter les abus dans les journaux",
        "blocks": [
          {
            "t": "p",
            "text": "Les journaux du résolveur sont une source précieuse : ils montrent ce que les machines tentent de joindre, même lorsque le trafic est ensuite chiffré. Conservez l’adresse du client, le nom, le type, le code de réponse et l’horodatage, avec une durée de conservation justifiée, car ces données révèlent des habitudes personnelles."
          },
          {
            "t": "list",
            "ordered": false,
            "items": [
              "Beaucoup de réponses NXDOMAIN pour des noms aléatoires : possible génération algorithmique de domaines.",
              "Sous-domaines très longs et nombreux sous un même domaine : possible tunnel ou exfiltration.",
              "Requêtes TXT inhabituellement fréquentes : à rapprocher du poste et du processus.",
              "Contact répété et régulier avec un domaine récent : possible balise de commande."
            ]
          },
          {
            "t": "p",
            "text": "Aucun de ces signes ne prouve à lui seul une attaque : certains antivirus, réseaux de diffusion et applications produisent aussi des noms longs. Recoupez avec le processus émetteur et le réseau avant de conclure, et notez les exceptions légitimes avec leur justification."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "À retenir",
            "text": "DNSSEC authentifie les données, le DNS chiffré protège le trajet, le durcissement protège le service, et la surveillance révèle les abus."
          }
        ]
      },
      {
        "id": "enquete",
        "title": "Étude de cas : un poste qui parle trop au DNS",
        "blocks": [
          {
            "t": "p",
            "text": "La supervision signale qu’un poste envoie plusieurs milliers de requêtes en une heure vers des sous-domaines différents d’un domaine inconnu, avec des noms longs et illisibles. Avant d’isoler quoi que ce soit, relevez la période exacte, le domaine, les types demandés, les codes de réponse et le volume. Identifiez ensuite l’utilisateur et le rôle du poste."
          },
          {
            "t": "p",
            "text": "Cherchez le processus émetteur avec les outils de l’équipe système : un antivirus qui interroge un service de réputation ressemble parfois à un tunnel. Vérifiez la date d’enregistrement du domaine et sa réputation avec une source connue, sans y envoyer de données internes. Comparez avec les autres postes : sont-ils plusieurs à contacter ce domaine ?"
          },
          {
            "t": "p",
            "text": "Si le processus est inconnu ou le comportement inexpliqué, ouvrez un incident, préservez les journaux avant leur expiration, isolez le poste selon la procédure et bloquez le domaine sur le résolveur. Le blocage seul ne suffit pas : la cause reste sur la machine. Concluez en écrivant ce qui est prouvé, ce qui est supposé et ce qui reste à vérifier."
          }
        ]
      },
      {
        "id": "plan",
        "title": "Plan d’action pour une organisation",
        "blocks": [
          {
            "t": "p",
            "text": "Commencez par un inventaire : quels domaines possédez-vous, chez quel bureau d’enregistrement, quels serveurs font autorité, quels résolveurs servent vos postes et qui peut les modifier ? Beaucoup d’organisations découvrent à cette étape des domaines oubliés et des comptes détenus par une personne partie."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Sécuriser les comptes du bureau d’enregistrement et de l’hébergeur DNS.",
              "Fermer les résolveurs à l’extérieur et désactiver la récursion sur les serveurs d’autorité.",
              "Activer la validation DNSSEC sur les résolveurs.",
              "Signer les zones quand l’exploitation et la surveillance sont prêtes.",
              "Journaliser, analyser et revoir périodiquement les enregistrements."
            ]
          },
          {
            "t": "p",
            "text": "L’ordre n’est pas arbitraire : la signature d’une zone sans surveillance peut provoquer une panne plus probable que l’attaque qu’elle prévient. Valider les réponses des autres est en revanche peu risqué et profite immédiatement à vos utilisateurs."
          },
          {
            "t": "p",
            "text": "Prévoyez enfin la continuité : que se passe-t-il si votre hébergeur DNS est indisponible ? Deux fournisseurs ou des serveurs répartis réduisent ce risque, à condition que les données restent synchronisées et, pour une zone signée, que la signature soit compatible entre eux."
          }
        ]
      }
    ],
    "useCases": [
      "Protéger les noms d’une entreprise et ses utilisateurs contre la falsification.",
      "Diagnostiquer une zone devenue injoignable après un changement de clés.",
      "Enquêter sur une communication suspecte à partir des journaux DNS."
    ],
    "commonMistakes": [
      "Croire que DNSSEC chiffre les requêtes.",
      "Laisser un résolveur ouvert à tout Internet.",
      "Changer d’hébergeur DNS en oubliant l’enregistrement DS."
    ],
    "bestPractices": [
      "Surveiller l’expiration des signatures et la concordance du DS.",
      "Protéger fortement le compte du bureau d’enregistrement.",
      "Retirer les enregistrements qui pointent vers des ressources supprimées."
    ],
    "keyPoints": [
      "DNSSEC assure l’authenticité, pas la confidentialité.",
      "DoT, DoH et DoQ chiffrent le lien avec le résolveur.",
      "Le DS dans la zone parente relie la chaîne de confiance."
    ]
  },
  "practice": [
    {
      "id": "diagnostic",
      "kind": "guided",
      "title": "Diagnostiquer une zone invalide",
      "context": [
        {
          "t": "p",
          "text": "Depuis ce matin, certains utilisateurs ne joignent plus `exemple.com`. Avec un résolveur validant, `dig exemple.com` retourne SERVFAIL ; avec `dig +cd exemple.com`, qui désactive la validation, la réponse arrive."
        }
      ],
      "steps": [
        "Dire ce que la différence entre les deux commandes suggère.",
        "Lister les vérifications à faire sur la chaîne.",
        "Proposer une correction et ses délais."
      ]
    },
    {
      "id": "capture",
      "kind": "analysis",
      "title": "Qualifier un échec de nom dans une capture",
      "context": [
        {
          "t": "p",
          "text": "Un poste « n’a plus accès à rien ». Utilisez le laboratoire d’analyse de capture pour isoler ce qui relève du DNS."
        }
      ],
      "steps": [
        "Repérer les requêtes et les codes de réponse.",
        "Distinguer un échec de nom d’un échec de connexion.",
        "Conclure avec la preuve pour chaque échec."
      ],
      "labId": "pcap-triage-lab"
    },
      {
        "id": "cas-inventaire-domaines",
        "kind": "case",
        "title": "Sécuriser des domaines oubliés",
        "context": [
          {
            "t": "p",
            "text": "Un inventaire révèle quatre domaines ; deux ne servent plus et un pointe vers un service supprimé."
          }
        ],
        "steps": [
          "Classer les risques par urgence.",
          "Décider pour chaque domaine : garder, protéger ou supprimer l’enregistrement.",
          "Désigner un responsable et une revue."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "RFC 4033 : introduction à DNSSEC",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc4033"
    },
    {
      "title": "RFC 9364 : DNSSEC (BCP)",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9364"
    },
    {
      "title": "RFC 9904 : recommandations d’algorithmes DNSSEC",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9904"
    },
    {
      "title": "RFC 9276 : paramètres NSEC3",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9276"
    },
    {
      "title": "RFC 7858 : DNS sur TLS",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc7858"
    },
    {
      "title": "RFC 8484 : DNS sur HTTPS",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc8484"
    },
    {
      "title": "RFC 9250 : DNS sur QUIC",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9250"
    }
  ]
};
