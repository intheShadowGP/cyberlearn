// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "cra-q1",
    "prompt": "Le Cyber Resilience Act vise principalement :",
    "skills": [
      "cr-champ"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les seuls services de messagerie électronique publics"
      },
      {
        "id": "b",
        "text": "Uniquement les hôpitaux et établissements de soins"
      },
      {
        "id": "c",
        "text": "Uniquement les banques et assurances de l’Union"
      },
      {
        "id": "d",
        "text": "Les produits comportant des éléments numériques"
      }
    ]
  },
  {
    "id": "cra-q2",
    "prompt": "Quel acteur porte l’essentiel des obligations du CRA ?",
    "skills": [
      "cr-champ"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le comptable de l’entreprise"
      },
      {
        "id": "b",
        "text": "Le fabricant du produit"
      },
      {
        "id": "c",
        "text": "L’acheteur final du produit"
      },
      {
        "id": "d",
        "text": "Le transporteur du colis livré"
      }
    ]
  },
  {
    "id": "cra-q3",
    "prompt": "À partir de quand les obligations de notification du CRA s’appliquent-elles ?",
    "skills": [
      "cr-calendrier"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Du 11 septembre 2026"
      },
      {
        "id": "b",
        "text": "Du 11 décembre 2027"
      },
      {
        "id": "c",
        "text": "Du 17 janvier 2025"
      },
      {
        "id": "d",
        "text": "Du 2 août 2025"
      }
    ]
  },
  {
    "id": "cra-q4",
    "prompt": "Quel est le délai de l’alerte précoce pour une vulnérabilité activement exploitée ?",
    "skills": [
      "cr-notif"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un an"
      },
      {
        "id": "b",
        "text": "72 heures"
      },
      {
        "id": "c",
        "text": "24 heures"
      },
      {
        "id": "d",
        "text": "Un mois"
      }
    ]
  },
  {
    "id": "cra-q5",
    "prompt": "Que signifie SBOM ?",
    "skills": [
      "cr-vulns"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Support technique ouvert 24 heures sur 24"
      },
      {
        "id": "b",
        "text": "Procédure budgétaire de fin d’année"
      },
      {
        "id": "c",
        "text": "Nomenclature logicielle des composants"
      },
      {
        "id": "d",
        "text": "Contrat commercial de licence du produit"
      }
    ]
  },
  {
    "id": "cra-q6",
    "prompt": "Un logiciel libre développé par des bénévoles, hors activité commerciale, est :",
    "skills": [
      "cr-champ"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Interdit sur le marché de l’Union"
      },
      {
        "id": "b",
        "text": "Toujours soumis au marquage CE"
      },
      {
        "id": "c",
        "text": "Toujours un produit critique"
      },
      {
        "id": "d",
        "text": "En principe hors champ du règlement"
      }
    ]
  },
  {
    "id": "cra-q7",
    "prompt": "Une entreprise intègre un composant tiers dans son produit. Que peut-on dire ?",
    "skills": [
      "cr-champ"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Seul l’utilisateur final doit vérifier le composant"
      },
      {
        "id": "b",
        "text": "Elle reste responsable du produit final"
      },
      {
        "id": "c",
        "text": "Seul l’auteur du composant est tenu de se conformer"
      },
      {
        "id": "d",
        "text": "Elle est dégagée de toute responsabilité"
      }
    ]
  },
  {
    "id": "cra-q8",
    "prompt": "Quelle exigence concerne la configuration initiale d’un produit ?",
    "skills": [
      "cr-exigences"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une configuration sécurisée par défaut"
      },
      {
        "id": "b",
        "text": "Un mot de passe identique pour tous les produits"
      },
      {
        "id": "c",
        "text": "Une désactivation des mises à jour automatiques"
      },
      {
        "id": "d",
        "text": "Des services inutiles activés pour plus de confort"
      }
    ]
  },
  {
    "id": "cra-q9",
    "prompt": "Quel principe vise à réduire les risques ?",
    "skills": [
      "cr-exigences"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Conserver toutes les données sans limite de durée"
      },
      {
        "id": "b",
        "text": "Limiter la surface d’attaque exposée"
      },
      {
        "id": "c",
        "text": "Ouvrir tous les ports réseau par défaut"
      },
      {
        "id": "d",
        "text": "Désactiver la journalisation de sécurité du produit"
      }
    ]
  },
  {
    "id": "cra-q10",
    "prompt": "À quoi sert une politique de divulgation coordonnée ?",
    "skills": [
      "cr-vulns"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Cacher les vulnérabilités aux utilisateurs concernés"
      },
      {
        "id": "b",
        "text": "Publier le code source de tous les produits"
      },
      {
        "id": "c",
        "text": "Interdire aux chercheurs de signaler des failles"
      },
      {
        "id": "d",
        "text": "Recevoir et traiter les signalements de vulnérabilités"
      }
    ]
  },
  {
    "id": "cra-q11",
    "prompt": "Que doit faire un fabricant pour les correctifs de sécurité pendant la période de support ?",
    "skills": [
      "cr-vulns"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les fournir gratuitement et séparément"
      },
      {
        "id": "b",
        "text": "Les réserver à quelques clients choisis par la direction"
      },
      {
        "id": "c",
        "text": "Les faire payer cher aux utilisateurs concernés"
      },
      {
        "id": "d",
        "text": "Les remettre à la prochaine version majeure du produit"
      }
    ]
  },
  {
    "id": "cra-q12",
    "prompt": "Que faut-il notifier selon l’article 14 ?",
    "skills": [
      "cr-notif"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Toute question posée par un client au support technique"
      },
      {
        "id": "b",
        "text": "Chaque nouvelle version de la documentation du produit"
      },
      {
        "id": "c",
        "text": "Les vulnérabilités exploitées et incidents graves"
      },
      {
        "id": "d",
        "text": "Les changements de couleur de l’interface utilisateur"
      }
    ]
  },
  {
    "id": "cra-q13",
    "prompt": "À qui le fabricant adresse-t-il ses notifications ?",
    "skills": [
      "cr-notif"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À son CSIRT désigné et à l’ENISA"
      },
      {
        "id": "b",
        "text": "À ses concurrents directs sur le marché"
      },
      {
        "id": "c",
        "text": "Uniquement à la presse spécialisée"
      },
      {
        "id": "d",
        "text": "À l’agence de notation de l’entreprise"
      }
    ]
  },
  {
    "id": "cra-q14",
    "prompt": "Comment se prouve la conformité d’un produit au CRA ?",
    "skills": [
      "cr-conformite"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un courriel envoyé aux revendeurs du produit"
      },
      {
        "id": "b",
        "text": "Un logo choisi librement par le service marketing"
      },
      {
        "id": "c",
        "text": "Le marquage CE et la déclaration de conformité"
      },
      {
        "id": "d",
        "text": "Une simple déclaration orale du fabricant au client"
      }
    ]
  },
  {
    "id": "cra-q15",
    "prompt": "Quelle est la base de toute exigence applicable à un produit ?",
    "skills": [
      "cr-conformite"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La couleur du boîtier de l’appareil"
      },
      {
        "id": "b",
        "text": "L’évaluation des risques de cybersécurité"
      },
      {
        "id": "c",
        "text": "Le nombre de salariés du distributeur"
      },
      {
        "id": "d",
        "text": "Le prix de vente du produit au détail"
      }
    ]
  },
  {
    "id": "cra-q16",
    "prompt": "Un incident sur une caméra connectée expose des flux vidéo de particuliers. Quelle approche est correcte ?",
    "skills": [
      "cr-notif"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Notifier uniquement aux revendeurs du produit concerné"
      },
      {
        "id": "b",
        "text": "Ne rien notifier avant la sortie du correctif"
      },
      {
        "id": "c",
        "text": "Ne faire que la notification CRA et ignorer tout le reste"
      },
      {
        "id": "d",
        "text": "Évaluer CRA, RGPD et NIS2 en parallèle"
      }
    ]
  },
  {
    "id": "cra-q17",
    "prompt": "Pourquoi la capacité de notification doit-elle exister avant 2027 ?",
    "skills": [
      "cr-calendrier"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Seuls les importateurs ont l’obligation de notifier"
      },
      {
        "id": "b",
        "text": "Elle est applicable dès septembre 2026"
      },
      {
        "id": "c",
        "text": "La notification est facultative selon le fabricant"
      },
      {
        "id": "d",
        "text": "Le règlement n’exige rien avant l’année 2030"
      }
    ]
  },
  {
    "id": "cra-q18",
    "prompt": "Quel avantage une SBOM à jour apporte-t-elle lors d’une alerte ?",
    "skills": [
      "cr-vulns"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Remplacer toute analyse d’exploitabilité de la faille"
      },
      {
        "id": "b",
        "text": "Dispenser le fabricant de publier des correctifs"
      },
      {
        "id": "c",
        "text": "Repérer vite les produits touchés"
      },
      {
        "id": "d",
        "text": "Supprimer les vulnérabilités des composants utilisés"
      }
    ]
  },
  {
    "id": "cra-q19",
    "prompt": "Quelle approche s’applique à la plupart des produits « par défaut » ?",
    "skills": [
      "cr-conformite"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une évaluation interne par le fabricant"
      },
      {
        "id": "b",
        "text": "Un contrôle préalable de chaque exemplaire"
      },
      {
        "id": "c",
        "text": "Une interdiction de mise sur le marché"
      },
      {
        "id": "d",
        "text": "Une certification publique imposée à tous"
      }
    ]
  },
  {
    "id": "cra-q20",
    "prompt": "Pourquoi la directive (UE) 2024/2853 intéresse-t-elle un éditeur de logiciels ?",
    "skills": [
      "cr-lien"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle interdit la vente de logiciels dans l’Union"
      },
      {
        "id": "b",
        "text": "Elle ne concerne que les voitures électriques neuves"
      },
      {
        "id": "c",
        "text": "Elle supprime toute responsabilité du fabricant"
      },
      {
        "id": "d",
        "text": "Il y est un produit engageant la responsabilité"
      }
    ]
  },
  {
    "id": "cra-q21",
    "prompt": "Comment le CRA se distingue-t-il de NIS2 ?",
    "skills": [
      "cr-lien"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le CRA vise les entités, NIS2 vise les produits"
      },
      {
        "id": "b",
        "text": "Le CRA vise les produits, NIS2 vise les entités"
      },
      {
        "id": "c",
        "text": "Les deux textes sont strictement identiques"
      },
      {
        "id": "d",
        "text": "Le CRA n’a aucun lien avec la cybersécurité"
      }
    ]
  },
  {
    "id": "cra-q22",
    "prompt": "Pourquoi l’évaluation des risques doit-elle précéder la rédaction de la documentation technique ?",
    "skills": [
      "cr-conformite"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle dispense de tester le produit livré"
      },
      {
        "id": "b",
        "text": "Elle remplace la déclaration UE de conformité"
      },
      {
        "id": "c",
        "text": "Elle permet de choisir librement la couleur du marquage"
      },
      {
        "id": "d",
        "text": "Elle fixe les exigences applicables et leur justification"
      }
    ]
  },
  {
    "id": "cra-q23",
    "prompt": "Quelles pratiques correspondent aux exigences essentielles ?",
    "skills": [
      "cr-exigences"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Contrôle d’accès"
      },
      {
        "id": "b",
        "text": "Mises à jour de sécurité"
      },
      {
        "id": "c",
        "text": "Mot de passe unique identique pour tous"
      },
      {
        "id": "d",
        "text": "Configuration sécurisée par défaut"
      }
    ]
  },
  {
    "id": "cra-q24",
    "prompt": "Quels sont des rôles définis par le CRA ?",
    "skills": [
      "cr-champ"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Importateur"
      },
      {
        "id": "b",
        "text": "Distributeur"
      },
      {
        "id": "c",
        "text": "Fabricant"
      },
      {
        "id": "d",
        "text": "Gestionnaire de cantine"
      }
    ]
  },
  {
    "id": "cra-q25",
    "prompt": "Quelles actions relèvent de la gestion des vulnérabilités ?",
    "skills": [
      "cr-vulns"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Publier une politique de divulgation coordonnée"
      },
      {
        "id": "b",
        "text": "Tester régulièrement le produit"
      },
      {
        "id": "c",
        "text": "Tenir une SBOM à jour"
      },
      {
        "id": "d",
        "text": "Ignorer les signalements de chercheurs"
      }
    ]
  },
  {
    "id": "cra-q26",
    "prompt": "Quels éléments figurent dans la chaîne de notification ?",
    "skills": [
      "cr-notif"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Alerte précoce sous 24 heures"
      },
      {
        "id": "b",
        "text": "Communiqué publicitaire obligatoire"
      },
      {
        "id": "c",
        "text": "Notification détaillée sous 72 heures"
      },
      {
        "id": "d",
        "text": "Rapport final"
      }
    ]
  },
  {
    "id": "cra-q27",
    "prompt": "Quels textes peuvent s’appliquer en parallèle au CRA pour un produit connecté ?",
    "skills": [
      "cr-lien"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Le RGPD"
      },
      {
        "id": "b",
        "text": "Le règlement sur les engrais agricoles"
      },
      {
        "id": "c",
        "text": "NIS2 pour une entité concernée"
      },
      {
        "id": "d",
        "text": "Une loi sans rapport avec les produits"
      }
    ]
  },
  {
    "id": "cra-q28",
    "prompt": "Le Cyber Resilience Act est un règlement directement applicable.",
    "skills": [
      "cr-champ"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "cra-q29",
    "prompt": "Toutes les obligations du CRA s’appliquent uniquement à partir de 2027.",
    "skills": [
      "cr-calendrier"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "cra-q30",
    "prompt": "Une SBOM doit être lisible par machine.",
    "skills": [
      "cr-vulns"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "cra-q31",
    "prompt": "Les délais de notification courent aussi pendant le week-end.",
    "skills": [
      "cr-notif"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "cra-q32",
    "prompt": "Le marquage CE peut être apposé avant l’évaluation de la conformité.",
    "skills": [
      "cr-conformite"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "cra-q33",
    "prompt": "Le respect du CRA dispense d’appliquer le RGPD aux données traitées par le produit.",
    "skills": [
      "cr-lien"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "cra-q34",
    "prompt": "Un fabricant qui intègre un composant tiers est dégagé de responsabilité pour ce composant.",
    "skills": [
      "cr-champ"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "cra-q35",
    "prompt": "Quel est le numéro du Cyber Resilience Act ? (année/numéro)",
    "skills": [
      "cr-champ"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "année/numéro"
  },
  {
    "id": "cra-q36",
    "prompt": "Combien d’heures pour l’alerte précoce ? (nombre)",
    "skills": [
      "cr-notif"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "nombre"
  },
  {
    "id": "cra-q37",
    "prompt": "Quel sigle désigne la nomenclature logicielle ? (quatre lettres)",
    "skills": [
      "cr-vulns"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "quatre lettres"
  },
  {
    "id": "cra-q38",
    "prompt": "Quelle est la date d’application de l’essentiel des obligations du CRA ? (jour mois année)",
    "skills": [
      "cr-calendrier"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "jour mois année"
  },
  {
    "id": "cra-q39",
    "prompt": "Vous apprenez un vendredi à 17 h qu’une faille du firmware de votre produit est activement exploitée. Décrivez votre réponse réglementaire et technique.",
    "skills": [
      "cr-notif"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "cra-q40",
    "prompt": "Un éditeur veut se préparer au CRA. Quels processus de gestion des vulnérabilités met-il en place ?",
    "skills": [
      "cr-vulns"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "cra-q41",
    "prompt": "Que demande le CRA en premier ?",
    "skills": [
      "cr-notif"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Fabricant : une vulnérabilité de son routeur\nest activement exploitée (après septembre 2026)"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un rapport unique au bout d’une année"
      },
      {
        "id": "b",
        "text": "Une annonce publicitaire dans la presse"
      },
      {
        "id": "c",
        "text": "Une alerte précoce sous 24 heures"
      },
      {
        "id": "d",
        "text": "Rien tant qu’aucun correctif n’existe"
      }
    ]
  },
  {
    "id": "cra-q42",
    "prompt": "Ce réglage par défaut est conforme à une conception sécurisée.",
    "skills": [
      "cr-exigences"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "Produit vendu avec le mot de passe « 0000 » identique partout"
    },
    "type": "truefalse"
  }
];
