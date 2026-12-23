// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "nis-q1",
    "prompt": "NIS2 est-elle un règlement ou une directive ?",
    "skills": [
      "ni-cadre"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un règlement directement applicable partout"
      },
      {
        "id": "b",
        "text": "Une directive qui doit être transposée"
      },
      {
        "id": "c",
        "text": "Une simple recommandation de l’ANSSI"
      },
      {
        "id": "d",
        "text": "Une norme ISO volontaire et certifiable"
      }
    ]
  },
  {
    "id": "nis-q2",
    "prompt": "Quelle était la date limite de transposition de NIS2 ?",
    "skills": [
      "ni-cadre"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "17 octobre 2024"
      },
      {
        "id": "b",
        "text": "12 septembre 2025"
      },
      {
        "id": "c",
        "text": "1er janvier 2020"
      },
      {
        "id": "d",
        "text": "17 janvier 2025"
      }
    ]
  },
  {
    "id": "nis-q3",
    "prompt": "Quelle taille minimale d’entreprise est en règle générale concernée ?",
    "skills": [
      "ni-champ"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Toutes, même les micro-entreprises"
      },
      {
        "id": "b",
        "text": "Uniquement les administrations"
      },
      {
        "id": "c",
        "text": "Au moins moyenne"
      },
      {
        "id": "d",
        "text": "Seulement les très grandes"
      }
    ]
  },
  {
    "id": "nis-q4",
    "prompt": "Dans quel délai l’alerte précoce doit-elle être adressée ?",
    "skills": [
      "ni-notif"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Dans un mois complet"
      },
      {
        "id": "b",
        "text": "Dans les 72 heures suivantes"
      },
      {
        "id": "c",
        "text": "Dans une année entière"
      },
      {
        "id": "d",
        "text": "Dans les 24 heures"
      }
    ]
  },
  {
    "id": "nis-q5",
    "prompt": "Qui doit approuver les mesures de gestion des risques de cybersécurité ?",
    "skills": [
      "ni-gouv"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Uniquement le service informatique"
      },
      {
        "id": "b",
        "text": "Les clients de l’entité"
      },
      {
        "id": "c",
        "text": "Les organes de direction"
      },
      {
        "id": "d",
        "text": "Le prestataire de nettoyage"
      }
    ]
  },
  {
    "id": "nis-q6",
    "prompt": "Quelle distinction sépare une entité essentielle d’une entité importante ?",
    "skills": [
      "ni-champ"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le pays où l’entité a été immatriculée"
      },
      {
        "id": "b",
        "text": "La couleur du logo et le nom de domaine du site"
      },
      {
        "id": "c",
        "text": "Le nombre de serveurs installés dans l’entreprise"
      },
      {
        "id": "d",
        "text": "Le secteur et la taille, avec supervision différente"
      }
    ]
  },
  {
    "id": "nis-q7",
    "prompt": "Un fabricant de 180 salariés et de 60 millions d’euros de chiffre d’affaires, dans un secteur de l’annexe II, est en principe :",
    "skills": [
      "ni-champ"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une entité importante"
      },
      {
        "id": "b",
        "text": "Hors champ de la directive"
      },
      {
        "id": "c",
        "text": "Une entité essentielle"
      },
      {
        "id": "d",
        "text": "Un opérateur d’importance vitale"
      }
    ]
  },
  {
    "id": "nis-q8",
    "prompt": "Un secteur relève de l’annexe I. Que signifie ce classement ?",
    "skills": [
      "ni-champ"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il est exempté de toute obligation"
      },
      {
        "id": "b",
        "text": "Il est considéré comme hautement critique"
      },
      {
        "id": "c",
        "text": "Il relève uniquement du droit pénal"
      },
      {
        "id": "d",
        "text": "Il n’a pas besoin de notifier ses incidents"
      }
    ]
  },
  {
    "id": "nis-q9",
    "prompt": "Que doivent faire les dirigeants selon l’article 20 ?",
    "skills": [
      "ni-gouv"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Approuver, superviser et se former"
      },
      {
        "id": "b",
        "text": "Déléguer sans aucun suivi au prestataire"
      },
      {
        "id": "c",
        "text": "Se contenter de signer un contrat annuel"
      },
      {
        "id": "d",
        "text": "Attendre un incident pour s’intéresser au sujet"
      }
    ]
  },
  {
    "id": "nis-q10",
    "prompt": "Quelle approche l’article 21 retient-il pour les mesures de sécurité ?",
    "skills": [
      "ni-mesures"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une interdiction du chiffrement des données"
      },
      {
        "id": "b",
        "text": "Une liste fixe de produits à installer partout"
      },
      {
        "id": "c",
        "text": "Une obligation limitée à la sécurité physique"
      },
      {
        "id": "d",
        "text": "Une approche tous risques et proportionnée"
      }
    ]
  },
  {
    "id": "nis-q11",
    "prompt": "Quel domaine figure explicitement dans l’article 21 ?",
    "skills": [
      "ni-mesures"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’organisation des fêtes de fin d’année"
      },
      {
        "id": "b",
        "text": "La chaîne d’approvisionnement"
      },
      {
        "id": "c",
        "text": "La création de logos de marque pour le site"
      },
      {
        "id": "d",
        "text": "La stratégie de prix des produits vendus"
      }
    ]
  },
  {
    "id": "nis-q12",
    "prompt": "Quand une entité doit-elle remettre le rapport final d’un incident ?",
    "skills": [
      "ni-notif"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Dans l’heure suivant la détection de l’incident"
      },
      {
        "id": "b",
        "text": "Jamais, la notification initiale suffit largement"
      },
      {
        "id": "c",
        "text": "Un mois après la notification d’incident"
      },
      {
        "id": "d",
        "text": "Seulement si le public réclame un rapport"
      }
    ]
  },
  {
    "id": "nis-q13",
    "prompt": "Qu’est-ce qui caractérise un incident « important » ?",
    "skills": [
      "ni-notif"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Seulement les incidents médiatisés par la presse"
      },
      {
        "id": "b",
        "text": "Uniquement les pannes de courant dans les locaux"
      },
      {
        "id": "c",
        "text": "Une perturbation grave ou un dommage important"
      },
      {
        "id": "d",
        "text": "Toute alerte générée par un outil de supervision"
      }
    ]
  },
  {
    "id": "nis-q14",
    "prompt": "Quelle est la supervision prévue pour les entités importantes ?",
    "skills": [
      "ni-sanctions"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucune supervision n’est possible pour eux"
      },
      {
        "id": "b",
        "text": "Une supervision réservée aux clients de l’entité"
      },
      {
        "id": "c",
        "text": "Ex ante, avec contrôles systématiques sur place"
      },
      {
        "id": "d",
        "text": "Ex post, après des indices de manquement"
      }
    ]
  },
  {
    "id": "nis-q15",
    "prompt": "Quel plafond minimal d’amende la directive prévoit-elle pour les entités essentielles ?",
    "skills": [
      "ni-sanctions"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un plafond fixe de 1 000 euros pour toutes"
      },
      {
        "id": "b",
        "text": "Au moins 10 M€ ou 2 % du chiffre d’affaires"
      },
      {
        "id": "c",
        "text": "Aucun plafond minimal n’est prévu par le texte"
      },
      {
        "id": "d",
        "text": "Au moins 7 millions d’euros ou 1,4 % du chiffre d’affaires mondial"
      }
    ]
  },
  {
    "id": "nis-q16",
    "prompt": "Quelle précaution prendre en parlant du statut français de NIS2 ?",
    "skills": [
      "ni-france"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Vérifier la loi sur Légifrance et dater"
      },
      {
        "id": "b",
        "text": "Affirmer qu’elle ne s’appliquera jamais en France"
      },
      {
        "id": "c",
        "text": "Citer des sanctions nationales sans lire de texte"
      },
      {
        "id": "d",
        "text": "Affirmer qu’elle s’applique depuis octobre 2024"
      }
    ]
  },
  {
    "id": "nis-q17",
    "prompt": "Que peut-on dire d’une directive non transposée dans le droit français ?",
    "skills": [
      "ni-france"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle s’applique comme un règlement dès la publication"
      },
      {
        "id": "b",
        "text": "Elle n’a aucun intérêt pour les entreprises concernées"
      },
      {
        "id": "c",
        "text": "Elle est automatiquement abrogée après un délai"
      },
      {
        "id": "d",
        "text": "Elles ne sont pas, en principe, opposables directement"
      }
    ]
  },
  {
    "id": "nis-q18",
    "prompt": "Un incident touche des données personnelles et une entité NIS2. Quelle est la bonne approche ?",
    "skills": [
      "ni-notif"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ne rien notifier avant la fin de l’enquête interne"
      },
      {
        "id": "b",
        "text": "Ne faire que la notification NIS2 prévue ici"
      },
      {
        "id": "c",
        "text": "Évaluer NIS2, RGPD et obligations sectorielles"
      },
      {
        "id": "d",
        "text": "Ne faire que la notification RGPD à l’autorité"
      }
    ]
  },
  {
    "id": "nis-q19",
    "prompt": "Que faut-il vérifier quand une organisation détient un certificat ISO/IEC 27001 ?",
    "skills": [
      "ni-mesures"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Que le certificat date de plus de dix ans"
      },
      {
        "id": "b",
        "text": "Que chaque domaine de l’article 21 a des preuves"
      },
      {
        "id": "c",
        "text": "Rien : le certificat prouve la conformité à NIS2"
      },
      {
        "id": "d",
        "text": "Que le logo est visible sur le site internet"
      }
    ]
  },
  {
    "id": "nis-q20",
    "prompt": "Une entreprise de 20 salariés dans la chimie est-elle concernée en principe ?",
    "skills": [
      "ni-champ"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "En principe non, sauf cas du texte national"
      },
      {
        "id": "b",
        "text": "Non, car la chimie n’est jamais concernée par NIS2"
      },
      {
        "id": "c",
        "text": "Oui, toujours, quelle que soit sa taille réelle"
      },
      {
        "id": "d",
        "text": "Oui, mais seulement si elle est cotée en bourse"
      }
    ]
  },
  {
    "id": "nis-q21",
    "prompt": "Quelle preuve de gouvernance une autorité demandera-t-elle probablement ?",
    "skills": [
      "ni-gouv"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les photographies des bureaux de la direction"
      },
      {
        "id": "b",
        "text": "Comptes rendus de comité et validation de la politique"
      },
      {
        "id": "c",
        "text": "La liste des vacances de l’équipe informatique"
      },
      {
        "id": "d",
        "text": "Le menu de la cantine de l’entreprise concernée"
      }
    ]
  },
  {
    "id": "nis-q22",
    "prompt": "Pourquoi les plafonds de la directive ne donnent-ils pas l’amende réelle ?",
    "skills": [
      "ni-sanctions"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ils sont fixés chaque année par l’entité elle-même"
      },
      {
        "id": "b",
        "text": "Ils ne s’appliquent qu’aux entités étrangères"
      },
      {
        "id": "c",
        "text": "Ils sont remplacés par la décision du dirigeant"
      },
      {
        "id": "d",
        "text": "Les montants effectifs dépendent de la loi nationale"
      }
    ]
  },
  {
    "id": "nis-q23",
    "prompt": "Quels domaines figurent dans la liste minimale de l’article 21 ?",
    "skills": [
      "ni-mesures"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La continuité d’activité"
      },
      {
        "id": "b",
        "text": "La gestion des incidents"
      },
      {
        "id": "c",
        "text": "La cryptographie"
      },
      {
        "id": "d",
        "text": "La conception du site vitrine"
      }
    ]
  },
  {
    "id": "nis-q24",
    "prompt": "Quelles étapes prévoit la chaîne de notification ?",
    "skills": [
      "ni-notif"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "L’alerte précoce"
      },
      {
        "id": "b",
        "text": "Le rapport final"
      },
      {
        "id": "c",
        "text": "La notification d’incident"
      },
      {
        "id": "d",
        "text": "Un communiqué commercial obligatoire"
      }
    ]
  },
  {
    "id": "nis-q25",
    "prompt": "Quels secteurs figurent à l’annexe I ?",
    "skills": [
      "ni-champ"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Énergie"
      },
      {
        "id": "b",
        "text": "Santé"
      },
      {
        "id": "c",
        "text": "Fabrication de jouets"
      },
      {
        "id": "d",
        "text": "Infrastructures numériques"
      }
    ]
  },
  {
    "id": "nis-q26",
    "prompt": "Quelles actions relèvent de la responsabilité des dirigeants ?",
    "skills": [
      "ni-gouv"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Approuver les mesures"
      },
      {
        "id": "b",
        "text": "Superviser leur mise en œuvre"
      },
      {
        "id": "c",
        "text": "Suivre des formations"
      },
      {
        "id": "d",
        "text": "Cacher un incident aux autorités"
      }
    ]
  },
  {
    "id": "nis-q27",
    "prompt": "Quelles bonnes pratiques adopter avant la transposition ?",
    "skills": [
      "ni-france"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Cartographier le périmètre probable"
      },
      {
        "id": "b",
        "text": "Mesurer l’écart avec l’article 21"
      },
      {
        "id": "c",
        "text": "Ignorer le sujet jusqu’à la sanction"
      },
      {
        "id": "d",
        "text": "Supprimer les preuves existantes"
      }
    ]
  },
  {
    "id": "nis-q28",
    "prompt": "NIS2 s’applique directement aux organisations sans loi nationale.",
    "skills": [
      "ni-cadre"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "nis-q29",
    "prompt": "Le délai de 24 heures concerne l’alerte précoce.",
    "skills": [
      "ni-notif"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "nis-q30",
    "prompt": "Les entités essentielles et importantes sont supervisées de la même manière.",
    "skills": [
      "ni-sanctions"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "nis-q31",
    "prompt": "Les dirigeants peuvent être tenus responsables des manquements aux mesures de cybersécurité.",
    "skills": [
      "ni-gouv"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "nis-q32",
    "prompt": "Une certification ISO/IEC 27001 vaut conformité automatique à l’article 21.",
    "skills": [
      "ni-mesures"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "nis-q33",
    "prompt": "La promulgation de la loi française de transposition est confirmée au 6 décembre 2026.",
    "skills": [
      "ni-france"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "nis-q34",
    "prompt": "Un même incident peut déclencher des notifications NIS2 et RGPD aux délais et canaux distincts.",
    "skills": [
      "ni-notif"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "nis-q35",
    "prompt": "Comment appelle-t-on l’équipe d’un État qui reçoit les notifications d’incident ? (sigle)",
    "skills": [
      "ni-cadre"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "sigle"
  },
  {
    "id": "nis-q36",
    "prompt": "En combien d’heures doit-on adresser la notification d’incident après la prise de connaissance ? (nombre)",
    "skills": [
      "ni-notif"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "nombre"
  },
  {
    "id": "nis-q37",
    "prompt": "Quelle mesure d’authentification l’article 21 mentionne-t-il ? (sigle de trois lettres)",
    "skills": [
      "ni-mesures"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "sigle"
  },
  {
    "id": "nis-q38",
    "prompt": "Comment appelle-t-on les entités des secteurs hautement critiques de grande taille ? (un mot)",
    "skills": [
      "ni-champ"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "nis-q39",
    "prompt": "Un groupe industriel français a trois filiales : un fabricant de dispositifs médicaux de 300 salariés, un éditeur de 30 salariés et une société de services de maintenance informatique pour entreprises de 120 salariés. Comment analysez-vous leur situation face à NIS2 ?",
    "skills": [
      "ni-champ"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "nis-q40",
    "prompt": "Un incident de rançongiciel est détecté un vendredi soir, avec exfiltration de données de clients. Décrivez les notifications à envisager et la préparation nécessaire.",
    "skills": [
      "ni-notif"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "nis-q41",
    "prompt": "Quelle échéance vient en premier selon NIS2 ?",
    "skills": [
      "ni-notif"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Entité essentielle : incident important détecté lundi à 09:00"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucune, tant que le service fonctionne"
      },
      {
        "id": "b",
        "text": "Un rapport final dès le lundi après-midi"
      },
      {
        "id": "c",
        "text": "Une alerte précoce sous 24 heures"
      },
      {
        "id": "d",
        "text": "Une notification au bout de trois mois"
      }
    ]
  },
  {
    "id": "nis-q42",
    "prompt": "La direction doit s’impliquer, au-delà du seul service informatique.",
    "skills": [
      "ni-gouv"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "Direction : « la cybersécurité, c’est l’affaire de l’informatique »"
    },
    "type": "truefalse"
  }
];
