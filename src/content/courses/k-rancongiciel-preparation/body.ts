import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "k-rancongiciel-preparation",
  "lesson": {
    "intro": "Un rançongiciel rend les données inutilisables et réclame un paiement, souvent après les avoir copiées pour menacer de les publier. L’attaque visible est la dernière étape d’une présence qui a pu durer des jours. Ce cours se concentre sur ce qu’un défenseur peut préparer. Il ne contient aucune technique permettant de fabriquer un tel logiciel.",
    "sections": [
      {
        "id": "deroule",
        "title": "Comment une attaque se déroule",
        "blocks": [
          {
            "t": "p",
            "text": "L’attaquant obtient un **accès** : identifiant volé, hameçonnage, service exposé non corrigé. Il s’installe, cherche des privilèges, explore le réseau, **copie des données**, détruit ou chiffre les sauvegardes qu’il atteint, puis lance le chiffrement, souvent la nuit ou un jour férié."
          },
          {
            "t": "def",
            "term": "Double extorsion",
            "text": "Menace cumulée : rendre les données inaccessibles et publier les copies volées."
          },
          {
            "t": "p",
            "text": "Chaque étape est une **occasion d’arrêter** l’attaque. Une défense qui mise sur une seule barrière perd tout quand elle cède."
          },
          {
            "t": "p",
            "text": "Cette activité est organisée : certains développent l’outil, d’autres vendent des accès, d’autres encore mènent l’intrusion. Une petite structure est aussi une cible, car les attaques sont souvent opportunistes."
          }
        ]
      },
      {
        "id": "prevenir",
        "title": "Fermer les portes et cloisonner",
        "blocks": [
          {
            "t": "p",
            "text": "Quelques mesures couvrent les chemins les plus fréquents : corriger en priorité ce qui est exposé à Internet, exiger une **authentification multifacteur** sur tous les accès distants et les comptes d’administration, désactiver ce qui ne sert pas."
          },
          {
            "t": "def",
            "term": "Cloisonnement",
            "text": "Découpage du réseau en zones dont les échanges sont limités au nécessaire."
          },
          {
            "t": "p",
            "text": "Le cloisonnement et le moindre privilège limitent la **propagation** : un poste compromis ne doit pas pouvoir atteindre tous les serveurs, et les comptes à privilèges ne doivent pas servir à lire ses courriels."
          },
          {
            "t": "table",
            "caption": "Mesure et ce qu’elle freine",
            "head": [
              "Mesure",
              "Étape freinée"
            ],
            "rows": [
              [
                "Authentification multifacteur",
                "Accès initial"
              ],
              [
                "Comptes d’administration séparés",
                "Élévation de privilèges"
              ],
              [
                "Cloisonnement",
                "Propagation"
              ],
              [
                "Sauvegarde hors d’atteinte",
                "Destruction des recours"
              ]
            ]
          }
        ]
      },
      {
        "id": "sauvegarder",
        "title": "Des sauvegardes qui survivent",
        "blocks": [
          {
            "t": "p",
            "text": "La sauvegarde est la cible privilégiée. Il faut au moins une copie **hors d’atteinte** d’un administrateur compromis : déconnectée, ou immuable pendant une durée définie, avec des comptes distincts du domaine principal."
          },
          {
            "t": "def",
            "term": "Sauvegarde immuable",
            "text": "Copie que personne ne peut modifier ni supprimer avant une échéance fixée."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Une sauvegarde non testée est une supposition",
            "text": "Restaurez régulièrement, mesurez le temps nécessaire et vérifiez que les applications redémarrent, annuaire compris."
          },
          {
            "t": "p",
            "text": "Fixez avec les métiers la perte de données acceptable et le délai de reprise, puis l’**ordre** de reconstruction : identités et réseau avant les applications."
          }
        ]
      },
      {
        "id": "detecter",
        "title": "Voir avant le chiffrement",
        "blocks": [
          {
            "t": "p",
            "text": "Des signes précèdent souvent le chiffrement : connexions à des heures inhabituelles, nouveaux comptes privilégiés, désactivation de la protection des postes, suppression de clichés instantanés, volume sortant anormal."
          },
          {
            "t": "def",
            "term": "Cliché instantané",
            "text": "Image de l’état d’un volume à un instant donné, utilisée par Windows pour restaurer des fichiers."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Une alerte isolée compte",
            "text": "Un antivirus qui supprime un outil d’administration suspect ne clôt pas l’affaire : quelqu’un l’a déposé. Cherchez comment il est arrivé."
          }
        ]
      },
      {
        "id": "reagir",
        "title": "Réagir et reprendre",
        "blocks": [
          {
            "t": "p",
            "text": "En cas d’attaque : **isoler** les machines touchées sans les effacer, préserver les traces, activer la cellule de crise, prévenir les autorités et l’assureur, notifier selon les obligations. Les moyens de communication internes peuvent être compromis : prévoyez un canal de secours."
          },
          {
            "t": "p",
            "text": "Le **paiement** ne garantit ni le déchiffrement ni la suppression des copies, finance les attaquants et peut poser des problèmes juridiques. Les autorités le déconseillent. La décision relève de la direction, informée par des conseils compétents."
          },
          {
            "t": "example",
            "title": "Reconstruire sans réinviter l’intrus",
            "blocks": [
              {
                "t": "p",
                "text": "Une entreprise restaure ses serveurs depuis une copie saine mais garde les mêmes mots de passe. L’attaquant revient trois jours plus tard. La reprise correcte change les secrets, ferme le point d’entrée et surveille de près avant de rouvrir."
              }
            ]
          },
          {
            "t": "p",
            "text": "Entraînez-vous avec un exercice sur table : une heure autour d’un scénario révèle les contacts manquants et les décisions que personne ne sait prendre."
          }
        ]
      },
      {
        "id": "prioriser",
        "title": "Par où commencer quand on a peu de moyens",
        "blocks": [
          {
            "t": "p",
            "text": "Personne ne met tout en place d’un coup. Partez de ce qui serait le plus grave : quelles activités s’arrêtent sans informatique, au bout de combien de temps, et quelles données ne peuvent pas être recréées. Cette liste courte dit quoi sauvegarder en premier et quoi reconstruire d’abord."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Activer le second facteur sur la messagerie et les accès distants.",
              "Mettre une copie des données essentielles hors d’atteinte et la restaurer une fois.",
              "Corriger et réduire ce qui est exposé à Internet.",
              "Écrire une page de contacts et de premiers gestes, imprimée."
            ]
          },
          {
            "t": "p",
            "text": "La page imprimée paraît démodée ; elle reste lisible quand les serveurs, la messagerie et le partage de documents sont indisponibles. Elle indique qui appeler, comment débrancher le réseau, et ce qu’il ne faut surtout pas effacer."
          },
          {
            "t": "def",
            "term": "Objectif de reprise",
            "text": "Délai maximal accepté pour remettre une activité en service après un incident."
          },
          {
            "t": "p",
            "text": "Revoyez la liste chaque année et après tout changement important. Un nouveau logiciel métier qui n’apparaît dans aucune sauvegarde se découvre trop souvent le jour où l’on en a besoin."
          },
          {
            "t": "p",
            "text": "Prévenez enfin les personnes qui travaillent avec vous : reconnaître un message piégé et savoir à qui le signaler coûte peu et évite beaucoup. Un prestataire informatique doit aussi connaître son rôle : qui intervient, dans quel délai, et avec quels accès, eux-mêmes protégés. Ces points se règlent par contrat, au calme, et non pendant la crise, quand chaque heure de discussion est une heure de plus sans activité et que la pression pousse à accepter n’importe quoi. Demandez aussi au prestataire comment il vous préviendrait si lui-même était attaqué : ses outils de prise en main à distance ont un accès direct à vos machines, et leur compromission toucherait tous ses clients à la fois. Vérifiez qu’ils exigent un second facteur et qu’un accès peut être coupé rapidement de votre côté, sans devoir attendre qu’il réponde à votre appel ou à votre message pendant la crise."
          }
        ]
      }
    ],
    "useCases": [
      "Revoir les sauvegardes d’une petite structure face à un attaquant.",
      "Préparer une fiche de crise et un canal de secours.",
      "Prioriser trois mesures avec un budget limité."
    ],
    "commonMistakes": [
      "Garder toutes les sauvegardes accessibles depuis le domaine.",
      "Ne jamais tester la restauration.",
      "Effacer les machines avant d’avoir préservé les traces.",
      "Restaurer sans fermer le point d’entrée."
    ],
    "bestPractices": [
      "Multifacteur sur les accès distants et les administrateurs.",
      "Une copie hors ligne ou immuable, testée.",
      "Cloisonner et séparer les comptes.",
      "Écrire et répéter le plan de crise."
    ],
    "keyPoints": [
      "Le chiffrement est la fin d’une intrusion, pas son début.",
      "Au moins une sauvegarde hors d’atteinte.",
      "Restaurer se teste.",
      "Isoler sans effacer.",
      "Payer ne garantit rien."
    ]
  },
  "practice": [
    {
      "id": "budget",
      "kind": "case",
      "title": "Trois mesures avec peu de moyens",
      "context": [
        {
          "t": "p",
          "text": "Une structure de vingt personnes a un accès distant sans second facteur, des sauvegardes sur un disque branché au serveur et un seul compte administrateur partagé."
        }
      ],
      "steps": [
        "Classez les risques.",
        "Choisissez trois mesures.",
        "Dites comment les vérifier."
      ]
    },
    {
      "id": "crise",
      "kind": "scenario",
      "title": "Lundi matin, écrans de rançon",
      "context": [
        {
          "t": "p",
          "text": "Plusieurs serveurs affichent une demande de rançon."
        }
      ],
      "steps": [
        "Donnez les cinq premières actions.",
        "Dites quoi ne pas faire.",
        "Fixez l’ordre de reprise."
      ]
    },
      {
        "id": "labo-backup-restore",
        "kind": "analysis",
        "title": "La sauvegarde tient-elle face à un rançongiciel ?",
        "labId": "backup-restore-lab",
        "context": [
          {
            "t": "p",
            "text": "Vérifiez si la préparation décrite résiste au scénario de chiffrement du cours."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et identifiez les copies atteignables par l’attaquant.",
          "Listez les actions à mener avant toute restauration."
        ]
      }
  ],
  "resources": [
    {
      "title": "CISA — guide StopRansomware",
      "source": "CISA",
      "url": "https://www.cisa.gov/stopransomware/ransomware-guide"
    },
    {
      "title": "Cybermalveillance.gouv.fr — rançongiciels",
      "source": "GIP ACYMA",
      "url": "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/rancongiciels-ransomwares"
    },
    {
      "title": "MITRE ATT&CK — chiffrement de données pour impact (T1486)",
      "source": "MITRE",
      "url": "https://attack.mitre.org/techniques/T1486/"
    },
    {
      "title": "NIST SP 800-61 — réponse aux incidents",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
