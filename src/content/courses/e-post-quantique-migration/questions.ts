// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "pqm-q1",
    "prompt": "Quels mécanismes l’algorithme de Shor menace-t-il ?",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "RSA, Diffie-Hellman et courbes elliptiques"
      },
      {
        "id": "b",
        "text": "Les mots de passe affichés à l’écran"
      },
      {
        "id": "c",
        "text": "Les certificats imprimés sur papier"
      },
      {
        "id": "d",
        "text": "AES avec clé de 256 bits et SHA-3"
      }
    ]
  },
  {
    "id": "pqm-q2",
    "prompt": "Que fait l’algorithme de Grover au chiffrement symétrique ?",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il n’a aucun effet sur ce type de chiffrement"
      },
      {
        "id": "b",
        "text": "Il le casse en quelques secondes dans tous les cas"
      },
      {
        "id": "c",
        "text": "Il le rend totalement inviolable pour toujours"
      },
      {
        "id": "d",
        "text": "Il réduit environ de moitié le niveau de sécurité"
      }
    ]
  },
  {
    "id": "pqm-q3",
    "prompt": "Que signifie « récolter maintenant, déchiffrer plus tard » ?",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Récolter les mots de passe saisis sur un clavier partagé"
      },
      {
        "id": "b",
        "text": "Capter aujourd’hui des données chiffrées"
      },
      {
        "id": "c",
        "text": "Déchiffrer toutes les données avant leur transmission au partenaire"
      },
      {
        "id": "d",
        "text": "Supprimer des données dès qu’elles sont chiffrées sur le disque"
      }
    ]
  },
  {
    "id": "pqm-q4",
    "prompt": "Que désigne le sigle CBOM ?",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un protocole de chiffrement de bout en bout des courriels"
      },
      {
        "id": "b",
        "text": "Un type de carte à puce bancaire"
      },
      {
        "id": "c",
        "text": "Une nomenclature des composants cryptographiques"
      },
      {
        "id": "d",
        "text": "Un langage de programmation quantique"
      }
    ]
  },
  {
    "id": "pqm-q5",
    "prompt": "Quelle norme du NIST décrit ML-KEM ?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "FIPS 140-3 uniquement"
      },
      {
        "id": "b",
        "text": "FIPS 186-5 uniquement"
      },
      {
        "id": "c",
        "text": "FIPS 203"
      },
      {
        "id": "d",
        "text": "FIPS 197 uniquement"
      }
    ]
  },
  {
    "id": "pqm-q6",
    "prompt": "Quelle réponse compense l’effet de Grover sur AES ?",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Doubler le nombre de mots de passe"
      },
      {
        "id": "b",
        "text": "Supprimer tout chiffrement symétrique"
      },
      {
        "id": "c",
        "text": "Utiliser des clés de 40 bits"
      },
      {
        "id": "d",
        "text": "Utiliser des clés de 256 bits"
      }
    ]
  },
  {
    "id": "pqm-q7",
    "prompt": "Pourquoi l’incertitude sur la date de l’ordinateur quantique ne justifie-t-elle pas d’attendre ?",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Migration longue et données déjà captables"
      },
      {
        "id": "b",
        "text": "Parce que la cryptographie actuelle est déjà totalement inutilisable"
      },
      {
        "id": "c",
        "text": "Parce que l’ordinateur quantique existe déjà partout dans le monde"
      },
      {
        "id": "d",
        "text": "Parce que la date d’arrivée est toujours exactement connue"
      }
    ]
  },
  {
    "id": "pqm-q8",
    "prompt": "Comment découvrir la cryptographie utilisée dans les systèmes ?",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Attendre que les utilisateurs signalent eux-mêmes un souci"
      },
      {
        "id": "b",
        "text": "Code, certificats, trafic et configurations"
      },
      {
        "id": "c",
        "text": "Deviner à partir du nom de l’entreprise et de son logo"
      },
      {
        "id": "d",
        "text": "Consulter uniquement la brochure commerciale du fournisseur"
      }
    ]
  },
  {
    "id": "pqm-q9",
    "prompt": "Pourquoi l’inventaire est-il un processus plutôt qu’un projet unique ?",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Systèmes et fournisseurs évoluent sans cesse"
      },
      {
        "id": "b",
        "text": "Parce que la cryptographie ne change jamais au fil du temps"
      },
      {
        "id": "c",
        "text": "Parce que personne ne le lira jamais dans l’entreprise"
      },
      {
        "id": "d",
        "text": "Parce qu’un inventaire ne doit contenir absolument aucun détail"
      }
    ]
  },
  {
    "id": "pqm-q10",
    "prompt": "Quelle donnée migrer en priorité ?",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Celle qui perd toute sa valeur en une seule journée"
      },
      {
        "id": "b",
        "text": "Celle dont personne ne connaît le propriétaire dans l’équipe"
      },
      {
        "id": "c",
        "text": "Celle qui n’est jamais transmise ni stockée nulle part"
      },
      {
        "id": "d",
        "text": "Secret de vingt ans et trafic externe"
      }
    ]
  },
  {
    "id": "pqm-q11",
    "prompt": "Quel risque concerne surtout la confidentialité plutôt que l’authenticité ?",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La falsification d’une signature en temps réel"
      },
      {
        "id": "b",
        "text": "L’expiration d’un certificat"
      },
      {
        "id": "c",
        "text": "« Récolter maintenant, déchiffrer plus tard »"
      },
      {
        "id": "d",
        "text": "La perte d’un badge d’accès"
      }
    ]
  },
  {
    "id": "pqm-q12",
    "prompt": "Quel mécanisme normalisé concerne l’encapsulation de clé ?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "CRC32"
      },
      {
        "id": "b",
        "text": "ML-KEM"
      },
      {
        "id": "c",
        "text": "AES-GCM"
      },
      {
        "id": "d",
        "text": "SHA-256"
      }
    ]
  },
  {
    "id": "pqm-q13",
    "prompt": "Pourquoi des signatures post-quantiques à base de hachage à état exigent-elles de la rigueur ?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La réutilisation d’un état compromet la sécurité"
      },
      {
        "id": "b",
        "text": "Parce qu’elles n’utilisent aucune clé du tout"
      },
      {
        "id": "c",
        "text": "Parce qu’elles sont plus rapides que tout"
      },
      {
        "id": "d",
        "text": "Parce qu’elles sont interdites par le NIST"
      }
    ]
  },
  {
    "id": "pqm-q14",
    "prompt": "Quel inconvénient pratique présentent souvent les mécanismes post-quantiques ?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ils ne fonctionnent qu’avec des documents papier"
      },
      {
        "id": "b",
        "text": "Aucune clé n’est nécessaire dans ces mécanismes"
      },
      {
        "id": "c",
        "text": "Ils ne sont jamais standardisés par aucun organisme"
      },
      {
        "id": "d",
        "text": "Clés et signatures plus volumineuses"
      }
    ]
  },
  {
    "id": "pqm-q15",
    "prompt": "À quoi sert le mode hybride ?",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À réduire la taille des clés au minimum"
      },
      {
        "id": "b",
        "text": "La sécurité tient si l’un des deux algorithmes résiste"
      },
      {
        "id": "c",
        "text": "À éviter tout test avant le déploiement"
      },
      {
        "id": "d",
        "text": "À supprimer toute cryptographie classique d’un coup"
      }
    ]
  },
  {
    "id": "pqm-q16",
    "prompt": "Quel est un bon premier pas d’une migration ?",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une bascule de toute l’entreprise en une nuit"
      },
      {
        "id": "b",
        "text": "La suppression immédiate des anciens algorithmes"
      },
      {
        "id": "c",
        "text": "Un pilote sur un périmètre limité avec des mesures"
      },
      {
        "id": "d",
        "text": "Une implémentation maison sans relecture"
      }
    ]
  },
  {
    "id": "pqm-q17",
    "prompt": "Que faire d’un matériel figé qu’on ne peut pas mettre à jour ?",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’exposer davantage sur Internet pour faciliter l’accès"
      },
      {
        "id": "b",
        "text": "Documenter l’exception et planifier son remplacement"
      },
      {
        "id": "c",
        "text": "Le laisser sans aucune trace dans l’inventaire de l’entreprise"
      },
      {
        "id": "d",
        "text": "L’ignorer parce qu’il est vraiment difficile à traiter"
      }
    ]
  },
  {
    "id": "pqm-q18",
    "prompt": "Que permet la cryptoagilité ?",
    "skills": [
      "pq-agilite"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ne jamais changer d’algorithme"
      },
      {
        "id": "b",
        "text": "Écrire un algorithme propre à l’entreprise"
      },
      {
        "id": "c",
        "text": "Changer d’algorithme sans refonte lourde"
      },
      {
        "id": "d",
        "text": "Supprimer toute cryptographie du système"
      }
    ]
  },
  {
    "id": "pqm-q19",
    "prompt": "Archives médicales à conserver trente ans, stockées chez un tiers. Quelle priorité ?",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Très basse : les archives ne sont jamais lues"
      },
      {
        "id": "b",
        "text": "Nulle : le tiers s’en charge forcément"
      },
      {
        "id": "c",
        "text": "Identique à un certificat de quatre-vingt-dix jours"
      },
      {
        "id": "d",
        "text": "Très haute : longue durée et exposition à la récolte"
      }
    ]
  },
  {
    "id": "pqm-q20",
    "prompt": "Un plan prévoit une bascule non hybride en une nuit sans pilote. Que répondre ?",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pilote, hybride, vagues et retrait planifié"
      },
      {
        "id": "b",
        "text": "C’est parfait tel quel, le plan ne présente aucun risque"
      },
      {
        "id": "c",
        "text": "Ajouter seulement une réunion supplémentaire à l’agenda"
      },
      {
        "id": "d",
        "text": "Supprimer tous les tests pour gagner un peu de temps"
      }
    ]
  },
  {
    "id": "pqm-q21",
    "prompt": "Un code appelle RSA-2048 directement à cent endroits. Quelle conclusion ?",
    "skills": [
      "pq-agilite"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un point fort à préserver tel quel pour toujours"
      },
      {
        "id": "b",
        "text": "Une obligation légale de ne jamais le modifier"
      },
      {
        "id": "c",
        "text": "Une dette d’agilité à traiter"
      },
      {
        "id": "d",
        "text": "Un détail sans aucune incidence sur la migration future"
      }
    ]
  },
  {
    "id": "pqm-q22",
    "prompt": "Quelle précaution prendre avant de s’appuyer sur un calendrier officiel de transition ?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ne jamais consulter aucun organisme de référence"
      },
      {
        "id": "b",
        "text": "Le remplacer par une date inventée en interne"
      },
      {
        "id": "c",
        "text": "Le considérer comme définitif sans le relire jamais"
      },
      {
        "id": "d",
        "text": "Vérifier la version finale et la date du document à l’usage"
      }
    ]
  },
  {
    "id": "pqm-q23",
    "prompt": "Que contient un inventaire cryptographique ?",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La couleur des câbles réseau"
      },
      {
        "id": "b",
        "text": "Protocoles et algorithmes"
      },
      {
        "id": "c",
        "text": "Certificats et PKI"
      },
      {
        "id": "d",
        "text": "Bibliothèques et fournisseurs"
      }
    ]
  },
  {
    "id": "pqm-q24",
    "prompt": "Quels critères hiérarchisent la migration ?",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Préférence esthétique de l’équipe"
      },
      {
        "id": "b",
        "text": "Durée de vie du secret"
      },
      {
        "id": "c",
        "text": "Exposition des échanges"
      },
      {
        "id": "d",
        "text": "Difficulté de migration"
      }
    ]
  },
  {
    "id": "pqm-q25",
    "prompt": "Quels mécanismes ont été normalisés par le NIST en août 2024 ?",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "ML-DSA"
      },
      {
        "id": "b",
        "text": "SLH-DSA"
      },
      {
        "id": "c",
        "text": "ML-KEM"
      },
      {
        "id": "d",
        "text": "MD5 renforcé"
      }
    ]
  },
  {
    "id": "pqm-q26",
    "prompt": "Quelles étapes composent une migration prudente ?",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Supprimer toute surveillance"
      },
      {
        "id": "b",
        "text": "Expérimenter en pilote"
      },
      {
        "id": "c",
        "text": "Déployer en hybride par vagues"
      },
      {
        "id": "d",
        "text": "Prévoir un retour arrière"
      }
    ]
  },
  {
    "id": "pqm-q27",
    "prompt": "Quelles pratiques favorisent l’agilité cryptographique ?",
    "skills": [
      "pq-agilite"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Configurer les algorithmes sans recompiler"
      },
      {
        "id": "b",
        "text": "Coder les algorithmes en dur partout"
      },
      {
        "id": "c",
        "text": "Abstraire les appels cryptographiques"
      },
      {
        "id": "d",
        "text": "Durées de vie courtes des certificats"
      }
    ]
  },
  {
    "id": "pqm-q28",
    "prompt": "Un ordinateur quantique affaiblit AES-256 au point de le rendre inutilisable immédiatement.",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "pqm-q29",
    "prompt": "Les données devant rester confidentielles longtemps sont déjà exposées au risque de récolte.",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "pqm-q30",
    "prompt": "On peut migrer correctement la cryptographie sans savoir où elle est utilisée.",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "pqm-q31",
    "prompt": "Il est recommandé d’implémenter soi-même un mécanisme post-quantique pour gagner du temps.",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "pqm-q32",
    "prompt": "Le mode hybride combine un algorithme classique et un algorithme post-quantique.",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "pqm-q33",
    "prompt": "Le calendrier officiel de transition est figé et ne nécessite aucune relecture.",
    "skills": [
      "pq-agilite"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "pqm-q34",
    "prompt": "Une signature de firmware valable quinze ans impose d’anticiper la transition.",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "pqm-q35",
    "prompt": "Quel sigle désigne la nomenclature des composants cryptographiques ? (4 lettres)",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "4 lettres"
  },
  {
    "id": "pqm-q36",
    "prompt": "Quel algorithme quantique menace RSA et les courbes elliptiques ? (un mot)",
    "skills": [
      "pq-menace"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "pqm-q37",
    "prompt": "Quel mécanisme du NIST (FIPS 203) concerne l’encapsulation de clé ? (sigle)",
    "skills": [
      "pq-mecanismes"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "sigle"
  },
  {
    "id": "pqm-q38",
    "prompt": "Comment appelle-t-on la capacité à changer d’algorithme sans refonte ? (un mot)",
    "skills": [
      "pq-agilite"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "pqm-q39",
    "prompt": "Vous devez hiérarchiser quatre usages : archives médicales de trente ans chez un tiers, certificats TLS de 90 jours, firmware de capteurs signé pour quinze ans, messagerie interne éphémère. Proposez un ordre et des premières actions.",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "pqm-q40",
    "prompt": "Décrivez comment migrer un VPN d’entreprise transportant des données confidentielles quinze ans vers un échange de clés hybride.",
    "skills": [
      "pq-migration"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "pqm-q41",
    "prompt": "Quel système migrer en priorité ?",
    "skills": [
      "pq-prio"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "A : archives médicales, secret 30 ans, échange RSA\nB : jeton de session, valable 15 minutes"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les deux le même jour, sans la moindre exception"
      },
      {
        "id": "b",
        "text": "Le A, exposé à la collecte pour déchiffrer plus tard"
      },
      {
        "id": "c",
        "text": "Le B, car un jeton de session est toujours plus sensible"
      },
      {
        "id": "d",
        "text": "Aucun, tant qu’aucune machine quantique adaptée n’existe"
      }
    ]
  },
  {
    "id": "pqm-q42",
    "prompt": "Cet inventaire suffit à préparer la migration.",
    "skills": [
      "pq-inventaire"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "Inventaire : uniquement les certificats web"
    },
    "type": "truefalse"
  }
];
