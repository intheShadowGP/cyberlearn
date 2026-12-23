// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "h-rep-q1",
    "prompt": "À qui s’adresse d’abord la synthèse d’un rapport ?",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aux décideurs qui arbitrent les priorités"
      },
      {
        "id": "b",
        "text": "Au développeur qui écrira lui-même le correctif"
      },
      {
        "id": "c",
        "text": "Aux clients finaux du site testé"
      },
      {
        "id": "d",
        "text": "Aux outils de balayage automatique"
      }
    ]
  },
  {
    "id": "h-rep-q2",
    "prompt": "L’absence de constat sur un système exclu du périmètre prouve qu’il est sûr.",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q3",
    "prompt": "Que doit préciser la partie périmètre et méthode ? (plusieurs réponses)",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les limites rencontrées"
      },
      {
        "id": "b",
        "text": "Le salaire du testeur"
      },
      {
        "id": "c",
        "text": "Les dates de l’intervention"
      },
      {
        "id": "d",
        "text": "La météo pendant le test"
      },
      {
        "id": "e",
        "text": "Les systèmes testés"
      }
    ]
  },
  {
    "id": "h-rep-q4",
    "prompt": "Que mettre dans les annexes ?",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les seules failles critiques trouvées"
      },
      {
        "id": "b",
        "text": "La conclusion principale destinée à la direction"
      },
      {
        "id": "c",
        "text": "Le contrat de travail des testeurs"
      },
      {
        "id": "d",
        "text": "Les détails volumineux et les actions à annuler"
      }
    ]
  },
  {
    "id": "h-rep-q5",
    "prompt": "Qu’est-ce qui autorise un test d’intrusion ?",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La curiosité sincère du testeur envers le site"
      },
      {
        "id": "b",
        "text": "Un accord écrit du propriétaire"
      },
      {
        "id": "c",
        "text": "Un score CVSS élevé"
      },
      {
        "id": "d",
        "text": "Le fait que le site soit public"
      }
    ]
  },
  {
    "id": "h-rep-q6",
    "prompt": "Qu’est-ce qui rend un constat vérifiable ?",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une note de gravité maximale"
      },
      {
        "id": "b",
        "text": "Le nom de l’outil employé seul"
      },
      {
        "id": "c",
        "text": "Des étapes de reproduction et une preuve"
      },
      {
        "id": "d",
        "text": "Un long rappel théorique sur la faille"
      }
    ]
  },
  {
    "id": "h-rep-q7",
    "prompt": "Une capture montre le mot de passe d’un vrai utilisateur. Que faire ?",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La masquer et signaler l’exposition"
      },
      {
        "id": "b",
        "text": "L’envoyer par courriel à l’équipe"
      },
      {
        "id": "c",
        "text": "La publier telle quelle pour convaincre la direction"
      },
      {
        "id": "d",
        "text": "L’utiliser pour d’autres essais"
      }
    ]
  },
  {
    "id": "h-rep-q8",
    "prompt": "Quels éléments figurent dans un constat complet ? (plusieurs réponses)",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "L’impact"
      },
      {
        "id": "b",
        "text": "Le prix des outils"
      },
      {
        "id": "c",
        "text": "La correction proposée"
      },
      {
        "id": "d",
        "text": "L’emplacement"
      },
      {
        "id": "e",
        "text": "La biographie du testeur"
      }
    ]
  },
  {
    "id": "h-rep-q9",
    "prompt": "Il suffit de coller la sortie d’un scanner pour établir un constat.",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q10",
    "prompt": "Combien de données extraire pour démontrer un accès indu à une base ?",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Tous les mots de passe"
      },
      {
        "id": "b",
        "text": "La totalité de la base avec toutes ses tables"
      },
      {
        "id": "c",
        "text": "Le minimum qui prouve l’accès"
      },
      {
        "id": "d",
        "text": "Les dossiers des dirigeants"
      }
    ]
  },
  {
    "id": "h-rep-q11",
    "prompt": "Comment appelle-t-on un résultat d’outil signalant une faille qui n’existe pas ? (deux mots)",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "h-rep-q12",
    "prompt": "Que mesure le score de base CVSS ?",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La compétence de l’équipe"
      },
      {
        "id": "b",
        "text": "Les propriétés intrinsèques de la faille"
      },
      {
        "id": "c",
        "text": "Le chiffre d’affaires que la faille menace"
      },
      {
        "id": "d",
        "text": "Le temps passé par le testeur"
      }
    ]
  },
  {
    "id": "h-rep-q13",
    "prompt": "Deux faiblesses modérées peuvent ensemble permettre un accès complet.",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q14",
    "prompt": "Deux failles ont le même score ; l’une est sur une page publique avec des données de santé, l’autre sur un outil interne sans donnée. Que faire ?",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les traiter dans l’ordre de découverte"
      },
      {
        "id": "b",
        "text": "Attendre que le score change"
      },
      {
        "id": "c",
        "text": "Traiter l’interne car elle est cachée"
      },
      {
        "id": "d",
        "text": "Prioriser la première et dire pourquoi"
      }
    ]
  },
  {
    "id": "h-rep-q15",
    "prompt": "Pendant le test, vous trouvez des traces d’un intrus réel. Que faire ?",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’ajouter discrètement à la fin du rapport"
      },
      {
        "id": "b",
        "text": "Poursuivre l’intrus vous-même"
      },
      {
        "id": "c",
        "text": "Effacer les traces par prudence"
      },
      {
        "id": "d",
        "text": "Prévenir aussitôt le contact convenu"
      }
    ]
  },
  {
    "id": "h-rep-q16",
    "prompt": "Sur quelle échelle s’exprime un score CVSS ?",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "De 0 à 10"
      },
      {
        "id": "b",
        "text": "De 1 à 5"
      },
      {
        "id": "c",
        "text": "De 0 à 100"
      },
      {
        "id": "d",
        "text": "De A à F"
      }
    ]
  },
  {
    "id": "h-rep-q17",
    "prompt": "Quel sigle désigne le système de notation des vulnérabilités maintenu par FIRST ?",
    "skills": [
      "h-rep-severity"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "h-rep-q18",
    "prompt": "Quelle recommandation est exploitable ?",
    "skills": [
      "h-rep-fix"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Faire plus attention à l’avenir"
      },
      {
        "id": "b",
        "text": "Acheter un produit de protection"
      },
      {
        "id": "c",
        "text": "Vérifier côté serveur le propriétaire de la facture"
      },
      {
        "id": "d",
        "text": "Renforcer globalement et durablement la sécurité du site"
      }
    ]
  },
  {
    "id": "h-rep-q19",
    "prompt": "La même faille d’autorisation apparaît sur dix pages. Que recommander ?",
    "skills": [
      "h-rep-fix"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La suppression des dix pages"
      },
      {
        "id": "b",
        "text": "Un contrôle commun traitant la cause"
      },
      {
        "id": "c",
        "text": "Masquer les liens dans le menu"
      },
      {
        "id": "d",
        "text": "Dix correctifs sans aucun lien entre eux"
      }
    ]
  },
  {
    "id": "h-rep-q20",
    "prompt": "La correction complète prendra un an. Que proposer ?",
    "skills": [
      "h-rep-fix"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Retirer le constat du rapport"
      },
      {
        "id": "b",
        "text": "Ne rien changer pendant toute cette année"
      },
      {
        "id": "c",
        "text": "Baisser le score pour patienter"
      },
      {
        "id": "d",
        "text": "Une mesure compensatoire dès maintenant"
      }
    ]
  },
  {
    "id": "h-rep-q21",
    "prompt": "Une bonne recommandation indique comment vérifier qu’elle a été appliquée.",
    "skills": [
      "h-rep-fix"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q22",
    "prompt": "Comment appelle-t-on la raison profonde d’une faille ? (deux mots)",
    "skills": [
      "h-rep-fix"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "h-rep-q23",
    "prompt": "Qu’est-ce qu’un contre-test ?",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une attaque contre le testeur"
      },
      {
        "id": "b",
        "text": "Une vérification après correction"
      },
      {
        "id": "c",
        "text": "Un second rapport identique au premier"
      },
      {
        "id": "d",
        "text": "Un test sans autorisation"
      }
    ]
  },
  {
    "id": "h-rep-q24",
    "prompt": "Un ticket marqué « terminé » prouve que la faille est corrigée.",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q25",
    "prompt": "Que faut-il pour accepter un risque proprement ?",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La suppression du constat du rapport"
      },
      {
        "id": "b",
        "text": "Un silence de quelques semaines"
      },
      {
        "id": "c",
        "text": "Un responsable, une raison et une date de réexamen"
      },
      {
        "id": "d",
        "text": "Un simple accord oral conclu entre deux développeurs"
      }
    ]
  },
  {
    "id": "h-rep-q26",
    "prompt": "Que doit porter chaque constat dans le suivi ? (plusieurs réponses)",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Un slogan commercial"
      },
      {
        "id": "b",
        "text": "La durée des essais"
      },
      {
        "id": "c",
        "text": "Une échéance"
      },
      {
        "id": "d",
        "text": "Un responsable"
      },
      {
        "id": "e",
        "text": "Un état d’avancement"
      }
    ]
  },
  {
    "id": "h-rep-q27",
    "prompt": "Le contre-test ne reproduit plus l’attaque exacte, mais une variante passe encore. Conclusion ?",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La faille reste ouverte"
      },
      {
        "id": "b",
        "text": "Le score doit passer à zéro"
      },
      {
        "id": "c",
        "text": "La faille est entièrement corrigée"
      },
      {
        "id": "d",
        "text": "Le rapport initial était faux"
      }
    ]
  },
  {
    "id": "h-rep-q28",
    "prompt": "Que faire des comptes de test créés pendant la mission ?",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les oublier dans l’application"
      },
      {
        "id": "b",
        "text": "Les conserver actifs pour la prochaine fois"
      },
      {
        "id": "c",
        "text": "Les lister et confirmer leur suppression"
      },
      {
        "id": "d",
        "text": "Les donner à un autre client"
      }
    ]
  },
  {
    "id": "h-rep-q29",
    "prompt": "Rédigez la structure d’un constat pour une page qui affiche les données d’un autre utilisateur, et justifiez la priorité.",
    "skills": [
      "h-rep-finding",
      "h-rep-severity"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "h-rep-q30",
    "prompt": "La direction refuse de corriger une faille importante faute de budget. Comment réagissez-vous ?",
    "skills": [
      "h-rep-fix",
      "h-rep-follow"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "h-rep-q31",
    "prompt": "Pourquoi protéger le rapport lui-même ?",
    "skills": [
      "h-rep-structure",
      "h-rep-finding"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il décrit comment exploiter les failles"
      },
      {
        "id": "b",
        "text": "Il chiffre les serveurs"
      },
      {
        "id": "c",
        "text": "Il remplace les sauvegardes"
      },
      {
        "id": "d",
        "text": "Il contient le code source complet du site"
      }
    ]
  },
  {
    "id": "h-rep-q32",
    "prompt": "Les délais de correction devraient être fixés avec l’organisation selon la priorité.",
    "skills": [
      "h-rep-severity",
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q33",
    "prompt": "Recommander « renforcer la sécurité » suffit si la faille est bien décrite.",
    "skills": [
      "h-rep-fix",
      "h-rep-structure"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q34",
    "prompt": "Quel titre de constat est le plus utile ?",
    "skills": [
      "h-rep-finding",
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Problème numéro sept de la liste des constats"
      },
      {
        "id": "b",
        "text": "Vulnérabilité détectée"
      },
      {
        "id": "c",
        "text": "Sécurité à revoir"
      },
      {
        "id": "d",
        "text": "Un client peut lire la facture d’un autre"
      }
    ]
  },
  {
    "id": "h-rep-q35",
    "prompt": "À quoi sert d’envoyer un brouillon à l’équipe technique ?",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Éviter d’organiser une restitution"
      },
      {
        "id": "b",
        "text": "Corriger les erreurs avant la version finale"
      },
      {
        "id": "c",
        "text": "Obtenir une autorisation de test"
      },
      {
        "id": "d",
        "text": "Faire retirer du rapport les constats trop gênants"
      }
    ]
  },
  {
    "id": "h-rep-q36",
    "prompt": "Quelle formulation convient à un constat ?",
    "skills": [
      "h-rep-finding",
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La vérification d’autorisation est absente"
      },
      {
        "id": "b",
        "text": "Cette erreur est impardonnable"
      },
      {
        "id": "c",
        "text": "Le développeur a mal fait son travail"
      },
      {
        "id": "d",
        "text": "L’équipe ne comprend rien au sujet"
      }
    ]
  },
  {
    "id": "h-rep-q37",
    "prompt": "Mentionner les protections qui ont résisté est inutile dans un rapport.",
    "skills": [
      "h-rep-structure"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q38",
    "prompt": "Comment terminer utilement une restitution ?",
    "skills": [
      "h-rep-structure",
      "h-rep-severity"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Par la lecture de toutes les annexes"
      },
      {
        "id": "b",
        "text": "Par un silence sur les priorités"
      },
      {
        "id": "c",
        "text": "Par des suites datées et attribuées"
      },
      {
        "id": "d",
        "text": "Par une démonstration encore plus spectaculaire"
      }
    ]
  },
  {
    "id": "h-rep-q39",
    "prompt": "Une faille critique est confirmée et le correctif demandera deux semaines. Que proposer à la restitution ?",
    "skills": [
      "h-rep-severity",
      "h-rep-fix"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Taire la faille jusqu’au correctif"
      },
      {
        "id": "b",
        "text": "Fermer la fonction touchée en attendant"
      },
      {
        "id": "c",
        "text": "Supprimer tout le site web"
      },
      {
        "id": "d",
        "text": "Attendre simplement le prochain audit annuel"
      }
    ]
  },
  {
    "id": "h-rep-q40",
    "prompt": "Une preuve datée aide à comprendre quand le comportement a été observé.",
    "skills": [
      "h-rep-finding"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-rep-q41",
    "prompt": "Quand réexaminer un risque accepté ?",
    "skills": [
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Jamais, car la décision prise est définitive"
      },
      {
        "id": "b",
        "text": "Seulement après une fuite de données"
      },
      {
        "id": "c",
        "text": "Quand le testeur change d’employeur"
      },
      {
        "id": "d",
        "text": "À la date prévue ou si le contexte change"
      }
    ]
  },
  {
    "id": "h-rep-q42",
    "prompt": "Comment savoir si les remédiations progressent sur plusieurs missions ?",
    "skills": [
      "h-rep-fix",
      "h-rep-follow"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Compter les pages des rapports"
      },
      {
        "id": "b",
        "text": "Suivre les constats qui reviennent"
      },
      {
        "id": "c",
        "text": "Mesurer la durée des réunions"
      },
      {
        "id": "d",
        "text": "Comparer les polices employées"
      }
    ]
  }
];
