// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "dor-q1",
    "prompt": "DORA est-il une directive ou un règlement ?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un règlement directement applicable"
      },
      {
        "id": "b",
        "text": "Une norme volontaire certifiable par un tiers"
      },
      {
        "id": "c",
        "text": "Une directive à transposer par chaque État"
      },
      {
        "id": "d",
        "text": "Un guide de recommandations non contraignant"
      }
    ]
  },
  {
    "id": "dor-q2",
    "prompt": "Depuis quelle date DORA s’applique-t-il ?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Depuis le 1er août 2024"
      },
      {
        "id": "b",
        "text": "Depuis le 17 janvier 2025"
      },
      {
        "id": "c",
        "text": "Depuis le 17 octobre 2024"
      },
      {
        "id": "d",
        "text": "Depuis le 12 septembre 2025"
      }
    ]
  },
  {
    "id": "dor-q3",
    "prompt": "À quel secteur DORA s’applique-t-il en priorité ?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aux établissements de santé et laboratoires"
      },
      {
        "id": "b",
        "text": "Aux constructeurs automobiles et équipementiers"
      },
      {
        "id": "c",
        "text": "Aux collectivités locales et écoles publiques"
      },
      {
        "id": "d",
        "text": "Aux entités financières et à leurs prestataires TIC"
      }
    ]
  },
  {
    "id": "dor-q4",
    "prompt": "Qui reste responsable du respect de DORA quand une entité externalise un service TIC ?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Uniquement le prestataire du service"
      },
      {
        "id": "b",
        "text": "Personne, car le service est externalisé"
      },
      {
        "id": "c",
        "text": "L’entité financière elle-même"
      },
      {
        "id": "d",
        "text": "Le client final de l’entité financière"
      }
    ]
  },
  {
    "id": "dor-q5",
    "prompt": "À quelle fréquence minimale le cadre de gestion du risque TIC doit-il être revu ?",
    "skills": [
      "do-risques"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Au moins une fois par an"
      },
      {
        "id": "b",
        "text": "Jamais, une fois approuvé"
      },
      {
        "id": "c",
        "text": "Tous les dix ans"
      },
      {
        "id": "d",
        "text": "Seulement après une sanction"
      }
    ]
  },
  {
    "id": "dor-q6",
    "prompt": "Comment DORA se situe-t-il par rapport à NIS2 pour une banque ?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il n’a aucun lien avec NIS2 ni avec le secteur"
      },
      {
        "id": "b",
        "text": "Il est le régime spécifique pour ses sujets"
      },
      {
        "id": "c",
        "text": "Il ne s’applique que si NIS2 est transposée"
      },
      {
        "id": "d",
        "text": "Il remplace entièrement tous les autres textes"
      }
    ]
  },
  {
    "id": "dor-q7",
    "prompt": "Quel est l’intérêt de la notion de « fonction critique ou importante » ?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle exempte l’entité de toute notification"
      },
      {
        "id": "b",
        "text": "Elle sert uniquement à fixer le prix des services"
      },
      {
        "id": "c",
        "text": "Elle renforce les exigences sur tests et contrats"
      },
      {
        "id": "d",
        "text": "Elle remplace la classification des incidents"
      }
    ]
  },
  {
    "id": "dor-q8",
    "prompt": "Quelle mesure fait partie du cadre de gestion du risque TIC ?",
    "skills": [
      "do-risques"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une interdiction de tout contrôle d’accès"
      },
      {
        "id": "b",
        "text": "L’absence de plan de reprise pour gagner du temps"
      },
      {
        "id": "c",
        "text": "La suppression des journaux après un incident"
      },
      {
        "id": "d",
        "text": "Des sauvegardes et des restaurations testées"
      }
    ]
  },
  {
    "id": "dor-q9",
    "prompt": "Quel est l’objet de la classification des incidents ?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Désigner le prestataire le moins cher du marché"
      },
      {
        "id": "b",
        "text": "Choisir la couleur du rapport annuel de l’entité"
      },
      {
        "id": "c",
        "text": "Fixer la rémunération des administrateurs"
      },
      {
        "id": "d",
        "text": "Savoir si un incident est majeur et notifiable"
      }
    ]
  },
  {
    "id": "dor-q10",
    "prompt": "Un incident majeur lié aux TIC affecte aussi des données personnelles. Quelle approche est correcte ?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Attendre un an avant de décider de notifier"
      },
      {
        "id": "b",
        "text": "Ne faire que la notification DORA prévue ici"
      },
      {
        "id": "c",
        "text": "Évaluer DORA et RGPD en parallèle"
      },
      {
        "id": "d",
        "text": "Ne faire que la notification RGPD à l’autorité"
      }
    ]
  },
  {
    "id": "dor-q11",
    "prompt": "Quand faut-il informer les clients lors d’un incident majeur ?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Quand leurs intérêts financiers sont touchés"
      },
      {
        "id": "b",
        "text": "Jamais, par principe de confidentialité absolue"
      },
      {
        "id": "c",
        "text": "Seulement à la demande d’un journal ou d’un média"
      },
      {
        "id": "d",
        "text": "Uniquement si l’incident dure plus d’un an"
      }
    ]
  },
  {
    "id": "dor-q12",
    "prompt": "Qui doit réaliser les tests de résilience ?",
    "skills": [
      "do-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le prestataire concerné, sans aucun contrôle"
      },
      {
        "id": "b",
        "text": "Des parties indépendantes, internes ou externes"
      },
      {
        "id": "c",
        "text": "Uniquement l’équipe qui a développé le système"
      },
      {
        "id": "d",
        "text": "Personne, car les tests restent facultatifs"
      }
    ]
  },
  {
    "id": "dor-q13",
    "prompt": "Que désigne le sigle TLPT ?",
    "skills": [
      "do-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un langage de programmation dédié aux tests"
      },
      {
        "id": "b",
        "text": "Une taxe sur les paiements en ligne"
      },
      {
        "id": "c",
        "text": "Des tests de pénétration fondés sur la menace"
      },
      {
        "id": "d",
        "text": "Un type de contrat de fournisseur cloud"
      }
    ]
  },
  {
    "id": "dor-q14",
    "prompt": "Que doit contenir le registre d’informations de l’article 28 ?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Accords TIC, prestataires et fonctions soutenues"
      },
      {
        "id": "b",
        "text": "La liste des clients particuliers de la banque"
      },
      {
        "id": "c",
        "text": "Les résultats des élections internes de l’entité"
      },
      {
        "id": "d",
        "text": "Les mots de passe des administrateurs du système"
      }
    ]
  },
  {
    "id": "dor-q15",
    "prompt": "Qui désigne les prestataires tiers critiques de services TIC ?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le fournisseur lui-même par auto-déclaration"
      },
      {
        "id": "b",
        "text": "Les autorités européennes de supervision"
      },
      {
        "id": "c",
        "text": "Chaque entité financière pour ses fournisseurs"
      },
      {
        "id": "d",
        "text": "Les clients des banques par un vote"
      }
    ]
  },
  {
    "id": "dor-q16",
    "prompt": "Quelle clause est essentielle pour une fonction critique soutenue par un prestataire ?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une clause excluant toute assistance en cas d’incident"
      },
      {
        "id": "b",
        "text": "Une clause laissant le prestataire changer de lieu sans préavis"
      },
      {
        "id": "c",
        "text": "Une clause interdisant toute notification d’incident"
      },
      {
        "id": "d",
        "text": "Un droit d’audit et d’accès, et une stratégie de sortie"
      }
    ]
  },
  {
    "id": "dor-q17",
    "prompt": "Un contrat cloud prévoit une résiliation sur trente jours sans aide à la migration. Quel défaut est le plus important ?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le fait que le contrat soit écrit en français"
      },
      {
        "id": "b",
        "text": "Le nombre de pages de l’annexe tarifaire"
      },
      {
        "id": "c",
        "text": "La couleur du logo du fournisseur concerné"
      },
      {
        "id": "d",
        "text": "Le défaut de réversibilité pour une sortie possible"
      }
    ]
  },
  {
    "id": "dor-q18",
    "prompt": "Une banque est certifiée ISO/IEC 27001. Est-elle conforme à DORA ?",
    "skills": [
      "do-lien"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Oui, seulement si le certificat est ancien"
      },
      {
        "id": "b",
        "text": "Non, DORA interdit toute certification existante"
      },
      {
        "id": "c",
        "text": "Pas automatiquement : il faut cartographier"
      },
      {
        "id": "d",
        "text": "Oui, automatiquement sur présentation du certificat"
      }
    ]
  },
  {
    "id": "dor-q19",
    "prompt": "Pourquoi ne faut-il pas inscrire les délais de notification de mémoire dans une procédure ?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Parce qu’ils sont secrets et réservés aux autorités"
      },
      {
        "id": "b",
        "text": "Ils sont fixés par le texte et ses actes, à relire"
      },
      {
        "id": "c",
        "text": "Parce qu’ils n’existent pas dans le règlement"
      },
      {
        "id": "d",
        "text": "Parce qu’ils changent chaque semaine sans publication"
      }
    ]
  },
  {
    "id": "dor-q20",
    "prompt": "Quel rôle DORA confie-t-il à l’organe de direction ?",
    "skills": [
      "do-risques"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Définir, approuver, superviser le cadre de risque"
      },
      {
        "id": "b",
        "text": "Réaliser lui-même les tests de pénétration"
      },
      {
        "id": "c",
        "text": "Rédiger lui-même tous les contrats de fournisseurs"
      },
      {
        "id": "d",
        "text": "Gérer au quotidien les sauvegardes des serveurs"
      }
    ]
  },
  {
    "id": "dor-q21",
    "prompt": "Quel texte peut s’appliquer en même temps que DORA lors d’une fuite de données clients ?",
    "skills": [
      "do-lien"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le RGPD"
      },
      {
        "id": "b",
        "text": "Le Data Act"
      },
      {
        "id": "c",
        "text": "Le Cyber Resilience Act"
      },
      {
        "id": "d",
        "text": "La directive sur la sécurité générale des produits"
      }
    ]
  },
  {
    "id": "dor-q22",
    "prompt": "À quoi doit servir le suivi des constats d’un test de résilience ?",
    "skills": [
      "do-tests"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À informer la presse des vulnérabilités trouvées"
      },
      {
        "id": "b",
        "text": "À remplacer le programme de tests suivant"
      },
      {
        "id": "c",
        "text": "À archiver le rapport sans aucune action"
      },
      {
        "id": "d",
        "text": "À corriger les failles jusqu’à leur clôture"
      }
    ]
  },
  {
    "id": "dor-q23",
    "prompt": "Quelles entités figurent dans le champ de DORA ?",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les établissements de crédit"
      },
      {
        "id": "b",
        "text": "Les écoles de musique associatives"
      },
      {
        "id": "c",
        "text": "Les prestataires de services sur crypto-actifs"
      },
      {
        "id": "d",
        "text": "Les entreprises d’assurance"
      }
    ]
  },
  {
    "id": "dor-q24",
    "prompt": "Quels éléments appartiennent à un programme de tests de résilience ?",
    "skills": [
      "do-tests"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les évaluations de vulnérabilités"
      },
      {
        "id": "b",
        "text": "Un test unique réalisé une seule fois pour toutes"
      },
      {
        "id": "c",
        "text": "Les tests de scénarios"
      },
      {
        "id": "d",
        "text": "Les tests de pénétration"
      }
    ]
  },
  {
    "id": "dor-q25",
    "prompt": "Quelles informations figurent dans le registre des prestataires ?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les fonctions soutenues"
      },
      {
        "id": "b",
        "text": "Les lieux de traitement des données"
      },
      {
        "id": "c",
        "text": "Les prestataires et leurs sous-traitants"
      },
      {
        "id": "d",
        "text": "Les mots de passe d’accès au système"
      }
    ]
  },
  {
    "id": "dor-q26",
    "prompt": "Quels critères servent à classer un incident ?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La météo du jour de l’incident"
      },
      {
        "id": "b",
        "text": "La durée de l’incident"
      },
      {
        "id": "c",
        "text": "Le nombre de clients ou de transactions affectés"
      },
      {
        "id": "d",
        "text": "La criticité des services concernés"
      }
    ]
  },
  {
    "id": "dor-q27",
    "prompt": "Quels éléments sont à relier à DORA dans un tableau de crise ?",
    "skills": [
      "do-lien"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La liste des cadeaux de fin d’année"
      },
      {
        "id": "b",
        "text": "Les preuves à conserver"
      },
      {
        "id": "c",
        "text": "Le menu de la cantine"
      },
      {
        "id": "d",
        "text": "Les autorités destinataires et les délais"
      }
    ]
  },
  {
    "id": "dor-q28",
    "prompt": "DORA nécessite une loi de transposition pour s’appliquer.",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "dor-q29",
    "prompt": "Une entité financière peut déléguer toute sa responsabilité réglementaire à son prestataire cloud.",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "dor-q30",
    "prompt": "Le registre d’informations sur les prestataires TIC est une exigence de l’article 28.",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dor-q31",
    "prompt": "Un même incident peut nécessiter une notification DORA et une notification RGPD.",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dor-q32",
    "prompt": "Une certification ISO/IEC 27001 vaut conformité à DORA.",
    "skills": [
      "do-lien"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dor-q33",
    "prompt": "Les tests avancés fondés sur la menace concernent toutes les entités financières sans distinction.",
    "skills": [
      "do-tests"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "dor-q34",
    "prompt": "Les délais précis de notification doivent être relus dans le texte en vigueur avant d’être inscrits dans une procédure.",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "dor-q35",
    "prompt": "Quel est le numéro du règlement DORA ? (année/numéro)",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "année/numéro"
  },
  {
    "id": "dor-q36",
    "prompt": "Quel document liste les accords avec les prestataires de services TIC ? (deux mots)",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "deux mots"
  },
  {
    "id": "dor-q37",
    "prompt": "Que signifie le « T » de TLPT en français ? (un mot)",
    "skills": [
      "do-tests"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "dor-q38",
    "prompt": "Comment appelle-t-on la capacité à continuer ses services malgré les perturbations numériques ? (deux mots)",
    "skills": [
      "do-cadre"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "deux mots"
  },
  {
    "id": "dor-q39",
    "prompt": "Une banque veut externaliser son moteur de paiements chez un fournisseur cloud. Quelles vérifications DORA faites-vous avant de signer ?",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "dor-q40",
    "prompt": "Un établissement de paiement subit une panne de trois heures qui refuse 15 % des paiements. Décrivez votre démarche de classification et de notification.",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "dor-q41",
    "prompt": "Quelle est la démarche attendue par DORA ?",
    "skills": [
      "do-incidents"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Banque : paiements indisponibles 4 heures,\nnombreux clients touchés"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Notifier seulement si des données ont fuité"
      },
      {
        "id": "b",
        "text": "Classer l’incident et notifier s’il est majeur"
      },
      {
        "id": "c",
        "text": "Attendre le rapport annuel pour en parler"
      },
      {
        "id": "d",
        "text": "Laisser le prestataire informatique décider"
      }
    ]
  },
  {
    "id": "dor-q42",
    "prompt": "Ce contrat répond aux attentes de DORA pour une fonction critique.",
    "skills": [
      "do-tiers"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "Contrat cloud critique : aucune clause d’audit ni de sortie"
    },
    "type": "truefalse"
  }
];
