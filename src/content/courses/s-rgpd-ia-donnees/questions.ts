// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "rgi-q1",
    "prompt": "Qu’est-ce qu’un projet d’IA au regard du RGPD ?",
    "skills": [
      "ri-carto"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un traitement unique et global à décrire"
      },
      {
        "id": "b",
        "text": "Un traitement exempté du règlement européen"
      },
      {
        "id": "c",
        "text": "Un simple fichier de configuration du serveur"
      },
      {
        "id": "d",
        "text": "Une chaîne de traitements distincts"
      }
    ]
  },
  {
    "id": "rgi-q2",
    "prompt": "À quelle phase les prompts saisis par les utilisateurs correspondent-ils ?",
    "skills": [
      "ri-carto"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À la fabrication du matériel"
      },
      {
        "id": "b",
        "text": "À l’inférence"
      },
      {
        "id": "c",
        "text": "À la rédaction de la licence"
      },
      {
        "id": "d",
        "text": "À la sauvegarde des serveurs de test"
      }
    ]
  },
  {
    "id": "rgi-q3",
    "prompt": "Qui est souvent sous-traitant pour l’inférence via une API ?",
    "skills": [
      "ri-roles"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le fournisseur du modèle"
      },
      {
        "id": "b",
        "text": "Le comptable de l’entreprise"
      },
      {
        "id": "c",
        "text": "L’utilisateur final de l’outil"
      },
      {
        "id": "d",
        "text": "Le livreur de matériel informatique"
      }
    ]
  },
  {
    "id": "rgi-q4",
    "prompt": "Que doit-on choisir avant de lancer un traitement d’entraînement ?",
    "skills": [
      "ri-base"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nombre de serveurs achetés cette année"
      },
      {
        "id": "b",
        "text": "La couleur de l’interface utilisateur"
      },
      {
        "id": "c",
        "text": "Une base légale et une finalité"
      },
      {
        "id": "d",
        "text": "Le nom définitif du produit commercial"
      }
    ]
  },
  {
    "id": "rgi-q5",
    "prompt": "L’AI Act est-il une base légale au sens du RGPD ?",
    "skills": [
      "ri-articulation"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Oui, pour tous les traitements d’IA"
      },
      {
        "id": "b",
        "text": "Oui, dès l’entrée en vigueur du règlement"
      },
      {
        "id": "c",
        "text": "Oui, seulement pour les petites entreprises"
      },
      {
        "id": "d",
        "text": "Non, il n’en constitue pas une"
      }
    ]
  },
  {
    "id": "rgi-q6",
    "prompt": "Pourquoi une donnée collectée pour exécuter un contrat n’est-elle pas librement utilisable pour entraîner un modèle ?",
    "skills": [
      "ri-carto"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Parce que les modèles refusent les données clients"
      },
      {
        "id": "b",
        "text": "Les finalités doivent être compatibles"
      },
      {
        "id": "c",
        "text": "Parce que l’entraînement est toujours illégal"
      },
      {
        "id": "d",
        "text": "Parce que le contrat interdit toute donnée"
      }
    ]
  },
  {
    "id": "rgi-q7",
    "prompt": "Un fournisseur réutilise les entrées de ses clients pour entraîner son modèle. Quel est son rôle pour cette finalité ?",
    "skills": [
      "ri-roles"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Tiers sans lien avec les données"
      },
      {
        "id": "b",
        "text": "Autorité de contrôle compétente"
      },
      {
        "id": "c",
        "text": "Responsable de traitement"
      },
      {
        "id": "d",
        "text": "Simple sous-traitant sans obligation"
      }
    ]
  },
  {
    "id": "rgi-q8",
    "prompt": "Deux organisations entraînent ensemble un modèle commun sur leurs données. Quelle qualification est plausible ?",
    "skills": [
      "ri-roles"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Responsables conjoints"
      },
      {
        "id": "b",
        "text": "Aucun responsable"
      },
      {
        "id": "c",
        "text": "Autorités conjointes de contrôle"
      },
      {
        "id": "d",
        "text": "Sous-traitants de l’une et l’autre"
      }
    ]
  },
  {
    "id": "rgi-q9",
    "prompt": "Que suppose le recours à l’intérêt légitime pour entraîner un modèle ?",
    "skills": [
      "ri-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucune justification particulière"
      },
      {
        "id": "b",
        "text": "Le consentement oral de chaque personne"
      },
      {
        "id": "c",
        "text": "Une autorisation préalable de l’éditeur"
      },
      {
        "id": "d",
        "text": "Une mise en balance documentée"
      }
    ]
  },
  {
    "id": "rgi-q10",
    "prompt": "Les données publiques sur Internet sont-elles libres de toute règle du RGPD ?",
    "skills": [
      "ri-base"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Oui, sauf pour les données des salariés"
      },
      {
        "id": "b",
        "text": "Oui, elles sont publiques donc libres de toute règle"
      },
      {
        "id": "c",
        "text": "Non : le RGPD s’applique toujours"
      },
      {
        "id": "d",
        "text": "Oui, si leur volume est important"
      }
    ]
  },
  {
    "id": "rgi-q11",
    "prompt": "Quelle mesure réduit le risque lié aux données dans les prompts ?",
    "skills": [
      "ri-prompts"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une sanction collective après chaque fuite"
      },
      {
        "id": "b",
        "text": "Une liste d’outils approuvés sous contrat"
      },
      {
        "id": "c",
        "text": "Une interdiction sans outil de remplacement"
      },
      {
        "id": "d",
        "text": "L’absence totale de règle d’usage"
      }
    ]
  },
  {
    "id": "rgi-q12",
    "prompt": "Que fait un filtrage avant envoi à un assistant externe ?",
    "skills": [
      "ri-prompts"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il masque les identifiants détectés"
      },
      {
        "id": "b",
        "text": "Il chiffre toute la conversation du modèle"
      },
      {
        "id": "c",
        "text": "Il supprime le besoin de contrat"
      },
      {
        "id": "d",
        "text": "Il remplace l’information des personnes"
      }
    ]
  },
  {
    "id": "rgi-q13",
    "prompt": "À quel moment réalise-t-on une AIPD pour un système d’IA à risque élevé ?",
    "skills": [
      "ri-aipd"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Avant son déploiement"
      },
      {
        "id": "b",
        "text": "Jamais, le système étant externe"
      },
      {
        "id": "c",
        "text": "Après la première plainte"
      },
      {
        "id": "d",
        "text": "Une fois par an uniquement"
      }
    ]
  },
  {
    "id": "rgi-q14",
    "prompt": "Quel risque propre à l’IA doit figurer dans une AIPD ?",
    "skills": [
      "ri-aipd"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La couleur du logo du modèle choisi"
      },
      {
        "id": "b",
        "text": "Le nom commercial du fournisseur retenu"
      },
      {
        "id": "c",
        "text": "La mémorisation et l’extraction"
      },
      {
        "id": "d",
        "text": "Le prix de la licence annuelle du service"
      }
    ]
  },
  {
    "id": "rgi-q15",
    "prompt": "Quel droit est le plus difficile à satisfaire pour une donnée « absorbée » par un modèle ?",
    "skills": [
      "ri-droits"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La réponse sous un mois"
      },
      {
        "id": "b",
        "text": "L’accès aux journaux"
      },
      {
        "id": "c",
        "text": "L’information initiale"
      },
      {
        "id": "d",
        "text": "L’effacement"
      }
    ]
  },
  {
    "id": "rgi-q16",
    "prompt": "Qu’interdit en principe l’article 22 ?",
    "skills": [
      "ri-droits"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Tout usage d’un outil d’IA dans l’entreprise"
      },
      {
        "id": "b",
        "text": "Les décisions exclusivement automatisées"
      },
      {
        "id": "c",
        "text": "Toute collecte de données par un service"
      },
      {
        "id": "d",
        "text": "Tout stockage de données dans l’Union"
      }
    ]
  },
  {
    "id": "rgi-q17",
    "prompt": "Qu’est-ce que les attaques d’extraction et d’inversion impliquent pour le RGPD ?",
    "skills": [
      "ri-articulation"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La fin de toute obligation de sécurité"
      },
      {
        "id": "b",
        "text": "Un transfert automatique hors de l’Union"
      },
      {
        "id": "c",
        "text": "Un risque de fuite relevant de l’article 32"
      },
      {
        "id": "d",
        "text": "Une dispense d’analyse d’impact préalable"
      }
    ]
  },
  {
    "id": "rgi-q18",
    "prompt": "Un recruteur valide 98 % des classements d’un outil sans examen. Quelle conséquence pour l’article 22 ?",
    "skills": [
      "ri-droits"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un article 22 qui devient sans objet"
      },
      {
        "id": "b",
        "text": "Une intervention de pure forme"
      },
      {
        "id": "c",
        "text": "Une décision parfaitement humaine et réelle"
      },
      {
        "id": "d",
        "text": "Un RGPD qui cesse alors de s’appliquer"
      }
    ]
  },
  {
    "id": "rgi-q19",
    "prompt": "Comment articuler l’AIPD du RGPD et l’analyse d’impact sur les droits fondamentaux de l’AI Act ?",
    "skills": [
      "ri-aipd"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un dossier unique, rubriques propres"
      },
      {
        "id": "b",
        "text": "Les rédiger sans jamais les relier entre elles"
      },
      {
        "id": "c",
        "text": "Attendre un incident avant de les lancer"
      },
      {
        "id": "d",
        "text": "Supprimer l’une des deux analyses du dossier"
      }
    ]
  },
  {
    "id": "rgi-q20",
    "prompt": "Pourquoi dater les conclusions sur l’AI Act dans un dossier RGPD et IA ?",
    "skills": [
      "ri-articulation"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Parce que les dates sont secrètes"
      },
      {
        "id": "b",
        "text": "Parce que seul le fournisseur les connaît"
      },
      {
        "id": "c",
        "text": "Parce que le RGPD n’a pas de date"
      },
      {
        "id": "d",
        "text": "Le calendrier a été modifié en 2026"
      }
    ]
  },
  {
    "id": "rgi-q21",
    "prompt": "Quelle solution à la mise en balance peut réduire l’impact d’un entraînement ?",
    "skills": [
      "ri-base"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’absence d’information des personnes"
      },
      {
        "id": "b",
        "text": "Des données synthétiques ou anonymisées"
      },
      {
        "id": "c",
        "text": "La conservation illimitée de toutes les données"
      },
      {
        "id": "d",
        "text": "La suppression du droit d’opposition"
      }
    ]
  },
  {
    "id": "rgi-q22",
    "prompt": "Pourquoi former les utilisateurs d’un assistant d’IA fait-il partie des preuves ?",
    "skills": [
      "ri-prompts"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle démontre que les règles d’usage sont connues"
      },
      {
        "id": "b",
        "text": "Elle supprime le besoin de filtrage"
      },
      {
        "id": "c",
        "text": "Elle remplace entièrement le contrat de sous-traitance"
      },
      {
        "id": "d",
        "text": "Elle dispense de tenir un registre"
      }
    ]
  },
  {
    "id": "rgi-q23",
    "prompt": "Quelles sont des phases d’un projet d’IA à décrire séparément ?",
    "skills": [
      "ri-carto"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "L’inférence et la journalisation"
      },
      {
        "id": "b",
        "text": "L’entraînement ou le réglage"
      },
      {
        "id": "c",
        "text": "La constitution du jeu de données"
      },
      {
        "id": "d",
        "text": "La fête de fin d’année de l’équipe"
      }
    ]
  },
  {
    "id": "rgi-q24",
    "prompt": "Quels éléments documente la mise en balance de l’intérêt légitime ?",
    "skills": [
      "ri-base"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Le chiffre d’affaires du fournisseur"
      },
      {
        "id": "b",
        "text": "L’impact sur les personnes"
      },
      {
        "id": "c",
        "text": "La nécessité et les alternatives écartées"
      },
      {
        "id": "d",
        "text": "L’intérêt poursuivi"
      }
    ]
  },
  {
    "id": "rgi-q25",
    "prompt": "Quelles règles composent une politique d’usage des assistants ?",
    "skills": [
      "ri-prompts"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Une durée de conservation limitée"
      },
      {
        "id": "b",
        "text": "Une liste d’outils approuvés"
      },
      {
        "id": "c",
        "text": "Le droit de tout coller sans limite"
      },
      {
        "id": "d",
        "text": "L’interdiction de données sensibles dans les outils non validés"
      }
    ]
  },
  {
    "id": "rgi-q26",
    "prompt": "Quelles garanties accompagnent une décision automatisée autorisée ?",
    "skills": [
      "ri-droits"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "L’interdiction de toute explication"
      },
      {
        "id": "b",
        "text": "La possibilité d’exprimer son point de vue"
      },
      {
        "id": "c",
        "text": "Une intervention humaine réelle"
      },
      {
        "id": "d",
        "text": "La possibilité de contester la décision"
      }
    ]
  },
  {
    "id": "rgi-q27",
    "prompt": "Quelles affirmations sur RGPD et AI Act sont exactes ?",
    "skills": [
      "ri-articulation"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Le respect de l’un dispense de l’autre"
      },
      {
        "id": "b",
        "text": "L’AI Act remplace l’AIPD du RGPD"
      },
      {
        "id": "c",
        "text": "Ils s’appliquent en parallèle"
      },
      {
        "id": "d",
        "text": "L’AI Act n’est pas une base légale"
      }
    ]
  },
  {
    "id": "rgi-q28",
    "prompt": "Une seule base légale peut couvrir toutes les phases d’un projet d’IA.",
    "skills": [
      "ri-carto"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rgi-q29",
    "prompt": "Coller des données clients dans un assistant externe est un traitement.",
    "skills": [
      "ri-prompts"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rgi-q30",
    "prompt": "Le fournisseur d’un modèle peut être sous-traitant pour l’inférence et responsable pour d’autres finalités.",
    "skills": [
      "ri-roles"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rgi-q31",
    "prompt": "Une validation humaine de pure forme permet toujours d’échapper à l’article 22.",
    "skills": [
      "ri-droits"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rgi-q32",
    "prompt": "L’intérêt légitime dispense de toute justification pour entraîner un modèle.",
    "skills": [
      "ri-base"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rgi-q33",
    "prompt": "L’AIPD d’un système d’IA se réalise avant son déploiement.",
    "skills": [
      "ri-aipd"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rgi-q34",
    "prompt": "Le respect de l’AI Act dispense d’appliquer le RGPD.",
    "skills": [
      "ri-articulation"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rgi-q35",
    "prompt": "Quel sigle français désigne l’analyse d’impact exigée avant un traitement d’IA à risque élevé ?",
    "skills": [
      "ri-aipd"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "sigle"
  },
  {
    "id": "rgi-q36",
    "prompt": "Quel article du RGPD encadre les décisions exclusivement automatisées ? (nombre)",
    "skills": [
      "ri-droits"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "nombre"
  },
  {
    "id": "rgi-q37",
    "prompt": "Comment appelle-t-on celui qui traite des données pour le compte d’un autre ? (un mot)",
    "skills": [
      "ri-roles"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "rgi-q38",
    "prompt": "Quel mot désigne la fuite d’informations mémorisées par un modèle ? (un mot, deux orthographes)",
    "skills": [
      "ri-articulation"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "rgi-q39",
    "prompt": "Une entreprise souhaite entraîner un modèle de classement sur des tickets clients collectés pour fournir un service. Quelle démarche RGPD recommandez-vous ?",
    "skills": [
      "ri-base"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "rgi-q40",
    "prompt": "Des salariés collent des courriels clients dans un assistant en ligne gratuit. Que mettez-vous en place ?",
    "skills": [
      "ri-prompts"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "rgi-q41",
    "prompt": "Quel problème RGPD pose ce prompt ?",
    "skills": [
      "ri-prompts"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "Prompt : « Rédige un avis sur Marie D.,\narrêt maladie depuis mars »"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il demande un avis et non une traduction"
      },
      {
        "id": "b",
        "text": "Il est rédigé dans un français trop court"
      },
      {
        "id": "c",
        "text": "Aucun, un prompt n’est jamais un traitement"
      },
      {
        "id": "d",
        "text": "Il transmet une donnée de santé nominative"
      }
    ]
  },
  {
    "id": "rgi-q42",
    "prompt": "Cette organisation respecte les droits liés aux décisions automatisées.",
    "skills": [
      "ri-droits"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Refus de crédit décidé par un modèle seul, sans recours"
    },
    "type": "truefalse"
  }
];
