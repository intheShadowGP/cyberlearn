import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "s-cra-produits-numeriques",
  "lesson": {
    "intro": "Pendant des années, un produit connecté ou un logiciel pouvait être vendu dans l’Union sans exigence générale de cybersécurité. Le **Cyber Resilience Act** (règlement (UE) 2024/2847) change cette situation : il impose aux **fabricants** et aux autres opérateurs économiques des exigences de cybersécurité tout au long du cycle de vie des produits comportant des éléments numériques, avec un marquage CE comme preuve de conformité. Il touche directement les éditeurs de logiciels, les fabricants d’objets connectés et leurs distributeurs. Ce cours donne la structure du texte, les obligations concrètes et le calendrier. Les dates d’application et de notification ont été vérifiées dans plusieurs sources secondaires concordantes ; le texte de l’article 14 doit être relu sur la source officielle avant d’inscrire un délai dans une procédure.",
    "sections": [
      {
        "id": "champ",
        "title": "Produits et acteurs concernés",
        "blocks": [
          {
            "t": "p",
            "text": "Le règlement s’applique aux **produits comportant des éléments numériques** mis à disposition sur le marché de l’Union et dont l’usage prévu ou raisonnablement prévisible comprend une connexion de données directe ou indirecte, à un appareil ou à un réseau. Il couvre les produits matériels et logiciels ainsi que les **solutions de traitement de données à distance** qui font partie du produit et sans lesquelles il ne pourrait pas remplir ses fonctions."
          },
          {
            "t": "def",
            "term": "Produit comportant des éléments numériques",
            "text": "Produit logiciel ou matériel et ses solutions de traitement de données à distance, dont l’usage prévu ou raisonnablement prévisible comprend une connexion de données directe ou indirecte à un appareil ou à un réseau."
          },
          {
            "t": "table",
            "head": [
              "Rôle",
              "Obligations principales"
            ],
            "rows": [
              [
                "**Fabricant**",
                "Concevoir et développer selon les exigences essentielles, gérer les vulnérabilités, établir la documentation technique, évaluer la conformité, apposer le marquage CE, notifier"
              ],
              [
                "**Importateur**",
                "Ne mettre sur le marché que des produits conformes, vérifier le marquage CE et la documentation"
              ],
              [
                "**Distributeur**",
                "Agir avec la diligence requise et vérifier la présence du marquage et des informations"
              ],
              [
                "**Intendant de logiciel libre**",
                "Régime allégé pour les organisations qui soutiennent durablement des logiciels libres destinés à un usage commercial"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Exclusions** : produits déjà couverts par des législations sectorielles de sécurité (dispositifs médicaux, véhicules, aviation, équipements marins, entre autres) ; les services en ligne purs relèvent plutôt de NIS2.",
              "**Logiciels libres** : les logiciels libres développés ou fournis hors d’une activité commerciale sont, en principe, hors champ ; une intégration dans un produit commercial change la situation.",
              "**Ajouts de composants** : un fabricant qui intègre un composant tiers reste responsable de la conformité de son produit final."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Vérifier la qualification",
            "text": "La frontière entre produit, service et logiciel libre non commercial n’est pas toujours simple. Documentez la qualification retenue, ses motifs et la date, et revoyez-la quand le modèle économique ou les fonctions du produit changent."
          },
          {
            "t": "def",
            "term": "Fabricant",
            "text": "Personne physique ou morale qui développe ou fabrique un produit comportant des éléments numériques, ou le fait concevoir, développer ou fabriquer, et le commercialise sous son nom ou sa marque."
          }
        ]
      },
      {
        "id": "calendrier",
        "title": "Calendrier d’application",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Élément",
              "Date",
              "Statut de vérification"
            ],
            "rows": [
              [
                "Obligations de notification (vulnérabilités activement exploitées, incidents graves), y compris pour des produits déjà sur le marché",
                "À partir du **11 septembre 2026**",
                "Vérifié par plusieurs sources secondaires concordantes ; texte officiel à relire"
              ],
              [
                "Essentiel des autres obligations (exigences essentielles, évaluation de la conformité, marquage CE)",
                "À partir du **11 décembre 2027**",
                "Vérifié par plusieurs sources secondaires concordantes ; texte officiel à relire"
              ],
              [
                "Délais de notification de l’article 14",
                "Alerte précoce sous **24 heures**, notification sous **72 heures** ; rapport final selon le cas à relire",
                "Délais de 24 et 72 heures recoupés ; texte non lu mot à mot"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Conséquence pratique",
            "text": "Depuis le 11 septembre 2026, l’obligation de notifier une vulnérabilité activement exploitée s’applique déjà, même à des produits mis sur le marché avant le règlement : la capacité de détection, de triage et de notification doit exister avant que le reste du texte ne soit applicable."
          }
        ]
      },
      {
        "id": "exigences",
        "title": "Exigences essentielles de cybersécurité",
        "blocks": [
          {
            "t": "p",
            "text": "L’annexe I fixe des exigences essentielles : les produits sont conçus, développés et produits pour garantir un **niveau de cybersécurité approprié** aux risques. Elles se déclinent en pratiques d’ingénierie vérifiables."
          },
          {
            "t": "table",
            "head": [
              "Exigence (résumé)",
              "Pratique concrète",
              "Preuve"
            ],
            "rows": [
              [
                "Pas de vulnérabilité exploitable connue à la mise sur le marché",
                "Analyse de composition, tests, correction avant livraison",
                "Rapports d’analyse et de tests"
              ],
              [
                "Configuration sécurisée par défaut",
                "Mots de passe uniques ou à changer, services inutiles désactivés",
                "Liste des réglages par défaut"
              ],
              [
                "Mises à jour de sécurité",
                "Mécanisme de mise à jour, correctifs fournis gratuitement",
                "Procédure, notes de version"
              ],
              [
                "Protection contre les accès non autorisés",
                "Authentification, contrôle d’accès",
                "Spécifications, tests"
              ],
              [
                "Confidentialité et intégrité des données",
                "Chiffrement, signature, vérification de l’intégrité",
                "Conception, tests"
              ],
              [
                "Minimisation des données",
                "Ne traiter que les données nécessaires",
                "Analyse de conception"
              ],
              [
                "Disponibilité et résilience",
                "Résistance aux attaques par déni de service",
                "Tests de charge et de robustesse"
              ],
              [
                "Réduction de la surface d’attaque",
                "Interfaces exposées limitées",
                "Inventaire des interfaces"
              ],
              [
                "Journalisation et surveillance",
                "Enregistrement des événements de sécurité pertinents",
                "Politique de journalisation"
              ],
              [
                "Suppression et transfert sécurisés des données",
                "Fonction de réinitialisation, effacement sécurisé",
                "Procédure testée"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Lien avec le développement sécurisé",
            "text": "Les cours de développement sécurisé, de gestion des dépendances et de chaîne d’approvisionnement logicielle fournissent les pratiques ; le règlement en fait des exigences opposables avec une preuve documentée."
          }
        ]
      },
      {
        "id": "vulnerabilites",
        "title": "Gestion des vulnérabilités, SBOM et mises à jour",
        "blocks": [
          {
            "t": "p",
            "text": "Les fabricants doivent identifier et documenter les vulnérabilités et composants du produit, notamment par une **nomenclature logicielle** (SBOM) couvrant au moins les dépendances de premier niveau dans un format courant lisible par machine ; traiter les vulnérabilités sans retard, avec des mises à jour de sécurité fournies séparément des mises à jour fonctionnelles lorsque c’est techniquement possible ; **tester régulièrement** le produit ; **divulguer publiquement** les vulnérabilités corrigées ; mettre en œuvre une **politique de divulgation coordonnée** des vulnérabilités ; fournir un point de contact pour les signalements."
          },
          {
            "t": "def",
            "term": "SBOM (nomenclature logicielle)",
            "text": "Inventaire structuré et lisible par machine des composants logiciels d’un produit et de leurs dépendances, permettant d’identifier rapidement les produits touchés par une vulnérabilité d’un composant."
          },
          {
            "t": "list",
            "items": [
              "**Période de support** : le fabricant détermine une durée pendant laquelle les mises à jour de sécurité sont fournies, en tenant compte de la durée d’utilisation attendue du produit ; le texte fixe un minimum à vérifier dans la version officielle.",
              "**Mises à jour gratuites** pour la correction des vulnérabilités pendant cette période.",
              "**Conservation** de la documentation technique et de la déclaration de conformité pendant une durée fixée par le règlement (à relire)."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : une bibliothèque vulnérable",
            "blocks": [
              {
                "t": "p",
                "text": "Une vulnérabilité critique est publiée dans une bibliothèque utilisée par un routeur domestique. Grâce à la SBOM, l’équipe identifie en quelques minutes les versions de firmware touchées, évalue l’exploitabilité, publie un correctif signé, informe les utilisateurs par la mise à jour et le portail de sécurité, et, si l’exploitation est observée, déclenche la notification réglementaire."
              }
            ]
          }
        ]
      },
      {
        "id": "notification",
        "title": "Notification des vulnérabilités et des incidents (article 14)",
        "blocks": [
          {
            "t": "p",
            "text": "Un fabricant notifie à son **CSIRT désigné** et à l’**ENISA**, via un point de signalement unique, toute **vulnérabilité activement exploitée** dans son produit et tout **incident grave** ayant un impact sur la sécurité du produit. Les étapes comportent une **alerte précoce** dans les **24 heures** après en avoir pris connaissance, une **notification** détaillée dans les **72 heures**, puis un **rapport final**. Le fabricant informe aussi les utilisateurs affectés des mesures qu’ils peuvent prendre."
          },
          {
            "t": "table",
            "head": [
              "Étape",
              "Délai",
              "Contenu (résumé)"
            ],
            "rows": [
              [
                "Alerte précoce",
                "24 heures",
                "Existence de la vulnérabilité ou de l’incident, premiers éléments, États membres touchés"
              ],
              [
                "Notification",
                "72 heures",
                "Description, nature de l’exploitation, mesures correctives et d’atténuation"
              ],
              [
                "Rapport final",
                "À relire dans le texte, selon qu’il s’agit d’une vulnérabilité ou d’un incident",
                "Cause profonde, gravité, mesures prises"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Même incident, plusieurs textes",
            "text": "Un incident sur un produit connecté peut déclencher la notification du Cyber Resilience Act, celle de NIS2 si le fabricant est une entité concernée, et celle du RGPD si des données personnelles sont compromises. Préparez un tableau de décision commun, avec les destinataires, les délais et les responsables."
          }
        ]
      },
      {
        "id": "conformite",
        "title": "Évaluation de la conformité, documentation et marquage CE",
        "blocks": [
          {
            "t": "p",
            "text": "Le règlement distingue plusieurs catégories de produits. La plupart relèvent d’une **évaluation interne** par le fabricant. Les produits **importants** (classes I et II) et **critiques** appellent des procédures plus exigeantes, pouvant impliquer des normes harmonisées ou un organisme tiers. Le fabricant établit une **documentation technique**, une **déclaration UE de conformité** et appose le **marquage CE**. Les listes des produits importants et critiques et les procédures exactes sont à lire dans le règlement et ses actes d’exécution."
          },
          {
            "t": "table",
            "head": [
              "Catégorie",
              "Principe"
            ],
            "rows": [
              [
                "Produits « par défaut »",
                "Évaluation interne de la conformité par le fabricant"
              ],
              [
                "Produits importants (classe I)",
                "Normes harmonisées ou évaluation par un tiers selon le cas"
              ],
              [
                "Produits importants (classe II)",
                "Évaluation par un tiers ou schéma de certification applicable"
              ],
              [
                "Produits critiques",
                "Certification européenne de cybersécurité requise lorsque la Commission l’impose"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Documentation technique** : conception, évaluation des risques, tests, SBOM, gestion des vulnérabilités.",
              "**Évaluation des risques de cybersécurité** : base de toute exigence applicable et de sa justification.",
              "**Marquage CE** : apposé avant la mise sur le marché ; il matérialise la déclaration de conformité."
            ]
          }
        ]
      },
      {
        "id": "articulation",
        "title": "Sanctions et articulation avec les autres textes",
        "blocks": [
          {
            "t": "p",
            "text": "Les autorités de surveillance du marché peuvent exiger des mesures correctives, le retrait ou le rappel de produits et infliger des amendes administratives. Les plafonds sont fixés par le règlement par niveau de manquement ; ils sont à relire dans le texte officiel avant toute mention chiffrée, et il s’agit de plafonds et non de montants automatiques."
          },
          {
            "t": "table",
            "head": [
              "Texte",
              "Articulation avec le Cyber Resilience Act"
            ],
            "rows": [
              [
                "**NIS2**",
                "Vise les entités et leurs mesures ; le fabricant de produits relève du CRA, et une entité qui utilise des produits doit tenir compte de leur sécurité dans la chaîne d’approvisionnement"
              ],
              [
                "**AI Act**",
                "Un produit qui embarque de l’IA peut relever des deux textes ; l’AI Act prévoit des articulations pour les exigences de cybersécurité des systèmes à haut risque"
              ],
              [
                "**Responsabilité du fait des produits défectueux (directive (UE) 2024/2853)**",
                "Le logiciel est un produit : un défaut de sécurité peut engager la responsabilité du fabricant ; transposition au plus tard le 9 décembre 2026"
              ],
              [
                "**RGPD**",
                "S’applique en parallèle ; protection dès la conception et sécurité du traitement"
              ],
              [
                "**Sécurité générale des produits (règlement (UE) 2023/988)**",
                "Cadre général pour les produits de consommation non couverts par une législation sectorielle, applicable depuis le 13 décembre 2024"
              ]
            ]
          }
        ]
      },
      {
        "id": "plan",
        "title": "Plan de mise en conformité pour un fabricant",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Inventorier** les produits et leurs composants ; qualifier le rôle et la catégorie de chaque produit.",
              "**Établir la SBOM** et l’intégrer au processus de livraison.",
              "**Mettre en place** la gestion des vulnérabilités : point de contact, politique de divulgation, triage, correctifs.",
              "**Préparer la notification** : critères, chaîne de décision, astreinte, modèles, tests de bout en bout (applicable dès le 11 septembre 2026).",
              "**Analyser les risques** de cybersécurité de chaque produit et en déduire les exigences applicables.",
              "**Constituer la documentation** technique et la déclaration de conformité.",
              "**Planifier la période de support** et la communiquer aux utilisateurs.",
              "**Auditer** le dispositif avant la mise sur le marché et à chaque évolution majeure."
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Réflexe d’architecte",
            "text": "Concevez le produit pour pouvoir être mis à jour : sans mécanisme de mise à jour sécurisé, signé et fiable, les exigences de correction ne peuvent pas être respectées."
          }
        ]
      }
    ],
    "useCases": [
      "Un responsable produit qualifie la catégorie d’un routeur connecté et planifie l’évaluation de la conformité.",
      "Un ingénieur sécurité met en place la SBOM et le processus de triage des vulnérabilités.",
      "Un juriste prépare la procédure de notification et la coordonne avec NIS2 et le RGPD.",
      "Un importateur vérifie le marquage CE et la documentation d’un fournisseur extra-européen."
    ],
    "commonMistakes": [
      "Penser que le règlement ne s’applique qu’à partir de **2027** alors que la notification court dès le **11 septembre 2026**.",
      "Confondre **SBOM** et simple liste de bibliothèques non maintenue.",
      "Oublier que l’**intégration d’un composant** tiers ne dispense pas de la responsabilité du produit final.",
      "Fixer une **période de support** arbitraire sans lien avec la durée d’utilisation attendue.",
      "Négliger l’**évaluation des risques**, pourtant à la base de toutes les exigences."
    ],
    "bestPractices": [
      "Générer la **SBOM automatiquement** à chaque version et la conserver.",
      "Publier une **politique de divulgation coordonnée** et un point de contact opérationnel.",
      "Tester la **notification** en exercice, y compris pendant un week-end.",
      "Prévoir des **mises à jour signées**, vérifiées et applicables rapidement.",
      "Dater et conserver la **documentation technique** et la déclaration de conformité."
    ],
    "keyPoints": [
      "Règlement (UE) 2024/2847 : exigences de cybersécurité pour les produits comportant des éléments numériques.",
      "Notification des vulnérabilités activement exploitées et des incidents graves dès le 11 septembre 2026.",
      "Essentiel des autres obligations à partir du 11 décembre 2027.",
      "Exigences essentielles, SBOM, divulgation coordonnée, mises à jour de sécurité.",
      "Alerte précoce sous 24 heures et notification sous 72 heures.",
      "Évaluation de la conformité et marquage CE ; régime renforcé pour les produits importants et critiques."
    ]
  },
  "practice": [
    {
      "id": "qualifier-produit",
      "kind": "case",
      "title": "Qualifier trois produits",
      "context": [
        {
          "t": "p",
          "text": "Pour chaque produit, dites s’il entre vraisemblablement dans le champ du Cyber Resilience Act, le rôle de l’organisation et un point d’attention : **(a)** une caméra de surveillance connectée vendue par un fabricant européen ; **(b)** un logiciel libre maintenu par des bénévoles, sans activité commerciale ; **(c)** une application mobile fournie avec un objet connecté, dépendant d’un service cloud du fabricant."
        }
      ],
      "steps": [
        "Qualifiez le produit et le rôle.",
        "Dites ce qui change selon les éléments du contexte.",
        "Indiquez une obligation clé."
      ]
    },
    {
      "id": "chaine-notification",
      "kind": "analysis",
      "title": "Dérouler une notification",
      "context": [
        {
          "t": "p",
          "text": "Un fabricant de caméras apprend, un vendredi à 17 h, qu’une vulnérabilité de son firmware est activement exploitée par un botnet. Aucun correctif n’existe encore."
        }
      ],
      "steps": [
        "Donnez les échéances de notification à partir de vendredi 17 h.",
        "Dites quelles autres obligations sont à évaluer.",
        "Proposez trois actions immédiates pour réduire le risque."
      ]
    },
    {
      "id": "sbom-triage",
      "kind": "guided",
      "title": "Exploiter une SBOM pour trier une vulnérabilité",
      "context": [
        {
          "t": "p",
          "text": "Une alerte annonce une vulnérabilité critique dans la bibliothèque « libparse » avant la version 2.4.1. Votre SBOM indique que la version 2.3.0 est utilisée par le firmware de deux produits, dont un seulement expose la fonction concernée au réseau."
        }
      ],
      "steps": [
        "Identifiez les produits touchés et ceux réellement exposés.",
        "Priorisez les actions.",
        "Dites quelles preuves conserver."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Règlement (UE) 2024/2847 (Cyber Resilience Act) — texte officiel",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2024/2847/oj"
    },
    {
      "title": "Cyber Resilience Act",
      "source": "Commission européenne",
      "url": "https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act"
    },
    {
      "title": "Agence de l’Union pour la cybersécurité",
      "source": "ENISA",
      "url": "https://www.enisa.europa.eu/"
    }
  ]
};
