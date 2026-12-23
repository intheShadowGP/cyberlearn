import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "e-post-quantique-migration",
  "lesson": {
    "intro": "Un ordinateur quantique suffisamment puissant pourrait casser les mécanismes à clé publique fondés sur la factorisation ou le logarithme discret (RSA, Diffie-Hellman, courbes elliptiques), qui protègent aujourd’hui TLS, VPN, signatures de code et certificats. Aucune date de disponibilité d’une telle machine n’est certaine, mais **la menace est déjà présente pour les données dont la confidentialité doit durer longtemps** : un adversaire peut **récolter aujourd’hui et déchiffrer plus tard**. Les organismes de normalisation ont publié des algorithmes post-quantiques, et les autorités européennes ont appelé à planifier la transition. Ce cours donne une **méthode de migration** : inventorier, prioriser, expérimenter, déployer par étapes et garder l’**agilité** nécessaire pour changer à nouveau. L’état des normes et des calendriers évolue : il est daté et à relire à l’usage.",
    "sections": [
      {
        "id": "menace",
        "title": "Ce que change l’ordinateur quantique",
        "blocks": [
          {
            "t": "p",
            "text": "L’algorithme de **Shor** permettrait, sur un ordinateur quantique à grande échelle et tolérant aux erreurs, de casser RSA, Diffie-Hellman et les courbes elliptiques en temps polynomial. L’algorithme de **Grover** accélère la recherche exhaustive, ce qui **réduit environ de moitié le niveau de sécurité** d’un chiffrement symétrique ou d’une fonction de hachage : on compense en choisissant des tailles de clé et de condensat suffisantes (par exemple AES avec clé de 256 bits)."
          },
          {
            "t": "table",
            "head": [
              "Famille",
              "Exemples",
              "Effet quantique",
              "Réponse"
            ],
            "rows": [
              [
                "Asymétrique : échange de clés",
                "RSA, Diffie-Hellman, ECDH",
                "Cassés par Shor",
                "Remplacer par un mécanisme post-quantique d’encapsulation de clé"
              ],
              [
                "Asymétrique : signatures",
                "RSA, ECDSA, EdDSA",
                "Cassées par Shor",
                "Remplacer par des signatures post-quantiques"
              ],
              [
                "Symétrique",
                "AES",
                "Affaibli par Grover",
                "Clés de 256 bits"
              ],
              [
                "Hachage",
                "SHA-256, SHA-3",
                "Affaibli par Grover",
                "Condensats suffisamment longs"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Récolter maintenant, déchiffrer plus tard",
            "text": "Stratégie d’un adversaire qui capte et stocke aujourd’hui des communications chiffrées pour les déchiffrer lorsqu’il disposera d’un ordinateur quantique suffisamment puissant. Elle concerne les secrets dont la confidentialité doit durer longtemps."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Ce que l’on ne sait pas",
            "text": "La date d’arrivée d’un ordinateur quantique capable de casser la cryptographie actuelle est incertaine. L’incertitude ne justifie pas l’attente : la migration prend des années et les données longue durée sont déjà exposées."
          }
        ]
      },
      {
        "id": "inventaire",
        "title": "Inventaire cryptographique",
        "blocks": [
          {
            "t": "p",
            "text": "On ne migre pas ce qu’on ne voit pas. L’**inventaire cryptographique** liste où et comment la cryptographie est utilisée : protocoles (TLS, SSH, IPsec, S/MIME), bibliothèques, matériels (HSM, cartes, modules), certificats, signatures de code, stockage chiffré, sauvegardes, dépendances logicielles et fournisseurs. Un format d’échange existe pour cela : le **CBOM** (cryptographic bill of materials), extension de la nomenclature logicielle."
          },
          {
            "t": "table",
            "head": [
              "À inventorier",
              "Questions"
            ],
            "rows": [
              [
                "Protocoles et services",
                "Quels algorithmes, tailles de clé, versions négociées ?"
              ],
              [
                "Certificats et PKI",
                "Quelle autorité, quel algorithme, quelle durée de vie ?"
              ],
              [
                "Bibliothèques et code",
                "Cryptographie codée en dur, bibliothèques obsolètes ?"
              ],
              [
                "Matériel (HSM, cartes, firmware)",
                "Mises à jour possibles ? Durée de vie du matériel ?"
              ],
              [
                "Données au repos et sauvegardes",
                "Algorithmes, durée de rétention, clés ?"
              ],
              [
                "Fournisseurs et produits",
                "Feuille de route post-quantique du fournisseur ?"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Découverte** : analyse du code et des dépendances, inspection du trafic, scan des certificats, revue des configurations, questionnaires fournisseurs.",
              "**Rattachement** à des propriétaires et à des actifs métier.",
              "**Mise à jour continue** : l’inventaire est un processus, pas un projet unique."
            ]
          }
        ]
      },
      {
        "id": "priorisation",
        "title": "Prioriser selon le risque",
        "blocks": [
          {
            "t": "p",
            "text": "Tout ne se migre pas en même temps. Le raisonnement de base compare **la durée pendant laquelle la donnée doit rester confidentielle**, **le temps nécessaire à la migration** et **le délai avant une menace quantique réaliste** (inconnu : on raisonne par scénarios prudents). Une donnée qui doit rester secrète vingt ans et dont la migration prend cinq ans est plus urgente qu’un certificat de courte durée."
          },
          {
            "t": "table",
            "head": [
              "Critère",
              "Question",
              "Effet sur la priorité"
            ],
            "rows": [
              [
                "Durée de vie du secret",
                "Combien de temps doit-il rester confidentiel ?",
                "Plus elle est longue, plus c’est urgent"
              ],
              [
                "Exposition",
                "Le trafic ou le stockage peut-il être capté et conservé ?",
                "Trafic externe et sauvegardes : prioritaires"
              ],
              [
                "Criticité métier",
                "Quel impact en cas de compromission ?",
                "Élevée : priorité accrue"
              ],
              [
                "Difficulté de migration",
                "Matériel figé, protocole imposé, dépendance fournisseur ?",
                "Difficile : démarrer tôt"
              ],
              [
                "Obligations",
                "Cadre sectoriel ou calendrier officiel ?",
                "À intégrer au plan"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Distinguer confidentialité et authenticité",
            "text": "Le risque « récolter maintenant, déchiffrer plus tard » concerne surtout la **confidentialité** (échange de clés). Une signature n’est cassable qu’au moment où l’attaquant dispose de la capacité, mais les signatures de longue durée (firmware, documents, racines de confiance) imposent d’anticiper."
          }
        ]
      },
      {
        "id": "mecanismes",
        "title": "Mécanismes post-quantiques et état des normes",
        "blocks": [
          {
            "t": "p",
            "text": "En août 2024, le NIST a publié trois normes fédérales : **FIPS 203 (ML-KEM)** pour l’encapsulation de clé, **FIPS 204 (ML-DSA)** et **FIPS 205 (SLH-DSA)** pour les signatures. Un algorithme de signature supplémentaire (FN-DSA) et un mécanisme d’encapsulation fondé sur des codes (HQC) sont en cours de normalisation ; leur statut exact est à vérifier à la date d’usage. Le NIST a aussi publié des schémas de signature à base de hachage à état (LMS, XMSS) pour des usages comme la signature de firmware."
          },
          {
            "t": "table",
            "head": [
              "Mécanisme",
              "Fonction",
              "Famille",
              "Remarque"
            ],
            "rows": [
              [
                "ML-KEM (FIPS 203)",
                "Encapsulation de clé",
                "Réseaux euclidiens (lattices)",
                "Remplace les échanges de clés classiques"
              ],
              [
                "ML-DSA (FIPS 204)",
                "Signature",
                "Réseaux euclidiens",
                "Usage général"
              ],
              [
                "SLH-DSA (FIPS 205)",
                "Signature",
                "Fondée sur le hachage, sans état",
                "Hypothèses de sécurité prudentes, signatures plus volumineuses"
              ],
              [
                "LMS / XMSS",
                "Signature",
                "Hachage avec état",
                "Gestion rigoureuse de l’état obligatoire"
              ],
              [
                "FN-DSA, HQC",
                "Signature, encapsulation",
                "Réseaux ; codes",
                "Normalisation en cours : statut à vérifier"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Tailles et performances** : clés, signatures et échanges plus volumineux, impact sur les protocoles, la latence, les cartes à puce et l’embarqué.",
              "**Nouveauté** : ces algorithmes sont plus récents que RSA et les courbes elliptiques ; une cryptanalyse future reste possible, d’où l’importance de l’agilité.",
              "**Mise en œuvre** : privilégier des bibliothèques éprouvées et validées ; éviter d’implémenter soi-même."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Calendriers officiels",
            "text": "Le NIST a publié en octobre 2026 la version finale de son rapport de transition (NIST IR 8547) : les algorithmes à clé publique vulnérables au quantique sont **dépréciés après 2030** (encore utilisables, avec un risque à assumer) et **interdits après 2035** dans les normes et guides du NIST. Des échéances plus courtes s’appliquent aux systèmes fédéraux américains sensibles. La Commission européenne a publié en juin 2025 une feuille de route coordonnée : commencer la transition d’ici fin 2026 et protéger les cas d’usage à haut risque d’ici fin 2030. Ces dates sont à vérifier avant toute décision."
          }
        ]
      },
      {
        "id": "migration",
        "title": "Planifier la migration : hybride, tests et retour arrière",
        "blocks": [
          {
            "t": "p",
            "text": "Une migration cryptographique est un **programme** de plusieurs années. L’approche usuelle est **progressive** : expérimenter, déployer en mode **hybride** (algorithme classique et post-quantique combinés, de sorte que la sécurité tienne si l’un des deux est cassé), puis basculer."
          },
          {
            "t": "def",
            "term": "Mode hybride",
            "text": "Utilisation simultanée d’un algorithme classique et d’un algorithme post-quantique, combinés de façon que la sécurité reste assurée tant que l’un des deux résiste. Il réduit le risque pendant la transition, au prix d’une complexité et d’un volume accrus."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Cadrer** : périmètre, sponsor, gouvernance, budget, fenêtre de temps.",
              "**Inventorier et prioriser** (sections précédentes).",
              "**Expérimenter** sur un périmètre pilote : performances, interopérabilité, compatibilité des équipements.",
              "**Déployer en hybride** pour les échanges de clés exposés, avec surveillance et retour arrière.",
              "**Mettre à jour** les PKI, signatures de code, firmware, HSM et fournisseurs.",
              "**Retirer** les algorithmes vulnérables selon un calendrier, avec exceptions documentées.",
              "**Vérifier** par des tests et des audits, suivre les indicateurs."
            ]
          },
          {
            "t": "table",
            "head": [
              "Risque de migration",
              "Mesure"
            ],
            "rows": [
              [
                "Incompatibilité avec des équipements ou partenaires",
                "Pilote, tests d’interopérabilité, négociation"
              ],
              [
                "Impact sur les performances et la latence",
                "Mesures, dimensionnement, optimisation"
              ],
              [
                "Matériel figé non mettable à jour",
                "Plan de remplacement, segmentation, durée de vie"
              ],
              [
                "Implémentations défaillantes",
                "Bibliothèques éprouvées, tests, veille"
              ],
              [
                "Dépendance à un fournisseur",
                "Exigences contractuelles, feuille de route, alternatives"
              ],
              [
                "Retour arrière impossible",
                "Déploiement progressif, bascule réversible"
              ]
            ]
          },
          {
            "t": "example",
            "title": "Exemple : un VPN d’entreprise",
            "blocks": [
              {
                "t": "p",
                "text": "Une société fictive inventorie ses accès distants et identifie un VPN qui transporte des données devant rester confidentielles quinze ans. Priorité haute. Elle teste en pilote l’échange de clés hybride sur un site, mesure latence et débit, vérifie l’interopérabilité avec le client, déploie par vagues avec possibilité de retour au mode classique, puis met à jour la PKI et les passerelles. Elle consigne les exceptions pour un site dont le matériel n’est pas mettable à jour et planifie son remplacement."
              }
            ]
          }
        ]
      },
      {
        "id": "agilite",
        "title": "Agilité cryptographique et gouvernance",
        "blocks": [
          {
            "t": "p",
            "text": "La **cryptoagilité** est la capacité à changer d’algorithme, de paramètre ou de bibliothèque **sans refonte lourde**. L’histoire (MD5, SHA-1, SSL, RC4) montre que les algorithmes sont retirés ; la transition post-quantique ne sera pas la dernière."
          },
          {
            "t": "list",
            "items": [
              "**Abstraction** : appeler la cryptographie par des interfaces, pas par des choix codés en dur.",
              "**Configuration** : algorithmes et paramètres modifiables sans recompiler.",
              "**Inventaire vivant** (CBOM) alimenté dans les pipelines de développement.",
              "**Durées de vie courtes** de certificats et rotation automatisée des clés.",
              "**Exigences fournisseurs** : feuille de route, mises à jour, support des nouveaux algorithmes.",
              "**Veille normative** : un responsable suit les évolutions (NIST, ANSSI, ENISA, Commission européenne).",
              "**Gouvernance** : politique cryptographique, exceptions approuvées, indicateurs, revue de direction."
            ]
          },
          {
            "t": "table",
            "head": [
              "Indicateur",
              "Ce qu’il mesure"
            ],
            "rows": [
              [
                "Part des actifs inventoriés",
                "Visibilité cryptographique"
              ],
              [
                "Part des échanges exposés en hybride ou post-quantique",
                "Avancement de la protection des données longue durée"
              ],
              [
                "Nombre de dépendances à cryptographie codée en dur",
                "Dette d’agilité"
              ],
              [
                "Part des fournisseurs critiques avec feuille de route",
                "Maîtrise de la chaîne"
              ],
              [
                "Exceptions ouvertes et échéances",
                "Risque résiduel accepté"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Ne pas improviser",
            "text": "N’inventez pas votre propre algorithme et n’implémentez pas vous-même un mécanisme post-quantique. Utilisez des bibliothèques éprouvées, suivez les recommandations des organismes de référence et testez."
          }
        ]
      },
      {
        "id": "exemple-inventaire",
        "title": "Exemple : une ligne d’inventaire utile",
        "blocks": [
          {
            "t": "p",
            "text": "Une ligne ne se limite pas à « RSA 2048 ». Elle précise où l’algorithme est utilisé, pour protéger quoi, pendant combien de temps la donnée doit rester secrète, qui maintient le composant et comment on le change. Un flux d’archives médicales à conserver des décennies passe avant un jeton de session valable une heure."
          },
          {"t":"p","text":"Ajoutez la date prévue de revue : un inventaire non actualisé devient vite faux."},
          {"t":"p","text":"Une ligne incomplète vaut mieux qu’une ligne absente, à condition de signaler ce qui manque."}
        ]
      }
    ],
    "useCases": [
      "Un architecte sécurité conduit l’inventaire cryptographique d’un système d’information et le formalise en CBOM.",
      "Un RSSI hiérarchise les actifs selon la durée de vie des secrets et obtient un budget pluriannuel.",
      "Une équipe infrastructure pilote un échange de clés hybride sur un VPN et mesure l’impact.",
      "Un responsable achats ajoute des exigences post-quantiques dans les contrats fournisseurs."
    ],
    "commonMistakes": [
      "Attendre une **date certaine** d’arrivée de l’ordinateur quantique pour commencer.",
      "Oublier que le risque « **récolter maintenant, déchiffrer plus tard** » concerne la confidentialité longue durée.",
      "Migrer sans **inventaire** : cryptographie codée en dur et dépendances oubliées.",
      "Négliger **performances** et **interopérabilité** (tailles de clés et de signatures).",
      "Supposer qu’un **nouvel algorithme** est définitif et ne pas prévoir l’agilité."
    ],
    "bestPractices": [
      "Inventorier en continu (CBOM) et rattacher chaque usage à un propriétaire.",
      "Prioriser selon la durée de vie des secrets, l’exposition et la difficulté de migration.",
      "Expérimenter en pilote, déployer en hybride par vagues, prévoir le retour arrière.",
      "Utiliser des bibliothèques éprouvées et des algorithmes standardisés.",
      "Concevoir pour l’agilité et suivre les calendriers officiels, datés et vérifiés."
    ],
    "keyPoints": [
      "Shor menace RSA, Diffie-Hellman et courbes elliptiques ; Grover affaiblit le symétrique et le hachage, que des clés de 256 bits compensent.",
      "Le risque « récolter maintenant, déchiffrer plus tard » justifie d’agir avant l’arrivée de la machine.",
      "Inventaire cryptographique (CBOM) puis priorisation par durée de vie, exposition et difficulté.",
      "Normes du NIST de 2024 : ML-KEM, ML-DSA, SLH-DSA ; autres en cours, statut à vérifier.",
      "Migration progressive, hybride, testée, réversible ; plusieurs années.",
      "L’agilité cryptographique permet de changer à nouveau ; calendriers officiels à relire."
    ]
  },
  "practice": [
    {
      "id": "priorisation-actifs",
      "kind": "case",
      "title": "Prioriser des usages cryptographiques",
      "context": [
        {
          "t": "p",
          "text": "Société fictive : (A) archives médicales chiffrées à conserver trente ans, sauvegardées chez un tiers ; (B) certificats TLS du site public renouvelés tous les 90 jours ; (C) firmware de capteurs industriels signé, déployé pour quinze ans, mises à jour difficiles ; (D) messagerie interne dont le contenu perd sa valeur en un an."
        }
      ],
      "steps": [
        "Classez les quatre usages par priorité.",
        "Justifiez chaque rang.",
        "Proposez une première action pour les deux plus prioritaires."
      ]
    },
    {
      "id": "inventaire-cbom",
      "kind": "guided",
      "title": "Construire un premier inventaire cryptographique",
      "context": [
        {
          "t": "p",
          "text": "Vous devez inventorier la cryptographie d’une application web fictive : serveur, API, base de données, sauvegardes, certificats, dépendances et fournisseurs."
        }
      ],
      "steps": [
        "Listez les sources d’information.",
        "Décrivez les champs d’une fiche d’inventaire.",
        "Indiquez comment garder l’inventaire à jour."
      ]
    },
    {
      "id": "plan-migration",
      "kind": "analysis",
      "title": "Critiquer un plan de migration",
      "context": [
        {
          "t": "p",
          "text": "Un plan propose : « remplacer en une nuit tous les échanges de clés par un mécanisme post-quantique non hybride, sans pilote, en supprimant immédiatement les anciens algorithmes, et écrire notre propre implémentation pour gagner du temps »."
        }
      ],
      "steps": [
        "Identifiez les risques.",
        "Proposez un plan corrigé.",
        "Justifiez le mode hybride."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Projet de normalisation de la cryptographie post-quantique",
      "source": "NIST",
      "url": "https://csrc.nist.gov/projects/post-quantum-cryptography"
    },
    {
      "title": "Agence nationale de la sécurité des systèmes d’information — publications",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/"
    },
    {
      "title": "Feuille de route coordonnée pour la transition vers la cryptographie post-quantique",
      "source": "Commission européenne",
      "url": "https://digital-strategy.ec.europa.eu/"
    }
  ]
};
