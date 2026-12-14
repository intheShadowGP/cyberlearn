import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "s-ai-act-haut-risque-dossier",
  "lesson": {
    "intro": "Savoir qu’un système est à haut risque ne suffit pas : il faut en apporter la **preuve de conformité**, c’est-à-dire constituer un dossier qu’un organisme, une autorité ou un client pourra examiner. Ce cours est la suite opérationnelle du cours de classification : il suit l’ordre naturel d’un dossier (risques, données, documentation, journaux, transparence, supervision humaine, robustesse et cybersécurité, qualité, évaluation de la conformité, surveillance) et indique pour chaque exigence **ce qu’il faut faire**, **qui en répond** et **quelle preuve produire**. Les exigences sont décrites à partir de la structure du règlement (UE) 2024/1689 ; le texte consolidé, les actes d’exécution et les normes harmonisées doivent être relus à la date d’usage, car l’omnibus de 2026 a modifié le calendrier et n’a pas été lu intégralement.",
    "sections": [
      {
        "id": "cadrage-calendrier",
        "title": "Confirmer la classification et dater les échéances",
        "blocks": [
          {
            "t": "p",
            "text": "Avant d’engager un dossier, on confirme les deux points qui en fixent la portée : **le système est-il à haut risque ?** (composant de sécurité d’un produit de l’annexe I soumis à évaluation par un tiers, ou usage dans un domaine de l’annexe III) et **quel est le rôle de l’organisation ?** (fournisseur, déployeur, importateur, distributeur). Le dossier de conformité est avant tout l’affaire du **fournisseur** ; le déployeur a ses propres obligations d’utilisation."
          },
          {
            "t": "table",
            "head": [
              "Élément",
              "Échéance retenue au 14 décembre 2026",
              "Statut de vérification"
            ],
            "rows": [
              [
                "Systèmes à haut risque de l’annexe III",
                "2 décembre 2027 (reportée du 2 août 2026)",
                "Vérifié le 6 décembre 2026"
              ],
              [
                "Produits réglementés de l’annexe I",
                "2 août 2028 (reportée du 2 août 2027)",
                "Vérifié le 6 décembre 2026"
              ],
              [
                "Exigences des articles 9 à 15 et obligations des fournisseurs",
                "Contenu du règlement d’origine",
                "Non relu dans le texte consolidé : à confirmer"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Un système peut sortir du haut risque, avec preuve",
            "text": "Un système de l’annexe III peut ne pas être considéré à haut risque s’il ne présente pas de risque important pour la santé, la sécurité ou les droits fondamentaux, par exemple pour une tâche procédurale étroite. Le fournisseur doit alors **documenter son évaluation** avant la mise sur le marché ; le profilage de personnes physiques reste à haut risque."
          },
          {
            "t": "def",
            "term": "Dossier de conformité",
            "text": "Ensemble structuré des documents et preuves qui démontrent qu’un système respecte les exigences applicables : classification, gestion des risques, données, documentation technique, journaux, supervision humaine, robustesse, qualité, évaluation, déclaration."
          }
        ]
      },
      {
        "id": "risques-donnees",
        "title": "Gestion des risques et gouvernance des données (articles 9 et 10)",
        "blocks": [
          {
            "t": "p",
            "text": "Le **système de gestion des risques** est un processus continu sur tout le cycle de vie : identifier et analyser les risques connus et raisonnablement prévisibles pour la santé, la sécurité et les droits fondamentaux, les estimer, les évaluer, adopter des mesures de gestion, tester le système et vérifier le risque résiduel. Il tient compte de l’usage prévu et du mésusage raisonnablement prévisible."
          },
          {
            "t": "table",
            "head": [
              "Étape",
              "Livrable",
              "Preuve"
            ],
            "rows": [
              [
                "Identifier",
                "Registre des risques par usage prévu et par groupe de personnes",
                "Registre daté et versionné"
              ],
              [
                "Évaluer",
                "Gravité, probabilité, détectabilité",
                "Grille de notation documentée"
              ],
              [
                "Traiter",
                "Mesures de conception, de contrôle et d’information",
                "Plan de traitement avec responsables"
              ],
              [
                "Tester",
                "Tests de performance, de robustesse, de biais",
                "Rapports et jeux de tests"
              ],
              [
                "Réévaluer",
                "Revue à chaque changement et après incident",
                "Comptes rendus de revue"
              ]
            ]
          },
          {
            "t": "p",
            "text": "L’article 10 exige une **gouvernance des données** pour les jeux d’entraînement, de validation et de test : choix de conception, origine et finalité de la collecte, préparation (annotation, nettoyage), hypothèses, examen des biais possibles, mesures de détection et de correction, lacunes identifiées. Les jeux doivent être pertinents, suffisamment représentatifs et, autant que possible, exempts d’erreurs et complets au regard de l’usage prévu."
          },
          {
            "t": "list",
            "items": [
              "**Fiche de données** par jeu : source, date, licence ou base légale, composition, limites, personnes concernées.",
              "**Analyse des biais** : groupes concernés, métriques, résultats, corrections.",
              "**Traçabilité** entre version du jeu, version du modèle et résultats d’évaluation.",
              "**Articulation RGPD** : base légale, minimisation, sécurité, AIPD (cours dédié)."
            ]
          }
        ]
      },
      {
        "id": "documentation-journaux",
        "title": "Documentation technique et journaux (articles 11 et 12)",
        "blocks": [
          {
            "t": "p",
            "text": "La **documentation technique** doit démontrer la conformité et permettre aux autorités d’évaluer le système ; elle est établie **avant** la mise sur le marché et tenue à jour. Son contenu minimal est détaillé dans une annexe du règlement ; en pratique, on prévoit au moins les rubriques suivantes."
          },
          {
            "t": "table",
            "head": [
              "Rubrique du dossier technique",
              "Contenu"
            ],
            "rows": [
              [
                "Description générale",
                "Usage prévu, version, interactions avec d’autres systèmes, interface utilisateur"
              ],
              [
                "Développement",
                "Architecture, choix de conception, données (voir fiches), validation et tests"
              ],
              [
                "Supervision humaine",
                "Mesures de contrôle humain et leurs limites"
              ],
              [
                "Performances",
                "Exactitude, robustesse, cybersécurité, métriques et seuils"
              ],
              [
                "Gestion des risques",
                "Résumé du système de gestion des risques"
              ],
              [
                "Modifications",
                "Changements pendant le cycle de vie"
              ],
              [
                "Normes et spécifications",
                "Normes harmonisées ou autres solutions appliquées"
              ],
              [
                "Surveillance après commercialisation",
                "Plan de surveillance"
              ],
              [
                "Déclaration de conformité",
                "Copie de la déclaration"
              ]
            ]
          },
          {
            "t": "p",
            "text": "L’article 12 impose une **journalisation automatique** des événements tout au long de la vie du système, de façon à garantir un niveau de **traçabilité** adapté à l’usage prévu : situations de risque, modifications importantes, surveillance après commercialisation et surveillance du fonctionnement par le déployeur. Les fournisseurs et les déployeurs conservent les journaux sous leur contrôle pendant une durée appropriée, dont le minimum est fixé par le règlement et à relire."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Journaux utiles, journaux sûrs",
            "text": "Journalisez ce qui permet de reconstituer une décision (version du modèle, entrées pertinentes, sorties, intervention humaine), en appliquant la minimisation : les journaux contiennent des données personnelles et sont eux-mêmes à protéger."
          }
        ]
      },
      {
        "id": "transparence-supervision",
        "title": "Transparence et supervision humaine (articles 13 et 14)",
        "blocks": [
          {
            "t": "p",
            "text": "L’article 13 impose que le système soit conçu pour que les déployeurs puissent **interpréter ses sorties** et l’utiliser de manière appropriée : une **notice d’utilisation** décrivant l’identité du fournisseur, les caractéristiques, les performances et leurs limites, les circonstances de risque, les mesures de supervision humaine, la durée de vie attendue, la maintenance et les journaux."
          },
          {
            "t": "p",
            "text": "L’article 14 impose une conception permettant une **supervision humaine effective** pendant l’utilisation : comprendre les capacités et limites du système, rester conscient du risque de **confiance excessive** dans ses sorties, interpréter correctement les résultats, **décider de ne pas utiliser** une sortie ou la contester, **interrompre** le système (bouton d’arrêt ou procédure équivalente)."
          },
          {
            "t": "table",
            "head": [
              "Exigence",
              "Mesure",
              "Preuve"
            ],
            "rows": [
              [
                "Interpréter les sorties",
                "Indicateurs de confiance, explications adaptées à l’usage",
                "Notice, captures de l’interface"
              ],
              [
                "Éviter la confiance excessive",
                "Formation, messages d’alerte, échantillonnage de contrôle",
                "Plan de formation, résultats de revue"
              ],
              [
                "Pouvoir contester ou ignorer",
                "Procédure de contestation, absence de blocage de la décision humaine",
                "Procédure, journaux d’intervention"
              ],
              [
                "Pouvoir interrompre",
                "Arrêt sûr du système",
                "Test d’arrêt documenté"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Supervision de pure forme",
            "text": "Un opérateur qui valide mécaniquement des centaines de décisions n’exerce pas une supervision effective. La conception doit rendre l’examen possible (temps, information, autorité) et la preuve doit montrer qu’il a lieu."
          }
        ]
      },
      {
        "id": "robustesse-securite",
        "title": "Exactitude, robustesse et cybersécurité (article 15)",
        "blocks": [
          {
            "t": "p",
            "text": "L’article 15 impose un niveau approprié d’**exactitude**, de **robustesse** et de **cybersécurité**, constant tout au long du cycle de vie, avec des métriques déclarées dans la notice. La robustesse vise la résistance aux erreurs, aux défauts et aux incohérences ; la cybersécurité la résistance aux tentatives d’altération par des tiers, y compris les attaques propres à l’IA."
          },
          {
            "t": "table",
            "head": [
              "Menace propre à l’IA",
              "Test ou contrôle",
              "Preuve"
            ],
            "rows": [
              [
                "Empoisonnement des données d’entraînement",
                "Provenance, détection d’anomalies, audit des jeux",
                "Rapport d’audit des données"
              ],
              [
                "Exemples contradictoires (évasion)",
                "Tests adverses sur entrées modifiées",
                "Rapport de robustesse, métriques avant et après"
              ],
              [
                "Extraction ou inversion du modèle",
                "Limitation d’accès, tests de requêtes répétées",
                "Configuration, résultats de tests"
              ],
              [
                "Dérive après déploiement",
                "Surveillance de la performance et des données d’entrée",
                "Tableaux de bord, seuils d’alerte"
              ],
              [
                "Rétroactions défavorables (boucles de rétroaction)",
                "Analyse des sorties qui deviennent des entrées",
                "Analyse documentée"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Les cours de sécurité de l’IA (injection de requêtes, empoisonnement, red teaming) fournissent les tests ; le dossier doit **relier** chaque exigence à un test réel, daté, avec la version du système."
          }
        ]
      },
      {
        "id": "qualite-evaluation",
        "title": "Système qualité, évaluation de conformité et marquage (articles 17, 43, 47 à 49)",
        "blocks": [
          {
            "t": "p",
            "text": "Les fournisseurs mettent en place un **système de gestion de la qualité** documenté (article 17) : stratégie de conformité réglementaire, procédures de conception et de contrôle, d’examen, de test et de validation, de gestion des données, de gestion des risques, de surveillance après commercialisation, de notification des incidents graves, de communication avec les autorités et de conservation de la documentation, ainsi que les responsabilités."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Évaluation de la conformité** : selon le cas, procédure fondée sur le **contrôle interne** par le fournisseur ou procédure avec un **organisme notifié**. Pour les produits de l’annexe I, la procédure du produit s’applique.",
              "**Déclaration UE de conformité** (article 47) : document signé par le fournisseur, tenu à disposition des autorités.",
              "**Marquage CE** (article 48) apposé de façon visible, avant la mise sur le marché.",
              "**Enregistrement** (article 49) du système dans la base de données européenne prévue.",
              "**Nouvelle évaluation** en cas de modification substantielle."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Normes harmonisées",
            "text": "Le respect de normes harmonisées publiées au Journal officiel peut faire présumer la conformité aux exigences qu’elles couvrent. Leur disponibilité et leur calendrier n’ont pas été vérifiés dans cette session : à contrôler au moment d’établir le dossier."
          },
          {
            "t": "def",
            "term": "Évaluation de la conformité",
            "text": "Procédure par laquelle le fournisseur (par contrôle interne) ou un organisme notifié démontre qu’un système respecte les exigences applicables avant sa mise sur le marché."
          }
        ]
      },
      {
        "id": "surveillance-incidents",
        "title": "Surveillance après commercialisation et incidents graves",
        "blocks": [
          {
            "t": "p",
            "text": "Le fournisseur met en place un **système de surveillance après commercialisation** proportionné aux risques : collecte et analyse active et systématique de données sur les performances du système pendant sa durée de vie (retours des déployeurs, journaux, plaintes, incidents), pour évaluer la conformité continue et alimenter la gestion des risques. Un **plan de surveillance** fait partie de la documentation technique."
          },
          {
            "t": "p",
            "text": "Les **incidents graves** (par exemple dommage grave à la santé, perturbation grave d’infrastructure critique, atteinte aux droits fondamentaux) sont notifiés aux autorités de surveillance du marché, avec des délais fixés par le règlement : **à relire dans le texte consolidé avant de les inscrire dans une procédure**. Les fournisseurs enquêtent, évaluent le risque et prennent des mesures correctives."
          },
          {
            "t": "table",
            "head": [
              "Élément",
              "Contenu",
              "Preuve"
            ],
            "rows": [
              [
                "Plan de surveillance",
                "Indicateurs, sources, fréquence, seuils, responsables",
                "Document versionné"
              ],
              [
                "Registre des incidents",
                "Description, cause, impact, notification, correction",
                "Registre"
              ],
              [
                "Retours des déployeurs",
                "Canal de signalement et traitement",
                "Procédure, statistiques"
              ],
              [
                "Mise à jour du dossier",
                "Révision du système de gestion des risques",
                "Historique des révisions"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Un même incident, plusieurs textes",
            "text": "Un incident d’IA touchant des données personnelles peut aussi relever du RGPD (72 heures), de NIS2, de DORA ou du Cyber Resilience Act selon l’entité et le produit. Préparez un tableau de décision commun avec les délais et les destinataires."
          }
        ]
      },
      {
        "id": "dossier-plan",
        "title": "Bâtir le dossier et le plan d’actions",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Cadrer** : usage prévu, classification, rôle, échéance applicable (datée).",
              "**Inventorier les écarts** par exigence (9 à 15, 17), avec la preuve existante.",
              "**Prioriser** : exigences bloquantes d’abord (supervision, données, risques), puis documentation et enregistrement.",
              "**Produire les preuves** : tests, rapports, notice, procédures, journaux, formation.",
              "**Évaluer la conformité** selon la procédure applicable et établir la déclaration.",
              "**Mettre en service** avec marquage, enregistrement et plan de surveillance.",
              "**Maintenir** : revue à chaque modification, après incident et à intervalle fixé."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : sommaire d’un dossier",
            "blocks": [
              {
                "t": "p",
                "text": "0 Cadrage et classification — 1 Gestion des risques — 2 Données (fiches, biais) — 3 Documentation technique — 4 Journalisation — 5 Notice et supervision humaine — 6 Exactitude, robustesse, cybersécurité (rapports de tests) — 7 Système qualité — 8 Évaluation de la conformité et déclaration — 9 Surveillance après commercialisation et incidents. Chaque chapitre indique la version du système, la date et le responsable."
              }
            ]
          }
        ]
      }
    ],
    "useCases": [
      "Un responsable de la conformité prépare le dossier d’un système de présélection de candidatures.",
      "Un ingénieur qualité écrit les procédures du système de gestion de la qualité d’un éditeur d’IA.",
      "Un auditeur vérifie qu’une preuve existe pour chaque exigence des articles 9 à 15.",
      "Un chef de produit planifie la surveillance après commercialisation et le canal d’incidents."
    ],
    "commonMistakes": [
      "Confondre **classification** et **conformité** : savoir que le système est à haut risque ne produit aucune preuve.",
      "Documenter **après coup** : le dossier doit exister avant la mise sur le marché.",
      "Remplir les rubriques sans **tests réels, datés et versionnés**.",
      "Prévoir une **supervision humaine** que personne n’a le temps ni la capacité d’exercer.",
      "Oublier la **mise à jour** du dossier après une modification substantielle ou un incident."
    ],
    "bestPractices": [
      "Relier chaque **exigence** à une mesure, un responsable, un test et une preuve.",
      "Versionner **données, modèle, notice et dossier** ensemble.",
      "Tester la **supervision humaine** (temps, information, autorité d’arrêt).",
      "Prévoir un **plan de surveillance** avec seuils et responsables dès la conception.",
      "Dater et revoir les **échéances** à chaque évolution du texte."
    ],
    "keyPoints": [
      "Le dossier de conformité est avant tout l’affaire du fournisseur.",
      "Annexe III : échéance reportée au 2 décembre 2027 ; annexe I : 2 août 2028 (omnibus 2026).",
      "Articles 9 à 15 : risques, données, documentation, journaux, transparence, supervision, robustesse et cybersécurité.",
      "Système qualité, évaluation de la conformité, déclaration UE, marquage CE, enregistrement.",
      "Surveillance après commercialisation et incidents graves : délais à relire dans le texte consolidé.",
      "Chaque exigence se prouve par un test réel, daté et versionné."
    ]
  },
  "practice": [
    {
      "id": "dossier-fictif",
      "kind": "guided",
      "title": "Construire le sommaire d’un dossier de conformité fictif",
      "context": [
        {
          "t": "p",
          "text": "Votre société publie un système de scoring de dossiers de crédit à la consommation. Vous êtes fournisseur. Le système est déployé par des banques. Vous disposez d’un jeu d’entraînement historique et d’un rapport de performance global, sans analyse par groupe de personnes."
        }
      ],
      "steps": [
        "Confirmez la classification et l’échéance.",
        "Pour six exigences, indiquez l’écart probable et la preuve à produire.",
        "Proposez un ordre de priorité."
      ]
    },
    {
      "id": "matrice-exigences",
      "kind": "case",
      "title": "Relier exigences, mesures et preuves",
      "context": [
        {
          "t": "p",
          "text": "Un auditeur vous demande, pour un système de tri de candidatures, de montrer comment l’exigence de supervision humaine (article 14) est satisfaite. Le système affiche un classement et le recruteur peut modifier ou ignorer la décision."
        }
      ],
      "steps": [
        "Listez quatre mesures de conception ou d’organisation.",
        "Pour chacune, donnez une preuve.",
        "Identifiez un risque de supervision de pure forme."
      ]
    },
    {
      "id": "plan-surveillance",
      "kind": "analysis",
      "title": "Construire un plan de surveillance après commercialisation",
      "context": [
        {
          "t": "p",
          "text": "Votre système de présélection de candidatures est déployé chez douze clients. Six mois après la mise en service, un client signale que le taux de rejet de candidatures de personnes de plus de 50 ans a augmenté sans modification du système."
        }
      ],
      "steps": [
        "Indiquez les indicateurs et les seuils d’un plan de surveillance.",
        "Décrivez la démarche à suivre pour ce signalement.",
        "Dites quand notifier les autorités."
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
      "title": "Intelligence artificielle : ressources et recommandations",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/intelligence-artificielle"
    }
  ]
};
