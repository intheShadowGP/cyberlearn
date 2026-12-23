import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "h-reconnaissance-osint",
  "lesson": {
    "intro": "Avant d’attaquer, un adversaire observe. Une défense qui ignore ce qu’elle expose ne peut pas le protéger. Ce cours montre comment recenser cette exposition à partir de sources ouvertes, pour une organisation qui vous l’a demandé par écrit, ou pour la vôtre avec l’accord de ses responsables. La technique est la même dans les deux camps ; le droit et le mandat font la différence.",
    "sections": [
      {
        "id": "cadre",
        "title": "D’abord le mandat",
        "blocks": [
          {
            "t": "p",
            "text": "Une recherche, même sur des données publiques, se prépare. On écrit qui l’autorise, quels noms de domaine, adresses et filiales sont inclus, ce qui est exclu, les dates et la personne à prévenir. Sans cet accord, l’exercice n’est pas un test."
          },
          {
            "t": "def",
            "term": "Règles d’engagement",
            "text": "Document fixant le périmètre, les techniques permises, les horaires, les contacts et les conditions d’arrêt."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Public ne veut pas dire libre",
            "text": "Les informations sur des personnes restent protégées par la loi sur les données personnelles, même trouvées librement. Ne collectez que ce que la mission justifie, protégez-le et supprimez-le à l’échéance."
          },
          {
            "t": "p",
            "text": "Un actif découvert hors périmètre, par exemple un hébergeur partagé avec un tiers, se signale au commanditaire et ne se touche pas. La découverte n’élargit jamais l’autorisation toute seule."
          }
        ]
      },
      {
        "id": "passif",
        "title": "Passif et actif",
        "blocks": [
          {
            "t": "p",
            "text": "La reconnaissance **passive** consulte des sources tierces sans envoyer de trafic vers la cible : moteurs de recherche, registres, journaux de certificats. La reconnaissance **active** interroge directement ses systèmes, par exemple en balayant des ports."
          },
          {
            "t": "def",
            "term": "OSINT",
            "text": "Renseignement tiré de sources ouvertes, c’est-à-dire accessibles sans contourner de protection."
          },
          {
            "t": "p",
            "text": "La frontière est parfois fine : visiter le site public est banal, mais parcourir des milliers d’adresses devinées est actif. La règle simple : si la cible peut le voir dans ses journaux comme une exploration, c’est actif et cela demande l’accord correspondant."
          },
          {
            "t": "p",
            "text": "Notez pour chaque résultat la source et la date. Les informations vieillissent : une adresse relevée il y a deux ans peut aujourd’hui appartenir à quelqu’un d’autre."
          }
        ]
      },
      {
        "id": "technique",
        "title": "Noms, adresses et certificats",
        "blocks": [
          {
            "t": "p",
            "text": "Le **DNS** dit quels services un domaine annonce : adresses, serveurs de messagerie, serveurs de noms, enregistrements texte. Les enregistrements `SPF`, `DKIM` et `DMARC` renseignent aussi sur la protection de la messagerie."
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "dig +short A example.org\ndig +short MX example.org\ndig +short TXT _dmarc.example.org\nwhois example.org     # titulaire et dates, souvent masqués",
            "caption": "Consultations courantes (domaine réservé aux exemples)"
          },
          {
            "t": "p",
            "text": "Les autorités de certification publient les certificats émis dans des journaux publics de **transparence des certificats**. On y découvre des noms que personne n’a annoncés : environnements de test, anciens services, outils internes."
          },
          {
            "t": "def",
            "term": "Transparence des certificats",
            "text": "Journaux publics et vérifiables des certificats émis, qui permettent de détecter une émission inattendue."
          },
          {
            "t": "p",
            "text": "Un sous-domaine qui pointe vers un service abandonné chez un hébergeur peut parfois être repris par un tiers. Ce type de constat mérite une correction rapide : supprimer l’enregistrement devenu inutile."
          }
        ]
      },
      {
        "id": "fuites",
        "title": "Documents, personnes et dépôts",
        "blocks": [
          {
            "t": "p",
            "text": "Les documents publiés transportent des **métadonnées** : nom d’utilisateur, logiciel et version, chemins internes. Les offres d’emploi décrivent les produits employés. Les photos de bureaux montrent parfois un badge ou un mot de passe au mur."
          },
          {
            "t": "def",
            "term": "Métadonnées",
            "text": "Informations décrivant un fichier : auteur, dates, logiciel, parfois position géographique."
          },
          {
            "t": "p",
            "text": "Les dépôts de code publics peuvent contenir des clés ou des adresses internes. Si vous trouvez un secret, **ne l’essayez pas** sans autorisation explicite : signalez-le, et la réponse correcte est de le révoquer."
          },
          {
            "t": "p",
            "text": "Les noms et les formats d’adresses électroniques aident à comprendre le risque d’hameçonnage. Restez au niveau nécessaire : inutile de dresser le profil familial d’un employé pour dire que le format des adresses est prévisible."
          }
        ]
      },
      {
        "id": "reduire",
        "title": "Vérifier puis réduire l’exposition",
        "blocks": [
          {
            "t": "p",
            "text": "Un résultat n’est pas un fait tant qu’il n’est pas **recoupé**. On croise deux sources indépendantes, on indique le degré de confiance et on distingue ce qui est observé de ce qui est déduit."
          },
          {
            "t": "table",
            "caption": "Du constat à l’action",
            "head": [
              "Constat",
              "Action"
            ],
            "rows": [
              [
                "Sous-domaine oublié",
                "Retirer le service et l’enregistrement"
              ],
              [
                "Secret dans un dépôt",
                "Révoquer, puis nettoyer"
              ],
              [
                "Métadonnées dans les documents",
                "Nettoyer avant publication"
              ]
            ]
          },
          {
            "t": "example",
            "title": "Une découverte bien traitée",
            "blocks": [
              {
                "t": "p",
                "text": "Les journaux de certificats révèlent un nom de type « recette » encore en ligne, avec une page de connexion. L’analyste vérifie qu’il appartient au périmètre, note la date et la source, prévient le responsable, sans tenter de se connecter. L’équipe coupe le service le jour même."
              }
            ]
          },
          {
            "t": "p",
            "text": "Répétez la recherche régulièrement : l’exposition change à chaque mise en ligne. Une surveillance des nouveaux certificats sur vos domaines signale vite ce qui apparaît sans prévenir."
          }
        ]
      },
      {
        "id": "organiser",
        "title": "Organiser la collecte et se protéger",
        "blocks": [
          {
            "t": "p",
            "text": "Une recherche sans méthode produit une pile de captures inexploitable. Partez de **questions** précises, par exemple « quels services sont joignables sous notre nom ? », puis tenez un carnet : pour chaque réponse, la source consultée, la date, ce qui a été observé et ce qui reste à vérifier."
          },
          {
            "t": "def",
            "term": "Surface d’exposition",
            "text": "Ensemble des éléments d’une organisation qu’une personne extérieure peut voir ou atteindre."
          },
          {
            "t": "p",
            "text": "Les données collectées sont elles-mêmes sensibles : réunies, des informations banales dessinent le chemin d’une attaque. Gardez-les dans un espace protégé, à accès limité, chiffrez-les si elles circulent et fixez la date de leur suppression avec le commanditaire."
          },
          {
            "t": "p",
            "text": "Méfiez-vous aussi de ce que vous ouvrez. Un document ou un lien trouvé pendant la recherche peut être piégé, parfois exprès pour les curieux. Consultez les fichiers inconnus dans une machine virtuelle isolée et ne téléchargez que ce qui est utile."
          },
          {
            "t": "p",
            "text": "Les services tiers d’indexation donnent une vue rapide des ports et des bannières observés sur Internet. Ils sont pratiques et passifs, mais leurs données peuvent être anciennes ou fausses : elles ouvrent une piste, jamais une conclusion. Vérifiez aussi leurs conditions d’utilisation avant d’y saisir des noms de clients."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "S’arrêter à temps",
            "text": "Quand les nouvelles recherches ne changent plus les décisions à prendre, l’inventaire est suffisant : rédigez et proposez les actions."
          }
        ]
      },
      {
        "id": "sources-fiabilite",
        "title": "Recouper et noter la fiabilité",
        "blocks": [
          {
            "t": "p",
            "text": "Une information trouvée en ligne n’est pas un fait. Elle peut être ancienne, recopiée d’une source erronée, ou placée volontairement. L’analyste distingue ce qu’il a **observé** (une réponse DNS obtenue aujourd’hui) de ce qu’il a **lu** (une page annonçant qu’un serveur existe) et de ce qu’il **déduit** (le format probable des adresses électroniques)."
          },
          {
            "t": "p",
            "text": "Chaque élément reçoit une source, une date de consultation et un degré de confiance. Deux sites qui reprennent la même base ne constituent pas deux confirmations. Avant de rattacher une adresse ou un domaine à l’organisation, on vérifie qu’il lui appartient bien : un prestataire, un ancien propriétaire ou un homonyme produisent des faux positifs, et un test lancé sur un tiers sort du mandat."
          },
          {
            "t": "def",
            "term": "Surface d’attaque externe",
            "text": "ensemble des éléments d’une organisation atteignables ou exploitables depuis l’extérieur : services, domaines, comptes, informations publiées."
          },
          {"t":"p","text":"Une échelle simple suffit : confirmé par observation directe, probable car deux sources indépendantes concordent, ou à vérifier. Appliquez-la à chaque ligne avant de rédiger."},
          {"t":"p","text":"Conservez une copie datée des pages utiles, car leur contenu peut disparaître avant la restitution."}
        ]
      },
      {
        "id": "scenario-inventaire",
        "title": "Mise en situation : cartographier une petite organisation",
        "blocks": [
          {
            "t": "p",
            "text": "Une association mandate par écrit un inventaire passif de son exposition, limité à son domaine et à des sources publiques. Aucune connexion aux services découverts n’est prévue. Le livrable attendu n’est pas une liste de tout ce qui a été trouvé, mais les points à traiter en priorité."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Relever les enregistrements DNS publics : adresses, serveurs de messagerie, politiques SPF et DMARC.",
              "Consulter les journaux de transparence des certificats pour découvrir des sous-domaines.",
              "Rechercher les documents publiés et les métadonnées qu’ils contiennent.",
              "Vérifier l’ancienneté et l’appartenance de chaque élément.",
              "Classer : à retirer, à protéger, à surveiller."
            ]
          },
          {
            "t": "code",
            "lang": "bash",
            "code": "dig +short MX exemple.org\ndig +short TXT exemple.org\ndig +short TXT _dmarc.exemple.org"
          },
          {
            "t": "p",
            "text": "Un sous-domaine `ancien-intranet` pointant vers un hébergement résilié mérite une action immédiate : un tiers pourrait parfois réclamer la ressource abandonnée et publier sous le nom de l’organisation. Une liste de noms de collaborateurs, elle, appelle plutôt une sensibilisation à l’hameçonnage."
          }
        ]
      },
      {
        "id": "ethique-personnes",
        "title": "Les personnes ne sont pas des cibles",
        "blocks": [
          {
            "t": "p",
            "text": "Les informations sur des individus sont des **données personnelles** : leur collecte est encadrée même lorsqu’elles sont publiques. On ne relève que ce qui sert la question posée, par exemple la fonction exposée à la fraude, sans constituer de dossier sur la vie privée, la famille ou les opinions."
          },
          {
            "t": "p",
            "text": "Des identifiants trouvés dans une fuite ne se **testent jamais** : les essayer serait un accès non autorisé. On signale au commanditaire que des comptes du domaine apparaissent dans une fuite, on recommande leur réinitialisation et un second facteur, et l’on ne recopie pas les mots de passe dans le rapport."
          },
          {
            "t": "p",
            "text": "Le rapport lui-même est sensible, puisqu’il rassemble en un seul document ce qu’un attaquant mettrait du temps à réunir. On le transmet par un canal protégé, à un nombre limité de personnes, et l’on détruit les données de collecte à l’échéance prévue au mandat."
          }
        ]
      },
      {
        "id": "livrable",
        "title": "Transformer la collecte en décisions",
        "blocks": [
          {
            "t": "p",
            "text": "Le commanditaire n’a pas besoin de cent captures d’écran. Il attend une courte liste de constats, chacun avec ce qui est exposé, la preuve et sa date, le risque concret, l’action proposée et un responsable probable. Les éléments incertains sont présentés comme tels, avec la vérification à mener."
          },
          {
            "t": "example",
            "title": "Un constat rédigé",
            "blocks": [
              {
                "t": "p",
                "text": "« Le sous-domaine boutique-test.exemple.org répond publiquement et figure dans un certificat émis le mois dernier. Aucune connexion n’a été tentée. À vérifier par l’hébergeur : s’agit-il d’un environnement de test contenant des données réelles ? Si oui, le retirer d’Internet. »"
              }
            ]
          },
          {
            "t": "p",
            "text": "La réduction de l’exposition se suit dans le temps : on refait la même collecte quelques mois plus tard, avec la même méthode, pour mesurer ce qui a disparu et ce qui est apparu. Une surveillance continue des nouveaux certificats et des changements DNS évite d’attendre la prochaine mission pour découvrir un service oublié."
          },
          {"t":"p","text":"Terminez par les limites : sources consultées, période, éléments non vérifiés et ce qui n’a volontairement pas été recherché. Un commanditaire qui croit l’inventaire exhaustif baisse sa garde. Proposez enfin une méthode simple pour que l’équipe refasse elle-même les contrôles les plus utiles."},
          {"t":"p","text":"Remettez le document par un canal chiffré, à des destinataires nommés, et convenez de sa date de destruction. Un inventaire d’exposition oublié dans une messagerie devient lui-même une source de renseignement pour un attaquant. Prévoyez une courte restitution orale pour que les priorités soient comprises et attribuées."},
          {"t":"p","text":"Indiquez pour chaque constat la personne qui peut agir, qu’elle soit interne ou chez un prestataire, et l’échéance souhaitée. Un constat adressé à « l’informatique » en général reste souvent sans suite. Fixez avec le commanditaire la date à laquelle vous ferez le point sur les actions engagées."},
          {"t":"p","text":"Détruisez les données personnelles collectées dès qu’elles ne sont plus nécessaires, à la date convenue avec le commanditaire du travail."}
        ]
      }
    ],
    "useCases": [
      "Dresser l’inventaire des noms et services exposés d’une organisation.",
      "Évaluer le risque d’hameçonnage à partir d’informations publiques.",
      "Repérer des secrets publiés par erreur dans un dépôt."
    ],
    "commonMistakes": [
      "Commencer sans autorisation écrite ni périmètre.",
      "Essayer un identifiant trouvé pour voir s’il fonctionne.",
      "Collecter des données personnelles sans utilité pour la mission.",
      "Présenter une déduction comme un fait vérifié."
    ],
    "bestPractices": [
      "Faire signer le périmètre avant de chercher.",
      "Commencer par le passif et consigner les sources.",
      "Recouper avant de conclure.",
      "Associer une action à chaque constat."
    ],
    "keyPoints": [
      "Le mandat fixe ce qui est permis.",
      "Passif : aucun trafic vers la cible.",
      "Les certificats publics révèlent des noms oubliés.",
      "Un secret trouvé se révoque, il ne s’essaie pas.",
      "Réduire l’exposition est le but."
    ]
  },
  "practice": [
    {
      "id": "classer",
      "kind": "guided",
      "title": "Classer des actions",
      "context": [
        {
          "t": "p",
          "text": "Actions envisagées : consulter un journal de certificats ; balayer les ports ; lire une offre d’emploi ; essayer un mot de passe trouvé."
        }
      ],
      "steps": [
        "Classez chaque action en passive, active ou interdite sans mandat.",
        "Justifiez.",
        "Dites quelle autorisation demander."
      ]
    },
    {
      "id": "recouper",
      "kind": "analysis",
      "title": "Recouper un constat",
      "context": [
        {
          "t": "p",
          "text": "Une base publique indique que l’adresse 203.0.113.20 héberge un serveur de l’organisation, sur des données vieilles de dix-huit mois."
        }
      ],
      "steps": [
        "Évaluez la confiance.",
        "Proposez deux vérifications.",
        "Rédigez la phrase du rapport."
      ]
    },
      {
        "id": "cas-perimetre-osint",
        "kind": "case",
        "title": "Délimiter une recherche en sources ouvertes",
        "context": [
          {
            "t": "p",
            "text": "Un client demande d’évaluer son exposition publique, employés compris."
          }
        ],
        "steps": [
          "Écrire ce qui est autorisé et ce qui est exclu.",
          "Dire quelles données personnelles collecter et lesquelles éviter.",
          "Fixer la conservation et la destruction."
        ]
      }
  ],
  "resources": [
    {
      "title": "NIST SP 800-115 — guide des tests de sécurité",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/115/final"
    },
    {
      "title": "RFC 9162 — transparence des certificats",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc9162"
    },
    {
      "title": "MITRE ATT&CK — reconnaissance (TA0043)",
      "source": "MITRE",
      "url": "https://attack.mitre.org/tactics/TA0043/"
    },
    {
      "title": "CNIL — données personnelles",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/rgpd-de-quoi-parle-t-on"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
