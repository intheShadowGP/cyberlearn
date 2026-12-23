import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "s-dora-resilience",
  "lesson": {
    "intro": "Les banques, assurances, entreprises d’investissement, établissements de paiement, prestataires de services sur crypto-actifs et d’autres acteurs financiers dépendent entièrement de leurs systèmes d’information et de prestataires numériques. Le règlement DORA (règlement (UE) 2022/2554) harmonise les exigences de **résilience opérationnelle numérique** pour tout le secteur financier de l’Union. Contrairement à NIS2, c’est un **règlement** : il s’applique directement, depuis le **17 janvier 2025**. Ce cours en donne la structure, les points d’attention pratiques et la manière de le relier aux autres textes. Les chiffres précis (délais de notification, fréquence de certains tests, sanctions) sont à relire dans le texte officiel et ses actes délégués : ils n’ont pas pu être relus lors de la dernière vérification du cours.",
    "sections": [
      {
        "id": "cadre",
        "title": "Nature du texte et champ d’application",
        "blocks": [
          {
            "t": "p",
            "text": "DORA est un **règlement** : texte identique dans tous les États membres, directement applicable. Il couvre un large éventail d’**entités financières** (établissements de crédit, entreprises d’investissement, établissements de paiement et de monnaie électronique, entreprises d’assurance et de réassurance, gestionnaires de fonds, prestataires de services sur crypto-actifs, infrastructures de marché, agences de notation, etc.) ainsi que les **prestataires tiers de services TIC** qui les servent. La liste précise figure à l’article 2."
          },
          {
            "t": "table",
            "head": [
              "Date",
              "Fait",
              "Statut de vérification"
            ],
            "rows": [
              [
                "17 janvier 2025",
                "Application de DORA",
                "Vérifié"
              ],
              [
                "Règlement d’exécution (UE) 2024/2956",
                "Modèles du registre d’informations sur les prestataires TIC",
                "Vérifié"
              ],
              [
                "Désignation de prestataires critiques",
                "Par les autorités européennes de supervision (AES)",
                "Vérifié"
              ],
              [
                "Délais de notification, fréquence des tests, sanctions",
                "Fixés par le règlement et ses actes délégués",
                "À relire dans le texte officiel : non revérifié"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "legal",
            "title": "Lex specialis",
            "text": "Pour les entités financières, DORA constitue en pratique le régime spécifique de cybersécurité et de résilience : il s’applique en priorité sur les exigences générales de NIS2 pour les mêmes sujets, sans dispenser des autres textes (RGPD notamment). Vérifiez toujours quel texte prévaut pour chaque obligation."
          },
          {
            "t": "def",
            "term": "Résilience opérationnelle numérique",
            "text": "Capacité d’une entité à construire, assurer et réexaminer son intégrité et sa fiabilité opérationnelles en garantissant, directement ou indirectement, les services TIC dont elle dépend, afin de continuer à fournir ses services financiers malgré les perturbations."
          }
        ]
      },
      {
        "id": "piliers",
        "title": "Les cinq piliers de DORA",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Pilier",
              "Objet",
              "Exemples d’exigences"
            ],
            "rows": [
              [
                "**Gestion du risque lié aux TIC**",
                "Cadre de gouvernance et de gestion des risques",
                "Responsabilité de l’organe de direction, stratégie de résilience, identification des actifs, protection, détection, réponse, reprise, sauvegardes"
              ],
              [
                "**Gestion des incidents liés aux TIC**",
                "Processus, classification, notification",
                "Procédure, classification, rapports aux autorités"
              ],
              [
                "**Tests de résilience opérationnelle numérique**",
                "Programme de tests périodiques",
                "Évaluations de vulnérabilité, tests de scénarios, tests avancés fondés sur la menace pour certaines entités"
              ],
              [
                "**Risque lié aux prestataires tiers de TIC**",
                "Gestion des fournisseurs et supervision des prestataires critiques",
                "Stratégie, registre d’informations, clauses contractuelles, stratégie de sortie"
              ],
              [
                "**Partage d’informations**",
                "Échange volontaire de renseignements sur les cybermenaces",
                "Accords de partage entre entités financières"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Responsabilité de la direction",
            "text": "L’organe de direction définit, approuve, supervise et répond du cadre de gestion du risque lié aux TIC. Comme dans NIS2, la gouvernance est une obligation et non une option : formation, budget, revue des rapports."
          }
        ]
      },
      {
        "id": "risque-tic",
        "title": "Gérer le risque lié aux TIC",
        "blocks": [
          {
            "t": "p",
            "text": "Le cadre de gestion du risque doit être **documenté, revu au moins chaque année** et après chaque incident majeur, et couvrir l’**identification** des fonctions et actifs, la **protection et la prévention**, la **détection** d’activités anormales, la **réponse et le rétablissement**, l’**apprentissage** et la **communication**. Il inclut des politiques de continuité (plans de réponse, de reprise, sauvegardes et restauration testées)."
          },
          {
            "t": "list",
            "items": [
              "**Inventaire** des fonctions critiques ou importantes, des actifs d’information et des dépendances.",
              "**Contrôle d’accès**, chiffrement, gestion des correctifs, séparation des environnements.",
              "**Surveillance** et détection centralisées, avec des seuils d’alerte.",
              "**Plans** de continuité et de reprise, **sauvegardes** et **restaurations** régulièrement testées.",
              "**Retour d’expérience** après incidents et tests."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : une banque et une fonction critique",
            "blocks": [
              {
                "t": "p",
                "text": "Une banque identifie son système de paiements comme **fonction critique**. Elle fixe des objectifs de reprise, répertorie ses dépendances (hébergeur, réseau, éditeur), met en place une redondance, teste la bascule chaque année et conserve les rapports d’exercice, avec les actions correctives approuvées par la direction."
              }
            ]
          }
        ]
      },
      {
        "id": "incidents",
        "title": "Incidents liés aux TIC : classification et notification",
        "blocks": [
          {
            "t": "p",
            "text": "Les entités mettent en place un **processus de gestion des incidents** qui détecte, enregistre, classe et traite les incidents, puis identifie les **incidents majeurs** à notifier à l’autorité compétente. La classification s’appuie sur des critères communs (nombre de clients ou de transactions affectés, durée, étendue géographique, perte de données, criticité des services, impact économique) précisés par des actes délégués."
          },
          {
            "t": "table",
            "head": [
              "Étape",
              "Principe"
            ],
            "rows": [
              [
                "**Détection et enregistrement**",
                "Tout incident est consigné"
              ],
              [
                "**Classification**",
                "Application des critères pour déterminer si l’incident est majeur"
              ],
              [
                "**Notification initiale**",
                "Rapide, dès la qualification d’incident majeur"
              ],
              [
                "**Rapport intermédiaire**",
                "Mise à jour de la situation"
              ],
              [
                "**Rapport final**",
                "Analyse des causes profondes et mesures prises"
              ],
              [
                "**Information des clients**",
                "Quand l’incident affecte leurs intérêts financiers, avec les mesures de protection"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Délais exacts à relire",
            "text": "Les délais de chaque étape et le contenu des rapports sont fixés par le règlement et ses actes délégués. Ils n’ont pas pu être relus sur le site officiel lors de la dernière vérification du cours : reportez-vous au texte en vigueur avant de les inscrire dans une procédure."
          },
          {
            "t": "p",
            "text": "Un même incident peut aussi déclencher une **notification RGPD** si des données personnelles sont concernées. Les canaux, les destinataires et les contenus diffèrent : préparez un tableau de décision."
          }
        ]
      },
      {
        "id": "tests",
        "title": "Tests de résilience opérationnelle numérique",
        "blocks": [
          {
            "t": "p",
            "text": "Les entités établissent un **programme de tests** proportionné à leur taille et à leur profil de risque : évaluations et analyses de vulnérabilité, analyses de code source si possible, tests de réseau et de sécurité physique, tests de scénarios, tests de compatibilité, tests de performance, tests de bout en bout et tests de pénétration. Les tests sont réalisés par des parties **indépendantes**, internes ou externes, avec un suivi des constats et leur correction."
          },
          {
            "t": "p",
            "text": "Certaines entités, identifiées selon des critères d’impact et de maturité, réalisent aussi des **tests avancés fondés sur la menace** (TLPT, en anglais « threat-led penetration testing ») sur leurs fonctions critiques ou importantes en production, selon des règles de périmètre, de qualité des testeurs et de fréquence fixées par le texte et ses actes. La fréquence et les critères sont à relire dans le règlement."
          },
          {
            "t": "list",
            "items": [
              "**Planifier** un programme annuel couvrant les systèmes critiques.",
              "**Documenter** méthodologie, périmètre, résultats et plans de remédiation.",
              "**Suivre** la correction des constats jusqu’à la clôture.",
              "**Tester** aussi les plans de continuité et de reprise."
            ]
          }
        ]
      },
      {
        "id": "tiers",
        "title": "Prestataires tiers de services TIC",
        "blocks": [
          {
            "t": "p",
            "text": "Les entités restent **pleinement responsables** du respect de DORA même lorsqu’elles externalisent. Elles adoptent une **stratégie** sur le risque lié aux prestataires, évaluent chaque prestataire avant contrat, et maintiennent un **registre d’informations** sur tous les accords contractuels portant sur des services TIC (article 28, paragraphe 3), dont les modèles sont fixés par le règlement d’exécution (UE) 2024/2956."
          },
          {
            "t": "table",
            "head": [
              "Exigence",
              "Contenu pratique"
            ],
            "rows": [
              [
                "**Registre d’informations**",
                "Liste structurée des accords, des prestataires, des fonctions soutenues, de la localisation des données et des sous-traitants"
              ],
              [
                "**Clauses contractuelles**",
                "Description des services, lieux de traitement, niveaux de service, assistance en cas d’incident, droits d’audit et d’accès, notification, résiliation"
              ],
              [
                "**Fonctions critiques ou importantes**",
                "Clauses renforcées, tests, plans de sortie"
              ],
              [
                "**Stratégie de sortie**",
                "Capacité de quitter un prestataire sans interrompre les services"
              ],
              [
                "**Prestataires critiques**",
                "Désignés par les autorités européennes de supervision, qui exercent une supervision directe"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Réflexe d’achat",
            "text": "Chaque contrat TIC doit être relu avec la grille DORA : droit d’audit, notification d’incident, sous-traitants ultérieurs, localisation, réversibilité. Un contrat standard de fournisseur cloud ne suffit pas toujours : négociez un avenant."
          },
          {
            "t": "def",
            "term": "Prestataire tiers critique",
            "text": "Prestataire de services TIC désigné par les autorités européennes de supervision en raison de son importance systémique pour les entités financières, et soumis à une supervision au niveau européen."
          }
        ]
      },
      {
        "id": "articulation",
        "title": "Articulation avec NIS2, le RGPD et les normes",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Texte",
              "Relation avec DORA"
            ],
            "rows": [
              [
                "**NIS2**",
                "DORA constitue le régime sectoriel pour les entités financières, pour les sujets qu’il couvre ; les autres exigences de NIS2 restent à analyser"
              ],
              [
                "**RGPD**",
                "S’applique en parallèle : notification d’une violation de données à l’autorité de protection des données"
              ],
              [
                "**ISO/IEC 27001 et ISO 22301**",
                "Apportent des preuves utiles (gestion des risques, continuité) sans valoir conformité à DORA"
              ],
              [
                "**EBA, ESMA, EIOPA**",
                "Autorités européennes de supervision qui précisent les exigences et supervisent les prestataires critiques"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Méthode",
            "text": "Pour un incident ou un contrat, listez les textes applicables, les autorités destinataires, les délais et les preuves : un tableau unique évite les oublis lors d’une crise."
          }
        ]
      },
      {
        "id": "scenario-dora",
        "title": "Mise en situation : une panne chez un prestataire de services TIC",
        "blocks": [
          {
            "t": "p",
            "text": "Une entité financière voit son service de paiement interrompu par la panne d’un prestataire. La démarche suit les piliers étudiés : reconnaître l’incident et ouvrir le registre, évaluer son caractère majeur selon les critères de classification applicables, informer les autorités compétentes dans les délais prévus par les textes d’application, et informer les clients lorsque leurs intérêts financiers sont touchés."
          },
          {
            "t": "p",
            "text": "En parallèle, on active la continuité : mode dégradé, solution de remplacement, communication. Après la crise, le retour d’expérience interroge le registre des prestataires, les clauses contractuelles, la concentration et le plan de sortie."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "À vérifier dans les textes",
            "text": "les seuils de classification et les délais exacts figurent dans les normes techniques adoptées en application du règlement ; consultez la version en vigueur avant toute décision réelle."
          },
          {"t":"p","text":"Exercez ce déroulé avant d’en avoir besoin, avec le prestataire si le contrat le prévoit : les numéros d’urgence, les délais d’information et la capacité réelle de bascule se découvrent mal en pleine panne. Consignez les écarts constatés et attribuez chaque action à un responsable."},
          {"t":"p","text":"Vérifiez enfin que le registre des accords avec les prestataires est à jour : il permet de savoir immédiatement quelles fonctions dépendent du prestataire en panne, lesquelles sont critiques ou importantes, et quels sous-traitants interviennent dans la chaîne. Sans ce registre, l’évaluation de l’impact repose sur la mémoire des équipes."},
          {"t":"p","text":"Notez la date du test."}
        ]
      }
    ],
    "useCases": [
      "Un responsable de la résilience pilote le registre d’informations sur les prestataires TIC d’une banque.",
      "Un RSSI définit les critères de classification des incidents majeurs et la chaîne de notification.",
      "Un acheteur relit les contrats cloud selon les clauses attendues par DORA.",
      "Un auditeur interne évalue le programme de tests de résilience et le suivi des remédiations."
    ],
    "commonMistakes": [
      "Croire que **NIS2** ou l’ISO/IEC 27001 suffisent pour être conforme à DORA.",
      "Inscrire des **délais de notification** de mémoire plutôt que d’après le texte et les actes délégués en vigueur.",
      "Oublier que l’**externalisation** ne transfère pas la responsabilité.",
      "Tenir un **registre** incomplet : sous-traitants ultérieurs et localisation des données manquants.",
      "Réaliser des **tests** sans suivre les remédiations jusqu’à leur clôture."
    ],
    "bestPractices": [
      "Associer la **direction** à l’approbation et au suivi du cadre de gestion du risque.",
      "Relier le **registre d’informations** aux achats : aucun contrat TIC signé hors registre.",
      "Tester la **chaîne de notification** de bout en bout dans un exercice de crise.",
      "Prévoir une **stratégie de sortie** réaliste pour chaque fonction critique.",
      "Conserver des **preuves datées** (comptes rendus, rapports de tests, avenants)."
    ],
    "keyPoints": [
      "DORA est un règlement, applicable depuis le 17 janvier 2025.",
      "Cinq piliers : risque TIC, incidents, tests, tiers, partage d’informations.",
      "L’entité reste responsable même quand elle externalise.",
      "Le registre d’informations sur les prestataires TIC est obligatoire (article 28, paragraphe 3).",
      "Les prestataires critiques sont désignés et supervisés au niveau européen.",
      "Les délais exacts et la fréquence des tests avancés sont à relire dans le texte officiel."
    ]
  },
  "practice": [
    {
      "id": "registre-prestataires",
      "kind": "guided",
      "title": "Construire des lignes de registre",
      "context": [
        {
          "t": "p",
          "text": "Une société de paiement utilise : **(a)** un hébergeur cloud pour son moteur de transactions, **(b)** un éditeur de logiciel de lutte contre la fraude, **(c)** une société de nettoyage des locaux. Elle prépare son registre d’informations sur les accords relatifs aux services TIC."
        }
      ],
      "steps": [
        "Indiquez lesquels des trois relèvent d’un service TIC.",
        "Pour ceux qui relèvent du registre, listez cinq informations à renseigner.",
        "Dites lesquels soutiennent probablement une fonction critique et ce que cela change."
      ]
    },
    {
      "id": "classer-incident",
      "kind": "case",
      "title": "Classer un incident",
      "context": [
        {
          "t": "p",
          "text": "Un établissement de paiement subit une panne de son moteur de transactions pendant 3 heures, un samedi. 15 % des paiements sont refusés. Aucune donnée n’est perdue ; la cause est une mise à jour défectueuse d’un composant fourni par un prestataire."
        }
      ],
      "steps": [
        "Appliquez les critères de classification et dites si l’incident est probablement majeur.",
        "Listez les notifications à envisager.",
        "Identifiez les preuves à conserver."
      ]
    },
    {
      "id": "lecture-contrat",
      "kind": "analysis",
      "title": "Relire un contrat de fournisseur cloud",
      "context": [
        {
          "t": "p",
          "text": "Le contrat standard d’un fournisseur cloud prévoit : audit annuel par rapport indépendant seulement ; notification d’incident « dans un délai raisonnable » ; sous-traitants ultérieurs modifiables sans préavis ; données stockées « dans l’Union ou ailleurs » ; résiliation sur trente jours sans aide à la migration."
        }
      ],
      "steps": [
        "Repérez les clauses insuffisantes au regard de DORA pour une fonction critique.",
        "Proposez un amendement pour chacune.",
        "Indiquez ce qu’il faut documenter dans le registre."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Règlement (UE) 2022/2554 (DORA) — texte officiel",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2022/2554/oj"
    },
    {
      "title": "Digital operational resilience act",
      "source": "Autorité bancaire européenne",
      "url": "https://www.eba.europa.eu/"
    },
    {
      "title": "Mise en œuvre de DORA en France",
      "source": "Autorité de contrôle prudentiel et de résolution",
      "url": "https://acpr.banque-france.fr/"
    }
  ]
};
