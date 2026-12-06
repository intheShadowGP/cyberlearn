import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "s-ai-act-conformite",
  "lesson": {
    "intro": "Le règlement (UE) 2024/1689, dit **AI Act**, est le premier cadre horizontal sur l’intelligence artificielle. Il suit une logique de **produit et de risque** : plus l’usage d’un système d’IA menace la sécurité, la santé ou les droits fondamentaux, plus les obligations sont lourdes. Il ne régule pas la technologie en soi mais ses usages. Il combine interdictions, obligations pour les systèmes à haut risque, obligations de transparence, règles pour les modèles à usage général et un système de gouvernance et de sanctions. Son calendrier a été modifié en 2026 par un règlement dit « omnibus numérique sur l’IA » : il faut donc **dater** toute affirmation sur les échéances. Ce cours enseigne à classer un système, à qualifier le rôle de l’organisation et à bâtir un dossier de conformité.",
    "sections": [
      {
        "id": "logique",
        "title": "Logique du règlement et champ d’application",
        "blocks": [
          {
            "t": "p",
            "text": "L’AI Act s’applique aux **fournisseurs** qui mettent sur le marché ou mettent en service des systèmes d’IA ou des modèles d’IA à usage général dans l’Union, aux **déployeurs** établis ou situés dans l’Union, et à des acteurs de pays tiers lorsque les **résultats** produits par le système sont utilisés dans l’Union. Il prévoit des exclusions (par exemple usages militaires, de défense et de sécurité nationale, recherche scientifique pure, usages personnels non professionnels)."
          },
          {
            "t": "def",
            "term": "Système d’IA",
            "text": "Système automatisé conçu pour fonctionner à différents niveaux d’autonomie, qui, à partir des données qu’il reçoit, déduit comment générer des résultats (prédictions, contenus, recommandations, décisions) pouvant influencer des environnements physiques ou virtuels."
          },
          {
            "t": "table",
            "head": [
              "Rôle",
              "Définition courte",
              "Exemple"
            ],
            "rows": [
              [
                "**Fournisseur**",
                "Développe un système ou un modèle d’IA, ou le fait développer, et le met sur le marché sous son nom",
                "Éditeur d’une solution de tri de candidatures"
              ],
              [
                "**Déployeur**",
                "Utilise un système d’IA sous sa propre autorité dans un cadre professionnel",
                "Entreprise qui utilise cette solution pour recruter"
              ],
              [
                "**Importateur**",
                "Établi dans l’Union, met sur le marché un système d’un fournisseur établi hors Union",
                "Distributeur européen d’une solution américaine"
              ],
              [
                "**Distributeur**",
                "Met un système à disposition sur le marché sans en être fournisseur ni importateur",
                "Revendeur"
              ],
              [
                "**Mandataire**",
                "Représente dans l’Union un fournisseur établi hors Union",
                "Représentant désigné"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Le rôle peut changer",
            "text": "Un déployeur qui met son nom sur un système à haut risque, en modifie substantiellement la destination ou le modifie substantiellement devient **fournisseur** et assume les obligations correspondantes. La qualification dépend des faits."
          },
          {
            "t": "def",
            "term": "Fournisseur",
            "text": "Personne ou organisation qui développe un système d’IA ou un modèle d’IA à usage général, ou le fait développer, et le met sur le marché sous son nom ou sa marque."
          },
          {
            "t": "def",
            "term": "Déployeur",
            "text": "Personne ou organisation qui utilise un système d’IA sous sa propre autorité, sauf à titre personnel non professionnel."
          }
        ]
      },
      {
        "id": "calendrier",
        "title": "Calendrier d’application (vérifié le 6 décembre 2026)",
        "blocks": [
          {
            "t": "p",
            "text": "Le règlement est entré en vigueur le **1er août 2024** et s’applique de façon **échelonnée**. Un règlement (UE) 2026/1744, dit « omnibus numérique sur l’IA », adopté le 8 juillet 2026, publié le 24 juillet 2026 et entré en vigueur le 27 juillet 2026, a **reporté** certaines échéances."
          },
          {
            "t": "table",
            "head": [
              "Élément",
              "Échéance",
              "Statut de vérification"
            ],
            "rows": [
              [
                "Entrée en vigueur",
                "1er août 2024",
                "Vérifié"
              ],
              [
                "Pratiques interdites et littératie en IA",
                "Depuis le 2 février 2025",
                "Vérifié"
              ],
              [
                "Modèles d’IA à usage général",
                "Depuis le 2 août 2025",
                "Vérifié"
              ],
              [
                "Obligations de transparence (article 50)",
                "Depuis le 2 août 2026, avec un régime transitoire jusqu’au 2 décembre 2026 pour certains systèmes déjà sur le marché",
                "Vérifié"
              ],
              [
                "Nouvelle interdiction (contenus intimes non consentis, abus sexuels sur mineurs)",
                "À partir du 2 décembre 2026",
                "Vérifié"
              ],
              [
                "Systèmes à haut risque de l’annexe III",
                "Reportés du 2 août 2026 au **2 décembre 2027**",
                "Vérifié"
              ],
              [
                "Produits réglementés de l’annexe I",
                "Reportés du 2 août 2027 au **2 août 2028**",
                "Vérifié"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Ce qui reste à relire",
            "text": "Les reformulations de l’obligation de littératie en IA (article 4) et les définitions de petites entreprises à moyenne capitalisation introduites par l’omnibus ont été lues dans un résumé et non dans le texte officiel : relisez le texte consolidé avant d’en tirer une obligation précise."
          }
        ]
      },
      {
        "id": "interdictions",
        "title": "Les pratiques interdites (article 5)",
        "blocks": [
          {
            "t": "p",
            "text": "Certains usages sont jugés inacceptables et interdits. Les listes ci-dessous résument l’article 5 ; certaines interdictions sont assorties d’exceptions étroites à lire dans le texte."
          },
          {
            "t": "list",
            "items": [
              "**Manipulation** subliminale ou trompeuse qui altère le comportement d’une personne de manière préjudiciable.",
              "**Exploitation de vulnérabilités** liées à l’âge, au handicap ou à la situation sociale ou économique.",
              "**Notation sociale** conduisant à un traitement défavorable injustifié ou disproportionné.",
              "**Évaluation du risque de commettre une infraction** fondée uniquement sur le profilage.",
              "**Moissonnage non ciblé** d’images faciales sur internet ou par vidéosurveillance pour constituer des bases de reconnaissance faciale.",
              "**Reconnaissance des émotions** sur le lieu de travail et dans les établissements d’enseignement, sauf raisons médicales ou de sécurité.",
              "**Catégorisation biométrique** déduisant des caractéristiques sensibles (origine, opinions politiques, orientation sexuelle…).",
              "**Identification biométrique à distance en temps réel** dans l’espace public à des fins répressives, sauf exceptions strictement encadrées."
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Réflexe",
            "text": "Avant de qualifier un système à haut risque, vérifiez qu’il ne relève pas d’une pratique interdite : une pratique interdite ne se « met pas en conformité », elle s’arrête."
          }
        ]
      },
      {
        "id": "haut-risque",
        "title": "Systèmes à haut risque",
        "blocks": [
          {
            "t": "p",
            "text": "Un système est à haut risque dans deux cas : il est un **composant de sécurité d’un produit** couvert par la législation d’harmonisation listée à l’annexe I (machines, jouets, dispositifs médicaux…) et soumis à une évaluation de conformité par un tiers, ou il relève d’un **domaine de l’annexe III**."
          },
          {
            "t": "table",
            "head": [
              "Domaines de l’annexe III (exemples)",
              "Cas d’usage typiques"
            ],
            "rows": [
              [
                "Biométrie",
                "Identification, catégorisation, reconnaissance des émotions (là où elles ne sont pas interdites)"
              ],
              [
                "Infrastructures critiques",
                "Gestion de la sécurité de réseaux d’énergie ou de transport"
              ],
              [
                "Éducation et formation",
                "Accès, évaluation des acquis, détection de tricherie"
              ],
              [
                "Emploi et gestion des travailleurs",
                "Tri de candidatures, évaluation, affectation de tâches"
              ],
              [
                "Services essentiels",
                "Évaluation de solvabilité, accès aux prestations, tarification de certaines assurances"
              ],
              [
                "Répression, migration, justice",
                "Évaluation de preuves, de risques, aide à l’examen de demandes"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Un système de l’annexe III peut **échapper** à la qualification de haut risque s’il ne présente pas de risque important pour la santé, la sécurité ou les droits fondamentaux, par exemple parce qu’il exécute une tâche procédurale étroite ; le fournisseur doit alors **documenter** son évaluation, et le profilage de personnes physiques reste toujours à haut risque."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Pas de conclusion sans analyse",
            "text": "La classification dépend de l’usage prévu. Un même modèle de langage peut être un outil de rédaction à risque minimal ou un composant d’un système de tri de candidatures à haut risque."
          }
        ]
      },
      {
        "id": "exigences",
        "title": "Exigences pour les systèmes à haut risque",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Exigence",
              "Article",
              "Contenu et preuve"
            ],
            "rows": [
              [
                "**Système de gestion des risques**",
                "9",
                "Processus continu sur tout le cycle de vie ; registre de risques et mesures"
              ],
              [
                "**Gouvernance des données**",
                "10",
                "Qualité, représentativité, détection de biais des jeux d’entraînement, de validation et de test"
              ],
              [
                "**Documentation technique**",
                "11",
                "Dossier démontrant la conformité, tenu à jour"
              ],
              [
                "**Enregistrement (journalisation)**",
                "12",
                "Journaux automatiques permettant la traçabilité"
              ],
              [
                "**Transparence et information des déployeurs**",
                "13",
                "Notice d’utilisation, performances, limites"
              ],
              [
                "**Contrôle humain**",
                "14",
                "Mesures permettant une supervision effective"
              ],
              [
                "**Exactitude, robustesse et cybersécurité**",
                "15",
                "Résistance aux erreurs et aux attaques (empoisonnement de données, exemples contradictoires…)"
              ],
              [
                "**Système de gestion de la qualité**",
                "17",
                "Procédures, responsabilités, gestion des modifications"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Le fournisseur fait réaliser une **évaluation de la conformité**, établit une **déclaration UE de conformité**, appose le **marquage CE** et **enregistre** le système dans la base de données européenne prévue. Les **déployeurs** utilisent le système conformément à la notice, assurent une **supervision humaine** par des personnes compétentes, contrôlent les données d’entrée sous leur contrôle, conservent les journaux sous leur contrôle et **informent** les personnes concernées. Certains déployeurs réalisent une **analyse d’impact sur les droits fondamentaux** (article 27)."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Lien avec la cybersécurité",
            "text": "L’article 15 oblige à protéger le système contre des attaques spécifiques à l’IA : empoisonnement des données ou du modèle, extraction, évasion. Les cours de la discipline Q (sécurité de l’IA) fournissent les mesures ; l’AI Act fournit l’exigence et la preuve à produire."
          }
        ]
      },
      {
        "id": "transparence-gpai",
        "title": "Transparence et modèles d’IA à usage général",
        "blocks": [
          {
            "t": "p",
            "text": "L’article 50 impose des obligations de **transparence** : informer les personnes qu’elles interagissent avec un système d’IA, marquer de façon lisible par machine les contenus synthétiques (audio, image, vidéo, texte) produits par l’IA, et informer lorsqu’un contenu truqué (hypertrucage) ou un texte d’intérêt public généré par IA est publié, avec des exceptions. Ces obligations s’appliquent depuis le 2 août 2026, avec un régime transitoire jusqu’au 2 décembre 2026 pour certains systèmes déjà sur le marché."
          },
          {
            "t": "p",
            "text": "Les **modèles d’IA à usage général** (grands modèles capables de tâches variées) ont des obligations propres depuis le **2 août 2025** : documentation technique, informations pour les fournisseurs en aval, politique de respect du droit d’auteur et résumé du contenu d’entraînement. Les modèles présentant un **risque systémique** ont des obligations supplémentaires : évaluation de modèle, y compris tests adverses, suivi et déclaration des incidents graves, cybersécurité appropriée."
          },
          {
            "t": "table",
            "head": [
              "Catégorie",
              "Obligation clé"
            ],
            "rows": [
              [
                "Système interagissant avec des personnes",
                "Les informer qu’elles interagissent avec une IA"
              ],
              [
                "Contenus synthétiques",
                "Marquage lisible par machine"
              ],
              [
                "Hypertrucage",
                "Divulgation du caractère artificiel"
              ],
              [
                "Modèle à usage général",
                "Documentation, droit d’auteur, résumé de l’entraînement"
              ],
              [
                "Modèle à risque systémique",
                "Évaluation adverse, incidents graves, cybersécurité"
              ]
            ]
          }
        ]
      },
      {
        "id": "gouvernance-sanctions",
        "title": "Gouvernance, sanctions et lien avec les autres textes",
        "blocks": [
          {
            "t": "p",
            "text": "La gouvernance repose sur le **Bureau européen de l’IA** (au sein de la Commission), un comité européen de l’intelligence artificielle et des **autorités nationales** de surveillance du marché. Les sanctions sont arrêtées par article 99 : jusqu’à **35 millions d’euros ou 7 %** du chiffre d’affaires mondial pour les pratiques interdites ; jusqu’à **15 millions d’euros ou 3 %** pour la plupart des autres manquements aux obligations ; jusqu’à **7,5 millions d’euros ou 1 %** pour la fourniture d’informations inexactes aux autorités. Le montant retenu dépend des circonstances et de la taille de l’entreprise ; des règles plus favorables existent pour les petites entreprises."
          },
          {
            "t": "table",
            "head": [
              "Texte",
              "Articulation avec l’AI Act"
            ],
            "rows": [
              [
                "**RGPD**",
                "S’applique dès que des données personnelles sont traitées : base légale, AIPD, droits des personnes, décision automatisée"
              ],
              [
                "**NIS2 / DORA**",
                "Exigences de cybersécurité et de résilience des entités qui utilisent des systèmes d’IA"
              ],
              [
                "**Cyber Resilience Act**",
                "Produits comportant des éléments numériques, y compris ceux qui embarquent de l’IA"
              ],
              [
                "**Directive sur la responsabilité du fait des produits défectueux**",
                "Le logiciel, y compris les systèmes d’IA, est un produit"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Les plafonds ne sont pas les amendes",
            "text": "Les montants ci-dessus sont des plafonds. Les sanctions effectives dépendent des autorités nationales, des circonstances et de la proportionnalité. Ne les présentez jamais comme des montants automatiques."
          }
        ]
      },
      {
        "id": "plan",
        "title": "Bâtir un dossier de conformité",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Inventorier** les systèmes d’IA utilisés ou fournis (y compris l’IA embarquée dans des outils).",
              "**Qualifier le rôle** pour chaque système : fournisseur, déployeur, importateur, distributeur.",
              "**Vérifier** l’absence de pratique interdite.",
              "**Classer** : haut risque, transparence, risque minimal ; documenter l’analyse et sa date.",
              "**Mesurer l’écart** avec les exigences applicables et les échéances.",
              "**Constituer le dossier** : gestion des risques, données, documentation, journaux, contrôle humain, tests de robustesse et de sécurité.",
              "**Former** les personnes (littératie en IA) et **désigner** les responsabilités.",
              "**Surveiller** après la mise sur le marché et traiter les incidents graves."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : outil de tri de candidatures",
            "blocks": [
              {
                "t": "p",
                "text": "Un éditeur propose un outil qui classe automatiquement des candidatures. L’emploi relève de l’annexe III : **haut risque**. L’éditeur est **fournisseur** (documentation, gestion des risques, évaluation de conformité) ; l’entreprise cliente est **déployeur** (supervision humaine, information des candidats, conservation des journaux). L’éditeur doit aussi documenter les jeux de données et mesurer les biais ; l’échéance applicable est, d’après l’omnibus, le 2 décembre 2027, à reconfirmer sur le texte consolidé."
              }
            ]
          }
        ]
      }
    ],
    "useCases": [
      "Un responsable conformité inventorie les systèmes d’IA de l’entreprise et leur classification.",
      "Un chef de produit détermine si sa fonctionnalité d’IA relève de la transparence ou du haut risque.",
      "Un juriste qualifie le rôle de l’entreprise (fournisseur ou déployeur) pour un modèle personnalisé.",
      "Un ingénieur sécurité de l’IA relie les exigences de l’article 15 à des tests adverses."
    ],
    "commonMistakes": [
      "Classer un système selon la **technologie** (modèle de langage) plutôt que selon l’**usage prévu**.",
      "Ignorer le **changement de rôle** : un déployeur qui modifie substantiellement le système devient fournisseur.",
      "Afficher des **échéances** sans date de vérification, alors que l’omnibus de 2026 les a modifiées.",
      "Penser que le marquage CE ou le respect de l’AI Act **dispense du RGPD**.",
      "Présenter les **plafonds de sanction** comme des amendes automatiques."
    ],
    "bestPractices": [
      "Tenir un **registre des systèmes d’IA** avec rôle, classification, date et responsable.",
      "Vérifier d’abord les **pratiques interdites**, puis le haut risque, puis la transparence.",
      "Documenter dès la conception : **données**, **tests**, **risques**, **supervision humaine**.",
      "Relier les exigences de l’article 15 à des **tests de sécurité** réels de l’IA.",
      "Relire le **texte consolidé** à chaque évolution du calendrier."
    ],
    "keyPoints": [
      "L’AI Act est un règlement fondé sur le risque et sur l’usage, non sur la technologie.",
      "Quatre niveaux : interdit, haut risque, transparence, risque minimal.",
      "Rôles : fournisseur, déployeur, importateur, distributeur, mandataire.",
      "Haut risque annexe III : reporté au 2 décembre 2027 ; annexe I au 2 août 2028 (omnibus 2026).",
      "Transparence article 50 : depuis le 2 août 2026, transitoire jusqu’au 2 décembre 2026 pour certains systèmes.",
      "Plafonds de sanction : 35 M€ ou 7 % ; 15 M€ ou 3 % ; 7,5 M€ ou 1 %."
    ]
  },
  "practice": [
    {
      "id": "classer-systemes",
      "kind": "case",
      "title": "Classer quatre systèmes d’IA",
      "context": [
        {
          "t": "p",
          "text": "Classez chaque système (interdit, haut risque, transparence, risque minimal) et justifiez : **(a)** un assistant de rédaction interne qui reformule des courriels ; **(b)** un agent conversationnel de relation client ; **(c)** un outil qui classe les candidatures à l’embauche ; **(d)** un outil qui déduit l’orientation sexuelle de photographies."
        }
      ],
      "steps": [
        "Classez chaque système.",
        "Justifiez par l’usage prévu et l’article concerné.",
        "Indiquez une obligation clé pour les trois qui restent permis."
      ]
    },
    {
      "id": "roles-chaine",
      "kind": "analysis",
      "title": "Qualifier les rôles dans une chaîne",
      "context": [
        {
          "t": "p",
          "text": "Un laboratoire américain publie un modèle de langage. Une start-up française l’adapte et en fait un système de présélection de dossiers de crédit sous sa marque. Une banque française l’utilise pour ses décisions de prêt aux particuliers."
        }
      ],
      "steps": [
        "Qualifiez le rôle de chaque acteur.",
        "Indiquez la classification du système final.",
        "Dites quelles obligations pèsent sur la start-up et sur la banque."
      ]
    },
    {
      "id": "tests-article-15",
      "kind": "guided",
      "title": "Traduire l’article 15 en tests de sécurité",
      "context": [
        {
          "t": "p",
          "text": "Vous êtes responsable sécurité d’un fournisseur d’un système de tri de candidatures. Vous devez montrer que le système résiste à des attaques propres à l’IA."
        }
      ],
      "steps": [
        "Listez trois menaces propres à l’IA.",
        "Pour chacune, proposez un test et une preuve.",
        "Expliquez comment relier ces preuves au dossier de conformité."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Règlement (UE) 2024/1689 (AI Act) — texte officiel",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
    },
    {
      "title": "Cadre réglementaire de l’intelligence artificielle",
      "source": "Commission européenne",
      "url": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"
    },
    {
      "title": "Intelligence artificielle : ressources",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/intelligence-artificielle"
    }
  ]
};
