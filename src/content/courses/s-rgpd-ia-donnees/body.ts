import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "s-rgpd-ia-donnees",
  "lesson": {
    "intro": "Le RGPD s’applique à l’IA comme à tout traitement de données personnelles : il n’existe pas de régime d’exception parce qu’un modèle « apprend ». Mais l’IA pose des questions que les traitements classiques posent peu : sur quelle base entraîner un modèle avec des données collectées pour autre chose ? Que devient une donnée personnelle une fois « absorbée » par un modèle ? Qui est responsable quand on utilise le modèle d’un fournisseur ? Que faire quand un salarié colle un dossier client dans un assistant ? Ce cours donne une méthode pour répondre à ces questions **phase par phase**, avec les articles à citer et les preuves à produire. Les positions des autorités (CNIL, comité européen de la protection des données) évoluent : les textes cités ici ne sont pas reproduits et doivent être relus à la date d’usage.",
    "sections": [
      {
        "id": "cartographie",
        "title": "Cartographier les traitements d’un projet d’IA",
        "blocks": [
          {
            "t": "p",
            "text": "Un projet d’IA n’est pas un traitement mais **une chaîne de traitements**, chacun avec sa finalité, sa base légale, ses données et ses acteurs. La première étape consiste à les décrire séparément."
          },
          {
            "t": "table",
            "head": [
              "Phase",
              "Traitement",
              "Données personnelles possibles",
              "Question principale"
            ],
            "rows": [
              [
                "**Constitution du jeu de données**",
                "Collecte, nettoyage, annotation",
                "Données clients, salariés, contenus publics collectés",
                "Base légale, compatibilité avec la finalité d’origine, minimisation"
              ],
              [
                "**Entraînement ou réglage**",
                "Apprentissage du modèle",
                "Le jeu précédent",
                "Mémorisation, durée de conservation, sécurité du jeu"
              ],
              [
                "**Évaluation et tests**",
                "Mesure des performances et des biais",
                "Échantillons réels ou synthétiques",
                "Accès, anonymisation, durée"
              ],
              [
                "**Déploiement et inférence**",
                "Utilisation par les personnes",
                "Prompts, documents fournis, résultats",
                "Information, droits, sécurité, transferts"
              ],
              [
                "**Journalisation et amélioration**",
                "Conservation et réutilisation des échanges",
                "Conversations, retours",
                "Finalité, durée, réutilisation pour l’entraînement"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Donnée personnelle dans un modèle",
            "text": "Information relative à une personne identifiable qui peut se trouver dans les données d’entraînement, dans les entrées et sorties d’un système, et, selon les cas, être mémorisée par le modèle au point de pouvoir en être extraite."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Pas de traitement « global »",
            "text": "Une seule base légale ne couvre pas toute la chaîne. Une donnée collectée pour exécuter un contrat n’est pas automatiquement utilisable pour entraîner un modèle : il faut examiner la compatibilité des finalités et, au besoin, une nouvelle base."
          }
        ]
      },
      {
        "id": "roles",
        "title": "Qualifier les rôles autour d’un modèle",
        "blocks": [
          {
            "t": "p",
            "text": "Les rôles du RGPD (responsable de traitement, sous-traitant, responsables conjoints) se déterminent selon les faits : qui décide des finalités et des moyens ? Le fournisseur d’un modèle accessible par API est souvent **sous-traitant** pour l’inférence, mais peut être **responsable** pour ses propres finalités (amélioration du modèle, sécurité, facturation). Le contrat doit trancher et refléter la réalité."
          },
          {
            "t": "table",
            "head": [
              "Situation",
              "Qualification probable",
              "À vérifier"
            ],
            "rows": [
              [
                "Une entreprise envoie des données clients à un modèle hébergé pour résumer des échanges",
                "Entreprise : responsable ; fournisseur : sous-traitant pour ce traitement",
                "Contrat de l’article 28, instructions, sous-traitants ultérieurs, lieu de traitement"
              ],
              [
                "Le fournisseur réutilise les entrées pour entraîner son modèle",
                "Fournisseur : responsable pour cette finalité",
                "Base légale du fournisseur, information, possibilité de désactiver"
              ],
              [
                "Deux organisations entraînent ensemble un modèle commun sur leurs données",
                "Responsables conjoints",
                "Accord de l’article 26, répartition des rôles"
              ],
              [
                "Une entreprise entraîne son propre modèle sur ses données",
                "Responsable (et fournisseur au sens de l’AI Act selon le cas)",
                "Obligations propres du RGPD et de l’AI Act"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Deux « fournisseurs » à ne pas confondre",
            "text": "Le « fournisseur » de l’AI Act (celui qui met un système d’IA sur le marché) et le « sous-traitant » du RGPD (celui qui traite pour le compte d’un autre) sont deux qualifications distinctes, qui peuvent coïncider ou non."
          }
        ]
      },
      {
        "id": "base-legale",
        "title": "Base légale, finalité et minimisation",
        "blocks": [
          {
            "t": "p",
            "text": "Pour chaque phase, on choisit **avant** le traitement une base légale parmi celles de l’article 6, on définit une finalité déterminée et on applique la minimisation. L’**intérêt légitime** est souvent évoqué pour l’entraînement, mais il suppose une **mise en balance documentée** : intérêt poursuivi, nécessité, et impact sur les personnes et leurs attentes raisonnables. Il n’est pas un passe-droit."
          },
          {
            "t": "table",
            "head": [
              "Question de la mise en balance",
              "Éléments à documenter"
            ],
            "rows": [
              [
                "L’intérêt est-il légitime et précis ?",
                "Objectif décrit, bénéfice attendu"
              ],
              [
                "Le traitement est-il nécessaire ?",
                "Alternatives moins intrusives écartées (données synthétiques, anonymisées, échantillon réduit)"
              ],
              [
                "Quel impact pour les personnes ?",
                "Nature des données, risques de mémorisation, d’inférence, de réutilisation"
              ],
              [
                "Quelles attentes raisonnables ?",
                "Contexte de collecte, information donnée"
              ],
              [
                "Quelles mesures réduisent l’impact ?",
                "Filtrage, pseudonymisation, droit d’opposition simple, limitation de la mémorisation"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Compatibilité des finalités** : réutiliser pour l’entraînement des données collectées pour autre chose exige d’examiner le lien, le contexte, la nature des données et les garanties.",
              "**Données publiques** : leur accessibilité en ligne ne les rend pas libres de toute règle ; le RGPD s’applique aux données personnelles collectées sur Internet.",
              "**Catégories particulières** (santé, opinions…) : interdites sauf exception de l’article 9 ; à exclure du jeu sauf justification solide.",
              "**Minimisation** : ne conserver que ce qui est nécessaire ; supprimer ou masquer les identifiants directs."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Positions des autorités à relire",
            "text": "Le comité européen de la protection des données et la CNIL ont publié des avis et des recommandations sur l’IA et le RGPD. Leur contenu précis n’a pas pu être relu dans cette session : consultez les sites officiels avant de fonder une décision sur une position particulière."
          },
          {
            "t": "def",
            "term": "Intérêt légitime",
            "text": "Base légale de l’article 6 qui suppose un intérêt précis, la nécessité du traitement et une mise en balance documentée avec les droits, les intérêts et les attentes raisonnables des personnes."
          }
        ]
      },
      {
        "id": "prompts",
        "title": "Données personnelles dans les prompts et les journaux",
        "blocks": [
          {
            "t": "p",
            "text": "Chaque fois qu’une personne colle un courriel, un dossier ou une liste de clients dans un assistant, un **traitement** a lieu et, si l’outil est externe, une **communication à un sous-traitant ou à un tiers**. Sans règle, c’est la première source de fuite de données personnelles liée à l’IA."
          },
          {
            "t": "list",
            "items": [
              "**Outils approuvés** : liste d’assistants validés, avec contrat de sous-traitance, lieu de traitement, durée de conservation et position sur la réutilisation pour l’entraînement.",
              "**Règles d’usage** : données interdites dans les outils non validés (santé, données sensibles, dossiers clients complets).",
              "**Filtrage et masquage** : détection automatique des identifiants avant envoi, pseudonymisation quand c’est possible.",
              "**Durée et accès** : conservation des échanges limitée, accès restreint, suppression à la demande.",
              "**Information** : les personnes dont les données sont traitées sont informées de l’usage d’outils d’IA lorsque c’est pertinent."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : un résumé de courriels clients",
            "blocks": [
              {
                "t": "p",
                "text": "Un service client utilise un assistant pour résumer des échanges. Avant le déploiement : contrat avec le fournisseur (sous-traitant, pas de réutilisation pour l’entraînement, hébergement dans l’Union), filtrage des numéros de carte et de santé, durée de conservation de 30 jours, mise à jour du registre et de la notice d’information, et formation des utilisateurs."
              }
            ]
          }
        ]
      },
      {
        "id": "aipd",
        "title": "L’analyse d’impact pour un système d’IA",
        "blocks": [
          {
            "t": "p",
            "text": "Un système d’IA qui évalue des personnes, traite des données sensibles ou à grande échelle, ou prend des décisions affectant les personnes, relève souvent du cas d’**analyse d’impact (AIPD)** : évaluation systématique fondée sur un traitement automatisé, catégories particulières à grande échelle, surveillance. L’AIPD se conduit **avant** le déploiement et se met à jour."
          },
          {
            "t": "table",
            "head": [
              "Étape de l’AIPD",
              "Spécificités pour l’IA"
            ],
            "rows": [
              [
                "Décrire le traitement",
                "Phases, données, modèle, fournisseur, flux, durées"
              ],
              [
                "Nécessité et proportionnalité",
                "Base légale par phase, alternatives (données synthétiques), minimisation"
              ],
              [
                "Risques pour les personnes",
                "Biais et discrimination, erreurs, mémorisation et extraction, inférences sensibles, décisions injustifiées, perte de contrôle"
              ],
              [
                "Mesures",
                "Qualité et représentativité des données, tests de biais, supervision humaine, filtrage, journalisation, sécurité contre les attaques propres à l’IA"
              ],
              [
                "Avis du DPO et consultation",
                "Consulter l’autorité si un risque élevé subsiste"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Un seul dossier, plusieurs usages",
            "text": "L’AIPD du RGPD (risque pour les personnes) et l’analyse d’impact sur les droits fondamentaux de l’AI Act (pour certains déployeurs de systèmes à haut risque) se recoupent : préparez un dossier unique, en gardant les rubriques propres à chaque texte."
          }
        ]
      },
      {
        "id": "droits-decisions",
        "title": "Droits des personnes et décisions automatisées",
        "blocks": [
          {
            "t": "p",
            "text": "Les droits du RGPD s’appliquent aux traitements d’IA, avec des difficultés pratiques. **Accès** : fournir les données traitées, y compris celles utilisées dans des échanges et journaux. **Rectification** : corriger une donnée inexacte à la source et, quand une sortie du système est inexacte, trouver un moyen d’y remédier (correction, filtre, refus). **Effacement** : supprimer des jeux de données et des journaux ; l’effacement d’une donnée « absorbée » dans un modèle est plus difficile et doit être anticipé dès la conception (minimisation, tests de mémorisation, possibilité de réentraîner). **Opposition** : respecter l’opposition au traitement fondé sur l’intérêt légitime."
          },
          {
            "t": "p",
            "text": "L’**article 22** protège les personnes contre les décisions fondées **exclusivement** sur un traitement automatisé produisant des effets juridiques ou les affectant de manière significative, sauf exceptions encadrées (exécution d’un contrat, loi, consentement explicite) assorties de garanties : intervention humaine, possibilité d’exprimer son point de vue et de contester. Une supervision humaine de pure forme ne suffit pas à sortir du champ de l’article 22."
          },
          {
            "t": "table",
            "head": [
              "Situation",
              "Analyse"
            ],
            "rows": [
              [
                "Un modèle propose un score, un recruteur décide après examen réel",
                "Pas de décision exclusivement automatisée si l’intervention humaine est réelle"
              ],
              [
                "Un modèle refuse automatiquement une demande de crédit en ligne",
                "Décision automatisée : exceptions et garanties de l’article 22 à examiner"
              ],
              [
                "Un recruteur valide 98 % des classements sans examen",
                "Intervention de pure forme : risque d’être considérée comme décision automatisée"
              ]
            ]
          }
        ]
      },
      {
        "id": "securite-transferts",
        "title": "Sécurité, transferts et articulation avec l’AI Act",
        "blocks": [
          {
            "t": "p",
            "text": "L’article 32 impose une sécurité adaptée au risque. Pour l’IA, il faut ajouter les attaques propres : **extraction** d’informations mémorisées, **inversion** du modèle, injection de requêtes qui fait fuiter des données, empoisonnement du jeu. Les **transferts hors de l’Union** (hébergement du modèle, support à distance) suivent le chapitre V du RGPD : décision d’adéquation, garanties appropriées, dérogations. Les cours de sécurité de l’IA donnent les mesures ; le RGPD donne l’exigence de les proportionner au risque et de les prouver."
          },
          {
            "t": "table",
            "head": [
              "Sujet",
              "RGPD",
              "AI Act"
            ],
            "rows": [
              [
                "Nature du texte",
                "Règlement : protection des données personnelles",
                "Règlement : exigences sur les systèmes d’IA selon le risque"
              ],
              [
                "Base légale",
                "Exigée (article 6)",
                "N’en est pas une : l’AI Act ne rend pas un traitement licite"
              ],
              [
                "Données",
                "Minimisation, exactitude, conservation",
                "Gouvernance des données des systèmes à haut risque (qualité, biais)"
              ],
              [
                "Analyse d’impact",
                "AIPD (risque pour les personnes)",
                "Analyse d’impact sur les droits fondamentaux pour certains déployeurs"
              ],
              [
                "Incidents",
                "Violation de données (72 heures)",
                "Incidents graves pour les systèmes à haut risque (délais à relire)"
              ],
              [
                "Autorités",
                "Autorités de protection des données",
                "Autorités de surveillance du marché et Bureau de l’IA"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Règle d’articulation",
            "text": "Le respect de l’AI Act ne dispense pas du RGPD, et inversement. Un même système peut relever des deux : on conduit les analyses en parallèle et on date les conclusions, car le calendrier de l’AI Act a été modifié en 2026 (haut risque de l’annexe III reporté au 2 décembre 2027)."
          }
        ]
      }
    ],
    "useCases": [
      "Un DPO analyse un projet de modèle entraîné sur des échanges clients et documente la mise en balance.",
      "Un RSSI rédige la politique d’usage des assistants d’IA et la liste des outils approuvés.",
      "Un chef de projet prépare l’AIPD d’un système de présélection de candidatures.",
      "Un juriste traite une demande d’effacement relative à des données utilisées pour réentraîner un modèle."
    ],
    "commonMistakes": [
      "Croire qu’une **seule base légale** couvre toute la chaîne, de l’entraînement à l’inférence.",
      "Considérer que des **données publiques** ou **anonymisées** par un simple retrait du nom sont libres de toute règle.",
      "Laisser des **données clients** dans des assistants non validés sans contrat ni règle.",
      "Se contenter d’une **validation humaine de pure forme** pour échapper à l’article 22.",
      "Traiter l’**AI Act** comme une base légale ou comme un substitut au RGPD."
    ],
    "bestPractices": [
      "Décrire **chaque phase** du projet (jeu, entraînement, test, inférence, journaux) séparément.",
      "Documenter une **mise en balance** avant d’invoquer l’intérêt légitime.",
      "Publier une **liste d’outils approuvés** et des règles d’usage pour les prompts.",
      "Réaliser l’**AIPD avant le déploiement** et la mettre à jour.",
      "Prévoir dès la conception comment **répondre aux droits** (suppression, réentraînement, correction)."
    ],
    "keyPoints": [
      "Un projet d’IA est une chaîne de traitements : une base légale par phase.",
      "Le fournisseur d’un modèle est souvent sous-traitant pour l’inférence et peut être responsable pour ses propres finalités.",
      "L’intérêt légitime exige une mise en balance documentée.",
      "Les prompts contiennent des données personnelles : outils approuvés, filtrage, durée.",
      "AIPD avant déploiement ; article 22 pour les décisions exclusivement automatisées.",
      "RGPD et AI Act s’appliquent en parallèle ; l’AI Act n’est pas une base légale."
    ]
  },
  "practice": [
    {
      "id": "aipd-simplifiee",
      "kind": "guided",
      "title": "Réaliser une AIPD simplifiée",
      "context": [
        {
          "t": "p",
          "text": "Une entreprise de 400 salariés déploie un outil d’IA qui classe automatiquement les candidatures à partir des CV et de lettres de motivation, hébergé chez un fournisseur extérieur. Les recruteurs consultent le classement."
        }
      ],
      "steps": [
        "Décrivez le traitement et ses phases.",
        "Listez cinq risques pour les personnes.",
        "Proposez des mesures et dites si l’article 22 est en jeu."
      ]
    },
    {
      "id": "chaine-bases-legales",
      "kind": "case",
      "title": "Choisir une base légale par phase",
      "context": [
        {
          "t": "p",
          "text": "Un éditeur de logiciel de support souhaite entraîner un modèle de classement de tickets à partir de tickets de ses clients, collectés pour fournir le service. Il enverra aussi des extraits des tickets à un fournisseur de modèle hébergé."
        }
      ],
      "steps": [
        "Identifiez les phases et les rôles.",
        "Proposez une base légale ou une démarche pour chaque phase.",
        "Indiquez les garanties."
      ]
    },
    {
      "id": "politique-prompts",
      "kind": "analysis",
      "title": "Rédiger une politique d’usage des prompts",
      "context": [
        {
          "t": "p",
          "text": "Des salariés collent régulièrement des courriels clients dans un assistant en ligne gratuit. Vous devez corriger la situation sans paralyser le travail."
        }
      ],
      "steps": [
        "Identifiez les risques RGPD.",
        "Proposez une politique d’usage en cinq règles.",
        "Proposez des preuves de mise en œuvre."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Règlement (UE) 2016/679 — texte officiel",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    },
    {
      "title": "Intelligence artificielle : ressources et recommandations",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/intelligence-artificielle"
    },
    {
      "title": "Lignes directrices et avis",
      "source": "Comité européen de la protection des données",
      "url": "https://www.edpb.europa.eu/"
    }
  ]
};
