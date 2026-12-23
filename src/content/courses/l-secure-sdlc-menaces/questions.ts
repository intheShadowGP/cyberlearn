// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "sds-q1",
    "prompt": "Pourquoi intégrer la sécurité tôt dans le cycle de développement ?",
    "skills": [
      "sd-cycle"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Parce que les tests tardifs sont interdits"
      },
      {
        "id": "b",
        "text": "Parce que la production n’a aucun besoin de sécurité"
      },
      {
        "id": "c",
        "text": "Parce qu’un défaut disparaît tout seul avec le temps"
      },
      {
        "id": "d",
        "text": "Un défaut détecté tôt coûte moins cher à corriger"
      }
    ]
  },
  {
    "id": "sds-q2",
    "prompt": "Quelle est la première des quatre questions de la modélisation des menaces ?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sur quoi travaillons-nous ?"
      },
      {
        "id": "b",
        "text": "Qui paiera la facture finale ?"
      },
      {
        "id": "c",
        "text": "Quand partirons-nous en vacances ?"
      },
      {
        "id": "d",
        "text": "Quel outil achèterons-nous ?"
      }
    ]
  },
  {
    "id": "sds-q3",
    "prompt": "Qu’est-ce qu’une frontière de confiance ?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un mur physique tout autour du bâtiment"
      },
      {
        "id": "b",
        "text": "Une limite où la confiance change"
      },
      {
        "id": "c",
        "text": "Un contrat signé entre deux fournisseurs"
      },
      {
        "id": "d",
        "text": "Une règle de nommage appliquée aux fichiers"
      }
    ]
  },
  {
    "id": "sds-q4",
    "prompt": "Que signifie le « S » de STRIDE ?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Stockage des sauvegardes du service"
      },
      {
        "id": "b",
        "text": "Signature électronique des documents"
      },
      {
        "id": "c",
        "text": "Spoofing : l’usurpation"
      },
      {
        "id": "d",
        "text": "Sécurité générale des serveurs"
      }
    ]
  },
  {
    "id": "sds-q5",
    "prompt": "Quelle technique inventorie les dépendances et leurs vulnérabilités connues ?",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le test de charge de l’application"
      },
      {
        "id": "b",
        "text": "L’analyse dynamique du site (DAST)"
      },
      {
        "id": "c",
        "text": "L’analyse de composition (SCA)"
      },
      {
        "id": "d",
        "text": "La revue de couleur de l’interface web"
      }
    ]
  },
  {
    "id": "sds-q6",
    "prompt": "Quel livrable correspond à la phase de conception ?",
    "skills": [
      "sd-cycle"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un modèle de menaces"
      },
      {
        "id": "b",
        "text": "Un contrat de maintenance annuel"
      },
      {
        "id": "c",
        "text": "Un plan de formation commerciale"
      },
      {
        "id": "d",
        "text": "Un rapport de test d’intrusion final"
      }
    ]
  },
  {
    "id": "sds-q7",
    "prompt": "Pourquoi un outil d’analyse trouve-t-il mal les défauts de conception ?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Parce que la conception est interdite en entreprise"
      },
      {
        "id": "b",
        "text": "Le code conforme ne signale rien"
      },
      {
        "id": "c",
        "text": "Parce que les outils refusent tous les schémas"
      },
      {
        "id": "d",
        "text": "Parce que le code source est toujours chiffré"
      }
    ]
  },
  {
    "id": "sds-q8",
    "prompt": "Que faire pour chaque menace retenue dans un modèle ?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La supprimer du schéma sans l’analyser"
      },
      {
        "id": "b",
        "text": "La confier à un prestataire inconnu du projet"
      },
      {
        "id": "c",
        "text": "La réserver à la prochaine version sans décision"
      },
      {
        "id": "d",
        "text": "Décider : éliminer, réduire, transférer, accepter"
      }
    ]
  },
  {
    "id": "sds-q9",
    "prompt": "Un utilisateur nie avoir validé une opération. Quelle catégorie STRIDE ?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Usurpation d’identité"
      },
      {
        "id": "b",
        "text": "Déni de service"
      },
      {
        "id": "c",
        "text": "Répudiation"
      },
      {
        "id": "d",
        "text": "Divulgation d’informations"
      }
    ]
  },
  {
    "id": "sds-q10",
    "prompt": "Un utilisateur accède à la fonction d’un administrateur. Quelle catégorie ?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Altération de données"
      },
      {
        "id": "b",
        "text": "Déni de service du site"
      },
      {
        "id": "c",
        "text": "Répudiation d’une action"
      },
      {
        "id": "d",
        "text": "Élévation de privilèges"
      }
    ]
  },
  {
    "id": "sds-q11",
    "prompt": "Quelle formulation est une exigence vérifiable ?",
    "skills": [
      "sd-exigences"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Chaque lecture vérifie le locataire"
      },
      {
        "id": "b",
        "text": "Les développeurs feront de leur mieux au quotidien"
      },
      {
        "id": "c",
        "text": "L’application sera sécurisée plus tard dans le projet"
      },
      {
        "id": "d",
        "text": "Le service doit être très sûr dans l’ensemble"
      }
    ]
  },
  {
    "id": "sds-q12",
    "prompt": "À quoi sert un cas d’abus ?",
    "skills": [
      "sd-exigences"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À prouver qu’aucune menace n’existe"
      },
      {
        "id": "b",
        "text": "À décrire un scénario d’attaque utile aux tests"
      },
      {
        "id": "c",
        "text": "À remplacer l’authentification des utilisateurs"
      },
      {
        "id": "d",
        "text": "À mesurer la vitesse du réseau"
      }
    ]
  },
  {
    "id": "sds-q13",
    "prompt": "Quelle technique observe l’application en fonctionnement, de l’extérieur ?",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le DAST"
      },
      {
        "id": "b",
        "text": "Le SAST"
      },
      {
        "id": "c",
        "text": "La revue d’architecture"
      },
      {
        "id": "d",
        "text": "La SCA"
      }
    ]
  },
  {
    "id": "sds-q14",
    "prompt": "Quel est l’intérêt de l’IAST ?",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Remplacer entièrement le modèle de menaces"
      },
      {
        "id": "b",
        "text": "Rendre l’instrumentation totalement inutile"
      },
      {
        "id": "c",
        "text": "Relier requête et code, peu de faux positifs"
      },
      {
        "id": "d",
        "text": "Éviter tout test automatique du produit"
      }
    ]
  },
  {
    "id": "sds-q15",
    "prompt": "Sur quoi une bonne porte de sécurité se fonde-t-elle ?",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’humeur de l’équipe ce jour précis"
      },
      {
        "id": "b",
        "text": "Le nombre brut d’alertes générées par les outils"
      },
      {
        "id": "c",
        "text": "La longueur du message de commit rédigé"
      },
      {
        "id": "d",
        "text": "Le risque exploitable du changement"
      }
    ]
  },
  {
    "id": "sds-q16",
    "prompt": "Que doit comporter une exception accordée ?",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucune justification écrite du tout"
      },
      {
        "id": "b",
        "text": "Propriétaire, compensations, expiration"
      },
      {
        "id": "c",
        "text": "Un accord oral sans aucune date"
      },
      {
        "id": "d",
        "text": "Une validité permanente par défaut"
      }
    ]
  },
  {
    "id": "sds-q17",
    "prompt": "Quel indicateur mesure mieux la réduction du risque que le nombre d’alertes ?",
    "skills": [
      "sd-mesures"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nombre de pages de rapport remises"
      },
      {
        "id": "b",
        "text": "Le délai de correction par criticité"
      },
      {
        "id": "c",
        "text": "Le nombre d’outils installés dans l’entreprise"
      },
      {
        "id": "d",
        "text": "La durée des réunions de suivi organisées"
      }
    ]
  },
  {
    "id": "sds-q18",
    "prompt": "Un flux interne entre deux services n’exige aucune authentification. Quel contrôle le détecte le mieux ?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La revue du modèle de menaces"
      },
      {
        "id": "b",
        "text": "Une analyse de couleur du site"
      },
      {
        "id": "c",
        "text": "Une recherche de secrets dans le dépôt"
      },
      {
        "id": "d",
        "text": "Un test de charge du service"
      }
    ]
  },
  {
    "id": "sds-q19",
    "prompt": "Un utilisateur change l’identifiant d’un document dans l’URL et lit le fichier d’un autre locataire. Quelles catégories STRIDE ?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Répudiation et déni de service du site"
      },
      {
        "id": "b",
        "text": "Uniquement un déni de service massif"
      },
      {
        "id": "c",
        "text": "Uniquement une usurpation d’identité"
      },
      {
        "id": "d",
        "text": "Élévation de privilèges et divulgation"
      }
    ]
  },
  {
    "id": "sds-q20",
    "prompt": "Pourquoi un changement touchant l’authentification exige-t-il une porte renforcée ?",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Parce que les outils ne s’y appliquent jamais"
      },
      {
        "id": "b",
        "text": "Parce que les changements sensibles n’existent pas"
      },
      {
        "id": "c",
        "text": "Son risque dépasse celui d’une documentation"
      },
      {
        "id": "d",
        "text": "Parce que toute porte est identique à une autre"
      }
    ]
  },
  {
    "id": "sds-q21",
    "prompt": "Quel indicateur doit tendre vers zéro dans un programme sain ?",
    "skills": [
      "sd-mesures"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nombre de référents sécurité formés"
      },
      {
        "id": "b",
        "text": "La couverture des tests automatiques"
      },
      {
        "id": "c",
        "text": "Le nombre de services avec un modèle à jour"
      },
      {
        "id": "d",
        "text": "La part des exceptions échues non revues"
      }
    ]
  },
  {
    "id": "sds-q22",
    "prompt": "Pourquoi relier les tests de sécurité au backlog de l’équipe ?",
    "skills": [
      "sd-exigences"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour que chaque menace traitée soit suivie jusqu’à la preuve"
      },
      {
        "id": "b",
        "text": "Pour éviter de documenter les exigences"
      },
      {
        "id": "c",
        "text": "Pour supprimer définitivement le besoin de toute revue de code"
      },
      {
        "id": "d",
        "text": "Pour retarder les livraisons à volonté"
      }
    ]
  },
  {
    "id": "sds-q23",
    "prompt": "Quelles activités relèvent de la phase de vérification ?",
    "skills": [
      "sd-cycle"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Analyse dynamique ou interactive"
      },
      {
        "id": "b",
        "text": "Tests de sécurité automatiques"
      },
      {
        "id": "c",
        "text": "Tests d’intrusion ciblés"
      },
      {
        "id": "d",
        "text": "Rédaction de la politique tarifaire"
      }
    ]
  },
  {
    "id": "sds-q24",
    "prompt": "Quels éléments figurent dans un schéma de flux ?",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Magasins de données et flux"
      },
      {
        "id": "b",
        "text": "Entités externes et processus"
      },
      {
        "id": "c",
        "text": "Frontières de confiance"
      },
      {
        "id": "d",
        "text": "Le catalogue des fournitures de bureau"
      }
    ]
  },
  {
    "id": "sds-q25",
    "prompt": "Quelles réponses conviennent à une menace d’altération ?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Faire confiance aux paramètres du client"
      },
      {
        "id": "b",
        "text": "Validation côté serveur"
      },
      {
        "id": "c",
        "text": "Signatures ou contrôle d’intégrité"
      },
      {
        "id": "d",
        "text": "Chiffrement de bout en bout"
      }
    ]
  },
  {
    "id": "sds-q26",
    "prompt": "Quels défauts un outil d’analyse trouve-t-il bien ?",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Une bibliothèque vulnérable"
      },
      {
        "id": "b",
        "text": "Un défaut de conception sans erreur de code"
      },
      {
        "id": "c",
        "text": "Une concaténation SQL dans le code"
      },
      {
        "id": "d",
        "text": "Une clé commitée par erreur"
      }
    ]
  },
  {
    "id": "sds-q27",
    "prompt": "Quelles pratiques animent un programme de sécurité applicative ?",
    "skills": [
      "sd-mesures"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Compter uniquement les alertes générées"
      },
      {
        "id": "b",
        "text": "Retour d’expérience après chaque incident"
      },
      {
        "id": "c",
        "text": "Référents sécurité dans les équipes"
      },
      {
        "id": "d",
        "text": "Éviter toute formation des équipes"
      }
    ]
  },
  {
    "id": "sds-q28",
    "prompt": "La modélisation des menaces se fait uniquement après la mise en production.",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "sds-q29",
    "prompt": "Un outil d’analyse statique trouve tous les défauts de conception d’un service.",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "sds-q30",
    "prompt": "Une exception sans date d’expiration est un risque de décision non assumée.",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "sds-q31",
    "prompt": "Chaque menace traitée devrait produire une exigence ou un test.",
    "skills": [
      "sd-exigences"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "sds-q32",
    "prompt": "STRIDE aide à ne pas se limiter aux menaces auxquelles on pense spontanément.",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "sds-q33",
    "prompt": "Le nombre brut d’alertes est le meilleur indicateur de réduction du risque.",
    "skills": [
      "sd-mesures"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "sds-q34",
    "prompt": "Un flux interne peut être supposé sûr et dispensé d’examen dans le modèle.",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "sds-q35",
    "prompt": "Quel sigle mnémotechnique désigne six catégories de menaces ? (six lettres)",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "six lettres"
  },
  {
    "id": "sds-q36",
    "prompt": "Quel sigle désigne l’analyse du code source sans exécution ? (quatre lettres)",
    "skills": [
      "sd-outils"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "quatre lettres"
  },
  {
    "id": "sds-q37",
    "prompt": "Comment appelle-t-on la limite où le niveau de confiance change ? (trois mots)",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "trois mots"
  },
  {
    "id": "sds-q38",
    "prompt": "Comment appelle-t-on un point du pipeline qui autorise ou bloque la livraison ? (deux mots)",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "deux mots"
  },
  {
    "id": "sds-q39",
    "prompt": "Une équipe conçoit un service de réservation avec paiement externe. Décrivez comment vous conduiriez la modélisation des menaces.",
    "skills": [
      "sd-modele"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "sds-q40",
    "prompt": "Les équipes contournent une porte qui bloque au-delà de dix alertes. Que proposez-vous ?",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "sds-q41",
    "prompt": "Quelle menace STRIDE est visée ?",
    "skills": [
      "sd-stride"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "Utilisateur -> API : « virement effectué »\nAucune trace de qui l’a demandé"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’élévation de privilège"
      },
      {
        "id": "b",
        "text": "La répudiation"
      },
      {
        "id": "c",
        "text": "Le déni de service"
      },
      {
        "id": "d",
        "text": "La divulgation d’information"
      }
    ]
  },
  {
    "id": "sds-q42",
    "prompt": "Ce seuil est réaliste pour démarrer demain.",
    "skills": [
      "sd-portes"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "Porte de qualité : bloquer sur toute alerte, 4 000 alertes héritées"
    },
    "type": "truefalse"
  }
];
