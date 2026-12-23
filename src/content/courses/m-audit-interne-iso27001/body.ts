import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "m-audit-interne-iso27001",
  "lesson": {
    "intro": "L’audit interne est l’exigence de la norme qui donne au système de management sa capacité à se corriger : sans lui, l’organisation découvre ses écarts le jour de l’audit de certification, ou le jour d’un incident. Un bon audit n’est ni une chasse aux fautes ni une vérification de forme : c’est une **comparaison méthodique de la réalité à des critères**, fondée sur des **preuves**, qui aboutit à des constats exploitables. Ce cours suit le déroulement d’un audit, de la préparation au suivi des actions, avec les gestes de l’auditeur : poser les bonnes questions, échantillonner, rédiger un constat qui ne se discute pas. Les principes d’audit décrits ici suivent la pratique usuelle des normes de management ; les textes de l’ISO, qui sont protégés, ne sont pas reproduits et n’ont pas pu être relus lors de la vérification du cours.",
    "sections": [
      {
        "id": "programme-principes",
        "title": "Programme d’audit et principes de l’audit",
        "blocks": [
          {
            "t": "p",
            "text": "Un **programme d’audit** planifie, sur un cycle (en général la durée de la certification), quels processus et quels sites sont audités, à quelle fréquence, par qui et avec quels moyens. Il s’appuie sur les **risques** et l’importance des processus, ainsi que sur les résultats des audits précédents : un processus où l’on a trouvé des écarts, ou sensible, est audité plus souvent."
          },
          {
            "t": "table",
            "head": [
              "Principe",
              "Sens pratique"
            ],
            "rows": [
              [
                "**Intégrité**",
                "L’auditeur est honnête, compétent et rapporte sans complaisance"
              ],
              [
                "**Impartialité**",
                "Il n’audite pas son propre travail ; les constats sont fidèles, même gênants"
              ],
              [
                "**Confidentialité**",
                "Les informations recueillies ne sont utilisées que pour l’audit"
              ],
              [
                "**Approche fondée sur les preuves**",
                "Les constats reposent sur des éléments vérifiables et échantillonnés"
              ],
              [
                "**Approche fondée sur le risque**",
                "L’effort se concentre sur ce qui compte le plus"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Indépendance",
            "text": "Un responsable de la sécurité qui audite sa propre politique n’est pas indépendant. L’audit interne peut être confié à une autre équipe, à un collègue d’un autre service ou à un prestataire, avec des auditeurs formés."
          },
          {
            "t": "def",
            "term": "Audit interne",
            "text": "Examen systématique, indépendant et documenté, réalisé par l’organisation sur son propre système de management, pour déterminer dans quelle mesure les critères d’audit sont satisfaits à partir de preuves."
          }
        ]
      },
      {
        "id": "preparation",
        "title": "Préparer : périmètre, critères et plan d’audit",
        "blocks": [
          {
            "t": "p",
            "text": "Un audit se prépare : **objectifs** (conformité à la norme, efficacité des mesures, préparation d’une certification), **périmètre** (processus, sites, période), **critères** (exigences de la norme, politique et procédures de l’organisation, exigences légales et contractuelles) et **plan** (qui audite quoi, avec qui, quand)."
          },
          {
            "t": "table",
            "head": [
              "Élément",
              "Contenu",
              "Exemple"
            ],
            "rows": [
              [
                "Objectif",
                "Ce que l’audit doit établir",
                "Vérifier que la gestion des accès est conforme à la politique et à la déclaration d’applicabilité"
              ],
              [
                "Périmètre",
                "Processus, sites, période",
                "Gestion des accès, arrivées et départs, six derniers mois"
              ],
              [
                "Critères",
                "Exigences auditées",
                "Politique de contrôle d’accès, mesures de la déclaration d’applicabilité retenues, clauses du SMSI"
              ],
              [
                "Méthodes",
                "Documents, entretiens, observation, tests",
                "Revue des demandes de droits, entretien du responsable, test d’un départ"
              ],
              [
                "Plan",
                "Calendrier, personnes, durée",
                "Deux jours, quatre entretiens, échantillon de trente comptes"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Étude documentaire préalable** : politique, procédures, registre des risques, déclaration d’applicabilité, rapports précédents.",
              "**Liste de questions** (liste de contrôle) adaptée au périmètre, sans s’y limiter : elle guide, elle ne contraint pas.",
              "**Information des audités** : plan envoyé à l’avance, personnes disponibles.",
              "**Compétence** de l’équipe d’audit sur les sujets audités."
            ]
          }
        ]
      },
      {
        "id": "conduite",
        "title": "Conduire : réunion d’ouverture, preuves et échantillonnage",
        "blocks": [
          {
            "t": "p",
            "text": "La **réunion d’ouverture** confirme objectifs, périmètre, plan et règles (confidentialité, interlocuteurs). L’auditeur collecte ensuite des **preuves d’audit** par quatre moyens : **documents** (politiques, enregistrements), **entretiens** (questions ouvertes), **observation** (pratiques sur le terrain) et **tests** (essai d’une procédure)."
          },
          {
            "t": "table",
            "head": [
              "Moyen",
              "Bonne pratique",
              "Piège"
            ],
            "rows": [
              [
                "Documents",
                "Vérifier la version, la date, l’approbation et l’application réelle",
                "S’arrêter à l’existence d’une procédure"
              ],
              [
                "Entretiens",
                "Questions ouvertes (« montrez-moi », « que faites-vous quand… ? »)",
                "Questions fermées qui suggèrent la réponse"
              ],
              [
                "Observation",
                "Constater la pratique réelle",
                "Pratique mise en scène pour l’audit"
              ],
              [
                "Tests",
                "Faire jouer la procédure (départ d’un salarié, restauration d’une sauvegarde)",
                "Test sur un cas trop simple"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Il est impossible de tout examiner : on **échantillonne**. L’échantillon doit être **représentatif** (sites, périodes, équipes, catégories), choisi par l’auditeur et non par l’audité, et suffisant pour conclure. Un seul écart sur un échantillon peut révéler un défaut systémique ou un cas isolé : on élargit l’échantillon pour le déterminer."
          },
          {
            "t": "example",
            "title": "Exemple : auditer la gestion des départs",
            "blocks": [
              {
                "t": "p",
                "text": "Critère : « les droits d’accès sont retirés dans les 24 heures suivant le départ ». L’auditeur demande la liste des départs des six derniers mois (population : 60), en choisit 15 au hasard, et compare la date de départ à la date de suppression des comptes. Sur 15, 3 comptes ont été supprimés après plus d’une semaine. Il élargit l’échantillon, confirme un défaut systémique (le service des ressources humaines ne prévient pas toujours l’informatique) et rédige un constat."
              }
            ]
          }
        ]
      },
      {
        "id": "constats",
        "title": "Rédiger des constats fondés sur des preuves",
        "blocks": [
          {
            "t": "p",
            "text": "Un constat compare une **preuve** à un **critère**. Il est **factuel**, **vérifiable** et **non ambigu**. On le classe : **conformité** (le critère est satisfait), **écart** (non-conformité : le critère n’est pas satisfait), **observation** ou **opportunité d’amélioration** (pas un écart mais un point de vigilance)."
          },
          {
            "t": "table",
            "head": [
              "Classement",
              "Définition courante",
              "Exemple"
            ],
            "rows": [
              [
                "**Écart majeur**",
                "Absence ou défaillance d’un élément exigé du système, ou doute sérieux sur sa capacité à atteindre ses objectifs",
                "Aucun audit interne n’a été réalisé sur le cycle ; aucune appréciation des risques"
              ],
              [
                "**Écart mineur**",
                "Défaillance isolée ou sans conséquence sur la capacité du système",
                "Une revue des accès a été faite en retard de trois semaines"
              ],
              [
                "**Observation**",
                "Point qui pourrait devenir un écart",
                "La procédure de sauvegarde est peu connue des remplaçants"
              ],
              [
                "**Point fort**",
                "Pratique remarquable",
                "Exercice de restauration trimestriel documenté"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Structure d’un constat",
            "text": "Critère (exigence ou procédure) · Preuve (ce qui a été vu, avec référence, date, échantillon) · Écart (ce qui diffère) · Conséquence ou risque. Un constat sans preuve est une opinion ; un constat sans critère est une préférence."
          },
          {
            "t": "example",
            "title": "Exemple de constat bien rédigé",
            "blocks": [
              {
                "t": "p",
                "text": "**Critère** : la procédure PR-07 impose le retrait des droits d’accès dans les 24 heures après un départ. **Preuve** : sur un échantillon de 15 départs sur 60 entre juin et novembre, 3 comptes (réf. HR-112, HR-131, HR-140) ont été supprimés entre 9 et 14 jours après le départ ; le service RH confirme ne pas informer systématiquement l’informatique. **Écart** : non-respect de PR-07 sur 20 % de l’échantillon. **Risque** : accès non autorisé de personnes ayant quitté l’organisation. **Classement** : écart mineur ou majeur selon l’échelle de l’organisation, à justifier."
              }
            ]
          },
          {
            "t": "def",
            "term": "Écart",
            "text": "Non-satisfaction d’un critère d’audit, constatée à partir d’une preuve ; on le classe en écart majeur ou mineur selon son effet sur la capacité du système à atteindre ses objectifs."
          }
        ]
      },
      {
        "id": "mesures-declaration",
        "title": "Auditer risques, déclaration d’applicabilité et mesures",
        "blocks": [
          {
            "t": "p",
            "text": "L’audit d’un système de management de la sécurité porte à la fois sur le **système** (les exigences de management) et sur l’**application des mesures**. Quelques fils conducteurs d’audit :"
          },
          {
            "t": "table",
            "head": [
              "Thème",
              "Questions d’audit",
              "Preuves"
            ],
            "rows": [
              [
                "Périmètre et contexte",
                "Le périmètre est-il défini, justifié et cohérent avec la réalité ?",
                "Document de périmètre, organigramme"
              ],
              [
                "Appréciation des risques",
                "La méthode est-elle documentée et appliquée de façon cohérente ? Le risque résiduel est-il accepté par son propriétaire ?",
                "Méthode, registre, acceptations signées"
              ],
              [
                "Déclaration d’applicabilité",
                "Chaque mesure est-elle incluse ou exclue avec une justification ? La mise en œuvre correspond-elle à la déclaration ?",
                "Déclaration, preuves de mise en œuvre"
              ],
              [
                "Contrôle d’accès",
                "Les droits sont-ils attribués, revus, retirés selon la procédure ?",
                "Échantillon de demandes, revues, départs"
              ],
              [
                "Sauvegardes et continuité",
                "Les sauvegardes sont-elles réalisées et restaurées avec succès ?",
                "Journaux, rapports de test de restauration"
              ],
              [
                "Fournisseurs",
                "Les fournisseurs critiques sont-ils évalués et contractuellement tenus ?",
                "Évaluations, contrats, revues"
              ],
              [
                "Incidents",
                "Les incidents sont-ils enregistrés, analysés, clôturés avec leçons retenues ?",
                "Registre, retours d’expérience"
              ],
              [
                "Sensibilisation",
                "Les personnes sont-elles formées et conscientes de leurs obligations ?",
                "Plans, présences, tests"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "De l’exigence à la preuve",
            "text": "Pour chaque exigence, demandez-vous : quelle preuve montrerait que c’est vrai en pratique ? Un document qui décrit une pratique n’en prouve pas l’application."
          }
        ]
      },
      {
        "id": "rapport-actions",
        "title": "Rapport, réunion de clôture et actions correctives",
        "blocks": [
          {
            "t": "p",
            "text": "La **réunion de clôture** présente les constats aux audités, vérifie qu’ils sont compris et factuels, et convient des suites. Le **rapport d’audit** contient : objectifs, périmètre, critères, équipe, dates, méthode et limites (ce qui n’a pas été audité), constats classés avec preuves, conclusion sur la conformité et l’efficacité, recommandations. Il est remis à la direction et conservé."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Corriger** l’écart (correction immédiate quand elle est possible).",
              "**Analyser la cause** racine (pas seulement le symptôme) : processus, outil, formation, responsabilité.",
              "**Définir l’action corrective** : responsable, échéance, résultat attendu.",
              "**Vérifier l’efficacité** : l’écart ne se reproduit pas (nouvel échantillon, contrôle ultérieur).",
              "**Clôturer** avec preuve et mettre à jour la documentation."
            ]
          },
          {
            "t": "table",
            "head": [
              "Écart",
              "Symptôme corrigé",
              "Cause racine",
              "Action corrective"
            ],
            "rows": [
              [
                "Comptes de départ supprimés tardivement",
                "Suppression des 3 comptes",
                "Le service RH n’informe pas l’informatique",
                "Workflow automatique entre RH et informatique, contrôle mensuel"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Corriger n’est pas corriger la cause",
            "text": "Supprimer les trois comptes corrige le symptôme ; sans traiter la cause (l’information ne circule pas), l’écart reviendra à l’audit suivant."
          }
        ]
      },
      {
        "id": "revue-certification",
        "title": "Revue de direction et lien avec la certification",
        "blocks": [
          {
            "t": "p",
            "text": "Les résultats des audits (internes et externes), l’état des actions correctives, les indicateurs, les incidents, les risques et les changements du contexte alimentent la **revue de direction**, à intervalles planifiés. La direction y décide : ressources, priorités, objectifs, améliorations. Elle conserve la trace de ses décisions."
          },
          {
            "t": "list",
            "items": [
              "**Avant la certification** : un audit interne réalisé sur l’ensemble du périmètre, une revue de direction tenue et des actions correctives suivies sont des attendus.",
              "**Pendant le cycle de certification** : audits de surveillance annuels et audit de renouvellement ; les écarts sont traités selon les règles de l’organisme.",
              "**Amélioration continue** : tendances des constats, récurrence des causes, efficacité des actions."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Version de la norme",
            "text": "La version de référence citée dans le cours de normes de management est l’édition 2022 ; elle n’a pas pu être relue sur le site officiel de l’ISO et doit être reconfirmée avant de fonder un audit sur une exigence précise."
          }
        ]
      },
      {
        "id": "exercice-constat",
        "title": "Se vérifier : reformuler un constat",
        "blocks": [
          {
            "t": "p",
            "text": "« Les sauvegardes sont mal gérées » n’est pas un constat. « La procédure exige un essai trimestriel de restauration ; aucun enregistrement n’existe pour les deux derniers trimestres » associe critère, preuve et écart."
          },
          {"t":"p","text":"Le constat ne propose pas la solution : elle appartient au responsable audité."}
        ]
      }
    ],
    "useCases": [
      "Un responsable qualité planifie le programme d’audit interne d’un SMSI avant la certification.",
      "Un auditeur interne conduit l’audit de la gestion des accès et rédige les constats.",
      "Un RSSI présente à la direction les écarts, leurs causes et le plan d’actions correctives.",
      "Un consultant réalise un audit à blanc avant l’audit de certification."
    ],
    "commonMistakes": [
      "Auditer son **propre travail**, sans indépendance.",
      "S’arrêter à l’**existence d’un document** sans vérifier son application.",
      "Rédiger un **constat sans preuve** ni critère identifiable.",
      "Traiter le **symptôme** d’un écart sans analyser sa cause.",
      "Conclure sur un **échantillon non représentatif** ou choisi par l’audité."
    ],
    "bestPractices": [
      "Fonder le programme d’audit sur les **risques** et les résultats précédents.",
      "Poser des **questions ouvertes** et demander à voir la pratique.",
      "Écrire chaque constat avec **critère, preuve, écart et risque**.",
      "Vérifier l’**efficacité** des actions correctives avant de clôturer.",
      "Alimenter la **revue de direction** avec des tendances, pas seulement des listes."
    ],
    "keyPoints": [
      "L’audit interne compare la réalité à des critères, avec des preuves.",
      "Programme fondé sur le risque ; auditeurs indépendants ; confidentialité.",
      "Preuves : documents, entretiens, observation, tests ; échantillon représentatif.",
      "Constat : critère, preuve, écart, risque ; écart majeur, mineur, observation.",
      "Action corrective : correction, cause racine, action, vérification d’efficacité.",
      "Les résultats alimentent la revue de direction et la préparation de la certification."
    ]
  },
  "practice": [
    {
      "id": "audit-documentaire",
      "kind": "case",
      "title": "Réaliser un audit documentaire d’un SMSI fictif",
      "context": [
        {
          "t": "p",
          "text": "Vous auditez le SMSI d’une société de 120 salariés. Les documents fournis : une politique de sécurité signée il y a trois ans, un registre des risques daté de 18 mois dont les risques résiduels ne sont pas validés, une déclaration d’applicabilité qui exclut sans justification les mesures de développement sécurisé alors que l’entreprise développe son logiciel, aucun rapport d’audit interne, et une procédure de gestion des incidents sans aucun enregistrement d’incident en deux ans."
        }
      ],
      "steps": [
        "Relevez au moins cinq constats avec critère et preuve.",
        "Classez-les (majeur, mineur, observation).",
        "Proposez un ordre de traitement."
      ]
    },
    {
      "id": "echantillonnage",
      "kind": "guided",
      "title": "Concevoir un échantillon et rédiger un constat",
      "context": [
        {
          "t": "p",
          "text": "Critère : « toute demande de droit privilégié est approuvée par le responsable hiérarchique avant attribution ». Population : 240 attributions de droits privilégiés sur douze mois dans quatre sites. Vous disposez d’un jour."
        }
      ],
      "steps": [
        "Proposez un échantillon justifié.",
        "Décrivez les vérifications.",
        "Rédigez un constat si 6 attributions sur 30 n’ont pas d’approbation préalable."
      ]
    },
    {
      "id": "rapport-actions",
      "kind": "analysis",
      "title": "Écrire un plan d’actions correctives",
      "context": [
        {
          "t": "p",
          "text": "Écart constaté : les tests de restauration de sauvegarde n’ont pas été réalisés depuis dix-huit mois, contrairement à la procédure qui en exige un par semestre. L’équipe infrastructure répond manquer de temps."
        }
      ],
      "steps": [
        "Distinguez correction, cause racine et action corrective.",
        "Proposez une vérification d’efficacité.",
        "Dites ce qu’il faut remonter à la revue de direction."
      ]
    },
      {
        "id": "labo-constats",
        "kind": "analysis",
        "title": "Rédiger des constats sur preuves",
        "labId": "iso-audit-lab",
        "context": [
          {
            "t": "p",
            "text": "Passez de la méthode d’audit à la rédaction de constats."
          }
        ],
        "steps": [
          "Ouvrir le laboratoire et sélectionner les preuves utiles.",
          "Rédiger chaque constat avec exigence, preuve et écart.",
          "Vérifier qu’aucun écart n’est inventé."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Normes ISO/IEC 27001 et 27002 : fiches officielles",
      "source": "ISO",
      "url": "https://www.iso.org/isoiec-27001-information-security.html"
    },
    {
      "title": "Accréditation des organismes de certification",
      "source": "COFRAC",
      "url": "https://www.cofrac.fr/"
    },
    {
      "title": "Méthode EBIOS Risk Manager",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/la-methode-ebios-risk-manager"
    }
  ]
};
