import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "q-gouvernance-audit-ia",
  "lesson": {
    "intro": "Sécuriser un modèle ne suffit pas : une organisation doit savoir **quels systèmes d’IA elle utilise ou fournit**, pour quels usages, avec quels risques, sous la responsabilité de qui, et comment elle réagit quand l’un d’eux se comporte mal. Les assistants installés sans validation (« IA fantôme »), les modèles personnalisés par des équipes métier et les agents connectés à des outils créent des risques que ni le seul RSSI ni le seul juriste ne maîtrisent. Ce cours donne le cadre de **gouvernance** et la méthode d’**audit** : référentiels (NIST AI RMF, ISO/IEC 42001), articulation avec l’AI Act, listes de menaces (OWASP, MITRE ATLAS), red teaming, suivi et incidents. Les versions des référentiels sont datées ; celles qui n’ont pas pu être relues sont signalées.",
    "sections": [
      {
        "id": "gouvernance",
        "title": "Pourquoi et comment gouverner l’IA",
        "blocks": [
          {
            "t": "p",
            "text": "La **gouvernance de l’IA** est l’ensemble des rôles, politiques, processus et contrôles qui décident quels systèmes d’IA peuvent être développés, achetés et déployés, dans quelles conditions et sous quelle responsabilité. Elle ne remplace ni la sécurité ni la protection des données : elle les coordonne et ajoute les sujets propres à l’IA (biais, explicabilité, dérive, usage détourné)."
          },
          {
            "t": "def",
            "term": "Gouvernance de l’IA",
            "text": "Ensemble des rôles, politiques, processus et contrôles qui encadrent le développement, l’acquisition, le déploiement et la surveillance des systèmes d’IA d’une organisation."
          },
          {
            "t": "table",
            "head": [
              "Rôle",
              "Contribution"
            ],
            "rows": [
              [
                "**Direction**",
                "Appétit pour le risque, politique, arbitrages et ressources"
              ],
              [
                "**Responsable de la gouvernance de l’IA**",
                "Pilote l’inventaire, les validations et les revues"
              ],
              [
                "**Propriétaire du système**",
                "Répond de l’usage, des performances et des risques du système"
              ],
              [
                "**Sécurité**",
                "Tests, durcissement, journalisation, gestion des incidents"
              ],
              [
                "**Protection des données et juridique**",
                "RGPD, AI Act, contrats, droits des personnes"
              ],
              [
                "**Métiers et utilisateurs**",
                "Usage conforme, retours sur les erreurs et les dérives"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "IA fantôme",
            "text": "Un service d’IA utilisé sans validation (un assistant en ligne avec des données internes, un agent connecté à la messagerie) échappe à tous les contrôles. L’interdire sans offre de remplacement déplace le problème ; il faut un circuit de validation rapide et une liste d’outils approuvés."
          }
        ]
      },
      {
        "id": "inventaire",
        "title": "Inventaire, classification et validation",
        "blocks": [
          {
            "t": "p",
            "text": "Le premier livrable de la gouvernance est un **inventaire** des systèmes d’IA : sans lui, aucune analyse de risque ni obligation réglementaire ne peut être pilotée. Chaque entrée décrit le système, son usage prévu, son propriétaire, le fournisseur et le modèle, les données traitées, le rôle de l’organisation (fournisseur ou déployeur), la classification retenue et la date de dernière revue."
          },
          {
            "t": "table",
            "head": [
              "Champ",
              "Exemple"
            ],
            "rows": [
              [
                "Système et usage prévu",
                "Assistant de rédaction pour le service client"
              ],
              [
                "Propriétaire",
                "Directeur du service client"
              ],
              [
                "Fournisseur et modèle",
                "Fournisseur externe ; modèle de langage hébergé dans l’Union"
              ],
              [
                "Données traitées",
                "Courriels clients, dont des données personnelles"
              ],
              [
                "Rôle (AI Act)",
                "Déployeur"
              ],
              [
                "Classification",
                "Transparence (article 50) ; à confirmer"
              ],
              [
                "Mesures",
                "Revue humaine, journalisation, interdiction de données sensibles"
              ],
              [
                "Dernière revue",
                "Date et auteur"
              ]
            ]
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Déclarer** : tout projet ou outil d’IA passe par un point d’entrée unique.",
              "**Qualifier** : usage, données, rôle, classification AI Act, analyse d’impact RGPD si nécessaire.",
              "**Évaluer le risque** et décider : autoriser, autoriser sous conditions, refuser.",
              "**Valider** par les fonctions concernées avant la mise en service.",
              "**Surveiller** et revoir à intervalle défini et à chaque changement majeur."
            ]
          }
        ]
      },
      {
        "id": "nist-ai-rmf",
        "title": "Le cadre NIST AI RMF",
        "blocks": [
          {
            "t": "p",
            "text": "Le **NIST AI Risk Management Framework 1.0**, publié le **26 janvier 2023**, est un cadre volontaire de gestion des risques liés à l’IA. Il est en cours de révision selon la page officielle consultée le 6 décembre 2026. Un **profil pour l’IA générative** (NIST AI 600-1) a été publié le 26 juillet 2024. Le cadre s’organise en quatre fonctions."
          },
          {
            "t": "table",
            "head": [
              "Fonction",
              "Rôle",
              "Exemple de pratique"
            ],
            "rows": [
              [
                "**Govern** (gouverner)",
                "Culture, politiques, responsabilités, tolérance au risque",
                "Politique d’IA approuvée, rôles attribués, formation"
              ],
              [
                "**Map** (cartographier)",
                "Contexte, usages, parties prenantes, impacts possibles",
                "Fiche d’usage, analyse des impacts, inventaire"
              ],
              [
                "**Measure** (mesurer)",
                "Méthodes et indicateurs pour évaluer risques et performances",
                "Tests de robustesse, biais, fiabilité, tests adverses"
              ],
              [
                "**Manage** (gérer)",
                "Priorisation, traitement, suivi des risques",
                "Plan de traitement, surveillance, réponse aux incidents"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Un cadre, pas une certification",
            "text": "Le NIST AI RMF est volontaire et non certifiable ; il décrit des résultats attendus, non une procédure imposée. Il peut structurer des preuves utiles à l’AI Act sans valoir conformité à celui-ci. Le nom exact des quatre fonctions est à confirmer dans le document officiel."
          }
        ]
      },
      {
        "id": "iso-42001",
        "title": "ISO/IEC 42001 et l’AI Act",
        "blocks": [
          {
            "t": "p",
            "text": "L’**ISO/IEC 42001** est une norme de **système de management de l’IA** : sur le modèle des normes de management vues dans le cours dédié, elle demande un périmètre, des politiques, une analyse des risques et des impacts, des objectifs, des audits internes, une revue de direction et une amélioration continue. Elle est volontaire et certifiable. Son édition, sa date et son statut exacts n’ont pas pu être relus sur le site officiel lors de la vérification du cours : à confirmer avant toute mention précise."
          },
          {
            "t": "table",
            "head": [
              "Critère",
              "ISO/IEC 42001",
              "AI Act"
            ],
            "rows": [
              [
                "Nature",
                "Norme volontaire de management",
                "Règlement européen contraignant"
              ],
              [
                "Objet",
                "Organisation pour gérer les systèmes d’IA",
                "Exigences sur les systèmes selon leur risque et leurs acteurs"
              ],
              [
                "Preuve",
                "Certificat d’un organisme accrédité",
                "Documentation, évaluation de conformité, marquage CE pour le haut risque"
              ],
              [
                "Portée",
                "Périmètre choisi par l’organisation",
                "Tous les acteurs dans le champ du texte"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Ne pas confondre",
            "text": "Être certifié ISO/IEC 42001 ne fait pas d’un système d’IA un système conforme à l’AI Act. La norme aide à organiser la gouvernance et à produire des preuves ; elle ne remplace ni la classification, ni les exigences du règlement."
          }
        ]
      },
      {
        "id": "audit",
        "title": "Auditer un système d’IA",
        "blocks": [
          {
            "t": "p",
            "text": "L’audit d’un système d’IA compare la réalité à des **critères** (politique interne, exigences légales, référentiel) en s’appuyant sur des **preuves**. Il diffère d’un audit informatique classique par l’examen des données, des modèles, des évaluations et de la supervision humaine."
          },
          {
            "t": "table",
            "head": [
              "Domaine",
              "Questions d’audit",
              "Preuves"
            ],
            "rows": [
              [
                "Gouvernance",
                "Un propriétaire est-il désigné ? La mise en service a-t-elle été validée ?",
                "Inventaire, décisions de validation"
              ],
              [
                "Données",
                "Provenance, qualité, consentement ou base légale, biais",
                "Fiches de données, registre, analyses"
              ],
              [
                "Modèle et évaluation",
                "Performances mesurées, robustesse, tests adverses, limites connues",
                "Rapports d’évaluation, jeux de tests"
              ],
              [
                "Sécurité",
                "Injection de requêtes, fuite de données, droits des outils, journaux",
                "Résultats de tests, configuration"
              ],
              [
                "Supervision humaine",
                "Qui peut contester ou arrêter une décision, et comment ?",
                "Procédures, journaux d’intervention"
              ],
              [
                "Transparence",
                "Les utilisateurs sont-ils informés ? Les limites sont-elles documentées ?",
                "Notice, messages affichés"
              ],
              [
                "Exploitation",
                "Surveillance de la dérive, gestion des incidents, mises à jour",
                "Tableaux de bord, procédures, retours d’expérience"
              ]
            ]
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Cadrer** : système, périmètre, critères, période.",
              "**Collecter** les preuves : documents, entretiens, tests, journaux.",
              "**Évaluer** chaque critère : conforme, partiel, non conforme, non applicable.",
              "**Formuler** les constats avec le critère, la preuve et le risque.",
              "**Suivre** les actions correctives jusqu’à leur clôture."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : constat d’audit",
            "blocks": [
              {
                "t": "p",
                "text": "Critère : l’outil de tri de candidatures doit faire l’objet d’une supervision humaine (exigence interne et AI Act si haut risque). Preuve : les recruteurs valident 98 % des classements sans consultation du détail et aucune procédure de contestation n’existe. Constat : supervision de pure forme. Risque : décisions défavorables non détectées. Action : définir des seuils de revue, une contestation et un échantillonnage mensuel."
              }
            ]
          }
        ]
      },
      {
        "id": "red-teaming",
        "title": "Red teaming de l’IA et listes de menaces",
        "blocks": [
          {
            "t": "p",
            "text": "Le **red teaming de l’IA** consiste à tester un système en adoptant le point de vue d’un adversaire : injections de requêtes, contournement des garde-fous, exfiltration de données, abus d’outils, génération de contenus nuisibles. Il complète les tests d’évaluation classiques, car il cherche les comportements inattendus. Il doit être **autorisé, cadré et tracé**."
          },
          {
            "t": "table",
            "head": [
              "Référence",
              "Usage dans le red teaming"
            ],
            "rows": [
              [
                "**OWASP Top 10 pour les applications de LLM**",
                "Liste de risques courants ; l’édition 2025 comprend dix risques, dont l’injection de requêtes, la divulgation d’informations sensibles, l’empoisonnement des données et du modèle, la gestion excessive de l’autonomie, les faiblesses des vecteurs et des embeddings. Une édition 2026 est annoncée sur le site officiel et n’a pas été relue"
              ],
              [
                "**MITRE ATLAS**",
                "Base de connaissances de tactiques et techniques adverses contre les systèmes d’IA ; utile pour structurer les scénarios et les rapports. Sa version n’a pas pu être confirmée"
              ],
              [
                "**NIST AI RMF (Measure)**",
                "Place du red teaming dans la mesure des risques"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Règles d’engagement** : périmètre, données autorisées, personnes informées, arrêt d’urgence.",
              "**Scénarios** reliés à des risques identifiés dans l’inventaire.",
              "**Résultats** consignés avec reproductibilité, impact et recommandation.",
              "**Suites** : correctifs, nouveaux tests de non-régression, mise à jour du registre de risques."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Du test à la gouvernance",
            "text": "Un red teaming qui ne débouche sur aucune décision (correction, restriction d’usage, acceptation formelle du risque) est un exercice, pas un contrôle."
          },
          {
            "t": "def",
            "term": "Red teaming de l’IA",
            "text": "Test d’un système d’IA mené du point de vue d’un adversaire, de façon autorisée, cadrée et tracée, pour révéler des comportements inattendus ou dangereux."
          }
        ]
      },
      {
        "id": "suivi-incidents",
        "title": "Suivi après mise en service et incidents d’IA",
        "blocks": [
          {
            "t": "p",
            "text": "Un système d’IA évolue après son déploiement : dérive des données, changement de modèle chez le fournisseur, nouveaux usages, nouvelles attaques. Un **suivi après mise en service** mesure la performance, les erreurs, les plaintes et les usages détournés. L’AI Act impose un suivi après mise sur le marché aux fournisseurs de systèmes à haut risque et la notification des incidents graves ; les délais exacts sont à relire dans le texte consolidé."
          },
          {
            "t": "list",
            "items": [
              "**Indicateurs** : taux d’erreur, dérive, plaintes, refus, incidents de sécurité.",
              "**Seuils d’alerte** qui déclenchent une revue ou un arrêt.",
              "**Gestion de changement** : tout changement de modèle ou de fournisseur déclenche une réévaluation.",
              "**Registre des incidents d’IA** : description, cause, impact, mesures, leçons."
            ]
          },
          {
            "t": "table",
            "head": [
              "Type d’incident",
              "Exemple",
              "Réponse typique"
            ],
            "rows": [
              [
                "**Sécurité**",
                "Injection de requêtes qui exfiltre des données",
                "Confinement, révocation des droits, analyse, notification selon les textes applicables"
              ],
              [
                "**Données personnelles**",
                "Assistant qui divulgue des informations clients",
                "Évaluation RGPD, notification de la violation si nécessaire"
              ],
              [
                "**Performance ou biais**",
                "Taux d’erreur élevé pour un groupe de personnes",
                "Suspension, analyse des causes, correction et réévaluation"
              ],
              [
                "**Usage détourné**",
                "Utilisation du système hors de l’usage prévu",
                "Restriction, information des utilisateurs, revue de la politique"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Même incident, plusieurs textes",
            "text": "Un incident d’IA peut déclencher le RGPD, NIS2, DORA, le Cyber Resilience Act et l’AI Act en même temps. Prévoyez un tableau de décision commun avec les délais et les destinataires."
          }
        ]
      }
    ],
    "useCases": [
      "Un responsable de la gouvernance de l’IA met en place l’inventaire et le circuit de validation des outils d’IA.",
      "Un auditeur évalue un système de tri de candidatures et formule des constats reliés à des critères et à des preuves.",
      "Un ingénieur sécurité de l’IA organise un exercice de red teaming et relie les résultats au registre de risques.",
      "Un responsable conformité prépare la réponse à un incident d’IA touchant des données personnelles."
    ],
    "commonMistakes": [
      "Confondre **gouvernance** (décider, répondre, surveiller) et simple **sécurité technique**.",
      "Présenter une **norme** (ISO/IEC 42001) ou un **cadre** (NIST AI RMF) comme une preuve de conformité à l’**AI Act**.",
      "Oublier l’**IA fantôme** : tous les systèmes utilisés ne sont pas dans l’inventaire.",
      "Conduire un **red teaming** sans règles d’engagement ni suites décidées.",
      "Négliger le **suivi après mise en service** : un système validé un jour peut dériver."
    ],
    "bestPractices": [
      "Tenir un **inventaire vivant** avec propriétaire, rôle, classification et date de revue.",
      "Prévoir un **circuit de validation rapide** pour limiter l’IA fantôme.",
      "Relier chaque risque identifié à un **test**, une **mesure** et une **preuve**.",
      "Réévaluer à chaque **changement** de modèle, de fournisseur ou d’usage.",
      "Dater les affirmations sur les référentiels et signaler les **versions non confirmées**."
    ],
    "keyPoints": [
      "La gouvernance de l’IA coordonne sécurité, données, juridique et métiers.",
      "Sans inventaire, ni risque ni obligation ne peuvent être pilotés.",
      "NIST AI RMF 1.0 (26 janvier 2023, en révision) : gouverner, cartographier, mesurer, gérer.",
      "ISO/IEC 42001 : norme de management certifiable, distincte de l’AI Act.",
      "Audit : critères, preuves, constats, suivi des actions.",
      "Red teaming autorisé et tracé ; suivi après mise en service et registre des incidents."
    ]
  },
  "practice": [
    {
      "id": "inventaire-ia",
      "kind": "guided",
      "title": "Construire des lignes d’inventaire",
      "context": [
        {
          "t": "p",
          "text": "Une entreprise découvre trois usages : **(a)** des commerciaux collent des courriels clients dans un assistant public ; **(b)** le support utilise un agent connecté à la messagerie et à l’outil de tickets ; **(c)** l’équipe finance teste un modèle interne qui prévoit les retards de paiement."
        }
      ],
      "steps": [
        "Pour chaque usage, remplissez : propriétaire probable, données, risque principal, décision proposée.",
        "Dites lequel relève de l’IA fantôme.",
        "Proposez une action de gouvernance pour chacun."
      ]
    },
    {
      "id": "plan-audit",
      "kind": "case",
      "title": "Planifier l’audit d’un assistant client",
      "context": [
        {
          "t": "p",
          "text": "Votre organisation exploite un assistant d’IA de service client connecté à la base de connaissances et à l’historique des commandes. Il répond aux clients sans intervention humaine, sauf demande explicite. Vous devez en planifier l’audit."
        }
      ],
      "steps": [
        "Définissez le périmètre et trois critères.",
        "Listez les preuves à collecter et un test de sécurité.",
        "Rédigez un exemple de constat."
      ]
    },
    {
      "id": "incident-ia",
      "kind": "analysis",
      "title": "Traiter un incident d’IA",
      "context": [
        {
          "t": "p",
          "text": "Un jeudi, le support remarque qu’un assistant d’IA a communiqué à des clients des informations de livraison appartenant à d’autres clients après un changement de modèle chez le fournisseur survenu mardi. Le phénomène touche environ 400 conversations."
        }
      ],
      "steps": [
        "Qualifiez l’incident et listez les textes à évaluer.",
        "Décrivez les actions immédiates.",
        "Proposez trois mesures pour éviter la récidive."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "AI Risk Management Framework",
      "source": "NIST",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    },
    {
      "title": "OWASP Top 10 pour les applications de LLM",
      "source": "OWASP",
      "url": "https://genai.owasp.org/llm-top-10/"
    },
    {
      "title": "Règlement (UE) 2024/1689 (AI Act) — texte officiel",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
    }
  ]
};
