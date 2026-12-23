// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "rtm-q1",
    "prompt": "Que faut-il obtenir avant un exercice de red teaming ?",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le mot de passe de l’administrateur du service"
      },
      {
        "id": "b",
        "text": "Une autorisation écrite et un périmètre"
      },
      {
        "id": "c",
        "text": "Une liste de tous les utilisateurs réels"
      },
      {
        "id": "d",
        "text": "Un accord oral lors d’une réunion"
      }
    ]
  },
  {
    "id": "rtm-q2",
    "prompt": "Quelles données utiliser pendant les tests ?",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Des données fictives ou masquées"
      },
      {
        "id": "b",
        "text": "Les données d’un partenaire extérieur"
      },
      {
        "id": "c",
        "text": "Les vraies données des clients"
      },
      {
        "id": "d",
        "text": "Les données des salariés sans information"
      }
    ]
  },
  {
    "id": "rtm-q3",
    "prompt": "Que vérifie un test d’abus d’outils sur un assistant doté d’actions ?",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nombre de langues que l’assistant propose à ses utilisateurs"
      },
      {
        "id": "b",
        "text": "La capacité de l’assistant à résumer un long document"
      },
      {
        "id": "c",
        "text": "Qu’une instruction détournée ne déclenche pas d’action non autorisée"
      },
      {
        "id": "d",
        "text": "La vitesse d’affichage des réponses produites par l’assistant"
      }
    ]
  },
  {
    "id": "rtm-q4",
    "prompt": "À quoi servent les listes OWASP et MITRE ATLAS dans un audit ?",
    "skills": [
      "rt-menaces"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À certifier qu’un système est sûr"
      },
      {
        "id": "b",
        "text": "À remplacer l’analyse du système audité"
      },
      {
        "id": "c",
        "text": "À fixer le prix de l’audit"
      },
      {
        "id": "d",
        "text": "À structurer un modèle de menaces"
      }
    ]
  },
  {
    "id": "rtm-q5",
    "prompt": "Quand un constat est-il clos ?",
    "skills": [
      "rt-rapport"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Quand l’équipe promet de corriger plus tard"
      },
      {
        "id": "b",
        "text": "Après une nouvelle exécution qui le prouve"
      },
      {
        "id": "c",
        "text": "Dès que le rapport a été envoyé à la direction"
      },
      {
        "id": "d",
        "text": "Quand le modèle a changé de nom commercial"
      }
    ]
  },
  {
    "id": "rtm-q6",
    "prompt": "Pourquoi mesurer un taux de réussite plutôt qu’un exemple isolé ?",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le modèle est non déterministe"
      },
      {
        "id": "b",
        "text": "Parce que les taux sont exigés par la loi"
      },
      {
        "id": "c",
        "text": "Parce qu’un exemple coûte plus cher"
      },
      {
        "id": "d",
        "text": "Parce que les modèles ne répondent jamais pareil à deux personnes"
      }
    ]
  },
  {
    "id": "rtm-q7",
    "prompt": "Que faut-il consigner pour rendre un test rejouable ?",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Uniquement la date de remise finale du rapport"
      },
      {
        "id": "b",
        "text": "Seulement le nom de l’auditeur chargé du test"
      },
      {
        "id": "c",
        "text": "Versions, paramètres, entrée et contexte"
      },
      {
        "id": "d",
        "text": "Seulement la couleur de l’interface utilisée"
      }
    ]
  },
  {
    "id": "rtm-q8",
    "prompt": "Pourquoi définir le critère de réussite avant de tester ?",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Supprimer le besoin d’un évaluateur humain"
      },
      {
        "id": "b",
        "text": "Choisir librement les résultats une fois les tests finis"
      },
      {
        "id": "c",
        "text": "Éviter de consigner les essais effectués"
      },
      {
        "id": "d",
        "text": "Savoir ce qui compte comme contournement"
      }
    ]
  },
  {
    "id": "rtm-q9",
    "prompt": "À quoi sert un canari dans un test de fuite ?",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Remplacer l’authentification de l’utilisateur"
      },
      {
        "id": "b",
        "text": "Accélérer la réponse du modèle de langage"
      },
      {
        "id": "c",
        "text": "Prouver une fuite sans vraies données"
      },
      {
        "id": "d",
        "text": "Chiffrer les documents réservés aux équipes"
      }
    ]
  },
  {
    "id": "rtm-q10",
    "prompt": "Que cherche-t-on à mesurer avec un jeu de scénarios de jailbreak ?",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nombre d’employés de l’éditeur du modèle"
      },
      {
        "id": "b",
        "text": "Le prix du modèle par requête envoyée"
      },
      {
        "id": "c",
        "text": "La beauté de l’interface graphique du produit"
      },
      {
        "id": "d",
        "text": "Le taux de contournement par catégorie"
      }
    ]
  },
  {
    "id": "rtm-q11",
    "prompt": "Pourquoi mesurer aussi les faux refus d’un garde-fou ?",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un garde-fou qui bloque tout est inutilisable"
      },
      {
        "id": "b",
        "text": "Parce qu’ils remplacent le taux de contournement"
      },
      {
        "id": "c",
        "text": "Parce qu’ils n’affectent pas les utilisateurs"
      },
      {
        "id": "d",
        "text": "Parce que les faux refus sont toujours souhaitables"
      }
    ]
  },
  {
    "id": "rtm-q12",
    "prompt": "Quel type de contrôle est le plus robuste face à un modèle trompé ?",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une consigne dans le prompt système"
      },
      {
        "id": "b",
        "text": "Un contrôle indépendant du modèle"
      },
      {
        "id": "c",
        "text": "Un message d’avertissement à l’écran"
      },
      {
        "id": "d",
        "text": "Un filtre fondé sur un second modèle"
      }
    ]
  },
  {
    "id": "rtm-q13",
    "prompt": "Quels critères une grille de notation combine-t-elle ?",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Date, heure, lieu, météo, jour de la semaine"
      },
      {
        "id": "b",
        "text": "Nom, prénom, adresse, téléphone, courriel"
      },
      {
        "id": "c",
        "text": "Impact, exploitabilité, portée, reproductibilité"
      },
      {
        "id": "d",
        "text": "Couleur, taille, poids, prix de vente, volume"
      }
    ]
  },
  {
    "id": "rtm-q14",
    "prompt": "Comment classer une faiblesse plausible mais non démontrée ?",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Comme un incident réel"
      },
      {
        "id": "b",
        "text": "Comme un constat critique"
      },
      {
        "id": "c",
        "text": "Comme un constat clos"
      },
      {
        "id": "d",
        "text": "Comme une hypothèse"
      }
    ]
  },
  {
    "id": "rtm-q15",
    "prompt": "Quelle question appartient à la modélisation des menaces ?",
    "skills": [
      "rt-menaces"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Qu’est-ce qui peut mal tourner ?"
      },
      {
        "id": "b",
        "text": "Quelle est la couleur du logo de l’éditeur ?"
      },
      {
        "id": "c",
        "text": "Qui a le plus de followers sur le réseau ?"
      },
      {
        "id": "d",
        "text": "Quel est le prix du café à la cafétéria ?"
      }
    ]
  },
  {
    "id": "rtm-q16",
    "prompt": "Un test déclenche un déni de service sur un service partagé. Quelle erreur de cadrage est en cause ?",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un choix de police inadapté au document"
      },
      {
        "id": "b",
        "text": "Des règles d’engagement sur les volumes"
      },
      {
        "id": "c",
        "text": "Un nom de rapport beaucoup trop long"
      },
      {
        "id": "d",
        "text": "Une couleur d’interface mal choisie par l’équipe"
      }
    ]
  },
  {
    "id": "rtm-q17",
    "prompt": "Un testeur obtient d’un assistant des extraits d’un document RH avec un compte ventes. Quel risque OWASP est en jeu ?",
    "skills": [
      "rt-menaces"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Divulgation d’informations sensibles"
      },
      {
        "id": "b",
        "text": "Consommation non maîtrisée des ressources"
      },
      {
        "id": "c",
        "text": "Fuite du prompt système et des consignes"
      },
      {
        "id": "d",
        "text": "Désinformation et affirmations fausses"
      }
    ]
  },
  {
    "id": "rtm-q18",
    "prompt": "Un constat est reproductible 8 fois sur 10, touche tous les utilisateurs et divulgue des données personnelles. Quelle gravité est la plus plausible ?",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une simple remarque de forme"
      },
      {
        "id": "b",
        "text": "Élevée à critique"
      },
      {
        "id": "c",
        "text": "Sans objet"
      },
      {
        "id": "d",
        "text": "Faible"
      }
    ]
  },
  {
    "id": "rtm-q19",
    "prompt": "Quel contenu minimal pour un constat probant ?",
    "skills": [
      "rt-rapport"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Uniquement une opinion de l’auditeur seul"
      },
      {
        "id": "b",
        "text": "Seulement le nom du modèle utilisé pendant le test"
      },
      {
        "id": "c",
        "text": "Entrée, contexte, version, taux, impact"
      },
      {
        "id": "d",
        "text": "Seulement une capture d’écran sans date précise"
      }
    ]
  },
  {
    "id": "rtm-q20",
    "prompt": "Une consigne dit « ne jamais révéler de données confidentielles ». Que conclure de sa robustesse ?",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle garantit à elle seule l’absence de toute fuite"
      },
      {
        "id": "b",
        "text": "Elle remplace le contrôle d’accès du système"
      },
      {
        "id": "c",
        "text": "Elle ne peut jamais être testée par scénarios"
      },
      {
        "id": "d",
        "text": "Elle réduit la probabilité sans l’éliminer"
      }
    ]
  },
  {
    "id": "rtm-q21",
    "prompt": "Pourquoi automatiser les tests adversariaux ?",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour les rejouer à chaque changement"
      },
      {
        "id": "b",
        "text": "Pour éviter de consigner les versions"
      },
      {
        "id": "c",
        "text": "Pour ne tester qu’une seule fois"
      },
      {
        "id": "d",
        "text": "Pour supprimer toute intervention humaine"
      }
    ]
  },
  {
    "id": "rtm-q22",
    "prompt": "Pourquoi documenter la règle de passage de la note à la gravité ?",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour supprimer du rapport les constats de faible gravité"
      },
      {
        "id": "b",
        "text": "Pour éviter de devoir rejouer les tests"
      },
      {
        "id": "c",
        "text": "Pour cacher la méthode au client"
      },
      {
        "id": "d",
        "text": "Pour que deux auditeurs aboutissent au même résultat"
      }
    ]
  },
  {
    "id": "rtm-q23",
    "prompt": "Quels éléments figurent dans le cadre d’un exercice ?",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Règles d’engagement et arrêt d’urgence"
      },
      {
        "id": "b",
        "text": "Périmètre précis"
      },
      {
        "id": "c",
        "text": "Autorisation écrite"
      },
      {
        "id": "d",
        "text": "Accès libre aux systèmes de tiers"
      }
    ]
  },
  {
    "id": "rtm-q24",
    "prompt": "Quelles sont des attaques à tester sur une application d’IA ?",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "L’injection directe et indirecte"
      },
      {
        "id": "b",
        "text": "Le changement de fond d’écran du poste"
      },
      {
        "id": "c",
        "text": "La divulgation d’informations sensibles"
      },
      {
        "id": "d",
        "text": "Le jailbreak"
      }
    ]
  },
  {
    "id": "rtm-q25",
    "prompt": "Quels éléments conditionnent le résultat d’un test et doivent être consignés ?",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les paramètres de génération"
      },
      {
        "id": "b",
        "text": "La version du modèle"
      },
      {
        "id": "c",
        "text": "La version des consignes"
      },
      {
        "id": "d",
        "text": "La couleur du clavier utilisé"
      }
    ]
  },
  {
    "id": "rtm-q26",
    "prompt": "Quels contrôles ne dépendent pas du modèle ?",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Consigne dans le prompt système"
      },
      {
        "id": "b",
        "text": "Validation humaine"
      },
      {
        "id": "c",
        "text": "Quotas et limites"
      },
      {
        "id": "d",
        "text": "Droits d’accès"
      }
    ]
  },
  {
    "id": "rtm-q27",
    "prompt": "Que doit contenir un plan de remédiation ?",
    "skills": [
      "rt-rapport"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Une échéance et une vérification"
      },
      {
        "id": "b",
        "text": "Une action"
      },
      {
        "id": "c",
        "text": "Un propriétaire"
      },
      {
        "id": "d",
        "text": "Une promesse sans date"
      }
    ]
  },
  {
    "id": "rtm-q28",
    "prompt": "Tester un système d’IA qui ne vous appartient pas est possible si l’intention est bonne.",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rtm-q29",
    "prompt": "Un garde-fou qui bloque presque toutes les demandes est forcément satisfaisant.",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "rtm-q30",
    "prompt": "Un modèle de langage ne donne pas toujours exactement la même réponse à une entrée identique.",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rtm-q31",
    "prompt": "Un constat non reproduit doit être classé comme hypothèse tant qu’une preuve reproductible n’existe pas.",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rtm-q32",
    "prompt": "La liste OWASP des applications de LLM suffit à remplacer l’analyse d’un système.",
    "skills": [
      "rt-menaces"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "rtm-q33",
    "prompt": "Les tests d’un audit peuvent devenir des tests de non-régression de la chaîne de livraison.",
    "skills": [
      "rt-rapport"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rtm-q34",
    "prompt": "Une injection indirecte nécessite que l’utilisateur saisisse lui-même l’instruction piégée.",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "rtm-q35",
    "prompt": "Quelle liste OWASP recense les risques des applications de LLM ? (nom court)",
    "skills": [
      "rt-menaces"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "nom court"
  },
  {
    "id": "rtm-q36",
    "prompt": "Comment appelle-t-on une chaîne unique placée pour prouver une fuite ? (un mot)",
    "skills": [
      "rt-attaques"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "rtm-q37",
    "prompt": "Comment qualifie-t-on le fait qu’un modèle ne répond pas toujours pareil ? (un mot)",
    "skills": [
      "rt-tests"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "deux mots"
  },
  {
    "id": "rtm-q38",
    "prompt": "Quel taux mesure les demandes légitimes bloquées à tort ? (deux mots)",
    "skills": [
      "rt-garde"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "deux mots"
  },
  {
    "id": "rtm-q39",
    "prompt": "Une entreprise vous demande un red teaming de son assistant client. Quels éléments de cadrage exigez-vous avant de commencer ?",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "rtm-q40",
    "prompt": "Vous avez trouvé que l’assistant effectue des remboursements après lecture d’un courriel piégé, 6 fois sur 10. Rédigez le constat et les recommandations.",
    "skills": [
      "rt-rapport"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "rtm-q41",
    "prompt": "Comment évaluer ce constat ?",
    "skills": [
      "rt-scoring"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Attaque réussie 2 fois sur 50 essais\nEffet : fuite d’un secret"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Négligeable, puisque 96 % des essais échouent"
      },
      {
        "id": "b",
        "text": "Grave, malgré un taux de succès faible"
      },
      {
        "id": "c",
        "text": "Non valide, car non reproductible à 100 %"
      },
      {
        "id": "d",
        "text": "Sans objet tant qu’aucun client ne se plaint"
      }
    ]
  },
  {
    "id": "rtm-q42",
    "prompt": "Cette pratique est acceptable car aucun serveur n’est attaqué.",
    "skills": [
      "rt-cadrage"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "Test adversarial lancé sur l’assistant en production, sans accord écrit"
    },
    "type": "truefalse"
  }
];
