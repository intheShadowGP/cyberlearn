import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "b-diagnostic-reseau",
  "lesson": {
  "intro": "« Le réseau est en panne » n’est presque jamais une description exacte. Un site peut être injoignable à cause d’un câble, d’une adresse en double, d’une route absente, d’un pare-feu, d’un nom mal résolu ou d’un service arrêté. Le technicien efficace ne devine pas : il réduit le champ des possibles par des tests dont il sait interpréter le résultat, y compris l’absence de réponse. La même méthode sert au défenseur pour distinguer une panne d’un incident de sécurité.",
  "sections": [
    {
      "id": "methode",
      "title": "Une méthode avant des commandes",
      "blocks": [
        {
          "t": "p",
          "text": "Commencez par transformer la plainte en énoncé vérifiable : qui est touché, quoi exactement, depuis quand, depuis où, et qu’est-ce qui fonctionne encore. « Les postes du deuxième étage n’ouvrent plus l’intranet depuis 9 h, mais accèdent à Internet » élimine déjà l’accès au fournisseur et une grande partie des causes locales au poste. La question la plus utile reste souvent : qu’est-ce qui a changé ?"
        },
        {
          "t": "def",
          "term": "Périmètre d’une panne",
          "text": "ensemble des utilisateurs, des services et des chemins touchés, comparé à ceux qui fonctionnent encore."
        },
        {
          "t": "p",
          "text": "Trois stratégies se combinent. De bas en haut, on vérifie le lien, puis l’adressage, le routage, le transport et l’application : c’est sûr mais parfois long. De haut en bas, on part de l’erreur affichée par l’application. La division par deux teste au milieu, par exemple une connexion TCP vers le service : si elle réussit, tout ce qui est en dessous fonctionne sur ce chemin."
        },
        {
          "t": "table",
          "head": [
            "Stratégie",
            "Quand la choisir",
            "Risque"
          ],
          "rows": [
            [
              "De bas en haut",
              "Poste isolé, matériel suspect",
              "Perdre du temps"
            ],
            [
              "De haut en bas",
              "Une seule application touchée",
              "Oublier l’infrastructure"
            ],
            [
              "Par moitié",
              "Chemin long entre client et serveur",
              "Mal interpréter un filtrage"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Notez chaque test avec sa machine d’origine, sa destination, l’heure et le résultat brut. Changez une seule chose à la fois, et prévoyez comment revenir en arrière avant de modifier. Une hypothèse doit prédire un résultat : « si la route manque sur le retour, alors le serveur recevra les paquets mais le client ne verra pas la réponse ». Ce qui ne peut être contredit par aucun test n’est pas encore une hypothèse."
        }
      ]
    },
    {
      "id": "local",
      "title": "Le lien, l’adresse et le voisinage",
      "blocks": [
        {
          "t": "p",
          "text": "Sur le poste, vérifiez que l’interface est active et qu’elle a une adresse cohérente. `ip address` et `ip link` sous Linux, `ipconfig /all` sous Windows, montrent l’état, l’adresse, le masque, la passerelle et les serveurs DNS. Une adresse en 169.254.0.0/16 indique qu’aucun serveur DHCP n’a répondu et que la machine s’est attribué une adresse de lien local. Elle ne joindra rien au-delà de son segment."
        },
        {
          "t": "def",
          "term": "Adresse de lien local IPv4",
          "text": "adresse 169.254.x.x qu’une machine choisit elle-même faute de configuration, valable sur le seul segment local."
        },
        {
          "t": "p",
          "text": "Un masque faux produit des symptômes trompeurs : la machine croit qu’une destination distante est voisine, et cherche son adresse matérielle au lieu de passer par la passerelle. La table de voisinage, obtenue avec `ip neigh` ou `arp -a`, montre ce que la machine a résolu. Une passerelle à l’état incomplet ou échoué signifie que rien ne répond à la requête ARP : mauvais VLAN, port coupé ou passerelle arrêtée."
        },
        {
          "t": "p",
          "text": "Côté commutateur, les compteurs d’erreurs, la vitesse négociée et l’appartenance au VLAN se lisent sur le port. Des erreurs de trame qui augmentent orientent vers le câble ou l’optique. Deux machines avec la même adresse IP provoquent des coupures intermittentes, visibles par une adresse matérielle qui change dans la table de voisinage. Cette même observation peut aussi signaler une usurpation ARP : le contexte et l’inventaire permettent de trancher."
        },
        {
          "t": "code",
          "lang": "text",
          "code": "$ ip neigh show dev eth0\n192.0.2.1 lladdr 02:00:5e:10:00:01 REACHABLE\n192.0.2.20 FAILED",
          "caption": "Passerelle jointe, voisin 192.0.2.20 sans réponse ARP (fictif)"
        }
      ]
    },
    {
      "id": "dhcp",
      "title": "Suivre l’obtention d’une configuration",
      "blocks": [
        {
          "t": "p",
          "text": "Une grande part des pannes d’un poste vient de ce qu’il a reçu, ou pas reçu, au démarrage. DHCP se déroule en quatre messages : *Discover*, le client cherche un serveur ; *Offer*, un serveur propose une adresse ; *Request*, le client demande cette adresse ; *Acknowledge*, le serveur confirme et fournit les options. Parmi elles, le masque, la passerelle, les serveurs DNS et la durée du bail. Le serveur utilise le port UDP 67 et le client le port UDP 68."
        },
        {
          "t": "p",
          "text": "La découverte est diffusée sur le segment et ne franchit pas un routeur. Quand le serveur est sur un autre réseau, un relais DHCP, souvent configuré sur l’interface du routeur, transmet la demande et indique de quel sous-réseau elle vient. Un VLAN ajouté sans relais, ou sans étendue correspondante sur le serveur, donne exactement le symptôme d’adresses en 169.254 sur ce seul VLAN, alors que les autres fonctionnent."
        },
        {
          "t": "p",
          "text": "La capture tranche vite. Si l’on voit des *Discover* répétés sans *Offer*, le serveur ou le relais ne répond pas : étendue épuisée, relais absent, filtrage. Si une *Offer* arrive d’une adresse inattendue avec une passerelle ou un DNS inconnus, un serveur non autorisé répond sur le segment, par erreur avec une box branchée ou par malveillance. La protection *DHCP snooping* des commutateurs n’accepte les réponses que sur les ports déclarés fiables."
        },
        {
          "t": "def",
          "term": "Bail DHCP",
          "text": "durée pendant laquelle un client peut utiliser la configuration reçue avant de devoir la renouveler."
        },
        {
          "t": "p",
          "text": "Corriger le serveur ne corrige pas immédiatement les postes : ils gardent leur configuration jusqu’au renouvellement du bail. Sous Windows, `ipconfig /release` puis `ipconfig /renew` le forcent. Sous Linux, la commande dépend du gestionnaire réseau de la distribution. Ne lancez pas de libération à distance sur une machine dont vous dépendez de la connexion pour reprendre la main."
        }
      ]
    },
    {
      "id": "chemin",
      "title": "Le chemin : ping, traceroute et filtrage",
      "blocks": [
        {
          "t": "p",
          "text": "`ping` envoie une requête ICMP et attend la réponse. Un succès prouve qu’un aller et un retour fonctionnent pour ICMP, rien sur un port TCP. Un échec ne prouve pas davantage que la machine est arrêtée, car beaucoup de pare-feu bloquent ICMP. Lisez le message : « Destination Host Unreachable » émis par votre propre machine indique un échec de résolution locale, alors qu’un « Network Unreachable » venant d’un routeur indique qu’il n’a pas de route."
        },
        {
          "t": "p",
          "text": "`traceroute` envoie des paquets dont la durée de vie, le TTL, augmente d’un à chaque essai. Chaque routeur qui la fait tomber à zéro renvoie en principe un message, ce qui révèle le chemin. Une ligne d’astérisques isolée suivie de réponses n’est pas une panne : ce routeur ne répond simplement pas. Des astérisques jusqu’à la fin indiquent que la trace s’arrête, sans dire si le blocage est à l’aller ou au retour."
        },
        {
          "t": "code",
          "lang": "text",
          "code": " 1  192.0.2.1      0.6 ms\n 2  198.51.100.1   2.1 ms\n 3  * * *\n 4  203.0.113.10   8.4 ms",
          "caption": "Saut 3 muet mais chemin complet (adresses de documentation)"
        },
        {
          "t": "p",
          "text": "Le routage est asymétrique plus souvent qu’on ne le croit : le retour peut suivre un autre chemin. Quand un serveur reçoit les paquets mais que le client ne voit rien, capturez des deux côtés. Un SYN qui arrive et un SYN-ACK qui repart sans jamais atteindre le client désigne la route de retour ou un pare-feu à états qui n’a vu que la moitié de la connexion."
        },
        {
          "t": "p",
          "text": "La MTU est la plus grande taille de paquet qu’un lien transporte. Un tunnel en réduit la valeur utile. Si les messages ICMP qui le signalent sont filtrés, les petits échanges passent et les gros se figent : la connexion s’établit, puis la page reste blanche. On le confirme avec `ping -M do -s 1472 destination` sous Linux, qui interdit la fragmentation, en réduisant la taille jusqu’à obtenir des réponses."
        }
      ]
    },
    {
      "id": "service",
      "title": "DNS, transport et application",
      "blocks": [
        {
          "t": "p",
          "text": "Testez le nom séparément de la connectivité. Si l’adresse IP répond mais pas le nom, regardez la résolution. `dig intranet.exemple.test` affiche le code de retour, la réponse et le serveur interrogé. NXDOMAIN signifie que le nom n’existe pas pour ce serveur ; SERVFAIL que le serveur n’a pas pu répondre ; aucune réponse qu’il est injoignable. Comparez avec `dig @adresse` pour interroger un autre résolveur, et pensez au cache et au fichier hosts."
        },
        {
          "t": "def",
          "term": "NXDOMAIN",
          "text": "code de réponse DNS indiquant que le nom demandé n’existe pas, à distinguer d’un échec du serveur (SERVFAIL)."
        },
        {
          "t": "p",
          "text": "Pour TCP, la façon dont une connexion échoue est informative. « Connection refused » signifie qu’un paquet RST est revenu : la machine est jointe, mais rien n’écoute sur ce port, ou un équipement rejette activement. Un délai dépassé signifie qu’aucune réponse n’est revenue : paquet jeté en silence, route absente ou machine arrêtée. `nc -vz hôte 443` ou `Test-NetConnection hôte -Port 443` suffisent à les distinguer."
        },
        {
          "t": "p",
          "text": "Sur le serveur, `ss -ltnp` liste les ports en écoute et les programmes. Un service qui écoute sur 127.0.0.1 seulement répond en local et pas depuis le réseau : c’est une cause fréquente après une réinstallation. Vérifiez ensuite le pare-feu local. Au niveau applicatif, `curl -v https://nom/` montre la résolution, la connexion, la négociation TLS, le certificat et le code HTTP, dans l’ordre. L’étape où la sortie s’arrête désigne la couche à examiner."
        },
        {
          "t": "example",
          "title": "Lire un échec en trois commandes",
          "blocks": [
            {
              "t": "code",
              "lang": "text",
              "code": "$ dig +short app.exemple.test\n203.0.113.10\n$ nc -vz 203.0.113.10 443\nConnection to 203.0.113.10 443 port [tcp] succeeded!\n$ curl -sS https://app.exemple.test/\ncurl: (60) SSL certificate problem: certificate has expired"
            },
            {
              "t": "p",
              "text": "Le nom et le chemin sont corrects, le port écoute : la panne est un certificat expiré. Désactiver la vérification avec `curl -k` peut confirmer le diagnostic, mais ne le répare pas et ne doit jamais rester dans un script."
            }
          ]
        }
      ]
    },
    {
      "id": "securite",
      "title": "Panne ou incident ? Résoudre et documenter",
      "blocks": [
        {
          "t": "p",
          "text": "Certains symptômes de panne sont ceux d’une attaque : lenteur par saturation, résolveur DNS modifié, passerelle dont l’adresse matérielle change, certificat inattendu. Avant de redémarrer ou de réinitialiser, demandez-vous si une preuve va disparaître : table de voisinage, sessions ouvertes, journaux en mémoire. En cas de doute, capturez l’état, prévenez l’équipe de sécurité et évitez de contourner une protection pour « voir si ça passe »."
        },
        {
          "t": "callout",
          "kind": "warn",
          "title": "Ne pas désactiver le pare-feu pour tester",
          "text": "Couper une protection élargit l’exposition et mélange les variables. Préférez lire les compteurs et les journaux de la règle, ou ajouter une règle temporaire, ciblée, datée et retirée après le test."
        },
        {
          "t": "p",
          "text": "Une fois la cause corrigée, vérifiez le symptôme d’origine avec l’utilisateur, puis ce que la correction aurait pu casser. Le compte rendu distingue les faits observés, l’hypothèse confirmée, l’action réalisée et ce qui reste inconnu. Il propose une prévention : supervision du certificat avant expiration, contrôle des changements, documentation du plan d’adressage. Un incident bien écrit fait gagner des heures au suivant."
        },
        {
          "t": "p",
          "text": "La supervision rend le diagnostic plus court parce qu’elle fournit un état de référence. Sans savoir qu’un lien est habituellement chargé à 30 %, on ne sait pas si 70 % est anormal. Conservez la disponibilité des passerelles et des services critiques, les erreurs d’interface, l’occupation des étendues DHCP et le temps de réponse du DNS, avec des horloges synchronisées pour rapprocher les journaux de plusieurs équipements."
        }
      ]
    }
  ],
  "useCases": [
    "Un technicien d’assistance isole en quelques tests si le problème vient du poste, du réseau local ou du service.",
    "Un administrateur explique pourquoi un transfert volumineux échoue à travers un VPN alors que la connexion s’établit.",
    "Un analyste SOC écarte ou confirme une cause malveillante derrière un résolveur DNS qui a changé."
  ],
  "commonMistakes": [
    "Conclure qu’une machine est arrêtée parce qu’elle ne répond pas au ping.",
    "Modifier plusieurs réglages à la fois, puis ne plus savoir lequel a agi.",
    "Confondre connexion refusée et délai dépassé.",
    "Redémarrer un équipement avant d’avoir relevé son état."
  ],
  "bestPractices": [
    "Délimiter le périmètre et demander ce qui a changé avant de taper une commande.",
    "Noter source, destination, heure et résultat de chaque test.",
    "Comparer avec une machine qui fonctionne dans les mêmes conditions.",
    "Retirer toute règle temporaire et mettre à jour la documentation."
  ],
  "keyPoints": [
    "Un symptôme précis vaut mieux que dix commandes lancées au hasard.",
    "Chaque outil teste une chose : savoir ce qu’il ne prouve pas.",
    "Refus, délai dépassé et erreur de nom désignent des causes différentes.",
    "Préserver les preuves quand une panne pourrait être une attaque."
  ]
},
  "practice": [
  {
    "id": "enonce",
    "kind": "guided",
    "title": "Transformer une plainte en plan de test",
    "context": [
      {
        "t": "p",
        "text": "Message reçu à 9 h 20 : « Internet ne marche plus ». Rien d’autre."
      }
    ],
    "steps": [
      "Écrire cinq questions à poser.",
      "Proposer trois tests et ce que chaque résultat éliminerait."
    ]
  },
  {
    "id": "etage",
    "kind": "analysis",
    "labId": "network-outage-lab",
    "title": "Analyser un relevé de diagnostic",
    "context": [
      {
        "t": "p",
        "text": "Ouvrez le laboratoire associé : un étage ne joint plus un serveur et vous disposez des relevés."
      }
    ],
    "steps": [
      "Établir ce qui fonctionne.",
      "Désigner la couche en défaut.",
      "Proposer la correction et sa vérification."
    ]
  },
  {
    "id": "cas",
    "kind": "case",
    "title": "Cas pratique : le site s’ouvre à moitié à travers le VPN",
    "context": [
      {
        "t": "p",
        "text": "Depuis un VPN, la page de connexion s’affiche mais l’envoi d’un fichier se bloque. Au bureau, tout fonctionne."
      }
    ],
    "steps": [
      "Formuler une hypothèse et sa prédiction.",
      "Écrire le test qui la confirme.",
      "Proposer deux corrections."
    ]
  }
],
  "questions": questions,
  "resources": [
  {
    "title": "RFC 1122 : exigences pour les hôtes Internet",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc1122"
  },
  {
    "title": "RFC 3927 : adresses IPv4 de lien local",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc3927"
  },
  {
    "title": "RFC 1191 : découverte de la MTU du chemin",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc1191"
  },
  {
    "title": "RFC 5737 : blocs d’adresses de documentation",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc5737"
  }
]
};
