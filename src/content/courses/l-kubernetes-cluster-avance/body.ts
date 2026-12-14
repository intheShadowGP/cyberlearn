import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "l-kubernetes-cluster-avance",
  "lesson": {
    "intro": "Kubernetes orchestre des milliers de conteneurs, mais **sa configuration par défaut n’est pas conçue pour l’isolation entre locataires** : sans politique réseau, tout pod peut joindre tout pod ; un compte de service trop puissant donne le cluster entier à celui qui compromet un seul pod ; un pod privilégié permet de sortir du conteneur. Le cours précédent a posé l’isolation des conteneurs et le durcissement des images ; celui-ci porte sur le **cluster lui-même** : plan de contrôle, accès, réseau, admission, secrets, détection. Les définitions des profils de sécurité des pods, des politiques réseau, du contrôle d’accès par rôle et du contrôle d’admission ont été relues sur la documentation officielle le 14 décembre 2026, à partir de résumés extraits des pages.",
    "sections": [
      {
        "id": "architecture",
        "title": "Architecture du cluster et composants sensibles",
        "blocks": [
          {
            "t": "p",
            "text": "Un cluster se compose d’un **plan de contrôle** (serveur d’API, magasin de données de l’état du cluster, ordonnanceur, gestionnaires de contrôleurs) et de **nœuds** de travail qui exécutent les pods (agent kubelet, moteur de conteneurs). Presque tout passe par le **serveur d’API**, qui authentifie, autorise (RBAC) puis applique le contrôle d’admission avant d’enregistrer l’état."
          },
          {
            "t": "table",
            "head": [
              "Composant",
              "Rôle",
              "Risque si compromis ou exposé"
            ],
            "rows": [
              [
                "**Serveur d’API**",
                "Point d’entrée de toutes les opérations",
                "Contrôle total du cluster ; ne jamais exposer sans authentification forte et filtrage réseau"
              ],
              [
                "**Magasin de l’état (etcd)**",
                "Conserve la configuration et les secrets",
                "Lecture de tous les secrets ; chiffrement au repos et accès restreint nécessaires"
              ],
              [
                "**Kubelet**",
                "Gère les pods d’un nœud",
                "Exécution de commandes dans les pods, accès aux jetons ; authentification et autorisation du kubelet à activer"
              ],
              [
                "**Nœuds**",
                "Exécutent les charges de travail",
                "Évasion d’un conteneur vers l’hôte, vol de jetons"
              ],
              [
                "**Interface web ou outils d’administration**",
                "Facilitent l’exploitation",
                "Compte d’administration exposé sur internet"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Les quatre couches",
            "text": "La documentation officielle de sécurité décrit la protection du plan de contrôle, des secrets, des charges de travail (profils de sécurité, classes d’exécution, politiques réseau), le contrôle d’admission et l’audit. Le modèle en couches du cloud natif est détaillé sur une page non relue dans cette session."
          }
        ]
      },
      {
        "id": "rbac",
        "title": "RBAC, comptes de service et moindre privilège",
        "blocks": [
          {
            "t": "p",
            "text": "Le contrôle d’accès par rôle (**RBAC**) se compose de **Role** (permissions additives, limitées à un espace de noms), **ClusterRole** (permissions à l’échelle du cluster, ou réutilisables dans un espace de noms) et des **liaisons** (**RoleBinding** accorde les permissions d’un rôle à des sujets — utilisateurs, groupes, comptes de service — dans un espace de noms ; **ClusterRoleBinding** à l’échelle du cluster). Les permissions sont **additives** : il n’existe pas de refus explicite."
          },
          {
            "t": "table",
            "head": [
              "Risque",
              "Exemple",
              "Correction"
            ],
            "rows": [
              [
                "Liaison à un rôle d’administrateur du cluster",
                "Un compte de service d’application lié à un rôle d’administrateur",
                "Rôle limité à l’espace de noms et aux ressources utiles"
              ],
              [
                "Jokers dans les règles",
                "Verbes ou ressources « tous »",
                "Lister précisément verbes et ressources"
              ],
              [
                "Droits de lecture des secrets",
                "Un pod lit les secrets de tout l’espace de noms",
                "Limiter à des secrets nommés ; éviter la lecture globale"
              ],
              [
                "Droit de créer des pods ou d’associer des rôles",
                "Permet d’obtenir indirectement des droits plus larges",
                "Restreindre et surveiller ces verbes sensibles"
              ],
              [
                "Jeton de compte de service monté par défaut",
                "Chaque pod reçoit un jeton même s’il n’en a pas besoin",
                "Désactiver le montage automatique quand il est inutile"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Un compte de service par application**, avec des droits minimaux.",
              "**Revue périodique** des liaisons, notamment celles à des rôles d’administration.",
              "**Authentification des humains** via un fournisseur d’identité central, avec MFA, plutôt que des certificats ou des jetons durables partagés.",
              "**Journalisation d’audit** des demandes d’API sensibles."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Créer des pods = beaucoup de pouvoir",
            "text": "Qui peut créer un pod dans un espace de noms peut souvent lui faire monter des secrets, des jetons de compte de service ou, sans contrôle d’admission, des volumes de l’hôte. Ce droit doit être traité comme sensible."
          },
          {
            "t": "def",
            "term": "RBAC",
            "text": "Contrôle d’accès fondé sur les rôles : des rôles (Role, ClusterRole) définissent des permissions additives, accordées à des sujets (utilisateurs, groupes, comptes de service) par des liaisons."
          }
        ]
      },
      {
        "id": "reseau",
        "title": "Politiques réseau : refus par défaut",
        "blocks": [
          {
            "t": "p",
            "text": "Sans politique réseau, **tout le trafic entrant et sortant est autorisé** entre les pods d’un espace de noms (et entre espaces de noms). Une **politique de refus par défaut** sélectionne tous les pods (sélecteur vide) et bloque les directions déclarées (entrée, sortie, ou les deux) ; les politiques sont ensuite **additives** : on ajoute des règles d’autorisation explicites. Attention : un refus total de la sortie bloque aussi le **DNS**, qu’il faut autoriser explicitement. L’application des politiques dépend du module réseau installé, qui doit les prendre en charge."
          },
          {
            "t": "table",
            "head": [
              "Étape",
              "Politique"
            ],
            "rows": [
              [
                "1",
                "Refus par défaut de l’entrée et de la sortie dans chaque espace de noms applicatif"
              ],
              [
                "2",
                "Autoriser le DNS vers le service de résolution"
              ],
              [
                "3",
                "Autoriser uniquement les flux nécessaires (front vers API, API vers base)"
              ],
              [
                "4",
                "Restreindre l’accès entre espaces de noms et vers l’extérieur (liste de destinations)"
              ],
              [
                "5",
                "Tester : un pod non autorisé ne doit pas joindre la base"
              ]
            ]
          },
          {
            "t": "example",
            "title": "Exemple : trois niveaux",
            "blocks": [
              {
                "t": "p",
                "text": "Un espace de noms contient un front, une API et une base. Après refus par défaut, on autorise : internet vers front, front vers API sur son port, API vers base sur son port, et DNS. Un pod compromis dans le front ne peut alors pas joindre la base, et ne peut pas exfiltrer vers internet si la sortie est limitée."
              }
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Vérifier que ça s’applique",
            "text": "Une politique réseau sans module réseau compatible ne fait rien et donne une fausse assurance. Tout déploiement de politiques se vérifie par des tests de connexion depuis un pod non autorisé."
          }
        ]
      },
      {
        "id": "admission-pod-security",
        "title": "Contrôle d’admission et Pod Security Standards",
        "blocks": [
          {
            "t": "p",
            "text": "Les **contrôleurs d’admission** interviennent après l’authentification et l’autorisation : ceux de type **validant** acceptent ou rejettent une requête sans la modifier ; ceux de type **mutant** peuvent modifier la ressource en cours de création. Ils permettent d’imposer des règles à tous les objets (images autorisées, profils de sécurité, étiquettes obligatoires) avant leur création."
          },
          {
            "t": "table",
            "head": [
              "Profil Pod Security",
              "Principe",
              "Usage"
            ],
            "rows": [
              [
                "**Privileged**",
                "Sans restriction",
                "Charges système de confiance (réseau, stockage)"
              ],
              [
                "**Baseline**",
                "Restrictions minimales empêchant les élévations de privilèges connues",
                "Applications courantes"
              ],
              [
                "**Restricted**",
                "Durcissement strict selon les bonnes pratiques : exécution non root, élévation de privilèges interdite, profil seccomp, capacités retirées",
                "Applications critiques ou utilisateurs peu fiables"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Appliquer par espace de noms** le profil adapté, avec une phase d’avertissement avant le blocage.",
              "**Interdire** les pods privilégiés, l’accès au réseau ou aux processus de l’hôte, les volumes de chemins de l’hôte, sauf exception justifiée.",
              "**Contrôler les images** : registres autorisés, signatures, étiquettes immuables (voir le cours sur la chaîne d’approvisionnement).",
              "**Politiques en code** versionnées et testées, avec gestion des exceptions datées."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Un contrôleur d’admission est lui-même critique",
            "text": "Si un contrôleur d’admission externe est indisponible et configuré pour « laisser passer », les règles disparaissent ; configuré pour « bloquer », il peut paralyser le cluster. Prévoyez haute disponibilité et comportement en cas de panne."
          },
          {
            "t": "def",
            "term": "Contrôleur d’admission",
            "text": "Composant qui intervient après l’authentification et l’autorisation et avant l’enregistrement d’un objet : validant (accepte ou rejette) ou mutant (peut modifier la ressource)."
          }
        ]
      },
      {
        "id": "secrets-images",
        "title": "Secrets, images et chaîne d’exécution",
        "blocks": [
          {
            "t": "p",
            "text": "Les **Secrets** Kubernetes sont, par défaut, **encodés et non chiffrés** dans le magasin d’état : toute personne qui y accède, ou qui peut les lire par l’API, les voit. On active le **chiffrement au repos**, on restreint l’accès par RBAC, on préfère un **gestionnaire de secrets externe** et des jetons à durée courte, et on évite les secrets dans les variables d’environnement et les images."
          },
          {
            "t": "list",
            "items": [
              "**Images** : provenance connue, analyse des vulnérabilités, version fixée par empreinte, utilisateur non root, système de fichiers racine en lecture seule.",
              "**Isolation d’exécution** : suppression des capacités inutiles, profil seccomp, profil d’isolation de l’hôte ; classe d’exécution renforcée pour les charges non fiables.",
              "**Nœuds** : système minimal, mises à jour automatisées, accès d’administration restreint.",
              "**Chaîne d’approvisionnement** : signature et vérification à l’admission (voir le cours dédié)."
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Défense en profondeur",
            "text": "Aucune couche ne suffit : un pod compromis doit buter sur un utilisateur non root, un système de fichiers en lecture seule, une politique réseau, un compte de service sans droits, et des journaux qui voient l’attaque."
          }
        ]
      },
      {
        "id": "detection-journaux",
        "title": "Détection à l’exécution, audit et observabilité",
        "blocks": [
          {
            "t": "p",
            "text": "Un cluster se surveille à plusieurs niveaux : **journal d’audit de l’API** (qui a fait quoi, quand, avec quel compte), **journaux des applications et des nœuds**, **événements du cluster**, et **détection à l’exécution** (comportements anormaux dans les conteneurs : shell inattendu, accès à des fichiers sensibles, connexion sortante inhabituelle)."
          },
          {
            "t": "table",
            "head": [
              "Signal",
              "Pourquoi c’est suspect",
              "Réponse"
            ],
            "rows": [
              [
                "Création d’un pod privilégié par un compte de service",
                "Tentative d’évasion ou d’élévation",
                "Alerte, mise en quarantaine, revue des droits"
              ],
              [
                "Lecture massive de secrets",
                "Collecte de secrets",
                "Révocation des jetons, enquête sur le compte"
              ],
              [
                "Shell interactif dans un conteneur de production",
                "Accès non prévu",
                "Analyse de la session, isolation du pod"
              ],
              [
                "Connexion sortante vers une destination inconnue",
                "Exfiltration ou commande et contrôle",
                "Blocage réseau, collecte des preuves"
              ],
              [
                "Montage d’un volume de l’hôte",
                "Accès au système du nœud",
                "Blocage par admission, revue"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Conserver le journal d’audit** hors du cluster, avec intégrité et durée de rétention définies.",
              "**Corréler** avec les identités (fournisseur d’identité) et le cloud sous-jacent.",
              "**Préparer des procédures** : isolation d’un pod, rotation d’un jeton, reconstruction d’un nœud."
            ]
          }
        ]
      },
      {
        "id": "revue-cluster",
        "title": "Mener la revue d’un cluster",
        "blocks": [
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Cartographier** : versions, espaces de noms, charges de travail, modules réseau, contrôleurs d’admission.",
              "**Accès** : liaisons à des rôles d’administration, comptes de service, jetons montés, exposition du serveur d’API.",
              "**Réseau** : politiques réseau présentes et efficaces, exposition des services, sorties.",
              "**Charges de travail** : pods privilégiés, utilisateurs root, volumes de l’hôte, profils de sécurité.",
              "**Secrets et images** : chiffrement au repos, sources d’images, signatures, vulnérabilités.",
              "**Journaux et détection** : audit activé, alertes, rétention.",
              "**Conclure** : constats priorisés par exploitabilité et impact, avec preuves et plan de remédiation."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Référentiels de durcissement",
            "text": "Des référentiels de durcissement de Kubernetes existent et servent de liste de contrôle. Leur version courante n’a pas été vérifiée dans cette session : consultez la source officielle avant de citer une exigence précise."
          }
        ]
      }
    ],
    "useCases": [
      "Un ingénieur plateforme déploie des politiques réseau de refus par défaut sans interrompre les applications.",
      "Un auditeur cloud revoit les liaisons RBAC et les comptes de service d’un cluster de production.",
      "Un ingénieur sécurité impose les profils Pod Security et des règles d’admission pour les images.",
      "Un analyste SOC écrit des détections à partir du journal d’audit de l’API."
    ],
    "commonMistakes": [
      "Penser que Kubernetes **isole par défaut** les applications entre elles.",
      "Lier des **comptes de service d’application** à des rôles d’administration.",
      "Oublier le **DNS** en bloquant la sortie, ou appliquer des politiques réseau **sans module compatible**.",
      "Croire que les **Secrets** sont chiffrés par défaut.",
      "Laisser un **contrôleur d’admission** sans haute disponibilité ni comportement de repli défini."
    ],
    "bestPractices": [
      "Refus par défaut du réseau, puis autorisations explicites et testées.",
      "Un compte de service par application, aux droits minimaux, sans jeton monté inutile.",
      "Profil Restricted pour les applications, exceptions justifiées et datées.",
      "Chiffrement des secrets au repos et gestionnaire de secrets externe.",
      "Journal d’audit conservé hors du cluster et alertes sur les actions sensibles."
    ],
    "keyPoints": [
      "Le serveur d’API et le magasin de l’état sont les composants les plus sensibles.",
      "RBAC est additif : pas de refus explicite ; surveiller la création de pods et les droits sur les secrets.",
      "Sans politique réseau, tout le trafic est autorisé ; un refus de sortie bloque aussi le DNS.",
      "Trois profils Pod Security : Privileged, Baseline, Restricted.",
      "Les contrôleurs d’admission sont validants ou mutants.",
      "Les Secrets ne sont pas chiffrés par défaut : activer le chiffrement au repos."
    ]
  },
  "practice": [
    {
      "id": "revue-cluster-mal-configure",
      "kind": "case",
      "title": "Sécuriser un cluster de test volontairement mal configuré",
      "context": [
        {
          "t": "p",
          "text": "Un cluster de test présente : un compte de service d’application lié à un rôle d’administrateur du cluster ; aucune politique réseau ; des pods qui s’exécutent en root, dont un en mode privilégié avec le répertoire racine de l’hôte monté ; des secrets non chiffrés au repos ; le serveur d’API accessible depuis internet ; aucun journal d’audit."
        }
      ],
      "steps": [
        "Listez les défauts et leur impact.",
        "Proposez un ordre de remédiation justifié.",
        "Décrivez la vérification après correction."
      ]
    },
    {
      "id": "revue-rbac",
      "kind": "analysis",
      "title": "Auditer des liaisons RBAC",
      "context": [
        {
          "t": "p",
          "text": "Trois liaisons existent : (A) le compte de service « ci-deploy » est lié à un rôle autorisant tous les verbes sur toutes les ressources du cluster ; (B) le compte « app-web » peut lire les secrets d’un seul espace de noms ; (C) un groupe d’exploitation peut créer des pods dans tous les espaces de noms."
        }
      ],
      "steps": [
        "Classez les trois liaisons par risque.",
        "Proposez une correction pour chacune.",
        "Indiquez ce qu’il faut surveiller dans le journal d’audit."
      ]
    },
    {
      "id": "politique-reseau",
      "kind": "guided",
      "title": "Concevoir des politiques réseau à trois niveaux",
      "context": [
        {
          "t": "p",
          "text": "Un espace de noms « boutique » contient un front (port 8080), une API (port 3000) et une base (port 5432). Le front reçoit le trafic d’un contrôleur d’entrée. L’API appelle un service de paiement externe et la base."
        }
      ],
      "steps": [
        "Décrivez les politiques à appliquer, dans l’ordre.",
        "Dites ce qui reste à autoriser pour la sortie.",
        "Décrivez trois tests de validation."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Sécurité de Kubernetes : vue d’ensemble",
      "source": "Kubernetes",
      "url": "https://kubernetes.io/docs/concepts/security/"
    },
    {
      "title": "Pod Security Standards",
      "source": "Kubernetes",
      "url": "https://kubernetes.io/docs/concepts/security/pod-security-standards/"
    },
    {
      "title": "Politiques réseau",
      "source": "Kubernetes",
      "url": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
    }
  ]
};
