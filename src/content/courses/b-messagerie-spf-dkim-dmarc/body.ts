import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "b-messagerie-spf-dkim-dmarc",
  "lesson": {
    "intro": "Le protocole d’envoi du courrier ne vérifie pas que l’expéditeur est bien celui qu’il affiche : n’importe quel serveur peut écrire l’adresse qu’il veut. Trois mécanismes publiés dans le DNS réduisent ce risque pour votre domaine. SPF liste les serveurs autorisés, DKIM signe les messages, DMARC relie les deux à l’adresse que le lecteur voit et demande aux destinataires quoi faire en cas d’échec.",
    "sections": [
      {
        "id": "adresses",
        "title": "Deux expéditeurs dans un même message",
        "blocks": [
          {
            "t": "p",
            "text": "Un courriel transporte au moins deux adresses d’expéditeur. L’adresse d’enveloppe, donnée par la commande MAIL FROM, sert à renvoyer les avis de non-remise : le lecteur ne la voit pas. L’adresse de l’en-tête From est celle affichée par le logiciel de messagerie. Elles peuvent appartenir à des domaines différents, ce qui est légitime pour un service d’envoi de masse et aussi exploité par les fraudeurs."
          },
          {
            "t": "def",
            "term": "Adresse d’enveloppe",
            "text": "adresse utilisée pendant le transport, reprise souvent dans l’en-tête Return-Path."
          },
          {
            "t": "def",
            "term": "Alignement",
            "text": "correspondance exigée par DMARC entre le domaine authentifié par SPF ou DKIM et le domaine de l’en-tête From."
          },
          {
            "t": "p",
            "text": "Sans alignement, un attaquant pourrait réussir SPF avec son propre domaine tout en affichant le vôtre. C’est pourquoi un résultat « SPF pass » seul ne dit rien de l’identité affichée : il faut toujours regarder pour quel domaine il a été obtenu."
          },
          {
            "t": "example",
            "title": "Exemple : un message trompeur",
            "blocks": [
              {
                "t": "p",
                "text": "L’enveloppe porte `bounce@envoi.exemple.net`, pour lequel SPF réussit. L’en-tête From affiche `direction@exemple.com`. Aucune signature DKIM du domaine exemple.com n’est présente. DMARC échoue : ni SPF ni DKIM ne sont alignés avec exemple.com, même si le résultat SPF brut est positif."
              }
            ]
          },
          {
            "t": "p",
            "text": "En pratique, un même envoi traverse souvent plusieurs intervenants : votre application confie le message à un prestataire, qui le remet au serveur du destinataire. Chacun peut modifier une adresse ou ajouter un en-tête. Pour comprendre un échec, reconstituez ce trajet à partir des lignes Received, lues de bas en haut, en gardant à l’esprit que seules les lignes ajoutées par des serveurs de confiance sont fiables."
          }
        ]
      },
      {
        "id": "spf",
        "title": "SPF : dire qui peut envoyer",
        "blocks": [
          {
            "t": "p",
            "text": "SPF (RFC 7208) est un enregistrement TXT publié sur le domaine utilisé dans l’enveloppe. Il commence par `v=spf1`, énumère des mécanismes comme `ip4`, `ip6`, `a`, `mx` ou `include`, puis se termine par une règle pour tout le reste. Le destinataire compare l’adresse IP du serveur émetteur à cette liste."
          },
          {
            "t": "table",
            "head": [
              "Qualificatif final",
              "Sens",
              "Usage"
            ],
            "rows": [
              [
                "-all",
                "Échec strict",
                "Domaine dont les émetteurs sont bien connus"
              ],
              [
                "~all",
                "Échec souple",
                "Phase d’observation"
              ],
              [
                "?all",
                "Neutre",
                "N’apporte aucune information"
              ],
              [
                "+all",
                "Tout est autorisé",
                "À ne jamais publier"
              ]
            ]
          },
          {
            "t": "code",
            "lang": "dns",
            "code": "exemple.com.  TXT  \"v=spf1 ip4:192.0.2.10 include:_spf.fournisseur.example -all\"\n; ip4 : notre serveur ; include : le prestataire ; -all : tout le reste échoue",
            "caption": "Enregistrement SPF commenté"
          },
          {
            "t": "p",
            "text": "Deux limites techniques font échouer des configurations qui paraissent correctes. Un domaine ne doit publier qu’un seul enregistrement SPF : deux produisent une erreur permanente. L’évaluation est aussi limitée à dix mécanismes ou modificateurs provoquant une requête DNS, inclusions imbriquées comprises ; au-delà, le résultat est une erreur. La RFC recommande par ailleurs de limiter à deux les requêtes sans réponse."
          },
          {
            "t": "p",
            "text": "SPF ne survit pas au transfert simple : le serveur qui relaie votre message n’est pas dans votre liste. Ce défaut connu explique pourquoi on ne s’appuie jamais sur SPF seul."
          },
          {
            "t": "p",
            "text": "Rédigez l’enregistrement à partir d’un inventaire et non par accumulation. Pour chaque `include`, notez le prestataire, le service concerné, la personne qui l’a demandé et la date de dernière vérification. Une entrée que personne ne sait justifier est candidate au retrait, après avoir contrôlé dans les rapports qu’aucun flux légitime ne l’utilise."
          },
          {
            "t": "p",
            "text": "Les mécanismes `a` et `mx` sont pratiques mais consomment des requêtes et suivent les changements d’autres enregistrements : un serveur ajouté au DNS devient autorisé sans que personne n’ait relu la politique. Préférez des adresses explicites lorsque vous maîtrisez l’infrastructure."
          }
        ]
      },
      {
        "id": "dkim",
        "title": "DKIM : signer le message",
        "blocks": [
          {
            "t": "p",
            "text": "Avec DKIM (RFC 6376), le serveur émetteur calcule une signature sur certains en-têtes et sur le corps, et l’ajoute au message. La signature indique le domaine signataire (`d=`) et un sélecteur (`s=`). Le destinataire récupère la clé publique dans le DNS à l’adresse formée du sélecteur et de `_domainkey`, puis vérifie la signature."
          },
          {
            "t": "code",
            "lang": "dns",
            "code": "s2026._domainkey.exemple.com.  TXT  \"v=DKIM1; k=rsa; p=MIIBIjANBgkq...(clé publique)\"\n; s2026 : sélecteur ; permet de publier la nouvelle clé avant de retirer l'ancienne",
            "caption": "Clé publique DKIM"
          },
          {
            "t": "p",
            "text": "La RFC 8301 exige au moins 1024 bits pour une clé RSA de signature, recommande 2048 bits ou plus, et interdit d’utiliser `rsa-sha1`. Utilisez `rsa-sha256`. Une clé privée volée permet de signer des messages au nom de votre domaine : protégez-la, renouvelez-la et retirez les clés des prestataires que vous n’utilisez plus."
          },
          {
            "t": "p",
            "text": "Une signature résiste au transfert si le contenu reste intact. Une liste de diffusion qui ajoute un préfixe au sujet ou un pied de page la casse. La balise `l=`, qui ne signe qu’une partie du corps, permet d’ajouter du contenu non signé à la fin : évitez-la."
          },
          {
            "t": "p",
            "text": "Une signature valide prouve qu’un détenteur de la clé du domaine `d=` a signé ces éléments. Elle ne prouve ni que l’auteur est honnête, ni que le contenu est sûr, ni que `d=` correspond à l’adresse affichée."
          },
          {
            "t": "p",
            "text": "Vérifiez aussi quel domaine signe. Beaucoup de prestataires signent par défaut avec leur propre domaine : la signature est valide, mais elle n’est pas alignée et ne sert pas à DMARC. La configuration correcte consiste à publier les clés demandées sur votre domaine, généralement au moyen d’enregistrements CNAME ou TXT fournis par le prestataire, puis à contrôler sur un message réel que la balise `d=` porte bien votre nom."
          }
        ]
      },
      {
        "id": "dmarc",
        "title": "DMARC : relier et demander une conduite",
        "blocks": [
          {
            "t": "p",
            "text": "DMARC est défini aujourd’hui par la RFC 9989 (mai 2026), qui remplace la RFC 7489. Le domaine publie un enregistrement TXT sous `_dmarc`. Un message réussit DMARC si au moins l’un des deux mécanismes, SPF ou DKIM, réussit avec un domaine aligné sur celui de l’en-tête From."
          },
          {
            "t": "table",
            "head": [
              "Balise",
              "Rôle"
            ],
            "rows": [
              [
                "p",
                "Traitement demandé pour le domaine : none, quarantine ou reject"
              ],
              [
                "sp et np",
                "Traitement des sous-domaines et des sous-domaines inexistants"
              ],
              [
                "rua",
                "Adresse de réception des rapports agrégés"
              ],
              [
                "adkim et aspf",
                "Alignement strict (s) ou souple (r, valeur par défaut)"
              ],
              [
                "t",
                "Mode test (t=y) demandant d’appliquer un niveau en dessous"
              ]
            ]
          },
          {
            "t": "code",
            "lang": "dns",
            "code": "_dmarc.exemple.com.  TXT  \"v=DMARC1; p=none; rua=mailto:dmarc@exemple.com\"\n; étape suivante : p=quarantine, puis p=reject quand les rapports sont propres",
            "caption": "Enregistrement DMARC en observation puis renforcé"
          },
          {
            "t": "p",
            "text": "La RFC 9989 a retiré la balise `pct`, qui appliquait la politique à une fraction des messages, et introduit une recherche du domaine organisationnel par parcours du DNS. Des destinataires continuent cependant d’appliquer l’ancien comportement : testez et lisez les rapports plutôt que de supposer."
          },
          {
            "t": "p",
            "text": "La politique est une demande. Le destinataire garde sa décision et peut accepter un message en échec, par exemple s’il provient d’un intermédiaire reconnu."
          },
          {
            "t": "p",
            "text": "L’alignement souple accepte un sous-domaine du même domaine organisationnel : un message signé par `envoi.exemple.com` reste aligné avec un From en `exemple.com`. L’alignement strict exige l’égalité exacte. Le mode souple convient à la plupart des organisations ; le mode strict se justifie quand un sous-domaine est confié à un tiers dont on veut limiter la portée."
          }
        ]
      },
      {
        "id": "deploiement",
        "title": "Déployer sans perdre de courrier",
        "blocks": [
          {
            "t": "p",
            "text": "Commencez par inventorier tous les services qui envoient au nom de votre domaine : messagerie principale, outil de lettres d’information, facturation, applications, photocopieurs. C’est presque toujours plus long que prévu, et chaque oubli deviendra un message légitime rejeté."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Publiez DMARC en `p=none` avec une adresse de rapports.",
              "Lisez les rapports pendant plusieurs semaines et identifiez chaque source.",
              "Alignez DKIM et SPF pour chaque émetteur légitime.",
              "Passez à `quarantine`, observez, puis à `reject`.",
              "Surveillez en continu et revoyez la liste des émetteurs."
            ]
          },
          {
            "t": "p",
            "text": "Les rapports agrégés (RFC 9990) sont des fichiers XML regroupant, par adresse IP source, le nombre de messages et leurs résultats. Ils contiennent des informations sur vos flux : réservez la boîte qui les reçoit à une équipe et utilisez un outil pour les résumer."
          },
          {
            "t": "p",
            "text": "La RFC 9989 avertit qu’un domaine dont les utilisateurs écrivent à des listes de diffusion ne devrait pas publier `p=reject` sans précaution, car les listes modifient souvent les messages. Étudiez ce cas avant de durcir."
          },
          {
            "t": "p",
            "text": "Publiez aussi des enregistrements protecteurs sur les domaines qui n’envoient jamais de courrier : `v=spf1 -all` et une politique `p=reject`. Ces domaines oubliés sont des cibles faciles d’usurpation."
          },
          {
            "t": "p",
            "text": "Fixez à l’avance les conditions de passage à l’étape suivante, par exemple : toutes les sources connues conformes depuis plusieurs semaines, aucune source légitime inexpliquée, un contact chez chaque prestataire. Annoncez le changement aux équipes métier, prévoyez comment revenir à `p=none` rapidement, et évitez de durcir à la veille d’une campagne d’envoi importante."
          }
        ]
      },
      {
        "id": "lecture",
        "title": "Lire les résultats et connaître les limites",
        "blocks": [
          {
            "t": "p",
            "text": "Le serveur de réception résume ses vérifications dans l’en-tête Authentication-Results (RFC 8601). Ne faites confiance qu’à celui ajouté par votre propre serveur : un expéditeur peut en forger un dans le message. Lisez le résultat, le domaine concerné et l’alignement."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "Authentication-Results: mx.exemple.com;\n  spf=pass smtp.mailfrom=envoi.exemple.net;        -> domaine non aligné\n  dkim=none;                                        -> pas de signature\n  dmarc=fail header.from=exemple.com                -> usurpation probable",
            "caption": "Extrait d’en-tête à lire"
          },
          {
            "t": "p",
            "text": "Ces mécanismes n’empêchent pas un domaine ressemblant, comme un caractère remplacé, d’être parfaitement authentifié. Ils n’empêchent pas non plus l’envoi depuis une boîte légitime compromise, ni le détournement du nom affiché. La sensibilisation, les procédures de vérification des paiements et la détection restent nécessaires."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "À retenir",
            "text": "DMARC protège votre nom de domaine exact contre l’usurpation, à condition que les destinataires l’appliquent ; il ne juge pas le contenu."
          }
        ]
      },
      {
        "id": "scenario",
        "title": "Étude de cas : une campagne au nom de l’entreprise",
        "blocks": [
          {
            "t": "p",
            "text": "Un matin, plusieurs clients signalent des factures reçues d’une adresse qui semble être la vôtre. Demandez les messages originaux, avec leurs en-têtes complets, car une capture d’écran ne permet aucune vérification. Lisez d’abord le domaine exact de l’adresse From : s’agit-il du vôtre, d’un sous-domaine, ou d’un domaine ressemblant ?"
          },
          {
            "t": "p",
            "text": "S’il s’agit du vôtre et que le message échoue à DMARC, votre politique détermine la suite : avec `p=none`, les destinataires ne bloquent rien pour cette seule raison. Les rapports agrégés indiquent le volume et les adresses sources. S’il s’agit d’un domaine ressemblant, vos enregistrements n’y peuvent rien : signalez-le à son bureau d’enregistrement et à son hébergeur, bloquez-le chez vous et prévenez les clients."
          },
          {
            "t": "p",
            "text": "Si le message réussit DMARC avec votre domaine, supposez une compromission d’un compte, d’une application ou d’un prestataire, et non une simple usurpation. Recherchez les connexions inhabituelles, les règles de transfert ajoutées, et les clés d’application exposées. Terminez par une communication claire aux clients qui indique comment vérifier une demande de paiement, puis par la liste des mesures correctives avec un responsable chacune."
          }
        ]
      },
      {
        "id": "exploitation",
        "title": "Exploiter dans la durée",
        "blocks": [
          {
            "t": "p",
            "text": "L’authentification du courrier se dégrade dès que l’on change un prestataire sans mettre à jour le DNS. Attribuez un propriétaire à ces enregistrements, versionnez leurs modifications et vérifiez-les après chaque changement d’outil d’envoi. Envoyez un message de test et lisez ses en-têtes plutôt que de vous fier à l’interface du prestataire."
          },
          {
            "t": "p",
            "text": "Surveillez quelques indicateurs simples : part des messages conformes par source, apparition d’une source inconnue, échecs soudains d’une source connue. Une baisse brutale peut signaler une clé mal renouvelée ; une source inconnue qui envoie beaucoup peut signaler une campagne d’usurpation."
          },
          {
            "t": "p",
            "text": "Lors d’un incident, conservez les rapports et les en-têtes originaux, identifiez la source, puis corrigez : retirer une clé compromise, restreindre un include trop large, prévenir les destinataires concernés. Un include vers un service partagé autorise potentiellement tous ses clients, ce qui mérite d’être vérifié auprès du fournisseur."
          }
        ]
      }
    ],
    "useCases": [
      "Empêcher l’envoi de fausses factures au nom exact de l’entreprise.",
      "Migrer vers un nouveau prestataire d’envoi sans perdre de messages.",
      "Analyser un signalement d’hameçonnage à partir des en-têtes."
    ],
    "commonMistakes": [
      "Publier deux enregistrements SPF sur le même domaine.",
      "Passer directement à `p=reject` sans lire les rapports.",
      "Prendre un SPF réussi pour une preuve de l’identité affichée."
    ],
    "bestPractices": [
      "Signer avec DKIM chaque flux sortant, avec le domaine de l’entreprise.",
      "Inventorier les émetteurs et attribuer un propriétaire aux enregistrements.",
      "Protéger aussi les domaines qui n’envoient rien."
    ],
    "keyPoints": [
      "SPF autorise des serveurs, DKIM signe, DMARC exige l’alignement.",
      "Un seul des deux résultats alignés suffit à réussir DMARC.",
      "La RFC 9989 a remplacé la RFC 7489 en 2026."
    ]
  },
  "practice": [
    {
      "id": "enregistrements",
      "kind": "guided",
      "title": "Corriger les enregistrements d’un domaine",
      "context": [
        {
          "t": "p",
          "text": "Le domaine exemple.com publie deux TXT SPF : `v=spf1 include:_spf.fournisseur.example -all` et `v=spf1 ip4:192.0.2.10 -all`. Il n’a pas de DMARC."
        }
      ],
      "steps": [
        "Expliquer l’effet des deux enregistrements.",
        "Écrire l’enregistrement SPF unique.",
        "Proposer un premier enregistrement DMARC."
      ]
    },
    {
      "id": "entetes",
      "kind": "analysis",
      "title": "Qualifier un signalement à partir des en-têtes",
      "context": [
        {
          "t": "p",
          "text": "Un collaborateur transmet un message pressant au nom de la direction. Utilisez le laboratoire d’analyse d’en-têtes."
        }
      ],
      "steps": [
        "Comparer enveloppe, From et adresse de réponse.",
        "Relever les résultats SPF, DKIM et DMARC et leurs domaines.",
        "Décider des actions et les justifier."
      ],
      "labId": "mail-headers-lab"
    },
      {
        "id": "cas-migration-emetteur",
        "kind": "case",
        "title": "Changer de prestataire d’envoi sans perte",
        "context": [
          {
            "t": "p",
            "text": "L’entreprise remplace son outil de lettres d’information ; DMARC est en p=reject."
          }
        ],
        "steps": [
          "Ordonner les changements DNS avant le premier envoi.",
          "Définir le message de test et les résultats attendus.",
          "Prévoir le retrait de l’ancien prestataire."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "RFC 7208 : Sender Policy Framework",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc7208"
    },
    {
      "title": "RFC 6376 : signatures DKIM",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc6376"
    },
    {
      "title": "RFC 8301 : algorithmes et tailles de clés DKIM",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc8301"
    },
    {
      "title": "RFC 9989 : DMARC",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9989"
    },
    {
      "title": "RFC 9990 : rapports agrégés DMARC",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9990"
    },
    {
      "title": "RFC 8601 : en-tête Authentication-Results",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc8601"
    }
  ]
};
