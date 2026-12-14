import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "l-secure-sdlc-menaces",
  "lesson": {
    "intro": "La plupart des outils de sécurité applicative trouvent des **défauts de réalisation** (une injection, une dépendance vulnérable). Aucun ne trouve un **défaut de conception** : un service qui expose trop de données, une confiance mal placée entre deux composants, une authentification absente d’un flux interne. Ces défauts coûtent cher à corriger tard et se découvrent par la **modélisation des menaces**, c’est-à-dire en réfléchissant à l’attaquant avant d’écrire le code. Ce cours relie les deux mondes : il place la modélisation au début du cycle, en déduit des exigences et des tests, et organise les contrôles automatiques (analyses, portes, exceptions) autour du risque réel plutôt que du nombre d’alertes. Les définitions de la modélisation des menaces et de STRIDE ont été relues sur les sources officielles le 14 décembre 2026.",
    "sections": [
      {
        "id": "cycle-securise",
        "title": "Le cycle de développement sécurisé",
        "blocks": [
          {
            "t": "p",
            "text": "Un **cycle de développement sécurisé** (Secure SDLC) ne remplace pas la méthode de travail de l’équipe : il y insère des **activités de sécurité** à chaque phase, avec des responsables et des preuves. L’intérêt est économique et technique : plus un défaut est détecté tôt, moins il coûte à corriger et moins il atteint la production."
          },
          {
            "t": "table",
            "head": [
              "Phase",
              "Activités de sécurité",
              "Livrable ou preuve"
            ],
            "rows": [
              [
                "**Exigences**",
                "Exigences de sécurité et de confidentialité, classification des données, cas d’abus",
                "Exigences vérifiables, user stories de sécurité"
              ],
              [
                "**Conception**",
                "Modélisation des menaces, revue d’architecture, choix de composants",
                "Modèle de menaces, décisions d’architecture"
              ],
              [
                "**Réalisation**",
                "Règles de codage, analyse statique, revue de code, gestion des secrets et des dépendances",
                "Rapports d’analyse, revues"
              ],
              [
                "**Vérification**",
                "Tests de sécurité, analyse dynamique ou interactive, tests d’intrusion ciblés",
                "Rapports, preuves de tests"
              ],
              [
                "**Livraison**",
                "Portes de sécurité, signature, durcissement de la configuration",
                "Décision de livraison tracée"
              ],
              [
                "**Exploitation**",
                "Surveillance, gestion des vulnérabilités, réponse aux incidents, retour dans le backlog",
                "Indicateurs, incidents, correctifs"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Secure SDLC",
            "text": "Cycle de développement logiciel dans lequel des activités de sécurité (exigences, modélisation des menaces, analyses, tests, portes de livraison, surveillance) sont intégrées à chaque phase, avec des responsabilités et des preuves."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Modèles de maturité",
            "text": "Des modèles de maturité de la sécurité applicative existent (par exemple OWASP SAMM) pour situer un programme et choisir des priorités. Leur contenu n’a pas été relu dans cette session : utilisez-les comme grille d’autoévaluation et consultez la source officielle."
          }
        ]
      },
      {
        "id": "modelisation",
        "title": "Modéliser les menaces : méthode et schéma de flux",
        "blocks": [
          {
            "t": "p",
            "text": "La **modélisation des menaces** est une analyse structurée d’une représentation du système pour mettre en évidence les problèmes de sécurité et de confidentialité. Le Threat Modeling Manifesto la ramène à quatre questions : **sur quoi travaillons-nous ? qu’est-ce qui peut mal tourner ? que faisons-nous pour y remédier ? avons-nous fait un travail suffisant ?** Elle se fait en équipe, tôt, et se refait quand l’architecture change."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Représenter le système** par un **diagramme de flux de données** : entités externes, processus, magasins de données, flux, et **frontières de confiance** (là où le niveau de confiance change : internet / réseau interne, utilisateur / service, locataire A / locataire B).",
              "**Identifier les menaces** sur chaque élément et chaque flux qui franchit une frontière.",
              "**Décider de la réponse** pour chaque menace : éliminer, réduire (contrôle), transférer ou accepter explicitement.",
              "**Vérifier** : chaque menace traitée devient une exigence ou un test."
            ]
          },
          {
            "t": "def",
            "term": "Frontière de confiance",
            "text": "Limite du schéma d’un système au-delà de laquelle le niveau de confiance accordé aux données et aux acteurs change ; les flux qui la franchissent sont les premiers à examiner."
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Un schéma imparfait vaut mieux que pas de schéma",
            "text": "Le modèle n’a pas à être complet : il doit rendre visibles les flux, les données sensibles et les endroits où l’on fait confiance. On le complète au fil des revues."
          }
        ]
      },
      {
        "id": "stride",
        "title": "STRIDE : chercher méthodiquement les menaces",
        "blocks": [
          {
            "t": "p",
            "text": "**STRIDE** est un moyen mnémotechnique de six catégories de menaces à examiner pour chaque élément du schéma. Il aide à ne pas se limiter aux menaces auxquelles on pense spontanément."
          },
          {
            "t": "table",
            "head": [
              "Lettre",
              "Menace",
              "Propriété visée",
              "Exemple",
              "Réponse typique"
            ],
            "rows": [
              [
                "**S**",
                "Spoofing (usurpation d’identité)",
                "Authenticité",
                "Un appelant se fait passer pour un service interne",
                "Authentification forte entre services, jetons signés"
              ],
              [
                "**T**",
                "Tampering (altération)",
                "Intégrité",
                "Un paramètre de prix modifié côté client",
                "Validation côté serveur, signatures, contrôle d’intégrité"
              ],
              [
                "**R**",
                "Repudiation (répudiation)",
                "Non-répudiation",
                "Un utilisateur nie avoir validé une opération",
                "Journalisation fiable, horodatage, traces d’audit"
              ],
              [
                "**I**",
                "Information disclosure (divulgation)",
                "Confidentialité",
                "Un message d’erreur révèle une structure interne",
                "Chiffrement, contrôle d’accès, minimisation, erreurs génériques"
              ],
              [
                "**D**",
                "Denial of service (déni de service)",
                "Disponibilité",
                "Une requête coûteuse répétée sature le service",
                "Limitation de débit, quotas, mise à l’échelle, délais"
              ],
              [
                "**E**",
                "Elevation of privilege (élévation de privilèges)",
                "Autorisation",
                "Un utilisateur accède à la fonction d’un administrateur",
                "Contrôle d’accès côté serveur, moindre privilège"
              ]
            ]
          },
          {
            "t": "example",
            "title": "Exemple : un service de partage de documents",
            "blocks": [
              {
                "t": "p",
                "text": "Un utilisateur envoie un document à une API, qui le stocke dans un espace objet et envoie un lien de téléchargement. À la frontière internet / API : usurpation (jeton volé), altération (document modifié en transit), élévation (accès au document d’un autre locataire en changeant un identifiant). À la frontière API / stockage : divulgation (espace public par erreur) et déni de service (fichiers énormes). Chaque menace se traduit en exigence : jeton à durée courte, TLS, contrôle d’accès par locataire, stockage privé, limite de taille."
              }
            ]
          }
        ]
      },
      {
        "id": "exigences-tests",
        "title": "De la menace à l’exigence et au test",
        "blocks": [
          {
            "t": "p",
            "text": "Une menace sans suite est un document de plus. Chaque menace retenue produit une **exigence vérifiable** (« toute requête de lecture vérifie l’appartenance du document au locataire de l’appelant »), un **cas d’abus** (le scénario d’attaque, utile aux tests) et un **test** (automatique si possible) relié au backlog."
          },
          {
            "t": "table",
            "head": [
              "Menace",
              "Exigence",
              "Cas d’abus",
              "Test"
            ],
            "rows": [
              [
                "Accès au document d’un autre locataire (E, I)",
                "Contrôle d’accès au niveau de chaque objet",
                "Un utilisateur modifie l’identifiant dans l’URL",
                "Test d’autorisation avec deux comptes de locataires différents"
              ],
              [
                "Document modifié en transit (T)",
                "Chiffrement et intégrité de bout en bout",
                "Interception sur un réseau non fiable",
                "Test de configuration TLS, vérification de l’empreinte"
              ],
              [
                "Déni par fichiers énormes (D)",
                "Taille maximale et quotas",
                "Envoi répété de fichiers volumineux",
                "Test de charge contrôlé"
              ],
              [
                "Utilisateur niant une action (R)",
                "Journal d’audit horodaté et protégé",
                "Contestation d’une suppression",
                "Vérification de la présence et de l’intégrité des journaux"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Réflexe d’équipe",
            "text": "Ajoutez à la définition de « terminé » : « les menaces nouvelles ou modifiées ont été examinées ». Un changement d’architecture sans revue du modèle de menaces laisse le modèle périmé."
          }
        ]
      },
      {
        "id": "analyses",
        "title": "SAST, DAST, IAST et analyse de composition : que trouve chaque outil ?",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Technique",
              "Principe",
              "Points forts",
              "Limites"
            ],
            "rows": [
              [
                "**SAST** (analyse statique)",
                "Analyse le code source sans l’exécuter",
                "Tôt dans le cycle ; localise la ligne ; couvre tout le code",
                "Faux positifs ; ne voit pas la configuration réelle ni le contexte d’exécution"
              ],
              [
                "**DAST** (analyse dynamique)",
                "Teste l’application en fonctionnement, de l’extérieur",
                "Voit ce qu’un attaquant verrait ; détecte erreurs de configuration",
                "Tardif ; couverture limitée aux chemins explorés ; moins précis sur la ligne en cause"
              ],
              [
                "**IAST** (analyse interactive)",
                "Instrumente l’application pendant des tests pour observer le flux des données",
                "Peu de faux positifs ; relie requête et ligne de code",
                "Dépend de la couverture des tests ; instrumentation à maintenir"
              ],
              [
                "**SCA** (composition logicielle)",
                "Inventorie les dépendances et leurs vulnérabilités connues",
                "Détecte rapidement les composants vulnérables",
                "Ne trouve pas les défauts du code maison ; exploitabilité à qualifier"
              ],
              [
                "**Secrets et IaC**",
                "Cherche clés et mauvaises configurations d’infrastructure en code",
                "Prévient les fuites et les expositions",
                "Faux positifs sur des valeurs d’exemple"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Aucun outil ne remplace le modèle de menaces",
            "text": "Les outils trouvent des défauts de réalisation. Ni l’un ni l’autre ne verra qu’un flux interne n’exige aucune authentification si le code correspond à la conception. Les deux approches se complètent."
          }
        ]
      },
      {
        "id": "portes-exceptions",
        "title": "Portes de sécurité et gestion des exceptions",
        "blocks": [
          {
            "t": "p",
            "text": "Une **porte de sécurité** (gate) est un point du pipeline où la livraison est autorisée ou bloquée selon des critères. Une porte efficace est **fondée sur le risque** : elle bloque sur les constats critiques et exploitables, avertit sur le reste, et ne fait pas de la quantité d’alertes un critère."
          },
          {
            "t": "table",
            "head": [
              "Niveau de risque du changement",
              "Exemple de porte"
            ],
            "rows": [
              [
                "Faible (documentation, test)",
                "Analyses automatiques en mode information"
              ],
              [
                "Moyen (fonction métier)",
                "Blocage sur vulnérabilité critique ou secret détecté ; revue de code obligatoire"
              ],
              [
                "Élevé (authentification, paiement, gestion des droits)",
                "Revue de sécurité humaine, modèle de menaces mis à jour, tests d’autorisation obligatoires"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Exception** : une dérogation accordée par écrit, avec **propriétaire**, **justification**, **mesures compensatoires**, **date d’expiration** et **revue**.",
              "**Pas d’exception permanente** : une exception qui n’expire jamais est une décision de ne pas corriger, à assumer par la bonne personne.",
              "**Registre des exceptions** relié aux indicateurs : nombre, ancienneté, criticité.",
              "**Contournements** : toute désactivation d’une porte est journalisée et revue."
            ]
          }
        ]
      },
      {
        "id": "mesures-equipes",
        "title": "Mesurer et animer le programme",
        "blocks": [
          {
            "t": "p",
            "text": "Un programme de sécurité applicative se pilote avec des indicateurs qui mesurent la **réduction du risque**, pas l’activité. On évite le nombre brut d’alertes, qui récompense les outils bruyants."
          },
          {
            "t": "table",
            "head": [
              "Indicateur",
              "Ce qu’il mesure",
              "Piège"
            ],
            "rows": [
              [
                "Délai de correction par criticité",
                "Réactivité",
                "Ne pas mélanger criticités"
              ],
              [
                "Part des services avec un modèle de menaces à jour",
                "Couverture de la conception",
                "Un modèle ancien n’est pas à jour"
              ],
              [
                "Vulnérabilités échappées (trouvées en production)",
                "Efficacité des contrôles amont",
                "À corréler avec les incidents"
              ],
              [
                "Part des exceptions expirées non revues",
                "Discipline du processus",
                "Doit tendre vers zéro"
              ],
              [
                "Couverture des tests de sécurité automatiques",
                "Robustesse des contrôles",
                "La couverture n’est pas la qualité"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Référents sécurité** (security champions) dans les équipes : relais de la modélisation et des revues.",
              "**Formation ciblée** sur les défauts réellement observés.",
              "**Retour d’expérience** : chaque incident ou vulnérabilité échappée alimente les exigences et les tests."
            ]
          }
        ]
      },
      {
        "id": "atelier",
        "title": "Atelier : modéliser un service et en tirer des tests",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Cadrer** : service, objectifs de sécurité, données sensibles.",
              "**Dessiner** le schéma de flux et les frontières de confiance.",
              "**Parcourir STRIDE** sur chaque flux franchissant une frontière.",
              "**Décider** : éliminer, réduire, transférer, accepter.",
              "**Rédiger** les exigences, cas d’abus et tests ; les relier au backlog.",
              "**Choisir** les outils (SAST, SCA, DAST) selon les menaces à couvrir.",
              "**Réviser** à chaque changement d’architecture."
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Résultat attendu",
            "text": "Un modèle d’une à deux pages, relu par l’équipe, dont chaque menace traitée mène à une exigence ou à un test, et dont la date de dernière révision est connue."
          }
        ]
      }
    ],
    "useCases": [
      "Un architecte anime un atelier de modélisation des menaces avant la conception d’un nouveau service.",
      "Un responsable AppSec définit les portes de sécurité du pipeline selon le risque des changements.",
      "Un développeur traduit une menace d’élévation de privilèges en test d’autorisation automatique.",
      "Un RSSI suit des indicateurs de réduction du risque plutôt que le nombre d’alertes."
    ],
    "commonMistakes": [
      "Se reposer sur des **outils d’analyse** pour trouver des défauts de **conception**.",
      "Produire un **modèle de menaces** une fois, puis ne plus le mettre à jour.",
      "Fixer des **portes** sur le nombre d’alertes plutôt que sur le risque exploitable.",
      "Accorder des **exceptions** sans propriétaire, sans mesure compensatoire ni expiration.",
      "Négliger les **frontières de confiance** et les flux internes supposés sûrs."
    ],
    "bestPractices": [
      "Modéliser les menaces **tôt**, en équipe, et à chaque évolution d’architecture.",
      "Relier chaque menace à une **exigence** et à un **test** dans le backlog.",
      "Combiner **SAST, SCA, DAST ou IAST** selon les menaces et le contexte.",
      "Adapter les **portes** au niveau de risque du changement.",
      "Mesurer la **réduction du risque**, le délai de correction et les exceptions échues."
    ],
    "keyPoints": [
      "Les outils trouvent des défauts de réalisation, la modélisation des menaces des défauts de conception.",
      "Quatre questions : sur quoi travaille-t-on, qu’est-ce qui peut mal tourner, que fait-on, a-t-on fait assez.",
      "STRIDE : usurpation, altération, répudiation, divulgation, déni de service, élévation de privilèges.",
      "SAST, DAST, IAST et SCA se complètent ; aucun ne remplace le modèle de menaces.",
      "Une porte se fonde sur le risque ; une exception a un propriétaire et une expiration.",
      "Chaque menace traitée produit une exigence ou un test."
    ]
  },
  "practice": [
    {
      "id": "modele-menaces-service",
      "kind": "case",
      "title": "Modéliser les menaces d’un service de réservation",
      "context": [
        {
          "t": "p",
          "text": "Une application web permet à des clients de réserver un créneau. Le navigateur appelle une API qui interroge une base de données et un service de paiement externe, puis envoie un courriel de confirmation par un service de messagerie. Les administrateurs accèdent à une console interne. Le navigateur et l’API sont séparés par internet."
        }
      ],
      "steps": [
        "Dessinez par écrit le schéma de flux et repérez trois frontières de confiance.",
        "Proposez pour chaque lettre de STRIDE une menace plausible.",
        "Transformez trois menaces en exigence et en test."
      ]
    },
    {
      "id": "definir-portes",
      "kind": "guided",
      "title": "Définir des portes de sécurité fondées sur le risque",
      "context": [
        {
          "t": "p",
          "text": "Votre pipeline exécute une analyse statique, une analyse de composition et une recherche de secrets. Aujourd’hui, il bloque dès qu’il y a plus de dix alertes, quelle que soit leur gravité, et les équipes contournent la porte en ajoutant des exceptions sans date."
        }
      ],
      "steps": [
        "Critiquez la règle actuelle.",
        "Proposez une règle fondée sur le risque pour deux niveaux de changement.",
        "Décrivez la gestion des exceptions."
      ]
    },
    {
      "id": "choisir-outils",
      "kind": "analysis",
      "title": "Associer menaces et techniques d’analyse",
      "context": [
        {
          "t": "p",
          "text": "Pour chaque risque, indiquez la technique la plus adaptée parmi SAST, DAST, IAST, SCA, recherche de secrets, revue du modèle de menaces : **(a)** une bibliothèque vulnérable embarquée ; **(b)** un flux interne sans authentification ; **(c)** une clé d’accès commitée par erreur ; **(d)** une concaténation de chaînes dans une requête SQL ; **(e)** un en-tête de sécurité absent en production."
        }
      ],
      "steps": [
        "Associez chaque risque à une technique.",
        "Justifiez en une phrase.",
        "Dites ce qui reste non couvert."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Threat Modeling Manifesto",
      "source": "Threat Modeling Manifesto",
      "url": "https://www.threatmodelingmanifesto.org/"
    },
    {
      "title": "Menaces et catégories STRIDE",
      "source": "Microsoft Learn",
      "url": "https://learn.microsoft.com/azure/security/develop/threat-modeling-tool-threats"
    },
    {
      "title": "OWASP Top 10",
      "source": "OWASP",
      "url": "https://owasp.org/www-project-top-ten/"
    }
  ]
};
