import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "i-siem-correlation",
  "lesson": {
    "intro": "Un SIEM rassemble les journaux de tout un système d’information pour repérer ce qu’aucune machine ne voit seule. Mal alimenté, il coûte cher et ne voit rien ; trop bavard, il noie l’équipe jusqu’à ce qu’elle ignore les alertes. Ce cours suit un événement depuis sa source jusqu’à la décision d’un analyste.",
    "sections": [
      {
        "id": "sources",
        "title": "Partir de ce qu’on veut détecter",
        "blocks": [
          {
            "t": "p",
            "text": "« Tout collecter » remplit le stockage sans garantir la détection. On part de quelques scénarios redoutés, par exemple le vol d’un compte, et on cherche quels journaux en porteraient la trace."
          },
          {
            "t": "table",
            "caption": "Du scénario à la source",
            "head": [
              "Scénario",
              "Sources utiles"
            ],
            "rows": [
              [
                "Devinette de mots de passe",
                "Annuaire, VPN, messagerie"
              ],
              [
                "Exécution suspecte sur un poste",
                "Événements de processus, EDR"
              ],
              [
                "Fuite de données",
                "Proxy, DNS, partages de fichiers"
              ]
            ]
          },
          {
            "t": "def",
            "term": "SIEM",
            "text": "Plateforme qui centralise des événements, les normalise, permet de les rechercher et déclenche des alertes à partir de règles."
          },
          {
            "t": "p",
            "text": "Vérifiez aussi que l’événement recherché est **réellement produit** : beaucoup de systèmes ne journalisent pas tout par défaut. Une règle sur un événement jamais émis reste verte pour toujours."
          }
        ]
      },
      {
        "id": "chaine",
        "title": "De la ligne brute au champ exploitable",
        "blocks": [
          {
            "t": "p",
            "text": "Un événement est **collecté** (agent ou réception réseau), **analysé** pour en extraire des champs, **normalisé** pour que les mêmes notions portent le même nom partout, puis **stocké** et indexé."
          },
          {
            "t": "def",
            "term": "Normalisation",
            "text": "Mise en correspondance des champs de sources différentes vers un schéma commun : utilisateur, adresse source, action, résultat."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "brut : Failed password for alice from 203.0.113.7 port 50211 ssh2\nnormalisé : user=alice src_ip=203.0.113.7 action=login outcome=failure service=ssh",
            "caption": "La même information, devenue interrogeable"
          },
          {
            "t": "p",
            "text": "Une mise à jour d’un produit peut changer le format de ses journaux : l’analyse échoue alors en silence et les champs restent vides. Surveillez la part d’événements non analysés."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Des journaux, pas des secrets",
            "text": "Les journaux peuvent contenir des mots de passe saisis par erreur, des jetons ou des données personnelles. Masquez à la collecte, limitez les accès et définissez la durée de conservation."
          }
        ]
      },
      {
        "id": "temps",
        "title": "Heure juste et sources vivantes",
        "blocks": [
          {
            "t": "p",
            "text": "Corréler, c’est comparer des instants. Des horloges décalées inversent l’ordre des faits. Synchronisez toutes les machines avec **NTP** et stockez les horodatages avec leur fuseau, idéalement en **UTC**."
          },
          {
            "t": "def",
            "term": "NTP",
            "text": "Protocole de synchronisation des horloges sur un réseau."
          },
          {
            "t": "p",
            "text": "Distinguez l’heure de l’événement et l’heure de réception : un retard de plusieurs heures signale un agent bloqué, et une règle qui ne regarde que les dernières minutes manquera ces événements."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Le silence est un signal",
            "text": "Une source qui n’envoie plus rien peut être en panne ou avoir été coupée volontairement. Alertez sur l’absence d’événements attendus."
          }
        ]
      },
      {
        "id": "regles",
        "title": "Seuils et corrélations",
        "blocks": [
          {
            "t": "p",
            "text": "Une règle simple réagit à un événement précis. Une règle de **seuil** compte dans une fenêtre de temps. Une **corrélation** relie plusieurs événements, souvent de sources différentes, par un champ commun."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "SI plus de 10 échecs de connexion pour un même compte en 5 minutes\nPUIS une réussite pour ce compte depuis la même adresse dans les 10 minutes\nALORS alerte « compte possiblement deviné » (priorité haute)",
            "caption": "Une corrélation en pseudo-code"
          },
          {
            "t": "p",
            "text": "La **pulvérisation de mots de passe** essaie peu de mots de passe sur beaucoup de comptes : un seuil par compte ne la voit pas. Il faut aussi compter le nombre de comptes distincts visés par une même source."
          },
          {
            "t": "def",
            "term": "Sigma",
            "text": "Format ouvert pour décrire des règles de détection indépendamment du produit, converties ensuite dans son langage."
          },
          {
            "t": "p",
            "text": "Testez chaque règle en rejouant des événements qui doivent la déclencher, et d’autres qui ne doivent pas. Sans test, on ignore si elle fonctionne encore."
          }
        ]
      },
      {
        "id": "qualite",
        "title": "Des alertes que l’on traite",
        "blocks": [
          {
            "t": "def",
            "term": "Faux positif",
            "text": "Alerte déclenchée alors qu’aucune activité malveillante n’a eu lieu."
          },
          {
            "t": "p",
            "text": "Une alerte utile dit ce qui s’est passé, sur quoi, pourquoi c’est suspect et quoi vérifier. Sa priorité dépend aussi de la valeur de la cible : le compte d’un administrateur ne pèse pas comme un compte de test."
          },
          {
            "t": "p",
            "text": "Pour réduire le bruit, précisez la règle plutôt que de la couper. Une exception doit être **étroite** (cette machine, ce programme), justifiée, datée et réexaminée : une exclusion large devient l’angle mort de l’attaquant."
          },
          {
            "t": "example",
            "title": "Affiner une règle bruyante",
            "blocks": [
              {
                "t": "p",
                "text": "Une règle sur les connexions nocturnes alerte chaque nuit à cause d’une sauvegarde. On exclut le compte de sauvegarde **uniquement** depuis son serveur et sur sa plage horaire ; toute autre utilisation de ce compte reste signalée."
              }
            ]
          },
          {
            "t": "p",
            "text": "Mesurez le volume d’alertes par jour, la part de faux positifs par règle et le délai de prise en charge. Une règle qui n’a jamais abouti à une action mérite d’être revue."
          }
        ]
      },
      {
        "id": "exploiter",
        "title": "De l’alerte à la décision",
        "blocks": [
          {
            "t": "p",
            "text": "Une alerte n’est pas encore un incident. L’analyste commence par un **tri** : l’événement a-t-il vraiment eu lieu, concerne-t-il une cible importante, une explication légitime existe-t-elle ? Il note ce qu’il a vérifié et la raison de sa décision, pour que le collègue suivant ne recommence pas de zéro."
          },
          {
            "t": "def",
            "term": "Tri",
            "text": "Première évaluation d’une alerte pour la classer : à clore, à surveiller ou à traiter comme incident."
          },
          {
            "t": "p",
            "text": "Le contexte fait gagner du temps : propriétaire de la machine, rôle du compte, maintenance prévue, alertes récentes sur la même cible. L’ajouter automatiquement à l’alerte évite de le chercher à chaque fois."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Confirmer les faits dans les journaux d’origine.",
              "Évaluer la cible et l’étendue possible.",
              "Chercher une explication légitime auprès du propriétaire.",
              "Clore avec un motif écrit, ou déclencher la procédure d’incident."
            ]
          },
          {
            "t": "p",
            "text": "Chaque clôture alimente l’amélioration des règles. Un motif qui revient souvent, par exemple un outil d’inventaire pris pour un balayage, appelle une modification de la règle plutôt qu’une centaine de fermetures à la main."
          },
          {
            "t": "p",
            "text": "La conservation se décide aussi à l’avance. Une intrusion est parfois découverte des mois après son début : des journaux gardés quelques jours ne permettent plus de la reconstituer, tandis qu’une conservation illimitée coûte cher et expose des données personnelles. On distingue souvent une période courte de recherche rapide et une archive plus longue, moins coûteuse à conserver."
          }
        ]
      },
      {
        "id": "normalisation",
        "title": "Normaliser : un même fait, un même nom",
        "blocks": [
          {
            "t": "p",
            "text": "Chaque produit nomme différemment l’adresse source, le compte ou le résultat. Sans normalisation, une règle doit être réécrite pour chaque source, et un champ oublié crée un angle mort silencieux. On associe donc chaque champ brut à un schéma commun : `source.ip`, `user.name`, `event.outcome`, par exemple."
          },
          {
            "t": "p",
            "text": "Normaliser, c’est aussi unifier les valeurs. Un échec peut s’écrire `failure`, `Failed`, `4625` ou `0x1`. Une erreur d’analyse ne provoque généralement aucune alarme : l’événement arrive, mais le champ reste vide et la règle ne correspond plus."
          },
          {
            "t": "def",
            "term": "Taux d’analyse",
            "text": "part des événements reçus dont les champs attendus sont correctement extraits."
          },
          {
            "t": "p",
            "text": "On surveille ce taux par source, ainsi que le volume et le retard d’arrivée. Une mise à jour d’un équipement peut changer le format du jour au lendemain. Conserver l’événement brut à côté des champs extraits permet de réanalyser et de prouver ce qui a été reçu."
          }
        ]
      },
      {
        "id": "ecrire-regle",
        "title": "Écrire une corrélation, puis la documenter",
        "blocks": [
          {
            "t": "p",
            "text": "Une corrélation relie plusieurs événements par une clé commune dans une fenêtre de temps. La clé choisie détermine ce qu’on voit : grouper par compte révèle un acharnement, grouper par source révèle une pulvérisation sur de nombreux comptes. Le format **Sigma** permet d’exprimer une détection indépendamment du produit, puis de la convertir."
          },
          {
            "t": "code",
            "lang": "yaml",
            "code": "title: Echecs puis succes depuis la meme source\ndetection:\n  echecs:  { event.action: logon, event.outcome: failure }\n  succes:  { event.action: logon, event.outcome: success }\ncorrelation: group_by source.ip ; 5 echecs puis 1 succes en 10 minutes\nfalsepositives: [ poste avec mot de passe expire, outil de supervision ]\nlevel: high"
          },
          {
            "t": "p",
            "text": "L’extrait ci-dessus est volontairement simplifié : il décrit l’intention, la syntaxe exacte des corrélations dépend de la version de la spécification et de l’outil. Chaque règle porte en outre son objectif, les sources requises, des cas de test, les faux positifs connus, la marche à suivre et un propriétaire."
          }
        ]
      },
      {
        "id": "cout-retention",
        "title": "Arbitrer volume, coût et conservation",
        "blocks": [
          {
            "t": "p",
            "text": "Un SIEM facture souvent au volume, et toutes les données ne se valent pas. On distingue ce qui sert la détection en temps réel, ce qui sert seulement à l’enquête après coup, et ce qui ne sert à rien. Les premières sont indexées, les secondes archivées à moindre coût, les dernières écartées après décision documentée."
          },
          {
            "t": "p",
            "text": "La durée de conservation doit couvrir le temps qui s’écoule souvent entre une intrusion et sa découverte, qui peut se compter en semaines ou en mois, tout en respectant les obligations applicables aux données personnelles. Les accès aux journaux sont eux-mêmes tracés, et les archives protégées contre la modification."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Partir des menaces",
            "text": "listez les quelques scénarios qui comptent, déduisez les journaux nécessaires, puis seulement choisissez ce qui est collecté. L’inverse remplit le stockage sans améliorer la détection."
          }
        ]
      },
      {
        "id": "investiguer-alerte",
        "title": "Mener l’enquête à partir d’une alerte",
        "blocks": [
          {
            "t": "p",
            "text": "Une alerte est une question, pas une conclusion. L’analyste commence par élargir autour d’elle : même compte, même source, même machine, sur les heures précédentes et suivantes. Il cherche ce qui explique l’événement avant de chercher ce qui l’aggrave : changement planifié, nouveau script, mot de passe récemment modifié."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Reformuler l’hypothèse : « ce compte est utilisé par un tiers ».",
              "Lister les traces qui la confirmeraient et celles qui l’infirmeraient.",
              "Interroger les sources correspondantes et noter les requêtes exécutées.",
              "Conclure avec un niveau de confiance et les éléments manquants."
            ]
          },
          {
            "t": "p",
            "text": "Noter les requêtes permet à un collègue de reproduire le raisonnement et de reprendre le dossier à la relève. La clôture indique un motif précis, « faux positif : sauvegarde planifiée », plutôt que « rien à signaler ». Ces motifs, comptés chaque mois, désignent les règles à corriger en premier : une règle dont neuf clôtures sur dix citent la même cause appelle une exception ciblée et datée, ou une nouvelle condition."
          },
          {"t":"p","text":"Si l’enquête confirme un incident, le dossier d’alerte devient le point de départ de la réponse : il doit contenir assez d’éléments pour qu’on n’ait pas à tout rechercher à nouveau, avec les extraits de journaux préservés avant leur expiration."},
          {"t":"p","text":"Communiquez tôt l’existence d’un incident confirmé, même incomplet : attendre la certitude totale retarde le confinement et laisse l’intrus progresser. Indiquez clairement ce qui reste à vérifier."}
        ]
      },
      {
        "id": "vie-regle",
        "title": "La vie d’une règle, de l’essai au retrait",
        "blocks": [
          {
            "t": "p",
            "text": "Une règle nouvelle est d’abord évaluée sans alerter : on compte ce qu’elle aurait signalé sur les journaux passés. Elle passe ensuite en production avec un propriétaire. Elle est retirée ou réécrite lorsque la source disparaît, que la menace change ou qu’elle ne produit que du bruit, et ce retrait est consigné avec sa raison."
          },
          {"t":"p","text":"Une revue trimestrielle des règles les moins utiles et des scénarios non couverts maintient l’ensemble lisible. Mieux vaut vingt règles comprises, testées et suivies que deux cents héritées que personne n’ose toucher. Chaque retrait libère du temps d’analyste, qui est la ressource la plus rare d’une petite équipe de surveillance."},
          {"t":"p","text":"Documentez aussi les scénarios que vous savez ne pas couvrir, afin que la direction ne prenne pas un tableau de bord calme pour une preuve d’absence d’attaque. Ces lacunes alimentent les priorités de collecte de l’année suivante."},
          {"t":"p","text":"Associez à chaque règle retirée ce qui la remplace, ou la raison pour laquelle le risque est désormais accepté."},
          {"t":"p","text":"Gardez l’historique des versions de la règle, afin d’expliquer un changement dans le volume des alertes."}
        ]
      }
    ],
    "useCases": [
      "Détecter une prise de compte à partir de l’annuaire et du VPN.",
      "Vérifier chaque jour que toutes les sources critiques envoient des événements.",
      "Affiner une règle trop bruyante sans perdre la détection."
    ],
    "commonMistakes": [
      "Collecter sans savoir quoi détecter.",
      "Ignorer les décalages d’horloge et les fuseaux.",
      "Exclure tout un serveur pour faire taire une alerte.",
      "Ne jamais tester que les règles se déclenchent."
    ],
    "bestPractices": [
      "Partir de scénarios et vérifier que les événements existent.",
      "Normaliser les champs et surveiller les échecs d’analyse.",
      "Alerter sur les sources silencieuses.",
      "Versionner et tester les règles de détection."
    ],
    "keyPoints": [
      "La détection dépend d’abord des sources collectées.",
      "Normaliser permet de corréler des produits différents.",
      "Sans heure fiable, pas de chronologie fiable.",
      "Seuil par compte et pulvérisation : deux comptages différents.",
      "Les exceptions doivent être étroites et datées."
    ]
  },
  "practice": [
    {
      "id": "lire-evenements",
      "kind": "analysis",
      "title": "Corréler une suite d’événements",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "02:11 vpn  user=marc src=198.51.100.4 outcome=failure  (x14)\n02:14 vpn  user=marc src=198.51.100.4 outcome=success\n02:19 ad   user=marc action=group_add group=Administrateurs\n02:21 proxy user=marc bytes_out=850000000"
        }
      ],
      "steps": [
        "Reconstituez le scénario probable.",
        "Indiquez la règle qui aurait alerté le plus tôt.",
        "Proposez les premières actions."
      ]
    },
    {
      "id": "regle-silence",
      "kind": "guided",
      "title": "Écrire une règle de source silencieuse",
      "context": [
        {
          "t": "p",
          "text": "Le contrôleur de domaine envoie normalement des milliers d’événements par heure."
        }
      ],
      "steps": [
        "Définissez la condition d’alerte.",
        "Choisissez la fenêtre et la priorité.",
        "Listez les causes à vérifier."
      ]
    },
      {
        "id": "labo-siem-tuning",
        "kind": "analysis",
        "title": "Régler une corrélation sans noyer les analystes",
        "labId": "siem-tuning-lab",
        "context": [
          {
            "t": "p",
            "text": "Réglez une corrélation bruyante à partir de cas dont l’issue est connue."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et calculez la précision actuelle.",
          "Écrivez en français la condition des deux nouvelles règles."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "Une règle qui ne se déclenche jamais",
        "context": [
          {
            "t": "p",
            "text": "Une règle de détection de force brute est silencieuse depuis six mois."
          }
        ],
        "steps": [
          "Vérifier les sources et le format des champs.",
          "Produire un événement de test.",
          "Décider de corriger ou retirer."
        ]
      }
  ],
  "resources": [
    {
      "title": "NIST SP 800-92 — Gestion des journaux",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/92/final"
    },
    {
      "title": "Aide-mémoire OWASP : journalisation",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
    },
    {
      "title": "Sigma — format de règles de détection",
      "source": "SigmaHQ",
      "url": "https://github.com/SigmaHQ/sigma"
    },
    {
      "title": "MITRE ATT&CK — pulvérisation de mots de passe (T1110.003)",
      "source": "MITRE",
      "url": "https://attack.mitre.org/techniques/T1110/003/"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
