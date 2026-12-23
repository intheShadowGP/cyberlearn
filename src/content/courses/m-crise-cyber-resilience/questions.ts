// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "cri-q1",
    "prompt": "Qu’est-ce qui distingue une crise d’un incident ?",
    "skills": [
      "cr-bascule"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La marque des équipements touchés par l’alerte constatée"
      },
      {
        "id": "b",
        "text": "Le nombre de personnes qui lisent le ticket ouvert depuis ce matin"
      },
      {
        "id": "c",
        "text": "Ses effets dépassent la capacité ordinaire"
      },
      {
        "id": "d",
        "text": "Le jour de la semaine où l’alerte est survenue dans la journée"
      }
    ]
  },
  {
    "id": "cri-q2",
    "prompt": "Pourquoi fixer des critères de bascule avant la crise ?",
    "skills": [
      "cr-bascule"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour attendre l’accord préalable de tous les actionnaires"
      },
      {
        "id": "b",
        "text": "Pour interdire à quiconque de déclencher la cellule de crise"
      },
      {
        "id": "c",
        "text": "Pour supprimer toute décision humaine en pleine crise"
      },
      {
        "id": "d",
        "text": "Pour ne pas déclencher trop tard"
      }
    ]
  },
  {
    "id": "cri-q3",
    "prompt": "Pourquoi la cellule de crise utilise-t-elle des outils hors du système touché ?",
    "skills": [
      "cr-cellule"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Parce que la loi interdit la messagerie interne"
      },
      {
        "id": "b",
        "text": "Le système peut être compromis et les échanges lus"
      },
      {
        "id": "c",
        "text": "Parce que les outils internes sont toujours trop lents"
      },
      {
        "id": "d",
        "text": "Parce que les outils externes coûtent moins cher"
      }
    ]
  },
  {
    "id": "cri-q4",
    "prompt": "Que sépare-t-on pour décider sous incertitude ?",
    "skills": [
      "cr-decision"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Faits, hypothèses et inconnues"
      },
      {
        "id": "b",
        "text": "Jours ouvrés et jours fériés du calendrier"
      },
      {
        "id": "c",
        "text": "Amis, collègues et clients de l’entreprise"
      },
      {
        "id": "d",
        "text": "Matin, midi et soir de la journée"
      }
    ]
  },
  {
    "id": "cri-q5",
    "prompt": "Combien de versions des faits la communication de crise doit-elle diffuser ?",
    "skills": [
      "cr-comm"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une version différente pour chaque salarié"
      },
      {
        "id": "b",
        "text": "Une version optimiste au public, une autre en interne"
      },
      {
        "id": "c",
        "text": "Aucune version, le silence total est préférable"
      },
      {
        "id": "d",
        "text": "Une seule, cohérente et validée"
      }
    ]
  },
  {
    "id": "cri-q6",
    "prompt": "Qui peut déclencher la cellule de crise ?",
    "skills": [
      "cr-bascule"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Uniquement le président, après une réunion"
      },
      {
        "id": "b",
        "text": "Personne avant la fin complète de l’investigation"
      },
      {
        "id": "c",
        "text": "Plusieurs personnes désignées, sans accord préalable"
      },
      {
        "id": "d",
        "text": "Uniquement un prestataire externe de sécurité"
      }
    ]
  },
  {
    "id": "cri-q7",
    "prompt": "À quoi sert le journal des décisions de la cellule ?",
    "skills": [
      "cr-cellule"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’auteur, l’heure et les motifs"
      },
      {
        "id": "b",
        "text": "À remplacer entièrement les réunions de la cellule de crise"
      },
      {
        "id": "c",
        "text": "À informer l’attaquant des mesures qui ont été décidées"
      },
      {
        "id": "d",
        "text": "À supprimer plus tard toute trace de la crise vécue"
      }
    ]
  },
  {
    "id": "cri-q8",
    "prompt": "Pourquoi prévoir une relève des équipes ?",
    "skills": [
      "cr-cellule"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Parce que les équipes refusent de travailler la nuit"
      },
      {
        "id": "b",
        "text": "L’épuisement dégrade les décisions sur plusieurs jours"
      },
      {
        "id": "c",
        "text": "Parce que la crise dure toujours moins d’une heure"
      },
      {
        "id": "d",
        "text": "Parce que la relève est exigée dans chaque contrat"
      }
    ]
  },
  {
    "id": "cri-q9",
    "prompt": "Un serveur est peut-être compromis, l’isoler coupe un service rentable. Que faire ?",
    "skills": [
      "cr-decision"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Éteindre toute l’entreprise sans aucune analyse préalable"
      },
      {
        "id": "b",
        "text": "Ne rien faire tant qu’on n’a pas une certitude complète"
      },
      {
        "id": "c",
        "text": "Comparer des options, décider et tracer"
      },
      {
        "id": "d",
        "text": "Laisser chaque technicien choisir de son côté sans règle"
      }
    ]
  },
  {
    "id": "cri-q10",
    "prompt": "Quand discuter de l’opportunité de payer ou non une rançon ?",
    "skills": [
      "cr-decision"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Seulement après le paiement éventuel"
      },
      {
        "id": "b",
        "text": "Avant la crise, avec critères et avis juridique"
      },
      {
        "id": "c",
        "text": "Jamais, la question ne se pose pas"
      },
      {
        "id": "d",
        "text": "Pendant la crise elle-même, à la toute dernière minute"
      }
    ]
  },
  {
    "id": "cri-q11",
    "prompt": "Qui doit parler aux médias pendant la crise ?",
    "skills": [
      "cr-comm"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un porte-parole unique, avec des messages validés"
      },
      {
        "id": "b",
        "text": "Le premier technicien joignable au téléphone"
      },
      {
        "id": "c",
        "text": "Uniquement l’attaquant, par voie de presse"
      },
      {
        "id": "d",
        "text": "Tous les salariés qui souhaitent s’exprimer"
      }
    ]
  },
  {
    "id": "cri-q12",
    "prompt": "Que faire d’une cause supposée de l’attaque avant confirmation ?",
    "skills": [
      "cr-comm"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La publier immédiatement sur tous les réseaux"
      },
      {
        "id": "b",
        "text": "L’imposer comme version officielle de la cellule"
      },
      {
        "id": "c",
        "text": "La donner comme certaine aux clients"
      },
      {
        "id": "d",
        "text": "Ne pas l’annoncer comme un fait établi"
      }
    ]
  },
  {
    "id": "cri-q13",
    "prompt": "Pourquoi une grille de suivi des notifications est-elle utile ?",
    "skills": [
      "cr-comm"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Plusieurs obligations aux délais distincts"
      },
      {
        "id": "b",
        "text": "Parce qu’une seule autorité est toujours concernée par une crise"
      },
      {
        "id": "c",
        "text": "Parce que la notification est toujours purement facultative"
      },
      {
        "id": "d",
        "text": "Parce que les délais sont strictement identiques partout"
      }
    ]
  },
  {
    "id": "cri-q14",
    "prompt": "Quelle est la différence entre reprendre et reconstruire ?",
    "skills": [
      "cr-reprise"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les deux mots désignent exactement la même action technique"
      },
      {
        "id": "b",
        "text": "Reprendre rétablit l’essentiel, reconstruire assainit"
      },
      {
        "id": "c",
        "text": "Reprendre consiste à effacer absolument toutes les données"
      },
      {
        "id": "d",
        "text": "Reconstruire consiste à ne surtout rien changer au système"
      }
    ]
  },
  {
    "id": "cri-q15",
    "prompt": "Quel risque court-on en restaurant une sauvegarde sans la vérifier ?",
    "skills": [
      "cr-reprise"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Uniquement un retard de quelques secondes"
      },
      {
        "id": "b",
        "text": "Aucun, une sauvegarde est toujours saine"
      },
      {
        "id": "c",
        "text": "Seulement un coût de stockage supplémentaire"
      },
      {
        "id": "d",
        "text": "Réintroduire la compromission ou des données altérées"
      }
    ]
  },
  {
    "id": "cri-q16",
    "prompt": "Quel service reconstruit-on d’abord quand tout en dépend ?",
    "skills": [
      "cr-reprise"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le site vitrine de l’entreprise"
      },
      {
        "id": "b",
        "text": "Le carnet d’adresses de la direction"
      },
      {
        "id": "c",
        "text": "L’annuaire d’identités, sur un socle sain"
      },
      {
        "id": "d",
        "text": "La page d’accueil de l’intranet"
      }
    ]
  },
  {
    "id": "cri-q17",
    "prompt": "Quand se tient le retour d’expérience ?",
    "skills": [
      "cr-rex"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À froid, après la crise, sans chercher de coupable"
      },
      {
        "id": "b",
        "text": "Pendant la crise, à la place des réunions de la cellule"
      },
      {
        "id": "c",
        "text": "Seulement si un coupable est désigné"
      },
      {
        "id": "d",
        "text": "Jamais, pour ne pas perdre de temps"
      }
    ]
  },
  {
    "id": "cri-q18",
    "prompt": "Que teste surtout un exercice de crise ?",
    "skills": [
      "cr-rex"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Uniquement la vitesse de frappe des participants"
      },
      {
        "id": "b",
        "text": "Uniquement la couleur des écrans de la salle"
      },
      {
        "id": "c",
        "text": "Les décisions, la coordination et la communication"
      },
      {
        "id": "d",
        "text": "Uniquement le coût du matériel utilisé"
      }
    ]
  },
  {
    "id": "cri-q19",
    "prompt": "Production arrêtée, serveurs chiffrés, journaliste au téléphone. Que décide-t-on ?",
    "skills": [
      "cr-bascule"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Attendre le lendemain pour décider"
      },
      {
        "id": "b",
        "text": "Activer la cellule de crise"
      },
      {
        "id": "c",
        "text": "Traiter le cas comme un simple ticket de support"
      },
      {
        "id": "d",
        "text": "Répondre seul au journaliste sans validation"
      }
    ]
  },
  {
    "id": "cri-q20",
    "prompt": "Les sauvegardes récentes sont chiffrées. Que fait la cellule ?",
    "skills": [
      "cr-reprise"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Abandonner toute reprise de l’activité de l’entreprise"
      },
      {
        "id": "b",
        "text": "Restaurer la plus récente sans aucun contrôle préalable"
      },
      {
        "id": "c",
        "text": "Payer immédiatement sans analyse ni avis juridique préalable"
      },
      {
        "id": "d",
        "text": "Chercher une sauvegarde saine et la vérifier"
      }
    ]
  },
  {
    "id": "cri-q21",
    "prompt": "Un exercice se déroule sans la direction. Quel est le défaut principal ?",
    "skills": [
      "cr-rex"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les injects deviennent inutiles pour tous"
      },
      {
        "id": "b",
        "text": "La gouvernance réelle n’est pas testée"
      },
      {
        "id": "c",
        "text": "Aucun, la direction ne décide jamais en crise"
      },
      {
        "id": "d",
        "text": "L’exercice devient plus réaliste qu’en vrai"
      }
    ]
  },
  {
    "id": "cri-q22",
    "prompt": "La direction hésite à isoler un service rentable alors que l’attaque progresse. Que recommande la cellule ?",
    "skills": [
      "cr-decision"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Isoler le sensible avec un mode dégradé prévu"
      },
      {
        "id": "b",
        "text": "Débrancher tous les systèmes sans le moindre plan de reprise"
      },
      {
        "id": "c",
        "text": "Attendre la fin de la journée pour ne pas perdre de chiffre"
      },
      {
        "id": "d",
        "text": "Laisser l’attaque se propager sans aucune limite fixée"
      }
    ]
  },
  {
    "id": "cri-q23",
    "prompt": "Quels rôles trouve-t-on dans une cellule de crise ?",
    "skills": [
      "cr-cellule"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Directeur de crise"
      },
      {
        "id": "b",
        "text": "Auteur présumé de l’attaque"
      },
      {
        "id": "c",
        "text": "Responsable de la communication"
      },
      {
        "id": "d",
        "text": "Juridique et protection des données"
      }
    ]
  },
  {
    "id": "cri-q24",
    "prompt": "Quels éléments structurent une décision en crise ?",
    "skills": [
      "cr-decision"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les options et leurs conséquences"
      },
      {
        "id": "b",
        "text": "Un réexamen daté et une trace"
      },
      {
        "id": "c",
        "text": "Les faits connus"
      },
      {
        "id": "d",
        "text": "La rumeur la plus répandue"
      }
    ]
  },
  {
    "id": "cri-q25",
    "prompt": "Quelles bonnes pratiques de communication de crise ?",
    "skills": [
      "cr-comm"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Annoncer un coupable avant toute preuve"
      },
      {
        "id": "b",
        "text": "Un porte-parole unique"
      },
      {
        "id": "c",
        "text": "Une grille de suivi des notifications"
      },
      {
        "id": "d",
        "text": "Des messages validés par la cellule"
      }
    ]
  },
  {
    "id": "cri-q26",
    "prompt": "Que faut-il renouveler après une compromission ?",
    "skills": [
      "cr-reprise"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les mots de passe et secrets exposés"
      },
      {
        "id": "b",
        "text": "Les clés et certificats concernés"
      },
      {
        "id": "c",
        "text": "Les comptes à privilèges et de service"
      },
      {
        "id": "d",
        "text": "Le logo de l’entreprise"
      }
    ]
  },
  {
    "id": "cri-q27",
    "prompt": "Quels types d’exercices de crise existe-t-il ?",
    "skills": [
      "cr-rex"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Simulation de crise avec injects"
      },
      {
        "id": "b",
        "text": "Exercice de communication"
      },
      {
        "id": "c",
        "text": "Revue sur table"
      },
      {
        "id": "d",
        "text": "Attaque réelle sans accord préalable"
      }
    ]
  },
  {
    "id": "cri-q28",
    "prompt": "Un incident bien contenu rapidement est automatiquement une crise.",
    "skills": [
      "cr-bascule"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "cri-q29",
    "prompt": "La cellule de crise peut utiliser sans risque la messagerie compromise.",
    "skills": [
      "cr-cellule"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "cri-q30",
    "prompt": "Attendre une certitude complète avant de décider est toujours la meilleure option.",
    "skills": [
      "cr-decision"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "cri-q31",
    "prompt": "Un porte-parole unique renforce la cohérence de la communication.",
    "skills": [
      "cr-comm"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "cri-q32",
    "prompt": "Restaurer un système vulnérable à l’identique corrige les causes de l’attaque.",
    "skills": [
      "cr-reprise"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "cri-q33",
    "prompt": "Un plan de crise jamais exercé est une simple hypothèse.",
    "skills": [
      "cr-rex"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "cri-q34",
    "prompt": "Une seule crise peut déclencher plusieurs notifications aux délais distincts.",
    "skills": [
      "cr-comm"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "cri-q35",
    "prompt": "Comment appelle-t-on la règle fixée à l’avance pour passer d’un incident à une crise ? (deux mots)",
    "skills": [
      "cr-bascule"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "deux mots"
  },
  {
    "id": "cri-q36",
    "prompt": "Comment appelle-t-on l’analyse à froid après la crise ? (sigle ou deux mots)",
    "skills": [
      "cr-rex"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "sigle ou deux mots"
  },
  {
    "id": "cri-q37",
    "prompt": "Comment appelle-t-on un événement injecté pendant un exercice ? (un mot)",
    "skills": [
      "cr-rex"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "cri-q38",
    "prompt": "Comment appelle-t-on la fréquence fixe des points de la cellule ? (un mot)",
    "skills": [
      "cr-cellule"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "cri-q39",
    "prompt": "Une société de distribution découvre à 7 h que caisses et entrepôt sont arrêtés, des serveurs sont chiffrés et un journaliste appelle à 9 h. Décrivez vos premières heures.",
    "skills": [
      "cr-bascule"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "cri-q40",
    "prompt": "Après confinement, vous devez remettre en service annuaire, encaissement, entrepôt et messagerie, avec des sauvegardes peut-être chiffrées. Décrivez l’ordre et les contrôles.",
    "skills": [
      "cr-reprise"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "cri-q41",
    "prompt": "Que doit faire le responsable à 09:20 ?",
    "skills": [
      "cr-bascule"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "09:00 un poste chiffré\n09:20 douze serveurs chiffrés, annuaire touché"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Communiquer aussitôt la cause à la presse"
      },
      {
        "id": "b",
        "text": "Traiter cela comme un ticket ordinaire"
      },
      {
        "id": "c",
        "text": "Attendre le lendemain pour avoir plus de recul"
      },
      {
        "id": "d",
        "text": "Activer la cellule de crise selon les critères"
      }
    ]
  },
  {
    "id": "cri-q42",
    "prompt": "Cette messagerie reste le bon canal pour coordonner la réponse.",
    "skills": [
      "cr-comm"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "Canal de crise prévu : la messagerie de l’entreprise (compromise)"
    },
    "type": "truefalse"
  }
];
