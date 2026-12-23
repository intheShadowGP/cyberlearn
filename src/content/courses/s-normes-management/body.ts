import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "s-normes-management",
  "lesson": {
    "intro": "Les normes de management ne disent pas quelle technologie acheter : elles décrivent une **manière de s’organiser** pour gérer la sécurité de façon durable. Une organisation certifiée ISO/IEC 27001 a mis en place un système de management de la sécurité de l’information (SMSI) : un périmètre défini, des risques évalués, des mesures choisies et justifiées, des audits et une amélioration continue. Ces normes sont volontaires, mais elles sont exigées par des clients, rassurent des partenaires et servent de preuve de diligence face aux textes légaux. Ce cours détaille leur structure et la façon dont elles se complètent, sans jamais les présenter comme une conformité légale automatique.",
    "sections": [
      {
        "id": "logique-smsi",
        "title": "La logique d’un système de management",
        "blocks": [
          {
            "t": "p",
            "text": "Un **système de management** est un ensemble de politiques, de processus et de responsabilités qui permet d’atteindre des objectifs de façon répétable. Les normes ISO de management partagent une structure commune, ce qui facilite leur combinaison : contexte de l’organisation, leadership, planification, support, fonctionnement, évaluation des performances, amélioration. Le cycle de progrès est souvent résumé par **planifier, faire, vérifier, agir**."
          },
          {
            "t": "table",
            "head": [
              "Étape",
              "Dans un SMSI"
            ],
            "rows": [
              [
                "**Planifier**",
                "Définir le périmètre, apprécier les risques, choisir les mesures, fixer des objectifs"
              ],
              [
                "**Faire**",
                "Mettre en œuvre les mesures et les processus"
              ],
              [
                "**Vérifier**",
                "Mesurer, auditer en interne, revoir par la direction"
              ],
              [
                "**Agir**",
                "Corriger les écarts, améliorer"
              ]
            ]
          },
          {
            "t": "def",
            "term": "SMSI",
            "text": "Système de management de la sécurité de l’information : cadre organisationnel qui définit, met en œuvre, surveille et améliore la sécurité de l’information selon les risques de l’organisation."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Management ≠ technique",
            "text": "La norme exige que la direction soit impliquée, que les rôles soient attribués et que les décisions soient tracées. Un pare-feu sans politique ni revue est un outil ; un pare-feu piloté par un SMSI est une mesure gérée."
          }
        ]
      },
      {
        "id": "iso-27001",
        "title": "ISO/IEC 27001 : les exigences certifiables",
        "blocks": [
          {
            "t": "p",
            "text": "L’**ISO/IEC 27001** définit les exigences d’un SMSI. Ses clauses 4 à 10 sont obligatoires pour prétendre à la conformité : contexte et parties intéressées, périmètre (clause 4) ; leadership et politique (5) ; planification, appréciation et traitement des risques, objectifs (6) ; ressources, compétences, sensibilisation, communication, informations documentées (7) ; fonctionnement (8) ; évaluation des performances, audit interne, revue de direction (9) ; amélioration, non-conformités et actions correctives (10). L’**annexe A** liste des mesures de référence parmi lesquelles l’organisation choisit celles qui répondent à ses risques."
          },
          {
            "t": "table",
            "head": [
              "Clause",
              "Contenu",
              "Preuve typique"
            ],
            "rows": [
              [
                "4 Contexte",
                "Enjeux, parties intéressées, périmètre",
                "Document de périmètre"
              ],
              [
                "5 Leadership",
                "Engagement de la direction, politique, rôles",
                "Politique signée, organigramme"
              ],
              [
                "6 Planification",
                "Risques, opportunités, objectifs, traitement des risques",
                "Méthode de risques, plan de traitement, déclaration d’applicabilité"
              ],
              [
                "7 Support",
                "Ressources, compétences, sensibilisation, documents",
                "Dossiers de formation, procédures"
              ],
              [
                "8 Fonctionnement",
                "Exécution des processus et du traitement des risques",
                "Registres d’exécution"
              ],
              [
                "9 Évaluation",
                "Indicateurs, audit interne, revue de direction",
                "Rapports, comptes rendus"
              ],
              [
                "10 Amélioration",
                "Non-conformités, actions correctives",
                "Registre des actions"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Version à retenir",
            "text": "La version de référence est l’ISO/IEC 27001:2022, publiée en octobre 2022, avec un amendement de 2024 sur la prise en compte du changement climatique. Les certificats délivrés selon l’édition 2013 devaient avoir migré vers l’édition 2022 avant le 31 octobre 2025. Ces éléments n’ont pas pu être relus sur le site officiel de l’ISO lors de la dernière vérification du cours : reconfirmez l’édition en vigueur auprès de l’organisme de normalisation."
          }
        ]
      },
      {
        "id": "iso-27002",
        "title": "ISO/IEC 27002 : le catalogue de mesures",
        "blocks": [
          {
            "t": "p",
            "text": "L’**ISO/IEC 27002** n’est pas certifiable : c’est un guide de bonnes pratiques qui décrit, pour chaque mesure, son objectif, des recommandations de mise en œuvre et des attributs. L’édition 2022 regroupe **93 mesures** en quatre thèmes, alignées sur l’annexe A de l’ISO/IEC 27001:2022."
          },
          {
            "t": "table",
            "head": [
              "Thème",
              "Nombre de mesures",
              "Exemples"
            ],
            "rows": [
              [
                "**Organisationnelles**",
                "37",
                "Politiques, rôles, renseignement sur les menaces, gestion des fournisseurs, gestion des incidents, continuité"
              ],
              [
                "**Relatives aux personnes**",
                "8",
                "Vérification des candidats, sensibilisation, processus disciplinaire, télétravail"
              ],
              [
                "**Physiques**",
                "14",
                "Périmètres de sécurité, accès physique, surveillance, protection des équipements"
              ],
              [
                "**Technologiques**",
                "34",
                "Authentification, droits d’accès, chiffrement, sauvegardes, journalisation, développement sécurisé"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Pour chaque mesure, l’organisation décide de l’**appliquer ou de l’exclure**, et le justifie dans la **déclaration d’applicabilité** (DdA). Une mesure exclue sans justification est une non-conformité ; une mesure ajoutée parce que les risques l’exigent est tout à fait possible : l’annexe A n’est pas limitative."
          },
          {
            "t": "example",
            "title": "Exemple : justifier l’exclusion d’une mesure",
            "blocks": [
              {
                "t": "p",
                "text": "Une société sans développement interne exclut les mesures de développement sécurisé de la DdA, en indiquant que ses logiciels sont acquis et que le contrôle repose sur la sélection et la gestion des fournisseurs. La justification est écrite, datée et approuvée : c’est ce qu’un auditeur vérifiera."
              }
            ]
          }
        ]
      },
      {
        "id": "iso-27005",
        "title": "ISO/IEC 27005 et la gestion des risques",
        "blocks": [
          {
            "t": "p",
            "text": "L’ISO/IEC 27001 impose d’apprécier et de traiter les risques, mais **ne prescrit pas de méthode unique**. L’**ISO/IEC 27005** fournit des lignes directrices pour la gestion des risques liés à la sécurité de l’information : établir le contexte, identifier, analyser et évaluer les risques, les traiter, les communiquer et les surveiller. Des méthodes en pratique : EBIOS Risk Manager (ANSSI, très utilisée en France), ISO 31000 comme cadre général, ou une méthode interne documentée."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Établir le contexte** : critères d’évaluation, seuils d’acceptation.",
              "**Identifier** les actifs, les menaces, les vulnérabilités et les conséquences.",
              "**Analyser et évaluer** : vraisemblance et impact, niveau de risque.",
              "**Traiter** : réduire, accepter, éviter, transférer.",
              "**Valider le risque résiduel** par le propriétaire du risque.",
              "**Surveiller** et revoir à intervalles planifiés."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Cohérence",
            "text": "La méthode peut varier, mais elle doit produire des résultats **comparables et reproductibles** d’une évaluation à l’autre. L’auditeur vérifie que le plan de traitement répond aux risques évalués, non que la méthode porte un nom particulier."
          }
        ]
      },
      {
        "id": "iso-22301",
        "title": "ISO 22301 : la continuité d’activité",
        "blocks": [
          {
            "t": "p",
            "text": "L’**ISO 22301** spécifie les exigences d’un système de management de la continuité d’activité (SMCA) : être capable de poursuivre ou de reprendre les activités critiques après une perturbation. Elle repose sur une **analyse d’impact sur l’activité** (BIA) qui détermine les activités prioritaires, la durée maximale d’interruption admissible et la perte de données acceptable, puis sur des stratégies, des plans, des exercices et une amélioration continue."
          },
          {
            "t": "table",
            "head": [
              "Notion",
              "Définition courte"
            ],
            "rows": [
              [
                "**BIA**",
                "Analyse d’impact sur l’activité : quelles activités sont critiques et quel est le coût d’une interruption"
              ],
              [
                "**RTO**",
                "Durée maximale d’interruption admissible avant reprise"
              ],
              [
                "**RPO**",
                "Perte de données maximale admissible, exprimée en durée"
              ],
              [
                "**Plan de continuité**",
                "Procédures pour poursuivre les activités critiques"
              ],
              [
                "**Plan de reprise**",
                "Procédures pour rétablir les systèmes et les services"
              ],
              [
                "**Exercice**",
                "Test réaliste qui prouve que le plan fonctionne"
              ]
            ]
          },
          {
            "t": "p",
            "text": "La version de référence est l’ISO 22301:2019, avec un amendement de 2024. Elle complète l’ISO/IEC 27001 (qui traite de la continuité de la sécurité de l’information) sans la remplacer, et trouve un écho dans des textes comme DORA et NIS2, qui exigent aussi des capacités de continuité et de reprise."
          },
          {
            "t": "def",
            "term": "RTO et RPO",
            "text": "Le RTO est la durée maximale d’interruption admissible ; le RPO est la perte de données maximale admissible, exprimée en durée."
          }
        ]
      },
      {
        "id": "certification",
        "title": "La certification : déroulement et rôle de l’accréditation",
        "blocks": [
          {
            "t": "p",
            "text": "Une organisation qui souhaite être certifiée choisit un **organisme de certification**, lui-même **accrédité** (en France par le COFRAC, ou par un organisme équivalent d’un autre pays) selon une norme qui fixe les exigences applicables aux organismes qui certifient les SMSI. L’audit suit des principes décrits dans l’ISO 19011."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Préparation** : périmètre, appréciation des risques, déclaration d’applicabilité, audit interne et revue de direction déjà réalisés.",
              "**Audit de l’étape 1** : examen documentaire et de la préparation.",
              "**Audit de l’étape 2** : vérification sur site de la mise en œuvre.",
              "**Traitement des écarts** : non-conformités majeures et mineures, plan d’actions.",
              "**Décision de certification** par l’organisme, pour un cycle de **trois ans**.",
              "**Audits de surveillance** chaque année et **audit de renouvellement** au terme du cycle."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Ce que la certification n’est pas",
            "text": "Elle atteste qu’un SMSI sur un **périmètre donné** respecte la norme. Elle ne garantit ni l’absence d’incident, ni la conformité au RGPD, à NIS2 ou à DORA, ni la qualité des mesures hors périmètre. Lisez toujours le **certificat** : périmètre, déclaration d’applicabilité, dates, organisme."
          }
        ]
      },
      {
        "id": "lien-reglementation",
        "title": "Normes et réglementation : comment les relier",
        "blocks": [
          {
            "t": "p",
            "text": "Les textes légaux exigent des résultats (gérer les risques, notifier, assurer la continuité) ; les normes décrivent **comment s’organiser** pour les atteindre. Un SMSI mature facilite la conformité, car il fournit déjà politiques, analyse de risques, gestion des incidents, gestion des fournisseurs et revue de direction. Mais il faut **cartographier** les exigences légales et vérifier chacune."
          },
          {
            "t": "table",
            "head": [
              "Exigence légale",
              "Ce que le SMSI apporte",
              "Ce qu’il reste à vérifier"
            ],
            "rows": [
              [
                "RGPD (article 32, sécurité)",
                "Mesures et analyse de risques",
                "Bases légales, droits, registre, notification, transferts"
              ],
              [
                "NIS2 (mesures de gestion des risques)",
                "Politiques, gestion des incidents, fournisseurs, continuité",
                "Qualification d’entité, délais de notification, responsabilité de la direction"
              ],
              [
                "DORA (résilience opérationnelle)",
                "Gestion des risques TIC, continuité, tests",
                "Registre des prestataires, tests avancés, notification d’incidents majeurs"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Réflexe d’auditeur",
            "text": "Une norme est un moyen, pas une obligation. Quand un texte légal est en jeu, on montre **l’article**, la **mesure** qui y répond et la **preuve**."
          }
        ]
      },
      {
        "id": "exercice-choix",
        "title": "Mise en situation : quelle norme pour quelle question ?",
        "blocks": [
          {
            "t": "p",
            "text": "Un client demande une preuve que la sécurité est gérée : la certification ISO/IEC 27001 répond, sur un périmètre qu’il faut lire. Une équipe cherche comment mettre en œuvre une mesure : ISO/IEC 27002 guide. Un responsable veut structurer son analyse de risques : ISO/IEC 27005, ou une méthode comme EBIOS RM. La direction s’inquiète de l’arrêt d’activité : ISO 22301."
          },
          {
            "t": "p",
            "text": "Vérifiez toujours l’édition en vigueur et le périmètre du certificat : une certification limitée à un service ne dit rien des autres."
          },
          {"t":"p","text":"Demandez enfin qui a certifié et si l’organisme est accrédité."},
          {"t":"p","text":"Lisez aussi la déclaration d’applicabilité lorsque le client la communique : elle indique les mesures retenues et les exclusions justifiées."},
          {"t":"p","text":"Notez la date de fin de validité du certificat."},
          {"t":"p","text":"Vérifiez aussi le périmètre."}
        ]
      }
    ],
    "useCases": [
      "Un RSSI prépare la certification ISO/IEC 27001 de son périmètre cloud exigée par un client majeur.",
      "Un auditeur interne vérifie la déclaration d’applicabilité et la cohérence entre risques et mesures.",
      "Un responsable de la continuité conduit une analyse d’impact sur l’activité et fixe des objectifs de reprise.",
      "Un consultant aligne un SMSI existant sur de nouvelles exigences légales en cartographiant les écarts."
    ],
    "commonMistakes": [
      "Définir un **périmètre** trop étroit pour obtenir plus facilement le certificat, puis le présenter comme valable pour toute l’organisation.",
      "Copier-coller les **93 mesures** dans la déclaration d’applicabilité sans les justifier.",
      "Confondre l’**ISO/IEC 27001** (exigences, certifiable) et l’**ISO/IEC 27002** (guide, non certifiable).",
      "Considérer le **certificat** comme une preuve de conformité légale.",
      "Négliger les **audits internes** et la **revue de direction**, pourtant exigés."
    ],
    "bestPractices": [
      "Définir un **périmètre** cohérent avec les activités et les attentes des clients.",
      "Documenter la **méthode de risques** et conserver les résultats datés.",
      "Justifier chaque **inclusion et exclusion** dans la déclaration d’applicabilité.",
      "Tester la **continuité** par des exercices réalistes et en tirer des actions.",
      "Mettre à jour la **cartographie** entre normes et textes légaux à chaque changement réglementaire."
    ],
    "keyPoints": [
      "Une norme de management décrit comment s’organiser, pas quelle technologie acheter.",
      "ISO/IEC 27001 : exigences certifiables ; ISO/IEC 27002 : 93 mesures, guide non certifiable.",
      "La déclaration d’applicabilité justifie l’inclusion ou l’exclusion de chaque mesure.",
      "ISO/IEC 27005 guide la gestion des risques ; la méthode est libre mais doit être cohérente.",
      "ISO 22301 : analyse d’impact, RTO, RPO, plans et exercices.",
      "Certification : cycle de trois ans, audits de surveillance annuels, organisme accrédité."
    ]
  },
  "practice": [
    {
      "id": "declaration-applicabilite",
      "kind": "guided",
      "title": "Rédiger des lignes de déclaration d’applicabilité",
      "context": [
        {
          "t": "p",
          "text": "Une société de 60 personnes édite un service en ligne hébergé chez un fournisseur cloud. Elle n’a **aucun** site de production physique propre (les bureaux sont loués), mais développe son logiciel en interne. Vous devez justifier trois mesures : **contrôle d’accès physique des centres de données**, **développement sécurisé**, **sauvegarde des informations**."
        }
      ],
      "steps": [
        "Pour chaque mesure, indiquez : applicable ou exclue, justification, preuve attendue.",
        "Précisez ce qui change pour la mesure physique compte tenu de l’hébergeur.",
        "Dites quel risque résiduel justifie la mesure de sauvegarde."
      ]
    },
    {
      "id": "bia-continuite",
      "kind": "case",
      "title": "Fixer des objectifs de continuité",
      "context": [
        {
          "t": "p",
          "text": "Une plateforme de réservation encaisse en moyenne 40 000 € par heure en période de pointe. L’équipe métier estime qu’une interruption de plus de 4 heures entraînerait des pertes de clientèle importantes, et qu’une perte de plus de 15 minutes de réservations est inacceptable. Les sauvegardes sont aujourd’hui réalisées chaque nuit."
        }
      ],
      "steps": [
        "Déduisez les RTO et RPO cibles de la plateforme.",
        "Comparez avec la situation actuelle.",
        "Proposez deux actions pour réduire l’écart et une manière de les prouver."
      ]
    },
    {
      "id": "lire-certificat",
      "kind": "analysis",
      "title": "Lire un certificat ISO/IEC 27001",
      "context": [
        {
          "t": "p",
          "text": "Un fournisseur vous présente un certificat ISO/IEC 27001 pour « la gestion des infrastructures du centre de données de Lyon ». Vous comptez lui confier le traitement de données de santé de vos clients via son application, développée par une autre équipe et hébergée à Paris."
        }
      ],
      "steps": [
        "Relevez les éléments du certificat à vérifier.",
        "Indiquez si ce certificat suffit à votre besoin.",
        "Listez les preuves complémentaires à demander."
      ]
    },
      {
        "id": "labo-compliance-evidence",
        "kind": "analysis",
        "title": "Des preuves à la hauteur des affirmations ?",
        "labId": "compliance-evidence-lab",
        "context": [
          {
            "t": "p",
            "text": "Évaluez un dossier de preuves avant un audit interne."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et lisez les affirmations.",
          "Rapprochez chaque preuve et rédigez les constats."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Normes ISO/IEC 27001, 27002 et 27005 : fiches officielles",
      "source": "ISO",
      "url": "https://www.iso.org/isoiec-27001-information-security.html"
    },
    {
      "title": "Méthode EBIOS Risk Manager",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/la-methode-ebios-risk-manager"
    },
    {
      "title": "Accréditation des organismes de certification",
      "source": "COFRAC",
      "url": "https://www.cofrac.fr/"
    }
  ]
};
