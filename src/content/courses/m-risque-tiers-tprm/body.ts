import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "m-risque-tiers-tprm",
  "lesson": {
    "intro": "Aucune organisation ne produit seule ce qu’elle vend : hébergeur, éditeur de logiciel, prestataire de paie, infogérant, cabinet de conseil, fournisseur de composants. Chacun a accès à des données, à des systèmes ou à des processus, et **chacun peut être la porte d’entrée ou la cause d’une interruption**. Les textes récents le reconnaissent : NIS2 demande de tenir compte de la sécurité de la chaîne d’approvisionnement, le RGPD encadre la sous-traitance de données personnelles, DORA exige un registre des prestataires TIC et des plans de sortie pour le secteur financier. Ce cours donne le **cycle de vie** de la gestion du risque tiers, de la cartographie à la sortie, en insistant sur la **proportionnalité** et sur les **preuves** plutôt que sur les questionnaires.",
    "sections": [
      {
        "id": "enjeux",
        "title": "Pourquoi le risque tiers est un risque à part entière",
        "blocks": [
          {
            "t": "p",
            "text": "Le risque tiers a trois sources : l’**accès** d’un fournisseur à vos données ou systèmes, la **dépendance** de vos activités à son service, et la **chaîne** derrière lui (ses propres sous-traitants). Vous restez **responsable** de vos obligations même lorsque l’incident survient chez lui : la responsabilité ne se délègue pas."
          },
          {
            "t": "table",
            "head": [
              "Scénario",
              "Type de risque",
              "Conséquence"
            ],
            "rows": [
              [
                "Un prestataire d’infogérance est compromis",
                "Accès",
                "Un attaquant rebondit chez ses clients"
              ],
              [
                "Un hébergeur a une panne de plusieurs jours",
                "Dépendance",
                "Interruption de vos services"
              ],
              [
                "Un éditeur sous-traite le support dans un pays tiers",
                "Chaîne",
                "Transfert et accès non prévus à des données"
              ],
              [
                "Un fournisseur unique de composants disparaît",
                "Concentration",
                "Impossibilité de remplacer rapidement"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Risque tiers",
            "text": "Risque pour une organisation résultant de ses relations avec des fournisseurs, sous-traitants et partenaires : accès à ses données ou systèmes, dépendance de ses activités à leurs services, et risques de leur propre chaîne."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Textes qui s’y intéressent",
            "text": "NIS2 (mesures de gestion des risques, dont la sécurité de la chaîne d’approvisionnement), RGPD (article 28, sous-traitance), DORA (registre d’informations, clauses et plans de sortie) : voir les cours dédiés. Le calendrier et la transposition doivent être relus à la date d’usage."
          }
        ]
      },
      {
        "id": "cartographie-criticite",
        "title": "Cartographier les tiers et évaluer leur criticité",
        "blocks": [
          {
            "t": "p",
            "text": "On ne gère pas ce qu’on ne connaît pas. Le premier livrable est un **inventaire des tiers** : qui, pour quoi, avec quels accès, quelles données, quel contrat, quel propriétaire interne. Il se tient en lien avec les achats, les finances (factures), la protection des données et la sécurité, car l’informatique « fantôme » (outils souscrits sans validation) est fréquente."
          },
          {
            "t": "table",
            "head": [
              "Critère de criticité",
              "Question",
              "Exemple de niveaux"
            ],
            "rows": [
              [
                "**Impact d’une interruption**",
                "Que devient l’activité si le service s’arrête ?",
                "Faible, gênant, majeur, vital"
              ],
              [
                "**Sensibilité des données**",
                "Quelles données sont accessibles ou traitées ?",
                "Publiques, internes, personnelles, très sensibles"
              ],
              [
                "**Niveau d’accès**",
                "Quel accès aux systèmes ?",
                "Aucun, lecture, écriture, administrateur"
              ],
              [
                "**Substituabilité**",
                "Combien de temps pour remplacer le tiers ?",
                "Jours, mois, plus d’un an"
              ],
              [
                "**Chaîne**",
                "Qui sont ses sous-traitants importants ?",
                "Connus et contractuellement encadrés, ou inconnus"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Niveaux de criticité** (par exemple critique, important, standard) qui déterminent l’intensité de la diligence, des clauses et de la surveillance.",
              "**Propriétaire interne** pour chaque tiers : un responsable métier, pas seulement les achats.",
              "**Revue périodique** : la criticité change quand l’usage évolue."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Proportionnalité",
            "text": "Appliquer le même questionnaire détaillé à tous les fournisseurs épuise les équipes et noie les risques réels. On concentre l’effort sur les tiers critiques."
          }
        ]
      },
      {
        "id": "diligence",
        "title": "Diligence raisonnable et évaluation de maturité",
        "blocks": [
          {
            "t": "p",
            "text": "La **diligence raisonnable** (due diligence) vérifie, avant la signature puis régulièrement, que le tiers maîtrise ses risques. Elle repose sur des **preuves**, pas seulement sur des déclarations : un questionnaire rempli est une déclaration, un rapport d’audit ou un test en est une preuve."
          },
          {
            "t": "table",
            "head": [
              "Source de preuve",
              "Ce qu’elle apporte",
              "Précautions"
            ],
            "rows": [
              [
                "Questionnaire de sécurité",
                "Vision déclarative des pratiques",
                "À recouper ; risque de réponses optimistes ou génériques"
              ],
              [
                "Certificats et attestations (ISO/IEC 27001, rapports d’assurance)",
                "Un tiers indépendant a évalué un périmètre",
                "Lire le périmètre, les dates, l’organisme ; un certificat voisin ne prouve rien"
              ],
              [
                "Résultats de tests d’intrusion, rapports d’audit",
                "Niveau technique réel",
                "Date, périmètre, suivi des correctifs"
              ],
              [
                "Documentation d’architecture et politiques",
                "Mesures prévues",
                "À vérifier dans la pratique"
              ],
              [
                "Visite, entretien, démonstration",
                "Pratique réelle",
                "Coûteux : réservé aux tiers critiques"
              ],
              [
                "Notation de sécurité externe",
                "Signal de surface d’attaque externe",
                "Mesure partielle, faux positifs possibles ; ne remplace pas une évaluation"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Évaluer la maturité** par domaine (gouvernance, accès, chiffrement, gestion des incidents, continuité, sous-traitance, développement) avec une échelle commune.",
              "**Documenter** les écarts et décider : accepter, imposer un plan de correction, ajouter une mesure compensatoire, refuser.",
              "**Garder la trace** de la décision et de son auteur : accepter un risque de tiers est une décision de l’organisation."
            ]
          },
          {
            "t": "def",
            "term": "Diligence raisonnable",
            "text": "Vérification, avant contrat puis à intervalles réguliers, que le tiers maîtrise ses risques, fondée sur des preuves et proportionnée à sa criticité."
          }
        ]
      },
      {
        "id": "contrat",
        "title": "Clauses contractuelles et sous-traitance",
        "blocks": [
          {
            "t": "p",
            "text": "Le contrat est l’outil qui transforme des attentes en **obligations**. Les clauses doivent être **proportionnées** à la criticité et **vérifiables**. Pour les données personnelles, le contrat de sous-traitance de l’article 28 du RGPD fixe un contenu minimal."
          },
          {
            "t": "table",
            "head": [
              "Clause",
              "Contenu attendu",
              "Vérification"
            ],
            "rows": [
              [
                "Exigences de sécurité",
                "Mesures minimales, référentiels applicables",
                "Rapports, certificats avec périmètre"
              ],
              [
                "Notification d’incident",
                "Délai compatible avec vos propres délais, contenu minimal, contact",
                "Test d’un scénario"
              ],
              [
                "Droit d’audit",
                "Audit ou contrôle par vous ou un tiers, y compris des autorités",
                "Exercice périodique"
              ],
              [
                "Sous-traitance ultérieure",
                "Autorisation préalable, liste à jour, mêmes obligations en cascade",
                "Liste et contrats"
              ],
              [
                "Localisation et accès",
                "Lieux de traitement, accès à distance, transferts",
                "Registre du fournisseur"
              ],
              [
                "Disponibilité et reprise",
                "Niveaux de service, objectifs de reprise, tests",
                "Rapports de service et d’exercice"
              ],
              [
                "Réversibilité et sortie",
                "Restitution et suppression des données, assistance à la migration, formats",
                "Plan de sortie testé"
              ],
              [
                "Responsabilité et sanctions",
                "Pénalités, assurances, limites de responsabilité",
                "Revue juridique"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Un contrat standard ne suffit pas toujours",
            "text": "Les conditions générales d’un grand fournisseur ne couvrent pas forcément vos délais de notification ou votre droit d’audit. Pour un tiers critique, négociez des avenants ; si le rapport de force ne le permet pas, documentez le risque résiduel et prévoyez des mesures compensatoires."
          }
        ]
      },
      {
        "id": "surveillance-incidents",
        "title": "Surveillance continue et incidents fournisseur",
        "blocks": [
          {
            "t": "p",
            "text": "Une évaluation à la signature se périme. La **surveillance continue** combine des revues planifiées (fréquence selon la criticité), le suivi des performances et des incidents, l’analyse des changements (rachat, nouvelle localisation, nouveau sous-traitant), et des signaux externes (avis de vulnérabilité, informations publiques)."
          },
          {
            "t": "list",
            "items": [
              "**Revue annuelle** des tiers critiques : preuves à jour, incidents, niveaux de service, plan de correction.",
              "**Alertes** sur les changements contractuels, les certifications expirées, les incidents publics.",
              "**Contact opérationnel** et procédure d’escalade avec chaque tiers critique.",
              "**Indicateurs** de performance et de sécurité remontés par le tiers."
            ]
          },
          {
            "t": "table",
            "head": [
              "Étape face à un incident fournisseur",
              "Action"
            ],
            "rows": [
              [
                "Qualifier",
                "Quels de vos systèmes et données sont concernés ?"
              ],
              [
                "Contenir",
                "Révoquer ses accès, isoler les interconnexions, suspendre les échanges"
              ],
              [
                "Informer",
                "Direction, protection des données, autorités selon les textes applicables"
              ],
              [
                "Exiger",
                "Informations du fournisseur, chronologie, causes, mesures"
              ],
              [
                "Rétablir",
                "Plan de reprise ou de contournement"
              ],
              [
                "Apprendre",
                "Revoir la criticité, les clauses, la surveillance"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Notification",
            "text": "Une obligation de notification (RGPD, NIS2, DORA, sectorielle) vous incombe même si l’incident vient d’un tiers : vos délais courent à partir du moment où vous en avez connaissance. Les délais précis se relisent dans les textes en vigueur."
          }
        ]
      },
      {
        "id": "concentration-sortie",
        "title": "Concentration, plans de sortie et tests",
        "blocks": [
          {
            "t": "p",
            "text": "Le **risque de concentration** apparaît quand plusieurs services critiques dépendent du même tiers (ou de la même chaîne de sous-traitants), ou quand un tiers est difficilement remplaçable. Il se repère en croisant l’inventaire et les dépendances : combien de processus critiques reposent sur ce fournisseur ou sur son infrastructure ?"
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Identifier** les dépendances multiples (même hébergeur, même éditeur, même sous-traitant ultérieur).",
              "**Évaluer** l’impact d’une défaillance simultanée.",
              "**Réduire** : diversification, architectures portables, sauvegardes hors du fournisseur, engagements contractuels.",
              "**Documenter un plan de sortie** : déclencheurs (faillite, incident majeur, rupture de contrat, évolution réglementaire), étapes, durées, responsables, données à récupérer.",
              "**Tester** le plan : exercice de restauration chez un autre fournisseur ou en interne."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : un plan de sortie crédible",
            "blocks": [
              {
                "t": "p",
                "text": "Une société dépend d’un service de paie en ligne. Son plan de sortie prévoit : export mensuel des données dans un format ouvert, convention de réversibilité de 90 jours, procédure de bascule vers un second service, rôles identifiés et un exercice annuel de restauration des données dans un environnement de test. Un plan jamais testé est une hypothèse."
              }
            ]
          }
        ]
      },
      {
        "id": "indicateurs-remediation",
        "title": "Indicateurs, remédiation et reporting",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Indicateur",
              "Ce qu’il mesure",
              "Piège"
            ],
            "rows": [
              [
                "Part des tiers critiques évalués dans l’année",
                "Couverture de la diligence",
                "Une évaluation « cochée » sans preuve"
              ],
              [
                "Part des tiers critiques avec contrat conforme aux clauses attendues",
                "Maîtrise contractuelle",
                "Ne pas confondre clause présente et clause appliquée"
              ],
              [
                "Écarts ouverts par ancienneté",
                "Suivi des corrections",
                "Écarts anciens non revus"
              ],
              [
                "Incidents fournisseur et délai de notification",
                "Réactivité",
                "Notifications tardives non mesurées"
              ],
              [
                "Part des tiers critiques avec plan de sortie testé",
                "Capacité de sortie",
                "Un plan jamais exercé"
              ],
              [
                "Indice de concentration",
                "Dépendance à quelques tiers",
                "Mesure à définir et à justifier"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Plan de remédiation** par tiers : écart, action, responsable, échéance, vérification.",
              "**Escalade** des écarts non corrigés vers le propriétaire métier puis la direction.",
              "**Reporting** à la direction : tiers critiques, écarts majeurs, risques de concentration, décisions d’acceptation."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Une fonction partagée",
            "text": "Le risque tiers n’appartient ni aux seuls achats ni à la seule sécurité : métiers, achats, sécurité, juridique et protection des données doivent partager un processus et un registre."
          }
        ]
      },
      {
        "id": "scenario-incident-fournisseur",
        "title": "Mise en situation : un fournisseur annonce un incident",
        "blocks": [
          {
            "t": "p",
            "text": "Un prestataire de paie signale une intrusion sans préciser les données touchées. N’attendez pas son rapport final : identifiez les échanges et les accès que vous lui avez ouverts, suspendez ceux qui ne sont pas indispensables, changez les secrets partagés et surveillez leur utilisation."
          },
          {
            "t": "p",
            "text": "Demandez par écrit la chronologie, les données concernées, les mesures prises et un calendrier d’information, en vous appuyant sur les clauses du contrat. Évaluez en parallèle vos propres obligations de notification : les délais courent pour vous indépendamment des réponses du fournisseur. Puis mettez à jour la fiche de criticité et le plan de sortie."
          },
          {"t":"p","text":"Consignez chaque échange avec le fournisseur, daté, pour documenter votre diligence."},
          {"t":"p","text":"Après la crise, demandez la preuve que la cause est corrigée avant de rétablir les accès suspendus, et rétablissez-les un par un."},
          {"t":"p","text":"Notez les enseignements dans la fiche du tiers."}
        ]
      }
    ],
    "useCases": [
      "Un responsable achats et un RSSI construisent l’inventaire des tiers et leurs niveaux de criticité.",
      "Un juriste négocie des avenants (notification, audit, sous-traitance, sortie) avec un fournisseur critique.",
      "Un RSSI exploite les preuves d’un tiers : certificat avec périmètre, rapport d’audit, plan de correction.",
      "Un responsable de la continuité teste le plan de sortie d’un service essentiel."
    ],
    "commonMistakes": [
      "Appliquer le **même questionnaire** à tous les tiers, sans proportionnalité.",
      "Se contenter de **déclarations** (questionnaire) sans preuve ni recoupement.",
      "Accepter un **certificat** sans lire son périmètre, ses dates et l’organisme.",
      "Prévoir un **plan de sortie** jamais testé.",
      "Oublier la **chaîne** : les sous-traitants du fournisseur."
    ],
    "bestPractices": [
      "Tenir un **inventaire** relié aux achats, aux finances et à la protection des données.",
      "Classer les tiers par **criticité** et proportionner diligence, clauses et surveillance.",
      "Exiger des **preuves** et recouper les déclarations.",
      "Négocier des clauses **vérifiables** (notification, audit, sous-traitance, sortie).",
      "Tester les **plans de sortie** et suivre la **concentration**."
    ],
    "keyPoints": [
      "Le risque tiers vient de l’accès, de la dépendance et de la chaîne ; la responsabilité ne se délègue pas.",
      "Inventaire, propriétaire interne et niveaux de criticité sont la base.",
      "Diligence proportionnée, fondée sur des preuves recoupées.",
      "Clauses de sécurité, notification, audit, sous-traitance, localisation, réversibilité.",
      "Surveillance continue ; réponse structurée à l’incident fournisseur.",
      "Concentration et plan de sortie testé ; indicateurs de couverture et de suivi."
    ]
  },
  "practice": [
    {
      "id": "portefeuille-fournisseurs",
      "kind": "case",
      "title": "Évaluer un portefeuille de fournisseurs fictifs",
      "context": [
        {
          "t": "p",
          "text": "Cinq fournisseurs : (A) hébergeur du logiciel de facturation, accès à toutes les données clients, remplaçable en plusieurs mois ; (B) société de nettoyage, aucun accès aux systèmes ; (C) infogérant avec compte administrateur sur le réseau ; (D) outil de gestion de projet en ligne contenant des documents internes, souscrit par un service sans validation ; (E) fournisseur de papier."
        }
      ],
      "steps": [
        "Classez chaque tiers par criticité en justifiant.",
        "Définissez la diligence proportionnée pour les deux plus critiques.",
        "Repérez un risque de concentration possible et une action."
      ]
    },
    {
      "id": "relecture-contrat",
      "kind": "analysis",
      "title": "Relire les clauses d’un contrat cloud",
      "context": [
        {
          "t": "p",
          "text": "Un contrat d’un fournisseur critique prévoit : notification des incidents « dans un délai raisonnable », audit par rapport indépendant seulement, sous-traitants modifiables sans préavis, stockage « dans l’Union ou ailleurs », résiliation sur trente jours sans assistance, plafond de responsabilité égal à trois mois de redevances."
        }
      ],
      "steps": [
        "Identifiez les clauses insuffisantes.",
        "Proposez un amendement pour chacune.",
        "Dites ce que vous faites si le fournisseur refuse."
      ]
    },
    {
      "id": "plan-sortie",
      "kind": "guided",
      "title": "Construire un plan de sortie",
      "context": [
        {
          "t": "p",
          "text": "Votre société utilise une plateforme en ligne de gestion de la relation client, essentielle aux ventes. Le fournisseur annonce son rachat par un concurrent et un changement de conditions."
        }
      ],
      "steps": [
        "Listez les déclencheurs possibles de sortie.",
        "Décrivez les étapes et les éléments à préparer.",
        "Indiquez comment prouver que le plan fonctionne."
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
      "title": "Règlement (UE) 2022/2554 (DORA) — texte officiel",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2022/2554/oj"
    },
    {
      "title": "Le règlement européen : principes et ressources",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/reglement-europeen-protection-donnees"
    }
  ]
};
