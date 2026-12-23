// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "isi-q1",
    "prompt": "Quel est le rôle principal d’un SOC ?",
    "skills": [
      "i-ini-role"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Développer les applications métier de l’entreprise"
      },
      {
        "id": "b",
        "text": "Surveiller, détecter et coordonner la réponse"
      },
      {
        "id": "c",
        "text": "Gérer les contrats d’achat de matériel"
      },
      {
        "id": "d",
        "text": "Former les utilisateurs à la bureautique"
      }
    ]
  },
  {
    "id": "isi-q2",
    "prompt": "Que fait un analyste de niveau 1 (N1) ?",
    "skills": [
      "i-ini-role"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il trie et qualifie les alertes"
      },
      {
        "id": "b",
        "text": "Il négocie avec les éditeurs"
      },
      {
        "id": "c",
        "text": "Il remplace les analystes de niveau 3"
      },
      {
        "id": "d",
        "text": "Il conçoit l’architecture du réseau"
      }
    ]
  },
  {
    "id": "isi-q3",
    "prompt": "La blue team est l’ensemble des équipes qui défendent un système d’information.",
    "skills": [
      "i-ini-role"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "isi-q4",
    "prompt": "Quelle couleur désigne l’équipe qui joue l’attaquant lors d’un exercice ?",
    "skills": [
      "i-ini-role"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "couleur"
  },
  {
    "id": "isi-q5",
    "prompt": "Quel délai est le plus important à réduire pour limiter les dégâts d’une intrusion ?",
    "skills": [
      "i-ini-role"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Celui entre deux mises à jour du logo"
      },
      {
        "id": "b",
        "text": "Celui entre deux réunions d’équipe"
      },
      {
        "id": "c",
        "text": "Celui entre l’intrusion et sa détection"
      },
      {
        "id": "d",
        "text": "Celui entre deux sauvegardes"
      }
    ]
  },
  {
    "id": "isi-q6",
    "prompt": "Quelles sont des missions d’un SOC ?",
    "skills": [
      "i-ini-role"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Détecter les comportements anormaux"
      },
      {
        "id": "b",
        "text": "Répondre aux incidents et en tirer des leçons"
      },
      {
        "id": "c",
        "text": "Choisir les couleurs de l’interface des applications"
      },
      {
        "id": "d",
        "text": "Surveiller l’activité en continu"
      }
    ]
  },
  {
    "id": "isi-q7",
    "prompt": "Quel est le rôle d’un analyste de niveau 2 (N2) ?",
    "skills": [
      "i-ini-role"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Rédiger la charte informatique"
      },
      {
        "id": "b",
        "text": "Clore les alertes sans examen"
      },
      {
        "id": "c",
        "text": "Installer les postes de travail"
      },
      {
        "id": "d",
        "text": "Investiguer : périmètre et chronologie"
      }
    ]
  },
  {
    "id": "isi-q8",
    "prompt": "Qu’est-ce qu’un journal (log) ?",
    "skills": [
      "i-ini-journaux"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un mot de passe généré automatiquement par le système"
      },
      {
        "id": "b",
        "text": "Un type de virus connu"
      },
      {
        "id": "c",
        "text": "Une copie complète d’un disque"
      },
      {
        "id": "d",
        "text": "Un enregistrement d’événements d’un système"
      }
    ]
  },
  {
    "id": "isi-q9",
    "prompt": "Dans la ligne « Failed password for admin from 203.0.113.50 », d’où vient la tentative ?",
    "skills": [
      "i-ini-journaux"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "D’un mot de passe oublié"
      },
      {
        "id": "b",
        "text": "De l’adresse 203.0.113.50"
      },
      {
        "id": "c",
        "text": "Du compte admin"
      },
      {
        "id": "d",
        "text": "Du serveur qui écrit le journal"
      }
    ]
  },
  {
    "id": "isi-q10",
    "prompt": "Un journal sans horodatage fiable est tout aussi utile pour reconstituer une chronologie.",
    "skills": [
      "i-ini-journaux"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "isi-q11",
    "prompt": "Pourquoi envoie-t-on aussi les journaux vers un autre système ?",
    "skills": [
      "i-ini-journaux"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour réduire le nombre de comptes"
      },
      {
        "id": "b",
        "text": "Pour accélérer le fonctionnement de la machine surveillée"
      },
      {
        "id": "c",
        "text": "Pour que l’attaquant n’efface pas ses traces"
      },
      {
        "id": "d",
        "text": "Pour éviter de les lire"
      }
    ]
  },
  {
    "id": "isi-q12",
    "prompt": "Quelles sources produisent des journaux utiles à la sécurité ?",
    "skills": [
      "i-ini-journaux"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Le papier peint du bureau"
      },
      {
        "id": "b",
        "text": "Les serveurs web"
      },
      {
        "id": "c",
        "text": "Le pare-feu"
      },
      {
        "id": "d",
        "text": "L’annuaire des comptes"
      }
    ]
  },
  {
    "id": "isi-q13",
    "prompt": "Quel protocole sert à synchroniser les horloges des machines ?",
    "skills": [
      "i-ini-journaux"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "sigle"
  },
  {
    "id": "isi-q14",
    "prompt": "Deux échecs de connexion suivis d’un succès en trois secondes, depuis une adresse externe, sur un compte administrateur. Quelle est la lecture la plus prudente ?",
    "skills": [
      "i-ini-journaux",
      "i-ini-alerte"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Possible essai de mots de passe abouti : à investiguer"
      },
      {
        "id": "b",
        "text": "Aucun risque tant qu’aucun fichier n’est supprimé"
      },
      {
        "id": "c",
        "text": "Panne de l’horloge du serveur"
      },
      {
        "id": "d",
        "text": "Comportement normal d’un administrateur distrait"
      }
    ]
  },
  {
    "id": "isi-q15",
    "prompt": "Quel outil collecte les journaux de nombreuses sources et les croise pour générer des alertes ?",
    "skills": [
      "i-ini-outils"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le traitement de texte"
      },
      {
        "id": "b",
        "text": "Le routeur"
      },
      {
        "id": "c",
        "text": "Le SIEM"
      },
      {
        "id": "d",
        "text": "Le lecteur de courrier"
      }
    ]
  },
  {
    "id": "isi-q16",
    "prompt": "Où est installé un EDR ?",
    "skills": [
      "i-ini-outils"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Dans la messagerie des utilisateurs"
      },
      {
        "id": "b",
        "text": "Sur un téléviseur de salle de réunion"
      },
      {
        "id": "c",
        "text": "Uniquement dans le pare-feu"
      },
      {
        "id": "d",
        "text": "Sur les postes et serveurs, en agent"
      }
    ]
  },
  {
    "id": "isi-q17",
    "prompt": "Un EDR peut isoler un poste du réseau à distance.",
    "skills": [
      "i-ini-outils"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "isi-q18",
    "prompt": "Quel sigle désigne l’outil qui centralise et corrèle les journaux de sécurité ?",
    "skills": [
      "i-ini-outils"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "sigle"
  },
  {
    "id": "isi-q19",
    "prompt": "Qu’est-ce qu’une règle de détection ?",
    "skills": [
      "i-ini-outils"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une loi qui interdit aux attaquants de se connecter"
      },
      {
        "id": "b",
        "text": "Une condition qui déclenche une alerte"
      },
      {
        "id": "c",
        "text": "Une sauvegarde automatique"
      },
      {
        "id": "d",
        "text": "Un mot de passe partagé par le SOC"
      }
    ]
  },
  {
    "id": "isi-q20",
    "prompt": "À quoi sert un SOAR ?",
    "skills": [
      "i-ini-outils"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À automatiser des actions par des playbooks"
      },
      {
        "id": "b",
        "text": "À chiffrer les journaux sur les postes"
      },
      {
        "id": "c",
        "text": "À stocker les mots de passe des utilisateurs"
      },
      {
        "id": "d",
        "text": "À remplacer entièrement les analystes"
      }
    ]
  },
  {
    "id": "isi-q21",
    "prompt": "Si le SIEM ne lève aucune alerte, c’est la preuve qu’il n’y a pas d’attaque en cours.",
    "skills": [
      "i-ini-outils"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "isi-q22",
    "prompt": "Quelle est la différence entre une alerte et un incident ?",
    "skills": [
      "i-ini-alerte"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il n’y en a aucune, ce sont deux mots identiques"
      },
      {
        "id": "b",
        "text": "L’alerte est toujours plus grave qu’un incident"
      },
      {
        "id": "c",
        "text": "L’incident est toujours un faux positif"
      },
      {
        "id": "d",
        "text": "L’alerte est un signal ; l’incident est qualifié"
      }
    ]
  },
  {
    "id": "isi-q23",
    "prompt": "Comment appelle-t-on une attaque réelle qui passe sans déclencher la moindre alerte ?",
    "skills": [
      "i-ini-alerte"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un faux négatif"
      },
      {
        "id": "b",
        "text": "Un vrai négatif"
      },
      {
        "id": "c",
        "text": "Un faux positif"
      },
      {
        "id": "d",
        "text": "Un vrai positif"
      }
    ]
  },
  {
    "id": "isi-q24",
    "prompt": "Quand on clôt une alerte, il faut noter la justification de la décision.",
    "skills": [
      "i-ini-alerte"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "isi-q25",
    "prompt": "Une salariée se connecte depuis un autre continent à 3 h du matin, alors qu’elle était au bureau la veille. Quelle est la conclusion la plus probable ?",
    "skills": [
      "i-ini-alerte"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un simple changement de fuseau horaire"
      },
      {
        "id": "b",
        "text": "Un faux positif certain : on clôt"
      },
      {
        "id": "c",
        "text": "Un vrai positif probable : on escalade"
      },
      {
        "id": "d",
        "text": "Une panne de l’écran de la salariée"
      }
    ]
  },
  {
    "id": "isi-q26",
    "prompt": "Quelle est la première chose à faire face à une nouvelle alerte ?",
    "skills": [
      "i-ini-alerte"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Appeler la presse"
      },
      {
        "id": "b",
        "text": "La lire : règle, compte, machine, heure"
      },
      {
        "id": "c",
        "text": "La clore pour réduire la file d’attente"
      },
      {
        "id": "d",
        "text": "Isoler toutes les machines par précaution"
      }
    ]
  },
  {
    "id": "isi-q27",
    "prompt": "Quelles informations aident à qualifier une alerte ?",
    "skills": [
      "i-ini-alerte"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La réputation de l’adresse source"
      },
      {
        "id": "b",
        "text": "L’utilisateur concerné et son rôle"
      },
      {
        "id": "c",
        "text": "L’importance de la machine"
      },
      {
        "id": "d",
        "text": "La couleur du fond d’écran"
      }
    ]
  },
  {
    "id": "isi-q28",
    "prompt": "Une règle génère chaque jour de nombreux faux positifs pour un même usage légitime. Que faut-il faire ?",
    "skills": [
      "i-ini-alerte",
      "i-ini-outils"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ignorer désormais toutes les alertes de ce type"
      },
      {
        "id": "b",
        "text": "La supprimer sans autre examen"
      },
      {
        "id": "c",
        "text": "Désactiver le SIEM"
      },
      {
        "id": "d",
        "text": "La régler avec une exclusion documentée"
      }
    ]
  },
  {
    "id": "isi-q29",
    "prompt": "Dans quelle phase isole-t-on une machine compromise du réseau ?",
    "skills": [
      "i-ini-incident"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Confinement"
      },
      {
        "id": "b",
        "text": "Préparation"
      },
      {
        "id": "c",
        "text": "Rétablissement"
      },
      {
        "id": "d",
        "text": "Retour d’expérience"
      }
    ]
  },
  {
    "id": "isi-q30",
    "prompt": "Que faire d’un ordinateur suspect avant l’arrivée de l’équipe de sécurité ?",
    "skills": [
      "i-ini-incident"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Payer immédiatement la rançon demandée"
      },
      {
        "id": "b",
        "text": "L’éteindre puis le rallumer"
      },
      {
        "id": "c",
        "text": "L’isoler du réseau sans l’éteindre"
      },
      {
        "id": "d",
        "text": "Y brancher une clé pour « le réparer »"
      }
    ]
  },
  {
    "id": "isi-q31",
    "prompt": "Le premier réflexe face à un poste suspect est de l’éteindre immédiatement.",
    "skills": [
      "i-ini-incident"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "isi-q32",
    "prompt": "Comment s’appelle la dernière phase d’un incident, où l’on tire les leçons ?",
    "skills": [
      "i-ini-incident"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "nom de la phase"
  },
  {
    "id": "isi-q33",
    "prompt": "Quels sont de bons réflexes au début d’un incident ?",
    "skills": [
      "i-ini-incident"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Prévenir le bon interlocuteur sans attendre"
      },
      {
        "id": "b",
        "text": "Isoler plutôt qu’éteindre"
      },
      {
        "id": "c",
        "text": "Payer la rançon tout de suite"
      },
      {
        "id": "d",
        "text": "Noter les heures et ce qui est observé"
      }
    ]
  },
  {
    "id": "isi-q34",
    "prompt": "Un collègue vous appelle : son ordinateur affiche une demande de rançon. Que lui dites-vous de faire, et que faites-vous ensuite ?",
    "skills": [
      "i-ini-incident",
      "i-ini-alerte"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "isi-q35",
    "prompt": "Que signifie la confidentialité pour un analyste ?",
    "skills": [
      "i-ini-cadre"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Envoyer les journaux à des amis pour avis"
      },
      {
        "id": "b",
        "text": "Ne partager qu’avec les personnes concernées"
      },
      {
        "id": "c",
        "text": "Garder tous les mots de passe vus"
      },
      {
        "id": "d",
        "text": "Publier les journaux pour la transparence"
      }
    ]
  },
  {
    "id": "isi-q36",
    "prompt": "Que signifie la proportionnalité dans une enquête ?",
    "skills": [
      "i-ini-cadre"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Limiter l’enquête à une heure"
      },
      {
        "id": "b",
        "text": "Regarder tous les courriels de tous les salariés"
      },
      {
        "id": "c",
        "text": "Ne regarder que les journaux les plus anciens"
      },
      {
        "id": "d",
        "text": "Ne regarder que ce qui est nécessaire à la mission"
      }
    ]
  },
  {
    "id": "isi-q37",
    "prompt": "Quelles attitudes sont conformes à l’éthique d’un analyste ?",
    "skills": [
      "i-ini-cadre"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Consigner ses actions et ses accès"
      },
      {
        "id": "b",
        "text": "Rapporter les faits, y compris ses propres erreurs"
      },
      {
        "id": "c",
        "text": "Signaler à la hiérarchie plutôt que d’agir seul au-delà de sa mission"
      },
      {
        "id": "d",
        "text": "Riposter contre l’adresse de l’attaquant"
      }
    ]
  },
  {
    "id": "isi-q38",
    "prompt": "En cas de violation de données personnelles, la CNIL doit en principe être notifiée dans les 72 heures.",
    "skills": [
      "i-ini-cadre"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "isi-q39",
    "prompt": "Quel règlement européen impose la notification d’une violation de données personnelles sous 72 heures ?",
    "skills": [
      "i-ini-cadre"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "sigle"
  },
  {
    "id": "isi-q40",
    "prompt": "Expliquez à un nouveau collègue la différence entre une alerte, un incident et une compromission confirmée.",
    "skills": [
      "i-ini-alerte",
      "i-ini-incident"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "isi-q41",
    "prompt": "Quel événement de sécurité Windows correspond à une ouverture de session réussie ?",
    "skills": [
      "i-ini-journaux"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "4625"
      },
      {
        "id": "b",
        "text": "4624"
      },
      {
        "id": "c",
        "text": "4634"
      },
      {
        "id": "d",
        "text": "4672"
      }
    ]
  },
  {
    "id": "isi-q42",
    "prompt": "Dans un journal SSH, des dizaines d’échecs `Failed password` en quelques secondes sur des comptes inexistants précèdent un `Accepted password` pour un compte réel, depuis la même adresse. Que suggère cette séquence ?",
    "skills": [
      "i-ini-alerte"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une force brute dont la dernière tentative a réussi"
      },
      {
        "id": "b",
        "text": "Une mise à jour planifiée du service SSH"
      },
      {
        "id": "c",
        "text": "Un utilisateur qui a oublié son mot de passe"
      },
      {
        "id": "d",
        "text": "Un faux positif à clôturer sans vérification"
      }
    ]
  },
  {
    "id": "isi-q43",
    "prompt": "Après vérification, une alerte reste ambiguë et l’impact possible est important. Quelle est la bonne décision ?",
    "skills": [
      "i-ini-alerte"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Attendre qu’elle se reproduise"
      },
      {
        "id": "b",
        "text": "La clôturer comme faux positif par prudence"
      },
      {
        "id": "c",
        "text": "Escalader avec les éléments recueillis"
      },
      {
        "id": "d",
        "text": "La retirer de la file pour ne pas la compter"
      }
    ]
  },
  {
    "id": "isi-q44",
    "prompt": "Comment appelle-t-on une alerte déclenchée à tort par une activité légitime ? (deux mots)",
    "skills": [
      "i-ini-alerte"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "deux mots"
  },
  {
    "id": "isi-q45",
    "prompt": "Quelle suite est appropriée ?",
    "skills": [
      "i-ini-alerte"
    ],
    "difficulty": 1,
    "context": {
      "lang": "text",
      "code": "Alerte : antivirus, fichier mis en quarantaine\nPoste : PC-014, utilisatrice en réunion"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Effacer l’alerte pour alléger la console"
      },
      {
        "id": "b",
        "text": "Considérer l’affaire close grâce à la quarantaine"
      },
      {
        "id": "c",
        "text": "Sortir le fichier de quarantaine pour l’essayer"
      },
      {
        "id": "d",
        "text": "Vérifier l’origine du fichier et le reste du poste"
      }
    ]
  },
  {
    "id": "isi-q46",
    "prompt": "Cette durée de conservation risque d’être trop courte pour une enquête.",
    "skills": [
      "i-ini-journaux"
    ],
    "difficulty": 1,
    "context": {
      "lang": "text",
      "code": "Journaux conservés : 24 heures"
    },
    "type": "truefalse"
  }
];
