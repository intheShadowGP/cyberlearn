import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "s-conformite-multi-referentiels",
  "lesson": {
    "intro": "Une organisation réelle ne subit pas un texte à la fois. Un éditeur de logiciel de santé hébergé dans le cloud doit au moins articuler le RGPD, le référentiel d’hébergement de données de santé, des exigences de sécurité du cloud, le Cyber Resilience Act pour son produit, et parfois NIS2 et l’AI Act. Ce cours apprend à **cartographier** les exigences, à repérer ce qui est un texte légal et ce qui est une certification volontaire, à **mutualiser** les preuves et à construire un plan de conformité daté. Il traite aussi trois textes à fort impact pratique : HDS, SecNumCloud et le Data Act, ainsi qu’eIDAS 2.0. Les points qui n’ont pas pu être relus sur les sources officielles sont signalés et doivent être revérifiés.",
    "sections": [
      {
        "id": "cartographie",
        "title": "Cartographier : légal, certification, qualification, référentiel",
        "blocks": [
          {
            "t": "p",
            "text": "Avant de traiter les exigences, il faut classer chaque texte par nature : cela détermine qui est tenu, comment on prouve et ce qu’on risque."
          },
          {
            "t": "table",
            "head": [
              "Élément",
              "Nature",
              "Qui est tenu ?",
              "Preuve"
            ],
            "rows": [
              [
                "RGPD, DORA, AI Act, CRA, Data Act, eIDAS",
                "Règlements : droit directement applicable",
                "Les acteurs dans le champ du texte",
                "Documentation, registres, contrôles des autorités"
              ],
              [
                "NIS2, directive sur la responsabilité du fait des produits",
                "Directives : effets via les lois nationales",
                "Selon la loi de transposition",
                "Selon la loi nationale"
              ],
              [
                "ISO/IEC 27001, ISO 22301",
                "Normes volontaires, certifiables",
                "Celui qui s’y engage ou à qui un client l’impose",
                "Certificat d’un organisme accrédité"
              ],
              [
                "HDS",
                "Certification exigée par le droit français pour héberger certaines données de santé",
                "Les hébergeurs concernés",
                "Certificat d’un organisme accrédité"
              ],
              [
                "SecNumCloud",
                "Référentiel de l’ANSSI, avec qualification",
                "Volontaire, ou exigé par un client, un marché ou une règle",
                "Qualification délivrée après évaluation"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Le piège du vocabulaire",
            "text": "Dire « conforme à SecNumCloud » ou « certifié HDS » sans préciser le périmètre, la date et l’organisme ne prouve rien. De même, ne jamais dire qu’un référentiel est « obligatoire » sans citer le texte ou le contrat qui l’impose."
          },
          {
            "t": "def",
            "term": "Qualification",
            "text": "Reconnaissance délivrée à un produit ou à un service après évaluation de sa conformité à un référentiel, par exemple celui de l’ANSSI pour les offres cloud."
          }
        ]
      },
      {
        "id": "hds",
        "title": "HDS : hébergement de données de santé",
        "blocks": [
          {
            "t": "p",
            "text": "En France, héberger des données de santé à caractère personnel recueillies à l’occasion d’activités de prévention, de diagnostic, de soins ou de suivi social et médico-social, pour le compte du responsable du traitement, exige en principe une **certification** d’hébergeur de données de santé (HDS), délivrée par un organisme de certification accrédité, sur la base d’un référentiel. Cette exigence repose sur le code de la santé publique."
          },
          {
            "t": "list",
            "items": [
              "**Qui est concerné** : les hébergeurs (sociétés d’hébergement, fournisseurs cloud, éditeurs qui hébergent eux-mêmes les données de leurs clients).",
              "**Qui ne l’est pas par ce seul fait** : l’établissement de santé qui conserve ses propres données dans son système.",
              "**Preuve** : certificat HDS, avec son périmètre d’activités et ses dates.",
              "**Complément** : le RGPD s’applique en parallèle (sous-traitance, sécurité, droits, violations)."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "À vérifier à chaque usage",
            "text": "Le contenu exact du référentiel, sa version, ses activités certifiables et ses échéances n’ont pas pu être relus sur le site officiel de l’agence du numérique en santé lors de la vérification du cours. Lisez le référentiel en vigueur et le certificat de l’hébergeur avant tout engagement."
          },
          {
            "t": "example",
            "title": "Exemple : un éditeur de dossiers patients",
            "blocks": [
              {
                "t": "p",
                "text": "Un éditeur vend un logiciel de dossier patient en ligne et héberge les données chez un fournisseur cloud. Il doit vérifier que le fournisseur est certifié HDS pour les activités concernées, que le contrat de sous-traitance du RGPD est signé et que sa propre activité d’hébergement éventuelle est couverte. Un certificat obtenu pour une autre activité ne suffit pas."
              }
            ]
          }
        ]
      },
      {
        "id": "secnumcloud",
        "title": "SecNumCloud : qualification des prestataires cloud",
        "blocks": [
          {
            "t": "p",
            "text": "SecNumCloud est un **référentiel** de l’agence nationale de la sécurité des systèmes d’information qui décrit des exigences de sécurité pour des prestataires de services d’informatique en nuage. Un prestataire peut obtenir une **qualification** après évaluation par un centre d’évaluation. Le référentiel couvre notamment la sécurité de l’exploitation, la protection des données, la gestion des sous-traitants et des exigences de protection contre l’application de lois extérieures à l’Union, selon la version en vigueur."
          },
          {
            "t": "table",
            "head": [
              "Question",
              "Réponse prudente"
            ],
            "rows": [
              [
                "Est-ce obligatoire ?",
                "Pas pour tous : exigé par certains clients, marchés publics ou règles sectorielles, à vérifier dans le texte ou le contrat applicable"
              ],
              [
                "Est-ce une norme ISO ?",
                "Non : c’est un référentiel national avec une procédure de qualification"
              ],
              [
                "Vaut-il conformité au RGPD ?",
                "Non : il apporte des garanties de sécurité, sans dispenser des obligations du RGPD"
              ],
              [
                "Que lire avant de s’appuyer sur une qualification ?",
                "Le périmètre précis des offres qualifiées, la version du référentiel et la date de qualification"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Version non confirmée",
            "text": "Le numéro de version du référentiel, ses exigences actuelles et la liste des prestataires qualifiés n’ont pas pu être relus sur le site officiel de l’agence lors de la vérification du cours. Consultez la source officielle avant de citer une exigence précise."
          }
        ]
      },
      {
        "id": "eidas",
        "title": "eIDAS 2.0 et le portefeuille européen d’identité numérique",
        "blocks": [
          {
            "t": "p",
            "text": "Le règlement (UE) 2024/1183, dit **eIDAS 2.0**, modifie le cadre de l’identification électronique et des services de confiance. Il est entré en vigueur le **20 mai 2024** et prévoit un **portefeuille européen d’identité numérique** que chaque État membre doit proposer à ses citoyens et résidents au plus tard **24 mois après l’entrée en vigueur des actes d’exécution** correspondants. La date de ces actes d’exécution n’a pas été confirmée lors de la vérification du cours."
          },
          {
            "t": "list",
            "items": [
              "**Portefeuille d’identité** : permet de stocker et de présenter des attestations d’identité et des attestations électroniques d’attributs, avec un contrôle de la personne sur ce qu’elle partage.",
              "**Services de confiance** : signatures, cachets, horodatages, envoi recommandé électronique, authentification de sites ; leur fourniture qualifiée suppose une évaluation de conformité.",
              "**Acceptation** : certaines organisations devront accepter le portefeuille dans leurs services, selon les conditions fixées par le règlement."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Pour un architecte",
            "text": "Traitez le portefeuille comme une source d’identité et d’attributs vérifiables : minimisez les données demandées, validez les signatures, journalisez les présentations et prévoyez une solution de repli pour les personnes sans portefeuille."
          }
        ]
      },
      {
        "id": "data-act",
        "title": "Data Act : accès aux données et changement de fournisseur",
        "blocks": [
          {
            "t": "p",
            "text": "Le règlement (UE) 2023/2854, dit **Data Act**, est applicable depuis le **12 septembre 2025**. Il organise l’accès aux données générées par les produits connectés et les services associés, des règles d’équité dans les contrats entre entreprises, l’accès exceptionnel des organismes publics en cas de besoin exceptionnel, des exigences d’interopérabilité et le **changement de fournisseur de services de traitement de données** (cloud)."
          },
          {
            "t": "table",
            "head": [
              "Règle sur le changement de fournisseur",
              "Contenu"
            ],
            "rows": [
              [
                "Préavis du client",
                "Au maximum deux mois"
              ],
              [
                "Période de transition",
                "Au moins 30 jours"
              ],
              [
                "Récupération des données par le client",
                "Au moins 30 jours"
              ],
              [
                "Frais de changement",
                "Supprimés à partir du 12 janvier 2027"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Pour un client, cela signifie négocier des contrats **réversibles** : formats d’export, assistance, durée de conservation après la résiliation. Pour un fournisseur, cela suppose d’outiller l’export et la migration. Pour un fabricant de produits connectés, cela suppose de concevoir l’accès des utilisateurs à leurs données dès la conception."
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Lien avec la sécurité",
            "text": "Les exigences de réversibilité ne doivent pas affaiblir la sécurité : l’export de données massives doit être authentifié, journalisé et protégé, et la suppression des données après le transfert doit être démontrable."
          }
        ]
      },
      {
        "id": "frise",
        "title": "La frise des échéances 2024–2028 (vérifiée le 6 décembre 2026)",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Date",
              "Échéance",
              "Statut"
            ],
            "rows": [
              [
                "13 décembre 2024",
                "Règlement (UE) 2023/988 sur la sécurité générale des produits applicable",
                "Vérifié"
              ],
              [
                "17 janvier 2025",
                "DORA applicable",
                "Vérifié"
              ],
              [
                "2 février 2025",
                "AI Act : pratiques interdites et littératie en IA",
                "Vérifié"
              ],
              [
                "2 août 2025",
                "AI Act : modèles d’IA à usage général",
                "Vérifié"
              ],
              [
                "12 septembre 2025",
                "Data Act applicable",
                "Vérifié"
              ],
              [
                "2 août 2026",
                "AI Act : transparence (article 50), avec un régime transitoire jusqu’au 2 décembre 2026",
                "Vérifié"
              ],
              [
                "11 septembre 2026",
                "Cyber Resilience Act : notifications",
                "Sources secondaires concordantes"
              ],
              [
                "2 décembre 2026",
                "AI Act : nouvelle interdiction applicable ; fin du régime transitoire de l’article 50",
                "Vérifié"
              ],
              [
                "9 décembre 2026",
                "Transposition de la directive (UE) 2024/2853 sur la responsabilité du fait des produits défectueux",
                "Vérifié"
              ],
              [
                "12 janvier 2027",
                "Data Act : fin des frais de changement de fournisseur",
                "Vérifié"
              ],
              [
                "2 décembre 2027",
                "AI Act : systèmes à haut risque de l’annexe III",
                "Vérifié"
              ],
              [
                "11 décembre 2027",
                "Cyber Resilience Act : essentiel des autres obligations",
                "Sources secondaires concordantes"
              ],
              [
                "2 août 2028",
                "AI Act : produits réglementés de l’annexe I",
                "Vérifié"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "NIS2 en France",
            "text": "Le statut de la loi française de transposition de NIS2 n’a pas pu être confirmé : la frise ne contient donc pas de date nationale. Vérifiez l’état sur Légifrance avant de planifier."
          }
        ]
      },
      {
        "id": "matrice-preuves",
        "title": "Matrice de correspondance et preuves mutualisées",
        "blocks": [
          {
            "t": "p",
            "text": "Une même mesure alimente plusieurs exigences. La **matrice** relie chaque exigence (article ou clause) à une mesure, un responsable, une preuve et une date de revue. L’objectif est de « prouver une fois, réutiliser partout », sans présumer qu’une preuve vaut pour un autre texte."
          },
          {
            "t": "table",
            "head": [
              "Mesure",
              "RGPD",
              "NIS2",
              "DORA",
              "CRA",
              "ISO/IEC 27001",
              "Preuve"
            ],
            "rows": [
              [
                "Gestion des incidents et notification",
                "Art. 33–34",
                "Art. 23",
                "Incidents majeurs",
                "Art. 14",
                "Clause 8, mesures organisationnelles",
                "Procédure, exercice, registre"
              ],
              [
                "Gestion des fournisseurs",
                "Art. 28",
                "Art. 21",
                "Registre et contrats",
                "Composants",
                "Mesures fournisseurs",
                "Registre, contrats, évaluations"
              ],
              [
                "Sauvegardes et continuité",
                "Art. 32",
                "Art. 21",
                "Tests, reprise",
                "Disponibilité",
                "Continuité",
                "Rapports d’exercice"
              ],
              [
                "Gouvernance",
                "Responsabilité",
                "Art. 20",
                "Organe de direction",
                "Direction du fabricant",
                "Clause 5",
                "Comptes rendus, politique approuvée"
              ],
              [
                "Gestion des vulnérabilités",
                "Art. 32",
                "Art. 21",
                "Tests",
                "Annexe I, SBOM",
                "Mesures technologiques",
                "Journaux de correctifs, rapports"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Mutualiser n’est pas assimiler",
            "text": "Une preuve peut servir plusieurs textes, mais chaque texte garde ses définitions, ses délais et ses destinataires. Gardez une colonne « particularités » dans la matrice."
          },
          {
            "t": "def",
            "term": "Matrice de conformité",
            "text": "Tableau qui relie chaque exigence (article ou clause) à une mesure, un responsable, une preuve et une date de revue, pour piloter la conformité à plusieurs textes."
          }
        ]
      },
      {
        "id": "audit-plan",
        "title": "Audit de conformité et plan de mise en œuvre",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Définir le périmètre** : entités, produits, services, données, pays.",
              "**Cartographier les textes** et leur statut (en vigueur, applicable, en transposition) avec la date de vérification.",
              "**Mesurer l’écart** par exigence : conforme, partiel, non conforme, non applicable, avec la preuve.",
              "**Prioriser** selon l’échéance, le risque et l’effort ; traiter d’abord ce qui est déjà applicable.",
              "**Planifier** les actions, les responsables, les budgets et les jalons.",
              "**Auditer** régulièrement : audit interne annuel, revue de direction, suivi des écarts.",
              "**Veiller** : suivre les évolutions réglementaires et dater chaque mise à jour."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : priorisation pour un éditeur de santé",
            "blocks": [
              {
                "t": "p",
                "text": "Priorité 1 : RGPD et hébergement HDS, déjà exigibles et à fort impact. Priorité 2 : préparation de la notification du CRA, applicable depuis le 11 septembre 2026. Priorité 3 : suivi de NIS2 selon l’état de la loi. Priorité 4 : AI Act si le produit embarque de l’IA, avec l’échéance de décembre 2027 à reconfirmer."
              }
            ]
          }
        ]
      }
    ],
    "useCases": [
      "Un responsable conformité construit la matrice des exigences d’un éditeur de santé en nuage.",
      "Un acheteur vérifie les certificats HDS et les qualifications d’un fournisseur cloud avant de contractualiser.",
      "Un architecte prépare l’intégration d’un portefeuille d’identité numérique dans un service public en ligne.",
      "Un directeur technique renégocie un contrat cloud pour intégrer les règles de changement de fournisseur du Data Act."
    ],
    "commonMistakes": [
      "Présenter un **référentiel volontaire** comme une obligation légale, ou l’inverse.",
      "Citer un **certificat** sans vérifier son périmètre, sa date et l’organisme.",
      "Supposer qu’une **preuve** vaut pour tous les textes sans vérifier leurs particularités.",
      "Ignorer les **échéances déjà applicables** pour se concentrer sur les futures.",
      "Oublier que la **conformité est datée** : un texte ou une version peuvent avoir changé."
    ],
    "bestPractices": [
      "Tenir une **matrice vivante** exigences–mesures–preuves, avec responsable et date de revue.",
      "Classer chaque texte par **nature** (règlement, directive, norme, certification, qualification).",
      "Traiter d’abord l’**applicable aujourd’hui**, puis planifier le reste.",
      "Exiger des **certificats lisibles** : périmètre, dates, organisme, version du référentiel.",
      "Prévoir la **réversibilité** et la sortie dans chaque contrat de services numériques."
    ],
    "keyPoints": [
      "Distinguer règlement, directive, norme, certification, qualification et référentiel.",
      "HDS : certification pour l’hébergement de données de santé ; vérifier périmètre et version du référentiel.",
      "SecNumCloud : référentiel et qualification de l’ANSSI, non obligatoire pour tous.",
      "eIDAS 2.0 : portefeuille d’identité numérique ; date des actes d’exécution à confirmer.",
      "Data Act : applicable depuis le 12 septembre 2025 ; frais de changement supprimés au 12 janvier 2027.",
      "Matrice et frise : prouver une fois, dater, traiter d’abord l’applicable."
    ]
  },
  "practice": [
    {
      "id": "classer-elements",
      "kind": "guided",
      "title": "Classer huit éléments par nature",
      "context": [
        {
          "t": "p",
          "text": "Classez chacun comme règlement, directive, norme, certification, qualification ou référentiel : RGPD, NIS2, ISO/IEC 27001, certificat HDS, SecNumCloud (le document), qualification SecNumCloud d’un prestataire, Data Act, ISO 22301."
        }
      ],
      "steps": [
        "Remplissez la nature de chaque élément.",
        "Indiquez qui est tenu et quelle preuve est attendue.",
        "Dites lesquels sont volontaires par défaut."
      ]
    },
    {
      "id": "contrat-cloud",
      "kind": "case",
      "title": "Réviser un contrat cloud avec le Data Act",
      "context": [
        {
          "t": "p",
          "text": "Un contrat de services cloud prévoit : préavis de résiliation de six mois, récupération des données possible pendant dix jours après la fin, frais de sortie de 15 000 euros, formats d’export propriétaires."
        }
      ],
      "steps": [
        "Repérez les clauses incompatibles avec les règles de changement de fournisseur.",
        "Proposez des clauses conformes.",
        "Indiquez ce qui dépend de la date."
      ]
    },
    {
      "id": "plan-priorise",
      "kind": "analysis",
      "title": "Prioriser un plan de conformité",
      "context": [
        {
          "t": "p",
          "text": "Un éditeur de 150 salariés vend un logiciel de dossier patient avec une fonction d’aide au tri par IA, hébergé chez un fournisseur cloud. Il n’a ni certification ISO 27001, ni procédure de notification d’incident, ni SBOM."
        }
      ],
      "steps": [
        "Listez les textes qui s’appliquent probablement et leur statut.",
        "Proposez l’ordre de priorité.",
        "Indiquez les preuves à produire en premier."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Règlement (UE) 2023/2854 (Data Act) — texte officiel",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2023/2854/oj"
    },
    {
      "title": "Règlement (UE) 2024/1183 (eIDAS 2.0) — texte officiel",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2024/1183/oj"
    },
    {
      "title": "Hébergement de données de santé",
      "source": "Agence du numérique en santé",
      "url": "https://esante.gouv.fr/"
    },
    {
      "title": "Référentiels et qualifications",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/"
    }
  ]
};
