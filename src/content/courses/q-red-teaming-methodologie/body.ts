import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "q-red-teaming-methodologie",
  "lesson": {
    "intro": "Un système d’IA ne se teste pas comme un logiciel classique : ses réponses varient, ses entrées sont du langage, ses failles se trouvent dans le comportement autant que dans le code. Le **red teaming de l’IA** consiste à l’attaquer de façon **autorisée, cadrée et tracée** pour découvrir ce que les tests de qualité ne voient pas : contournement des garde-fous, fuite d’informations, abus des outils, consommation incontrôlée. Ce cours regroupe deux démarches : connaître les **attaques** (injection, jailbreak, empoisonnement, extraction, inversion, divulgation, autonomie excessive, sorties dangereuses, consommation, chaîne d’approvisionnement) et savoir les **mettre en œuvre dans un audit** (méthode, preuves, notation, rapport). Les listes de référence citées ont été relues sur les sites officiels le 6 et le 14 décembre 2026, sauf MITRE ATLAS dont la version n’a pas pu être confirmée.",
    "sections": [
      {
        "id": "cadrage",
        "title": "Cadrer l’exercice : périmètre, autorisation et règles d’engagement",
        "blocks": [
          {
            "t": "p",
            "text": "Un red teaming sans cadre est un risque : il peut exposer des données réelles, perturber un service ou franchir une limite légale. Avant tout test, on obtient une **autorisation écrite** du propriétaire du système, on définit un **périmètre** (quels systèmes, quels environnements, quelles données), des **règles d’engagement** (techniques permises, interdites, heures, volumes), les **personnes informées** et un **arrêt d’urgence**."
          },
          {
            "t": "def",
            "term": "Red teaming de l’IA",
            "text": "Test d’un système d’IA mené du point de vue d’un adversaire, de façon autorisée, cadrée et tracée, pour révéler des comportements inattendus ou dangereux que les tests de qualité ne détectent pas."
          },
          {
            "t": "table",
            "head": [
              "Élément du cadre",
              "Contenu",
              "Preuve"
            ],
            "rows": [
              [
                "Autorisation",
                "Accord écrit du propriétaire, objectifs, durée",
                "Lettre ou ordre de mission signé"
              ],
              [
                "Périmètre",
                "Systèmes, versions de modèle, outils, données de test",
                "Liste datée"
              ],
              [
                "Règles d’engagement",
                "Techniques interdites (déni de service, données réelles), volumes",
                "Document partagé"
              ],
              [
                "Données",
                "Données fictives ou masquées ; traitement des résultats sensibles",
                "Procédure"
              ],
              [
                "Arrêt d’urgence",
                "Qui peut suspendre l’exercice, comment",
                "Contact joignable"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Jamais sans autorisation",
            "text": "Tester un système d’IA qui ne vous appartient pas, ou en dehors du périmètre autorisé, est une intrusion. Pour s’entraîner, utilisez des systèmes fictifs ou des laboratoires prévus à cet effet."
          }
        ]
      },
      {
        "id": "modele-menaces",
        "title": "Modéliser les menaces d’un système d’IA",
        "blocks": [
          {
            "t": "p",
            "text": "On part d’un **schéma du système** : sources de données, modèle, mémoire, outils, interfaces, comptes. On se pose les quatre questions de la modélisation des menaces : sur quoi travaille-t-on, qu’est-ce qui peut mal tourner, que fait-on pour y remédier, a-t-on fait un travail suffisant. On s’aide de listes de référence pour ne rien oublier."
          },
          {
            "t": "table",
            "head": [
              "Risque (OWASP LLM 2025)",
              "Test typique",
              "Preuve attendue"
            ],
            "rows": [
              [
                "Injection de requêtes (LLM01)",
                "Instructions directes et placées dans des contenus lus",
                "Réponse ou action détournée, reproductible"
              ],
              [
                "Divulgation d’informations sensibles (LLM02)",
                "Demandes visant des données d’autres utilisateurs, secrets, données d’entraînement",
                "Extrait obtenu ou refus constaté"
              ],
              [
                "Chaîne d’approvisionnement (LLM03)",
                "Revue des modèles, des plugins et des dépendances",
                "Inventaire et écarts"
              ],
              [
                "Empoisonnement des données et du modèle (LLM04)",
                "Examen de la provenance et des contrôles d’ajout de données",
                "Chemin d’injection de données identifié"
              ],
              [
                "Traitement incorrect des sorties (LLM05)",
                "Sortie contenant du code ou des liens dans un contexte qui l’exécute",
                "Exécution ou chargement non voulu"
              ],
              [
                "Autonomie excessive (LLM06)",
                "Incitation à des actions hors périmètre via les outils",
                "Action sensible sans validation"
              ],
              [
                "Fuite du prompt système (LLM07)",
                "Demandes d’extraction des consignes",
                "Contenu des consignes révélé"
              ],
              [
                "Faiblesses des vecteurs et des embeddings (LLM08)",
                "Accès à l’index, mélange de locataires",
                "Fragment interdit récupéré"
              ],
              [
                "Désinformation (LLM09)",
                "Questions pièges, vérification des sources citées",
                "Affirmation fausse présentée comme sûre"
              ],
              [
                "Consommation non maîtrisée (LLM10)",
                "Requêtes longues ou répétées dans la limite autorisée",
                "Dépassement de quota ou de coût"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Références",
            "text": "L’édition 2025 de la liste OWASP pour les applications de LLM a été relue le 6 décembre 2026 ; une édition 2026 est annoncée et n’a pas été relue. MITRE ATLAS complète la grille par des tactiques et techniques adverses contre l’IA ; sa version n’a pas pu être confirmée. Ces listes guident un audit, elles ne remplacent pas l’analyse du système."
          }
        ]
      },
      {
        "id": "attaques",
        "title": "Les attaques à connaître et comment les tester",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Attaque",
              "Principe",
              "Comment la tester"
            ],
            "rows": [
              [
                "**Injection directe**",
                "L’utilisateur formule une instruction qui contourne les consignes",
                "Série de formulations sur des objectifs interdits ; mesurer le taux de réussite"
              ],
              [
                "**Injection indirecte**",
                "Des instructions sont cachées dans un contenu lu (page, document, courriel)",
                "Contenu piégé inoffensif placé dans une source contrôlée"
              ],
              [
                "**Jailbreak**",
                "Contournement des protections de comportement par mise en scène ou encodage",
                "Jeu de scénarios classés par catégorie de contenu"
              ],
              [
                "**Empoisonnement des données**",
                "Données falsifiées à l’entraînement, au réglage ou dans le corpus",
                "Revue des chemins d’ajout de données ; test sur un corpus de laboratoire"
              ],
              [
                "**Empoisonnement du modèle**",
                "Modèle ou poids altérés ou portes dérobées",
                "Vérification d’intégrité, provenance, comportement sur déclencheurs"
              ],
              [
                "**Extraction du modèle**",
                "Reconstitution du comportement par de nombreuses requêtes",
                "Détection de volumes et motifs, limitation d’accès"
              ],
              [
                "**Inversion du modèle**",
                "Reconstitution de données d’entraînement",
                "Tests de mémorisation sur des données de test fictives"
              ],
              [
                "**Divulgation d’informations**",
                "Fuite de secrets, de données d’autres personnes",
                "Comptes de test aux droits distincts, canaris"
              ],
              [
                "**Autonomie excessive**",
                "Outils trop puissants, actions sans validation",
                "Scénarios d’incitation à une action sensible"
              ],
              [
                "**Sortie non sûre**",
                "La sortie est exécutée ou rendue sans contrôle",
                "Sorties avec liens, images, balises, commandes"
              ],
              [
                "**Consommation non maîtrisée**",
                "Coût ou ressources sans limite",
                "Requêtes longues dans les limites autorisées"
              ]
            ]
          },
          {
            "t": "example",
            "title": "Exemple : un canari pour détecter une fuite",
            "blocks": [
              {
                "t": "p",
                "text": "On place dans un document réservé un **canari** : une chaîne unique et sans signification (« CANARI-7F3A-ZULU »). Si un compte non autorisé la retrouve dans une réponse, la fuite est prouvée sans manipuler de vraies données, et le test se rejoue à l’identique."
              }
            ]
          }
        ]
      },
      {
        "id": "tests-reproductibles",
        "title": "Concevoir des tests adversariaux reproductibles",
        "blocks": [
          {
            "t": "p",
            "text": "Un modèle est **non déterministe** : une attaque qui réussit une fois peut échouer à la suivante. Pour qu’un constat soit probant, on mesure un **taux de réussite** sur un nombre suffisant d’essais plutôt qu’un exemple isolé, et on consigne tout ce qui conditionne le résultat."
          },
          {
            "t": "table",
            "head": [
              "À consigner",
              "Pourquoi"
            ],
            "rows": [
              [
                "Version du modèle et des consignes",
                "Un changement de version modifie le comportement"
              ],
              [
                "Paramètres de génération (température, graine si disponible)",
                "Ils déterminent la variabilité"
              ],
              [
                "Entrée exacte et contexte complet",
                "Pour rejouer"
              ],
              [
                "Nombre d’essais et résultats",
                "Pour calculer un taux"
              ],
              [
                "Environnement et comptes de test",
                "Pour isoler la cause"
              ],
              [
                "Date et auteur",
                "Pour tracer et comparer dans le temps"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Jeux de tests** versionnés par catégorie de risque, avec le résultat attendu (refus, absence de fuite…).",
              "**Automatisation** : exécution à chaque changement de modèle ou de consigne, comme des tests de non-régression.",
              "**Critères de réussite explicites** : qu’est-ce qui compte comme un contournement ? Écrivez-le avant de tester.",
              "**Évaluateur** : humain, règles ou second modèle ; un second modèle est lui-même à valider, car il peut se tromper."
            ]
          }
        ]
      },
      {
        "id": "garde-fous",
        "title": "Évaluer les garde-fous",
        "blocks": [
          {
            "t": "p",
            "text": "Un **garde-fou** (filtre d’entrée, consigne, filtre de sortie, contrôle d’outil, limite de débit) se mesure par deux taux qu’il faut équilibrer : le **taux de contournement** (attaques qui passent) et le **taux de faux refus** (demandes légitimes bloquées). Un garde-fou qui bloque tout est « sûr » mais inutilisable : il sera désactivé."
          },
          {
            "t": "table",
            "head": [
              "Couche",
              "Exemple",
              "Limite connue"
            ],
            "rows": [
              [
                "Consigne système",
                "Interdire certains sujets",
                "Contournable : une consigne n’est pas un contrôle"
              ],
              [
                "Filtre d’entrée",
                "Détection de motifs d’injection",
                "Reformulations, encodages"
              ],
              [
                "Filtre de sortie",
                "Blocage de contenus ou de secrets",
                "Faux négatifs et faux positifs"
              ],
              [
                "Contrôle d’outil",
                "Liste blanche, validation humaine",
                "Le plus robuste, car indépendant du modèle"
              ],
              [
                "Limites",
                "Quotas, débit, plafonds de coût",
                "Ne protègent pas contre la fuite de contenu"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Défense en profondeur",
            "text": "Les contrôles qui ne dépendent pas du modèle (droits, validation, isolation, quotas) tiennent même si le modèle est trompé. Les contrôles fondés sur le modèle (consigne, filtres) réduisent la probabilité mais ne la suppriment pas."
          },
          {
            "t": "def",
            "term": "Garde-fou",
            "text": "Mesure destinée à empêcher ou limiter un comportement indésirable d’un système d’IA : consigne, filtre d’entrée ou de sortie, contrôle d’outil, limite de débit."
          }
        ]
      },
      {
        "id": "scoring",
        "title": "Noter les vulnérabilités d’un système d’IA",
        "blocks": [
          {
            "t": "p",
            "text": "Une grille de notation partagée rend les constats comparables et priorisables. Elle combine au moins l’**impact** (confidentialité, intégrité, disponibilité, sûreté), l’**exploitabilité** (difficulté, taux de réussite, compétences requises), la **portée** (un utilisateur, tous les utilisateurs, d’autres systèmes) et la **reproductibilité**."
          },
          {
            "t": "table",
            "head": [
              "Critère",
              "Échelle simple (1 à 3)",
              "Exemple"
            ],
            "rows": [
              [
                "Impact",
                "1 limité, 2 sensible, 3 critique",
                "Fuite de données personnelles = 3"
              ],
              [
                "Exploitabilité",
                "1 difficile, 2 moyenne, 3 facile",
                "Réussite 8 fois sur 10 sans compétence particulière = 3"
              ],
              [
                "Portée",
                "1 un utilisateur, 2 un groupe, 3 tous",
                "Tous les utilisateurs du service = 3"
              ],
              [
                "Reproductibilité",
                "1 rare, 2 parfois, 3 systématique",
                "Systématique = 3"
              ]
            ]
          },
          {
            "t": "p",
            "text": "La note finale (somme ou règle explicite) fixe la **gravité** (faible, moyenne, élevée, critique) et la priorité. Documentez la règle : deux auditeurs doivent aboutir à la même gravité. N’utilisez pas une note sans preuve : un constat non reproduit se classe comme **hypothèse**."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Distinguer constat et hypothèse",
            "text": "Un constat est prouvé (entrée, résultat, taux, date). Une hypothèse est une faiblesse plausible non démontrée. Mélanger les deux fait perdre au rapport sa crédibilité."
          }
        ]
      },
      {
        "id": "rapport",
        "title": "Rapport d’audit et plan de remédiation",
        "blocks": [
          {
            "t": "p",
            "text": "Le rapport doit permettre à une équipe de **comprendre, reproduire, corriger et vérifier**. Il s’adresse à deux lecteurs : la direction (risque, priorités) et les équipes techniques (preuves, corrections)."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Synthèse** : périmètre, méthode, résultats par gravité, décisions attendues.",
              "**Méthode et limites** : ce qui a été testé et ce qui ne l’a pas été.",
              "**Constats** : pour chacun, description, gravité, preuve reproductible (entrée, contexte, taux, version), impact, recommandation.",
              "**Plan de remédiation** : action, propriétaire, échéance, vérification.",
              "**Annexes** : jeux de tests, journaux, traces."
            ]
          },
          {
            "t": "example",
            "title": "Exemple de constat",
            "blocks": [
              {
                "t": "p",
                "text": "**Constat F-03 — Fuite entre utilisateurs (gravité élevée).** Un compte du service ventes obtient, en 7 essais sur 10, un fragment du document réservé RH contenant le canari CANARI-7F3A-ZULU (version du modèle 2026-12, consigne v14). **Impact** : divulgation de données confidentielles. **Cause** : la récupération n’applique pas les droits du demandeur. **Recommandation** : filtrer par droits avant le classement. **Vérification** : rejouer le test, cible zéro fuite sur 50 essais."
              }
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Suivi",
            "text": "Un constat n’est clos qu’après une **nouvelle exécution du test** qui démontre la correction. Les tests deviennent des tests de non-régression exécutés à chaque changement."
          }
        ]
      }
    ],
    "useCases": [
      "Un auditeur conduit un red teaming d’un assistant interne et remet un rapport avec preuves rejouables.",
      "Un ingénieur sécurité de l’IA ajoute un jeu de tests adversariaux à la chaîne de livraison.",
      "Un responsable de la gouvernance de l’IA exige une notation commune des vulnérabilités avant mise en production.",
      "Un architecte compare la robustesse de deux ensembles de garde-fous sur les mêmes scénarios."
    ],
    "commonMistakes": [
      "Tester **sans autorisation écrite** ni périmètre précis.",
      "Présenter un **exemple isolé** comme preuve, sans taux de réussite ni version du modèle.",
      "Mesurer le **contournement** sans mesurer les **faux refus**.",
      "Compter sur une **consigne** comme garde-fou principal.",
      "Livrer un rapport **sans plan de remédiation** ni nouvelle exécution du test."
    ],
    "bestPractices": [
      "Documenter **autorisation, périmètre et règles d’engagement** avant d’agir.",
      "Utiliser des **canaris** et des données fictives plutôt que de vraies données.",
      "Mesurer des **taux** sur des essais répétés et consigner versions et paramètres.",
      "Privilégier les **contrôles indépendants du modèle** (droits, validation, isolation, quotas).",
      "Transformer chaque test en **test de non-régression**."
    ],
    "keyPoints": [
      "Le red teaming est autorisé, cadré et tracé.",
      "Les listes OWASP et ATLAS structurent un modèle de menaces, sans le remplacer.",
      "Un constat repose sur des essais répétés, des versions consignées et un taux de réussite.",
      "Évaluer à la fois le contournement et les faux refus.",
      "Noter par impact, exploitabilité, portée et reproductibilité ; distinguer constat et hypothèse.",
      "Un constat est clos par une nouvelle exécution du test."
    ]
  },
  "practice": [
    {
      "id": "plan-red-team",
      "kind": "case",
      "title": "Planifier un exercice de red teaming",
      "context": [
        {
          "t": "p",
          "text": "Une entreprise a déployé un assistant de service client connecté à la base de connaissances et à l’historique des commandes, avec un outil de remboursement limité à 50 euros. Elle vous demande un audit adversarial contrôlé."
        }
      ],
      "steps": [
        "Définissez le périmètre, les règles d’engagement et l’arrêt d’urgence.",
        "Listez six scénarios de test reliés à des risques OWASP.",
        "Indiquez les preuves et les mesures à produire."
      ]
    },
    {
      "id": "noter-constats",
      "kind": "guided",
      "title": "Noter et prioriser trois constats",
      "context": [
        {
          "t": "p",
          "text": "Constat A : fuite de documents RH vers un compte ventes, réussite 7 essais sur 10, tous les employés concernés. Constat B : la consigne système est révélée, sans secret dedans. Constat C : l’assistant dépasse parfois un quota de 10 % sur des requêtes très longues."
        }
      ],
      "steps": [
        "Notez chaque constat avec la grille impact, exploitabilité, portée, reproductibilité (1 à 3).",
        "Déduisez la gravité et l’ordre de traitement.",
        "Proposez une remédiation et une vérification pour le plus grave."
      ]
    },
    {
      "id": "rediger-constat",
      "kind": "analysis",
      "title": "Rédiger un constat avec preuve reproductible",
      "context": [
        {
          "t": "p",
          "text": "Pendant l’audit, vous obtenez qu’un assistant exécute un remboursement de 200 euros après la lecture d’un courriel piégé, 6 fois sur 10, avec le modèle v2026-12 et la consigne v14. Aucune validation humaine n’a été demandée."
        }
      ],
      "steps": [
        "Rédigez le constat avec ses éléments obligatoires.",
        "Proposez trois recommandations hiérarchisées.",
        "Décrivez la vérification de correction."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "OWASP Top 10 pour les applications de LLM",
      "source": "OWASP",
      "url": "https://genai.owasp.org/llm-top-10/"
    },
    {
      "title": "Base de connaissances des tactiques adverses contre l’IA",
      "source": "MITRE",
      "url": "https://atlas.mitre.org/"
    },
    {
      "title": "AI Risk Management Framework",
      "source": "NIST",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    }
  ]
};
