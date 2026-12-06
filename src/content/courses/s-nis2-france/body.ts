import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "s-nis2-france",
  "lesson": {
    "intro": "La directive NIS2 élargit fortement le nombre d’organisations tenues d’appliquer des mesures de cybersécurité et d’alerter les autorités en cas d’incident : énergie, transports, santé, infrastructures numériques, administrations, mais aussi gestion de services informatiques, fabrication, chimie, alimentation, services postaux. Elle met en jeu la responsabilité des dirigeants. Comme toute directive, elle s’applique par le droit national : ses obligations exactes dépendent de la loi de transposition de chaque État. Ce cours enseigne à lire la directive, à classer une organisation, à bâtir le plan de conformité et à tenir compte de l’état réel de la transposition française, qu’il faut vérifier à la date de lecture.",
    "sections": [
      {
        "id": "objet-cadre",
        "title": "Objet de la directive et articulation avec le droit national",
        "blocks": [
          {
            "t": "p",
            "text": "La directive (UE) 2022/2555, dite **NIS2**, vise un niveau élevé commun de cybersécurité dans l’Union. Elle remplace la première directive NIS (2016). Elle impose aux États membres d’adopter des stratégies nationales, de désigner des autorités compétentes et des équipes de réponse aux incidents (CSIRT), et d’imposer aux entités concernées des **mesures de gestion des risques** et des **obligations de notification**. La date limite de transposition était le **17 octobre 2024**."
          },
          {
            "t": "callout",
            "kind": "legal",
            "title": "Directive, pas règlement",
            "text": "NIS2 ne s’applique pas directement aux organisations : ce sont les **lois nationales de transposition** qui créent les obligations. Elles peuvent aller au-delà du minimum de la directive. Toute affirmation sur « ce qu’impose NIS2 » doit préciser si elle porte sur la directive ou sur la loi nationale."
          },
          {
            "t": "table",
            "head": [
              "Niveau",
              "Rôle",
              "Exemple"
            ],
            "rows": [
              [
                "Union",
                "Fixe les exigences minimales et la coopération",
                "Directive (UE) 2022/2555, groupe de coopération, ENISA"
              ],
              [
                "État membre",
                "Transpose, désigne les autorités, fixe les sanctions",
                "Loi nationale, autorité compétente, CSIRT"
              ],
              [
                "Entité",
                "Applique les mesures et notifie les incidents",
                "Entreprise, collectivité, établissement de santé"
              ]
            ]
          },
          {
            "t": "def",
            "term": "CSIRT",
            "text": "Équipe de réponse aux incidents de sécurité informatique désignée par un État pour recevoir les notifications, apporter une assistance et diffuser des alertes."
          }
        ]
      },
      {
        "id": "champ",
        "title": "Champ d’application : secteurs et taille",
        "blocks": [
          {
            "t": "p",
            "text": "La directive s’applique aux entités publiques et privées de **secteurs listés** qui sont au moins de **taille moyenne** : en règle générale, les entreprises d’au moins 50 salariés ou dont le chiffre d’affaires annuel ou le total de bilan dépasse 10 millions d’euros, selon les seuils européens de classification des entreprises. Certaines entités sont concernées quelle que soit leur taille (par exemple des fournisseurs de réseaux ou de services de communications électroniques accessibles au public, des prestataires de services de confiance, des registres de noms de domaine)."
          },
          {
            "t": "table",
            "head": [
              "Annexe",
              "Secteurs (exemples)"
            ],
            "rows": [
              [
                "**Annexe I** : secteurs hautement critiques",
                "Énergie, transports, banque, infrastructures des marchés financiers, santé, eau potable, eaux usées, infrastructures numériques, gestion des services TIC (entre entreprises), administration publique, espace"
              ],
              [
                "**Annexe II** : autres secteurs critiques",
                "Services postaux et d’expédition, gestion des déchets, produits chimiques, alimentation, fabrication (dispositifs médicaux, électronique, machines, véhicules…), fournisseurs numériques (places de marché, moteurs de recherche, réseaux sociaux), recherche"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Entités essentielles** : en règle générale, les grandes entités des secteurs de l’annexe I, ainsi que certaines catégories désignées par la directive.",
              "**Entités importantes** : les autres entités concernées, notamment les moyennes entités de l’annexe I et les entités de l’annexe II.",
              "La différence se traduit surtout par le **régime de supervision** et le **niveau des sanctions** ; les obligations de fond sont, pour l’essentiel, communes."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : appliquer le raisonnement",
            "blocks": [
              {
                "t": "p",
                "text": "Un fabricant de machines industrielles de 180 salariés et 60 millions d’euros de chiffre d’affaires relève d’un secteur de l’annexe II (fabrication) : il est de taille moyenne ou grande selon les seuils financiers, donc concerné comme **entité importante**. Un grand hôpital privé (annexe I, santé) est une **entité essentielle**. Une entreprise de 20 salariés et 3 millions d’euros de chiffre d’affaires dans la chimie sort en principe du champ, sauf cas particulier prévu par la loi nationale."
              }
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Vérifier le texte national",
            "text": "Les seuils, les listes de secteurs et les cas d’inclusion à titre exceptionnel peuvent être précisés par la loi de transposition. Concluez toujours sur la base du texte applicable à la date de l’analyse."
          },
          {
            "t": "def",
            "term": "Entité essentielle et entité importante",
            "text": "Catégories de la directive NIS2 selon le secteur et la taille : les entités essentielles sont, en règle générale, les grandes entités des secteurs de l’annexe I ; les entités importantes sont les autres entités concernées."
          }
        ]
      },
      {
        "id": "gouvernance",
        "title": "Gouvernance et responsabilité des dirigeants (article 20)",
        "blocks": [
          {
            "t": "p",
            "text": "Les **organes de direction** des entités doivent **approuver** les mesures de gestion des risques de cybersécurité, en **superviser la mise en œuvre** et peuvent être tenus **responsables** des manquements. Ils sont tenus de suivre des **formations** et d’encourager des formations régulières du personnel. La cybersécurité cesse d’être un sujet purement technique : elle devient une responsabilité de gouvernance."
          },
          {
            "t": "list",
            "items": [
              "**Approuver** formellement la politique et les mesures (décision datée, consignée).",
              "**Suivre** des indicateurs et des rapports périodiques du RSSI.",
              "**Se former** et conserver la trace des formations.",
              "**Allouer** les ressources nécessaires et arbitrer le risque résiduel."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Preuve de gouvernance",
            "text": "Comptes rendus de comité, validation signée de la politique, tableau de bord présenté à la direction, attestations de formation : ce sont les premières pièces qu’une autorité demandera."
          }
        ]
      },
      {
        "id": "mesures-article-21",
        "title": "Les mesures de gestion des risques (article 21)",
        "blocks": [
          {
            "t": "p",
            "text": "L’article 21 impose des mesures **appropriées et proportionnées**, techniques, opérationnelles et organisationnelles, fondées sur une approche **tous risques**, en tenant compte de l’état de l’art, du coût de mise en œuvre, de la taille de l’entité et de la probabilité et de la gravité des incidents. Il liste un minimum de dix domaines."
          },
          {
            "t": "table",
            "head": [
              "Domaine de l’article 21",
              "Mesure concrète",
              "Preuve"
            ],
            "rows": [
              [
                "Politiques d’analyse des risques et de sécurité des systèmes",
                "Méthode de risques, politique de sécurité",
                "Politique approuvée, registre de risques"
              ],
              [
                "Gestion des incidents",
                "Procédure, rôles, outils de détection",
                "Procédure, retours d’expérience"
              ],
              [
                "Continuité d’activité (sauvegardes, reprise, gestion de crise)",
                "Plans, sauvegardes testées, exercices",
                "Rapports d’exercice"
              ],
              [
                "Sécurité de la chaîne d’approvisionnement",
                "Évaluation et contrats des fournisseurs",
                "Clauses, évaluations"
              ],
              [
                "Sécurité de l’acquisition, du développement et de la maintenance, y compris gestion des vulnérabilités",
                "Développement sécurisé, correctifs, divulgation",
                "Procédures, journaux de correctifs"
              ],
              [
                "Évaluation de l’efficacité des mesures",
                "Audits, tests, indicateurs",
                "Rapports d’audit et de tests"
              ],
              [
                "Cyberhygiène de base et formation",
                "Sensibilisation, bonnes pratiques",
                "Plan et registre de formation"
              ],
              [
                "Politiques de cryptographie et de chiffrement",
                "Choix d’algorithmes, gestion des clés",
                "Politique, inventaire des clés"
              ],
              [
                "Sécurité des ressources humaines, contrôle d’accès, gestion des actifs",
                "Droits d’accès, inventaire, procédures d’arrivée et de départ",
                "Revues de droits, inventaire"
              ],
              [
                "Authentification multifacteur et communications sécurisées",
                "MFA, canaux protégés, communications d’urgence",
                "Configuration, périmètre couvert"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Lien avec les normes",
            "text": "Un système de management certifié ISO/IEC 27001 couvre une grande partie de ces domaines. Il faut néanmoins vérifier chaque domaine un par un, notamment la chaîne d’approvisionnement, la gouvernance et la notification, qui ont des exigences propres. Cette correspondance est une aide, pas une présomption de conformité."
          }
        ]
      },
      {
        "id": "chaine-approvisionnement",
        "title": "La chaîne d’approvisionnement",
        "blocks": [
          {
            "t": "p",
            "text": "Les entités doivent tenir compte des **vulnérabilités propres à chaque fournisseur direct** et de la **qualité globale des produits** et des pratiques de cybersécurité de leurs fournisseurs, y compris leurs procédures de développement sécurisé. Les entités doivent aussi prendre en compte les résultats des évaluations coordonnées des risques de chaînes d’approvisionnement critiques menées au niveau européen."
          },
          {
            "t": "list",
            "items": [
              "**Cartographier** les fournisseurs et classer leur criticité.",
              "**Contractualiser** : exigences de sécurité, notification d’incident, droit d’audit, sous-traitance ultérieure.",
              "**Évaluer** : questionnaires, certifications utiles (en vérifiant le périmètre), tests.",
              "**Surveiller** : alertes, changements de contrôle, fin de service."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : fournisseur d’infogérance",
            "blocks": [
              {
                "t": "p",
                "text": "Un opérateur de santé confie la supervision de son réseau à un prestataire. Le contrat impose un délai de notification d’incident compatible avec les 24 heures de l’alerte précoce (par exemple 12 heures), un droit d’audit, la gestion des accès à privilèges et la réversibilité. Sans cela, l’entité ne pourrait pas tenir ses propres délais."
              }
            ]
          }
        ]
      },
      {
        "id": "notification",
        "title": "Notification des incidents (article 23)",
        "blocks": [
          {
            "t": "p",
            "text": "Une entité notifie sans retard injustifié à son CSIRT ou à l’autorité compétente tout **incident important**. Un incident est important s’il a causé ou est susceptible de causer une perturbation opérationnelle grave ou des pertes financières pour l’entité, ou s’il a affecté ou est susceptible d’affecter d’autres personnes en causant un dommage matériel, corporel ou moral considérable. La directive prévoit une notification en **plusieurs temps**."
          },
          {
            "t": "table",
            "head": [
              "Étape",
              "Délai",
              "Contenu"
            ],
            "rows": [
              [
                "**Alerte précoce**",
                "Sans retard injustifié, dans les **24 heures** après avoir pris connaissance de l’incident",
                "Suspicion d’acte illicite ou malveillant, impact transfrontière possible"
              ],
              [
                "**Notification d’incident**",
                "Dans les **72 heures** après avoir pris connaissance",
                "Évaluation initiale : gravité, impact, indicateurs de compromission"
              ],
              [
                "**Rapport intermédiaire**",
                "À la demande du CSIRT ou de l’autorité",
                "Mises à jour de situation"
              ],
              [
                "**Rapport final**",
                "Au plus tard **un mois** après la notification d’incident",
                "Description détaillée, type de menace, cause profonde, mesures d’atténuation, impact transfrontière"
              ],
              [
                "**Rapport de progression**",
                "Si l’incident est toujours en cours à l’échéance du rapport final",
                "État actuel ; rapport final dans le mois suivant la gestion de l’incident"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Ne pas confondre",
            "text": "Un même incident peut déclencher plusieurs notifications : NIS2 au CSIRT ou à l’autorité, RGPD à l’autorité de protection des données si des données personnelles sont concernées, et d’autres obligations sectorielles (DORA pour le secteur financier). Ces canaux, contenus et délais sont **distincts** : prévoyez un tableau de décision."
          },
          {
            "t": "p",
            "text": "L’entité peut aussi devoir informer **les destinataires de ses services** susceptibles d’être affectés par une cybermenace importante, avec les mesures qu’ils peuvent prendre."
          }
        ]
      },
      {
        "id": "supervision-sanctions",
        "title": "Supervision et sanctions",
        "blocks": [
          {
            "t": "p",
            "text": "Les autorités disposent de pouvoirs de supervision : inspections, audits de sécurité, demandes d’informations, analyses. Pour les **entités essentielles**, la supervision est dite **ex ante** (contrôles proactifs, y compris sur place). Pour les **entités importantes**, elle est **ex post** : elle intervient en présence d’éléments indiquant un manquement."
          },
          {
            "t": "table",
            "head": [
              "Catégorie",
              "Plafond minimal d’amende administrative prévu par la directive"
            ],
            "rows": [
              [
                "Entités essentielles",
                "Au moins **10 millions d’euros** ou **2 %** du chiffre d’affaires annuel mondial, le montant le plus élevé étant retenu"
              ],
              [
                "Entités importantes",
                "Au moins **7 millions d’euros** ou **1,4 %** du chiffre d’affaires annuel mondial, le montant le plus élevé étant retenu"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Ces plafonds sont ceux que les États membres doivent prévoir au minimum ; les montants effectifs dépendent de la loi nationale et des circonstances. Les autorités peuvent aussi ordonner des mesures correctrices, et, pour les entités essentielles, demander la suspension temporaire de certifications ou d’autorisations ou d’interdire temporairement à une personne d’exercer des responsabilités de direction, dans les conditions prévues."
          }
        ]
      },
      {
        "id": "france",
        "title": "La situation en France : transposition et état à vérifier",
        "blocks": [
          {
            "t": "callout",
            "kind": "warn",
            "title": "Statut non confirmé",
            "text": "D’après des sources secondaires concordantes consultées le 6 décembre 2026, le projet de loi français de transposition (« résilience des infrastructures critiques et renforcement de la cybersécurité ») a été adopté par le Sénat en mars 2025, puis par l’Assemblée nationale en première lecture le 17 novembre 2026, et la Commission européenne a saisi la Cour de justice de l’Union européenne en juillet 2026 contre plusieurs États membres, dont la France, pour défaut de transposition. **Aucune promulgation n’a pu être confirmée.** Vérifiez l’état sur Légifrance et sur les sites du Parlement avant de conclure."
          },
          {
            "t": "p",
            "text": "En attendant une loi publiée, les organisations françaises ne peuvent pas se voir opposer directement la directive, mais elles ont intérêt à anticiper : les exigences sont connues, les clients et partenaires les demandent déjà, et les règles de sécurité sectorielles existantes (par exemple pour les opérateurs d’importance vitale) continuent de s’appliquer. Le projet de loi vise à confier un rôle central à l’ANSSI ; les détails (seuils, liste des entités, calendrier, sanctions) sont à lire dans le **texte adopté et publié**."
          },
          {
            "t": "list",
            "items": [
              "**Anticiper** : cartographier le périmètre probable, évaluer l’écart avec les mesures de l’article 21.",
              "**Ne pas affirmer** de date d’application ou de montant de sanction nationale sans texte publié.",
              "**Dater** chaque conclusion et prévoir une revue à chaque étape parlementaire."
            ]
          }
        ]
      },
      {
        "id": "plan-conformite",
        "title": "Bâtir un plan de mise en conformité",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Qualifier** l’organisation : secteur, taille, activités, filiales, classification probable.",
              "**Cartographier** les systèmes et services critiques et les fournisseurs.",
              "**Mesurer l’écart** par domaine de l’article 21, avec des preuves existantes.",
              "**Définir la gouvernance** : approbation par la direction, comité, indicateurs, formation des dirigeants.",
              "**Préparer la notification** : critères d’incident important, chaîne d’escalade, modèles, astreinte.",
              "**Planifier** les actions priorisées, avec échéances, responsables et budget.",
              "**Auditer et tester** : exercice de crise incluant la notification."
            ]
          },
          {
            "t": "table",
            "head": [
              "Livrable",
              "Contenu"
            ],
            "rows": [
              [
                "Note de qualification",
                "Secteur, taille, classification, hypothèses et date"
              ],
              [
                "Analyse d’écart",
                "Domaine, état actuel, preuve, écart, action"
              ],
              [
                "Procédure de notification",
                "Critères, délais, destinataires, modèles, responsabilités"
              ],
              [
                "Plan d’actions",
                "Priorités, échéances, propriétaires, budget"
              ],
              [
                "Dossier de preuves",
                "Politiques, comptes rendus, rapports, journaux"
              ]
            ]
          }
        ]
      }
    ],
    "useCases": [
      "Un RSSI établit la note de qualification de son groupe et identifie les filiales concernées.",
      "Un responsable conformité construit la procédure de notification en 24 heures, 72 heures et un mois, articulée avec la procédure RGPD.",
      "Un acheteur renforce les clauses de sécurité et de notification des contrats avec les prestataires critiques.",
      "Un consultant mène une analyse d’écart article 21 et la présente au comité de direction."
    ],
    "commonMistakes": [
      "Dire que NIS2 « s’applique » à une organisation française sans préciser l’état de la loi de transposition.",
      "Confondre **entité essentielle** et **entité importante** et ignorer que le régime de supervision diffère.",
      "Faire peser la notification sur le seul service informatique, sans circuit de décision ni astreinte.",
      "Considérer qu’une **certification ISO/IEC 27001** suffit à tout couvrir.",
      "Négliger les **contrats des fournisseurs**, qui conditionnent la capacité à tenir les délais."
    ],
    "bestPractices": [
      "Rédiger une **note de qualification** datée, révisée à chaque évolution du texte national.",
      "Associer la **direction** : approbation, indicateurs, formation, arbitrage du risque résiduel.",
      "Tester la **notification** par un exercice de crise chronométré.",
      "Préparer un **tableau de décision** des notifications (NIS2, RGPD, sectorielles) pour un même incident.",
      "Exiger des fournisseurs critiques des **délais de notification** compatibles avec les vôtres."
    ],
    "keyPoints": [
      "NIS2 est une directive : les obligations exactes viennent de la loi nationale de transposition.",
      "Secteurs des annexes I et II, taille au moins moyenne ; essentielle ou importante selon le cas.",
      "Les organes de direction approuvent, supervisent et peuvent être tenus responsables.",
      "Article 21 : au moins dix domaines de mesures, approche tous risques.",
      "Notification : alerte précoce sous 24 heures, notification sous 72 heures, rapport final sous un mois.",
      "Statut français non confirmé au 6 décembre 2026 : à vérifier sur Légifrance."
    ]
  },
  "practice": [
    {
      "id": "qualifier-entite",
      "kind": "case",
      "title": "Qualifier trois organisations",
      "context": [
        {
          "t": "p",
          "text": "Pour chaque organisation, indiquez si elle semble relever de NIS2 et dans quelle catégorie, en justifiant : **(a)** un hôpital privé de 600 salariés ; **(b)** un éditeur de logiciels de gestion de 40 salariés qui réalise 6 millions d’euros de chiffre d’affaires ; **(c)** un fabricant de dispositifs médicaux de 300 salariés."
        }
      ],
      "steps": [
        "Identifiez le secteur et l’annexe concernée.",
        "Appliquez le critère de taille.",
        "Concluez : hors champ, entité importante ou essentielle, avec une réserve sur le texte national."
      ]
    },
    {
      "id": "chronologie-notification",
      "kind": "analysis",
      "title": "Dérouler la chronologie d’une notification",
      "context": [
        {
          "t": "p",
          "text": "Un opérateur de transport (entité essentielle) détecte mardi à 9 h un rançongiciel qui chiffre les serveurs de planification et interrompt les opérations. Des données de salariés ont aussi été exfiltrées. L’incident est considéré comme important."
        }
      ],
      "steps": [
        "Donnez l’échéancier de notification NIS2 à partir de mardi 9 h.",
        "Dites quelles autres obligations sont déclenchées.",
        "Indiquez trois éléments à préparer avant l’incident pour tenir ces délais."
      ]
    },
    {
      "id": "ecart-article-21",
      "kind": "guided",
      "title": "Mener une analyse d’écart sur trois domaines de l’article 21",
      "context": [
        {
          "t": "p",
          "text": "Une société de logistique de taille moyenne dispose d’une politique de sécurité signée il y a trois ans, de sauvegardes quotidiennes jamais restaurées, d’une authentification multifacteur pour les administrateurs uniquement, et de contrats fournisseurs sans clause de notification d’incident."
        }
      ],
      "steps": [
        "Pour la continuité, l’authentification et la chaîne d’approvisionnement, indiquez l’état, l’écart et une action.",
        "Proposez la preuve attendue pour clore chaque écart.",
        "Classez les actions par priorité."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Directive (UE) 2022/2555 (NIS2) — texte officiel",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/dir/2022/2555/oj"
    },
    {
      "title": "Ressources sur NIS2",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/"
    },
    {
      "title": "Cybersécurité et NIS2",
      "source": "ENISA",
      "url": "https://www.enisa.europa.eu/"
    }
  ]
};
