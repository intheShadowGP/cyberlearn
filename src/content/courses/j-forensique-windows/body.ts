import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "j-forensique-windows",
  "lesson": {
    "intro": "Après un incident, des questions précises se posent : que s’est-il passé, quand, par quel compte, et qu’est-ce qui a été touché ? La réponse se trouve dans des traces que le système laisse pour fonctionner, pas pour l’enquêteur. Ce cours présente les principales et surtout leurs limites. Entraînez-vous sur des images de laboratoire et n’examinez jamais un appareil sans autorisation.",
    "sections": [
      {
        "id": "preserver",
        "title": "Préserver avant d’analyser",
        "blocks": [
          {
            "t": "p",
            "text": "Les données n’ont pas la même durée de vie. La **mémoire vive**, les connexions et les processus disparaissent à l’arrêt ; le disque persiste. On collecte donc du plus volatil au plus stable, en décidant avec le responsable de l’incident avant d’éteindre ou d’isoler."
          },
          {
            "t": "def",
            "term": "Ordre de volatilité",
            "text": "Classement des sources selon la vitesse à laquelle leur contenu se perd, qui guide l’ordre de collecte."
          },
          {
            "t": "p",
            "text": "On travaille sur une **copie**, jamais sur l’original. Une empreinte, par exemple SHA-256, calculée à l’acquisition et recalculée ensuite, montre que la copie n’a pas changé."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Get-FileHash .\\poste01.E01 -Algorithm SHA256",
            "caption": "Calculer l’empreinte d’une image"
          },
          {
            "t": "def",
            "term": "Chaîne de conservation",
            "text": "Registre de qui a détenu un élément, quand, où et ce qui en a été fait."
          },
          {
            "t": "p",
            "text": "Chaque outil exécuté sur une machine en marche la modifie un peu. Ce n’est pas une raison pour ne rien faire, mais il faut le **consigner** : quoi, à quelle heure, par qui."
          }
        ]
      },
      {
        "id": "journaux",
        "title": "Les journaux d’événements",
        "blocks": [
          {
            "t": "p",
            "text": "Le journal **Sécurité** enregistre, selon la politique d’audit, les connexions et les actions sensibles. Le journal **Système** les services, et des journaux spécialisés PowerShell, tâches planifiées ou Bureau à distance."
          },
          {
            "t": "table",
            "caption": "Identifiants d’événements courants",
            "head": [
              "Identifiant",
              "Signification"
            ],
            "rows": [
              [
                "4624",
                "Ouverture de session réussie"
              ],
              [
                "4625",
                "Échec d’ouverture de session"
              ],
              [
                "4688",
                "Création d’un processus"
              ],
              [
                "4720",
                "Création d’un compte utilisateur"
              ],
              [
                "7045",
                "Installation d’un service (journal Système)"
              ],
              [
                "1102",
                "Effacement du journal de sécurité"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Pour une connexion, le **type** compte : 2 au clavier, 3 par le réseau, 10 par Bureau à distance. Un 4624 de type 10 à trois heures du matin n’a pas le sens d’une ouverture au clavier à neuf heures."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "L’absence ne prouve rien",
            "text": "Un événement manque si l’audit n’était pas activé, si le journal a été remplacé par rotation ou effacé."
          }
        ]
      },
      {
        "id": "execution",
        "title": "Exécution et persistance",
        "blocks": [
          {
            "t": "p",
            "text": "Plusieurs artefacts suggèrent qu’un programme a tourné : les fichiers **Prefetch**, présents surtout sur les postes, avec un nombre d’exécutions et des dates ; l’**Amcache** et le **Shimcache**, qui recensent des fichiers rencontrés par le système ; l’événement 4688 ou Sysmon s’ils étaient configurés."
          },
          {
            "t": "p",
            "text": "Ils ne disent pas tous la même chose. Une entrée de Shimcache montre que le système a **connu** le fichier, pas forcément qu’il l’a exécuté. On cherche la concordance de plusieurs sources avant d’affirmer une exécution."
          },
          {
            "t": "def",
            "term": "Persistance",
            "text": "Mécanisme qui permet à un programme de revenir après un redémarrage ou une nouvelle session."
          },
          {
            "t": "list",
            "items": [
              "Clés de registre `Run` et `RunOnce`.",
              "Services installés et tâches planifiées.",
              "Dossiers de démarrage.",
              "Abonnements WMI."
            ]
          }
        ]
      },
      {
        "id": "chronologie",
        "title": "Construire une chronologie",
        "blocks": [
          {
            "t": "p",
            "text": "La chronologie aligne des événements de sources différentes dans un **même fuseau**, de préférence UTC, en notant pour chacun la source. Les trous et les contradictions sont des informations."
          },
          {
            "t": "p",
            "text": "Sur NTFS, chaque fichier porte des dates de création, modification, accès et changement de métadonnées, enregistrées à deux endroits de la **MFT**. Un outil peut falsifier certaines de ces dates ; un écart entre les deux jeux est un indice à examiner."
          },
          {
            "t": "def",
            "term": "MFT",
            "text": "Table maîtresse des fichiers de NTFS, qui décrit chaque fichier et dossier du volume."
          },
          {
            "t": "p",
            "text": "L’heure d’accès n’est pas toujours mise à jour, et une copie ou une extraction d’archive transforme les dates. Interpréter une date demande de savoir quelle action la modifie."
          }
        ]
      },
      {
        "id": "conclure",
        "title": "Conclure sans surinterpréter",
        "blocks": [
          {
            "t": "p",
            "text": "Un compte utilisé n’est pas une personne identifiée : il a pu être volé. On écrit « le compte X a ouvert une session », pas « M. X a fait ». On sépare les **faits observés**, les **déductions** et les **hypothèses**, avec un degré de confiance."
          },
          {
            "t": "p",
            "text": "Cherchez aussi ce qui contredirait votre scénario. Une conclusion qui n’a pas été mise à l’épreuve n’est qu’une première impression."
          },
          {
            "t": "example",
            "title": "Une chronologie courte",
            "blocks": [
              {
                "t": "p",
                "text": "08:02 UTC, 4625 répétés sur le compte `svc_sauvegarde` ; 08:05, 4624 de type 10 depuis une adresse interne ; 08:07, 7045 installation d’un service inconnu ; 08:09, Prefetch d’un outil d’archivage ; 08:30, gros transfert vu par le proxy. Le scénario de vol puis d’exfiltration est plausible ; le contenu transféré reste à établir."
              }
            ]
          },
          {
            "t": "p",
            "text": "Le rapport doit permettre à un autre analyste de refaire le chemin : sources, outils et versions, empreintes, filtres employés."
          }
        ]
      },
      {
        "id": "collecter",
        "title": "Organiser la collecte et l’enquête",
        "blocks": [
          {
            "t": "p",
            "text": "Avant de fouiller, écrivez les **questions** auxquelles l’enquête doit répondre : par où l’intrus est-il entré, quels comptes a-t-il utilisés, des données sont-elles sorties ? Elles orientent la collecte et évitent de se perdre dans des millions d’entrées sans rapport."
          },
          {
            "t": "p",
            "text": "On part souvent d’un **événement pivot**, par exemple la détection d’un fichier, puis on regarde ce qui s’est passé quelques minutes avant et après. Chaque découverte fournit un nouveau pivot : un compte, une adresse, un nom de fichier, que l’on recherche ensuite sur les autres machines."
          },
          {
            "t": "def",
            "term": "Événement pivot",
            "text": "Élément connu et daté à partir duquel on élargit la recherche."
          },
          {
            "t": "p",
            "text": "Une collecte **ciblée** rassemble en quelques minutes les journaux, les ruches du registre et les artefacts d’exécution de nombreuses machines. Une image complète du disque prend plus de temps et de place mais permet de retrouver des éléments supprimés. Le choix dépend de la gravité, du délai et des suites juridiques possibles."
          },
          {
            "t": "p",
            "text": "Protégez ce que vous avez rassemblé. Une collecte contient des mots de passe en mémoire, des courriers et des documents personnels : accès limité, stockage chiffré, durée définie et destruction consignée. N’examinez que ce que la mission demande."
          }
        ]
      },
      {
        "id": "artefacts-execution",
        "title": "Lire les artefacts d’exécution sans les confondre",
        "blocks": [
          {
            "t": "p",
            "text": "Plusieurs artefacts parlent de programmes, mais ne prouvent pas la même chose. Un fichier **Prefetch** est créé au lancement et conserve un nom, une empreinte de chemin, un compteur et des dates d’exécution ; il peut être désactivé, notamment sur des serveurs. **Amcache** et **ShimCache** enregistrent des informations sur des exécutables rencontrés par le système, sans que leur présence suffise à établir une exécution."
          },
          {
            "t": "def",
            "term": "Artefact",
            "text": "trace laissée par le système ou une application, que l’on interprète selon les conditions dans lesquelles elle est produite."
          },
          {
            "t": "p",
            "text": "L’interprétation dépend de la version de Windows et de la configuration. Avant d’écrire « le programme a été exécuté », on cherche deux traces indépendantes, par exemple un Prefetch et un événement de création de processus. L’événement 4688 n’existe que si l’audit correspondant est activé, et la ligne de commande demande un réglage supplémentaire ; Sysmon, s’il est déployé, enregistre ces créations avec davantage de détails."
          }
        ]
      },
      {
        "id": "persistance-emplacements",
        "title": "Les emplacements de persistance à vérifier",
        "blocks": [
          {
            "t": "p",
            "text": "Un attaquant veut survivre au redémarrage. Les emplacements les plus fréquents sont les clés de registre `Run` et `RunOnce`, les services, les tâches planifiées, le dossier de démarrage et les abonnements WMI. Aucun n’est suspect en soi : la plupart servent à des logiciels légitimes."
          },
          {
            "t": "p",
            "text": "Ce qui attire l’attention est la combinaison : un chemin inscriptible par l’utilisateur, un nom imitant un composant du système, une date de création proche de l’incident, l’absence de signature, un éditeur inconnu. On compare avec un poste de référence du même modèle, ce qui élimine rapidement le bruit."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Get-ScheduledTask | Where-Object State -ne 'Disabled' | Select-Object TaskPath, TaskName\nGet-CimInstance Win32_Service | Where-Object PathName -notmatch 'System32' | Select-Object Name, PathName, StartMode\nGet-ItemProperty 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run'"
          },
          {
            "t": "p",
            "text": "Ces commandes s’exécutent sur une machine de test ou dans le cadre d’une collecte décidée : toute action sur le système examiné modifie des traces et doit être consignée."
          },
          {"t":"p","text":"Consignez aussi les emplacements vérifiés sans résultat : ils font partie de la conclusion et évitent de laisser croire que tout a été examiné alors que seuls quelques endroits l’ont été."},
          {"t":"p","text":"Une persistance trouvée en appelle souvent une seconde : ne vous arrêtez pas à la première."}
        ]
      },
      {
        "id": "anti-forensique",
        "title": "Traces effacées, horloges et pièges",
        "blocks": [
          {
            "t": "p",
            "text": "L’absence de trace est une information ambiguë. Le journal de sécurité effacé produit l’événement 1102, mais des journaux peuvent aussi avoir été écrasés par rotation, ou n’avoir jamais été configurés. On vérifie la plus ancienne entrée disponible avant d’affirmer qu’il ne s’est rien passé."
          },
          {
            "t": "p",
            "text": "Les horodatages NTFS peuvent être modifiés par un outil. Un fichier dont la date de création semble très ancienne alors qu’il apparaît dans un dossier récent mérite comparaison entre les attributs `$STANDARD_INFORMATION` et `$FILE_NAME` de la table de fichiers, sans conclure sur ce seul écart, car des opérations normales en produisent aussi."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Méthode",
            "text": "convertir toutes les heures en UTC, noter la dérive de l’horloge de la machine, et conserver pour chaque ligne de la chronologie l’artefact qui la justifie."
          }
        ]
      },
      {
        "id": "triage-rapide",
        "title": "Trier avant d’analyser en profondeur",
        "blocks": [
          {
            "t": "p",
            "text": "Lorsque plusieurs postes sont suspects, copier tous les disques n’est pas toujours possible à temps. Un **triage** collecte un sous-ensemble ciblé : journaux d’événements, ruches du registre, Prefetch, table de fichiers, historiques de navigation, tâches planifiées, et si possible la mémoire vive avant tout arrêt."
          },
          {
            "t": "def",
            "term": "Ordre de volatilité",
            "text": "collecte en commençant par les données qui disparaissent le plus vite, mémoire et connexions avant disque."
          },
          {
            "t": "p",
            "text": "Le triage répond à des questions précises : ce poste a-t-il exécuté le même fichier, contacté le même serveur, utilisé le même compte ? Les indicateurs trouvés sur la première machine servent de grille de lecture pour les autres. Un poste sans indicateur n’est pas déclaré sain : il est déclaré sans trace des indicateurs recherchés, ce qui est différent."
          },
          {
            "t": "p",
            "text": "Chaque collecte est consignée avec l’outil, sa version, l’heure, l’opérateur et l’empreinte des fichiers produits, pour rester exploitable si l’affaire prend une suite disciplinaire ou judiciaire."
          },
          {"t":"p","text":"Automatisez la collecte avec un script éprouvé, testé à l’avance sur une machine de référence : improviser pendant l’incident conduit à oublier des sources ou à écrire sur le disque examiné. Prévoyez un support de destination chiffré, assez grand, et une fiche de remise signée à chaque transfert de garde. Les journaux centraux doivent être exportés en parallèle."},
          {"t":"p","text":"Prévoyez dès le départ qui décide d’arrêter ou d’isoler un poste, car un arrêt détruit la mémoire et une isolation trop tardive laisse l’activité continuer. La décision dépend du risque en cours et doit être notée avec son auteur et son heure."},
          {"t":"p","text":"Protégez la collecte elle-même : elle contient des mots de passe, des messages et des données personnelles. Limitez les accès aux personnes chargées de l’enquête, chiffrez les supports et fixez une date de suppression compatible avec les obligations de conservation applicables à l’affaire."},
          {"t":"p","text":"Calculez une empreinte de chaque fichier collecté et notez-la immédiatement, afin de démontrer plus tard que rien n’a été modifié."}
        ]
      }
    ],
    "useCases": [
      "Établir la chronologie d’une connexion anormale.",
      "Rechercher les mécanismes de persistance après une infection.",
      "Préserver un poste avant transmission à un spécialiste."
    ],
    "commonMistakes": [
      "Analyser l’original au lieu d’une copie.",
      "Affirmer une exécution à partir d’un seul artefact.",
      "Mélanger les fuseaux horaires.",
      "Confondre un compte et une personne."
    ],
    "bestPractices": [
      "Consigner chaque action et calculer des empreintes.",
      "Collecter le volatil d’abord quand c’est décidé.",
      "Croiser plusieurs sources.",
      "Écrire les limites et le degré de confiance."
    ],
    "keyPoints": [
      "On préserve avant d’analyser.",
      "Le type d’ouverture de session change le sens d’un 4624.",
      "Connaître un fichier n’est pas l’exécuter.",
      "Une seule référence de temps pour la chronologie.",
      "Les conclusions suivent les preuves."
    ]
  },
  "practice": [
    {
      "id": "lire",
      "kind": "analysis",
      "title": "Interpréter des événements",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "02:11 4625 x23 compte=admin type=3\n02:14 4624 compte=admin type=3\n02:16 4720 nouveau compte=support2\n02:17 1102 journal de sécurité effacé"
        }
      ],
      "steps": [
        "Décrivez ce qui s’est probablement passé.",
        "Dites ce qui reste inconnu.",
        "Proposez d’autres sources."
      ]
    },
    {
      "id": "preserver",
      "kind": "scenario",
      "title": "Un poste encore allumé",
      "context": [
        {
          "t": "p",
          "text": "Un poste montre des signes d’intrusion et reste allumé."
        }
      ],
      "steps": [
        "Que décider avant d’agir ?",
        "Quoi collecter d’abord ?",
        "Quoi consigner ?"
      ]
    },
      {
        "id": "labo-windows-triage",
        "kind": "analysis",
        "title": "Chronologie d’un poste Windows",
        "labId": "windows-triage-lab",
        "context": [
          {
            "t": "p",
            "text": "Construisez une chronologie à partir d’artefacts hétérogènes."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et ordonnez les faits.",
          "Rédigez une conclusion de cinq lignes."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "Un programme exécuté puis supprimé",
        "context": [
          {
            "t": "p",
            "text": "Un exécutable inconnu n’est plus sur le disque mais aurait été lancé."
          }
        ],
        "steps": [
          "Lister les artefacts d’exécution possibles.",
          "Croiser leurs horodatages.",
          "Formuler une conclusion prudente."
        ]
      }
  ],
  "resources": [
    {
      "title": "NIST SP 800-86 — intégrer la forensique à la réponse aux incidents",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/86/final"
    },
    {
      "title": "RFC 3227 — collecte et archivage des preuves",
      "source": "IETF",
      "url": "https://www.rfc-editor.org/rfc/rfc3227"
    },
    {
      "title": "Microsoft Learn — événements à surveiller (annexe L)",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor"
    },
    {
      "title": "Microsoft Sysinternals — Sysmon",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
