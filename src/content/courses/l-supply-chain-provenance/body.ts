import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "l-supply-chain-provenance",
  "lesson": {
    "intro": "Une application moderne repose en grande partie sur du code que l’on n’a pas écrit : bibliothèques, images de base, outils de construction, actions d’intégration continue. Chaque maillon est une porte d’entrée : un attaquant qui compromet un mainteneur, un dépôt de paquets ou un serveur de construction **atteint tous ceux qui en dépendent**, sans jamais toucher à leur code. Ce cours aborde la chaîne d’approvisionnement par ses **preuves** : qui a construit cet artefact, avec quoi, à partir de quel code (provenance) ; qui l’a signé et où est-ce enregistré (signature, transparence) ; de quoi est-il fait (SBOM) et ce que cela change pour une vulnérabilité donnée (VEX). Le cours s’appuie sur la spécification SLSA 1.2, sur la documentation Sigstore et in-toto relues le 14 décembre 2026.",
    "sections": [
      {
        "id": "menaces",
        "title": "Les maillons de la chaîne et leurs menaces",
        "blocks": [
          {
            "t": "p",
            "text": "On peut représenter la chaîne comme une suite de maillons, de la source au déploiement. Chaque maillon expose une menace différente, et une défense dans un maillon ne protège pas les autres."
          },
          {
            "t": "table",
            "head": [
              "Maillon",
              "Menace typique",
              "Contrôle"
            ],
            "rows": [
              [
                "**Source** (dépôt, mainteneurs)",
                "Compte de mainteneur compromis, changement malveillant, commit non relu",
                "MFA, revue obligatoire, protection de branches, signature des commits"
              ],
              [
                "**Dépendances** (dépôts de paquets)",
                "Paquet malveillant, usurpation de nom, confusion de dépendance, bibliothèque compromise",
                "Verrouillage des versions, dépôt interne, vérification d’intégrité"
              ],
              [
                "**Construction** (CI, serveurs de build)",
                "Serveur de build compromis, script de build modifié, secrets volés",
                "Environnement éphémère, isolation, moindre privilège, provenance"
              ],
              [
                "**Artefact** (image, paquet)",
                "Remplacement après construction, artefact non signé",
                "Signature, vérification à l’admission, empreintes"
              ],
              [
                "**Registre et distribution**",
                "Compromission du registre, étiquette modifiée",
                "Étiquettes immuables, contrôle d’accès, journal de transparence"
              ],
              [
                "**Déploiement**",
                "Déploiement d’un artefact non vérifié",
                "Contrôle d’admission, politiques de provenance"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Attaque sur la chaîne d’approvisionnement",
            "text": "Compromission d’un élément en amont (dépendance, outil, serveur de construction, distribution) pour atteindre, sans intervention directe, tous les utilisateurs de cet élément."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Penser en maillons",
            "text": "Pour chaque artefact déployé, vous devez pouvoir répondre : d’où vient le code, qui l’a modifié, qui l’a construit, avec quelles dépendances, qui l’a signé, qui l’a déployé. Chaque question sans réponse est un maillon non maîtrisé."
          }
        ]
      },
      {
        "id": "dependances",
        "title": "Dépendances et dépôts de paquets",
        "blocks": [
          {
            "t": "p",
            "text": "Les dépendances directes et **transitives** (les dépendances de vos dépendances) forment la majeure partie de la surface. Les attaques courantes exploitent la confiance accordée aux dépôts publics."
          },
          {
            "t": "table",
            "head": [
              "Attaque",
              "Mécanisme",
              "Parade"
            ],
            "rows": [
              [
                "**Usurpation de nom** (typosquatting)",
                "Un paquet au nom proche d’un paquet connu contient du code malveillant",
                "Revue des ajouts, listes autorisées, vérification du mainteneur"
              ],
              [
                "**Confusion de dépendance**",
                "Un paquet public du même nom qu’un paquet interne est préféré par le gestionnaire",
                "Espaces de noms, dépôt interne prioritaire, configuration explicite des sources"
              ],
              [
                "**Compromission d’un mainteneur**",
                "Compte volé ou mainteneur malveillant publie une version piégée",
                "Verrouillage de versions, délai avant adoption, détection de comportements anormaux"
              ],
              [
                "**Scripts d’installation**",
                "Le paquet exécute du code à l’installation",
                "Désactiver ou isoler les scripts, installation en environnement sans secrets"
              ],
              [
                "**Bibliothèque abandonnée**",
                "Plus de correctif en cas de vulnérabilité",
                "Inventaire, surveillance, plan de remplacement"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Fichiers de verrouillage** (versions et empreintes) versionnés et revus ; mises à jour par lots avec tests.",
              "**Dépôt interne ou miroir** qui sert de point de contrôle (analyse, quarantaine, journalisation).",
              "**Principe de moindre dépendance** : retirer ce qui n’est pas indispensable.",
              "**Mises à jour régulières** : verrouiller n’est pas figer, car une dépendance figée accumule des vulnérabilités."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Épingler par empreinte",
            "text": "Un numéro de version peut désigner un contenu différent si l’éditeur republie. L’empreinte cryptographique (hash) du contenu garantit l’identité de ce que l’on installe."
          }
        ]
      },
      {
        "id": "construction-slsa",
        "title": "Systèmes de construction, SLSA et provenance",
        "blocks": [
          {
            "t": "p",
            "text": "SLSA (« Supply-chain Levels for Software Artifacts ») est un cadre de niveaux de garantie sur la façon dont un artefact a été construit. Sa version 1.2 est approuvée ; elle comprend une piste **Build** et une piste **Source**. La **provenance** est l’ensemble des informations vérifiables permettant de remonter un artefact jusqu’à son origine : où, quand et comment il a été produit."
          },
          {
            "t": "table",
            "head": [
              "Niveau Build",
              "Garantie",
              "Protège contre"
            ],
            "rows": [
              [
                "**L0**",
                "Aucune garantie",
                "—"
              ],
              [
                "**L1**",
                "La provenance existe : elle décrit comment le paquet a été construit",
                "Les erreurs ; facile à contourner ou à falsifier"
              ],
              [
                "**L2**",
                "Construction sur une plateforme hébergée qui génère et signe la provenance",
                "La falsification après la construction"
              ],
              [
                "**L3**",
                "Constructions durcies : exécutions isolées, clés de signature protégées",
                "La falsification pendant la construction"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Construire sur une plateforme dédiée**, non sur le poste d’un développeur.",
              "**Environnement éphémère** pour chaque construction, sans état hérité.",
              "**Définition de construction** (pipeline) versionnée et revue comme du code.",
              "**Secrets de signature** inaccessibles aux étapes qui exécutent du code non fiable.",
              "**Attestation de provenance** produite par la plateforme et vérifiée avant le déploiement."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Une norme de niveaux, pas un label",
            "text": "SLSA décrit des niveaux ; revendiquer un niveau suppose de pouvoir le démontrer par les attestations. Les détails de la piste Source n’ont pas été relus dans cette session."
          }
        ]
      },
      {
        "id": "signature-transparence",
        "title": "Signature, vérification et transparence",
        "blocks": [
          {
            "t": "p",
            "text": "Signer un artefact prouve **qui** l’a publié et que son contenu n’a pas changé. La difficulté est la gestion des clés. Sigstore propose une approche sans clé durable : **cosign** signe et vérifie des artefacts (images de conteneurs, fichiers, SBOM) ; **Fulcio** est une autorité de certification qui émet des certificats à courte durée de vie liés à une identité (par exemple celle du pipeline) ; **Rekor** est un journal de transparence immuable, en ajout seul, qui enregistre les événements de signature. Le cadre **in-toto** garantit l’intégrité de bout en bout en rendant transparentes les étapes réalisées, par qui et dans quel ordre."
          },
          {
            "t": "table",
            "head": [
              "Composant",
              "Rôle",
              "Ce que cela apporte"
            ],
            "rows": [
              [
                "Signature (cosign)",
                "Lier l’artefact à une identité",
                "Authenticité et intégrité"
              ],
              [
                "Certificat éphémère (Fulcio)",
                "Éviter une clé durable à protéger",
                "Moins de clés à voler, identité liée au pipeline"
              ],
              [
                "Journal de transparence (Rekor)",
                "Rendre la signature publique et vérifiable",
                "Détection de signatures illégitimes"
              ],
              [
                "Attestations (in-toto)",
                "Prouver les étapes et leurs auteurs",
                "Chaîne de preuve de bout en bout"
              ],
              [
                "Vérification à l’admission",
                "Refuser ce qui n’est pas signé ni conforme",
                "Application effective de la politique"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Signer ne suffit pas",
            "text": "Un artefact signé par un pipeline compromis est signé. La signature doit s’accompagner d’une **politique de vérification** précise : quelle identité est autorisée à signer quoi, avec quelle provenance, vérifiée où."
          }
        ]
      },
      {
        "id": "sbom-vex",
        "title": "SBOM et VEX : de quoi est fait un artefact, et suis-je exposé ?",
        "blocks": [
          {
            "t": "p",
            "text": "Une **SBOM** (nomenclature logicielle) est l’inventaire structuré et lisible par machine des composants d’un artefact. Les deux grands formats sont **CycloneDX** (norme ECMA-424) et **SPDX** (norme ISO/IEC 5962:2021). Une SBOM permet de répondre rapidement : « quels de nos produits contiennent ce composant vulnérable ? ». Un **VEX** (échange d’exploitabilité des vulnérabilités) est un document complémentaire d’une SBOM qui indique si une vulnérabilité trouvée **s’applique réellement** au produit."
          },
          {
            "t": "def",
            "term": "VEX",
            "text": "Document d’échange sur l’exploitabilité des vulnérabilités qui complète une SBOM en précisant, pour un produit donné, si une vulnérabilité connue d’un composant l’affecte réellement (affecté, non affecté, corrigé, en cours d’analyse) et pourquoi."
          },
          {
            "t": "table",
            "head": [
              "Situation",
              "Sans VEX",
              "Avec VEX"
            ],
            "rows": [
              [
                "Une bibliothèque embarquée a une vulnérabilité publiée",
                "Alerte pour tous les clients, qualification manuelle chez chacun",
                "Le fournisseur indique « non affecté : la fonction vulnérable n’est jamais appelée »"
              ],
              [
                "Le composant est affecté",
                "Même alerte, sans plan",
                "Statut « affecté » avec la version corrigée prévue"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Générer la SBOM automatiquement** à chaque construction, la signer et la conserver avec l’artefact.",
              "**Compléter** : composants transitifs, images de base, outils de construction.",
              "**Surveiller** : rapprocher en continu les SBOM des bases de vulnérabilités.",
              "**Qualifier** : l’exploitabilité dépend du contexte ; documenter la décision."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Lien avec la réglementation",
            "text": "Le Cyber Resilience Act exige des fabricants une gestion des vulnérabilités documentée, avec une nomenclature logicielle, et la notification des vulnérabilités activement exploitées à partir du 11 septembre 2026. Le cours dédié détaille ces obligations."
          }
        ]
      },
      {
        "id": "reproductibilite",
        "title": "Constructions reproductibles et vérification indépendante",
        "blocks": [
          {
            "t": "p",
            "text": "Une construction est **reproductible** si, à partir des mêmes sources et des mêmes entrées, deux constructions indépendantes produisent le même artefact (mêmes empreintes). Cela permet à un tiers de **vérifier** que l’artefact distribué correspond bien au code source publié, sans faire confiance au serveur de construction."
          },
          {
            "t": "list",
            "items": [
              "**Entrées figées** : dépendances verrouillées par empreinte, images de base épinglées.",
              "**Sources de variation éliminées** : horodatages, ordre des fichiers, chemins, noms de machine.",
              "**Environnement de construction décrit** : outils et versions déclarés.",
              "**Comparaison systématique** des empreintes de deux constructions indépendantes."
            ]
          },
          {
            "t": "p",
            "text": "La reproductibilité parfaite est difficile et n’est pas toujours atteignable ; elle reste un objectif utile pour les composants critiques, en complément de la provenance et de la signature."
          }
        ]
      },
      {
        "id": "reponse-compromission",
        "title": "Surveiller et répondre à une compromission",
        "blocks": [
          {
            "t": "p",
            "text": "Quand une dépendance ou un outil de la chaîne est compromis, la rapidité et la **précision** de la réponse dépendent de ce que l’on a préparé : inventaire (SBOM), traçabilité (provenance, journaux), capacité à reconstruire et à redéployer."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Détecter et qualifier** : source de l’alerte, composant concerné, versions touchées.",
              "**Identifier l’exposition** : rapprocher les SBOM pour lister les produits, les versions et les environnements concernés.",
              "**Contenir** : suspendre les constructions, geler les déploiements, bloquer la version fautive au niveau du dépôt interne.",
              "**Révoquer et faire tourner** les secrets que les constructions ont pu exposer, révoquer les certificats et jetons suspects.",
              "**Reconstruire** à partir d’une source saine, vérifier la provenance, redéployer.",
              "**Vérifier** l’absence de persistance et analyser les artefacts déjà livrés.",
              "**Communiquer** aux clients, aux autorités si une obligation s’applique, et publier un VEX.",
              "**Tirer les leçons** : mises à jour des contrôles, des politiques d’admission et des tests."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : une bibliothèque piégée",
            "blocks": [
              {
                "t": "p",
                "text": "Une version d’une bibliothèque populaire est publiée avec un code qui lit les variables d’environnement. La SBOM révèle que 14 services l’embarquent, dont 3 en production. L’équipe bloque la version dans le dépôt interne, révoque les jetons que les constructions ont pu exposer, reconstruit les 3 services à partir de la version précédente, vérifie leur provenance et redéploie. Un VEX indique aux clients quels produits étaient affectés."
              }
            ]
          }
        ]
      },
      {
        "id": "verifier-avant",
        "title": "Refuser ce qui ne se vérifie pas",
        "blocks": [
          {
            "t": "p",
            "text": "Produire une provenance ne protège que si quelqu’un la contrôle. La vérification s’applique au moment du déploiement : signature valide, identité de construction attendue, dépôt source attendu. Un échec bloque et alerte ; une exception reste nominative et datée."
          },
          {"t":"p","text":"Testez régulièrement qu’un artefact non signé est bien refusé."}
        ]
      }
    ],
    "useCases": [
      "Un ingénieur plateforme met en place la signature et la vérification à l’admission des images.",
      "Un responsable AppSec définit la politique de dépendances et le dépôt interne qui sert de point de contrôle.",
      "Un RSSI exige une SBOM signée et un VEX pour chaque livraison à un client sensible.",
      "Une équipe de réponse à incident utilise les SBOM pour mesurer l’exposition à une bibliothèque piégée."
    ],
    "commonMistakes": [
      "Se fier au **numéro de version** plutôt qu’à l’**empreinte** du contenu.",
      "Construire sur des **postes de développeurs** ou des serveurs persistants avec des secrets.",
      "Signer sans **politique de vérification** : un artefact signé peut être malveillant.",
      "Produire une **SBOM** sans la maintenir ni la rapprocher des vulnérabilités.",
      "Ne pas **préparer** la reconstruction et le redéploiement avant l’incident."
    ],
    "bestPractices": [
      "Verrouiller les dépendances **par empreinte** et passer par un dépôt interne.",
      "Construire sur une **plateforme dédiée**, éphémère, avec provenance signée.",
      "Signer les artefacts et **vérifier à l’admission** selon une politique d’identités.",
      "Générer et signer **SBOM** et **VEX** à chaque livraison.",
      "Exercer la **réponse à une compromission** de dépendance avec un scénario réaliste."
    ],
    "keyPoints": [
      "Chaque maillon de la chaîne est une surface d’attaque indépendante.",
      "SLSA 1.2 : niveaux Build L0 à L3 ; la provenance relie l’artefact à son origine.",
      "Sigstore : cosign, Fulcio, Rekor ; in-toto prouve les étapes.",
      "SBOM : CycloneDX (ECMA-424) ou SPDX (ISO/IEC 5962:2021) ; VEX qualifie l’exploitabilité.",
      "La signature n’a de valeur qu’avec une politique de vérification.",
      "La réponse repose sur l’inventaire, la provenance et la capacité de reconstruction."
    ]
  },
  "practice": [
    {
      "id": "analyse-chaine",
      "kind": "case",
      "title": "Analyser une chaîne de compilation fictive",
      "context": [
        {
          "t": "p",
          "text": "Une équipe construit ses images sur le poste d’un développeur, avec un fichier de dépendances qui accepte « la dernière version ». Les paquets sont téléchargés depuis un dépôt public ; les images sont publiées avec l’étiquette « latest » dans un registre où tous les développeurs peuvent écrire ; aucune signature ; pas de SBOM ; les secrets de déploiement sont dans des variables du poste."
        }
      ],
      "steps": [
        "Identifiez au moins cinq risques liés aux dépendances et aux artefacts.",
        "Pour chacun, indiquez l’attaque possible.",
        "Proposez un plan de remédiation priorisé."
      ]
    },
    {
      "id": "politique-verification",
      "kind": "guided",
      "title": "Écrire une politique de vérification à l’admission",
      "context": [
        {
          "t": "p",
          "text": "Votre organisation signe ses images avec des certificats liés à l’identité de son pipeline de production. Vous voulez que le cluster refuse toute image qui n’a pas été construite par ce pipeline."
        }
      ],
      "steps": [
        "Listez les éléments à vérifier à l’admission.",
        "Décrivez le comportement attendu pour trois cas.",
        "Indiquez les preuves à conserver."
      ]
    },
    {
      "id": "reponse-bibliotheque-piegee",
      "kind": "analysis",
      "title": "Répondre à une bibliothèque piégée",
      "context": [
        {
          "t": "p",
          "text": "Un avis annonce qu’une version d’une bibliothèque de journalisation a été publiée avec un code qui envoie les variables d’environnement vers un serveur externe. Votre organisation compte 40 services ; vous disposez de SBOM pour 25 d’entre eux."
        }
      ],
      "steps": [
        "Décrivez les premières heures de la réponse.",
        "Traitez le cas des 15 services sans SBOM.",
        "Indiquez ce qu’il faut communiquer et à qui."
      ]
    },
      {
        "id": "labo-admission",
        "kind": "analysis",
        "title": "Admettre un artefact sur preuves",
        "labId": "supply-chain-provenance-lab",
        "context": [
          {
            "t": "p",
            "text": "Appliquez la chaîne de provenance à une porte d’admission en production."
          }
        ],
        "steps": [
          "Ouvrir le laboratoire et examiner les six dossiers.",
          "Écrire la règle d’admission qui en découle.",
          "Prévoir le traitement d’une exception."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Spécification SLSA",
      "source": "SLSA",
      "url": "https://slsa.dev/spec/"
    },
    {
      "title": "Documentation Sigstore",
      "source": "Sigstore",
      "url": "https://docs.sigstore.dev/"
    },
    {
      "title": "Cadre in-toto",
      "source": "in-toto",
      "url": "https://in-toto.io/"
    }
  ]
};
