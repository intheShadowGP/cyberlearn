import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "m-crise-cyber-resilience",
  "lesson": {
    "intro": "Un incident de sécurité devient une **crise** quand ses effets dépassent la capacité de traitement ordinaire : activité arrêtée, données exposées, pression médiatique ou réglementaire, décisions à prendre sans information complète. Les équipes techniques savent généralement contenir une machine compromise ; la crise réclame autre chose : **gouvernance**, **décisions de direction**, **communication**, **gestion de l’épuisement** et **reconstruction** sur plusieurs jours ou semaines. Ce cours se concentre sur cette dimension, en complément des cours de réponse à incident et de continuité. Il insiste sur un point : **on ne gère bien en crise que ce qu’on a préparé et répété avant**.",
    "sections": [
      {
        "id": "incident-crise",
        "title": "De l’incident à la crise : critères et bascule",
        "blocks": [
          {
            "t": "p",
            "text": "Un **incident** se traite par les processus courants ; une **crise** exige une organisation exceptionnelle parce que la situation menace la survie de l’activité, la sécurité des personnes, la réputation ou la conformité. Il faut des **critères de bascule** définis à l’avance, sinon la décision de déclencher la crise se prend trop tard ou ne se prend pas."
          },
          {
            "t": "table",
            "head": [
              "Situation",
              "Incident",
              "Crise"
            ],
            "rows": [
              [
                "Poste infecté, contenu rapidement",
                "Oui",
                "Non"
              ],
              [
                "Chiffrement de serveurs métiers, production arrêtée",
                "Oui",
                "Oui, probable"
              ],
              [
                "Fuite de données personnelles, médias informés",
                "Oui",
                "Oui"
              ],
              [
                "Attaque sur un fournisseur critique, effets encore inconnus",
                "Oui",
                "À évaluer rapidement"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Crise d’origine cyber",
            "text": "Situation dans laquelle une attaque ou un incident informatique dépasse la capacité de traitement ordinaire et menace l’activité, les personnes, les données ou la réputation, imposant une gouvernance exceptionnelle et des décisions de direction."
          },
          {
            "t": "list",
            "items": [
              "**Critères objectifs** : services critiques indisponibles, durée estimée, données sensibles touchées, obligation de notification, visibilité publique.",
              "**Droit de déclencher** : plusieurs personnes (RSSI, DSI, astreinte) peuvent activer la cellule, sans attendre un accord hiérarchique.",
              "**Niveaux** : alerte, mobilisation partielle, crise complète, avec des conséquences prédéfinies."
            ]
          }
        ]
      },
      {
        "id": "organisation",
        "title": "Organiser la cellule de crise",
        "blocks": [
          {
            "t": "p",
            "text": "La cellule de crise sépare la **décision**, le **pilotage technique**, la **communication** et le **soutien** pour éviter que les mêmes personnes fassent tout. Elle se réunit selon une **cadence** fixe et s’appuie sur des outils **hors du système d’information touché**, car la messagerie ou l’annuaire peuvent être compromis."
          },
          {
            "t": "table",
            "head": [
              "Rôle",
              "Mission"
            ],
            "rows": [
              [
                "Directeur de crise",
                "Décide, arbitre, rend compte à la gouvernance"
              ],
              [
                "Pilote technique",
                "Coordonne investigation, confinement, reprise"
              ],
              [
                "Responsable communication",
                "Prépare messages internes et externes"
              ],
              [
                "Juridique et protection des données",
                "Évalue notifications, contrats, responsabilités"
              ],
              [
                "Métiers",
                "Priorisent les services à restaurer, activent les modes dégradés"
              ],
              [
                "Secrétaire et traçabilité",
                "Tient le journal des décisions et des faits"
              ],
              [
                "Ressources humaines et logistique",
                "Relais, repos, accueil des renforts"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Cadence** : points courts à heure fixe (par exemple toutes les deux à quatre heures au début), ordre du jour constant : faits, hypothèses, décisions, actions, prochains jalons.",
              "**Outils de repli** : moyens de communication et de documentation indépendants, copie hors ligne des contacts, procédures et plans.",
              "**Relève** : prévoir des équipes en rotation, la crise dure ; l’épuisement dégrade les décisions.",
              "**Journal** : chaque décision, son auteur, son heure et ses motifs, indispensable pour la suite (assurance, justice, retour d’expérience)."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Ne pas utiliser le système compromis",
            "text": "Si un attaquant a les accès à la messagerie ou à l’annuaire, il lit vos échanges. Prévoyez des canaux alternatifs et un annuaire hors ligne avant la crise."
          }
        ]
      },
      {
        "id": "decision",
        "title": "Décider sous incertitude",
        "blocks": [
          {
            "t": "p",
            "text": "En crise, l’information est **incomplète, tardive et parfois contradictoire**. Attendre une certitude revient à décider trop tard ; décider sans cadre mène à des erreurs coûteuses. La méthode consiste à **séparer faits, hypothèses et inconnues**, à formuler des **options** avec leurs conséquences, et à **assumer une décision réversible ou non** à un moment donné."
          },
          {
            "t": "table",
            "head": [
              "Étape",
              "Question"
            ],
            "rows": [
              [
                "Situation",
                "Que sait-on avec certitude, que suppose-t-on, que ne sait-on pas ?"
              ],
              [
                "Options",
                "Quelles actions sont possibles ? Quels effets, délais, coûts ?"
              ],
              [
                "Risque",
                "Que risque-t-on si on agit, si on attend ?"
              ],
              [
                "Décision",
                "Qui décide, jusqu’à quand, avec quel critère de réexamen ?"
              ],
              [
                "Trace",
                "Où est consignée la décision ?"
              ]
            ]
          },
          {
            "t": "example",
            "title": "Exemple : isoler ou maintenir un service ?",
            "blocks": [
              {
                "t": "p",
                "text": "Un serveur de production est peut-être compromis ; l’isoler coupe un service qui génère du chiffre d’affaires. Faits : alertes sur le serveur. Hypothèse : mouvement latéral en cours. Option A : isoler tout de suite, perte de service immédiate. Option B : surveiller quelques heures, risque de propagation. La direction retient A pour le périmètre le plus sensible, avec un mode dégradé manuel prévu, et fixe un réexamen dans deux heures. La décision et ses motifs sont consignés."
              }
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Décisions difficiles à l’avance",
            "text": "Les arbitrages les plus durs (payer ou non une rançon, couper Internet, arrêter la production) se discutent avant la crise : critères, personnes habilitées, avis juridique et assurantiel. Les décider à chaud sous pression est plus risqué."
          }
        ]
      },
      {
        "id": "communication",
        "title": "Communication de crise et notifications",
        "blocks": [
          {
            "t": "p",
            "text": "La communication fait partie de la réponse : elle protège les personnes, maintient la confiance et respecte les obligations. Elle doit être **cohérente** (une seule version des faits), **honnête** (pas de promesse que l’on ne peut tenir, pas de minimisation), **sobre** et adaptée à chaque public."
          },
          {
            "t": "table",
            "head": [
              "Public",
              "Besoin",
              "Précaution"
            ],
            "rows": [
              [
                "Salariés",
                "Savoir quoi faire, quoi ne pas faire, où s’informer",
                "Canal indépendant, consignes simples, pas de spéculation"
              ],
              [
                "Direction et conseil",
                "Vue claire des enjeux et des décisions",
                "Faits, hypothèses, options, ne pas masquer l’incertitude"
              ],
              [
                "Clients et partenaires",
                "Impact, mesures, prochains points",
                "Ne pas révéler de détails exploitables"
              ],
              [
                "Autorités et régulateurs",
                "Notifications dans les délais applicables",
                "Vérifier les textes applicables avec le juridique"
              ],
              [
                "Médias et public",
                "Position claire et brève",
                "Porte-parole unique, ne pas spéculer sur l’attaquant"
              ],
              [
                "Assureur, prestataires de réponse",
                "Informations pour activer les garanties",
                "Respecter les procédures du contrat"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Porte-parole unique** et messages validés par la cellule.",
              "**Éléments de langage préparés** à l’avance pour les scénarios probables, à adapter aux faits.",
              "**Notifications réglementaires** (protection des données, NIS2, DORA, sectorielles) : décider qui les prépare, qui les envoie, avec quel contenu, à partir de quel moment les délais courent. Les délais exacts se relisent dans les textes en vigueur.",
              "**Ne pas annoncer** de cause ni de responsable avant confirmation."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Obligations multiples",
            "text": "Une même crise peut déclencher plusieurs notifications (autorité de protection des données, autorité cybersécurité, régulateur sectoriel, clients, assureur) avec des délais distincts. Une grille de suivi évite les oublis."
          }
        ]
      },
      {
        "id": "reprise",
        "title": "Mode dégradé, reprise et reconstruction",
        "blocks": [
          {
            "t": "p",
            "text": "Il faut distinguer **continuer à fonctionner** (mode dégradé, procédures manuelles), **reprendre** (rétablir les services essentiels sur un socle sain) et **reconstruire** (retrouver un système de confiance et plus robuste). Redémarrer trop vite sans éradiquer l’attaquant expose à une réinfection."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Mode dégradé** : activer les procédures manuelles ou de secours déjà préparées par les métiers.",
              "**Prioriser** les services à restaurer selon l’impact métier et les dépendances (annuaire et identités avant les applications qui en dépendent).",
              "**Reconstruire sur un socle sain** : sauvegardes vérifiées (non compromises), systèmes réinstallés ou reconstruits, secrets et comptes renouvelés.",
              "**Valider avant remise en service** : tests, surveillance renforcée, critères de décision de reprise.",
              "**Surveiller la réinfection** : détection renforcée pendant plusieurs semaines."
            ]
          },
          {
            "t": "table",
            "head": [
              "Risque",
              "Mesure"
            ],
            "rows": [
              [
                "Sauvegardes chiffrées ou altérées",
                "Vérifier leur intégrité et leur date avant restauration, sauvegardes hors ligne ou immuables"
              ],
              [
                "Réinfection",
                "Éradication complète, renouvellement des secrets, surveillance"
              ],
              [
                "Services redémarrés dans le désordre",
                "Ordre de reprise justifié par les dépendances"
              ],
              [
                "Épuisement des équipes",
                "Rotation, repos, renforts"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Restaurer ne veut pas dire revenir à l’identique",
            "text": "Restaurer un système vulnérable tel quel rejoue l’attaque. La reconstruction corrige les causes (accès, configurations, vulnérabilités exploitées)."
          }
        ]
      },
      {
        "id": "sortie-rex",
        "title": "Sortie de crise et retour d’expérience",
        "blocks": [
          {
            "t": "p",
            "text": "La **sortie de crise** est décidée explicitement : critères (services restaurés, menace contenue, notifications faites), bascule vers un pilotage de projet de remédiation, clôture de la cellule et information des parties prenantes. Le **retour d’expérience** se tient à froid, sans chercher un coupable."
          },
          {
            "t": "def",
            "term": "Retour d’expérience (RETEX)",
            "text": "Analyse structurée, après la crise, de ce qui s’est passé, de ce qui a fonctionné et de ce qui a échoué, qui aboutit à un plan d’actions suivi et daté."
          },
          {
            "t": "list",
            "items": [
              "**Chronologie** reconstituée à partir du journal des décisions.",
              "**Analyse** : détection, décision, communication, reprise, coordination.",
              "**Plan d’actions** avec responsables et échéances, suivi en revue de direction.",
              "**Capitalisation** : mise à jour des plans, annuaires, procédures, exercices.",
              "**Soutien** des personnes éprouvées."
            ]
          }
        ]
      },
      {
        "id": "exercices",
        "title": "S’entraîner : exercices de crise",
        "blocks": [
          {
            "t": "p",
            "text": "Un plan de crise non exercé est une hypothèse. Les exercices vont de la **simple revue de plan** à la **simulation en conditions proches du réel**. Ils testent des **décisions**, pas seulement des outils."
          },
          {
            "t": "table",
            "head": [
              "Type",
              "Objectif",
              "Durée indicative"
            ],
            "rows": [
              [
                "Revue sur table (tabletop)",
                "Discuter un scénario, repérer les trous de procédure",
                "Quelques heures"
              ],
              [
                "Exercice de communication",
                "Tester les messages, les notifications, le porte-parole",
                "Une demi-journée"
              ],
              [
                "Simulation de crise",
                "Tester la cellule dans le temps, avec injects",
                "Une journée"
              ],
              [
                "Exercice technique",
                "Tester restauration et reconstruction",
                "Variable"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Scénarios réalistes** adaptés à l’organisation (rançongiciel, fuite de données, attaque d’un fournisseur).",
              "**Injects** : événements injectés pendant l’exercice (appel d’un journaliste, découverte d’un nouveau périmètre).",
              "**Observateurs** et grille d’évaluation.",
              "**Fictif et maîtrisé** : un exercice n’est jamais mené sur des systèmes réels sans cadre et accord.",
              "**Plan d’actions** après chaque exercice, comme après une vraie crise."
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Faire participer la direction",
            "text": "Un exercice qui n’implique pas ceux qui décideront en vrai ne teste pas la gouvernance. Prévoyez des séances courtes mais régulières."
          }
        ]
      },
      {
        "id": "journal-decisions",
        "title": "Tenir le journal des décisions",
        "blocks": [
          {
            "t": "p",
            "text": "Sous pression, la mémoire reconstruit les événements. Une personne désignée note chaque information reçue, sa source, chaque décision, son auteur, l’heure et les hypothèses du moment."
          },
          {
            "t": "code",
            "lang": "text",
            "code": "07:40  info   supervision : partages chiffrés sur SRV-FIC (source : astreinte)\n07:55  decision  isoler le VLAN serveurs — décideur : DSI — hypothèse : propagation en cours\n08:10  action  isolement effectif, vérifié par test de connectivité"
          },
          {
            "t": "p",
            "text": "Ce journal sert pendant la crise, pour relayer les équipes, puis après, pour le retour d’expérience, l’assurance et d’éventuelles procédures. Il est conservé hors des systèmes touchés. On y juge les décisions avec l’information disponible à l’heure où elles ont été prises, pas avec ce que l’on sait ensuite."
          },
          {"t":"p","text":"Désignez aussi un suppléant : la personne qui tient le journal ne peut pas rester éveillée plusieurs jours, et la relève doit reprendre la même forme sans rupture."},
          {"t":"p","text":"Testez ce format pendant les exercices : un journal que personne n’a jamais tenu sera mal tenu le jour venu. Prévoyez une version papier prête à remplir."},
          {"t":"p","text":"Numérotez les entrées pour éviter les doublons."},
          {"t":"p","text":"Horodatez chacune d’elles."}
        ]
      }
    ],
    "useCases": [
      "Un RSSI et un directeur général définissent les critères de bascule en crise et la composition de la cellule.",
      "Un responsable communication prépare des messages et une grille de notifications avant tout incident.",
      "Un responsable continuité conçoit un exercice de simulation avec injects pour une société fictive.",
      "Une équipe de réponse planifie la reconstruction dans un ordre justifié par les dépendances."
    ],
    "commonMistakes": [
      "Utiliser la **messagerie compromise** pour coordonner la crise.",
      "Confondre **restauration** et **reconstruction** : redémarrer sur un socle non assaini.",
      "Attendre une **certitude** avant toute décision, ou décider sans consigner ni réexaminer.",
      "Communiquer **plusieurs versions** des faits ou annoncer une cause non confirmée.",
      "Négliger l’**épuisement** et la relève des équipes."
    ],
    "bestPractices": [
      "Définir à l’avance critères de bascule, rôles, cadence, outils de repli et arbitrages difficiles.",
      "Séparer faits, hypothèses et inconnues ; tenir un journal des décisions.",
      "Avoir un porte-parole unique et une grille de notifications.",
      "Reprendre dans un ordre justifié, sur un socle sain, avec surveillance renforcée.",
      "S’entraîner régulièrement, impliquer la direction et suivre les actions du retour d’expérience."
    ],
    "keyPoints": [
      "La crise dépasse la capacité ordinaire de traitement ; les critères de bascule se fixent avant.",
      "La cellule sépare décision, technique, communication et soutien ; elle s’appuie sur des outils hors système.",
      "On décide sous incertitude avec des options, des délais et une trace.",
      "La communication est cohérente, honnête, avec porte-parole unique ; les notifications se suivent dans une grille.",
      "Continuer, reprendre et reconstruire sont trois étapes distinctes ; ne pas redémarrer sur un socle compromis.",
      "Le retour d’expérience et les exercices rendent l’organisation meilleure."
    ]
  },
  "practice": [
    {
      "id": "bascule-crise",
      "kind": "case",
      "title": "Décider du déclenchement de la crise",
      "context": [
        {
          "t": "p",
          "text": "Société fictive de distribution. Lundi 7 h : les caisses et l’entrepôt ne fonctionnent plus, des fichiers sont chiffrés sur plusieurs serveurs, un message de demande de rançon apparaît. Un journaliste appelle à 9 h pour demander si des données clients ont fuité."
        }
      ],
      "steps": [
        "Dites si la situation est un incident ou une crise et justifiez.",
        "Listez les premières actions de la cellule.",
        "Indiquez les canaux de coordination à utiliser."
      ]
    },
    {
      "id": "ordre-reprise",
      "kind": "analysis",
      "title": "Justifier l’ordre de reprise des services",
      "context": [
        {
          "t": "p",
          "text": "Après confinement, services à restaurer : (1) annuaire d’identités, (2) système d’encaissement, (3) messagerie, (4) entrepôt (logiciel de préparation), (5) site vitrine, (6) comptabilité. L’entrepôt et l’encaissement dépendent de l’annuaire. Les sauvegardes les plus récentes ont peut-être été chiffrées."
        }
      ],
      "steps": [
        "Proposez un ordre de reprise en justifiant.",
        "Indiquez les contrôles avant chaque remise en service.",
        "Dites ce qu’il faut renouveler."
      ]
    },
    {
      "id": "conception-exercice",
      "kind": "guided",
      "title": "Concevoir un exercice de simulation",
      "context": [
        {
          "t": "p",
          "text": "Vous préparez un exercice d’une demi-journée pour la cellule de crise d’une société fictive de 300 salariés, autour d’un scénario de rançongiciel."
        }
      ],
      "steps": [
        "Définissez trois objectifs.",
        "Proposez quatre injects.",
        "Décrivez la restitution."
      ]
    },
      {
        "id": "labo-crise",
        "kind": "analysis",
        "title": "Décider pendant une crise simulée",
        "labId": "crisis-simulation-lab",
        "context": [
          {
            "t": "p",
            "text": "Mettez à l’épreuve votre organisation de crise sur un rançongiciel fictif."
          }
        ],
        "steps": [
          "Ouvrir le laboratoire et jouer les injects.",
          "Noter pour chaque décision l’information manquante.",
          "Produire un retour d’expérience avec actions datées."
        ]
      }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Agence nationale de la sécurité des systèmes d’information — publications et guides",
      "source": "ANSSI",
      "url": "https://cyber.gouv.fr/"
    },
    {
      "title": "Agence de l’Union européenne pour la cybersécurité",
      "source": "ENISA",
      "url": "https://www.enisa.europa.eu/"
    },
    {
      "title": "Computer Security Incident Handling Guide (famille SP 800-61)",
      "source": "NIST",
      "url": "https://csrc.nist.gov/"
    }
  ]
};
