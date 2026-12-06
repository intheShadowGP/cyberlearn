import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "s-cadre-juridique-numerique",
  "lesson": {
    "intro": "Un incident de sécurité n'est jamais seulement technique. Un rançongiciel sur un serveur de fichiers déclenche des obligations de notification, engage la responsabilité des dirigeants, peut rompre des contrats et donner lieu à des sanctions. Or les textes qui encadrent la cybersécurité se sont multipliés : RGPD, NIS2, DORA, règlement sur l'intelligence artificielle, Cyber Resilience Act, normes ISO, référentiels français. Ils n'ont pas la même force : certains sont des obligations légales sanctionnées, d'autres des normes volontaires, d'autres encore de simples recommandations. Ce cours donne la boussole pour s'y retrouver : la hiérarchie des textes, les acteurs, une méthode de lecture et une cartographie du paysage. Il prépare les cours suivants de la discipline, qui détaillent chaque texte.",
    "sections": [
      {
        "id": "pourquoi",
        "title": "Pourquoi le droit compte en cybersécurité",
        "blocks": [
          {
            "t": "p",
            "text": "Le droit intervient à trois moments de la vie d'un système : **avant** (obligations de moyens et de gouvernance, par exemple « mettre en œuvre des mesures appropriées »), **pendant** un incident (notifier, informer, conserver des preuves) et **après** (sanctions, réparation des préjudices, contrôles). Un professionnel de la sécurité n'a pas à devenir juriste, mais il doit savoir **quelle question juridique se pose**, **qui la tranche** et **quelle preuve produire**."
          },
          {
            "t": "table",
            "caption": "Où le droit intervient dans le cycle d’un incident",
            "head": [
              "Moment",
              "Question juridique",
              "Exemple"
            ],
            "rows": [
              [
                "Avant",
                "Quelles mesures sont exigées ? Quelle gouvernance ?",
                "Politique de sécurité, registre des traitements, analyse de risques"
              ],
              [
                "Pendant",
                "Qui faut-il prévenir, dans quel délai ?",
                "Notification d’une violation de données personnelles à l’autorité de contrôle"
              ],
              [
                "Après",
                "Quelles sanctions et quelles réparations ?",
                "Amende administrative, action en réparation d’un client, mise en cause contractuelle"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "text": "Le droit ne dit presque jamais **comment** sécuriser un système. Il fixe un objectif (par exemple « un niveau de sécurité adapté au risque ») et demande de **prouver** que l'on a agi de façon raisonnable. D'où l'importance de la documentation."
          }
        ]
      },
      {
        "id": "hierarchie",
        "title": "La hiérarchie des textes : du traité à la recommandation",
        "blocks": [
          {
            "t": "p",
            "text": "Les textes ne se valent pas : un texte de rang inférieur ne peut pas contredire un texte de rang supérieur. Pour un professionnel français, le droit applicable se compose du **droit de l'Union européenne** et du **droit national**. Les actes de l'Union les plus fréquents en cybersécurité sont les règlements et les directives, qui ne produisent pas leurs effets de la même manière."
          },
          {
            "t": "table",
            "caption": "Règlement et directive : deux mécanismes différents",
            "head": [
              "Critère",
              "Règlement",
              "Directive"
            ],
            "rows": [
              [
                "Portée",
                "Obligatoire dans tous ses éléments",
                "Fixe un résultat à atteindre"
              ],
              [
                "Application",
                "Directement applicable dans chaque État membre",
                "Doit être transposée par une loi nationale"
              ],
              [
                "Conséquence pratique",
                "Texte identique partout dans l’Union",
                "Règles qui peuvent différer d’un pays à l’autre"
              ],
              [
                "Exemples",
                "RGPD, DORA, AI Act, Cyber Resilience Act",
                "NIS2"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Une directive impose aux États membres une **date limite de transposition**. Tant que la loi nationale n'est pas adoptée, une organisation ne peut pas, en principe, se voir opposer directement les obligations de la directive : c'est la situation de NIS2 en France, étudiée dans un cours dédié. La Commission européenne peut engager un recours contre l'État qui ne transpose pas à temps."
          },
          {
            "t": "list",
            "items": [
              "**Droit de l’Union** : traités, règlements, directives, décisions ; actes **délégués** et **d’exécution** adoptés par la Commission pour compléter un texte (par exemple des formats ou des calendriers).",
              "**Droit national** : lois, ordonnances, décrets, arrêtés ; en France, le Code pénal punit notamment l’accès frauduleux à un système (articles 323-1 et suivants).",
              "**Droit souple** (« soft law ») : lignes directrices des autorités, guides, recommandations ; sans force obligatoire propre mais utiles pour interpréter les obligations."
            ]
          },
          {
            "t": "def",
            "term": "Règlement (UE)",
            "text": "Acte de l’Union obligatoire dans tous ses éléments et directement applicable dans chaque État membre, sans loi de transposition."
          },
          {
            "t": "def",
            "term": "Directive (UE)",
            "text": "Acte de l’Union qui fixe un résultat à atteindre et que chaque État membre doit transposer dans son droit national avant une date limite."
          },
          {
            "t": "example",
            "title": "Exemple : le même sujet, deux mécanismes",
            "blocks": [
              {
                "t": "p",
                "text": "Une entreprise française traite des données de clients : le **RGPD**, règlement, s’applique directement à elle. La même entreprise, si elle est un opérateur d’un secteur critique, devra attendre la loi française de transposition de **NIS2**, directive, pour connaître ses obligations exactes de cybersécurité."
              }
            ]
          }
        ]
      },
      {
        "id": "normes-recommandations",
        "title": "Normes, certifications, référentiels et recommandations",
        "blocks": [
          {
            "t": "p",
            "text": "Une **norme** (par exemple ISO/IEC 27001) est un document technique élaboré par un organisme de normalisation. Elle est **volontaire** : elle n'oblige personne, sauf si un contrat, un client ou un texte la rend exigible. Une **certification** est l'attestation, délivrée par un organisme indépendant, qu'une organisation ou un produit respecte une norme ou un référentiel. Un **référentiel** est un ensemble d'exigences publié par une autorité ou un organisme (par exemple SecNumCloud de l'ANSSI). Une **recommandation** est un conseil sans portée obligatoire."
          },
          {
            "t": "table",
            "head": [
              "Type",
              "Force juridique",
              "Qui l’émet",
              "Exemple",
              "Preuve de conformité"
            ],
            "rows": [
              [
                "**Règlement**",
                "Obligation légale directe",
                "Parlement européen et Conseil",
                "RGPD",
                "Documentation, registres, réponse aux contrôles"
              ],
              [
                "**Directive transposée**",
                "Obligation légale via la loi nationale",
                "Union puis État membre",
                "NIS2 une fois transposée",
                "Mesures, notifications, supervision"
              ],
              [
                "**Norme**",
                "Volontaire",
                "Organisme de normalisation",
                "ISO/IEC 27001",
                "Audit interne, certification"
              ],
              [
                "**Référentiel qualifié**",
                "Volontaire ou exigé par un client ou une règle",
                "Autorité (ANSSI)",
                "SecNumCloud",
                "Qualification délivrée après évaluation"
              ],
              [
                "**Recommandation**",
                "Aucune",
                "Autorité ou agence",
                "Guides de l’ANSSI",
                "Aucune ; mais invoquée comme bonne pratique"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Ne jamais confondre",
            "text": "Une recommandation de l'ANSSI n'est pas une obligation légale, et une certification ISO n'est pas une **conformité légale** : elle prouve qu'un système de management respecte une norme, pas que l'organisation respecte le RGPD ou NIS2. Cependant, une certification ou le respect d'un guide peut **aider à démontrer** que l'on a pris des mesures appropriées."
          }
        ]
      },
      {
        "id": "acteurs",
        "title": "Les acteurs : qui écrit, qui contrôle, qui sanctionne",
        "blocks": [
          {
            "t": "p",
            "text": "Distinguer les acteurs évite deux erreurs : demander l'avis d'une institution qui n'a aucun pouvoir sur le sujet, ou ignorer celle qui contrôle réellement. Le **législateur** (Parlement européen, Conseil, Parlement français) écrit les textes. Des **autorités de contrôle** vérifient leur application et peuvent sanctionner. Des **agences** appuient et conseillent. Des **organismes de certification et d'accréditation** évaluent la conformité à une norme ou à un référentiel."
          },
          {
            "t": "table",
            "head": [
              "Acteur",
              "Rôle",
              "Peut sanctionner ?"
            ],
            "rows": [
              [
                "**Commission européenne**",
                "Propose les textes, adopte des actes d’exécution, veille à la transposition",
                "Peut saisir la Cour de justice contre un État"
              ],
              [
                "**ENISA** (agence de l’Union pour la cybersécurité)",
                "Expertise, rapports, soutien aux États",
                "Non"
              ],
              [
                "**CNIL**",
                "Autorité française de protection des données ; conseil, contrôle, sanction",
                "Oui (mises en demeure, amendes)"
              ],
              [
                "**ANSSI**",
                "Autorité nationale de cybersécurité ; recommandations, qualification de produits et de services, appui aux victimes via le CERT-FR",
                "Dépend du texte applicable : ses pouvoirs de contrôle sont précisés par la loi"
              ],
              [
                "**Autorités sectorielles** (finance, santé…)",
                "Supervisent les acteurs de leur secteur",
                "Oui, selon leurs pouvoirs"
              ],
              [
                "**Organismes de certification** et **COFRAC** (accréditation)",
                "Évaluent la conformité ; le COFRAC accrédite les organismes",
                "Non (ils délivrent ou retirent un certificat)"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Dans une organisation, deux fonctions font le lien avec ces autorités : le **délégué à la protection des données** (DPO), point de contact de la CNIL pour les données personnelles, et le **responsable de la sécurité des systèmes d'information** (RSSI), qui pilote la sécurité et dialogue avec l'ANSSI selon le cas."
          }
        ]
      },
      {
        "id": "lire-un-texte",
        "title": "Lire un texte réglementaire avec une grille",
        "blocks": [
          {
            "t": "p",
            "text": "Un article de loi se lit comme un cahier des charges : on cherche **qui** doit faire **quoi**, **dans quel délai**, **avec quelles exceptions**, et **comment le prouver**. Une grille fixe évite de se noyer dans la formulation juridique."
          },
          {
            "t": "table",
            "caption": "Grille de lecture",
            "head": [
              "Question",
              "Où chercher",
              "Exemple avec l’article 33 du RGPD"
            ],
            "rows": [
              [
                "Objet",
                "Titre, considérants",
                "Notification d’une violation de données personnelles"
              ],
              [
                "Qui est tenu ?",
                "Champ d’application, définitions",
                "Le responsable de traitement"
              ],
              [
                "Quelle obligation ?",
                "Verbe de l’article",
                "Notifier la violation à l’autorité de contrôle"
              ],
              [
                "Quel délai ?",
                "Mention de durée",
                "Sans retard injustifié et, si possible, 72 heures au plus tard après en avoir pris connaissance"
              ],
              [
                "Quelles exceptions ?",
                "Formules « sauf si »",
                "Sauf si la violation n’est pas susceptible d’engendrer un risque pour les personnes"
              ],
              [
                "Quelle preuve ?",
                "Obligation de documentation",
                "Documenter toute violation, même non notifiée"
              ],
              [
                "Quelle sanction ?",
                "Chapitre sur les sanctions",
                "Amende administrative (voir plus loin)"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "text": "Lisez toujours les **définitions** : « violation de données », « entité essentielle », « système d’IA » ont un sens précis qui détermine si le texte vous concerne. Lisez aussi les **dates d'application** : un texte adopté n'est pas forcément applicable."
          }
        ]
      },
      {
        "id": "paysage",
        "title": "Cartographie du paysage européen et français",
        "blocks": [
          {
            "t": "p",
            "text": "Plusieurs textes européens récents encadrent la cybersécurité. Ils ne s'appliquent pas tous à la même organisation : le **secteur**, la **taille**, le **rôle** (fabricant, fournisseur, déployeur, responsable de traitement) et le **type de produit ou de service** déterminent ce qui s'applique. Ce tableau donne un premier repérage ; chaque texte est étudié dans un cours dédié, avec ses dates."
          },
          {
            "t": "table",
            "head": [
              "Texte",
              "Nature",
              "Objet",
              "Principaux concernés"
            ],
            "rows": [
              [
                "**RGPD** (UE 2016/679)",
                "Règlement",
                "Protection des données personnelles",
                "Toute organisation qui traite des données de personnes"
              ],
              [
                "**NIS2** (UE 2022/2555)",
                "Directive (transposition nationale)",
                "Cybersécurité des entités essentielles et importantes",
                "Secteurs critiques et importants, selon taille"
              ],
              [
                "**DORA** (UE 2022/2554)",
                "Règlement",
                "Résilience numérique du secteur financier",
                "Entités financières et prestataires TIC critiques"
              ],
              [
                "**AI Act** (UE 2024/1689)",
                "Règlement",
                "Systèmes d’intelligence artificielle",
                "Fournisseurs et déployeurs de systèmes d’IA"
              ],
              [
                "**Cyber Resilience Act** (UE 2024/2847)",
                "Règlement",
                "Sécurité des produits comportant des éléments numériques",
                "Fabricants, importateurs, distributeurs"
              ],
              [
                "**ISO/IEC 27001**",
                "Norme volontaire, certifiable",
                "Système de management de la sécurité de l’information",
                "Toute organisation"
              ],
              [
                "**SecNumCloud**, **HDS**",
                "Référentiels français (qualification, certification)",
                "Cloud de confiance, hébergement de données de santé",
                "Hébergeurs et clients concernés"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Date de vérification",
            "text": "Les calendriers évoluent : le règlement sur l'IA a été modifié en 2026 et la transposition de NIS2 en France était encore en cours à la date de rédaction (6 décembre 2026). Chaque cours indique la date de vérification de ses faits ; consultez toujours la source officielle avant d'agir."
          }
        ]
      },
      {
        "id": "rgpd-apercu",
        "title": "Aperçu du RGPD : notions et principes",
        "blocks": [
          {
            "t": "p",
            "text": "Le règlement général sur la protection des données s'applique à tout **traitement de données à caractère personnel**, c'est-à-dire toute information qui se rapporte à une personne identifiée ou identifiable (un nom, un identifiant en ligne, une adresse IP selon le contexte). Il distingue le **responsable de traitement**, qui décide des finalités et des moyens, et le **sous-traitant**, qui traite pour son compte. Les deux ont des obligations, avec des responsabilités différentes."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Licéité, loyauté, transparence** : un fondement juridique et une information claire des personnes.",
              "**Limitation des finalités** : des objectifs déterminés, explicites et légitimes.",
              "**Minimisation** : seules les données nécessaires.",
              "**Exactitude** : des données à jour.",
              "**Limitation de la conservation** : pas plus longtemps que nécessaire.",
              "**Intégrité et confidentialité** : sécurité adaptée au risque.",
              "**Responsabilité** : le responsable de traitement doit pouvoir **démontrer** sa conformité."
            ]
          },
          {
            "t": "p",
            "text": "Le dernier principe explique le poids de la documentation : registre des traitements, analyses d'impact, contrats avec les sous-traitants, procédures de gestion des violations. Il est détaillé dans le cours « RGPD en pratique »."
          }
        ]
      },
      {
        "id": "prouver-sanctions",
        "title": "Prouver sa conformité et mesurer le risque de non-conformité",
        "blocks": [
          {
            "t": "p",
            "text": "Être conforme, c'est **respecter** les obligations et pouvoir le **démontrer**. Les preuves attendues sont de natures variées : politiques et procédures écrites, registres, comptes rendus de revue, journaux, rapports d'audit, certificats délivrés par un tiers, contrats. Une obligation non documentée est difficile à défendre."
          },
          {
            "t": "table",
            "head": [
              "Type de conséquence",
              "Origine",
              "Exemples"
            ],
            "rows": [
              [
                "**Administrative**",
                "Autorité de contrôle",
                "Mise en demeure, injonction, amende administrative (le RGPD prévoit des plafonds de 10 ou 20 millions d’euros, ou 2 % ou 4 % du chiffre d’affaires mondial selon les manquements, le montant le plus élevé étant retenu)"
              ],
              [
                "**Civile**",
                "Juge",
                "Réparation d’un préjudice subi par une personne ou un client"
              ],
              [
                "**Pénale**",
                "Juge pénal",
                "Infractions d’accès frauduleux, de collecte déloyale, de non-respect de certaines obligations"
              ],
              [
                "**Contractuelle**",
                "Contrat",
                "Pénalités, résiliation, perte d’un marché ou d’une certification"
              ],
              [
                "**Réputationnelle**",
                "Marché",
                "Perte de confiance des clients et partenaires"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "legal",
            "title": "Ne jamais inventer une sanction",
            "text": "Les montants et mécanismes dépendent du texte et de l'autorité. En pratique, la sanction tient compte de la gravité, de la durée, du comportement de l'organisation et de sa coopération. Citez toujours l'article qui la prévoit."
          }
        ]
      },
      {
        "id": "cas",
        "title": "Étude de cas : un rançongiciel dans une PME de logistique",
        "blocks": [
          {
            "t": "p",
            "text": "La société fictive « Transvalis », 180 salariés, gère des tournées de livraison. Un lundi, un rançongiciel chiffre le serveur qui contient les données des clients et des chauffeurs. Quelles questions juridiques se posent, et quelles preuves faut-il avoir ?"
          },
          {
            "t": "table",
            "head": [
              "Question",
              "Analyse",
              "Preuve attendue"
            ],
            "rows": [
              [
                "Des données personnelles sont-elles touchées ?",
                "Oui : clients et chauffeurs. Le RGPD s’applique ; c’est une violation si la confidentialité, l’intégrité ou la disponibilité est atteinte",
                "Registre des traitements, cartographie des données"
              ],
              [
                "Faut-il notifier ?",
                "À l’autorité (CNIL) sauf absence de risque pour les personnes ; aux personnes si le risque est élevé",
                "Analyse de risque datée, décision justifiée"
              ],
              [
                "Dans quel délai ?",
                "Sans retard injustifié et si possible 72 heures après la prise de connaissance",
                "Journal horodaté de la découverte et des décisions"
              ],
              [
                "D’autres textes ?",
                "Selon l’activité (transport) et la taille, NIS2 peut s’appliquer une fois transposée en droit français ; vérifier la liste des secteurs",
                "Analyse de périmètre documentée"
              ],
              [
                "Quels engagements contractuels ?",
                "Clauses de sécurité et de notification envers des clients grands comptes ; assurance cyber",
                "Contrats, polices"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Cet exemple montre qu'un **seul incident** déclenche plusieurs analyses en parallèle. La préparation consiste à avoir déjà identifié les textes applicables et les contacts (DPO, juridique, assureur, ANSSI et CNIL), pour que la décision se prenne en heures et non en jours."
          }
        ]
      },
      {
        "id": "veille",
        "title": "Se tenir à jour : veille et sources officielles",
        "blocks": [
          {
            "t": "p",
            "text": "La réglementation évolue vite : reports de calendrier, actes d'exécution, lignes directrices, décisions de justice. Une veille efficace est **bornée** : quelques sources officielles, un rythme régulier, une trace de ce qui a été vérifié et à quelle date."
          },
          {
            "t": "list",
            "items": [
              "**Texte officiel** : EUR-Lex pour le droit de l’Union, Légifrance pour le droit français ; privilégier la version consolidée et vérifier la date.",
              "**Autorités** : CNIL, ANSSI, Commission européenne, autorités sectorielles pour les lignes directrices et les guides.",
              "**Dater chaque fait** : « vérifié le… » dans la documentation interne, et le revérifier avant une décision importante.",
              "**Distinguer** le texte adopté, le texte publié et le texte applicable : ce sont trois dates différentes.",
              "**Se méfier des résumés** : un article de blog peut être périmé ; remonter au texte."
            ]
          }
        ]
      }
    ],
    "useCases": [
      "Un responsable conformité décide, après un incident, quelles notifications adresser et à qui, en s’appuyant sur la grille de lecture et le registre des traitements.",
      "Un consultant cartographie les textes applicables à une clinique, une société de logiciels ou un établissement financier avant de proposer un plan de mise en conformité.",
      "Un RSSI explique à la direction qu’une certification ISO 27001 ne remplace pas la conformité au RGPD ni à NIS2.",
      "Un chef de projet vérifie, avant de choisir un hébergeur, quels référentiels (SecNumCloud, HDS) sont exigés par le contrat ou par le secteur."
    ],
    "commonMistakes": [
      "Présenter une **recommandation** (guide de l’ANSSI) comme une obligation légale, ou l’inverse.",
      "Croire qu’une **certification ISO** vaut conformité légale.",
      "Confondre **texte adopté** et **texte applicable** : une directive non transposée ou un règlement dont l’application est échelonnée.",
      "Se fier à un **résumé** plutôt qu’au texte officiel, et ignorer la date de vérification.",
      "Oublier la **preuve** : appliquer une mesure sans la documenter revient à ne pas pouvoir la démontrer."
    ],
    "bestPractices": [
      "Tenir une **cartographie des textes applicables** (secteur, taille, rôle) avec la date de dernière vérification.",
      "Lire les **définitions** et le **champ d’application** avant les obligations.",
      "Toujours citer **l’article** à l’appui d’une obligation ou d’une sanction.",
      "Documenter les décisions (notification faite ou non, et pourquoi) avec horodatage.",
      "Associer tôt le **DPO**, le **juridique** et le **RSSI** : une obligation se traite à plusieurs."
    ],
    "keyPoints": [
      "Un **règlement** s’applique directement ; une **directive** doit être transposée en droit national.",
      "Une **norme** ou une **recommandation** n’est pas une obligation légale.",
      "Une **certification** prouve un système de management, pas la conformité légale.",
      "Les **autorités de contrôle** n’ont pas toutes un pouvoir de sanction : il faut vérifier le texte.",
      "Lire un texte, c’est chercher : qui, quoi, délai, exceptions, preuve, sanction.",
      "Se conformer, c’est respecter **et** pouvoir démontrer, avec des documents datés."
    ]
  },
  "practice": [
    {
      "id": "classer-textes",
      "kind": "guided",
      "title": "Classer huit documents selon leur nature",
      "context": [
        {
          "t": "p",
          "text": "Voici huit documents. Pour chacun, indiquez sa nature : règlement, directive, norme, référentiel ou recommandation ; puis dites s’il crée une obligation légale directe pour une organisation."
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Règlement général sur la protection des données (UE 2016/679)",
            "Guide d’hygiène informatique de l’ANSSI",
            "ISO/IEC 27001",
            "Directive NIS2 (UE 2022/2555), avant transposition en France",
            "Règlement DORA (UE 2022/2554)",
            "Référentiel SecNumCloud",
            "Lignes directrices d’une autorité de protection des données",
            "Contrat de sous-traitance signé avec un client"
          ]
        }
      ],
      "steps": [
        "Associez chaque document à sa nature.",
        "Indiquez s’il crée une obligation légale directe.",
        "Pour les cas ambigus, dites ce qui peut le rendre exigible (contrat, règle sectorielle, transposition)."
      ]
    },
    {
      "id": "lire-article-33",
      "kind": "analysis",
      "title": "Lire une obligation avec la grille",
      "context": [
        {
          "t": "p",
          "text": "Extrait paraphrasé du règlement général sur la protection des données (article 33). **En cas de violation de données à caractère personnel, le responsable du traitement la notifie à l’autorité de contrôle compétente dans les meilleurs délais et, si possible, 72 heures au plus tard après en avoir pris connaissance, sauf si la violation n’est pas susceptible d’engendrer un risque pour les droits et libertés des personnes. Si la notification n’a pas lieu dans ce délai, elle est accompagnée des motifs du retard. Le responsable du traitement documente toute violation.**"
        }
      ],
      "steps": [
        "Remplissez la grille : objet, qui, obligation, délai, exception, preuve.",
        "Dites ce que change le fait de découvrir la violation un vendredi soir.",
        "Indiquez quelle preuve produire si l’on décide de ne pas notifier."
      ]
    },
    {
      "id": "qui-est-concerne",
      "kind": "case",
      "title": "Quels textes examiner pour trois organisations ?",
      "context": [
        {
          "t": "table",
          "head": [
            "Organisation",
            "Description"
          ],
          "rows": [
            [
              "A",
              "Clinique privée de 300 salariés qui héberge elle-même son dossier patient informatisé"
            ],
            [
              "B",
              "Éditeur de logiciel de gestion qui vend à des entreprises dans toute l’Union et propose aussi une application mobile grand public"
            ],
            [
              "C",
              "Banque régionale qui confie une partie de son système d’information à un fournisseur de cloud"
            ]
          ]
        }
      ],
      "steps": [
        "Pour chaque organisation, listez les textes à examiner en priorité (RGPD, NIS2, DORA, CRA, AI Act, normes, référentiels).",
        "Justifiez en une phrase (secteur, rôle, type de produit).",
        "Indiquez ce qui reste à vérifier avant de conclure."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Droit de l’Union européenne (textes officiels)",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/"
    },
    {
      "title": "Droit français (textes officiels)",
      "source": "Légifrance",
      "url": "https://www.legifrance.gouv.fr/"
    },
    {
      "title": "Règlement général sur la protection des données : ressources",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/reglement-europeen-protection-donnees"
    },
    {
      "title": "Publications et recommandations",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/"
    },
    {
      "title": "Agence de l’Union européenne pour la cybersécurité",
      "source": "ENISA",
      "url": "https://www.enisa.europa.eu/"
    }
  ]
};
